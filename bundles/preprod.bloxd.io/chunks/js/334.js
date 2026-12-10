export const id = 334;
export const ids = [334];
export const modules = {
  53814: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      _ENVTextureLoader: () => jr
    });
    var mr = or(41317),
      xr = or(41374),
      Vr = or(41396),
      Zr = or(41368),
      dr = or(41200),
      Rr = or(41405),
      gr = (or(41510), or(41414)),
      Xr = or(41527),
      nr = or(41203),
      Sr = or(41222),
      Er = or(41421),
      Br = or(41440),
      Nr = or(41402),
      Ur = or(41277),
      zr = or(53821);
    let Dr = (() => {
        var rr;
        let Wr, Vr, Zr, dr, Rr, Sr, Ur, Dr, pr, Lr, lr, Qr, Fr, ar, Cr, Ar, fr = [],
          wr = [],
          Or = [],
          kr = [],
          hr = [],
          cr = [],
          br = [],
          Gr = [],
          tr = [],
          er = [],
          Ir = [],
          vr = [],
          Mr = [],
          Jr = [],
          qr = [],
          Hr = [],
          ur = [],
          Tr = [],
          Yr = [],
          sr = [],
          yr = [],
          ir = [],
          Pr = [],
          jr = [],
          rW = [],
          WW = [],
          oW = [],
          mW = [],
          xW = [];
        return rr = class {
          static get ForceGLSL() {
            return zr.h.ForceGLSL
          }
          static set ForceGLSL(rr) {
            zr.h.ForceGLSL = rr
          }
          static RegisterShaderCodeProcessing(rr, Wr) {
            zr.h.RegisterShaderCodeProcessing(rr, Wr)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(rr) {
            this._effectWrapper.name = rr
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(rr) {
            this._effectWrapper.alphaMode = rr
          }
          get samples() {
            return this._samples
          }
          set samples(rr) {
            this._samples = Math.min(rr, this._engine.getCaps().maxMSAASamples), this._textures.forEach((rr => {
              rr.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(rr) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), rr && (this._onActivateObserver = this.onActivateObservable.add(rr))
          }
          set onSizeChanged(rr) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(rr)
          }
          set onApply(rr) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(rr)
          }
          set onBeforeRender(rr) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(rr)
          }
          set onAfterRender(rr) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(rr)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(rr) {
            this._forcedOutputTexture = rr
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.yor
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.ior(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Wr, or, mr, Vr, Zr, dr) {
            let Rr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              Sr = arguments.length > 7 ? arguments[7] : void 0,
              Er = arguments.length > 8 ? arguments[8] : void 0,
              Br = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Nr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              Ur = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Dr = arguments.length > 12 ? arguments[12] : void 0,
              pr = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Lr = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              lr = arguments.length > 15 ? arguments[15] : void 0,
              Qr = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, gr.k)(this, fr), null), this.uniqueId = (0, gr.k)(this, wr, void 0), this.width = ((0, gr.k)(this, Or), (0, gr.k)(this, kr, -1)), this.height = ((0, gr.k)(this, hr), (0, gr.k)(this, cr, -1)), this.nodeMaterialSource = ((0, gr.k)(this, br), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, gr.k)(this, Gr, void 0), this.clearColor = ((0, gr.k)(this, tr), (0, gr.k)(this, er, void 0)), this.autoClear = ((0, gr.k)(this, Ir), (0, gr.k)(this, vr, !0)), this.forceAutoClearInAlphaMode = ((0, gr.k)(this, Mr), (0, gr.k)(this, Jr, !1)), this.alphaConstants = ((0, gr.k)(this, qr), (0, gr.k)(this, Hr, void 0)), this.animations = ((0, gr.k)(this, ur), []), this.enablePixelPerfectMode = (0, gr.k)(this, Tr, !1), this.forceFullscreenViewport = ((0, gr.k)(this, Yr), (0, gr.k)(this, sr, !0)), this.inspectableCustomProperties = (0, gr.k)(this, yr), this.scaleMode = (0, gr.k)(this, ir, 1), this.alwaysForcePOT = ((0, gr.k)(this, Pr), (0, gr.k)(this, jr, !1)), this._samples = ((0, gr.k)(this, rW), (0, gr.k)(this, WW, 1)), this.adaptScaleToCurrentViewport = ((0, gr.k)(this, oW), (0, gr.k)(this, mW, !1)), this.doNotSerialize = ((0, gr.k)(this, xW), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Xr.f(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new xr.i(1, 1), this._texelSize = xr.i.Zero(), this.onActivateObservable = new nr.e, this.onSizeChangedObservable = new nr.e, this.onApplyObservable = new nr.e, this.onBeforeRenderObservable = new nr.e, this.onAfterRenderObservable = new nr.e, this.k_ = new nr.e, Kr();
            let Fr, ar = 1,
              Cr = null;
            if (mr && !Array.isArray(mr)) {
              const rr = mr;
              mr = rr.uniforms ?? null, Vr = rr.samplers ?? null, ar = rr.size ?? 1, dr = rr.camera ?? null, Rr = rr.samplingMode ?? 1, Sr = rr.engine, Er = rr.reusable, Br = Array.isArray(rr.defines) ? rr.defines.join("\n") : rr.defines ?? null, Nr = rr.textureType ?? 0, Ur = rr.vertexUrl ?? "postprocess", Dr = rr.indexParameters, pr = rr.blockCompilation ?? !1, Lr = rr.textureFormat ?? 5, lr = rr.shaderLanguage ?? 0, Cr = rr.uniformBuffers ?? null, Qr = rr.extraInitializations, Fr = rr.effectWrapper
            } else Zr && (ar = "number" === typeof Zr ? Zr : {
              width: Zr.width,
              height: Zr.height
            });
            if (this._useExistingThinPostProcess = !!Fr, this._effectWrapper = Fr ?? new zr.h({
                name: Wr,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: or,
                engine: Sr || dr?.U_().pD(),
                uniforms: mr,
                samplers: Vr,
                uniformBuffers: Cr,
                defines: Br,
                vertexUrl: Ur,
                indexParameters: Dr,
                blockCompilation: !0,
                shaderLanguage: lr,
                extraInitializations: void 0
              }), this.name = Wr, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != dr ? (this.yor = dr, this._scene = dr.U_(), dr.attachPostProcess(this), this._engine = this._scene.pD(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : Sr && (this._engine = Sr, this._engine.postProcesses.push(this)), this._options = ar, this.renderTargetSamplingMode = Rr || 1, this._reusable = Er || !1, this._textureType = Nr, this._textureFormat = Lr, this._shaderLanguage = lr || 0, this._samplers = Vr || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = or, this._vertexUrl = Ur, this._parameters = mr || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Cr || [], this._indexParameters = Dr, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Wr = [];
              this._gatherImports(this._engine.isWebGPU && !rr.ForceGLSL, Wr), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(pr, Br, Qr, Wr)
            }
          }
          _gatherImports() {
            let rr = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? rr.push(Promise.all([or.e(366).then((() => or(64692)))])) : rr.push(Promise.all([or.e(367).then((() => or(64699)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          pD() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(rr) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = rr, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Xr.f(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              mr = arguments.length > 3 ? arguments[3] : void 0,
              xr = arguments.length > 4 ? arguments[4] : void 0,
              Vr = arguments.length > 5 ? arguments[5] : void 0,
              Zr = arguments.length > 6 ? arguments[6] : void 0,
              dr = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(rr, Wr, or, mr, xr, Vr, Zr, dr), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(rr, Wr) {
            let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let xr = 0; xr < this._textureCache.length; xr++)
              if (this._textureCache[xr].texture.width === rr.width && this._textureCache[xr].texture.height === rr.height && this._textureCache[xr].postProcessChannel === or && this._textureCache[xr].texture._generateDepthBuffer === Wr.generateDepthBuffer && this._textureCache[xr].texture.samples === Wr.samples) return this._textureCache[xr].texture;
            const mr = this._engine.createRenderTargetTexture(rr, Wr);
            return this._textureCache.push({
              texture: mr,
              postProcessChannel: or,
              lastUsedRenderId: -1
            }), mr
          }
          _flushTextureCache() {
            const rr = this._renderId;
            for (let Wr = this._textureCache.length - 1; Wr >= 0; Wr--)
              if (rr - this._textureCache[Wr].lastUsedRenderId > 100) {
                let rr = !1;
                for (let or = 0; or < this._textures.length; or++)
                  if (this._textures.data[or] === this._textureCache[Wr].texture) {
                    rr = !0;
                    break
                  } rr || (this._textureCache[Wr].texture.dispose(), this._textureCache.splice(Wr, 1))
              }
          }
          resize(rr, Wr) {
            let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = rr, this.height = Wr;
            let Vr = null;
            if (or)
              for (let Rr = 0; Rr < or._postProcesses.length; Rr++)
                if (null !== or._postProcesses[Rr]) {
                  Vr = or._postProcesses[Rr];
                  break
                } const Zr = {
                width: this.width,
                height: this.height
              },
              dr = {
                generateMipMaps: mr,
                generateDepthBuffer: xr || Vr === this,
                generateStencilBuffer: (xr || Vr === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Zr, dr, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Zr, dr, 1)), this._texelSize.ior(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let rr;
            if (this._shareOutputWithPostProcess) rr = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) rr = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Wr;
              rr = this.inputTexture;
              for (let or = 0; or < this._textureCache.length; or++)
                if (this._textureCache[or].texture === rr) {
                  Wr = this._textureCache[or];
                  break
                } Wr && (Wr.lastUsedRenderId = this._renderId)
            }
            return rr
          }
          activate(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              or = arguments.length > 2 ? arguments[2] : void 0;
            const xr = null === rr || void 0 !== rr.cameraRigMode ? rr || this.yor : null,
              Vr = xr?.U_() ?? rr,
              Zr = Vr.pD(),
              dr = Zr.getCaps().maxTextureSize,
              Rr = (Wr ? Wr.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              gr = (Wr ? Wr.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Xr = this._options.width || Rr,
              nr = this._options.height || gr;
            const Sr = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Er = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const rr = Zr.currentViewport;
                rr && (Xr *= rr.width, nr *= rr.height)
              }(Sr || this.alwaysForcePOT) && (this._options.width || (Xr = Zr.needPOTTextures ? (0, mr.d)(Xr, dr, this.scaleMode) : Xr), this._options.height || (nr = Zr.needPOTTextures ? (0, mr.d)(nr, dr, this.scaleMode) : nr)), this.width === Xr && this.height === nr && (Er = this._getTarget()) || this.resize(Xr, nr, xr, Sr, or), this._textures.forEach((rr => {
                rr.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(rr, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Er || (Er = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.ior(Rr / Xr, gr / nr), this._engine.bindFramebuffer(Er, 0, Rr, gr, this.forceFullscreenViewport)) : (this._scaleRatio.ior(1, 1), this._engine.bindFramebuffer(Er, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(xr), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Vr.clearColor, Vr._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Er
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
            let rr;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.pD().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), rr = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", rr?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let rr = this._textureCache.length - 1; rr >= 0; rr--) this._textureCache[rr].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(rr) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = rr.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(rr) {
            let Wr;
            if (rr = rr || this.yor, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Wr = this._parentContainer.postProcesses.indexOf(this), Wr > -1 && this._parentContainer.postProcesses.splice(Wr, 1), this._parentContainer = null), Wr = this._engine.postProcesses.indexOf(this), -1 !== Wr && this._engine.postProcesses.splice(Wr, 1), this.k_.notifyObservers(), rr) {
              if (rr.detachPostProcess(this), Wr = rr._postProcesses.indexOf(this), 0 === Wr && rr._postProcesses.length > 0) {
                const rr = this.yor._getFirstPostProcess();
                rr && rr.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const rr = Br.c.Serialize(this),
              Wr = this.getCamera() || this._scene && this._scene.activeCamera;
            return rr.customType = "BABYLON." + this.getClassName(), rr.cameraId = Wr ? Wr.id : null, rr.reusable = this._reusable, rr.textureType = this._textureType, rr.fragmentUrl = this._fragmentUrl, rr.parameters = this._parameters, rr.samplers = this._samplers, rr.uniformBuffers = this._uniformBuffers, rr.options = this._options, rr.defines = this._postProcessDefines, rr.textureFormat = this._textureFormat, rr.vertexUrl = this._vertexUrl, rr.indexParameters = this._indexParameters, rr
          }
          clone() {
            const Wr = this.serialize();
            Wr._engine = this._engine, Wr.cameraId = null;
            const or = rr.Parse(Wr, this._scene, "");
            return or ? (or.onActivateObservable = this.onActivateObservable.clone(), or.onSizeChangedObservable = this.onSizeChangedObservable.clone(), or.onApplyObservable = this.onApplyObservable.clone(), or.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), or.onAfterRenderObservable = this.onAfterRenderObservable.clone(), or._prePassEffectConfiguration = this._prePassEffectConfiguration, or) : null
          }
          static Parse(rr, Wr, or) {
            const mr = (0, Nr.d)(rr.customType);
            if (!mr || !mr._Parse) return null;
            const xr = Wr ? Wr.getCameraById(rr.cameraId) : null;
            return mr._Parse(rr, xr, Wr, or)
          }
          static _Parse(Wr, or, mr, xr) {
            return Br.c.Parse((() => new rr(Wr.name, Wr.fragmentUrl, Wr.parameters, Wr.samplers, Wr.options, or, Wr.renderTargetSamplingMode, Wr._engine, Wr.reusable, Wr.defines, Wr.textureType, Wr.vertexUrl, Wr.indexParameters, !1, Wr.textureFormat)), Wr, mr, xr)
          }
        }, (() => {
          const or = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Wr = [(0, Er.G)()], Vr = [(0, Er.G)()], Zr = [(0, Er.G)()], dr = [(0, Er.G)()], Rr = [(0, Er.G)()], Sr = [(0, Er.k)()], Ur = [(0, Er.G)()], Dr = [(0, Er.G)()], pr = [(0, Er.G)()], Lr = [(0, Er.G)()], lr = [(0, Er.G)()], Qr = [(0, Er.G)()], Fr = [(0, Er.G)()], ar = [(0, Er.G)()], Cr = [(0, Er.G)("samples")], Ar = [(0, Er.G)()], (0, gr.g)(rr, null, Vr, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: rr => "name" in rr,
              get: rr => rr.name
            },
            metadata: or
          }, null, fr), (0, gr.g)(rr, null, pr, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "alphaMode" in rr,
              get: rr => rr.alphaMode
            },
            metadata: or
          }, null, fr), (0, gr.g)(null, null, Wr, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: rr => "uniqueId" in rr,
              get: rr => rr.uniqueId,
              set: (rr, Wr) => {
                rr.uniqueId = Wr
              }
            },
            metadata: or
          }, wr, Or), (0, gr.g)(null, null, Zr, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: rr => "width" in rr,
              get: rr => rr.width,
              set: (rr, Wr) => {
                rr.width = Wr
              }
            },
            metadata: or
          }, kr, hr), (0, gr.g)(null, null, dr, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: rr => "height" in rr,
              get: rr => rr.height,
              set: (rr, Wr) => {
                rr.height = Wr
              }
            },
            metadata: or
          }, cr, br), (0, gr.g)(null, null, Rr, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "renderTargetSamplingMode" in rr,
              get: rr => rr.renderTargetSamplingMode,
              set: (rr, Wr) => {
                rr.renderTargetSamplingMode = Wr
              }
            },
            metadata: or
          }, Gr, tr), (0, gr.g)(null, null, Sr, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "clearColor" in rr,
              get: rr => rr.clearColor,
              set: (rr, Wr) => {
                rr.clearColor = Wr
              }
            },
            metadata: or
          }, er, Ir), (0, gr.g)(null, null, Ur, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: rr => "autoClear" in rr,
              get: rr => rr.autoClear,
              set: (rr, Wr) => {
                rr.autoClear = Wr
              }
            },
            metadata: or
          }, vr, Mr), (0, gr.g)(null, null, Dr, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "forceAutoClearInAlphaMode" in rr,
              get: rr => rr.forceAutoClearInAlphaMode,
              set: (rr, Wr) => {
                rr.forceAutoClearInAlphaMode = Wr
              }
            },
            metadata: or
          }, Jr, qr), (0, gr.g)(null, null, Lr, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: rr => "alphaConstants" in rr,
              get: rr => rr.alphaConstants,
              set: (rr, Wr) => {
                rr.alphaConstants = Wr
              }
            },
            metadata: or
          }, Hr, ur), (0, gr.g)(null, null, lr, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "enablePixelPerfectMode" in rr,
              get: rr => rr.enablePixelPerfectMode,
              set: (rr, Wr) => {
                rr.enablePixelPerfectMode = Wr
              }
            },
            metadata: or
          }, Tr, Yr), (0, gr.g)(null, null, Qr, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: rr => "forceFullscreenViewport" in rr,
              get: rr => rr.forceFullscreenViewport,
              set: (rr, Wr) => {
                rr.forceFullscreenViewport = Wr
              }
            },
            metadata: or
          }, sr, yr), (0, gr.g)(null, null, Fr, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "scaleMode" in rr,
              get: rr => rr.scaleMode,
              set: (rr, Wr) => {
                rr.scaleMode = Wr
              }
            },
            metadata: or
          }, ir, Pr), (0, gr.g)(null, null, ar, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: rr => "alwaysForcePOT" in rr,
              get: rr => rr.alwaysForcePOT,
              set: (rr, Wr) => {
                rr.alwaysForcePOT = Wr
              }
            },
            metadata: or
          }, jr, rW), (0, gr.g)(null, null, Cr, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: rr => "_samples" in rr,
              get: rr => rr._samples,
              set: (rr, Wr) => {
                rr._samples = Wr
              }
            },
            metadata: or
          }, WW, oW), (0, gr.g)(null, null, Ar, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: rr => "adaptScaleToCurrentViewport" in rr,
              get: rr => rr.adaptScaleToCurrentViewport,
              set: (rr, Wr) => {
                rr.adaptScaleToCurrentViewport = Wr
              }
            },
            metadata: or
          }, mW, xW), or && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: or
          })
        })(), rr
      })(),
      pr = !1;

    function Kr() {
      pr || (pr = !0, Ur.b.prototype.setTextureFromPostProcess = function(rr, Wr, or) {
        let mr = null;
        Wr && (Wr._forcedOutputTexture ? mr = Wr._forcedOutputTexture : Wr._textures.data[Wr._currentRenderTextureInd] && (mr = Wr._textures.data[Wr._currentRenderTextureInd])), this._bindTexture(rr, mr?.texture ?? null, or)
      }, Ur.b.prototype.setTextureFromPostProcessOutput = function(rr, Wr, or) {
        this._bindTexture(rr, Wr?._outputTexture?.texture ?? null, or)
      }, Sr.b.prototype.setTextureFromPostProcess = function(rr, Wr) {
        this._engine.setTextureFromPostProcess(this._samplers[rr], Wr, rr)
      }, Sr.b.prototype.setTextureFromPostProcessOutput = function(rr, Wr) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[rr], Wr, rr)
      }, (0, Nr.f)("BABYLON.PostProcess", Dr))
    }
    var Lr = or(41230),
      lr = or(43383),
      Qr = or(41549),
      Fr = or(41536),
      ar = or(41558),
      Cr = or(41387),
      Ar = or(41274),
      fr = or(41606);
    class wr {
      get renderList() {
        return this._renderList
      }
      set renderList(rr) {
        this._renderList !== rr && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), rr && (this._unObserveRenderList = (0, Cr.g)(rr, this._renderListHasChanged)), this._renderList = rr)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(rr) {
        rr !== this._disableImageProcessing && (this._disableImageProcessing = rr, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(rr) {
        this._disableDepthPrePass = rr, this._renderingManager.disableDepthPrePass = rr
      }
      get name() {
        return this._name
      }
      set name(rr) {
        if (this._name !== rr) {
          if (this._name = rr, this._sceneUBOs)
            for (let rr = 0; rr < this._sceneUBOs.length; ++rr) this._sceneUBOs[rr].name = `Scene ubo #${rr} for ${this.name}`;
          if (this._scene)
            for (let rr = 0; rr < this._renderPassIds.length; ++rr) {
              const Wr = this._renderPassIds[rr];
              this._engine._renderPassNames[Wr] = `${this._name}#${rr}`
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
      setMaterialForRendering(rr, Wr) {
        let or;
        or = Array.isArray(rr) ? rr : [rr];
        for (let mr = 0; mr < or.length; ++mr)
          for (let rr = 0; rr < this.options.numPasses; ++rr) {
            let xr = or[mr];
            or[mr].jor && (xr = or[mr].rmr), xr.setMaterialForRenderPass(this._renderPassIds[rr], void 0 !== Wr ? Array.isArray(Wr) ? Wr[rr] : Wr : void 0)
          }
      }
      _freezeActiveMeshes(rr) {
        this._freezeActiveMeshesCancel = (0, Ar.e)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, rr)
            for (let rr = 0; rr < this._activeMeshes.length; rr++) this._activeMeshes.data[rr]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((rr, Wr) => {
          this._freezeActiveMeshesCancel = null, Wr ? (Lr.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), rr && Lr.c.Error(rr)) : (Lr.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), rr && (Lr.c.Error(rr), rr.stack && Lr.c.Error(rr.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let rr = 0; rr < this._activeMeshes.length; rr++) this._activeMeshes.data[rr]._unFreeze();
        this._isFrozen = !1
      }
      constructor(rr, Wr, or) {
        this._unObserveRenderList = null, this._renderListHasChanged = (rr, Wr) => {
          const or = this._renderList ? this._renderList.length : 0;
          if (0 === Wr && or > 0 || 0 === or)
            for (const mr of this._scene.meshes) mr._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new nr.e, this.onAfterRenderObservable = new nr.e, this.onBeforeRenderingManagerRenderObservable = new nr.e, this.onAfterRenderingManagerRenderObservable = new nr.e, this.onInitRenderingObservable = new nr.e, this.onFinishRenderingObservable = new nr.e, this.onFastPathRenderObservable = new nr.e, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Xr.f(256), this._activeBoundingBoxes = new Xr.f(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = rr, this._scene = Wr, this._engine = this._scene.pD(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...or
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new ar.b(Wr), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const rr of this._scene.lights) rr.getTypeID() === fr.d.LIGHTTYPEID_CLUSTERED_CONTAINER && rr.isSupported && rr._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let rr = 0; rr < this.options.numPasses; ++rr) this._engine.releaseRenderPassId(this._renderPassIds[rr]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let rr = 0; rr < this.options.numPasses; ++rr) this._renderPassIds[rr] = this._engine.createRenderPassId(`${this.name}#${rr}`)
      }
      _createSceneUBO(rr, Wr) {
        const or = this._scene.pD(),
          mr = new Fr.c(or, void 0, Wr, rr, void 0, !1);
        return mr.addUniform("viewProjection", 16), Wr && mr.addUniform("viewProjectionR", 16), mr.addUniform("view", 16), mr.addUniform("projection", 16), mr.addUniform("vEyePosition", 4), mr.addUniform("inverseProjection", 16), mr
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const rr = this._engine._currentRenderTarget,
          Wr = !(!rr || !rr.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const rr = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${rr} for ${this.name}`, Wr)), this._sceneUBOIsMultiview.push(Wr)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Wr && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Wr), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Wr);
        const or = this._sceneUBOs[this._currentSceneUBOIndex++];
        return or.unbindEffect(), or
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(rr) {
        this._refreshRate = rr, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(rr, Wr) {
        this.prepareRenderList(), this.initRender(rr, Wr);
        const or = this._checkReadiness();
        return this.finishRender(), or
      }
      prepareRenderList() {
        const rr = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Wr = 0; Wr < this._waitingRenderList.length; Wr++) {
              const or = this._waitingRenderList[Wr],
                mr = rr.getMeshById(or);
              mr && this.renderList.push(mr)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const rr = this._scene.meshes;
          for (let Wr = 0; Wr < rr.length; Wr++) {
            const or = rr[Wr];
            this.renderListPredicate(or) && this.renderList.push(or)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(rr, Wr) {
        const or = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), or && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(or.getViewMatrix(), or.getProjectionMatrix(!0)), this._scene._activeCamera = or, this._engine.setViewport(or.rigParent ? or.rigParent.viewport : or.viewport, rr, Wr)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const rr = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (rr.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), rr._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== rr.activeCamera && rr.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), rr.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const or = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[rr], this.onBeforeRenderObservable.notifyObservers(rr);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(rr);
        else {
          const Wr = this._prepareRenderingManager(rr),
            or = this._scene.getOutlineRenderer?.(),
            mr = or?.enabled;
          or && (or.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(rr), this._renderingManager.render(this.customRenderFunction, Wr, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(rr), or && (or.enabled = mr)
        }
        Wr || this.onAfterRenderObservable.notifyObservers(rr), this._engine.currentRenderPassId = or
      }
      _checkReadiness() {
        const rr = this._scene,
          Wr = this._engine.currentRenderPassId;
        let or = !0;
        rr.getViewMatrix() || rr.updateTransformMatrix();
        const mr = this.options.numPasses;
        for (let xr = 0; xr < mr && or; xr++) {
          const Wr = this.renderList ? this.renderList : rr.frameGraph ? rr.meshes : rr.getActiveMeshes().data,
            Vr = this.renderList || rr.frameGraph ? Wr.length : rr.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[xr], this.onBeforeRenderObservable.notifyObservers(xr);
          let Zr = null,
            dr = Vr;
          this.getCustomRenderList && (Zr = this.getCustomRenderList(xr, Wr, Vr), Zr && (dr = Zr.length)), Zr || (Zr = Wr), this.options.doNotChangeAspectRatio || rr.updateTransformMatrix(!0);
          for (let rr = 0; rr < dr && or; ++rr) {
            const Wr = Zr[rr];
            if (!Wr.isEnabled() || Wr.isBlocked || !Wr.isVisible || !Wr.Xw) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Wr, this.refreshRate, !0)) {
                or = !1;
                continue
              }
            } else if (!Wr.isReady(!0)) {
              or = !1;
              continue
            }
            let mr = Wr._edgesRenderer,
              xr = Wr.hasThinInstances;
            if (Wr.jor) {
              const rr = Wr.rmr;
              rr.edgesShareWithInstances && rr._edgesRenderer?.isEnabled && (mr = rr._edgesRenderer, xr = !0)
            } else Wr.Wmr && Wr.edgesShareWithInstances && (xr = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && mr?.isEnabled && (mr.isReady(xr) || (or = !1))
          }
          if (this.renderParticles && rr.particlesEnabled) {
            const Wr = this.particleSystemList || rr.Gw;
            for (const rr of Wr) rr.isReady() || (or = !1)
          }
          if (this.renderSprites && rr.spritesEnabled) {
            const Wr = this.spriteManagerList || rr.spriteManagers;
            if (Wr)
              for (const mr of Wr) rr.activeCamera && 0 === (mr.layerMask & rr.activeCamera.layerMask) || mr.isReady && !mr.isReady() && (or = !1)
          }
          this.onAfterRenderObservable.notifyObservers(xr), mr > 1 && (rr.incrementRenderId(), rr.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Wr, or
      }
      _prepareRenderingManager() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const or = this._scene;
        let mr, xr, Vr = null;
        const Zr = this.renderList ? this.renderList : or.frameGraph ? or.meshes : or.getActiveMeshes().data,
          dr = this.renderList || or.frameGraph ? Zr.length : or.getActiveMeshes().length;
        if (this.getCustomRenderList && (Vr = this.getCustomRenderList(rr, Zr, dr)), Vr) mr = Vr.length, xr = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Wr && !this._engine.isWebGPU) return Zr;
          this._defaultRenderListPrepared = !0, Vr = Zr, mr = dr, xr = !this.renderList || this.forceLayerMaskCheck
        }
        const Rr = or.activeCamera,
          gr = this.cameraForLOD ?? Rr,
          Xr = or.getBoundingBoxRenderer?.();
        if (or._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Xr) {
            Xr.reset();
            for (let rr = 0; rr < this._activeBoundingBoxes.length; rr++) {
              const Wr = this._activeBoundingBoxes.data[rr];
              Xr.renderList.push(Wr)
            }
          }
          return Vr
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Xr && Xr.reset(), this.renderMeshes) {
          const rr = or.getRenderId(),
            Wr = or.getFrameId();
          for (let Zr = 0; Zr < mr; Zr++) {
            const mr = Vr[Zr];
            if (mr && !mr.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(mr, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!mr.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Vr, Zr;
              if (gr) {
                const rr = mr._internalAbstractMeshDataInfo._currentLOD.get(gr);
                rr && rr[1] === Wr ? Vr = rr[0] : (Vr = or.customLODSelector ? or.customLODSelector(mr, gr) : mr.getLOD(gr), rr ? (rr[0] = Vr, rr[1] = Wr) : mr._internalAbstractMeshDataInfo._currentLOD.set(gr, [Vr, Wr]))
              } else Vr = mr;
              if (!Vr) continue;
              if (Vr !== mr && 0 !== Vr.billboardMode && Vr.computeWorldMatrix(), Vr._preActivateForIntermediateRendering(rr), Zr = !(!xr || !Rr) && 0 === (mr.layerMask & Rr.layerMask), mr.isEnabled() && mr.isVisible && mr.Xw && !Zr) {
                if (this._activeMeshes.push(mr), Vr._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Vr !== mr && Vr._activate(rr, !0), this.enableBoundingBoxRendering && Xr && Xr._preActiveMesh(mr), mr._activate(rr, !0) && mr.Xw.length) {
                  mr.jor ? mr._internalAbstractMeshDataInfo._actAsRegularMesh && (Vr = mr) : Vr._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Vr._internalAbstractMeshDataInfo._isActiveIntermediate = !0, or._prepareSkeleton(Vr);
                  for (let rr = 0; rr < Vr.Xw.length; rr++) {
                    const Wr = Vr.Xw[rr];
                    this.enableBoundingBoxRendering && Xr && Xr._evaluateSubMesh(mr, Wr), this._renderingManager.dispatch(Wr, Vr)
                  }
                }
                mr._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Xr && Wr)
          for (let nr = 0; nr < Xr.renderList.length; nr++) {
            const rr = Xr.renderList.data[nr];
            this._activeBoundingBoxes.push(rr)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const rr = this.particleSystemList || or.Gw;
          for (let Wr = 0; Wr < rr.length; Wr++) {
            const or = rr[Wr],
              mr = or.emitter;
            or.isStarted() && mr && (!mr.position || mr.isEnabled()) && this._renderingManager.dispatchParticles(or)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Vr
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(rr, Wr, or, mr)
      }
      setRenderingAutoClearDepthStencil(rr, Wr) {
        let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          mr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(rr, Wr, or, mr), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const rr = new wr(this.name, this._scene, this.options);
        return this.renderList && (rr.renderList = this.renderList.slice(0)), rr
      }
      dispose() {
        const rr = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Wr = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let or = 0; or < Wr; or++) {
          const Wr = rr[or];
          Wr && void 0 !== Wr.getMaterialForRenderPass(this.renderPassId) && Wr.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const or of this._sceneUBOs) or.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === wr.REFRESHRATE_RENDER_ONCE && (this.refreshRate = wr.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    wr.REFRESHRATE_RENDER_ONCE = 0, wr.REFRESHRATE_RENDER_ONEVERYFRAME = 1, wr.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Or = or(41263);
    class kr extends lr.h {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(rr) {
        this._objectRenderer.renderListPredicate = rr
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(rr) {
        this._objectRenderer.renderList = rr
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(rr) {
        this._objectRenderer.particleSystemList = rr
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(rr) {
        this._objectRenderer.getCustomRenderList = rr
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(rr) {
        this._objectRenderer.renderParticles = rr
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(rr) {
        this._objectRenderer.renderSprites = rr
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(rr) {
        this._objectRenderer.enableBoundingBoxRendering = rr
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(rr) {
        this._objectRenderer.enableOutlineRendering = rr
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(rr) {
        this._objectRenderer.forceLayerMaskCheck = rr
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(rr) {
        this._objectRenderer.activeCamera = rr
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(rr) {
        this._objectRenderer.cameraForLOD = rr
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(rr) {
        this._objectRenderer.disableImageProcessing = rr
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(rr) {
        this._objectRenderer.customIsReadyFunction = rr
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(rr) {
        this._objectRenderer.customRenderFunction = rr
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(rr) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(rr)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(rr) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(rr)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(rr) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(rr)
      }
      set onClear(rr) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(rr)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(rr) {
        this._objectRenderer._waitingRenderList = rr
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
      setMaterialForRendering(rr, Wr) {
        this._objectRenderer.setMaterialForRendering(rr, Wr)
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
      set boundingBoxSize(rr) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(rr)) return;
        this._boundingBoxSize = rr;
        const Wr = this.U_();
        Wr && Wr.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(rr, Wr, or) {
        let mr, Vr, Zr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          dr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Rr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          gr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Xr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : lr.h.TRILINEAR_SAMPLINGMODE,
          Sr = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Er = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Br = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Nr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Ur = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          zr = arguments.length > 13 ? arguments[13] : void 0,
          Dr = arguments.length > 14 ? arguments[14] : void 0,
          pr = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Kr = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Qr = !0,
          Fr = !1;
        if ("object" === typeof Zr) {
          const rr = Zr;
          Zr = !!rr.generateMipMaps, dr = rr.doNotChangeAspectRatio ?? !0, Rr = rr.type ?? 0, gr = !!rr.isCube, Xr = rr.samplingMode ?? lr.h.TRILINEAR_SAMPLINGMODE, Sr = rr.generateDepthBuffer ?? !0, Er = !!rr.generateStencilBuffer, Br = !!rr.isMulti, Nr = rr.format ?? 5, Ur = !!rr.delayAllocation, zr = rr.samples, Dr = rr.creationFlags, pr = !!rr.noColorAttachment, Kr = !!rr.useSRGBBuffer, mr = rr.colorAttachment, Qr = rr.gammaSpace ?? Qr, Vr = rr.existingObjectRenderer, Fr = !!rr.enableClusteredLights
        }
        if (super(null, or, !Zr, void 0, Xr, void 0, void 0, void 0, void 0, Nr), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new nr.e, this.onAfterUnbindObservable = new nr.e, this.onClearObservable = new nr.e, this.onResizeObservable = new nr.e, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = xr.j.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(or = this.U_())) return;
        const ar = this.U_().pD();
        this._gammaSpace = Qr, this._coordinatesMode = lr.h.PROJECTION_MODE, this.name = rr, this.isRenderTarget = !0, this._initialSizeParameter = Wr, this._dontDisposeObjectRenderer = !!Vr, this._processSizeParameter(Wr), this._objectRenderer = Vr ?? new wr(rr, or, {
          numPasses: gr ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: dr,
          enableClusteredLights: Fr
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const rr = this._scene;
          if (!this._disableEngineStages)
            for (const Wr of rr._beforeRenderTargetClearStage) Wr.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ar) : this.skipInitialClear || ar.clear(this.clearColor ?? rr.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || rr.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Wr of rr._beforeRenderTargetDrawStage) Wr.action(this, this._currentFaceIndex, this._currentLayer);
          ar._debugPushGroup && ar._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (ar._debugPopGroup && ar._debugPopGroup(), !this._disableEngineStages)
            for (const Wr of this._scene._afterRenderTargetDrawStage) Wr.action(this, this._currentFaceIndex, this._currentLayer);
          const rr = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Wr of this._scene._afterRenderTargetPostProcessStage) Wr.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = rr), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), ar) : Lr.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ar) : this.skipInitialClear || ar.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = ar.onResizeObservable.add((() => {})), this._generateMipMaps = !!Zr, this._doNotChangeAspectRatio = dr, Br || (this._renderTargetOptions = {
          generateMipMaps: Zr,
          type: Rr,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Sr,
          generateStencilBuffer: Er,
          samples: zr,
          creationFlags: Dr,
          noColorAttachment: pr,
          useSRGBBuffer: Kr,
          colorAttachment: mr,
          label: this.name
        }, this.samplingMode === lr.h.NEAREST_SAMPLINGMODE && (this.wrapU = lr.h.CLAMP_ADDRESSMODE, this.wrapV = lr.h.CLAMP_ADDRESSMODE), Ur || (gr ? (this._renderTarget = or.pD().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = lr.h.INVCUBIC_MODE, this._textureMatrix = xr.b.Identity()) : this._renderTarget = or.pD().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== zr && (this.samples = zr)))
      }
      createDepthStencilTexture() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Vr = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(rr, Wr, or, mr, xr, Vr)
      }
      _processSizeParameter(rr) {
        if (rr.ratio) {
          this._sizeRatio = rr.ratio;
          const Wr = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Wr.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Wr.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = rr
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(rr) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(rr))
      }
      addPostProcess(rr) {
        if (!this._postProcessManager) {
          const rr = this.U_();
          if (!rr) return;
          this._postProcessManager = new Qr.c(rr), this._postProcesses = new Array
        }
        this._postProcesses.push(rr), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (rr)
            for (const rr of this._postProcesses) rr.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(rr) {
        if (!this._postProcesses) return;
        const Wr = this._postProcesses.indexOf(rr); - 1 !== Wr && (this._postProcesses.splice(Wr, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(rr) {
        this._objectRenderer.refreshRate = rr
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
        const rr = this._size.layers;
        if (rr) return rr;
        const Wr = this._size.depth;
        return Wr || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(rr) {
        const Wr = Math.max(1, this.getRenderSize() * rr);
        this.resize(Wr)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(rr) {
        const Wr = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const or = this.U_();
        or && (this._processSizeParameter(rr), this._renderTarget = Wr ? or.pD().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : or.pD().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(rr, Wr)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => or(53825))).then((rr => this._dumpTools = rr))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const rr = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), rr
      }
      _render() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const or = this.U_();
        if (!or) return;
        void 0 !== this.useCameraPostProcesses && (rr = this.useCameraPostProcesses);
        const mr = or.pD();
        if (mr._debugPushGroup && mr._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let xr = 0; xr < 6; xr++) this._renderToTarget(xr, rr, Wr), or.incrementRenderId(), or.resetCachedMaterial();
          else this._renderToTarget(0, rr, Wr);
        else
          for (let xr = 0; xr < this.getRenderLayers(); xr++) this._renderToTarget(0, rr, Wr, xr), or.incrementRenderId(), or.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), mr._debugPopGroup && mr._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(rr, Wr) {
        const or = rr * Wr,
          xr = (0, mr.l)(or + 16384 / (128 + or));
        return Math.min((0, mr.c)(rr), xr)
      }
      _bindFrameBuffer() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const or = this.U_();
        if (!or) return;
        const mr = or.pD();
        this._renderTarget && mr.bindFramebuffer(this._renderTarget, this.isCube ? rr : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Wr)
      }
      _unbindFrameBuffer(rr, Wr) {
        this._renderTarget && rr.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Wr)
        }))
      }
      _prepareFrame(rr, Wr, or, mr) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Wr, or) : mr && rr.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Wr, or)
      }
      _renderToTarget(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const xr = this.U_();
        if (!xr) return;
        const Vr = xr.pD();
        this._currentFaceIndex = rr, this._currentLayer = mr, this._currentUseCameraPostProcess = Wr, this._currentDumpForDebug = or, this._prepareFrame(xr, rr, mr, Wr), this._objectRenderer.render(rr + mr, !0), this._unbindFrameBuffer(Vr, rr), this._texture && this.isCube && 5 === rr && Vr.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(rr, Wr, or, mr)
      }
      setRenderingAutoClearDepthStencil(rr, Wr) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(rr, Wr)
      }
      clone() {
        const rr = this.getSize(),
          Wr = new kr(this.name, rr, this.U_(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Wr.hasAlpha = this.hasAlpha, Wr.level = this.level, Wr.coordinatesMode = this.coordinatesMode, this.renderList && (Wr.renderList = this.renderList.slice(0)), Wr
      }
      serialize() {
        if (!this.name) return null;
        const rr = super.serialize();
        if (rr.renderTargetSize = this.getRenderSize(), rr.renderList = [], this.renderList)
          for (let Wr = 0; Wr < this.renderList.length; Wr++) rr.renderList.push(this.renderList[Wr].id);
        return rr
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.U_().pD().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const rr = this.U_();
        if (!rr) return;
        let Wr = rr.customRenderTargets.indexOf(this);
        Wr >= 0 && rr.customRenderTargets.splice(Wr, 1);
        for (const or of rr.cameras) Wr = or.customRenderTargets.indexOf(this), Wr >= 0 && or.customRenderTargets.splice(Wr, 1);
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
    kr.REFRESHRATE_RENDER_ONCE = wr.REFRESHRATE_RENDER_ONCE, kr.REFRESHRATE_RENDER_ONEVERYFRAME = wr.REFRESHRATE_RENDER_ONEVERYFRAME, kr.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = wr.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(kr.prototype, "noPrePassRenderer") || Object.defineProperty(kr.prototype, "noPrePassRenderer", (0, Or.d)("RenderTargetTexture", "noPrePassRenderer"));
    var hr = or(41209);
    class cr extends zr.h {
      _gatherImports(rr, Wr) {
        rr ? (this._webGPUReady = !0, Wr.push(Promise.all([or.e(374).then((() => or(64750)))]))) : Wr.push(Promise.all([or.e(375).then((() => or(64756)))])), super._gatherImports(rr, Wr)
      }
      constructor(rr) {
        let Wr = arguments.length > 2 ? arguments[2] : void 0;
        const or = {
          name: rr,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || hr.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: cr.FragmentUrl,
          ...Wr
        };
        or.engine || (or.engine = hr.d.LastCreatedEngine), super(or)
      }
    }
    cr.FragmentUrl = "pass";
    class br extends zr.h {
      _gatherImports(rr, Wr) {
        rr ? (this._webGPUReady = !0, Wr.push(Promise.all([or.e(376).then((() => or(64763)))]))) : Wr.push(Promise.all([or.e(377).then((() => or(64769)))])), super._gatherImports(rr, Wr)
      }
      constructor(rr) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: rr,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || hr.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: br.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(rr) {
        if (!(rr < 0 || rr > 5)) switch (this._face = rr, this._face) {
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
    br.FragmentUrl = "passCube";
    (() => {
      var rr;
      let Wr, or = Dr,
        mr = [];
      rr = class extends or {
        get face() {
          return this._effectWrapper.face
        }
        set face(rr) {
          this._effectWrapper.face = rr
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(rr, Wr) {
          let or = arguments.length > 4 ? arguments[4] : void 0;
          const xr = {
            size: "number" === typeof Wr ? Wr : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: or,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Wr
          };
          super(rr, cr.FragmentUrl, {
            effectWrapper: "number" !== typeof Wr && Wr.effectWrapper ? void 0 : new br(rr, or, xr),
            ...xr
          }), (0, gr.k)(this, mr)
        }
        static _Parse(Wr, or, mr, xr) {
          return Br.c.Parse((() => new rr(Wr.name, Wr.options, or, Wr.renderTargetSamplingMode, Wr._engine, Wr.reusable)), Wr, mr, xr)
        }
      }, (() => {
        const xr = "function" === typeof Symbol && Symbol.metadata ? Object.create(or[Symbol.metadata] ?? null) : void 0;
        Wr = [(0, Er.G)()], (0, gr.g)(rr, null, Wr, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: rr => "face" in rr,
            get: rr => rr.face
          },
          metadata: xr
        }, null, mr), xr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: xr
        })
      })()
    })();
    var Gr = or(41488);
    Gr.d, Gr.b;
    or(53825);
    var tr = or(41481);
    const er = "image/png",
      Ir = [134, 22, 135, 150, 246, 214, 150, 54];

    function vr(rr) {
      const Wr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
      let or = 0;
      for (let Zr = 0; Zr < Ir.length; Zr++)
        if (Wr.getUint8(or++) !== Ir[Zr]) return Lr.c.Error("Not a babylon environment map"), null;
      let mr, xr = "";
      for (; mr = Wr.getUint8(or++);) xr += String.fromCharCode(mr);
      let Vr = JSON.parse(xr);
      return Vr = Mr(Vr), Vr.binaryDataPosition = or, Vr.specular && (Vr.specular.lodGenerationScale = Vr.specular.lodGenerationScale || .8), Vr
    }

    function Mr(rr) {
      if (rr.version > 2) throw new Error(`Unsupported babylon environment map version "${rr.version}". Latest supported version is "2".`);
      return 2 === rr.version ? rr : rr = {
        ...rr,
        version: 2,
        imageType: er
      }
    }

    function Jr(rr, Wr) {
      const or = (Wr = Mr(Wr)).specular;
      let mr = Math.log2(Wr.width);
      if (mr = Math.round(mr) + 1, or.mipmaps.length !== 6 * mr) throw new Error(`Unsupported specular mipmaps number "${or.mipmaps.length}"`);
      const xr = new Array(mr);
      for (let Vr = 0; Vr < mr; Vr++) {
        xr[Vr] = new Array(6);
        for (let mr = 0; mr < 6; mr++) {
          const Zr = or.mipmaps[6 * Vr + mr];
          xr[Vr][mr] = new Uint8Array(rr.buffer, rr.byteOffset + Wr.binaryDataPosition + Zr.position, Zr.length)
        }
      }
      return xr
    }

    function qr(rr, Wr) {
      Wr = Mr(Wr);
      const or = new Array(6),
        mr = Wr.irradiance?.irradianceTexture;
      if (mr) {
        if (6 !== mr.faces.length) throw new Error(`Incorrect irradiance texture faces number "${mr.faces.length}"`);
        for (let xr = 0; xr < 6; xr++) {
          const Vr = mr.faces[xr];
          or[xr] = new Uint8Array(rr.buffer, rr.byteOffset + Wr.binaryDataPosition + Vr.position, Vr.length)
        }
      }
      return or
    }

    function Hr(rr, Wr, or) {
      const mr = (or = Mr(or)).specular;
      if (!mr) return Promise.resolve([]);
      rr._lodGenerationScale = mr.lodGenerationScale;
      const Vr = [],
        Zr = Jr(Wr, or);
      Vr.push(Tr(rr, Zr, or.imageType));
      const dr = or.irradiance?.irradianceTexture;
      if (dr) {
        const mr = qr(Wr, or);
        let Zr = null;
        or.irradiance?.irradianceTexture?.dominantDirection && (Zr = xr.j.FromArray(or.irradiance.irradianceTexture.dominantDirection)), Vr.push(Yr(rr, mr, dr.size, or.imageType, Zr))
      }
      return Promise.all(Vr)
    }
    async function ur(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr) {
      return await new Promise(((nr, Sr) => {
        if (or) {
          const or = Wr.createTexture(null, !0, !0, null, 1, null, (rr => {
            Sr(rr)
          }), rr);
          mr?.onEffectCreatedObservable.addOnce((dr => {
            dr.executeWhenCompiled((() => {
              mr.externalTextureSamplerBinding = !0, mr.onApply = mr => {
                mr._bindTexture("textureSampler", or), mr.setFloat2("scale", 1, Wr._features.needsInvertingBitmap && rr instanceof ImageBitmap ? -1 : 1)
              }, Wr.scenes.length && (Wr.scenes[0].postProcessManager.directRender([mr], gr, !0, Vr, Zr), Wr.restoreDefaultFramebuffer(), or.dispose(), URL.revokeObjectURL(xr), nr())
            }))
          }))
        } else {
          if (Wr._uploadImageToTexture(Xr, rr, Vr, Zr), dr) {
            const or = Rr[Zr];
            or && Wr._uploadImageToTexture(or._texture, rr, Vr, 0)
          }
          nr()
        }
      }))
    }
    async function Tr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : er;
      const mr = rr.pD();
      rr.format = 5, rr.type = 0, rr.generateMipMaps = !0, rr._cachedAnisotropicFilteringLevel = null, mr.updateTextureSamplingMode(3, rr), await sr(rr, Wr, !0, or), rr.isReady = !0
    }
    async function Yr(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : er,
        xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Vr = rr.pD(),
        Zr = new dr.e(Vr, 5),
        gr = new Rr.b(Vr, Zr);
      rr._irradianceTexture = gr, gr._dominantDirection = xr, Zr.isCube = !0, Zr.format = 5, Zr.type = 0, Zr.generateMipMaps = !0, Zr._cachedAnisotropicFilteringLevel = null, Zr.generateMipMaps = !0, Zr.width = or, Zr.height = or, Vr.updateTextureSamplingMode(3, Zr), await sr(Zr, [Wr], !1, mr), Vr.generateMipMapsForCubemap(Zr), Zr.isReady = !0
    }
    async function sr(rr, Wr, xr) {
      let Zr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : er;
      if (!(0, mr.g)(rr.width)) throw new Error("Texture size must be a power of two");
      const gr = (0, Vr.g)(rr.width) + 1,
        Xr = rr.pD();
      let nr = !1,
        Sr = !1,
        Er = null,
        Br = null,
        Nr = null;
      const Ur = Xr.getCaps();
      Ur.textureLOD ? Xr._features.supportRenderAndCopyToLodForFloatTextures ? Ur.textureHalfFloatRender && Ur.textureHalfFloatLinearFiltering ? (nr = !0, rr.type = 2) : Ur.textureFloatRender && Ur.textureFloatLinearFiltering && (nr = !0, rr.type = 1) : nr = !1 : (nr = !1, Sr = xr);
      let zr = 0;
      if (nr) Xr.isWebGPU ? (zr = 1, await or.e(355).then((() => or(64681)))) : await or.e(345).then((() => or(64685))), Er = new Dr("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Xr, !1, void 0, rr.type, void 0, null, !1, void 0, zr), rr._isRGBD = !1, rr.invertY = !1, Br = Xr.createRenderTargetCubeTexture(rr.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: rr.type,
        format: 5
      });
      else if (rr._isRGBD = !0, rr.invertY = !0, Sr) {
        const Wr = 3;
        Nr = {};
        const or = rr._lodGenerationScale,
          mr = rr._lodGenerationOffset;
        for (let xr = 0; xr < Wr; xr++) {
          const Vr = (gr - 1) * or + mr,
            Zr = mr + (Vr - mr) * (1 - xr / (Wr - 1)),
            nr = Math.round(Math.min(Math.max(Zr, 0), Vr)),
            Sr = new dr.e(Xr, 2);
          Sr.isCube = !0, Sr.invertY = !0, Sr.generateMipMaps = !1, Xr.updateTextureSamplingMode(2, Sr);
          const Er = new Rr.b(null);
          switch (Er._isCube = !0, Er._texture = Sr, Nr[nr] = Er, xr) {
            case 0:
              rr._lodTextureLow = Er;
              break;
            case 1:
              rr._lodTextureMid = Er;
              break;
            case 2:
              rr._lodTextureHigh = Er
          }
        }
      }
      const pr = [];
      for (let or = 0; or < Wr.length; or++)
        for (let mr = 0; mr < 6; mr++) {
          const xr = Wr[or][mr],
            Vr = (0, tr.j)(xr),
            dr = new Blob([Vr], {
              type: Zr
            }),
            Rr = URL.createObjectURL(dr);
          let gr;
          if (Xr._features.forceBitmapOverHTMLImageElement) gr = Xr.createImageBitmap(dr, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Wr => await ur(Wr, Xr, nr, Er, Rr, mr, or, Sr, Nr, Br, rr)));
          else {
            const Wr = new Image;
            Wr.src = Rr, gr = new Promise(((xr, Vr) => {
              Wr.onload = () => {
                ur(Wr, Xr, nr, Er, Rr, mr, or, Sr, Nr, Br, rr).then((() => xr())).catch((rr => {
                  Vr(rr)
                }))
              }, Wr.onerror = rr => {
                Vr(rr)
              }
            }))
          }
          pr.push(gr)
        }
      if (await Promise.all(pr), Wr.length < gr) {
        let or;
        const mr = Math.pow(2, gr - 1 - Wr.length),
          xr = mr * mr * 4;
        switch (rr.type) {
          case 0:
            or = new Uint8Array(xr);
            break;
          case 2:
            or = new Uint16Array(xr);
            break;
          case 1:
            or = new Float32Array(xr)
        }
        for (let Vr = Wr.length; Vr < gr; Vr++)
          for (let Wr = 0; Wr < 6; Wr++) Xr._uploadArrayBufferViewToTexture(Br?.texture || rr, or, Wr, Vr)
      }
      if (Br) {
        const Wr = rr._irradianceTexture;
        rr._irradianceTexture = null, Xr._releaseTexture(rr), Br._swapAndDie(rr), rr._irradianceTexture = Wr
      }
      Er && Er.dispose(), Sr && (rr._lodTextureHigh && rr._lodTextureHigh._texture && (rr._lodTextureHigh._texture.isReady = !0), rr._lodTextureMid && rr._lodTextureMid._texture && (rr._lodTextureMid._texture.isReady = !0), rr._lodTextureLow && rr._lodTextureLow._texture && (rr._lodTextureLow._texture.isReady = !0))
    }

    function yr(rr, Wr) {
      const or = (Wr = Mr(Wr)).irradiance;
      if (!or) return;
      const mr = new Zr.d;
      xr.j.FromArrayToRef(or.x, 0, mr.x), xr.j.FromArrayToRef(or.y, 0, mr.y), xr.j.FromArrayToRef(or.z, 0, mr.z), xr.j.FromArrayToRef(or.xx, 0, mr.xx), xr.j.FromArrayToRef(or.yy, 0, mr.yy), xr.j.FromArrayToRef(or.zz, 0, mr.zz), xr.j.FromArrayToRef(or.yz, 0, mr.yz), xr.j.FromArrayToRef(or.zx, 0, mr.zx), xr.j.FromArrayToRef(or.xy, 0, mr.xy), rr._sphericalPolynomial = mr
    }
    var ir = or(53788);
    let Pr = !1;
    class jr {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(rr, Wr, or, mr, xr) {
        if (Array.isArray(rr)) return;
        const Vr = vr(rr);
        if (Vr) {
          Wr.width = Vr.width, Wr.height = Vr.width;
          try {
            Pr || (Pr = !0, Rr.b.prototype._sphericalPolynomialTargetSize = 0, Rr.b.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(Rr.b.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = ir.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((rr => {
                    this._texture._sphericalPolynomial = rr, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(rr) {
                this._texture && (this._texture._sphericalPolynomial = rr)
              },
              enumerable: !0,
              configurable: !0
            })), yr(Wr, Vr), Hr(Wr, rr, Vr).then((() => {
              Wr.isReady = !0, Wr.onLoadedObservable.notifyObservers(Wr), Wr.onLoadedObservable.clear(), mr && mr()
            }), (rr => {
              xr?.("Can not upload environment levels", rr)
            }))
          } catch (Zr) {
            xr?.("Can not upload environment file", Zr)
          }
        } else xr && xr("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  53821: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr,
      h: () => Xr
    });
    var mr = or(41544),
      xr = or(41637),
      Vr = or(41203),
      Zr = or(41222),
      dr = or(41724);
    const Rr = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class gr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rr;
        this._fullscreenViewport = new xr.d(0, 0, 1, 1);
        const or = Wr.positions ?? Rr.positions,
          Vr = Wr.indices ?? Rr.indices;
        this.engine = rr, this._vertexBuffers = {
          [mr.p.PositionKind]: new mr.p(rr, or, mr.p.PositionKind, !1, !1, 2)
        }, this._indexBuffer = rr.createIndexBuffer(Vr), this._indexBufferLength = Vr.length, this._onContextRestoredObserver = rr.xmr.add((() => {
          this._indexBuffer = rr.createIndexBuffer(Vr);
          for (const rr in this._vertexBuffers) {
            this._vertexBuffers[rr]._rebuild()
          }
        }))
      }
      setViewport() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(rr)
      }
      bindBuffers(rr) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, rr)
      }
      applyEffectWrapper(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Wr, this.engine.stencilState.stencilTest = or, this.engine.enableEffect(rr.drawWrapper), this.bindBuffers(rr.effect), rr.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(rr) {
        return void 0 !== rr.renderTarget
      }
      render(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!rr.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const or = null === Wr ? null : this._isRenderTargetTexture(Wr) ? Wr.renderTarget : Wr;
        or && this.engine.bindFramebuffer(or), this.applyEffectWrapper(rr), this.draw(), or && this.engine.unBindFramebuffer(or), this.restoreStates()
      }
      dispose() {
        const rr = this._vertexBuffers[mr.p.PositionKind];
        rr && (rr.dispose(), delete this._vertexBuffers[mr.p.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.xmr.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Xr {
      static RegisterShaderCodeProcessing(rr, Wr) {
        Wr ? Xr._CustomShaderCodeProcessing[rr ?? ""] = Wr : delete Xr._CustomShaderCodeProcessing[rr ?? ""]
      }
      static _GetShaderCodeProcessing(rr) {
        return Xr._CustomShaderCodeProcessing[rr] ?? Xr._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(rr) {
        this.options.name = rr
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
      set effect(rr) {
        this._drawWrapper.effect = rr
      }
      constructor(rr) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new Vr.e(void 0, !0), this.onApplyObservable = new Vr.e, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...rr,
          name: rr.name || "effectWrapper",
          engine: rr.engine,
          uniforms: rr.uniforms || rr.uniformNames || [],
          uniformNames: void 0,
          samplers: rr.samplers || rr.samplerNames || [],
          samplerNames: void 0,
          attributeNames: rr.attributeNames || ["position"],
          uniformBuffers: rr.uniformBuffers || [],
          defines: rr.defines || "",
          useShaderStore: rr.useShaderStore || !1,
          vertexUrl: rr.vertexUrl || rr.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: rr.fragmentShader || "pass",
          indexParameters: rr.indexParameters,
          blockCompilation: rr.blockCompilation || !1,
          shaderLanguage: rr.shaderLanguage || 0,
          onCompiled: rr.onCompiled || void 0,
          extraInitializations: rr.extraInitializations || void 0,
          extraInitializationsAsync: rr.extraInitializationsAsync || void 0,
          useAsPostProcess: rr.useAsPostProcess ?? !1,
          allowEmptySourceTexture: rr.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), rr.vertexUrl || rr.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.xmr.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new dr.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Wr = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Wr, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          mr = arguments.length > 2 ? arguments[2] : void 0,
          xr = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, xr && this._importPromises.push(...xr);
        const Vr = this.options.engine.isWebGPU && !Xr.ForceGLSL;
        this._gatherImports(Vr, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Vr && this._webGPUReady ? or.e(366).then((() => or(64692))) : or.e(367).then((() => or(64699)))), void 0 !== mr && mr(Vr, this._importPromises), Vr && this._webGPUReady && (this.options.shaderLanguage = 1), rr || this.updateEffect(Wr)
      }
      updateEffect() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          mr = arguments.length > 3 ? arguments[3] : void 0,
          xr = arguments.length > 4 ? arguments[4] : void 0,
          Vr = arguments.length > 5 ? arguments[5] : void 0,
          dr = arguments.length > 6 ? arguments[6] : void 0,
          Rr = arguments.length > 7 ? arguments[7] : void 0;
        const gr = Xr._GetShaderCodeProcessing(this.name);
        if (gr?.defineCustomBindings) {
          const mr = Wr?.slice() ?? [];
          mr.push(...this.options.uniforms);
          const xr = or?.slice() ?? [];
          xr.push(...this.options.samplers), rr = gr.defineCustomBindings(this.name, rr, mr, xr), Wr = mr, or = xr
        }
        this.options.defines = rr || "";
        const nr = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let Sr;
        Sr = this.options.extraInitializationsAsync ? async () => {
          await (nr?.()), await this.options.extraInitializationsAsync()
        }: nr, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: dr ?? this._shaderPath.vertex,
          fragment: Rr ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Wr || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: or || this.options.samplers,
          defines: null !== rr ? rr : "",
          fallbacks: null,
          onCompiled: xr ?? this.options.onCompiled,
          onError: Vr ?? null,
          indexParameters: mr || this.options.indexParameters,
          processCodeAfterIncludes: gr?.processCodeAfterIncludes ? (rr, Wr) => gr.processCodeAfterIncludes(this.name, rr, Wr) : null,
          processFinalCode: gr?.processFinalCode ? (rr, Wr) => gr.processFinalCode(this.name, rr, Wr) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: Sr
        }, this.options.engine) : this._drawWrapper.effect = new Zr.b(this._shaderPath, this.options.attributeNames, Wr || this.options.uniforms, or || this.options.samplerNames, this.options.engine, rr, void 0, xr || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, Sr), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !rr && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Xr._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.pD().xmr.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Xr.ForceGLSL = !1, Xr._CustomShaderCodeProcessing = {}
  },
  53788: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => gr
    });
    var mr = or(41374),
      xr = or(41396),
      Vr = or(41368),
      Zr = or(41379),
      dr = or(41457);
    class Rr {
      constructor(rr, Wr, or, mr) {
        this.name = rr, this.worldAxisForNormal = Wr, this.worldAxisForFileX = or, this.worldAxisForFileY = mr
      }
    }
    class gr {
      static _NearestPow2Floor(rr) {
        return rr <= 1 ? 1 : 1 << Math.floor(Math.log2(rr))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(rr) {
        if (!rr.isCube) return null;
        rr.U_()?.pD().flushFramebuffer();
        const Wr = rr.getSize().width,
          or = rr._sphericalPolynomialTargetSize,
          mr = or > 0 ? this._NearestPow2Floor(or) : 0,
          xr = !rr.noMipmap && !0 === rr._texture?.generateMipMaps,
          Vr = mr > 0 && mr < Wr && xr,
          Zr = Vr ? Math.max(0, Math.round(Math.log2(Wr / mr))) : 0,
          dr = Vr ? Math.max(1, Math.floor(Wr / Math.pow(2, Zr))) : Wr,
          Rr = rr.readPixels(0, Zr, void 0, !1),
          gr = rr.readPixels(1, Zr, void 0, !1);
        let Xr, nr;
        rr.isRenderTarget ? (Xr = rr.readPixels(3, Zr, void 0, !1), nr = rr.readPixels(2, Zr, void 0, !1)) : (Xr = rr.readPixels(2, Zr, void 0, !1), nr = rr.readPixels(3, Zr, void 0, !1));
        const Sr = rr.readPixels(4, Zr, void 0, !1),
          Er = rr.readPixels(5, Zr, void 0, !1),
          Br = rr.gammaSpace,
          Nr = mr > 0 && mr < Wr && !Vr;
        return new Promise((rr => {
          Promise.all([gr, Rr, Xr, nr, Sr, Er]).then((or => {
            let [xr, Vr, Zr, Rr, gr, Xr] = or, nr = dr;
            if (Nr) {
              const rr = 4;
              xr = this._DownsampleFace(xr, Wr, mr, rr), Vr = this._DownsampleFace(Vr, Wr, mr, rr), Zr = this._DownsampleFace(Zr, Wr, mr, rr), Rr = this._DownsampleFace(Rr, Wr, mr, rr), gr = this._DownsampleFace(gr, Wr, mr, rr), Xr = this._DownsampleFace(Xr, Wr, mr, rr), nr = mr
            }
            const Sr = {
              size: nr,
              right: Vr,
              left: xr,
              up: Zr,
              down: Rr,
              front: gr,
              back: Xr,
              format: 5,
              type: xr instanceof Float32Array ? 1 : 0,
              gammaSpace: Br
            };
            rr(this.ConvertCubeMapToSphericalPolynomial(Sr))
          }))
        }))
      }
      static _AreaElement(rr, Wr) {
        return Math.atan2(rr * Wr, Math.sqrt(rr * rr + Wr * Wr + 1))
      }
      static _DownsampleFace(rr, Wr, or, mr) {
        const xr = rr instanceof Float32Array ? rr : Float32Array.from(rr),
          Vr = or * or * mr,
          Zr = new Float32Array(Vr),
          dr = Wr / or,
          Rr = 1 / (dr * dr);
        for (let Xr = 0; Xr < or; Xr++) {
          const rr = Math.floor(Xr * dr),
            Vr = Math.floor((Xr + 1) * dr);
          for (let gr = 0; gr < or; gr++) {
            const nr = Math.floor(gr * dr),
              Sr = Math.floor((gr + 1) * dr),
              Er = (Xr * or + gr) * mr;
            for (let or = 0; or < mr; or++) {
              let dr = 0;
              for (let Zr = rr; Zr < Vr; Zr++)
                for (let rr = nr; rr < Sr; rr++) dr += xr[(Zr * Wr + rr) * mr + or];
              Zr[Er + or] = dr * Rr
            }
          }
        }
        if (rr instanceof Float32Array) return Zr;
        const gr = new(0, rr.constructor)(Vr);
        for (let Xr = 0; Xr < Vr; Xr++) gr[Xr] = Zr[Xr] + .5 | 0;
        return gr
      }
      static ConvertCubeMapToSphericalPolynomial(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const or = Wr > 0 ? this._NearestPow2Floor(Wr) : 0;
        if (or > 0 && rr.size > or) {
          const Wr = 5 === rr.format ? 4 : 3,
            mr = ["right", "left", "up", "down", "front", "back"],
            xr = {};
          for (const Vr of mr) xr[Vr] = this._DownsampleFace(rr[Vr], rr.size, or, Wr);
          rr = {
            ...rr,
            ...xr,
            size: or
          }
        }
        const mr = new Vr.c;
        let Rr = 0;
        const gr = 2 / rr.size,
          Xr = gr,
          nr = .5 * gr,
          Sr = nr - 1;
        for (let Vr = 0; Vr < 6; Vr++) {
          const Wr = this._FileFaces[Vr],
            or = rr[Wr.name];
          let Er = Sr;
          const Br = 5 === rr.format ? 4 : 3;
          for (let Vr = 0; Vr < rr.size; Vr++) {
            let Nr = Sr;
            for (let Xr = 0; Xr < rr.size; Xr++) {
              const Sr = Wr.worldAxisForFileX.scale(Nr).add(Wr.worldAxisForFileY.scale(Er)).add(Wr.worldAxisForNormal);
              Sr.normalize();
              const Ur = this._AreaElement(Nr - nr, Er - nr) - this._AreaElement(Nr - nr, Er + nr) - this._AreaElement(Nr + nr, Er - nr) + this._AreaElement(Nr + nr, Er + nr);
              let zr = or[Vr * rr.size * Br + Xr * Br + 0],
                Dr = or[Vr * rr.size * Br + Xr * Br + 1],
                pr = or[Vr * rr.size * Br + Xr * Br + 2];
              isNaN(zr) && (zr = 0), isNaN(Dr) && (Dr = 0), isNaN(pr) && (pr = 0), 0 === rr.type && (zr /= 255, Dr /= 255, pr /= 255), rr.gammaSpace && (zr = Math.pow((0, xr.d)(zr), Zr.k), Dr = Math.pow((0, xr.d)(Dr), Zr.k), pr = Math.pow((0, xr.d)(pr), Zr.k));
              const Kr = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const rr = Math.max(zr, Dr, pr);
                if (rr > Kr) {
                  const Wr = Kr / rr;
                  zr *= Wr, Dr *= Wr, pr *= Wr
                }
              } else zr = (0, xr.d)(zr, 0, Kr), Dr = (0, xr.d)(Dr, 0, Kr), pr = (0, xr.d)(pr, 0, Kr);
              const Lr = new dr.d(zr, Dr, pr);
              mr.addLight(Sr, Lr, Ur), Rr += Ur, Nr += gr
            }
            Er += Xr
          }
        }
        const Er = 6 * (4 * Math.PI) / 6 / Rr;
        return mr.scaleInPlace(Er), mr.convertIncidentRadianceToIrradiance(), mr.convertIrradianceToLambertianRadiance(), Vr.d.FromHarmonics(mr)
      }
    }
    gr._FileFaces = [new Rr("right", new mr.j(1, 0, 0), new mr.j(0, 0, -1), new mr.j(0, -1, 0)), new Rr("left", new mr.j(-1, 0, 0), new mr.j(0, 0, 1), new mr.j(0, -1, 0)), new Rr("up", new mr.j(0, 1, 0), new mr.j(1, 0, 0), new mr.j(0, 0, 1)), new Rr("down", new mr.j(0, -1, 0), new mr.j(1, 0, 0), new mr.j(0, 0, -1)), new Rr("front", new mr.j(0, 0, 1), new mr.j(1, 0, 0), new mr.j(0, -1, 0)), new Rr("back", new mr.j(0, 0, -1), new mr.j(-1, 0, 0), new mr.j(0, -1, 0))], gr.MAX_HDRI_VALUE = 4096, gr.PRESERVE_CLAMPED_COLORS = !1
  },
  53825: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      Dispose: () => Dr,
      DumpData: () => zr,
      DumpDataAsync: () => Ur,
      DumpFramebuffer: () => Nr,
      DumpTools: () => pr,
      EncodeImageAsync: () => Br,
      RegisterDumpTools: () => Lr
    });
    var mr = or(41414),
      xr = or(53821),
      Vr = or(41513),
      Zr = or(41396),
      dr = or(41209),
      Rr = or(41230),
      gr = or(41474),
      Xr = or(41421);
    let nr = null;
    async function Sr() {
      return nr || (nr = async function() {
        const rr = dr.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        rr instanceof OffscreenCanvas && Rr.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Wr
        } = await Promise.resolve().then((() => or(41214)));
        if (!Wr.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const mr = new Wr(rr, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        dr.d.Instances.pop(), dr.d.OnEnginesDisposedObservable.add((rr => {
          mr && rr !== mr && !mr.i4 && 0 === dr.d.Instances.length && Dr()
        })), mr.getCaps().parallelShaderCompile = void 0;
        const Vr = new xr.e(mr),
          {
            passPixelShader: Zr
          } = await or.e(375).then((() => or(64756))),
          gr = new xr.h({
            engine: mr,
            name: Zr.name,
            fragmentShader: Zr.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: rr,
          dumpEngine: {
            engine: mr,
            renderer: Vr,
            wrapper: gr
          }
        }
      }()), await nr
    }
    let Er = (() => {
      var rr;
      let Wr, or = [];
      return rr = class {
        static async EncodeImageAsync(rr, Wr, or, mr, xr, Zr) {
          const dr = await Sr(),
            Rr = dr.dumpEngine;
          Rr.engine.setSize(Wr, or, !0);
          const gr = Rr.engine.createRawTexture(rr, Wr, or, 5, !1, !xr, 1);
          return Rr.renderer.setViewport(), Rr.renderer.applyEffectWrapper(Rr.wrapper), Rr.wrapper.effect._bindTexture("textureSampler", gr), Rr.renderer.draw(), gr.dispose(), await new Promise(((rr, Wr) => {
            Vr.g.ToBlob(dr.canvas, (or => {
              or ? rr(or) : Wr(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), mr, Zr)
          }))
        }
      }, (() => {
        const xr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Wr = [Xr.f], (0, mr.g)(rr, null, Wr, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: rr => "EncodeImageAsync" in rr,
            get: rr => rr.EncodeImageAsync
          },
          metadata: xr
        }, null, or), xr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: xr
        }), (0, mr.k)(rr, or)
      })(), rr
    })();
    const Br = Er.EncodeImageAsync;
    async function Nr(rr, Wr, or, mr) {
      let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Vr = arguments.length > 5 ? arguments[5] : void 0,
        Zr = arguments.length > 6 ? arguments[6] : void 0;
      const dr = await or.readPixels(0, 0, rr, Wr);
      zr(rr, Wr, new Uint8Array(dr.buffer), mr, xr, Vr, !0, void 0, Zr)
    }
    async function Ur(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        xr = arguments.length > 4 ? arguments[4] : void 0,
        dr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Xr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        nr = arguments.length > 7 ? arguments[7] : void 0;
      if (or instanceof Float32Array) {
        const rr = new Uint8Array(or.length);
        let Wr = or.length;
        for (; Wr--;) {
          const mr = or[Wr];
          rr[Wr] = Math.round(255 * (0, Zr.d)(mr))
        }
        or = rr
      }
      const Sr = await Er.EncodeImageAsync(or, rr, Wr, mr, dr, nr);
      void 0 !== xr && Vr.g.DownloadBlob(Sr, xr), Sr.type !== mr && Rr.c.Warn(`DumpData: The requested mimeType '${mr}' is not supported. The result has mimeType '${Sr.type}' instead.`);
      const Br = await Sr.arrayBuffer();
      return Xr ? Br : `data:${mr};base64,${(0,gr.g)(Br)}`
    }

    function zr(rr, Wr, or, mr) {
      let xr = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== xr || mr || (xr = ""), Ur(rr, Wr, or, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", xr, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((rr => {
        mr && mr(rr)
      }))
    }

    function Dr() {
      nr && (nr?.then((rr => {
        rr.canvas instanceof HTMLCanvasElement && rr.canvas.remove(), rr.dumpEngine && (rr.dumpEngine.engine.dispose(), rr.dumpEngine.renderer.dispose(), rr.dumpEngine.wrapper.dispose())
      })), nr = null)
    }
    const pr = {
      DumpData: zr,
      DumpDataAsync: Ur,
      DumpFramebuffer: Nr,
      Dispose: Dr
    };
    let Kr = !1;

    function Lr() {
      if (Kr) return;
      Kr = !0;
      Vr.g.DumpData = zr, Vr.g.DumpDataAsync = Ur, Vr.g.DumpFramebuffer = Nr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);