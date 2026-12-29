export const id = 375;
export const ids = [375];
export const modules = {
  55808: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      _ENVTextureLoader: () => ke
    });
    var Xk = Ck(44112),
      Sk = Ck(44148),
      Tk = Ck(44162),
      wk = Ck(44144),
      ik = Ck(44006),
      Gk = Ck(44181),
      Vk = (Ck(44261), Ck(44186)),
      Yk = Ck(44282),
      dk = Ck(44014),
      uk = Ck(44032),
      Kk = Ck(44193),
      Qk = Ck(44207),
      Jk = Ck(44174),
      Pk = Ck(44081),
      xk = Ck(55814);
    let ck = (() => {
        var kk;
        let ek, Tk, wk, ik, Gk, uk, Pk, ck, Ak, Uk, Rk, lk, pk, nk, fk, Zk, ak = [],
          qk = [],
          bk = [],
          rk = [],
          Mk = [],
          jk = [],
          Lk = [],
          zk = [],
          hk = [],
          Dk = [],
          Ek = [],
          sk = [],
          Ik = [],
          tk = [],
          Wk = [],
          Hk = [],
          vk = [],
          mk = [],
          Ok = [],
          gk = [],
          Nk = [],
          Bk = [],
          Fk = [],
          ke = [],
          ee = [],
          Ce = [],
          Xe = [],
          Se = [],
          oe = [];
        return kk = class {
          static get ForceGLSL() {
            return xk.f.ForceGLSL
          }
          static set ForceGLSL(kk) {
            xk.f.ForceGLSL = kk
          }
          static RegisterShaderCodeProcessing(kk, ek) {
            xk.f.RegisterShaderCodeProcessing(kk, ek)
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
            return this._camera
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.copyFromFloats(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(ek, Ck, Xk, Tk, wk, ik) {
            let Gk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              uk = arguments.length > 7 ? arguments[7] : void 0,
              Kk = arguments.length > 8 ? arguments[8] : void 0,
              Qk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Jk = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              Pk = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              ck = arguments.length > 12 ? arguments[12] : void 0,
              Ak = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Uk = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Rk = arguments.length > 15 ? arguments[15] : void 0,
              lk = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Vk.l)(this, ak), null), this.uniqueId = (0, Vk.l)(this, qk, void 0), this.width = ((0, Vk.l)(this, bk), (0, Vk.l)(this, rk, -1)), this.height = ((0, Vk.l)(this, Mk), (0, Vk.l)(this, jk, -1)), this.nodeMaterialSource = ((0, Vk.l)(this, Lk), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Vk.l)(this, zk, void 0), this.clearColor = ((0, Vk.l)(this, hk), (0, Vk.l)(this, Dk, void 0)), this.autoClear = ((0, Vk.l)(this, Ek), (0, Vk.l)(this, sk, !0)), this.forceAutoClearInAlphaMode = ((0, Vk.l)(this, Ik), (0, Vk.l)(this, tk, !1)), this.alphaConstants = ((0, Vk.l)(this, Wk), (0, Vk.l)(this, Hk, void 0)), this.animations = ((0, Vk.l)(this, vk), []), this.enablePixelPerfectMode = (0, Vk.l)(this, mk, !1), this.forceFullscreenViewport = ((0, Vk.l)(this, Ok), (0, Vk.l)(this, gk, !0)), this.inspectableCustomProperties = (0, Vk.l)(this, Nk), this.scaleMode = (0, Vk.l)(this, Bk, 1), this.alwaysForcePOT = ((0, Vk.l)(this, Fk), (0, Vk.l)(this, ke, !1)), this._samples = ((0, Vk.l)(this, ee), (0, Vk.l)(this, Ce, 1)), this.adaptScaleToCurrentViewport = ((0, Vk.l)(this, Xe), (0, Vk.l)(this, Se, !1)), this.doNotSerialize = ((0, Vk.l)(this, oe), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Yk.d(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Sk.o(1, 1), this._texelSize = Sk.o.Zero(), this.onActivateObservable = new dk.d, this.onSizeChangedObservable = new dk.d, this.onApplyObservable = new dk.d, this.onBeforeRenderObservable = new dk.d, this.onAfterRenderObservable = new dk.d, this.qCk = new dk.d, yk();
            let pk, nk = 1,
              fk = null;
            if (Xk && !Array.isArray(Xk)) {
              const kk = Xk;
              Xk = kk.uniforms ?? null, Tk = kk.samplers ?? null, nk = kk.size ?? 1, ik = kk.camera ?? null, Gk = kk.samplingMode ?? 1, uk = kk.engine, Kk = kk.reusable, Qk = Array.isArray(kk.defines) ? kk.defines.join("\n") : kk.defines ?? null, Jk = kk.textureType ?? 0, Pk = kk.vertexUrl ?? "postprocess", ck = kk.indexParameters, Ak = kk.blockCompilation ?? !1, Uk = kk.textureFormat ?? 5, Rk = kk.shaderLanguage ?? 0, fk = kk.uniformBuffers ?? null, lk = kk.extraInitializations, pk = kk.effectWrapper
            } else wk && (nk = "number" === typeof wk ? wk : {
              width: wk.width,
              height: wk.height
            });
            if (this._useExistingThinPostProcess = !!pk, this._effectWrapper = pk ?? new xk.f({
                name: ek,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Ck,
                engine: uk || ik?.aCk().xJ(),
                uniforms: Xk,
                samplers: Tk,
                uniformBuffers: fk,
                defines: Qk,
                vertexUrl: Pk,
                indexParameters: ck,
                blockCompilation: !0,
                shaderLanguage: Rk,
                extraInitializations: void 0
              }), this.name = ek, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != ik ? (this._camera = ik, this._scene = ik.aCk(), ik.attachPostProcess(this), this._engine = this._scene.xJ(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : uk && (this._engine = uk, this._engine.postProcesses.push(this)), this._options = nk, this.renderTargetSamplingMode = Gk || 1, this._reusable = Kk || !1, this._textureType = Jk, this._textureFormat = Uk, this._shaderLanguage = Rk || 0, this._samplers = Tk || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Ck, this._vertexUrl = Pk, this._parameters = Xk || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = fk || [], this._indexParameters = ck, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const ek = [];
              this._gatherImports(this._engine.isWebGPU && !kk.ForceGLSL, ek), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(Ak, Qk, lk, ek)
            }
          }
          _gatherImports() {
            let kk = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? kk.push(Promise.all([Ck.e(398).then((() => Ck(67173)))])) : kk.push(Promise.all([Ck.e(399).then((() => Ck(67178)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          xJ() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(kk) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = kk, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Yk.d(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Xk = arguments.length > 3 ? arguments[3] : void 0,
              Sk = arguments.length > 4 ? arguments[4] : void 0,
              Tk = arguments.length > 5 ? arguments[5] : void 0,
              wk = arguments.length > 6 ? arguments[6] : void 0,
              ik = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(kk, ek, Ck, Xk, Sk, Tk, wk, ik), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Sk = 0; Sk < this._textureCache.length; Sk++)
              if (this._textureCache[Sk].texture.width === kk.width && this._textureCache[Sk].texture.height === kk.height && this._textureCache[Sk].postProcessChannel === Ck && this._textureCache[Sk].texture._generateDepthBuffer === ek.generateDepthBuffer && this._textureCache[Sk].texture.samples === ek.samples) return this._textureCache[Sk].texture;
            const Xk = this._engine.createRenderTargetTexture(kk, ek);
            return this._textureCache.push({
              texture: Xk,
              postProcessChannel: Ck,
              lastUsedRenderId: -1
            }), Xk
          }
          _flushTextureCache() {
            const kk = this._renderId;
            for (let ek = this._textureCache.length - 1; ek >= 0; ek--)
              if (kk - this._textureCache[ek].lastUsedRenderId > 100) {
                let kk = !1;
                for (let Ck = 0; Ck < this._textures.length; Ck++)
                  if (this._textures.data[Ck] === this._textureCache[ek].texture) {
                    kk = !0;
                    break
                  } kk || (this._textureCache[ek].texture.dispose(), this._textureCache.splice(ek, 1))
              }
          }
          resize(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = kk, this.height = ek;
            let Tk = null;
            if (Ck)
              for (let Gk = 0; Gk < Ck._postProcesses.length; Gk++)
                if (null !== Ck._postProcesses[Gk]) {
                  Tk = Ck._postProcesses[Gk];
                  break
                } const wk = {
                width: this.width,
                height: this.height
              },
              ik = {
                generateMipMaps: Xk,
                generateDepthBuffer: Sk || Tk === this,
                generateStencilBuffer: (Sk || Tk === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(wk, ik, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(wk, ik, 1)), this._texelSize.copyFromFloats(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let kk;
            if (this._shareOutputWithPostProcess) kk = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) kk = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let ek;
              kk = this.inputTexture;
              for (let Ck = 0; Ck < this._textureCache.length; Ck++)
                if (this._textureCache[Ck].texture === kk) {
                  ek = this._textureCache[Ck];
                  break
                } ek && (ek.lastUsedRenderId = this._renderId)
            }
            return kk
          }
          activate(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Ck = arguments.length > 2 ? arguments[2] : void 0;
            const Sk = null === kk || void 0 !== kk.cameraRigMode ? kk || this._camera : null,
              Tk = Sk?.aCk() ?? kk,
              wk = Tk.xJ(),
              ik = wk.getCaps().maxTextureSize,
              Gk = (ek ? ek.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Vk = (ek ? ek.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Yk = this._options.width || Gk,
              dk = this._options.height || Vk;
            const uk = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Kk = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const kk = wk.currentViewport;
                kk && (Yk *= kk.width, dk *= kk.height)
              }(uk || this.alwaysForcePOT) && (this._options.width || (Yk = wk.needPOTTextures ? (0, Xk.f)(Yk, ik, this.scaleMode) : Yk), this._options.height || (dk = wk.needPOTTextures ? (0, Xk.f)(dk, ik, this.scaleMode) : dk)), this.width === Yk && this.height === dk && (Kk = this._getTarget()) || this.resize(Yk, dk, Sk, uk, Ck), this._textures.forEach((kk => {
                kk.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(kk, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Kk || (Kk = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.copyFromFloats(Gk / Yk, Vk / dk), this._engine.bindFramebuffer(Kk, 0, Gk, Vk, this.forceFullscreenViewport)) : (this._scaleRatio.copyFromFloats(1, 1), this._engine.bindFramebuffer(Kk, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Sk), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Tk.clearColor, Tk._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Kk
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
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.xJ().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), kk = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", kk?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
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
            let ek;
            if (kk = kk || this._camera, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (ek = this._parentContainer.postProcesses.indexOf(this), ek > -1 && this._parentContainer.postProcesses.splice(ek, 1), this._parentContainer = null), ek = this._engine.postProcesses.indexOf(this), -1 !== ek && this._engine.postProcesses.splice(ek, 1), this.qCk.notifyObservers(), kk) {
              if (kk.detachPostProcess(this), ek = kk._postProcesses.indexOf(this), 0 === ek && kk._postProcesses.length > 0) {
                const kk = this._camera._getFirstPostProcess();
                kk && kk.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const kk = Qk.c.Serialize(this),
              ek = this.getCamera() || this._scene && this._scene.activeCamera;
            return kk.customType = "BABYLON." + this.getClassName(), kk.cameraId = ek ? ek.id : null, kk.reusable = this._reusable, kk.textureType = this._textureType, kk.fragmentUrl = this._fragmentUrl, kk.parameters = this._parameters, kk.samplers = this._samplers, kk.uniformBuffers = this._uniformBuffers, kk.options = this._options, kk.defines = this._postProcessDefines, kk.textureFormat = this._textureFormat, kk.vertexUrl = this._vertexUrl, kk.indexParameters = this._indexParameters, kk
          }
          clone() {
            const ek = this.serialize();
            ek._engine = this._engine, ek.cameraId = null;
            const Ck = kk.Parse(ek, this._scene, "");
            return Ck ? (Ck.onActivateObservable = this.onActivateObservable.clone(), Ck.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Ck.onApplyObservable = this.onApplyObservable.clone(), Ck.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Ck.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Ck._prePassEffectConfiguration = this._prePassEffectConfiguration, Ck) : null
          }
          static Parse(kk, ek, Ck) {
            const Xk = (0, Jk.e)(kk.customType);
            if (!Xk || !Xk._Parse) return null;
            const Sk = ek ? ek.getCameraById(kk.cameraId) : null;
            return Xk._Parse(kk, Sk, ek, Ck)
          }
          static _Parse(ek, Ck, Xk, Sk) {
            return Qk.c.Parse((() => new kk(ek.name, ek.fragmentUrl, ek.parameters, ek.samplers, ek.options, Ck, ek.renderTargetSamplingMode, ek._engine, ek.reusable, ek.defines, ek.textureType, ek.vertexUrl, ek.indexParameters, !1, ek.textureFormat)), ek, Xk, Sk)
          }
        }, (() => {
          const Ck = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ek = [(0, Kk.y)()], Tk = [(0, Kk.y)()], wk = [(0, Kk.y)()], ik = [(0, Kk.y)()], Gk = [(0, Kk.y)()], uk = [(0, Kk.k)()], Pk = [(0, Kk.y)()], ck = [(0, Kk.y)()], Ak = [(0, Kk.y)()], Uk = [(0, Kk.y)()], Rk = [(0, Kk.y)()], lk = [(0, Kk.y)()], pk = [(0, Kk.y)()], nk = [(0, Kk.y)()], fk = [(0, Kk.y)("samples")], Zk = [(0, Kk.y)()], (0, Vk.h)(kk, null, Tk, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: kk => "name" in kk,
              get: kk => kk.name
            },
            metadata: Ck
          }, null, ak), (0, Vk.h)(kk, null, Ak, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "alphaMode" in kk,
              get: kk => kk.alphaMode
            },
            metadata: Ck
          }, null, ak), (0, Vk.h)(null, null, ek, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: kk => "uniqueId" in kk,
              get: kk => kk.uniqueId,
              set: (kk, ek) => {
                kk.uniqueId = ek
              }
            },
            metadata: Ck
          }, qk, bk), (0, Vk.h)(null, null, wk, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: kk => "width" in kk,
              get: kk => kk.width,
              set: (kk, ek) => {
                kk.width = ek
              }
            },
            metadata: Ck
          }, rk, Mk), (0, Vk.h)(null, null, ik, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: kk => "height" in kk,
              get: kk => kk.height,
              set: (kk, ek) => {
                kk.height = ek
              }
            },
            metadata: Ck
          }, jk, Lk), (0, Vk.h)(null, null, Gk, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "renderTargetSamplingMode" in kk,
              get: kk => kk.renderTargetSamplingMode,
              set: (kk, ek) => {
                kk.renderTargetSamplingMode = ek
              }
            },
            metadata: Ck
          }, zk, hk), (0, Vk.h)(null, null, uk, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: kk => "clearColor" in kk,
              get: kk => kk.clearColor,
              set: (kk, ek) => {
                kk.clearColor = ek
              }
            },
            metadata: Ck
          }, Dk, Ek), (0, Vk.h)(null, null, Pk, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: kk => "autoClear" in kk,
              get: kk => kk.autoClear,
              set: (kk, ek) => {
                kk.autoClear = ek
              }
            },
            metadata: Ck
          }, sk, Ik), (0, Vk.h)(null, null, ck, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "forceAutoClearInAlphaMode" in kk,
              get: kk => kk.forceAutoClearInAlphaMode,
              set: (kk, ek) => {
                kk.forceAutoClearInAlphaMode = ek
              }
            },
            metadata: Ck
          }, tk, Wk), (0, Vk.h)(null, null, Uk, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: kk => "alphaConstants" in kk,
              get: kk => kk.alphaConstants,
              set: (kk, ek) => {
                kk.alphaConstants = ek
              }
            },
            metadata: Ck
          }, Hk, vk), (0, Vk.h)(null, null, Rk, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "enablePixelPerfectMode" in kk,
              get: kk => kk.enablePixelPerfectMode,
              set: (kk, ek) => {
                kk.enablePixelPerfectMode = ek
              }
            },
            metadata: Ck
          }, mk, Ok), (0, Vk.h)(null, null, lk, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: kk => "forceFullscreenViewport" in kk,
              get: kk => kk.forceFullscreenViewport,
              set: (kk, ek) => {
                kk.forceFullscreenViewport = ek
              }
            },
            metadata: Ck
          }, gk, Nk), (0, Vk.h)(null, null, pk, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "scaleMode" in kk,
              get: kk => kk.scaleMode,
              set: (kk, ek) => {
                kk.scaleMode = ek
              }
            },
            metadata: Ck
          }, Bk, Fk), (0, Vk.h)(null, null, nk, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: kk => "alwaysForcePOT" in kk,
              get: kk => kk.alwaysForcePOT,
              set: (kk, ek) => {
                kk.alwaysForcePOT = ek
              }
            },
            metadata: Ck
          }, ke, ee), (0, Vk.h)(null, null, fk, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: kk => "_samples" in kk,
              get: kk => kk._samples,
              set: (kk, ek) => {
                kk._samples = ek
              }
            },
            metadata: Ck
          }, Ce, Xe), (0, Vk.h)(null, null, Zk, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: kk => "adaptScaleToCurrentViewport" in kk,
              get: kk => kk.adaptScaleToCurrentViewport,
              set: (kk, ek) => {
                kk.adaptScaleToCurrentViewport = ek
              }
            },
            metadata: Ck
          }, Se, oe), Ck && Object.defineProperty(kk, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ck
          })
        })(), kk
      })(),
      Ak = !1;

    function yk() {
      Ak || (Ak = !0, Pk.b.prototype.setTextureFromPostProcess = function(kk, ek, Ck) {
        let Xk = null;
        ek && (ek._forcedOutputTexture ? Xk = ek._forcedOutputTexture : ek._textures.data[ek._currentRenderTextureInd] && (Xk = ek._textures.data[ek._currentRenderTextureInd])), this._bindTexture(kk, Xk?.texture ?? null, Ck)
      }, Pk.b.prototype.setTextureFromPostProcessOutput = function(kk, ek, Ck) {
        this._bindTexture(kk, ek?._outputTexture?.texture ?? null, Ck)
      }, uk.e.prototype.setTextureFromPostProcess = function(kk, ek) {
        this._engine.setTextureFromPostProcess(this._samplers[kk], ek, kk)
      }, uk.e.prototype.setTextureFromPostProcessOutput = function(kk, ek) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[kk], ek, kk)
      }, (0, Jk.h)("BABYLON.PostProcess", ck))
    }
    var Uk = Ck(44041),
      Rk = Ck(55803),
      lk = Ck(44310),
      pk = Ck(44295),
      nk = Ck(44316),
      fk = Ck(44157),
      Zk = Ck(44078),
      ak = Ck(44355);
    class qk {
      get renderList() {
        return this._renderList
      }
      set renderList(kk) {
        this._renderList !== kk && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), kk && (this._unObserveRenderList = (0, fk.f)(kk, this._renderListHasChanged)), this._renderList = kk)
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
              const ek = this._renderPassIds[kk];
              this._engine._renderPassNames[ek] = `${this._name}#${kk}`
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
      setMaterialForRendering(kk, ek) {
        let Ck;
        Ck = Array.isArray(kk) ? kk : [kk];
        for (let Xk = 0; Xk < Ck.length; ++Xk)
          for (let kk = 0; kk < this.options.numPasses; ++kk) {
            let Sk = Ck[Xk];
            Ck[Xk].isAnInstance && (Sk = Ck[Xk].sourceMesh), Sk.setMaterialForRenderPass(this._renderPassIds[kk], void 0 !== ek ? Array.isArray(ek) ? ek[kk] : ek : void 0)
          }
      }
      _freezeActiveMeshes(kk) {
        this._freezeActiveMeshesCancel = (0, Zk.g)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, kk)
            for (let kk = 0; kk < this._activeMeshes.length; kk++) this._activeMeshes.data[kk]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((kk, ek) => {
          this._freezeActiveMeshesCancel = null, ek ? (Uk.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), kk && Uk.c.Error(kk)) : (Uk.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), kk && (Uk.c.Error(kk), kk.stack && Uk.c.Error(kk.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let kk = 0; kk < this._activeMeshes.length; kk++) this._activeMeshes.data[kk]._unFreeze();
        this._isFrozen = !1
      }
      constructor(kk, ek, Ck) {
        this._unObserveRenderList = null, this._renderListHasChanged = (kk, ek) => {
          const Ck = this._renderList ? this._renderList.length : 0;
          if (0 === ek && Ck > 0 || 0 === Ck)
            for (const Xk of this._scene.meshes) Xk._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new dk.d, this.onAfterRenderObservable = new dk.d, this.onBeforeRenderingManagerRenderObservable = new dk.d, this.onAfterRenderingManagerRenderObservable = new dk.d, this.onInitRenderingObservable = new dk.d, this.onFinishRenderingObservable = new dk.d, this.onFastPathRenderObservable = new dk.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Yk.d(256), this._activeBoundingBoxes = new Yk.d(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = kk, this._scene = ek, this._engine = this._scene.xJ(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Ck
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new nk.b(ek), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const kk of this._scene.lights) kk.getTypeID() === ak.e.LIGHTTYPEID_CLUSTERED_CONTAINER && kk.isSupported && kk._updateBatches(this.activeCamera).render()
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
      _createSceneUBO(kk, ek) {
        const Ck = this._scene.xJ(),
          Xk = new pk.c(Ck, void 0, ek, kk, void 0, !1);
        return Xk.addUniform("viewProjection", 16), ek && Xk.addUniform("viewProjectionR", 16), Xk.addUniform("view", 16), Xk.addUniform("projection", 16), Xk.addUniform("vEyePosition", 4), Xk.addUniform("inverseProjection", 16), Xk
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const kk = this._engine._currentRenderTarget,
          ek = !(!kk || !kk.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const kk = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${kk} for ${this.name}`, ek)), this._sceneUBOIsMultiview.push(ek)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== ek && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, ek), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = ek);
        const Ck = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Ck.unbindEffect(), Ck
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
      isReadyForRendering(kk, ek) {
        this.prepareRenderList(), this.initRender(kk, ek);
        const Ck = this._checkReadiness();
        return this.finishRender(), Ck
      }
      prepareRenderList() {
        const kk = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let ek = 0; ek < this._waitingRenderList.length; ek++) {
              const Ck = this._waitingRenderList[ek],
                Xk = kk.getMeshById(Ck);
              Xk && this.renderList.push(Xk)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const kk = this._scene.meshes;
          for (let ek = 0; ek < kk.length; ek++) {
            const Ck = kk[ek];
            this.renderListPredicate(Ck) && this.renderList.push(Ck)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(kk, ek) {
        const Ck = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Ck && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Ck.getViewMatrix(), Ck.getProjectionMatrix(!0)), this._scene._activeCamera = Ck, this._engine.setViewport(Ck.rigParent ? Ck.rigParent.viewport : Ck.viewport, kk, ek)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const kk = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (kk.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), kk._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== kk.activeCamera && kk.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), kk.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ck = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[kk], this.onBeforeRenderObservable.notifyObservers(kk);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(kk);
        else {
          const ek = this._prepareRenderingManager(kk),
            Ck = this._scene.getOutlineRenderer?.(),
            Xk = Ck?.enabled;
          Ck && (Ck.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(kk), this._renderingManager.render(this.customRenderFunction, ek, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(kk), Ck && (Ck.enabled = Xk)
        }
        ek || this.onAfterRenderObservable.notifyObservers(kk), this._engine.currentRenderPassId = Ck
      }
      _checkReadiness() {
        const kk = this._scene,
          ek = this._engine.currentRenderPassId;
        let Ck = !0;
        kk.getViewMatrix() || kk.updateTransformMatrix();
        const Xk = this.options.numPasses;
        for (let Sk = 0; Sk < Xk && Ck; Sk++) {
          const ek = this.renderList ? this.renderList : kk.frameGraph ? kk.meshes : kk.getActiveMeshes().data,
            Tk = this.renderList || kk.frameGraph ? ek.length : kk.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Sk], this.onBeforeRenderObservable.notifyObservers(Sk);
          let wk = null,
            ik = Tk;
          this.getCustomRenderList && (wk = this.getCustomRenderList(Sk, ek, Tk), wk && (ik = wk.length)), wk || (wk = ek), this.options.doNotChangeAspectRatio || kk.updateTransformMatrix(!0);
          for (let kk = 0; kk < ik && Ck; ++kk) {
            const ek = wk[kk];
            if (!ek.isEnabled() || ek.isBlocked || !ek.isVisible || !ek.bCk) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(ek, this.refreshRate, !0)) {
                Ck = !1;
                continue
              }
            } else if (!ek.isReady(!0)) {
              Ck = !1;
              continue
            }
            let Xk = ek._edgesRenderer,
              Sk = ek.hasThinInstances;
            if (ek.isAnInstance) {
              const kk = ek.sourceMesh;
              kk.edgesShareWithInstances && kk._edgesRenderer?.isEnabled && (Xk = kk._edgesRenderer, Sk = !0)
            } else ek.hasInstances && ek.edgesShareWithInstances && (Sk = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && Xk?.isEnabled && (Xk.isReady(Sk) || (Ck = !1))
          }
          if (this.renderParticles && kk.particlesEnabled) {
            const ek = this.particleSystemList || kk.particleSystems;
            for (const kk of ek) kk.isReady() || (Ck = !1)
          }
          if (this.renderSprites && kk.spritesEnabled) {
            const ek = this.spriteManagerList || kk.spriteManagers;
            if (ek)
              for (const Xk of ek) kk.activeCamera && 0 === (Xk.layerMask & kk.activeCamera.layerMask) || Xk.isReady && !Xk.isReady() && (Ck = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Sk), Xk > 1 && (kk.incrementRenderId(), kk.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = ek, Ck
      }
      _prepareRenderingManager() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ck = this._scene;
        let Xk, Sk, Tk = null;
        const wk = this.renderList ? this.renderList : Ck.frameGraph ? Ck.meshes : Ck.getActiveMeshes().data,
          ik = this.renderList || Ck.frameGraph ? wk.length : Ck.getActiveMeshes().length;
        if (this.getCustomRenderList && (Tk = this.getCustomRenderList(kk, wk, ik)), Tk) Xk = Tk.length, Sk = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !ek && !this._engine.isWebGPU) return wk;
          this._defaultRenderListPrepared = !0, Tk = wk, Xk = ik, Sk = !this.renderList || this.forceLayerMaskCheck
        }
        const Gk = Ck.activeCamera,
          Vk = this.cameraForLOD ?? Gk,
          Yk = Ck.getBoundingBoxRenderer?.();
        if (Ck._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Yk) {
            Yk.reset();
            for (let kk = 0; kk < this._activeBoundingBoxes.length; kk++) {
              const ek = this._activeBoundingBoxes.data[kk];
              Yk.renderList.push(ek)
            }
          }
          return Tk
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Yk && Yk.reset(), this.renderMeshes) {
          const kk = Ck.getRenderId(),
            ek = Ck.getFrameId();
          for (let wk = 0; wk < Xk; wk++) {
            const Xk = Tk[wk];
            if (Xk && !Xk.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(Xk, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!Xk.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Tk, wk;
              if (Vk) {
                const kk = Xk._internalAbstractMeshDataInfo._currentLOD.get(Vk);
                kk && kk[1] === ek ? Tk = kk[0] : (Tk = Ck.customLODSelector ? Ck.customLODSelector(Xk, Vk) : Xk.getLOD(Vk), kk ? (kk[0] = Tk, kk[1] = ek) : Xk._internalAbstractMeshDataInfo._currentLOD.set(Vk, [Tk, ek]))
              } else Tk = Xk;
              if (!Tk) continue;
              if (Tk !== Xk && 0 !== Tk.billboardMode && Tk.computeWorldMatrix(), Tk._preActivateForIntermediateRendering(kk), wk = !(!Sk || !Gk) && 0 === (Xk.layerMask & Gk.layerMask), Xk.isEnabled() && Xk.isVisible && Xk.bCk && !wk) {
                if (this._activeMeshes.push(Xk), Tk._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Tk !== Xk && Tk._activate(kk, !0), this.enableBoundingBoxRendering && Yk && Yk._preActiveMesh(Xk), Xk._activate(kk, !0) && Xk.bCk.length) {
                  Xk.isAnInstance ? Xk._internalAbstractMeshDataInfo._actAsRegularMesh && (Tk = Xk) : Tk._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Tk._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Ck._prepareSkeleton(Tk);
                  for (let kk = 0; kk < Tk.bCk.length; kk++) {
                    const ek = Tk.bCk[kk];
                    this.enableBoundingBoxRendering && Yk && Yk._evaluateSubMesh(Xk, ek), this._renderingManager.dispatch(ek, Tk)
                  }
                }
                Xk._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Yk && ek)
          for (let dk = 0; dk < Yk.renderList.length; dk++) {
            const kk = Yk.renderList.data[dk];
            this._activeBoundingBoxes.push(kk)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const kk = this.particleSystemList || Ck.particleSystems;
          for (let ek = 0; ek < kk.length; ek++) {
            const Ck = kk[ek],
              Xk = Ck.emitter;
            Ck.isStarted() && Xk && (!Xk.position || Xk.isEnabled()) && this._renderingManager.dispatchParticles(Ck)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Tk
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(kk, ek, Ck, Xk)
      }
      setRenderingAutoClearDepthStencil(kk, ek) {
        let Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Xk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(kk, ek, Ck, Xk), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const kk = new qk(this.name, this._scene, this.options);
        return this.renderList && (kk.renderList = this.renderList.slice(0)), kk
      }
      dispose() {
        const kk = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          ek = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Ck = 0; Ck < ek; Ck++) {
          const ek = kk[Ck];
          ek && void 0 !== ek.getMaterialForRenderPass(this.renderPassId) && ek.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Ck of this._sceneUBOs) Ck.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === qk.REFRESHRATE_RENDER_ONCE && (this.refreshRate = qk.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    qk.REFRESHRATE_RENDER_ONCE = 0, qk.REFRESHRATE_RENDER_ONEVERYFRAME = 1, qk.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var bk = Ck(44070);
    class rk extends Rk.d {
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
      setMaterialForRendering(kk, ek) {
        this._objectRenderer.setMaterialForRendering(kk, ek)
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
        const ek = this.aCk();
        ek && ek.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(kk, ek, Ck) {
        let Xk, Tk, wk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ik = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Gk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Vk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Yk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Rk.d.TRILINEAR_SAMPLINGMODE,
          uk = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Kk = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Qk = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Jk = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Pk = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          xk = arguments.length > 13 ? arguments[13] : void 0,
          ck = arguments.length > 14 ? arguments[14] : void 0,
          Ak = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          yk = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          lk = !0,
          pk = !1;
        if ("object" === typeof wk) {
          const kk = wk;
          wk = !!kk.generateMipMaps, ik = kk.doNotChangeAspectRatio ?? !0, Gk = kk.type ?? 0, Vk = !!kk.isCube, Yk = kk.samplingMode ?? Rk.d.TRILINEAR_SAMPLINGMODE, uk = kk.generateDepthBuffer ?? !0, Kk = !!kk.generateStencilBuffer, Qk = !!kk.isMulti, Jk = kk.format ?? 5, Pk = !!kk.delayAllocation, xk = kk.samples, ck = kk.creationFlags, Ak = !!kk.noColorAttachment, yk = !!kk.useSRGBBuffer, Xk = kk.colorAttachment, lk = kk.gammaSpace ?? lk, Tk = kk.existingObjectRenderer, pk = !!kk.enableClusteredLights
        }
        if (super(null, Ck, !wk, void 0, Yk, void 0, void 0, void 0, void 0, Jk), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new dk.d, this.onAfterUnbindObservable = new dk.d, this.onClearObservable = new dk.d, this.onResizeObservable = new dk.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Sk.r.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Ck = this.aCk())) return;
        const nk = this.aCk().xJ();
        this._gammaSpace = lk, this._coordinatesMode = Rk.d.PROJECTION_MODE, this.name = kk, this.isRenderTarget = !0, this._initialSizeParameter = ek, this._dontDisposeObjectRenderer = !!Tk, this._processSizeParameter(ek), this._objectRenderer = Tk ?? new qk(kk, Ck, {
          numPasses: Vk ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: ik,
          enableClusteredLights: pk
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const kk = this._scene;
          if (!this._disableEngineStages)
            for (const ek of kk._beforeRenderTargetClearStage) ek.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(nk) : this.skipInitialClear || nk.clear(this.clearColor ?? kk.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || kk.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const ek of kk._beforeRenderTargetDrawStage) ek.action(this, this._currentFaceIndex, this._currentLayer);
          nk._debugPushGroup && nk._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (nk._debugPopGroup && nk._debugPopGroup(), !this._disableEngineStages)
            for (const ek of this._scene._afterRenderTargetDrawStage) ek.action(this, this._currentFaceIndex, this._currentLayer);
          const kk = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const ek of this._scene._afterRenderTargetPostProcessStage) ek.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = kk), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), nk) : Uk.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(nk) : this.skipInitialClear || nk.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = nk.onResizeObservable.add((() => {})), this._generateMipMaps = !!wk, this._doNotChangeAspectRatio = ik, Qk || (this._renderTargetOptions = {
          generateMipMaps: wk,
          type: Gk,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: uk,
          generateStencilBuffer: Kk,
          samples: xk,
          creationFlags: ck,
          noColorAttachment: Ak,
          useSRGBBuffer: yk,
          colorAttachment: Xk,
          label: this.name
        }, this.samplingMode === Rk.d.NEAREST_SAMPLINGMODE && (this.wrapU = Rk.d.CLAMP_ADDRESSMODE, this.wrapV = Rk.d.CLAMP_ADDRESSMODE), Pk || (Vk ? (this._renderTarget = Ck.xJ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Rk.d.INVCUBIC_MODE, this._textureMatrix = Sk.d.Identity()) : this._renderTarget = Ck.xJ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== xk && (this.samples = xk)))
      }
      createDepthStencilTexture() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Tk = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(kk, ek, Ck, Xk, Sk, Tk)
      }
      _processSizeParameter(kk) {
        if (kk.ratio) {
          this._sizeRatio = kk.ratio;
          const ek = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(ek.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(ek.getRenderHeight(), this._sizeRatio)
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
          const kk = this.aCk();
          if (!kk) return;
          this._postProcessManager = new lk.c(kk), this._postProcesses = new Array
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
        const ek = this._postProcesses.indexOf(kk); - 1 !== ek && (this._postProcesses.splice(ek, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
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
        const ek = this._size.depth;
        return ek || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(kk) {
        const ek = Math.max(1, this.getRenderSize() * kk);
        this.resize(ek)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(kk) {
        const ek = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Ck = this.aCk();
        Ck && (this._processSizeParameter(kk), this._renderTarget = ek ? Ck.xJ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Ck.xJ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(kk, ek)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Ck(55817))).then((kk => this._dumpTools = kk))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const kk = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), kk
      }
      _render() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ck = this.aCk();
        if (!Ck) return;
        void 0 !== this.useCameraPostProcesses && (kk = this.useCameraPostProcesses);
        const Xk = Ck.xJ();
        if (Xk._debugPushGroup && Xk._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Sk = 0; Sk < 6; Sk++) this._renderToTarget(Sk, kk, ek), Ck.incrementRenderId(), Ck.resetCachedMaterial();
          else this._renderToTarget(0, kk, ek);
        else
          for (let Sk = 0; Sk < this.getRenderLayers(); Sk++) this._renderToTarget(0, kk, ek, Sk), Ck.incrementRenderId(), Ck.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), Xk._debugPopGroup && Xk._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(kk, ek) {
        const Ck = kk * ek,
          Sk = (0, Xk.q)(Ck + 16384 / (128 + Ck));
        return Math.min((0, Xk.c)(kk), Sk)
      }
      _bindFrameBuffer() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ck = this.aCk();
        if (!Ck) return;
        const Xk = Ck.xJ();
        this._renderTarget && Xk.bindFramebuffer(this._renderTarget, this.isCube ? kk : void 0, void 0, void 0, this.ignoreCameraViewport, 0, ek)
      }
      _unbindFrameBuffer(kk, ek) {
        this._renderTarget && kk.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(ek)
        }))
      }
      _prepareFrame(kk, ek, Ck, Xk) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(ek, Ck) : Xk && kk.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(ek, Ck)
      }
      _renderToTarget(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Sk = this.aCk();
        if (!Sk) return;
        const Tk = Sk.xJ();
        this._currentFaceIndex = kk, this._currentLayer = Xk, this._currentUseCameraPostProcess = ek, this._currentDumpForDebug = Ck, this._prepareFrame(Sk, kk, Xk, ek), this._objectRenderer.render(kk + Xk, !0), this._unbindFrameBuffer(Tk, kk), this._texture && this.isCube && 5 === kk && Tk.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(kk, ek, Ck, Xk)
      }
      setRenderingAutoClearDepthStencil(kk, ek) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(kk, ek)
      }
      clone() {
        const kk = this.getSize(),
          ek = new rk(this.name, kk, this.aCk(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return ek.hasAlpha = this.hasAlpha, ek.level = this.level, ek.coordinatesMode = this.coordinatesMode, this.renderList && (ek.renderList = this.renderList.slice(0)), ek
      }
      serialize() {
        if (!this.name) return null;
        const kk = super.serialize();
        if (kk.renderTargetSize = this.getRenderSize(), kk.renderList = [], this.renderList)
          for (let ek = 0; ek < this.renderList.length; ek++) kk.renderList.push(this.renderList[ek].id);
        return kk
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.aCk().xJ().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const kk = this.aCk();
        if (!kk) return;
        let ek = kk.customRenderTargets.indexOf(this);
        ek >= 0 && kk.customRenderTargets.splice(ek, 1);
        for (const Ck of kk.cameras) ek = Ck.customRenderTargets.indexOf(this), ek >= 0 && Ck.customRenderTargets.splice(ek, 1);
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
    rk.REFRESHRATE_RENDER_ONCE = qk.REFRESHRATE_RENDER_ONCE, rk.REFRESHRATE_RENDER_ONEVERYFRAME = qk.REFRESHRATE_RENDER_ONEVERYFRAME, rk.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = qk.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(rk.prototype, "noPrePassRenderer") || Object.defineProperty(rk.prototype, "noPrePassRenderer", (0, bk.f)("RenderTargetTexture", "noPrePassRenderer"));
    var Mk = Ck(44017);
    class jk extends xk.f {
      _gatherImports(kk, ek) {
        kk ? (this._webGPUReady = !0, ek.push(Promise.all([Ck.e(406).then((() => Ck(67224)))]))) : ek.push(Promise.all([Ck.e(407).then((() => Ck(67226)))])), super._gatherImports(kk, ek)
      }
      constructor(kk) {
        let ek = arguments.length > 2 ? arguments[2] : void 0;
        const Ck = {
          name: kk,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Mk.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: jk.FragmentUrl,
          ...ek
        };
        Ck.engine || (Ck.engine = Mk.d.LastCreatedEngine), super(Ck)
      }
    }
    jk.FragmentUrl = "pass";
    class Lk extends xk.f {
      _gatherImports(kk, ek) {
        kk ? (this._webGPUReady = !0, ek.push(Promise.all([Ck.e(408).then((() => Ck(67231)))]))) : ek.push(Promise.all([Ck.e(409).then((() => Ck(67239)))])), super._gatherImports(kk, ek)
      }
      constructor(kk) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: kk,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Mk.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Lk.FragmentUrl,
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
    Lk.FragmentUrl = "passCube";
    (() => {
      var kk;
      let ek, Ck = ck,
        Xk = [];
      kk = class extends Ck {
        get face() {
          return this._effectWrapper.face
        }
        set face(kk) {
          this._effectWrapper.face = kk
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(kk, ek) {
          let Ck = arguments.length > 4 ? arguments[4] : void 0;
          const Sk = {
            size: "number" === typeof ek ? ek : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Ck,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...ek
          };
          super(kk, jk.FragmentUrl, {
            effectWrapper: "number" !== typeof ek && ek.effectWrapper ? void 0 : new Lk(kk, Ck, Sk),
            ...Sk
          }), (0, Vk.l)(this, Xk)
        }
        static _Parse(ek, Ck, Xk, Sk) {
          return Qk.c.Parse((() => new kk(ek.name, ek.options, Ck, ek.renderTargetSamplingMode, ek._engine, ek.reusable)), ek, Xk, Sk)
        }
      }, (() => {
        const Sk = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ck[Symbol.metadata] ?? null) : void 0;
        ek = [(0, Kk.y)()], (0, Vk.h)(kk, null, ek, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: kk => "face" in kk,
            get: kk => kk.face
          },
          metadata: Sk
        }, null, Xk), Sk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Sk
        })
      })()
    })();
    var zk = Ck(44249);
    zk.f, zk.b;
    Ck(55817);
    var hk = Ck(44244);
    const Dk = "image/png",
      Ek = [134, 22, 135, 150, 246, 214, 150, 54];

    function sk(kk) {
      const ek = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      let Ck = 0;
      for (let wk = 0; wk < Ek.length; wk++)
        if (ek.getUint8(Ck++) !== Ek[wk]) return Uk.c.Error("Not a babylon environment map"), null;
      let Xk, Sk = "";
      for (; Xk = ek.getUint8(Ck++);) Sk += String.fromCharCode(Xk);
      let Tk = JSON.parse(Sk);
      return Tk = Ik(Tk), Tk.binaryDataPosition = Ck, Tk.specular && (Tk.specular.lodGenerationScale = Tk.specular.lodGenerationScale || .8), Tk
    }

    function Ik(kk) {
      if (kk.version > 2) throw new Error(`Unsupported babylon environment map version "${kk.version}". Latest supported version is "2".`);
      return 2 === kk.version ? kk : kk = {
        ...kk,
        version: 2,
        imageType: Dk
      }
    }

    function tk(kk, ek) {
      const Ck = (ek = Ik(ek)).specular;
      let Xk = Math.log2(ek.width);
      if (Xk = Math.round(Xk) + 1, Ck.mipmaps.length !== 6 * Xk) throw new Error(`Unsupported specular mipmaps number "${Ck.mipmaps.length}"`);
      const Sk = new Array(Xk);
      for (let Tk = 0; Tk < Xk; Tk++) {
        Sk[Tk] = new Array(6);
        for (let Xk = 0; Xk < 6; Xk++) {
          const wk = Ck.mipmaps[6 * Tk + Xk];
          Sk[Tk][Xk] = new Uint8Array(kk.buffer, kk.byteOffset + ek.binaryDataPosition + wk.position, wk.length)
        }
      }
      return Sk
    }

    function Wk(kk, ek) {
      ek = Ik(ek);
      const Ck = new Array(6),
        Xk = ek.irradiance?.irradianceTexture;
      if (Xk) {
        if (6 !== Xk.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Xk.faces.length}"`);
        for (let Sk = 0; Sk < 6; Sk++) {
          const Tk = Xk.faces[Sk];
          Ck[Sk] = new Uint8Array(kk.buffer, kk.byteOffset + ek.binaryDataPosition + Tk.position, Tk.length)
        }
      }
      return Ck
    }

    function Hk(kk, ek, Ck) {
      const Xk = (Ck = Ik(Ck)).specular;
      if (!Xk) return Promise.resolve([]);
      kk._lodGenerationScale = Xk.lodGenerationScale;
      const Tk = [],
        wk = tk(ek, Ck);
      Tk.push(mk(kk, wk, Ck.imageType));
      const ik = Ck.irradiance?.irradianceTexture;
      if (ik) {
        const Xk = Wk(ek, Ck);
        let wk = null;
        Ck.irradiance?.irradianceTexture?.dominantDirection && (wk = Sk.r.FromArray(Ck.irradiance.irradianceTexture.dominantDirection)), Tk.push(Ok(kk, Xk, ik.size, Ck.imageType, wk))
      }
      return Promise.all(Tk)
    }
    async function vk(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk) {
      return await new Promise(((dk, uk) => {
        if (Ck) {
          const Ck = ek.createTexture(null, !0, !0, null, 1, null, (kk => {
            uk(kk)
          }), kk);
          Xk?.onEffectCreatedObservable.addOnce((ik => {
            ik.executeWhenCompiled((() => {
              Xk.externalTextureSamplerBinding = !0, Xk.onApply = Xk => {
                Xk._bindTexture("textureSampler", Ck), Xk.setFloat2("scale", 1, ek._features.needsInvertingBitmap && kk instanceof ImageBitmap ? -1 : 1)
              }, ek.scenes.length && (ek.scenes[0].postProcessManager.directRender([Xk], Vk, !0, Tk, wk), ek.restoreDefaultFramebuffer(), Ck.dispose(), URL.revokeObjectURL(Sk), dk())
            }))
          }))
        } else {
          if (ek._uploadImageToTexture(Yk, kk, Tk, wk), ik) {
            const Ck = Gk[wk];
            Ck && ek._uploadImageToTexture(Ck._texture, kk, Tk, 0)
          }
          dk()
        }
      }))
    }
    async function mk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dk;
      const Xk = kk.xJ();
      kk.format = 5, kk.type = 0, kk.generateMipMaps = !0, kk._cachedAnisotropicFilteringLevel = null, Xk.updateTextureSamplingMode(3, kk), await gk(kk, ek, !0, Ck), kk.isReady = !0
    }
    async function Ok(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Dk,
        Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Tk = kk.xJ(),
        wk = new ik.b(Tk, 5),
        Vk = new Gk.e(Tk, wk);
      kk._irradianceTexture = Vk, Vk._dominantDirection = Sk, wk.isCube = !0, wk.format = 5, wk.type = 0, wk.generateMipMaps = !0, wk._cachedAnisotropicFilteringLevel = null, wk.generateMipMaps = !0, wk.width = Ck, wk.height = Ck, Tk.updateTextureSamplingMode(3, wk), await gk(wk, [ek], !1, Xk), Tk.generateMipMapsForCubemap(wk), wk.isReady = !0
    }
    async function gk(kk, ek, Sk) {
      let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Dk;
      if (!(0, Xk.i)(kk.width)) throw new Error("Texture size must be a power of two");
      const Vk = (0, Tk.d)(kk.width) + 1,
        Yk = kk.xJ();
      let dk = !1,
        uk = !1,
        Kk = null,
        Qk = null,
        Jk = null;
      const Pk = Yk.getCaps();
      Pk.textureLOD ? Yk._features.supportRenderAndCopyToLodForFloatTextures ? Pk.textureHalfFloatRender && Pk.textureHalfFloatLinearFiltering ? (dk = !0, kk.type = 2) : Pk.textureFloatRender && Pk.textureFloatLinearFiltering && (dk = !0, kk.type = 1) : dk = !1 : (dk = !1, uk = Sk);
      let xk = 0;
      if (dk) Yk.isWebGPU ? (xk = 1, await Ck.e(391).then((() => Ck(67164)))) : await Ck.e(385).then((() => Ck(67168))), Kk = new ck("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Yk, !1, void 0, kk.type, void 0, null, !1, void 0, xk), kk._isRGBD = !1, kk.invertY = !1, Qk = Yk.createRenderTargetCubeTexture(kk.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: kk.type,
        format: 5
      });
      else if (kk._isRGBD = !0, kk.invertY = !0, uk) {
        const ek = 3;
        Jk = {};
        const Ck = kk._lodGenerationScale,
          Xk = kk._lodGenerationOffset;
        for (let Sk = 0; Sk < ek; Sk++) {
          const Tk = (Vk - 1) * Ck + Xk,
            wk = Xk + (Tk - Xk) * (1 - Sk / (ek - 1)),
            dk = Math.round(Math.min(Math.max(wk, 0), Tk)),
            uk = new ik.b(Yk, 2);
          uk.isCube = !0, uk.invertY = !0, uk.generateMipMaps = !1, Yk.updateTextureSamplingMode(2, uk);
          const Kk = new Gk.e(null);
          switch (Kk._isCube = !0, Kk._texture = uk, Jk[dk] = Kk, Sk) {
            case 0:
              kk._lodTextureLow = Kk;
              break;
            case 1:
              kk._lodTextureMid = Kk;
              break;
            case 2:
              kk._lodTextureHigh = Kk
          }
        }
      }
      const Ak = [];
      for (let Ck = 0; Ck < ek.length; Ck++)
        for (let Xk = 0; Xk < 6; Xk++) {
          const Sk = ek[Ck][Xk],
            Tk = (0, hk.f)(Sk),
            ik = new Blob([Tk], {
              type: wk
            }),
            Gk = URL.createObjectURL(ik);
          let Vk;
          if (Yk._features.forceBitmapOverHTMLImageElement) Vk = Yk.createImageBitmap(ik, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async ek => await vk(ek, Yk, dk, Kk, Gk, Xk, Ck, uk, Jk, Qk, kk)));
          else {
            const ek = new Image;
            ek.src = Gk, Vk = new Promise(((Sk, Tk) => {
              ek.onload = () => {
                vk(ek, Yk, dk, Kk, Gk, Xk, Ck, uk, Jk, Qk, kk).then((() => Sk())).catch((kk => {
                  Tk(kk)
                }))
              }, ek.onerror = kk => {
                Tk(kk)
              }
            }))
          }
          Ak.push(Vk)
        }
      if (await Promise.all(Ak), ek.length < Vk) {
        let Ck;
        const Xk = Math.pow(2, Vk - 1 - ek.length),
          Sk = Xk * Xk * 4;
        switch (kk.type) {
          case 0:
            Ck = new Uint8Array(Sk);
            break;
          case 2:
            Ck = new Uint16Array(Sk);
            break;
          case 1:
            Ck = new Float32Array(Sk)
        }
        for (let Tk = ek.length; Tk < Vk; Tk++)
          for (let ek = 0; ek < 6; ek++) Yk._uploadArrayBufferViewToTexture(Qk?.texture || kk, Ck, ek, Tk)
      }
      if (Qk) {
        const ek = kk._irradianceTexture;
        kk._irradianceTexture = null, Yk._releaseTexture(kk), Qk._swapAndDie(kk), kk._irradianceTexture = ek
      }
      Kk && Kk.dispose(), uk && (kk._lodTextureHigh && kk._lodTextureHigh._texture && (kk._lodTextureHigh._texture.isReady = !0), kk._lodTextureMid && kk._lodTextureMid._texture && (kk._lodTextureMid._texture.isReady = !0), kk._lodTextureLow && kk._lodTextureLow._texture && (kk._lodTextureLow._texture.isReady = !0))
    }

    function Nk(kk, ek) {
      const Ck = (ek = Ik(ek)).irradiance;
      if (!Ck) return;
      const Xk = new wk.g;
      Sk.r.FromArrayToRef(Ck.x, 0, Xk.x), Sk.r.FromArrayToRef(Ck.y, 0, Xk.y), Sk.r.FromArrayToRef(Ck.z, 0, Xk.z), Sk.r.FromArrayToRef(Ck.xx, 0, Xk.xx), Sk.r.FromArrayToRef(Ck.yy, 0, Xk.yy), Sk.r.FromArrayToRef(Ck.zz, 0, Xk.zz), Sk.r.FromArrayToRef(Ck.yz, 0, Xk.yz), Sk.r.FromArrayToRef(Ck.zx, 0, Xk.zx), Sk.r.FromArrayToRef(Ck.xy, 0, Xk.xy), kk._sphericalPolynomial = Xk
    }
    var Bk = Ck(55791);
    let Fk = !1;
    class ke {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(kk, ek, Ck, Xk, Sk) {
        if (Array.isArray(kk)) return;
        const Tk = sk(kk);
        if (Tk) {
          ek.width = Tk.width, ek.height = Tk.width;
          try {
            Fk || (Fk = !0, Gk.e.prototype._sphericalPolynomialTargetSize = 0, Gk.e.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(Gk.e.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Bk.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((kk => {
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
            })), Nk(ek, Tk), Hk(ek, kk, Tk).then((() => {
              ek.isReady = !0, ek.onLoadedObservable.notifyObservers(ek), ek.onLoadedObservable.clear(), Xk && Xk()
            }), (kk => {
              Sk?.("Can not upload environment levels", kk)
            }))
          } catch (wk) {
            Sk?.("Can not upload environment file", wk)
          }
        } else Sk && Sk("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55814: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      f: () => Yk
    });
    var Xk = Ck(44308),
      Sk = Ck(44377),
      Tk = Ck(44014),
      wk = Ck(44032),
      ik = Ck(44430);
    const Gk = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Vk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gk;
        this._fullscreenViewport = new Sk.e(0, 0, 1, 1);
        const Ck = ek.positions ?? Gk.positions,
          Tk = ek.indices ?? Gk.indices;
        this.engine = kk, this._vertexBuffers = {
          [Xk.f.PositionKind]: new Xk.f(kk, Ck, Xk.f.PositionKind, !1, !1, 2)
        }, this._indexBuffer = kk.createIndexBuffer(Tk), this._indexBufferLength = Tk.length, this._onContextRestoredObserver = kk.onContextRestoredObservable.add((() => {
          this._indexBuffer = kk.createIndexBuffer(Tk);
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
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = ek, this.engine.stencilState.stencilTest = Ck, this.engine.enableEffect(kk.drawWrapper), this.bindBuffers(kk.effect), kk.onApplyObservable.notifyObservers({})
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
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!kk.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Ck = null === ek ? null : this._isRenderTargetTexture(ek) ? ek.renderTarget : ek;
        Ck && this.engine.bindFramebuffer(Ck), this.applyEffectWrapper(kk), this.draw(), Ck && this.engine.unBindFramebuffer(Ck), this.restoreStates()
      }
      dispose() {
        const kk = this._vertexBuffers[Xk.f.PositionKind];
        kk && (kk.dispose(), delete this._vertexBuffers[Xk.f.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Yk {
      static RegisterShaderCodeProcessing(kk, ek) {
        ek ? Yk._CustomShaderCodeProcessing[kk ?? ""] = ek : delete Yk._CustomShaderCodeProcessing[kk ?? ""]
      }
      static _GetShaderCodeProcessing(kk) {
        return Yk._CustomShaderCodeProcessing[kk] ?? Yk._CustomShaderCodeProcessing[""]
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
        this.alphaMode = 0, this.onEffectCreatedObservable = new Tk.d(void 0, !0), this.onApplyObservable = new Tk.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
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
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.onContextRestoredObservable.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new ik.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const ek = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, ek, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Xk = arguments.length > 2 ? arguments[2] : void 0,
          Sk = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Sk && this._importPromises.push(...Sk);
        const Tk = this.options.engine.isWebGPU && !Yk.ForceGLSL;
        this._gatherImports(Tk, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Tk && this._webGPUReady ? Ck.e(398).then((() => Ck(67173))) : Ck.e(399).then((() => Ck(67178)))), void 0 !== Xk && Xk(Tk, this._importPromises), Tk && this._webGPUReady && (this.options.shaderLanguage = 1), kk || this.updateEffect(ek)
      }
      updateEffect() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Xk = arguments.length > 3 ? arguments[3] : void 0,
          Sk = arguments.length > 4 ? arguments[4] : void 0,
          Tk = arguments.length > 5 ? arguments[5] : void 0,
          ik = arguments.length > 6 ? arguments[6] : void 0,
          Gk = arguments.length > 7 ? arguments[7] : void 0;
        const Vk = Yk._GetShaderCodeProcessing(this.name);
        if (Vk?.defineCustomBindings) {
          const Xk = ek?.slice() ?? [];
          Xk.push(...this.options.uniforms);
          const Sk = Ck?.slice() ?? [];
          Sk.push(...this.options.samplers), kk = Vk.defineCustomBindings(this.name, kk, Xk, Sk), ek = Xk, Ck = Sk
        }
        this.options.defines = kk || "";
        const dk = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let uk;
        uk = this.options.extraInitializationsAsync ? async () => {
          await (dk?.()), await this.options.extraInitializationsAsync()
        }: dk, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: ik ?? this._shaderPath.vertex,
          fragment: Gk ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: ek || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Ck || this.options.samplers,
          defines: null !== kk ? kk : "",
          fallbacks: null,
          onCompiled: Sk ?? this.options.onCompiled,
          onError: Tk ?? null,
          indexParameters: Xk || this.options.indexParameters,
          processCodeAfterIncludes: Vk?.processCodeAfterIncludes ? (kk, ek) => Vk.processCodeAfterIncludes(this.name, kk, ek) : null,
          processFinalCode: Vk?.processFinalCode ? (kk, ek) => Vk.processFinalCode(this.name, kk, ek) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: uk
        }, this.options.engine) : this._drawWrapper.effect = new wk.e(this._shaderPath, this.options.attributeNames, ek || this.options.uniforms, Ck || this.options.samplerNames, this.options.engine, kk, void 0, Sk || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, uk), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !kk && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Yk._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.xJ().onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Yk.ForceGLSL = !1, Yk._CustomShaderCodeProcessing = {}
  },
  55791: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk
    });
    var Xk = Ck(44148),
      Sk = Ck(44162),
      Tk = Ck(44144),
      wk = Ck(44154),
      ik = Ck(44218);
    class Gk {
      constructor(kk, ek, Ck, Xk) {
        this.name = kk, this.worldAxisForNormal = ek, this.worldAxisForFileX = Ck, this.worldAxisForFileY = Xk
      }
    }
    class Vk {
      static _NearestPow2Floor(kk) {
        return kk <= 1 ? 1 : 1 << Math.floor(Math.log2(kk))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(kk) {
        if (!kk.isCube) return null;
        kk.aCk()?.xJ().flushFramebuffer();
        const ek = kk.getSize().width,
          Ck = kk._sphericalPolynomialTargetSize,
          Xk = Ck > 0 ? this._NearestPow2Floor(Ck) : 0,
          Sk = !kk.noMipmap && !0 === kk._texture?.generateMipMaps,
          Tk = Xk > 0 && Xk < ek && Sk,
          wk = Tk ? Math.max(0, Math.round(Math.log2(ek / Xk))) : 0,
          ik = Tk ? Math.max(1, Math.floor(ek / Math.pow(2, wk))) : ek,
          Gk = kk.readPixels(0, wk, void 0, !1),
          Vk = kk.readPixels(1, wk, void 0, !1);
        let Yk, dk;
        kk.isRenderTarget ? (Yk = kk.readPixels(3, wk, void 0, !1), dk = kk.readPixels(2, wk, void 0, !1)) : (Yk = kk.readPixels(2, wk, void 0, !1), dk = kk.readPixels(3, wk, void 0, !1));
        const uk = kk.readPixels(4, wk, void 0, !1),
          Kk = kk.readPixels(5, wk, void 0, !1),
          Qk = kk.gammaSpace,
          Jk = Xk > 0 && Xk < ek && !Tk;
        return new Promise((kk => {
          Promise.all([Vk, Gk, Yk, dk, uk, Kk]).then((Ck => {
            let [Sk, Tk, wk, Gk, Vk, Yk] = Ck, dk = ik;
            if (Jk) {
              const kk = 4;
              Sk = this._DownsampleFace(Sk, ek, Xk, kk), Tk = this._DownsampleFace(Tk, ek, Xk, kk), wk = this._DownsampleFace(wk, ek, Xk, kk), Gk = this._DownsampleFace(Gk, ek, Xk, kk), Vk = this._DownsampleFace(Vk, ek, Xk, kk), Yk = this._DownsampleFace(Yk, ek, Xk, kk), dk = Xk
            }
            const uk = {
              size: dk,
              right: Tk,
              left: Sk,
              up: wk,
              down: Gk,
              front: Vk,
              back: Yk,
              format: 5,
              type: Sk instanceof Float32Array ? 1 : 0,
              gammaSpace: Qk
            };
            kk(this.ConvertCubeMapToSphericalPolynomial(uk))
          }))
        }))
      }
      static _AreaElement(kk, ek) {
        return Math.atan2(kk * ek, Math.sqrt(kk * kk + ek * ek + 1))
      }
      static _DownsampleFace(kk, ek, Ck, Xk) {
        const Sk = kk instanceof Float32Array ? kk : Float32Array.from(kk),
          Tk = Ck * Ck * Xk,
          wk = new Float32Array(Tk),
          ik = ek / Ck,
          Gk = 1 / (ik * ik);
        for (let Yk = 0; Yk < Ck; Yk++) {
          const kk = Math.floor(Yk * ik),
            Tk = Math.floor((Yk + 1) * ik);
          for (let Vk = 0; Vk < Ck; Vk++) {
            const dk = Math.floor(Vk * ik),
              uk = Math.floor((Vk + 1) * ik),
              Kk = (Yk * Ck + Vk) * Xk;
            for (let Ck = 0; Ck < Xk; Ck++) {
              let ik = 0;
              for (let wk = kk; wk < Tk; wk++)
                for (let kk = dk; kk < uk; kk++) ik += Sk[(wk * ek + kk) * Xk + Ck];
              wk[Kk + Ck] = ik * Gk
            }
          }
        }
        if (kk instanceof Float32Array) return wk;
        const Vk = new(0, kk.constructor)(Tk);
        for (let Yk = 0; Yk < Tk; Yk++) Vk[Yk] = wk[Yk] + .5 | 0;
        return Vk
      }
      static ConvertCubeMapToSphericalPolynomial(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ck = ek > 0 ? this._NearestPow2Floor(ek) : 0;
        if (Ck > 0 && kk.size > Ck) {
          const ek = 5 === kk.format ? 4 : 3,
            Xk = ["right", "left", "up", "down", "front", "back"],
            Sk = {};
          for (const Tk of Xk) Sk[Tk] = this._DownsampleFace(kk[Tk], kk.size, Ck, ek);
          kk = {
            ...kk,
            ...Sk,
            size: Ck
          }
        }
        const Xk = new Tk.d;
        let Gk = 0;
        const Vk = 2 / kk.size,
          Yk = Vk,
          dk = .5 * Vk,
          uk = dk - 1;
        for (let Tk = 0; Tk < 6; Tk++) {
          const ek = this._FileFaces[Tk],
            Ck = kk[ek.name];
          let Kk = uk;
          const Qk = 5 === kk.format ? 4 : 3;
          for (let Tk = 0; Tk < kk.size; Tk++) {
            let Jk = uk;
            for (let Yk = 0; Yk < kk.size; Yk++) {
              const uk = ek.worldAxisForFileX.scale(Jk).add(ek.worldAxisForFileY.scale(Kk)).add(ek.worldAxisForNormal);
              uk.normalize();
              const Pk = this._AreaElement(Jk - dk, Kk - dk) - this._AreaElement(Jk - dk, Kk + dk) - this._AreaElement(Jk + dk, Kk - dk) + this._AreaElement(Jk + dk, Kk + dk);
              let xk = Ck[Tk * kk.size * Qk + Yk * Qk + 0],
                ck = Ck[Tk * kk.size * Qk + Yk * Qk + 1],
                Ak = Ck[Tk * kk.size * Qk + Yk * Qk + 2];
              isNaN(xk) && (xk = 0), isNaN(ck) && (ck = 0), isNaN(Ak) && (Ak = 0), 0 === kk.type && (xk /= 255, ck /= 255, Ak /= 255), kk.gammaSpace && (xk = Math.pow((0, Sk.b)(xk), wk.h), ck = Math.pow((0, Sk.b)(ck), wk.h), Ak = Math.pow((0, Sk.b)(Ak), wk.h));
              const yk = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const kk = Math.max(xk, ck, Ak);
                if (kk > yk) {
                  const ek = yk / kk;
                  xk *= ek, ck *= ek, Ak *= ek
                }
              } else xk = (0, Sk.b)(xk, 0, yk), ck = (0, Sk.b)(ck, 0, yk), Ak = (0, Sk.b)(Ak, 0, yk);
              const Uk = new ik.b(xk, ck, Ak);
              Xk.addLight(uk, Uk, Pk), Gk += Pk, Jk += Vk
            }
            Kk += Yk
          }
        }
        const Kk = 6 * (4 * Math.PI) / 6 / Gk;
        return Xk.scaleInPlace(Kk), Xk.convertIncidentRadianceToIrradiance(), Xk.convertIrradianceToLambertianRadiance(), Tk.g.FromHarmonics(Xk)
      }
    }
    Vk._FileFaces = [new Gk("right", new Xk.r(1, 0, 0), new Xk.r(0, 0, -1), new Xk.r(0, -1, 0)), new Gk("left", new Xk.r(-1, 0, 0), new Xk.r(0, 0, 1), new Xk.r(0, -1, 0)), new Gk("up", new Xk.r(0, 1, 0), new Xk.r(1, 0, 0), new Xk.r(0, 0, 1)), new Gk("down", new Xk.r(0, -1, 0), new Xk.r(1, 0, 0), new Xk.r(0, 0, -1)), new Gk("front", new Xk.r(0, 0, 1), new Xk.r(1, 0, 0), new Xk.r(0, -1, 0)), new Gk("back", new Xk.r(0, 0, -1), new Xk.r(-1, 0, 0), new Xk.r(0, -1, 0))], Vk.MAX_HDRI_VALUE = 4096, Vk.PRESERVE_CLAMPED_COLORS = !1
  },
  55817: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      Dispose: () => ck,
      DumpData: () => xk,
      DumpDataAsync: () => Pk,
      DumpFramebuffer: () => Jk,
      DumpTools: () => Ak,
      EncodeImageAsync: () => Qk,
      RegisterDumpTools: () => Uk
    });
    var Xk = Ck(44186),
      Sk = Ck(55814),
      Tk = Ck(44267),
      wk = Ck(44162),
      ik = Ck(44017),
      Gk = Ck(44041),
      Vk = Ck(44241),
      Yk = Ck(44193);
    let dk = null;
    async function uk() {
      return dk || (dk = async function() {
        const kk = ik.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        kk instanceof OffscreenCanvas && Gk.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: ek
        } = await Promise.resolve().then((() => Ck(44023)));
        if (!ek.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const Xk = new ek(kk, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        ik.d.Instances.pop(), ik.d.OnEnginesDisposedObservable.add((kk => {
          Xk && kk !== Xk && !Xk.rCk && 0 === ik.d.Instances.length && ck()
        })), Xk.getCaps().parallelShaderCompile = void 0;
        const Tk = new Sk.d(Xk),
          {
            passPixelShader: wk
          } = await Ck.e(407).then((() => Ck(67226))),
          Vk = new Sk.f({
            engine: Xk,
            name: wk.name,
            fragmentShader: wk.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: kk,
          dumpEngine: {
            engine: Xk,
            renderer: Tk,
            wrapper: Vk
          }
        }
      }()), await dk
    }
    let Kk = (() => {
      var kk;
      let ek, Ck = [];
      return kk = class {
        static async EncodeImageAsync(kk, ek, Ck, Xk, Sk, wk) {
          const ik = await uk(),
            Gk = ik.dumpEngine;
          Gk.engine.setSize(ek, Ck, !0);
          const Vk = Gk.engine.createRawTexture(kk, ek, Ck, 5, !1, !Sk, 1);
          return Gk.renderer.setViewport(), Gk.renderer.applyEffectWrapper(Gk.wrapper), Gk.wrapper.effect._bindTexture("textureSampler", Vk), Gk.renderer.draw(), Vk.dispose(), await new Promise(((kk, ek) => {
            Tk.g.ToBlob(ik.canvas, (Ck => {
              Ck ? kk(Ck) : ek(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), Xk, wk)
          }))
        }
      }, (() => {
        const Sk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ek = [Yk.d], (0, Xk.h)(kk, null, ek, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: kk => "EncodeImageAsync" in kk,
            get: kk => kk.EncodeImageAsync
          },
          metadata: Sk
        }, null, Ck), Sk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Sk
        }), (0, Xk.l)(kk, Ck)
      })(), kk
    })();
    const Qk = Kk.EncodeImageAsync;
    async function Jk(kk, ek, Ck, Xk) {
      let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Tk = arguments.length > 5 ? arguments[5] : void 0,
        wk = arguments.length > 6 ? arguments[6] : void 0;
      const ik = await Ck.readPixels(0, 0, kk, ek);
      xk(kk, ek, new Uint8Array(ik.buffer), Xk, Sk, Tk, !0, void 0, wk)
    }
    async function Pk(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Sk = arguments.length > 4 ? arguments[4] : void 0,
        ik = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Yk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        dk = arguments.length > 7 ? arguments[7] : void 0;
      if (Ck instanceof Float32Array) {
        const kk = new Uint8Array(Ck.length);
        let ek = Ck.length;
        for (; ek--;) {
          const Xk = Ck[ek];
          kk[ek] = Math.round(255 * (0, wk.b)(Xk))
        }
        Ck = kk
      }
      const uk = await Kk.EncodeImageAsync(Ck, kk, ek, Xk, ik, dk);
      void 0 !== Sk && Tk.g.DownloadBlob(uk, Sk), uk.type !== Xk && Gk.c.Warn(`DumpData: The requested mimeType '${Xk}' is not supported. The result has mimeType '${uk.type}' instead.`);
      const Qk = await uk.arrayBuffer();
      return Yk ? Qk : `data:${Xk};base64,${(0,Vk.h)(Qk)}`
    }

    function xk(kk, ek, Ck, Xk) {
      let Sk = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Sk || Xk || (Sk = ""), Pk(kk, ek, Ck, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Sk, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((kk => {
        Xk && Xk(kk)
      }))
    }

    function ck() {
      dk && (dk?.then((kk => {
        kk.canvas instanceof HTMLCanvasElement && kk.canvas.remove(), kk.dumpEngine && (kk.dumpEngine.engine.dispose(), kk.dumpEngine.renderer.dispose(), kk.dumpEngine.wrapper.dispose())
      })), dk = null)
    }
    const Ak = {
      DumpData: xk,
      DumpDataAsync: Pk,
      DumpFramebuffer: Jk,
      Dispose: ck
    };
    let yk = !1;

    function Uk() {
      if (yk) return;
      yk = !0;
      Tk.g.DumpData = xk, Tk.g.DumpDataAsync = Pk, Tk.g.DumpFramebuffer = Jk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);