export const id = 381;
export const ids = [381];
export const modules = {
  55884: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      _ENVTextureLoader: () => kR
    });
    var rk = jk(43266),
      Yk = jk(43312),
      Qk = jk(43326),
      wk = jk(43307),
      Tk = jk(43162),
      ck = jk(43339),
      yk = (jk(43416), jk(43345)),
      Uk = jk(43435),
      Ak = jk(43169),
      Ck = jk(43181),
      Ek = jk(43352),
      Gk = jk(43369),
      Lk = jk(43336),
      Dk = jk(43228),
      bk = jk(55893);
    let Bk = (() => {
        var kk;
        let Rk, Qk, wk, Tk, ck, Ck, Dk, Bk, Ik, lk, Sk, qk, nk, Kk, ak, pk, zk = [],
          Fk = [],
          Hk = [],
          Zk = [],
          tk = [],
          Xk = [],
          xk = [],
          Jk = [],
          Nk = [],
          vk = [],
          fk = [],
          ik = [],
          Vk = [],
          sk = [],
          uk = [],
          Pk = [],
          mk = [],
          hk = [],
          gk = [],
          ek = [],
          Wk = [],
          Ok = [],
          Mk = [],
          kR = [],
          RR = [],
          jR = [],
          rR = [],
          YR = [],
          QR = [];
        return kk = class {
          static get ForceGLSL() {
            return bk.e.ForceGLSL
          }
          static set ForceGLSL(kk) {
            bk.e.ForceGLSL = kk
          }
          static RegisterShaderCodeProcessing(kk, Rk) {
            bk.e.RegisterShaderCodeProcessing(kk, Rk)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(kk) {
            this._effectWrapper.name = kk
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(kk) {
            this._effectWrapper.alphaMode = kk
          }
          get samples() {
            return this._samples
          }
          set samples(kk) {
            this._samples = Math.min(kk, this._engine.getCaps().maxMSAASamples), this._textures.forEach((kk => {
              kk.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(kk) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), kk && (this._onActivateObserver = this.onActivateObservable.add(kk))
          }
          set onSizeChanged(kk) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(kk)
          }
          set onApply(kk) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(kk)
          }
          set onBeforeRender(kk) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(kk)
          }
          set onAfterRender(kk) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(kk)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(kk) {
            this._forcedOutputTexture = kk
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.Rrk
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.jrk(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Rk, jk, rk, Qk, wk, Tk) {
            let ck = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              Ck = arguments.length > 7 ? arguments[7] : void 0,
              Ek = arguments.length > 8 ? arguments[8] : void 0,
              Gk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Lk = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              Dk = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Bk = arguments.length > 12 ? arguments[12] : void 0,
              Ik = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              lk = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Sk = arguments.length > 15 ? arguments[15] : void 0,
              qk = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, yk.j)(this, zk), null), this.uniqueId = (0, yk.j)(this, Fk, void 0), this.width = ((0, yk.j)(this, Hk), (0, yk.j)(this, Zk, -1)), this.height = ((0, yk.j)(this, tk), (0, yk.j)(this, Xk, -1)), this.nodeMaterialSource = ((0, yk.j)(this, xk), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, yk.j)(this, Jk, void 0), this.clearColor = ((0, yk.j)(this, Nk), (0, yk.j)(this, vk, void 0)), this.autoClear = ((0, yk.j)(this, fk), (0, yk.j)(this, ik, !0)), this.forceAutoClearInAlphaMode = ((0, yk.j)(this, Vk), (0, yk.j)(this, sk, !1)), this.alphaConstants = ((0, yk.j)(this, uk), (0, yk.j)(this, Pk, void 0)), this.animations = ((0, yk.j)(this, mk), []), this.enablePixelPerfectMode = (0, yk.j)(this, hk, !1), this.forceFullscreenViewport = ((0, yk.j)(this, gk), (0, yk.j)(this, ek, !0)), this.inspectableCustomProperties = (0, yk.j)(this, Wk), this.scaleMode = (0, yk.j)(this, Ok, 1), this.alwaysForcePOT = ((0, yk.j)(this, Mk), (0, yk.j)(this, kR, !1)), this._samples = ((0, yk.j)(this, RR), (0, yk.j)(this, jR, 1)), this.adaptScaleToCurrentViewport = ((0, yk.j)(this, rR), (0, yk.j)(this, YR, !1)), this.doNotSerialize = ((0, yk.j)(this, QR), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Uk.i(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Yk.n(1, 1), this._texelSize = Yk.n.Zero(), this.onActivateObservable = new Ak.e, this.onSizeChangedObservable = new Ak.e, this.onApplyObservable = new Ak.e, this.onBeforeRenderObservable = new Ak.e, this.onAfterRenderObservable = new Ak.e, this.H6 = new Ak.e, dk();
            let nk, Kk = 1,
              ak = null;
            if (rk && !Array.isArray(rk)) {
              const kk = rk;
              rk = kk.uniforms ?? null, Qk = kk.samplers ?? null, Kk = kk.size ?? 1, Tk = kk.camera ?? null, ck = kk.samplingMode ?? 1, Ck = kk.engine, Ek = kk.reusable, Gk = Array.isArray(kk.defines) ? kk.defines.join("\n") : kk.defines ?? null, Lk = kk.textureType ?? 0, Dk = kk.vertexUrl ?? "postprocess", Bk = kk.indexParameters, Ik = kk.blockCompilation ?? !1, lk = kk.textureFormat ?? 5, Sk = kk.shaderLanguage ?? 0, ak = kk.uniformBuffers ?? null, qk = kk.extraInitializations, nk = kk.effectWrapper
            } else wk && (Kk = "number" === typeof wk ? wk : {
              width: wk.width,
              height: wk.height
            });
            if (this._useExistingThinPostProcess = !!nk, this._effectWrapper = nk ?? new bk.e({
                name: Rk,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: jk,
                engine: Ck || Tk?.e_().YB(),
                uniforms: rk,
                samplers: Qk,
                uniformBuffers: ak,
                defines: Gk,
                vertexUrl: Dk,
                indexParameters: Bk,
                blockCompilation: !0,
                shaderLanguage: Sk,
                extraInitializations: void 0
              }), this.name = Rk, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Tk ? (this.Rrk = Tk, this._scene = Tk.e_(), Tk.attachPostProcess(this), this._engine = this._scene.YB(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : Ck && (this._engine = Ck, this._engine.postProcesses.push(this)), this._options = Kk, this.renderTargetSamplingMode = ck || 1, this._reusable = Ek || !1, this._textureType = Lk, this._textureFormat = lk, this._shaderLanguage = Sk || 0, this._samplers = Qk || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = jk, this._vertexUrl = Dk, this._parameters = rk || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = ak || [], this._indexParameters = Bk, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Rk = [];
              this._gatherImports(this._engine.isWebGPU && !kk.ForceGLSL, Rk), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(Ik, Gk, qk, Rk)
            }
          }
          _gatherImports() {
            let kk = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? kk.push(Promise.all([jk.e(413).then((() => jk(66940)))])) : kk.push(Promise.all([jk.e(414).then((() => jk(66944)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          YB() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(kk) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = kk, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Uk.i(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              rk = arguments.length > 3 ? arguments[3] : void 0,
              Yk = arguments.length > 4 ? arguments[4] : void 0,
              Qk = arguments.length > 5 ? arguments[5] : void 0,
              wk = arguments.length > 6 ? arguments[6] : void 0,
              Tk = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(kk, Rk, jk, rk, Yk, Qk, wk, Tk), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(kk, Rk) {
            let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Yk = 0; Yk < this._textureCache.length; Yk++)
              if (this._textureCache[Yk].texture.width === kk.width && this._textureCache[Yk].texture.height === kk.height && this._textureCache[Yk].postProcessChannel === jk && this._textureCache[Yk].texture._generateDepthBuffer === Rk.generateDepthBuffer && this._textureCache[Yk].texture.samples === Rk.samples) return this._textureCache[Yk].texture;
            const rk = this._engine.createRenderTargetTexture(kk, Rk);
            return this._textureCache.push({
              texture: rk,
              postProcessChannel: jk,
              lastUsedRenderId: -1
            }), rk
          }
          _flushTextureCache() {
            const kk = this._renderId;
            for (let Rk = this._textureCache.length - 1; Rk >= 0; Rk--)
              if (kk - this._textureCache[Rk].lastUsedRenderId > 100) {
                let kk = !1;
                for (let jk = 0; jk < this._textures.length; jk++)
                  if (this._textures.data[jk] === this._textureCache[Rk].texture) {
                    kk = !0;
                    break
                  } kk || (this._textureCache[Rk].texture.dispose(), this._textureCache.splice(Rk, 1))
              }
          }
          resize(kk, Rk) {
            let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = kk, this.height = Rk;
            let Qk = null;
            if (jk)
              for (let ck = 0; ck < jk._postProcesses.length; ck++)
                if (null !== jk._postProcesses[ck]) {
                  Qk = jk._postProcesses[ck];
                  break
                } const wk = {
                width: this.width,
                height: this.height
              },
              Tk = {
                generateMipMaps: rk,
                generateDepthBuffer: Yk || Qk === this,
                generateStencilBuffer: (Yk || Qk === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(wk, Tk, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(wk, Tk, 1)), this._texelSize.jrk(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let kk;
            if (this._shareOutputWithPostProcess) kk = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) kk = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Rk;
              kk = this.inputTexture;
              for (let jk = 0; jk < this._textureCache.length; jk++)
                if (this._textureCache[jk].texture === kk) {
                  Rk = this._textureCache[jk];
                  break
                } Rk && (Rk.lastUsedRenderId = this._renderId)
            }
            return kk
          }
          activate(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              jk = arguments.length > 2 ? arguments[2] : void 0;
            const Yk = null === kk || void 0 !== kk.cameraRigMode ? kk || this.Rrk : null,
              Qk = Yk?.e_() ?? kk,
              wk = Qk.YB(),
              Tk = wk.getCaps().maxTextureSize,
              ck = (Rk ? Rk.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              yk = (Rk ? Rk.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Uk = this._options.width || ck,
              Ak = this._options.height || yk;
            const Ck = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Ek = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const kk = wk.currentViewport;
                kk && (Uk *= kk.width, Ak *= kk.height)
              }(Ck || this.alwaysForcePOT) && (this._options.width || (Uk = wk.needPOTTextures ? (0, rk.g)(Uk, Tk, this.scaleMode) : Uk), this._options.height || (Ak = wk.needPOTTextures ? (0, rk.g)(Ak, Tk, this.scaleMode) : Ak)), this.width === Uk && this.height === Ak && (Ek = this._getTarget()) || this.resize(Uk, Ak, Yk, Ck, jk), this._textures.forEach((kk => {
                kk.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(kk, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Ek || (Ek = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.jrk(ck / Uk, yk / Ak), this._engine.bindFramebuffer(Ek, 0, ck, yk, this.forceFullscreenViewport)) : (this._scaleRatio.jrk(1, 1), this._engine.bindFramebuffer(Ek, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Yk), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Qk.clearColor, Qk._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Ek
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
            let kk;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.YB().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), kk = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", kk?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let kk = this._textureCache.length - 1; kk >= 0; kk--) this._textureCache[kk].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(kk) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = kk.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(kk) {
            let Rk;
            if (kk = kk || this.Rrk, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Rk = this._parentContainer.postProcesses.indexOf(this), Rk > -1 && this._parentContainer.postProcesses.splice(Rk, 1), this._parentContainer = null), Rk = this._engine.postProcesses.indexOf(this), -1 !== Rk && this._engine.postProcesses.splice(Rk, 1), this.H6.notifyObservers(), kk) {
              if (kk.detachPostProcess(this), Rk = kk._postProcesses.indexOf(this), 0 === Rk && kk._postProcesses.length > 0) {
                const kk = this.Rrk._getFirstPostProcess();
                kk && kk.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const kk = Gk.d.Serialize(this),
              Rk = this.getCamera() || this._scene && this._scene.activeCamera;
            return kk.customType = "BABYLON." + this.getClassName(), kk.cameraId = Rk ? Rk.id : null, kk.reusable = this._reusable, kk.textureType = this._textureType, kk.fragmentUrl = this._fragmentUrl, kk.parameters = this._parameters, kk.samplers = this._samplers, kk.uniformBuffers = this._uniformBuffers, kk.options = this._options, kk.defines = this._postProcessDefines, kk.textureFormat = this._textureFormat, kk.vertexUrl = this._vertexUrl, kk.indexParameters = this._indexParameters, kk
          }
          clone() {
            const Rk = this.serialize();
            Rk._engine = this._engine, Rk.cameraId = null;
            const jk = kk.Parse(Rk, this._scene, "");
            return jk ? (jk.onActivateObservable = this.onActivateObservable.clone(), jk.onSizeChangedObservable = this.onSizeChangedObservable.clone(), jk.onApplyObservable = this.onApplyObservable.clone(), jk.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), jk.onAfterRenderObservable = this.onAfterRenderObservable.clone(), jk._prePassEffectConfiguration = this._prePassEffectConfiguration, jk) : null
          }
          static Parse(kk, Rk, jk) {
            const rk = (0, Lk.c)(kk.customType);
            if (!rk || !rk._Parse) return null;
            const Yk = Rk ? Rk.getCameraById(kk.cameraId) : null;
            return rk._Parse(kk, Yk, Rk, jk)
          }
          static _Parse(Rk, jk, rk, Yk) {
            return Gk.d.Parse((() => new kk(Rk.name, Rk.fragmentUrl, Rk.parameters, Rk.samplers, Rk.options, jk, Rk.renderTargetSamplingMode, Rk._engine, Rk.reusable, Rk.defines, Rk.textureType, Rk.vertexUrl, Rk.indexParameters, !1, Rk.textureFormat)), Rk, rk, Yk)
          }
        }, (() => {
          const jk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Rk = [(0, Ek.L)()], Qk = [(0, Ek.L)()], wk = [(0, Ek.L)()], Tk = [(0, Ek.L)()], ck = [(0, Ek.L)()], Ck = [(0, Ek.n)()], Dk = [(0, Ek.L)()], Bk = [(0, Ek.L)()], Ik = [(0, Ek.L)()], lk = [(0, Ek.L)()], Sk = [(0, Ek.L)()], qk = [(0, Ek.L)()], nk = [(0, Ek.L)()], Kk = [(0, Ek.L)()], ak = [(0, Ek.L)("samples")], pk = [(0, Ek.L)()], (0, yk.i)(kk, null, Qk, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: kk => "name" in kk,
              get: kk => kk.name
            },
            metadata: jk
          }, null, zk), (0, yk.i)(kk, null, Ik, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "alphaMode" in kk,
              get: kk => kk.alphaMode
            },
            metadata: jk
          }, null, zk), (0, yk.i)(null, null, Rk, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: kk => "uniqueId" in kk,
              get: kk => kk.uniqueId,
              set: (kk, Rk) => {
                kk.uniqueId = Rk
              }
            },
            metadata: jk
          }, Fk, Hk), (0, yk.i)(null, null, wk, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: kk => "width" in kk,
              get: kk => kk.width,
              set: (kk, Rk) => {
                kk.width = Rk
              }
            },
            metadata: jk
          }, Zk, tk), (0, yk.i)(null, null, Tk, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: kk => "height" in kk,
              get: kk => kk.height,
              set: (kk, Rk) => {
                kk.height = Rk
              }
            },
            metadata: jk
          }, Xk, xk), (0, yk.i)(null, null, ck, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "renderTargetSamplingMode" in kk,
              get: kk => kk.renderTargetSamplingMode,
              set: (kk, Rk) => {
                kk.renderTargetSamplingMode = Rk
              }
            },
            metadata: jk
          }, Jk, Nk), (0, yk.i)(null, null, Ck, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: kk => "clearColor" in kk,
              get: kk => kk.clearColor,
              set: (kk, Rk) => {
                kk.clearColor = Rk
              }
            },
            metadata: jk
          }, vk, fk), (0, yk.i)(null, null, Dk, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: kk => "autoClear" in kk,
              get: kk => kk.autoClear,
              set: (kk, Rk) => {
                kk.autoClear = Rk
              }
            },
            metadata: jk
          }, ik, Vk), (0, yk.i)(null, null, Bk, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "forceAutoClearInAlphaMode" in kk,
              get: kk => kk.forceAutoClearInAlphaMode,
              set: (kk, Rk) => {
                kk.forceAutoClearInAlphaMode = Rk
              }
            },
            metadata: jk
          }, sk, uk), (0, yk.i)(null, null, lk, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: kk => "alphaConstants" in kk,
              get: kk => kk.alphaConstants,
              set: (kk, Rk) => {
                kk.alphaConstants = Rk
              }
            },
            metadata: jk
          }, Pk, mk), (0, yk.i)(null, null, Sk, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "enablePixelPerfectMode" in kk,
              get: kk => kk.enablePixelPerfectMode,
              set: (kk, Rk) => {
                kk.enablePixelPerfectMode = Rk
              }
            },
            metadata: jk
          }, hk, gk), (0, yk.i)(null, null, qk, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: kk => "forceFullscreenViewport" in kk,
              get: kk => kk.forceFullscreenViewport,
              set: (kk, Rk) => {
                kk.forceFullscreenViewport = Rk
              }
            },
            metadata: jk
          }, ek, Wk), (0, yk.i)(null, null, nk, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "scaleMode" in kk,
              get: kk => kk.scaleMode,
              set: (kk, Rk) => {
                kk.scaleMode = Rk
              }
            },
            metadata: jk
          }, Ok, Mk), (0, yk.i)(null, null, Kk, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: kk => "alwaysForcePOT" in kk,
              get: kk => kk.alwaysForcePOT,
              set: (kk, Rk) => {
                kk.alwaysForcePOT = Rk
              }
            },
            metadata: jk
          }, kR, RR), (0, yk.i)(null, null, ak, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: kk => "_samples" in kk,
              get: kk => kk._samples,
              set: (kk, Rk) => {
                kk._samples = Rk
              }
            },
            metadata: jk
          }, jR, rR), (0, yk.i)(null, null, pk, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: kk => "adaptScaleToCurrentViewport" in kk,
              get: kk => kk.adaptScaleToCurrentViewport,
              set: (kk, Rk) => {
                kk.adaptScaleToCurrentViewport = Rk
              }
            },
            metadata: jk
          }, YR, QR), jk && Object.defineProperty(kk, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: jk
          })
        })(), kk
      })(),
      Ik = !1;

    function dk() {
      Ik || (Ik = !0, Dk.e.prototype.setTextureFromPostProcess = function(kk, Rk, jk) {
        let rk = null;
        Rk && (Rk._forcedOutputTexture ? rk = Rk._forcedOutputTexture : Rk._textures.data[Rk._currentRenderTextureInd] && (rk = Rk._textures.data[Rk._currentRenderTextureInd])), this._bindTexture(kk, rk?.texture ?? null, jk)
      }, Dk.e.prototype.setTextureFromPostProcessOutput = function(kk, Rk, jk) {
        this._bindTexture(kk, Rk?._outputTexture?.texture ?? null, jk)
      }, Ck.e.prototype.setTextureFromPostProcess = function(kk, Rk) {
        this._engine.setTextureFromPostProcess(this._samplers[kk], Rk, kk)
      }, Ck.e.prototype.setTextureFromPostProcessOutput = function(kk, Rk) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[kk], Rk, kk)
      }, (0, Lk.d)("BABYLON.PostProcess", Bk))
    }
    var lk = jk(43185),
      Sk = jk(45615),
      qk = jk(43473),
      nk = jk(43456),
      Kk = jk(43490),
      ak = jk(43323),
      pk = jk(43221),
      zk = jk(43543);
    class Fk {
      get renderList() {
        return this._renderList
      }
      set renderList(kk) {
        this._renderList !== kk && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), kk && (this._unObserveRenderList = (0, ak.j)(kk, this._renderListHasChanged)), this._renderList = kk)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(kk) {
        kk !== this._disableImageProcessing && (this._disableImageProcessing = kk, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(kk) {
        this._disableDepthPrePass = kk, this._renderingManager.disableDepthPrePass = kk
      }
      get name() {
        return this._name
      }
      set name(kk) {
        if (this._name !== kk) {
          if (this._name = kk, this._sceneUBOs)
            for (let kk = 0; kk < this._sceneUBOs.length; ++kk) this._sceneUBOs[kk].name = `Scene ubo #${kk} for ${this.name}`;
          if (this._scene)
            for (let kk = 0; kk < this._renderPassIds.length; ++kk) {
              const Rk = this._renderPassIds[kk];
              this._engine._renderPassNames[Rk] = `${this._name}#${kk}`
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
      setMaterialForRendering(kk, Rk) {
        let jk;
        jk = Array.isArray(kk) ? kk : [kk];
        for (let rk = 0; rk < jk.length; ++rk)
          for (let kk = 0; kk < this.options.numPasses; ++kk) {
            let Yk = jk[rk];
            jk[rk].Yrk && (Yk = jk[rk].Qrk), Yk.setMaterialForRenderPass(this._renderPassIds[kk], void 0 !== Rk ? Array.isArray(Rk) ? Rk[kk] : Rk : void 0)
          }
      }
      _freezeActiveMeshes(kk) {
        this._freezeActiveMeshesCancel = (0, pk.c)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, kk)
            for (let kk = 0; kk < this._activeMeshes.length; kk++) this._activeMeshes.data[kk]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((kk, Rk) => {
          this._freezeActiveMeshesCancel = null, Rk ? (lk.b.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), kk && lk.b.Error(kk)) : (lk.b.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), kk && (lk.b.Error(kk), kk.stack && lk.b.Error(kk.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let kk = 0; kk < this._activeMeshes.length; kk++) this._activeMeshes.data[kk]._unFreeze();
        this._isFrozen = !1
      }
      constructor(kk, Rk, jk) {
        this._unObserveRenderList = null, this._renderListHasChanged = (kk, Rk) => {
          const jk = this._renderList ? this._renderList.length : 0;
          if (0 === Rk && jk > 0 || 0 === jk)
            for (const rk of this._scene.meshes) rk._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new Ak.e, this.onAfterRenderObservable = new Ak.e, this.onBeforeRenderingManagerRenderObservable = new Ak.e, this.onAfterRenderingManagerRenderObservable = new Ak.e, this.onInitRenderingObservable = new Ak.e, this.onFinishRenderingObservable = new Ak.e, this.onFastPathRenderObservable = new Ak.e, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Uk.i(256), this._activeBoundingBoxes = new Uk.i(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = kk, this._scene = Rk, this._engine = this._scene.YB(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...jk
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Kk.d(Rk), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const kk of this._scene.lights) kk.getTypeID() === zk.d.LIGHTTYPEID_CLUSTERED_CONTAINER && kk.isSupported && kk._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let kk = 0; kk < this.options.numPasses; ++kk) this._engine.releaseRenderPassId(this._renderPassIds[kk]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let kk = 0; kk < this.options.numPasses; ++kk) this._renderPassIds[kk] = this._engine.createRenderPassId(`${this.name}#${kk}`)
      }
      _createSceneUBO(kk, Rk) {
        const jk = this._scene.YB(),
          rk = new nk.e(jk, void 0, Rk, kk, void 0, !1);
        return rk.addUniform("viewProjection", 16), Rk && rk.addUniform("viewProjectionR", 16), rk.addUniform("view", 16), rk.addUniform("projection", 16), rk.addUniform("vEyePosition", 4), rk.addUniform("inverseProjection", 16), rk
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const kk = this._engine._currentRenderTarget,
          Rk = !(!kk || !kk.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const kk = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${kk} for ${this.name}`, Rk)), this._sceneUBOIsMultiview.push(Rk)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Rk && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Rk), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Rk);
        const jk = this._sceneUBOs[this._currentSceneUBOIndex++];
        return jk.unbindEffect(), jk
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(kk) {
        this._refreshRate = kk, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(kk, Rk) {
        this.prepareRenderList(), this.initRender(kk, Rk);
        const jk = this._checkReadiness();
        return this.finishRender(), jk
      }
      prepareRenderList() {
        const kk = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Rk = 0; Rk < this._waitingRenderList.length; Rk++) {
              const jk = this._waitingRenderList[Rk],
                rk = kk.getMeshById(jk);
              rk && this.renderList.push(rk)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const kk = this._scene.meshes;
          for (let Rk = 0; Rk < kk.length; Rk++) {
            const jk = kk[Rk];
            this.renderListPredicate(jk) && this.renderList.push(jk)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(kk, Rk) {
        const jk = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), jk && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(jk.getViewMatrix(), jk.getProjectionMatrix(!0)), this._scene._activeCamera = jk, this._engine.setViewport(jk.rigParent ? jk.rigParent.viewport : jk.viewport, kk, Rk)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const kk = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (kk.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), kk._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== kk.activeCamera && kk.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), kk.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const jk = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[kk], this.onBeforeRenderObservable.notifyObservers(kk);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(kk);
        else {
          const Rk = this._prepareRenderingManager(kk),
            jk = this._scene.getOutlineRenderer?.(),
            rk = jk?.enabled;
          jk && (jk.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(kk), this._renderingManager.render(this.customRenderFunction, Rk, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(kk), jk && (jk.enabled = rk)
        }
        Rk || this.onAfterRenderObservable.notifyObservers(kk), this._engine.currentRenderPassId = jk
      }
      _checkReadiness() {
        const kk = this._scene,
          Rk = this._engine.currentRenderPassId;
        let jk = !0;
        kk.getViewMatrix() || kk.updateTransformMatrix();
        const rk = this.options.numPasses;
        for (let Yk = 0; Yk < rk && jk; Yk++) {
          const Rk = this.renderList ? this.renderList : kk.frameGraph ? kk.meshes : kk.getActiveMeshes().data,
            Qk = this.renderList || kk.frameGraph ? Rk.length : kk.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Yk], this.onBeforeRenderObservable.notifyObservers(Yk);
          let wk = null,
            Tk = Qk;
          this.getCustomRenderList && (wk = this.getCustomRenderList(Yk, Rk, Qk), wk && (Tk = wk.length)), wk || (wk = Rk), this.options.doNotChangeAspectRatio || kk.updateTransformMatrix(!0);
          for (let kk = 0; kk < Tk && jk; ++kk) {
            const Rk = wk[kk];
            if (!Rk.isEnabled() || Rk.isBlocked || !Rk.isVisible || !Rk.JF) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Rk, this.refreshRate, !0)) {
                jk = !1;
                continue
              }
            } else if (!Rk.isReady(!0)) {
              jk = !1;
              continue
            }
            let rk = Rk._edgesRenderer,
              Yk = Rk.hasThinInstances;
            if (Rk.Yrk) {
              const kk = Rk.Qrk;
              kk.edgesShareWithInstances && kk._edgesRenderer?.isEnabled && (rk = kk._edgesRenderer, Yk = !0)
            } else Rk.wrk && Rk.edgesShareWithInstances && (Yk = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && rk?.isEnabled && (rk.isReady(Yk) || (jk = !1))
          }
          if (this.renderParticles && kk.particlesEnabled) {
            const Rk = this.particleSystemList || kk.vF;
            for (const kk of Rk) kk.isReady() || (jk = !1)
          }
          if (this.renderSprites && kk.spritesEnabled) {
            const Rk = this.spriteManagerList || kk.spriteManagers;
            if (Rk)
              for (const rk of Rk) kk.activeCamera && 0 === (rk.layerMask & kk.activeCamera.layerMask) || rk.isReady && !rk.isReady() && (jk = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Yk), rk > 1 && (kk.incrementRenderId(), kk.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Rk, jk
      }
      _prepareRenderingManager() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const jk = this._scene;
        let rk, Yk, Qk = null;
        const wk = this.renderList ? this.renderList : jk.frameGraph ? jk.meshes : jk.getActiveMeshes().data,
          Tk = this.renderList || jk.frameGraph ? wk.length : jk.getActiveMeshes().length;
        if (this.getCustomRenderList && (Qk = this.getCustomRenderList(kk, wk, Tk)), Qk) rk = Qk.length, Yk = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Rk && !this._engine.isWebGPU) return wk;
          this._defaultRenderListPrepared = !0, Qk = wk, rk = Tk, Yk = !this.renderList || this.forceLayerMaskCheck
        }
        const ck = jk.activeCamera,
          yk = this.cameraForLOD ?? ck,
          Uk = jk.getBoundingBoxRenderer?.();
        if (jk._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Uk) {
            Uk.reset();
            for (let kk = 0; kk < this._activeBoundingBoxes.length; kk++) {
              const Rk = this._activeBoundingBoxes.data[kk];
              Uk.renderList.push(Rk)
            }
          }
          return Qk
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Uk && Uk.reset(), this.renderMeshes) {
          const kk = jk.getRenderId(),
            Rk = jk.getFrameId();
          for (let wk = 0; wk < rk; wk++) {
            const rk = Qk[wk];
            if (rk && !rk.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(rk, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!rk.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Qk, wk;
              if (yk) {
                const kk = rk._internalAbstractMeshDataInfo._currentLOD.get(yk);
                kk && kk[1] === Rk ? Qk = kk[0] : (Qk = jk.customLODSelector ? jk.customLODSelector(rk, yk) : rk.getLOD(yk), kk ? (kk[0] = Qk, kk[1] = Rk) : rk._internalAbstractMeshDataInfo._currentLOD.set(yk, [Qk, Rk]))
              } else Qk = rk;
              if (!Qk) continue;
              if (Qk !== rk && 0 !== Qk.billboardMode && Qk.computeWorldMatrix(), Qk._preActivateForIntermediateRendering(kk), wk = !(!Yk || !ck) && 0 === (rk.layerMask & ck.layerMask), rk.isEnabled() && rk.isVisible && rk.JF && !wk) {
                if (this._activeMeshes.push(rk), Qk._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Qk !== rk && Qk._activate(kk, !0), this.enableBoundingBoxRendering && Uk && Uk._preActiveMesh(rk), rk._activate(kk, !0) && rk.JF.length) {
                  rk.Yrk ? rk._internalAbstractMeshDataInfo._actAsRegularMesh && (Qk = rk) : Qk._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Qk._internalAbstractMeshDataInfo._isActiveIntermediate = !0, jk._prepareSkeleton(Qk);
                  for (let kk = 0; kk < Qk.JF.length; kk++) {
                    const Rk = Qk.JF[kk];
                    this.enableBoundingBoxRendering && Uk && Uk._evaluateSubMesh(rk, Rk), this._renderingManager.dispatch(Rk, Qk)
                  }
                }
                rk._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Uk && Rk)
          for (let Ak = 0; Ak < Uk.renderList.length; Ak++) {
            const kk = Uk.renderList.data[Ak];
            this._activeBoundingBoxes.push(kk)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const kk = this.particleSystemList || jk.vF;
          for (let Rk = 0; Rk < kk.length; Rk++) {
            const jk = kk[Rk],
              rk = jk.emitter;
            jk.isStarted() && rk && (!rk.position || rk.isEnabled()) && this._renderingManager.dispatchParticles(jk)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Qk
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(kk, Rk, jk, rk)
      }
      setRenderingAutoClearDepthStencil(kk, Rk) {
        let jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          rk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(kk, Rk, jk, rk), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const kk = new Fk(this.name, this._scene, this.options);
        return this.renderList && (kk.renderList = this.renderList.slice(0)), kk
      }
      dispose() {
        const kk = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Rk = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let jk = 0; jk < Rk; jk++) {
          const Rk = kk[jk];
          Rk && void 0 !== Rk.getMaterialForRenderPass(this.renderPassId) && Rk.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const jk of this._sceneUBOs) jk.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === Fk.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Fk.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    Fk.REFRESHRATE_RENDER_ONCE = 0, Fk.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Fk.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Hk = jk(43216);
    class Zk extends Sk.g {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(kk) {
        this._objectRenderer.renderListPredicate = kk
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(kk) {
        this._objectRenderer.renderList = kk
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(kk) {
        this._objectRenderer.particleSystemList = kk
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(kk) {
        this._objectRenderer.getCustomRenderList = kk
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(kk) {
        this._objectRenderer.renderParticles = kk
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(kk) {
        this._objectRenderer.renderSprites = kk
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(kk) {
        this._objectRenderer.enableBoundingBoxRendering = kk
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(kk) {
        this._objectRenderer.enableOutlineRendering = kk
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(kk) {
        this._objectRenderer.forceLayerMaskCheck = kk
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(kk) {
        this._objectRenderer.activeCamera = kk
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(kk) {
        this._objectRenderer.cameraForLOD = kk
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(kk) {
        this._objectRenderer.disableImageProcessing = kk
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(kk) {
        this._objectRenderer.customIsReadyFunction = kk
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(kk) {
        this._objectRenderer.customRenderFunction = kk
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(kk) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(kk)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(kk) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(kk)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(kk) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(kk)
      }
      set onClear(kk) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(kk)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(kk) {
        this._objectRenderer._waitingRenderList = kk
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
      setMaterialForRendering(kk, Rk) {
        this._objectRenderer.setMaterialForRendering(kk, Rk)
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
      set boundingBoxSize(kk) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(kk)) return;
        this._boundingBoxSize = kk;
        const Rk = this.e_();
        Rk && Rk.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(kk, Rk, jk) {
        let rk, Qk, wk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Tk = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          yk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Uk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Sk.g.TRILINEAR_SAMPLINGMODE,
          Ck = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Ek = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Gk = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Lk = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Dk = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          bk = arguments.length > 13 ? arguments[13] : void 0,
          Bk = arguments.length > 14 ? arguments[14] : void 0,
          Ik = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          dk = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          qk = !0,
          nk = !1;
        if ("object" === typeof wk) {
          const kk = wk;
          wk = !!kk.generateMipMaps, Tk = kk.doNotChangeAspectRatio ?? !0, ck = kk.type ?? 0, yk = !!kk.isCube, Uk = kk.samplingMode ?? Sk.g.TRILINEAR_SAMPLINGMODE, Ck = kk.generateDepthBuffer ?? !0, Ek = !!kk.generateStencilBuffer, Gk = !!kk.isMulti, Lk = kk.format ?? 5, Dk = !!kk.delayAllocation, bk = kk.samples, Bk = kk.creationFlags, Ik = !!kk.noColorAttachment, dk = !!kk.useSRGBBuffer, rk = kk.colorAttachment, qk = kk.gammaSpace ?? qk, Qk = kk.existingObjectRenderer, nk = !!kk.enableClusteredLights
        }
        if (super(null, jk, !wk, void 0, Uk, void 0, void 0, void 0, void 0, Lk), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new Ak.e, this.onAfterUnbindObservable = new Ak.e, this.onClearObservable = new Ak.e, this.onResizeObservable = new Ak.e, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Yk.q.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(jk = this.e_())) return;
        const Kk = this.e_().YB();
        this._gammaSpace = qk, this._coordinatesMode = Sk.g.PROJECTION_MODE, this.name = kk, this.isRenderTarget = !0, this._initialSizeParameter = Rk, this._dontDisposeObjectRenderer = !!Qk, this._processSizeParameter(Rk), this._objectRenderer = Qk ?? new Fk(kk, jk, {
          numPasses: yk ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Tk,
          enableClusteredLights: nk
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const kk = this._scene;
          if (!this._disableEngineStages)
            for (const Rk of kk._beforeRenderTargetClearStage) Rk.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Kk) : this.skipInitialClear || Kk.clear(this.clearColor ?? kk.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || kk.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Rk of kk._beforeRenderTargetDrawStage) Rk.action(this, this._currentFaceIndex, this._currentLayer);
          Kk._debugPushGroup && Kk._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Kk._debugPopGroup && Kk._debugPopGroup(), !this._disableEngineStages)
            for (const Rk of this._scene._afterRenderTargetDrawStage) Rk.action(this, this._currentFaceIndex, this._currentLayer);
          const kk = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Rk of this._scene._afterRenderTargetPostProcessStage) Rk.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = kk), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Kk) : lk.b.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Kk) : this.skipInitialClear || Kk.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Kk.onResizeObservable.add((() => {})), this._generateMipMaps = !!wk, this._doNotChangeAspectRatio = Tk, Gk || (this._renderTargetOptions = {
          generateMipMaps: wk,
          type: ck,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Ck,
          generateStencilBuffer: Ek,
          samples: bk,
          creationFlags: Bk,
          noColorAttachment: Ik,
          useSRGBBuffer: dk,
          colorAttachment: rk,
          label: this.name
        }, this.samplingMode === Sk.g.NEAREST_SAMPLINGMODE && (this.wrapU = Sk.g.CLAMP_ADDRESSMODE, this.wrapV = Sk.g.CLAMP_ADDRESSMODE), Dk || (yk ? (this._renderTarget = jk.YB().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Sk.g.INVCUBIC_MODE, this._textureMatrix = Yk.e.Identity()) : this._renderTarget = jk.YB().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== bk && (this.samples = bk)))
      }
      createDepthStencilTexture() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Qk = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(kk, Rk, jk, rk, Yk, Qk)
      }
      _processSizeParameter(kk) {
        if (kk.ratio) {
          this._sizeRatio = kk.ratio;
          const Rk = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Rk.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Rk.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = kk
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(kk) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(kk))
      }
      addPostProcess(kk) {
        if (!this._postProcessManager) {
          const kk = this.e_();
          if (!kk) return;
          this._postProcessManager = new qk.d(kk), this._postProcesses = new Array
        }
        this._postProcesses.push(kk), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (kk)
            for (const kk of this._postProcesses) kk.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(kk) {
        if (!this._postProcesses) return;
        const Rk = this._postProcesses.indexOf(kk); - 1 !== Rk && (this._postProcesses.splice(Rk, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(kk) {
        this._objectRenderer.refreshRate = kk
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
        const kk = this._size.layers;
        if (kk) return kk;
        const Rk = this._size.depth;
        return Rk || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(kk) {
        const Rk = Math.max(1, this.getRenderSize() * kk);
        this.resize(Rk)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(kk) {
        const Rk = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const jk = this.e_();
        jk && (this._processSizeParameter(kk), this._renderTarget = Rk ? jk.YB().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : jk.YB().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(kk, Rk)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => jk(55900))).then((kk => this._dumpTools = kk))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const kk = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), kk
      }
      _render() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const jk = this.e_();
        if (!jk) return;
        void 0 !== this.useCameraPostProcesses && (kk = this.useCameraPostProcesses);
        const rk = jk.YB();
        if (rk._debugPushGroup && rk._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Yk = 0; Yk < 6; Yk++) this._renderToTarget(Yk, kk, Rk), jk.incrementRenderId(), jk.resetCachedMaterial();
          else this._renderToTarget(0, kk, Rk);
        else
          for (let Yk = 0; Yk < this.getRenderLayers(); Yk++) this._renderToTarget(0, kk, Rk, Yk), jk.incrementRenderId(), jk.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), rk._debugPopGroup && rk._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(kk, Rk) {
        const jk = kk * Rk,
          Yk = (0, rk.o)(jk + 16384 / (128 + jk));
        return Math.min((0, rk.d)(kk), Yk)
      }
      _bindFrameBuffer() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const jk = this.e_();
        if (!jk) return;
        const rk = jk.YB();
        this._renderTarget && rk.bindFramebuffer(this._renderTarget, this.isCube ? kk : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Rk)
      }
      _unbindFrameBuffer(kk, Rk) {
        this._renderTarget && kk.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Rk)
        }))
      }
      _prepareFrame(kk, Rk, jk, rk) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Rk, jk) : rk && kk.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Rk, jk)
      }
      _renderToTarget(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Yk = this.e_();
        if (!Yk) return;
        const Qk = Yk.YB();
        this._currentFaceIndex = kk, this._currentLayer = rk, this._currentUseCameraPostProcess = Rk, this._currentDumpForDebug = jk, this._prepareFrame(Yk, kk, rk, Rk), this._objectRenderer.render(kk + rk, !0), this._unbindFrameBuffer(Qk, kk), this._texture && this.isCube && 5 === kk && Qk.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(kk, Rk, jk, rk)
      }
      setRenderingAutoClearDepthStencil(kk, Rk) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(kk, Rk)
      }
      clone() {
        const kk = this.getSize(),
          Rk = new Zk(this.name, kk, this.e_(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Rk.hasAlpha = this.hasAlpha, Rk.level = this.level, Rk.coordinatesMode = this.coordinatesMode, this.renderList && (Rk.renderList = this.renderList.slice(0)), Rk
      }
      serialize() {
        if (!this.name) return null;
        const kk = super.serialize();
        if (kk.renderTargetSize = this.getRenderSize(), kk.renderList = [], this.renderList)
          for (let Rk = 0; Rk < this.renderList.length; Rk++) kk.renderList.push(this.renderList[Rk].id);
        return kk
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.e_().YB().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const kk = this.e_();
        if (!kk) return;
        let Rk = kk.customRenderTargets.indexOf(this);
        Rk >= 0 && kk.customRenderTargets.splice(Rk, 1);
        for (const jk of kk.cameras) Rk = jk.customRenderTargets.indexOf(this), Rk >= 0 && jk.customRenderTargets.splice(Rk, 1);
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
    Zk.REFRESHRATE_RENDER_ONCE = Fk.REFRESHRATE_RENDER_ONCE, Zk.REFRESHRATE_RENDER_ONEVERYFRAME = Fk.REFRESHRATE_RENDER_ONEVERYFRAME, Zk.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Fk.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Zk.prototype, "noPrePassRenderer") || Object.defineProperty(Zk.prototype, "noPrePassRenderer", (0, Hk.i)("RenderTargetTexture", "noPrePassRenderer"));
    var tk = jk(43174);
    class Xk extends bk.e {
      _gatherImports(kk, Rk) {
        kk ? (this._webGPUReady = !0, Rk.push(Promise.all([jk.e(421).then((() => jk(66993)))]))) : Rk.push(Promise.all([jk.e(422).then((() => jk(66999)))])), super._gatherImports(kk, Rk)
      }
      constructor(kk) {
        let Rk = arguments.length > 2 ? arguments[2] : void 0;
        const jk = {
          name: kk,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || tk.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Xk.FragmentUrl,
          ...Rk
        };
        jk.engine || (jk.engine = tk.d.LastCreatedEngine), super(jk)
      }
    }
    Xk.FragmentUrl = "pass";
    class xk extends bk.e {
      _gatherImports(kk, Rk) {
        kk ? (this._webGPUReady = !0, Rk.push(Promise.all([jk.e(423).then((() => jk(67001)))]))) : Rk.push(Promise.all([jk.e(424).then((() => jk(67010)))])), super._gatherImports(kk, Rk)
      }
      constructor(kk) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: kk,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || tk.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: xk.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(kk) {
        if (!(kk < 0 || kk > 5)) switch (this._face = kk, this._face) {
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
    xk.FragmentUrl = "passCube";
    (() => {
      var kk;
      let Rk, jk = Bk,
        rk = [];
      kk = class extends jk {
        get face() {
          return this._effectWrapper.face
        }
        set face(kk) {
          this._effectWrapper.face = kk
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(kk, Rk) {
          let jk = arguments.length > 4 ? arguments[4] : void 0;
          const Yk = {
            size: "number" === typeof Rk ? Rk : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: jk,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Rk
          };
          super(kk, Xk.FragmentUrl, {
            effectWrapper: "number" !== typeof Rk && Rk.effectWrapper ? void 0 : new xk(kk, jk, Yk),
            ...Yk
          }), (0, yk.j)(this, rk)
        }
        static _Parse(Rk, jk, rk, Yk) {
          return Gk.d.Parse((() => new kk(Rk.name, Rk.options, jk, Rk.renderTargetSamplingMode, Rk._engine, Rk.reusable)), Rk, rk, Yk)
        }
      }, (() => {
        const Yk = "function" === typeof Symbol && Symbol.metadata ? Object.create(jk[Symbol.metadata] ?? null) : void 0;
        Rk = [(0, Ek.L)()], (0, yk.i)(kk, null, Rk, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: kk => "face" in kk,
            get: kk => kk.face
          },
          metadata: Yk
        }, null, rk), Yk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Yk
        })
      })()
    })();
    var Jk = jk(43400);
    Jk.k, Jk.e;
    jk(55900);
    var Nk = jk(43395);
    const vk = "image/png",
      fk = [134, 22, 135, 150, 246, 214, 150, 54];

    function ik(kk) {
      const Rk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      let jk = 0;
      for (let wk = 0; wk < fk.length; wk++)
        if (Rk.getUint8(jk++) !== fk[wk]) return lk.b.Error("Not a babylon environment map"), null;
      let rk, Yk = "";
      for (; rk = Rk.getUint8(jk++);) Yk += String.fromCharCode(rk);
      let Qk = JSON.parse(Yk);
      return Qk = Vk(Qk), Qk.binaryDataPosition = jk, Qk.specular && (Qk.specular.lodGenerationScale = Qk.specular.lodGenerationScale || .8), Qk
    }

    function Vk(kk) {
      if (kk.version > 2) throw new Error(`Unsupported babylon environment map version "${kk.version}". Latest supported version is "2".`);
      return 2 === kk.version ? kk : kk = {
        ...kk,
        version: 2,
        imageType: vk
      }
    }

    function sk(kk, Rk) {
      const jk = (Rk = Vk(Rk)).specular;
      let rk = Math.log2(Rk.width);
      if (rk = Math.round(rk) + 1, jk.mipmaps.length !== 6 * rk) throw new Error(`Unsupported specular mipmaps number "${jk.mipmaps.length}"`);
      const Yk = new Array(rk);
      for (let Qk = 0; Qk < rk; Qk++) {
        Yk[Qk] = new Array(6);
        for (let rk = 0; rk < 6; rk++) {
          const wk = jk.mipmaps[6 * Qk + rk];
          Yk[Qk][rk] = new Uint8Array(kk.buffer, kk.byteOffset + Rk.binaryDataPosition + wk.position, wk.length)
        }
      }
      return Yk
    }

    function uk(kk, Rk) {
      Rk = Vk(Rk);
      const jk = new Array(6),
        rk = Rk.irradiance?.irradianceTexture;
      if (rk) {
        if (6 !== rk.faces.length) throw new Error(`Incorrect irradiance texture faces number "${rk.faces.length}"`);
        for (let Yk = 0; Yk < 6; Yk++) {
          const Qk = rk.faces[Yk];
          jk[Yk] = new Uint8Array(kk.buffer, kk.byteOffset + Rk.binaryDataPosition + Qk.position, Qk.length)
        }
      }
      return jk
    }

    function Pk(kk, Rk, jk) {
      const rk = (jk = Vk(jk)).specular;
      if (!rk) return Promise.resolve([]);
      kk._lodGenerationScale = rk.lodGenerationScale;
      const Qk = [],
        wk = sk(Rk, jk);
      Qk.push(hk(kk, wk, jk.imageType));
      const Tk = jk.irradiance?.irradianceTexture;
      if (Tk) {
        const rk = uk(Rk, jk);
        let wk = null;
        jk.irradiance?.irradianceTexture?.dominantDirection && (wk = Yk.q.FromArray(jk.irradiance.irradianceTexture.dominantDirection)), Qk.push(gk(kk, rk, Tk.size, jk.imageType, wk))
      }
      return Promise.all(Qk)
    }
    async function mk(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk) {
      return await new Promise(((Ak, Ck) => {
        if (jk) {
          const jk = Rk.createTexture(null, !0, !0, null, 1, null, (kk => {
            Ck(kk)
          }), kk);
          rk?.onEffectCreatedObservable.addOnce((Tk => {
            Tk.executeWhenCompiled((() => {
              rk.externalTextureSamplerBinding = !0, rk.onApply = rk => {
                rk._bindTexture("textureSampler", jk), rk.setFloat2("scale", 1, Rk._features.needsInvertingBitmap && kk instanceof ImageBitmap ? -1 : 1)
              }, Rk.scenes.length && (Rk.scenes[0].postProcessManager.directRender([rk], yk, !0, Qk, wk), Rk.restoreDefaultFramebuffer(), jk.dispose(), URL.revokeObjectURL(Yk), Ak())
            }))
          }))
        } else {
          if (Rk._uploadImageToTexture(Uk, kk, Qk, wk), Tk) {
            const jk = ck[wk];
            jk && Rk._uploadImageToTexture(jk._texture, kk, Qk, 0)
          }
          Ak()
        }
      }))
    }
    async function hk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vk;
      const rk = kk.YB();
      kk.format = 5, kk.type = 0, kk.generateMipMaps = !0, kk._cachedAnisotropicFilteringLevel = null, rk.updateTextureSamplingMode(3, kk), await ek(kk, Rk, !0, jk), kk.isReady = !0
    }
    async function gk(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vk,
        Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Qk = kk.YB(),
        wk = new Tk.e(Qk, 5),
        yk = new ck.b(Qk, wk);
      kk._irradianceTexture = yk, yk._dominantDirection = Yk, wk.isCube = !0, wk.format = 5, wk.type = 0, wk.generateMipMaps = !0, wk._cachedAnisotropicFilteringLevel = null, wk.generateMipMaps = !0, wk.width = jk, wk.height = jk, Qk.updateTextureSamplingMode(3, wk), await ek(wk, [Rk], !1, rk), Qk.generateMipMapsForCubemap(wk), wk.isReady = !0
    }
    async function ek(kk, Rk, Yk) {
      let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vk;
      if (!(0, rk.i)(kk.width)) throw new Error("Texture size must be a power of two");
      const yk = (0, Qk.j)(kk.width) + 1,
        Uk = kk.YB();
      let Ak = !1,
        Ck = !1,
        Ek = null,
        Gk = null,
        Lk = null;
      const Dk = Uk.getCaps();
      Dk.textureLOD ? Uk._features.supportRenderAndCopyToLodForFloatTextures ? Dk.textureHalfFloatRender && Dk.textureHalfFloatLinearFiltering ? (Ak = !0, kk.type = 2) : Dk.textureFloatRender && Dk.textureFloatLinearFiltering && (Ak = !0, kk.type = 1) : Ak = !1 : (Ak = !1, Ck = Yk);
      let bk = 0;
      if (Ak) Uk.isWebGPU ? (bk = 1, await jk.e(402).then((() => jk(66927)))) : await jk.e(392).then((() => jk(66931))), Ek = new Bk("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Uk, !1, void 0, kk.type, void 0, null, !1, void 0, bk), kk._isRGBD = !1, kk.invertY = !1, Gk = Uk.createRenderTargetCubeTexture(kk.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: kk.type,
        format: 5
      });
      else if (kk._isRGBD = !0, kk.invertY = !0, Ck) {
        const Rk = 3;
        Lk = {};
        const jk = kk._lodGenerationScale,
          rk = kk._lodGenerationOffset;
        for (let Yk = 0; Yk < Rk; Yk++) {
          const Qk = (yk - 1) * jk + rk,
            wk = rk + (Qk - rk) * (1 - Yk / (Rk - 1)),
            Ak = Math.round(Math.min(Math.max(wk, 0), Qk)),
            Ck = new Tk.e(Uk, 2);
          Ck.isCube = !0, Ck.invertY = !0, Ck.generateMipMaps = !1, Uk.updateTextureSamplingMode(2, Ck);
          const Ek = new ck.b(null);
          switch (Ek._isCube = !0, Ek._texture = Ck, Lk[Ak] = Ek, Yk) {
            case 0:
              kk._lodTextureLow = Ek;
              break;
            case 1:
              kk._lodTextureMid = Ek;
              break;
            case 2:
              kk._lodTextureHigh = Ek
          }
        }
      }
      const Ik = [];
      for (let jk = 0; jk < Rk.length; jk++)
        for (let rk = 0; rk < 6; rk++) {
          const Yk = Rk[jk][rk],
            Qk = (0, Nk.e)(Yk),
            Tk = new Blob([Qk], {
              type: wk
            }),
            ck = URL.createObjectURL(Tk);
          let yk;
          if (Uk._features.forceBitmapOverHTMLImageElement) yk = Uk.createImageBitmap(Tk, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Rk => await mk(Rk, Uk, Ak, Ek, ck, rk, jk, Ck, Lk, Gk, kk)));
          else {
            const Rk = new Image;
            Rk.src = ck, yk = new Promise(((Yk, Qk) => {
              Rk.onload = () => {
                mk(Rk, Uk, Ak, Ek, ck, rk, jk, Ck, Lk, Gk, kk).then((() => Yk())).catch((kk => {
                  Qk(kk)
                }))
              }, Rk.onerror = kk => {
                Qk(kk)
              }
            }))
          }
          Ik.push(yk)
        }
      if (await Promise.all(Ik), Rk.length < yk) {
        let jk;
        const rk = Math.pow(2, yk - 1 - Rk.length),
          Yk = rk * rk * 4;
        switch (kk.type) {
          case 0:
            jk = new Uint8Array(Yk);
            break;
          case 2:
            jk = new Uint16Array(Yk);
            break;
          case 1:
            jk = new Float32Array(Yk)
        }
        for (let Qk = Rk.length; Qk < yk; Qk++)
          for (let Rk = 0; Rk < 6; Rk++) Uk._uploadArrayBufferViewToTexture(Gk?.texture || kk, jk, Rk, Qk)
      }
      if (Gk) {
        const Rk = kk._irradianceTexture;
        kk._irradianceTexture = null, Uk._releaseTexture(kk), Gk._swapAndDie(kk), kk._irradianceTexture = Rk
      }
      Ek && Ek.dispose(), Ck && (kk._lodTextureHigh && kk._lodTextureHigh._texture && (kk._lodTextureHigh._texture.isReady = !0), kk._lodTextureMid && kk._lodTextureMid._texture && (kk._lodTextureMid._texture.isReady = !0), kk._lodTextureLow && kk._lodTextureLow._texture && (kk._lodTextureLow._texture.isReady = !0))
    }

    function Wk(kk, Rk) {
      const jk = (Rk = Vk(Rk)).irradiance;
      if (!jk) return;
      const rk = new wk.h;
      Yk.q.FromArrayToRef(jk.x, 0, rk.x), Yk.q.FromArrayToRef(jk.y, 0, rk.y), Yk.q.FromArrayToRef(jk.z, 0, rk.z), Yk.q.FromArrayToRef(jk.xx, 0, rk.xx), Yk.q.FromArrayToRef(jk.yy, 0, rk.yy), Yk.q.FromArrayToRef(jk.zz, 0, rk.zz), Yk.q.FromArrayToRef(jk.yz, 0, rk.yz), Yk.q.FromArrayToRef(jk.zx, 0, rk.zx), Yk.q.FromArrayToRef(jk.xy, 0, rk.xy), kk._sphericalPolynomial = rk
    }
    var Ok = jk(55860);
    let Mk = !1;
    class kR {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(kk, Rk, jk, rk, Yk) {
        if (Array.isArray(kk)) return;
        const Qk = ik(kk);
        if (Qk) {
          Rk.width = Qk.width, Rk.height = Qk.width;
          try {
            Mk || (Mk = !0, ck.b.prototype._sphericalPolynomialTargetSize = 0, ck.b.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(ck.b.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Ok.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((kk => {
                    this._texture._sphericalPolynomial = kk, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(kk) {
                this._texture && (this._texture._sphericalPolynomial = kk)
              },
              enumerable: !0,
              configurable: !0
            })), Wk(Rk, Qk), Pk(Rk, kk, Qk).then((() => {
              Rk.isReady = !0, Rk.onLoadedObservable.notifyObservers(Rk), Rk.onLoadedObservable.clear(), rk && rk()
            }), (kk => {
              Yk?.("Can not upload environment levels", kk)
            }))
          } catch (wk) {
            Yk?.("Can not upload environment file", wk)
          }
        } else Yk && Yk("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55893: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk,
      e: () => Uk
    });
    var rk = jk(43466),
      Yk = jk(43556),
      Qk = jk(43169),
      wk = jk(43181),
      Tk = jk(43631);
    const ck = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class yk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck;
        this._fullscreenViewport = new Yk.d(0, 0, 1, 1);
        const jk = Rk.positions ?? ck.positions,
          Qk = Rk.indices ?? ck.indices;
        this.engine = kk, this._vertexBuffers = {
          [rk.i.PositionKind]: new rk.i(kk, jk, rk.i.PositionKind, !1, !1, 2)
        }, this._indexBuffer = kk.createIndexBuffer(Qk), this._indexBufferLength = Qk.length, this._onContextRestoredObserver = kk.Trk.add((() => {
          this._indexBuffer = kk.createIndexBuffer(Qk);
          for (const kk in this._vertexBuffers) {
            this._vertexBuffers[kk]._rebuild()
          }
        }))
      }
      setViewport() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(kk)
      }
      bindBuffers(kk) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, kk)
      }
      applyEffectWrapper(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Rk, this.engine.stencilState.stencilTest = jk, this.engine.enableEffect(kk.drawWrapper), this.bindBuffers(kk.effect), kk.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(kk) {
        return void 0 !== kk.renderTarget
      }
      render(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!kk.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const jk = null === Rk ? null : this._isRenderTargetTexture(Rk) ? Rk.renderTarget : Rk;
        jk && this.engine.bindFramebuffer(jk), this.applyEffectWrapper(kk), this.draw(), jk && this.engine.unBindFramebuffer(jk), this.restoreStates()
      }
      dispose() {
        const kk = this._vertexBuffers[rk.i.PositionKind];
        kk && (kk.dispose(), delete this._vertexBuffers[rk.i.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.Trk.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Uk {
      static RegisterShaderCodeProcessing(kk, Rk) {
        Rk ? Uk._CustomShaderCodeProcessing[kk ?? ""] = Rk : delete Uk._CustomShaderCodeProcessing[kk ?? ""]
      }
      static _GetShaderCodeProcessing(kk) {
        return Uk._CustomShaderCodeProcessing[kk] ?? Uk._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(kk) {
        this.options.name = kk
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
      set effect(kk) {
        this._drawWrapper.effect = kk
      }
      constructor(kk) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new Qk.e(void 0, !0), this.onApplyObservable = new Qk.e, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...kk,
          name: kk.name || "effectWrapper",
          engine: kk.engine,
          uniforms: kk.uniforms || kk.uniformNames || [],
          uniformNames: void 0,
          samplers: kk.samplers || kk.samplerNames || [],
          samplerNames: void 0,
          attributeNames: kk.attributeNames || ["position"],
          uniformBuffers: kk.uniformBuffers || [],
          defines: kk.defines || "",
          useShaderStore: kk.useShaderStore || !1,
          vertexUrl: kk.vertexUrl || kk.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: kk.fragmentShader || "pass",
          indexParameters: kk.indexParameters,
          blockCompilation: kk.blockCompilation || !1,
          shaderLanguage: kk.shaderLanguage || 0,
          onCompiled: kk.onCompiled || void 0,
          extraInitializations: kk.extraInitializations || void 0,
          extraInitializationsAsync: kk.extraInitializationsAsync || void 0,
          useAsPostProcess: kk.useAsPostProcess ?? !1,
          allowEmptySourceTexture: kk.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), kk.vertexUrl || kk.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.Trk.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Tk.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Rk = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Rk, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          rk = arguments.length > 2 ? arguments[2] : void 0,
          Yk = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Yk && this._importPromises.push(...Yk);
        const Qk = this.options.engine.isWebGPU && !Uk.ForceGLSL;
        this._gatherImports(Qk, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Qk && this._webGPUReady ? jk.e(413).then((() => jk(66940))) : jk.e(414).then((() => jk(66944)))), void 0 !== rk && rk(Qk, this._importPromises), Qk && this._webGPUReady && (this.options.shaderLanguage = 1), kk || this.updateEffect(Rk)
      }
      updateEffect() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rk = arguments.length > 3 ? arguments[3] : void 0,
          Yk = arguments.length > 4 ? arguments[4] : void 0,
          Qk = arguments.length > 5 ? arguments[5] : void 0,
          Tk = arguments.length > 6 ? arguments[6] : void 0,
          ck = arguments.length > 7 ? arguments[7] : void 0;
        const yk = Uk._GetShaderCodeProcessing(this.name);
        if (yk?.defineCustomBindings) {
          const rk = Rk?.slice() ?? [];
          rk.push(...this.options.uniforms);
          const Yk = jk?.slice() ?? [];
          Yk.push(...this.options.samplers), kk = yk.defineCustomBindings(this.name, kk, rk, Yk), Rk = rk, jk = Yk
        }
        this.options.defines = kk || "";
        const Ak = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let Ck;
        Ck = this.options.extraInitializationsAsync ? async () => {
          await (Ak?.()), await this.options.extraInitializationsAsync()
        }: Ak, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Tk ?? this._shaderPath.vertex,
          fragment: ck ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Rk || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: jk || this.options.samplers,
          defines: null !== kk ? kk : "",
          fallbacks: null,
          onCompiled: Yk ?? this.options.onCompiled,
          onError: Qk ?? null,
          indexParameters: rk || this.options.indexParameters,
          processCodeAfterIncludes: yk?.processCodeAfterIncludes ? (kk, Rk) => yk.processCodeAfterIncludes(this.name, kk, Rk) : null,
          processFinalCode: yk?.processFinalCode ? (kk, Rk) => yk.processFinalCode(this.name, kk, Rk) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: Ck
        }, this.options.engine) : this._drawWrapper.effect = new wk.e(this._shaderPath, this.options.attributeNames, Rk || this.options.uniforms, jk || this.options.samplerNames, this.options.engine, kk, void 0, Yk || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, Ck), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !kk && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Uk._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.YB().Trk.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Uk.ForceGLSL = !1, Uk._CustomShaderCodeProcessing = {}
  },
  55860: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk
    });
    var rk = jk(43312),
      Yk = jk(43326),
      Qk = jk(43307),
      wk = jk(43317),
      Tk = jk(43378);
    class ck {
      constructor(kk, Rk, jk, rk) {
        this.name = kk, this.worldAxisForNormal = Rk, this.worldAxisForFileX = jk, this.worldAxisForFileY = rk
      }
    }
    class yk {
      static _NearestPow2Floor(kk) {
        return kk <= 1 ? 1 : 1 << Math.floor(Math.log2(kk))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(kk) {
        if (!kk.isCube) return null;
        kk.e_()?.YB().flushFramebuffer();
        const Rk = kk.getSize().width,
          jk = kk._sphericalPolynomialTargetSize,
          rk = jk > 0 ? this._NearestPow2Floor(jk) : 0,
          Yk = !kk.noMipmap && !0 === kk._texture?.generateMipMaps,
          Qk = rk > 0 && rk < Rk && Yk,
          wk = Qk ? Math.max(0, Math.round(Math.log2(Rk / rk))) : 0,
          Tk = Qk ? Math.max(1, Math.floor(Rk / Math.pow(2, wk))) : Rk,
          ck = kk.readPixels(0, wk, void 0, !1),
          yk = kk.readPixels(1, wk, void 0, !1);
        let Uk, Ak;
        kk.isRenderTarget ? (Uk = kk.readPixels(3, wk, void 0, !1), Ak = kk.readPixels(2, wk, void 0, !1)) : (Uk = kk.readPixels(2, wk, void 0, !1), Ak = kk.readPixels(3, wk, void 0, !1));
        const Ck = kk.readPixels(4, wk, void 0, !1),
          Ek = kk.readPixels(5, wk, void 0, !1),
          Gk = kk.gammaSpace,
          Lk = rk > 0 && rk < Rk && !Qk;
        return new Promise((kk => {
          Promise.all([yk, ck, Uk, Ak, Ck, Ek]).then((jk => {
            let [Yk, Qk, wk, ck, yk, Uk] = jk, Ak = Tk;
            if (Lk) {
              const kk = 4;
              Yk = this._DownsampleFace(Yk, Rk, rk, kk), Qk = this._DownsampleFace(Qk, Rk, rk, kk), wk = this._DownsampleFace(wk, Rk, rk, kk), ck = this._DownsampleFace(ck, Rk, rk, kk), yk = this._DownsampleFace(yk, Rk, rk, kk), Uk = this._DownsampleFace(Uk, Rk, rk, kk), Ak = rk
            }
            const Ck = {
              size: Ak,
              right: Qk,
              left: Yk,
              up: wk,
              down: ck,
              front: yk,
              back: Uk,
              format: 5,
              type: Yk instanceof Float32Array ? 1 : 0,
              gammaSpace: Gk
            };
            kk(this.ConvertCubeMapToSphericalPolynomial(Ck))
          }))
        }))
      }
      static _AreaElement(kk, Rk) {
        return Math.atan2(kk * Rk, Math.sqrt(kk * kk + Rk * Rk + 1))
      }
      static _DownsampleFace(kk, Rk, jk, rk) {
        const Yk = kk instanceof Float32Array ? kk : Float32Array.from(kk),
          Qk = jk * jk * rk,
          wk = new Float32Array(Qk),
          Tk = Rk / jk,
          ck = 1 / (Tk * Tk);
        for (let Uk = 0; Uk < jk; Uk++) {
          const kk = Math.floor(Uk * Tk),
            Qk = Math.floor((Uk + 1) * Tk);
          for (let yk = 0; yk < jk; yk++) {
            const Ak = Math.floor(yk * Tk),
              Ck = Math.floor((yk + 1) * Tk),
              Ek = (Uk * jk + yk) * rk;
            for (let jk = 0; jk < rk; jk++) {
              let Tk = 0;
              for (let wk = kk; wk < Qk; wk++)
                for (let kk = Ak; kk < Ck; kk++) Tk += Yk[(wk * Rk + kk) * rk + jk];
              wk[Ek + jk] = Tk * ck
            }
          }
        }
        if (kk instanceof Float32Array) return wk;
        const yk = new(0, kk.constructor)(Qk);
        for (let Uk = 0; Uk < Qk; Uk++) yk[Uk] = wk[Uk] + .5 | 0;
        return yk
      }
      static ConvertCubeMapToSphericalPolynomial(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const jk = Rk > 0 ? this._NearestPow2Floor(Rk) : 0;
        if (jk > 0 && kk.size > jk) {
          const Rk = 5 === kk.format ? 4 : 3,
            rk = ["right", "left", "up", "down", "front", "back"],
            Yk = {};
          for (const Qk of rk) Yk[Qk] = this._DownsampleFace(kk[Qk], kk.size, jk, Rk);
          kk = {
            ...kk,
            ...Yk,
            size: jk
          }
        }
        const rk = new Qk.d;
        let ck = 0;
        const yk = 2 / kk.size,
          Uk = yk,
          Ak = .5 * yk,
          Ck = Ak - 1;
        for (let Qk = 0; Qk < 6; Qk++) {
          const Rk = this._FileFaces[Qk],
            jk = kk[Rk.name];
          let Ek = Ck;
          const Gk = 5 === kk.format ? 4 : 3;
          for (let Qk = 0; Qk < kk.size; Qk++) {
            let Lk = Ck;
            for (let Uk = 0; Uk < kk.size; Uk++) {
              const Ck = Rk.worldAxisForFileX.scale(Lk).add(Rk.worldAxisForFileY.scale(Ek)).add(Rk.worldAxisForNormal);
              Ck.normalize();
              const Dk = this._AreaElement(Lk - Ak, Ek - Ak) - this._AreaElement(Lk - Ak, Ek + Ak) - this._AreaElement(Lk + Ak, Ek - Ak) + this._AreaElement(Lk + Ak, Ek + Ak);
              let bk = jk[Qk * kk.size * Gk + Uk * Gk + 0],
                Bk = jk[Qk * kk.size * Gk + Uk * Gk + 1],
                Ik = jk[Qk * kk.size * Gk + Uk * Gk + 2];
              isNaN(bk) && (bk = 0), isNaN(Bk) && (Bk = 0), isNaN(Ik) && (Ik = 0), 0 === kk.type && (bk /= 255, Bk /= 255, Ik /= 255), kk.gammaSpace && (bk = Math.pow((0, Yk.d)(bk), wk.k), Bk = Math.pow((0, Yk.d)(Bk), wk.k), Ik = Math.pow((0, Yk.d)(Ik), wk.k));
              const dk = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const kk = Math.max(bk, Bk, Ik);
                if (kk > dk) {
                  const Rk = dk / kk;
                  bk *= Rk, Bk *= Rk, Ik *= Rk
                }
              } else bk = (0, Yk.d)(bk, 0, dk), Bk = (0, Yk.d)(Bk, 0, dk), Ik = (0, Yk.d)(Ik, 0, dk);
              const lk = new Tk.d(bk, Bk, Ik);
              rk.addLight(Ck, lk, Dk), ck += Dk, Lk += yk
            }
            Ek += Uk
          }
        }
        const Ek = 6 * (4 * Math.PI) / 6 / ck;
        return rk.scaleInPlace(Ek), rk.convertIncidentRadianceToIrradiance(), rk.convertIrradianceToLambertianRadiance(), Qk.h.FromHarmonics(rk)
      }
    }
    yk._FileFaces = [new ck("right", new rk.q(1, 0, 0), new rk.q(0, 0, -1), new rk.q(0, -1, 0)), new ck("left", new rk.q(-1, 0, 0), new rk.q(0, 0, 1), new rk.q(0, -1, 0)), new ck("up", new rk.q(0, 1, 0), new rk.q(1, 0, 0), new rk.q(0, 0, 1)), new ck("down", new rk.q(0, -1, 0), new rk.q(1, 0, 0), new rk.q(0, 0, -1)), new ck("front", new rk.q(0, 0, 1), new rk.q(1, 0, 0), new rk.q(0, -1, 0)), new ck("back", new rk.q(0, 0, -1), new rk.q(-1, 0, 0), new rk.q(0, -1, 0))], yk.MAX_HDRI_VALUE = 4096, yk.PRESERVE_CLAMPED_COLORS = !1
  },
  55900: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      Dispose: () => Bk,
      DumpData: () => bk,
      DumpDataAsync: () => Dk,
      DumpFramebuffer: () => Lk,
      DumpTools: () => Ik,
      EncodeImageAsync: () => Gk,
      RegisterDumpTools: () => lk
    });
    var rk = jk(43345),
      Yk = jk(55893),
      Qk = jk(43420),
      wk = jk(43326),
      Tk = jk(43174),
      ck = jk(43185),
      yk = jk(43392),
      Uk = jk(43352);
    let Ak = null;
    async function Ck() {
      return Ak || (Ak = async function() {
        const kk = Tk.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        kk instanceof OffscreenCanvas && ck.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Rk
        } = await Promise.resolve().then((() => jk(43176)));
        if (!Rk.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const rk = new Rk(kk, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Tk.d.Instances.pop(), Tk.d.OnEnginesDisposedObservable.add((kk => {
          rk && kk !== rk && !rk.L_ && 0 === Tk.d.Instances.length && Bk()
        })), rk.getCaps().parallelShaderCompile = void 0;
        const Qk = new Yk.d(rk),
          {
            passPixelShader: wk
          } = await jk.e(422).then((() => jk(66999))),
          yk = new Yk.e({
            engine: rk,
            name: wk.name,
            fragmentShader: wk.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: kk,
          dumpEngine: {
            engine: rk,
            renderer: Qk,
            wrapper: yk
          }
        }
      }()), await Ak
    }
    let Ek = (() => {
      var kk;
      let Rk, jk = [];
      return kk = class {
        static async EncodeImageAsync(kk, Rk, jk, rk, Yk, wk) {
          const Tk = await Ck(),
            ck = Tk.dumpEngine;
          ck.engine.setSize(Rk, jk, !0);
          const yk = ck.engine.createRawTexture(kk, Rk, jk, 5, !1, !Yk, 1);
          return ck.renderer.setViewport(), ck.renderer.applyEffectWrapper(ck.wrapper), ck.wrapper.effect._bindTexture("textureSampler", yk), ck.renderer.draw(), yk.dispose(), await new Promise(((kk, Rk) => {
            Qk.f.ToBlob(Tk.canvas, (jk => {
              jk ? kk(jk) : Rk(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), rk, wk)
          }))
        }
      }, (() => {
        const Yk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Rk = [Uk.e], (0, rk.i)(kk, null, Rk, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: kk => "EncodeImageAsync" in kk,
            get: kk => kk.EncodeImageAsync
          },
          metadata: Yk
        }, null, jk), Yk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Yk
        }), (0, rk.j)(kk, jk)
      })(), kk
    })();
    const Gk = Ek.EncodeImageAsync;
    async function Lk(kk, Rk, jk, rk) {
      let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Qk = arguments.length > 5 ? arguments[5] : void 0,
        wk = arguments.length > 6 ? arguments[6] : void 0;
      const Tk = await jk.readPixels(0, 0, kk, Rk);
      bk(kk, Rk, new Uint8Array(Tk.buffer), rk, Yk, Qk, !0, void 0, wk)
    }
    async function Dk(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Yk = arguments.length > 4 ? arguments[4] : void 0,
        Tk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Uk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ak = arguments.length > 7 ? arguments[7] : void 0;
      if (jk instanceof Float32Array) {
        const kk = new Uint8Array(jk.length);
        let Rk = jk.length;
        for (; Rk--;) {
          const rk = jk[Rk];
          kk[Rk] = Math.round(255 * (0, wk.d)(rk))
        }
        jk = kk
      }
      const Ck = await Ek.EncodeImageAsync(jk, kk, Rk, rk, Tk, Ak);
      void 0 !== Yk && Qk.f.DownloadBlob(Ck, Yk), Ck.type !== rk && ck.b.Warn(`DumpData: The requested mimeType '${rk}' is not supported. The result has mimeType '${Ck.type}' instead.`);
      const Gk = await Ck.arrayBuffer();
      return Uk ? Gk : `data:${rk};base64,${(0,yk.i)(Gk)}`
    }

    function bk(kk, Rk, jk, rk) {
      let Yk = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Yk || rk || (Yk = ""), Dk(kk, Rk, jk, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Yk, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((kk => {
        rk && rk(kk)
      }))
    }

    function Bk() {
      Ak && (Ak?.then((kk => {
        kk.canvas instanceof HTMLCanvasElement && kk.canvas.remove(), kk.dumpEngine && (kk.dumpEngine.engine.dispose(), kk.dumpEngine.renderer.dispose(), kk.dumpEngine.wrapper.dispose())
      })), Ak = null)
    }
    const Ik = {
      DumpData: bk,
      DumpDataAsync: Dk,
      DumpFramebuffer: Lk,
      Dispose: Bk
    };
    let dk = !1;

    function lk() {
      if (dk) return;
      dk = !0;
      Qk.f.DumpData = bk, Qk.f.DumpDataAsync = Dk, Qk.f.DumpFramebuffer = Lk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);