export const id = 334;
export const ids = [334];
export const modules = {
  53800: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      _ENVTextureLoader: () => tt
    });
    var bf = If(41290),
      ef = If(41332),
      Lf = If(41350),
      nf = If(41327),
      Ef = If(41162),
      af = If(41360),
      df = (If(41434), If(41363)),
      sf = If(41452),
      Df = If(41167),
      zf = If(41188),
      uf = If(41365),
      Xf = If(41379),
      of = If(41357),
      Cf = If(41242),
      wf = If(53809);
    let Uf = (() => {
        var ff;
        let tf, Lf, nf, Ef, af, zf, Cf, Uf, Jf, Tf, Of, kf, Kf, lf, Bf, Qf, Yf = [],
          Af = [],
          Sf = [],
          Vf = [],
          jf = [],
          Rf = [],
          Pf = [],
          yf = [],
          mf = [],
          hf = [],
          vf = [],
          Nf = [],
          Gf = [],
          Zf = [],
          xf = [],
          Mf = [],
          Wf = [],
          qf = [],
          gf = [],
          pf = [],
          Ff = [],
          Hf = [],
          ft = [],
          tt = [],
          It = [],
          bt = [],
          et = [],
          Lt = [],
          nt = [];
        return ff = class {
          static get ForceGLSL() {
            return wf.e.ForceGLSL
          }
          static set ForceGLSL(ff) {
            wf.e.ForceGLSL = ff
          }
          static RegisterShaderCodeProcessing(ff, tf) {
            wf.e.RegisterShaderCodeProcessing(ff, tf)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(ff) {
            this._effectWrapper.name = ff
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(ff) {
            this._effectWrapper.alphaMode = ff
          }
          get samples() {
            return this._samples
          }
          set samples(ff) {
            this._samples = Math.min(ff, this._engine.getCaps().maxMSAASamples), this._textures.forEach((ff => {
              ff.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(ff) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), ff && (this._onActivateObserver = this.onActivateObservable.add(ff))
          }
          set onSizeChanged(ff) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(ff)
          }
          set onApply(ff) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(ff)
          }
          set onBeforeRender(ff) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ff)
          }
          set onAfterRender(ff) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ff)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(ff) {
            this._forcedOutputTexture = ff
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.Rtf
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.Ptf(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(tf, If, bf, Lf, nf, Ef) {
            let af = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              zf = arguments.length > 7 ? arguments[7] : void 0,
              uf = arguments.length > 8 ? arguments[8] : void 0,
              Xf = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              of = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              Cf = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Uf = arguments.length > 12 ? arguments[12] : void 0,
              Jf = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Tf = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Of = arguments.length > 15 ? arguments[15] : void 0,
              kf = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, df.l)(this, Yf), null), this.uniqueId = (0, df.l)(this, Af, void 0), this.width = ((0, df.l)(this, Sf), (0, df.l)(this, Vf, -1)), this.height = ((0, df.l)(this, jf), (0, df.l)(this, Rf, -1)), this.nodeMaterialSource = ((0, df.l)(this, Pf), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, df.l)(this, yf, void 0), this.clearColor = ((0, df.l)(this, mf), (0, df.l)(this, hf, void 0)), this.autoClear = ((0, df.l)(this, vf), (0, df.l)(this, Nf, !0)), this.forceAutoClearInAlphaMode = ((0, df.l)(this, Gf), (0, df.l)(this, Zf, !1)), this.alphaConstants = ((0, df.l)(this, xf), (0, df.l)(this, Mf, void 0)), this.animations = ((0, df.l)(this, Wf), []), this.enablePixelPerfectMode = (0, df.l)(this, qf, !1), this.forceFullscreenViewport = ((0, df.l)(this, gf), (0, df.l)(this, pf, !0)), this.inspectableCustomProperties = (0, df.l)(this, Ff), this.scaleMode = (0, df.l)(this, Hf, 1), this.alwaysForcePOT = ((0, df.l)(this, ft), (0, df.l)(this, tt, !1)), this._samples = ((0, df.l)(this, It), (0, df.l)(this, bt, 1)), this.adaptScaleToCurrentViewport = ((0, df.l)(this, et), (0, df.l)(this, Lt, !1)), this.doNotSerialize = ((0, df.l)(this, nt), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new sf.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new ef.m(1, 1), this._texelSize = ef.m.Zero(), this.onActivateObservable = new Df.e, this.onSizeChangedObservable = new Df.e, this.onApplyObservable = new Df.e, this.onBeforeRenderObservable = new Df.e, this.onAfterRenderObservable = new Df.e, this.mq = new Df.e, rf();
            let Kf, lf = 1,
              Bf = null;
            if (bf && !Array.isArray(bf)) {
              const ff = bf;
              bf = ff.uniforms ?? null, Lf = ff.samplers ?? null, lf = ff.size ?? 1, Ef = ff.camera ?? null, af = ff.samplingMode ?? 1, zf = ff.engine, uf = ff.reusable, Xf = Array.isArray(ff.defines) ? ff.defines.join("\n") : ff.defines ?? null, of = ff.textureType ?? 0, Cf = ff.vertexUrl ?? "postprocess", Uf = ff.indexParameters, Jf = ff.blockCompilation ?? !1, Tf = ff.textureFormat ?? 5, Of = ff.shaderLanguage ?? 0, Bf = ff.uniformBuffers ?? null, kf = ff.extraInitializations, Kf = ff.effectWrapper
            } else nf && (lf = "number" === typeof nf ? nf : {
              width: nf.width,
              height: nf.height
            });
            if (this._useExistingThinPostProcess = !!Kf, this._effectWrapper = Kf ?? new wf.e({
                name: tf,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: If,
                engine: zf || Ef?.pW().mC(),
                uniforms: bf,
                samplers: Lf,
                uniformBuffers: Bf,
                defines: Xf,
                vertexUrl: Cf,
                indexParameters: Uf,
                blockCompilation: !0,
                shaderLanguage: Of,
                extraInitializations: void 0
              }), this.name = tf, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Ef ? (this.Rtf = Ef, this._scene = Ef.pW(), Ef.attachPostProcess(this), this._engine = this._scene.mC(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : zf && (this._engine = zf, this._engine.postProcesses.push(this)), this._options = lf, this.renderTargetSamplingMode = af || 1, this._reusable = uf || !1, this._textureType = of, this._textureFormat = Tf, this._shaderLanguage = Of || 0, this._samplers = Lf || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = If, this._vertexUrl = Cf, this._parameters = bf || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Bf || [], this._indexParameters = Uf, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const tf = [];
              this._gatherImports(this._engine.isWebGPU && !ff.ForceGLSL, tf), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(Jf, Xf, kf, tf)
            }
          }
          _gatherImports() {
            let ff = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ff.push(Promise.all([If.e(366).then((() => If(64884)))])) : ff.push(Promise.all([If.e(367).then((() => If(64893)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          mC() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(ff) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ff, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new sf.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              bf = arguments.length > 3 ? arguments[3] : void 0,
              ef = arguments.length > 4 ? arguments[4] : void 0,
              Lf = arguments.length > 5 ? arguments[5] : void 0,
              nf = arguments.length > 6 ? arguments[6] : void 0,
              Ef = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ff, tf, If, bf, ef, Lf, nf, Ef), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ff, tf) {
            let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let ef = 0; ef < this._textureCache.length; ef++)
              if (this._textureCache[ef].texture.width === ff.width && this._textureCache[ef].texture.height === ff.height && this._textureCache[ef].postProcessChannel === If && this._textureCache[ef].texture._generateDepthBuffer === tf.generateDepthBuffer && this._textureCache[ef].texture.samples === tf.samples) return this._textureCache[ef].texture;
            const bf = this._engine.createRenderTargetTexture(ff, tf);
            return this._textureCache.push({
              texture: bf,
              postProcessChannel: If,
              lastUsedRenderId: -1
            }), bf
          }
          _flushTextureCache() {
            const ff = this._renderId;
            for (let tf = this._textureCache.length - 1; tf >= 0; tf--)
              if (ff - this._textureCache[tf].lastUsedRenderId > 100) {
                let ff = !1;
                for (let If = 0; If < this._textures.length; If++)
                  if (this._textures.data[If] === this._textureCache[tf].texture) {
                    ff = !0;
                    break
                  } ff || (this._textureCache[tf].texture.dispose(), this._textureCache.splice(tf, 1))
              }
          }
          resize(ff, tf) {
            let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ef = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ff, this.height = tf;
            let Lf = null;
            if (If)
              for (let af = 0; af < If._postProcesses.length; af++)
                if (null !== If._postProcesses[af]) {
                  Lf = If._postProcesses[af];
                  break
                } const nf = {
                width: this.width,
                height: this.height
              },
              Ef = {
                generateMipMaps: bf,
                generateDepthBuffer: ef || Lf === this,
                generateStencilBuffer: (ef || Lf === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(nf, Ef, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(nf, Ef, 1)), this._texelSize.Ptf(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ff;
            if (this._shareOutputWithPostProcess) ff = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ff = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let tf;
              ff = this.inputTexture;
              for (let If = 0; If < this._textureCache.length; If++)
                if (this._textureCache[If].texture === ff) {
                  tf = this._textureCache[If];
                  break
                } tf && (tf.lastUsedRenderId = this._renderId)
            }
            return ff
          }
          activate(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              If = arguments.length > 2 ? arguments[2] : void 0;
            const ef = null === ff || void 0 !== ff.cameraRigMode ? ff || this.Rtf : null,
              Lf = ef?.pW() ?? ff,
              nf = Lf.mC(),
              Ef = nf.getCaps().maxTextureSize,
              af = (tf ? tf.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              df = (tf ? tf.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let sf = this._options.width || af,
              Df = this._options.height || df;
            const zf = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let uf = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ff = nf.currentViewport;
                ff && (sf *= ff.width, Df *= ff.height)
              }(zf || this.alwaysForcePOT) && (this._options.width || (sf = nf.needPOTTextures ? (0, bf.d)(sf, Ef, this.scaleMode) : sf), this._options.height || (Df = nf.needPOTTextures ? (0, bf.d)(Df, Ef, this.scaleMode) : Df)), this.width === sf && this.height === Df && (uf = this._getTarget()) || this.resize(sf, Df, ef, zf, If), this._textures.forEach((ff => {
                ff.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ff, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return uf || (uf = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.Ptf(af / sf, df / Df), this._engine.bindFramebuffer(uf, 0, af, df, this.forceFullscreenViewport)) : (this._scaleRatio.Ptf(1, 1), this._engine.bindFramebuffer(uf, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(ef), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Lf.clearColor, Lf._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), uf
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
            let ff;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.mC().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ff = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ff?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let ff = this._textureCache.length - 1; ff >= 0; ff--) this._textureCache[ff].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(ff) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = ff.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(ff) {
            let tf;
            if (ff = ff || this.Rtf, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (tf = this._parentContainer.postProcesses.indexOf(this), tf > -1 && this._parentContainer.postProcesses.splice(tf, 1), this._parentContainer = null), tf = this._engine.postProcesses.indexOf(this), -1 !== tf && this._engine.postProcesses.splice(tf, 1), this.mq.notifyObservers(), ff) {
              if (ff.detachPostProcess(this), tf = ff._postProcesses.indexOf(this), 0 === tf && ff._postProcesses.length > 0) {
                const ff = this.Rtf._getFirstPostProcess();
                ff && ff.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ff = Xf.e.Serialize(this),
              tf = this.getCamera() || this._scene && this._scene.activeCamera;
            return ff.customType = "BABYLON." + this.getClassName(), ff.cameraId = tf ? tf.id : null, ff.reusable = this._reusable, ff.textureType = this._textureType, ff.fragmentUrl = this._fragmentUrl, ff.parameters = this._parameters, ff.samplers = this._samplers, ff.uniformBuffers = this._uniformBuffers, ff.options = this._options, ff.defines = this._postProcessDefines, ff.textureFormat = this._textureFormat, ff.vertexUrl = this._vertexUrl, ff.indexParameters = this._indexParameters, ff
          }
          clone() {
            const tf = this.serialize();
            tf._engine = this._engine, tf.cameraId = null;
            const If = ff.Parse(tf, this._scene, "");
            return If ? (If.onActivateObservable = this.onActivateObservable.clone(), If.onSizeChangedObservable = this.onSizeChangedObservable.clone(), If.onApplyObservable = this.onApplyObservable.clone(), If.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), If.onAfterRenderObservable = this.onAfterRenderObservable.clone(), If._prePassEffectConfiguration = this._prePassEffectConfiguration, If) : null
          }
          static Parse(ff, tf, If) {
            const bf = (0, of.b)(ff.customType);
            if (!bf || !bf._Parse) return null;
            const ef = tf ? tf.getCameraById(ff.cameraId) : null;
            return bf._Parse(ff, ef, tf, If)
          }
          static _Parse(tf, If, bf, ef) {
            return Xf.e.Parse((() => new ff(tf.name, tf.fragmentUrl, tf.parameters, tf.samplers, tf.options, If, tf.renderTargetSamplingMode, tf._engine, tf.reusable, tf.defines, tf.textureType, tf.vertexUrl, tf.indexParameters, !1, tf.textureFormat)), tf, bf, ef)
          }
        }, (() => {
          const If = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tf = [(0, uf.J)()], Lf = [(0, uf.J)()], nf = [(0, uf.J)()], Ef = [(0, uf.J)()], af = [(0, uf.J)()], zf = [(0, uf.n)()], Cf = [(0, uf.J)()], Uf = [(0, uf.J)()], Jf = [(0, uf.J)()], Tf = [(0, uf.J)()], Of = [(0, uf.J)()], kf = [(0, uf.J)()], Kf = [(0, uf.J)()], lf = [(0, uf.J)()], Bf = [(0, uf.J)("samples")], Qf = [(0, uf.J)()], (0, df.j)(ff, null, Lf, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ff => "name" in ff,
              get: ff => ff.name
            },
            metadata: If
          }, null, Yf), (0, df.j)(ff, null, Jf, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ff => "alphaMode" in ff,
              get: ff => ff.alphaMode
            },
            metadata: If
          }, null, Yf), (0, df.j)(null, null, tf, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ff => "uniqueId" in ff,
              get: ff => ff.uniqueId,
              set: (ff, tf) => {
                ff.uniqueId = tf
              }
            },
            metadata: If
          }, Af, Sf), (0, df.j)(null, null, nf, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ff => "width" in ff,
              get: ff => ff.width,
              set: (ff, tf) => {
                ff.width = tf
              }
            },
            metadata: If
          }, Vf, jf), (0, df.j)(null, null, Ef, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ff => "height" in ff,
              get: ff => ff.height,
              set: (ff, tf) => {
                ff.height = tf
              }
            },
            metadata: If
          }, Rf, Pf), (0, df.j)(null, null, af, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ff => "renderTargetSamplingMode" in ff,
              get: ff => ff.renderTargetSamplingMode,
              set: (ff, tf) => {
                ff.renderTargetSamplingMode = tf
              }
            },
            metadata: If
          }, yf, mf), (0, df.j)(null, null, zf, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ff => "clearColor" in ff,
              get: ff => ff.clearColor,
              set: (ff, tf) => {
                ff.clearColor = tf
              }
            },
            metadata: If
          }, hf, vf), (0, df.j)(null, null, Cf, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ff => "autoClear" in ff,
              get: ff => ff.autoClear,
              set: (ff, tf) => {
                ff.autoClear = tf
              }
            },
            metadata: If
          }, Nf, Gf), (0, df.j)(null, null, Uf, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ff => "forceAutoClearInAlphaMode" in ff,
              get: ff => ff.forceAutoClearInAlphaMode,
              set: (ff, tf) => {
                ff.forceAutoClearInAlphaMode = tf
              }
            },
            metadata: If
          }, Zf, xf), (0, df.j)(null, null, Tf, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ff => "alphaConstants" in ff,
              get: ff => ff.alphaConstants,
              set: (ff, tf) => {
                ff.alphaConstants = tf
              }
            },
            metadata: If
          }, Mf, Wf), (0, df.j)(null, null, Of, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ff => "enablePixelPerfectMode" in ff,
              get: ff => ff.enablePixelPerfectMode,
              set: (ff, tf) => {
                ff.enablePixelPerfectMode = tf
              }
            },
            metadata: If
          }, qf, gf), (0, df.j)(null, null, kf, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ff => "forceFullscreenViewport" in ff,
              get: ff => ff.forceFullscreenViewport,
              set: (ff, tf) => {
                ff.forceFullscreenViewport = tf
              }
            },
            metadata: If
          }, pf, Ff), (0, df.j)(null, null, Kf, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ff => "scaleMode" in ff,
              get: ff => ff.scaleMode,
              set: (ff, tf) => {
                ff.scaleMode = tf
              }
            },
            metadata: If
          }, Hf, ft), (0, df.j)(null, null, lf, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ff => "alwaysForcePOT" in ff,
              get: ff => ff.alwaysForcePOT,
              set: (ff, tf) => {
                ff.alwaysForcePOT = tf
              }
            },
            metadata: If
          }, tt, It), (0, df.j)(null, null, Bf, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ff => "_samples" in ff,
              get: ff => ff._samples,
              set: (ff, tf) => {
                ff._samples = tf
              }
            },
            metadata: If
          }, bt, et), (0, df.j)(null, null, Qf, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ff => "adaptScaleToCurrentViewport" in ff,
              get: ff => ff.adaptScaleToCurrentViewport,
              set: (ff, tf) => {
                ff.adaptScaleToCurrentViewport = tf
              }
            },
            metadata: If
          }, Lt, nt), If && Object.defineProperty(ff, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: If
          })
        })(), ff
      })(),
      Jf = !1;

    function rf() {
      Jf || (Jf = !0, Cf.e.prototype.setTextureFromPostProcess = function(ff, tf, If) {
        let bf = null;
        tf && (tf._forcedOutputTexture ? bf = tf._forcedOutputTexture : tf._textures.data[tf._currentRenderTextureInd] && (bf = tf._textures.data[tf._currentRenderTextureInd])), this._bindTexture(ff, bf?.texture ?? null, If)
      }, Cf.e.prototype.setTextureFromPostProcessOutput = function(ff, tf, If) {
        this._bindTexture(ff, tf?._outputTexture?.texture ?? null, If)
      }, zf.d.prototype.setTextureFromPostProcess = function(ff, tf) {
        this._engine.setTextureFromPostProcess(this._samplers[ff], tf, ff)
      }, zf.d.prototype.setTextureFromPostProcessOutput = function(ff, tf) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ff], tf, ff)
      }, (0, of.d)("BABYLON.PostProcess", Uf))
    }
    var Tf = If(41192),
      Of = If(43400),
      kf = If(41487),
      Kf = If(41467),
      lf = If(41500),
      Bf = If(41342),
      Qf = If(41233),
      Yf = If(41549);
    class Af {
      get renderList() {
        return this._renderList
      }
      set renderList(ff) {
        this._renderList !== ff && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ff && (this._unObserveRenderList = (0, Bf.h)(ff, this._renderListHasChanged)), this._renderList = ff)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(ff) {
        ff !== this._disableImageProcessing && (this._disableImageProcessing = ff, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ff) {
        this._disableDepthPrePass = ff, this._renderingManager.disableDepthPrePass = ff
      }
      get name() {
        return this._name
      }
      set name(ff) {
        if (this._name !== ff) {
          if (this._name = ff, this._sceneUBOs)
            for (let ff = 0; ff < this._sceneUBOs.length; ++ff) this._sceneUBOs[ff].name = `Scene ubo #${ff} for ${this.name}`;
          if (this._scene)
            for (let ff = 0; ff < this._renderPassIds.length; ++ff) {
              const tf = this._renderPassIds[ff];
              this._engine._renderPassNames[tf] = `${this._name}#${ff}`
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
      setMaterialForRendering(ff, tf) {
        let If;
        If = Array.isArray(ff) ? ff : [ff];
        for (let bf = 0; bf < If.length; ++bf)
          for (let ff = 0; ff < this.options.numPasses; ++ff) {
            let ef = If[bf];
            If[bf].htf && (ef = If[bf].vtf), ef.setMaterialForRenderPass(this._renderPassIds[ff], void 0 !== tf ? Array.isArray(tf) ? tf[ff] : tf : void 0)
          }
      }
      _freezeActiveMeshes(ff) {
        this._freezeActiveMeshesCancel = (0, Qf.i)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ff)
            for (let ff = 0; ff < this._activeMeshes.length; ff++) this._activeMeshes.data[ff]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ff, tf) => {
          this._freezeActiveMeshesCancel = null, tf ? (Tf.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ff && Tf.c.Error(ff)) : (Tf.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ff && (Tf.c.Error(ff), ff.stack && Tf.c.Error(ff.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ff = 0; ff < this._activeMeshes.length; ff++) this._activeMeshes.data[ff]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ff, tf, If) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ff, tf) => {
          const If = this._renderList ? this._renderList.length : 0;
          if (0 === tf && If > 0 || 0 === If)
            for (const bf of this._scene.meshes) bf._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new Df.e, this.onAfterRenderObservable = new Df.e, this.onBeforeRenderingManagerRenderObservable = new Df.e, this.onAfterRenderingManagerRenderObservable = new Df.e, this.onInitRenderingObservable = new Df.e, this.onFinishRenderingObservable = new Df.e, this.onFastPathRenderObservable = new Df.e, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new sf.e(256), this._activeBoundingBoxes = new sf.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ff, this._scene = tf, this._engine = this._scene.mC(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...If
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new lf.b(tf), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ff of this._scene.lights) ff.getTypeID() === Yf.c.LIGHTTYPEID_CLUSTERED_CONTAINER && ff.isSupported && ff._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let ff = 0; ff < this.options.numPasses; ++ff) this._engine.releaseRenderPassId(this._renderPassIds[ff]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let ff = 0; ff < this.options.numPasses; ++ff) this._renderPassIds[ff] = this._engine.createRenderPassId(`${this.name}#${ff}`)
      }
      _createSceneUBO(ff, tf) {
        const If = this._scene.mC(),
          bf = new Kf.d(If, void 0, tf, ff, void 0, !1);
        return bf.addUniform("viewProjection", 16), tf && bf.addUniform("viewProjectionR", 16), bf.addUniform("view", 16), bf.addUniform("projection", 16), bf.addUniform("vEyePosition", 4), bf.addUniform("inverseProjection", 16), bf
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ff = this._engine._currentRenderTarget,
          tf = !(!ff || !ff.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ff = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ff} for ${this.name}`, tf)), this._sceneUBOIsMultiview.push(tf)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== tf && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, tf), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = tf);
        const If = this._sceneUBOs[this._currentSceneUBOIndex++];
        return If.unbindEffect(), If
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(ff) {
        this._refreshRate = ff, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(ff, tf) {
        this.prepareRenderList(), this.initRender(ff, tf);
        const If = this._checkReadiness();
        return this.finishRender(), If
      }
      prepareRenderList() {
        const ff = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let tf = 0; tf < this._waitingRenderList.length; tf++) {
              const If = this._waitingRenderList[tf],
                bf = ff.getMeshById(If);
              bf && this.renderList.push(bf)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ff = this._scene.meshes;
          for (let tf = 0; tf < ff.length; tf++) {
            const If = ff[tf];
            this.renderListPredicate(If) && this.renderList.push(If)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ff, tf) {
        const If = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), If && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(If.getViewMatrix(), If.getProjectionMatrix(!0)), this._scene._activeCamera = If, this._engine.setViewport(If.rigParent ? If.rigParent.viewport : If.viewport, ff, tf)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ff = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ff.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ff._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ff.activeCamera && ff.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ff.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const If = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ff], this.onBeforeRenderObservable.notifyObservers(ff);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ff);
        else {
          const tf = this._prepareRenderingManager(ff),
            If = this._scene.getOutlineRenderer?.(),
            bf = If?.enabled;
          If && (If.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ff), this._renderingManager.render(this.customRenderFunction, tf, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ff), If && (If.enabled = bf)
        }
        tf || this.onAfterRenderObservable.notifyObservers(ff), this._engine.currentRenderPassId = If
      }
      _checkReadiness() {
        const ff = this._scene,
          tf = this._engine.currentRenderPassId;
        let If = !0;
        ff.getViewMatrix() || ff.updateTransformMatrix();
        const bf = this.options.numPasses;
        for (let ef = 0; ef < bf && If; ef++) {
          const tf = this.renderList ? this.renderList : ff.frameGraph ? ff.meshes : ff.getActiveMeshes().data,
            Lf = this.renderList || ff.frameGraph ? tf.length : ff.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[ef], this.onBeforeRenderObservable.notifyObservers(ef);
          let nf = null,
            Ef = Lf;
          this.getCustomRenderList && (nf = this.getCustomRenderList(ef, tf, Lf), nf && (Ef = nf.length)), nf || (nf = tf), this.options.doNotChangeAspectRatio || ff.updateTransformMatrix(!0);
          for (let ff = 0; ff < Ef && If; ++ff) {
            const tf = nf[ff];
            if (!tf.isEnabled() || tf.isBlocked || !tf.isVisible || !tf.sK) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(tf, this.refreshRate, !0)) {
                If = !1;
                continue
              }
            } else if (!tf.isReady(!0)) {
              If = !1;
              continue
            }
            let bf = tf._edgesRenderer,
              ef = tf.hasThinInstances;
            if (tf.htf) {
              const ff = tf.vtf;
              ff.edgesShareWithInstances && ff._edgesRenderer?.isEnabled && (bf = ff._edgesRenderer, ef = !0)
            } else tf.Ntf && tf.edgesShareWithInstances && (ef = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && bf?.isEnabled && (bf.isReady(ef) || (If = !1))
          }
          if (this.renderParticles && ff.particlesEnabled) {
            const tf = this.particleSystemList || ff.zK;
            for (const ff of tf) ff.isReady() || (If = !1)
          }
          if (this.renderSprites && ff.spritesEnabled) {
            const tf = this.spriteManagerList || ff.spriteManagers;
            if (tf)
              for (const bf of tf) ff.activeCamera && 0 === (bf.layerMask & ff.activeCamera.layerMask) || bf.isReady && !bf.isReady() && (If = !1)
          }
          this.onAfterRenderObservable.notifyObservers(ef), bf > 1 && (ff.incrementRenderId(), ff.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = tf, If
      }
      _prepareRenderingManager() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const If = this._scene;
        let bf, ef, Lf = null;
        const nf = this.renderList ? this.renderList : If.frameGraph ? If.meshes : If.getActiveMeshes().data,
          Ef = this.renderList || If.frameGraph ? nf.length : If.getActiveMeshes().length;
        if (this.getCustomRenderList && (Lf = this.getCustomRenderList(ff, nf, Ef)), Lf) bf = Lf.length, ef = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !tf && !this._engine.isWebGPU) return nf;
          this._defaultRenderListPrepared = !0, Lf = nf, bf = Ef, ef = !this.renderList || this.forceLayerMaskCheck
        }
        const af = If.activeCamera,
          df = this.cameraForLOD ?? af,
          sf = If.getBoundingBoxRenderer?.();
        if (If._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && sf) {
            sf.reset();
            for (let ff = 0; ff < this._activeBoundingBoxes.length; ff++) {
              const tf = this._activeBoundingBoxes.data[ff];
              sf.renderList.push(tf)
            }
          }
          return Lf
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), sf && sf.reset(), this.renderMeshes) {
          const ff = If.getRenderId(),
            tf = If.getFrameId();
          for (let nf = 0; nf < bf; nf++) {
            const bf = Lf[nf];
            if (bf && !bf.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(bf, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!bf.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Lf, nf;
              if (df) {
                const ff = bf._internalAbstractMeshDataInfo._currentLOD.get(df);
                ff && ff[1] === tf ? Lf = ff[0] : (Lf = If.customLODSelector ? If.customLODSelector(bf, df) : bf.getLOD(df), ff ? (ff[0] = Lf, ff[1] = tf) : bf._internalAbstractMeshDataInfo._currentLOD.set(df, [Lf, tf]))
              } else Lf = bf;
              if (!Lf) continue;
              if (Lf !== bf && 0 !== Lf.billboardMode && Lf.computeWorldMatrix(), Lf._preActivateForIntermediateRendering(ff), nf = !(!ef || !af) && 0 === (bf.layerMask & af.layerMask), bf.isEnabled() && bf.isVisible && bf.sK && !nf) {
                if (this._activeMeshes.push(bf), Lf._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Lf !== bf && Lf._activate(ff, !0), this.enableBoundingBoxRendering && sf && sf._preActiveMesh(bf), bf._activate(ff, !0) && bf.sK.length) {
                  bf.htf ? bf._internalAbstractMeshDataInfo._actAsRegularMesh && (Lf = bf) : Lf._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Lf._internalAbstractMeshDataInfo._isActiveIntermediate = !0, If._prepareSkeleton(Lf);
                  for (let ff = 0; ff < Lf.sK.length; ff++) {
                    const tf = Lf.sK[ff];
                    this.enableBoundingBoxRendering && sf && sf._evaluateSubMesh(bf, tf), this._renderingManager.dispatch(tf, Lf)
                  }
                }
                bf._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && sf && tf)
          for (let Df = 0; Df < sf.renderList.length; Df++) {
            const ff = sf.renderList.data[Df];
            this._activeBoundingBoxes.push(ff)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ff = this.particleSystemList || If.zK;
          for (let tf = 0; tf < ff.length; tf++) {
            const If = ff[tf],
              bf = If.emitter;
            If.isStarted() && bf && (!bf.position || bf.isEnabled()) && this._renderingManager.dispatchParticles(If)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Lf
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ff, tf, If, bf)
      }
      setRenderingAutoClearDepthStencil(ff, tf) {
        let If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          bf = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ff, tf, If, bf), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ff = new Af(this.name, this._scene, this.options);
        return this.renderList && (ff.renderList = this.renderList.slice(0)), ff
      }
      dispose() {
        const ff = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          tf = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let If = 0; If < tf; If++) {
          const tf = ff[If];
          tf && void 0 !== tf.getMaterialForRenderPass(this.renderPassId) && tf.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const If of this._sceneUBOs) If.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === Af.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Af.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    Af.REFRESHRATE_RENDER_ONCE = 0, Af.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Af.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Sf = If(41225);
    class Vf extends Of.d {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(ff) {
        this._objectRenderer.renderListPredicate = ff
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(ff) {
        this._objectRenderer.renderList = ff
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(ff) {
        this._objectRenderer.particleSystemList = ff
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(ff) {
        this._objectRenderer.getCustomRenderList = ff
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(ff) {
        this._objectRenderer.renderParticles = ff
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(ff) {
        this._objectRenderer.renderSprites = ff
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(ff) {
        this._objectRenderer.enableBoundingBoxRendering = ff
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(ff) {
        this._objectRenderer.enableOutlineRendering = ff
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(ff) {
        this._objectRenderer.forceLayerMaskCheck = ff
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(ff) {
        this._objectRenderer.activeCamera = ff
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(ff) {
        this._objectRenderer.cameraForLOD = ff
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(ff) {
        this._objectRenderer.disableImageProcessing = ff
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(ff) {
        this._objectRenderer.customIsReadyFunction = ff
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(ff) {
        this._objectRenderer.customRenderFunction = ff
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(ff) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(ff)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(ff) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ff)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(ff) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ff)
      }
      set onClear(ff) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(ff)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(ff) {
        this._objectRenderer._waitingRenderList = ff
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
      setMaterialForRendering(ff, tf) {
        this._objectRenderer.setMaterialForRendering(ff, tf)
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
      set boundingBoxSize(ff) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(ff)) return;
        this._boundingBoxSize = ff;
        const tf = this.pW();
        tf && tf.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ff, tf, If) {
        let bf, Lf, nf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ef = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          af = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          df = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          sf = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Of.d.TRILINEAR_SAMPLINGMODE,
          zf = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          uf = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Xf = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          of = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Cf = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          wf = arguments.length > 13 ? arguments[13] : void 0,
          Uf = arguments.length > 14 ? arguments[14] : void 0,
          Jf = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          rf = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          kf = !0,
          Kf = !1;
        if ("object" === typeof nf) {
          const ff = nf;
          nf = !!ff.generateMipMaps, Ef = ff.doNotChangeAspectRatio ?? !0, af = ff.type ?? 0, df = !!ff.isCube, sf = ff.samplingMode ?? Of.d.TRILINEAR_SAMPLINGMODE, zf = ff.generateDepthBuffer ?? !0, uf = !!ff.generateStencilBuffer, Xf = !!ff.isMulti, of = ff.format ?? 5, Cf = !!ff.delayAllocation, wf = ff.samples, Uf = ff.creationFlags, Jf = !!ff.noColorAttachment, rf = !!ff.useSRGBBuffer, bf = ff.colorAttachment, kf = ff.gammaSpace ?? kf, Lf = ff.existingObjectRenderer, Kf = !!ff.enableClusteredLights
        }
        if (super(null, If, !nf, void 0, sf, void 0, void 0, void 0, void 0, of), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new Df.e, this.onAfterUnbindObservable = new Df.e, this.onClearObservable = new Df.e, this.onResizeObservable = new Df.e, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = ef.o.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(If = this.pW())) return;
        const lf = this.pW().mC();
        this._gammaSpace = kf, this._coordinatesMode = Of.d.PROJECTION_MODE, this.name = ff, this.isRenderTarget = !0, this._initialSizeParameter = tf, this._dontDisposeObjectRenderer = !!Lf, this._processSizeParameter(tf), this._objectRenderer = Lf ?? new Af(ff, If, {
          numPasses: df ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Ef,
          enableClusteredLights: Kf
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ff = this._scene;
          if (!this._disableEngineStages)
            for (const tf of ff._beforeRenderTargetClearStage) tf.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(lf) : this.skipInitialClear || lf.clear(this.clearColor ?? ff.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ff.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const tf of ff._beforeRenderTargetDrawStage) tf.action(this, this._currentFaceIndex, this._currentLayer);
          lf._debugPushGroup && lf._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (lf._debugPopGroup && lf._debugPopGroup(), !this._disableEngineStages)
            for (const tf of this._scene._afterRenderTargetDrawStage) tf.action(this, this._currentFaceIndex, this._currentLayer);
          const ff = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const tf of this._scene._afterRenderTargetPostProcessStage) tf.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ff), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), lf) : Tf.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(lf) : this.skipInitialClear || lf.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = lf.onResizeObservable.add((() => {})), this._generateMipMaps = !!nf, this._doNotChangeAspectRatio = Ef, Xf || (this._renderTargetOptions = {
          generateMipMaps: nf,
          type: af,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: zf,
          generateStencilBuffer: uf,
          samples: wf,
          creationFlags: Uf,
          noColorAttachment: Jf,
          useSRGBBuffer: rf,
          colorAttachment: bf,
          label: this.name
        }, this.samplingMode === Of.d.NEAREST_SAMPLINGMODE && (this.wrapU = Of.d.CLAMP_ADDRESSMODE, this.wrapV = Of.d.CLAMP_ADDRESSMODE), Cf || (df ? (this._renderTarget = If.mC().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Of.d.INVCUBIC_MODE, this._textureMatrix = ef.e.Identity()) : this._renderTarget = If.mC().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== wf && (this.samples = wf)))
      }
      createDepthStencilTexture() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Lf = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ff, tf, If, bf, ef, Lf)
      }
      _processSizeParameter(ff) {
        if (ff.ratio) {
          this._sizeRatio = ff.ratio;
          const tf = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(tf.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(tf.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = ff
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(ff) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(ff))
      }
      addPostProcess(ff) {
        if (!this._postProcessManager) {
          const ff = this.pW();
          if (!ff) return;
          this._postProcessManager = new kf.b(ff), this._postProcesses = new Array
        }
        this._postProcesses.push(ff), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (ff)
            for (const ff of this._postProcesses) ff.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(ff) {
        if (!this._postProcesses) return;
        const tf = this._postProcesses.indexOf(ff); - 1 !== tf && (this._postProcesses.splice(tf, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(ff) {
        this._objectRenderer.refreshRate = ff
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
        const ff = this._size.layers;
        if (ff) return ff;
        const tf = this._size.depth;
        return tf || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ff) {
        const tf = Math.max(1, this.getRenderSize() * ff);
        this.resize(tf)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ff) {
        const tf = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const If = this.pW();
        If && (this._processSizeParameter(ff), this._renderTarget = tf ? If.mC().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : If.mC().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ff, tf)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => If(53816))).then((ff => this._dumpTools = ff))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ff = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ff
      }
      _render() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const If = this.pW();
        if (!If) return;
        void 0 !== this.useCameraPostProcesses && (ff = this.useCameraPostProcesses);
        const bf = If.mC();
        if (bf._debugPushGroup && bf._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let ef = 0; ef < 6; ef++) this._renderToTarget(ef, ff, tf), If.incrementRenderId(), If.resetCachedMaterial();
          else this._renderToTarget(0, ff, tf);
        else
          for (let ef = 0; ef < this.getRenderLayers(); ef++) this._renderToTarget(0, ff, tf, ef), If.incrementRenderId(), If.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), bf._debugPopGroup && bf._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ff, tf) {
        const If = ff * tf,
          ef = (0, bf.n)(If + 16384 / (128 + If));
        return Math.min((0, bf.b)(ff), ef)
      }
      _bindFrameBuffer() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const If = this.pW();
        if (!If) return;
        const bf = If.mC();
        this._renderTarget && bf.bindFramebuffer(this._renderTarget, this.isCube ? ff : void 0, void 0, void 0, this.ignoreCameraViewport, 0, tf)
      }
      _unbindFrameBuffer(ff, tf) {
        this._renderTarget && ff.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(tf)
        }))
      }
      _prepareFrame(ff, tf, If, bf) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(tf, If) : bf && ff.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(tf, If)
      }
      _renderToTarget(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ef = this.pW();
        if (!ef) return;
        const Lf = ef.mC();
        this._currentFaceIndex = ff, this._currentLayer = bf, this._currentUseCameraPostProcess = tf, this._currentDumpForDebug = If, this._prepareFrame(ef, ff, bf, tf), this._objectRenderer.render(ff + bf, !0), this._unbindFrameBuffer(Lf, ff), this._texture && this.isCube && 5 === ff && Lf.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ff, tf, If, bf)
      }
      setRenderingAutoClearDepthStencil(ff, tf) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ff, tf)
      }
      clone() {
        const ff = this.getSize(),
          tf = new Vf(this.name, ff, this.pW(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return tf.hasAlpha = this.hasAlpha, tf.level = this.level, tf.coordinatesMode = this.coordinatesMode, this.renderList && (tf.renderList = this.renderList.slice(0)), tf
      }
      serialize() {
        if (!this.name) return null;
        const ff = super.serialize();
        if (ff.renderTargetSize = this.getRenderSize(), ff.renderList = [], this.renderList)
          for (let tf = 0; tf < this.renderList.length; tf++) ff.renderList.push(this.renderList[tf].id);
        return ff
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.pW().mC().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ff = this.pW();
        if (!ff) return;
        let tf = ff.customRenderTargets.indexOf(this);
        tf >= 0 && ff.customRenderTargets.splice(tf, 1);
        for (const If of ff.cameras) tf = If.customRenderTargets.indexOf(this), tf >= 0 && If.customRenderTargets.splice(tf, 1);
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
    Vf.REFRESHRATE_RENDER_ONCE = Af.REFRESHRATE_RENDER_ONCE, Vf.REFRESHRATE_RENDER_ONEVERYFRAME = Af.REFRESHRATE_RENDER_ONEVERYFRAME, Vf.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Af.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Vf.prototype, "noPrePassRenderer") || Object.defineProperty(Vf.prototype, "noPrePassRenderer", (0, Sf.c)("RenderTargetTexture", "noPrePassRenderer"));
    var jf = If(41175);
    class Rf extends wf.e {
      _gatherImports(ff, tf) {
        ff ? (this._webGPUReady = !0, tf.push(Promise.all([If.e(374).then((() => If(64936)))]))) : tf.push(Promise.all([If.e(375).then((() => If(64941)))])), super._gatherImports(ff, tf)
      }
      constructor(ff) {
        let tf = arguments.length > 2 ? arguments[2] : void 0;
        const If = {
          name: ff,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || jf.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Rf.FragmentUrl,
          ...tf
        };
        If.engine || (If.engine = jf.c.LastCreatedEngine), super(If)
      }
    }
    Rf.FragmentUrl = "pass";
    class Pf extends wf.e {
      _gatherImports(ff, tf) {
        ff ? (this._webGPUReady = !0, tf.push(Promise.all([If.e(376).then((() => If(64949)))]))) : tf.push(Promise.all([If.e(377).then((() => If(64957)))])), super._gatherImports(ff, tf)
      }
      constructor(ff) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ff,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || jf.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Pf.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(ff) {
        if (!(ff < 0 || ff > 5)) switch (this._face = ff, this._face) {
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
    Pf.FragmentUrl = "passCube";
    (() => {
      var ff;
      let tf, If = Uf,
        bf = [];
      ff = class extends If {
        get face() {
          return this._effectWrapper.face
        }
        set face(ff) {
          this._effectWrapper.face = ff
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ff, tf) {
          let If = arguments.length > 4 ? arguments[4] : void 0;
          const ef = {
            size: "number" === typeof tf ? tf : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: If,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...tf
          };
          super(ff, Rf.FragmentUrl, {
            effectWrapper: "number" !== typeof tf && tf.effectWrapper ? void 0 : new Pf(ff, If, ef),
            ...ef
          }), (0, df.l)(this, bf)
        }
        static _Parse(tf, If, bf, ef) {
          return Xf.e.Parse((() => new ff(tf.name, tf.options, If, tf.renderTargetSamplingMode, tf._engine, tf.reusable)), tf, bf, ef)
        }
      }, (() => {
        const ef = "function" === typeof Symbol && Symbol.metadata ? Object.create(If[Symbol.metadata] ?? null) : void 0;
        tf = [(0, uf.J)()], (0, df.j)(ff, null, tf, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ff => "face" in ff,
            get: ff => ff.face
          },
          metadata: ef
        }, null, bf), ef && Object.defineProperty(ff, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ef
        })
      })()
    })();
    var yf = If(41423);
    yf.h, yf.d;
    If(53816);
    var mf = If(41417);
    const hf = "image/png",
      vf = [134, 22, 135, 150, 246, 214, 150, 54];

    function Nf(ff) {
      const tf = new DataView(ff.buffer, ff.byteOffset, ff.byteLength);
      let If = 0;
      for (let nf = 0; nf < vf.length; nf++)
        if (tf.getUint8(If++) !== vf[nf]) return Tf.c.Error("Not a babylon environment map"), null;
      let bf, ef = "";
      for (; bf = tf.getUint8(If++);) ef += String.fromCharCode(bf);
      let Lf = JSON.parse(ef);
      return Lf = Gf(Lf), Lf.binaryDataPosition = If, Lf.specular && (Lf.specular.lodGenerationScale = Lf.specular.lodGenerationScale || .8), Lf
    }

    function Gf(ff) {
      if (ff.version > 2) throw new Error(`Unsupported babylon environment map version "${ff.version}". Latest supported version is "2".`);
      return 2 === ff.version ? ff : ff = {
        ...ff,
        version: 2,
        imageType: hf
      }
    }

    function Zf(ff, tf) {
      const If = (tf = Gf(tf)).specular;
      let bf = Math.log2(tf.width);
      if (bf = Math.round(bf) + 1, If.mipmaps.length !== 6 * bf) throw new Error(`Unsupported specular mipmaps number "${If.mipmaps.length}"`);
      const ef = new Array(bf);
      for (let Lf = 0; Lf < bf; Lf++) {
        ef[Lf] = new Array(6);
        for (let bf = 0; bf < 6; bf++) {
          const nf = If.mipmaps[6 * Lf + bf];
          ef[Lf][bf] = new Uint8Array(ff.buffer, ff.byteOffset + tf.binaryDataPosition + nf.position, nf.length)
        }
      }
      return ef
    }

    function xf(ff, tf) {
      tf = Gf(tf);
      const If = new Array(6),
        bf = tf.irradiance?.irradianceTexture;
      if (bf) {
        if (6 !== bf.faces.length) throw new Error(`Incorrect irradiance texture faces number "${bf.faces.length}"`);
        for (let ef = 0; ef < 6; ef++) {
          const Lf = bf.faces[ef];
          If[ef] = new Uint8Array(ff.buffer, ff.byteOffset + tf.binaryDataPosition + Lf.position, Lf.length)
        }
      }
      return If
    }

    function Mf(ff, tf, If) {
      const bf = (If = Gf(If)).specular;
      if (!bf) return Promise.resolve([]);
      ff._lodGenerationScale = bf.lodGenerationScale;
      const Lf = [],
        nf = Zf(tf, If);
      Lf.push(qf(ff, nf, If.imageType));
      const Ef = If.irradiance?.irradianceTexture;
      if (Ef) {
        const bf = xf(tf, If);
        let nf = null;
        If.irradiance?.irradianceTexture?.dominantDirection && (nf = ef.o.FromArray(If.irradiance.irradianceTexture.dominantDirection)), Lf.push(gf(ff, bf, Ef.size, If.imageType, nf))
      }
      return Promise.all(Lf)
    }
    async function Wf(ff, tf, If, bf, ef, Lf, nf, Ef, af, df, sf) {
      return await new Promise(((Df, zf) => {
        if (If) {
          const If = tf.createTexture(null, !0, !0, null, 1, null, (ff => {
            zf(ff)
          }), ff);
          bf?.onEffectCreatedObservable.addOnce((Ef => {
            Ef.executeWhenCompiled((() => {
              bf.externalTextureSamplerBinding = !0, bf.onApply = bf => {
                bf._bindTexture("textureSampler", If), bf.setFloat2("scale", 1, tf._features.needsInvertingBitmap && ff instanceof ImageBitmap ? -1 : 1)
              }, tf.scenes.length && (tf.scenes[0].postProcessManager.directRender([bf], df, !0, Lf, nf), tf.restoreDefaultFramebuffer(), If.dispose(), URL.revokeObjectURL(ef), Df())
            }))
          }))
        } else {
          if (tf._uploadImageToTexture(sf, ff, Lf, nf), Ef) {
            const If = af[nf];
            If && tf._uploadImageToTexture(If._texture, ff, Lf, 0)
          }
          Df()
        }
      }))
    }
    async function qf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hf;
      const bf = ff.mC();
      ff.format = 5, ff.type = 0, ff.generateMipMaps = !0, ff._cachedAnisotropicFilteringLevel = null, bf.updateTextureSamplingMode(3, ff), await pf(ff, tf, !0, If), ff.isReady = !0
    }
    async function gf(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hf,
        ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Lf = ff.mC(),
        nf = new Ef.e(Lf, 5),
        df = new af.d(Lf, nf);
      ff._irradianceTexture = df, df._dominantDirection = ef, nf.isCube = !0, nf.format = 5, nf.type = 0, nf.generateMipMaps = !0, nf._cachedAnisotropicFilteringLevel = null, nf.generateMipMaps = !0, nf.width = If, nf.height = If, Lf.updateTextureSamplingMode(3, nf), await pf(nf, [tf], !1, bf), Lf.generateMipMapsForCubemap(nf), nf.isReady = !0
    }
    async function pf(ff, tf, ef) {
      let nf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hf;
      if (!(0, bf.g)(ff.width)) throw new Error("Texture size must be a power of two");
      const df = (0, Lf.h)(ff.width) + 1,
        sf = ff.mC();
      let Df = !1,
        zf = !1,
        uf = null,
        Xf = null,
        of = null;
      const Cf = sf.getCaps();
      Cf.textureLOD ? sf._features.supportRenderAndCopyToLodForFloatTextures ? Cf.textureHalfFloatRender && Cf.textureHalfFloatLinearFiltering ? (Df = !0, ff.type = 2) : Cf.textureFloatRender && Cf.textureFloatLinearFiltering && (Df = !0, ff.type = 1) : Df = !1 : (Df = !1, zf = ef);
      let wf = 0;
      if (Df) sf.isWebGPU ? (wf = 1, await If.e(355).then((() => If(64869)))) : await If.e(345).then((() => If(64876))), uf = new Uf("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, sf, !1, void 0, ff.type, void 0, null, !1, void 0, wf), ff._isRGBD = !1, ff.invertY = !1, Xf = sf.createRenderTargetCubeTexture(ff.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ff.type,
        format: 5
      });
      else if (ff._isRGBD = !0, ff.invertY = !0, zf) {
        const tf = 3;
        of = {};
        const If = ff._lodGenerationScale,
          bf = ff._lodGenerationOffset;
        for (let ef = 0; ef < tf; ef++) {
          const Lf = (df - 1) * If + bf,
            nf = bf + (Lf - bf) * (1 - ef / (tf - 1)),
            Df = Math.round(Math.min(Math.max(nf, 0), Lf)),
            zf = new Ef.e(sf, 2);
          zf.isCube = !0, zf.invertY = !0, zf.generateMipMaps = !1, sf.updateTextureSamplingMode(2, zf);
          const uf = new af.d(null);
          switch (uf._isCube = !0, uf._texture = zf, of [Df] = uf, ef) {
            case 0:
              ff._lodTextureLow = uf;
              break;
            case 1:
              ff._lodTextureMid = uf;
              break;
            case 2:
              ff._lodTextureHigh = uf
          }
        }
      }
      const Jf = [];
      for (let If = 0; If < tf.length; If++)
        for (let bf = 0; bf < 6; bf++) {
          const ef = tf[If][bf],
            Lf = (0, mf.h)(ef),
            Ef = new Blob([Lf], {
              type: nf
            }),
            af = URL.createObjectURL(Ef);
          let df;
          if (sf._features.forceBitmapOverHTMLImageElement) df = sf.createImageBitmap(Ef, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async tf => await Wf(tf, sf, Df, uf, af, bf, If, zf, of, Xf, ff)));
          else {
            const tf = new Image;
            tf.src = af, df = new Promise(((ef, Lf) => {
              tf.onload = () => {
                Wf(tf, sf, Df, uf, af, bf, If, zf, of, Xf, ff).then((() => ef())).catch((ff => {
                  Lf(ff)
                }))
              }, tf.onerror = ff => {
                Lf(ff)
              }
            }))
          }
          Jf.push(df)
        }
      if (await Promise.all(Jf), tf.length < df) {
        let If;
        const bf = Math.pow(2, df - 1 - tf.length),
          ef = bf * bf * 4;
        switch (ff.type) {
          case 0:
            If = new Uint8Array(ef);
            break;
          case 2:
            If = new Uint16Array(ef);
            break;
          case 1:
            If = new Float32Array(ef)
        }
        for (let Lf = tf.length; Lf < df; Lf++)
          for (let tf = 0; tf < 6; tf++) sf._uploadArrayBufferViewToTexture(Xf?.texture || ff, If, tf, Lf)
      }
      if (Xf) {
        const tf = ff._irradianceTexture;
        ff._irradianceTexture = null, sf._releaseTexture(ff), Xf._swapAndDie(ff), ff._irradianceTexture = tf
      }
      uf && uf.dispose(), zf && (ff._lodTextureHigh && ff._lodTextureHigh._texture && (ff._lodTextureHigh._texture.isReady = !0), ff._lodTextureMid && ff._lodTextureMid._texture && (ff._lodTextureMid._texture.isReady = !0), ff._lodTextureLow && ff._lodTextureLow._texture && (ff._lodTextureLow._texture.isReady = !0))
    }

    function Ff(ff, tf) {
      const If = (tf = Gf(tf)).irradiance;
      if (!If) return;
      const bf = new nf.e;
      ef.o.FromArrayToRef(If.x, 0, bf.x), ef.o.FromArrayToRef(If.y, 0, bf.y), ef.o.FromArrayToRef(If.z, 0, bf.z), ef.o.FromArrayToRef(If.xx, 0, bf.xx), ef.o.FromArrayToRef(If.yy, 0, bf.yy), ef.o.FromArrayToRef(If.zz, 0, bf.zz), ef.o.FromArrayToRef(If.yz, 0, bf.yz), ef.o.FromArrayToRef(If.zx, 0, bf.zx), ef.o.FromArrayToRef(If.xy, 0, bf.xy), ff._sphericalPolynomial = bf
    }
    var Hf = If(53772);
    let ft = !1;
    class tt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ff, tf, If, bf, ef) {
        if (Array.isArray(ff)) return;
        const Lf = Nf(ff);
        if (Lf) {
          tf.width = Lf.width, tf.height = Lf.width;
          try {
            ft || (ft = !0, af.d.prototype._sphericalPolynomialTargetSize = 0, af.d.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(af.d.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Hf.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ff => {
                    this._texture._sphericalPolynomial = ff, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(ff) {
                this._texture && (this._texture._sphericalPolynomial = ff)
              },
              enumerable: !0,
              configurable: !0
            })), Ff(tf, Lf), Mf(tf, ff, Lf).then((() => {
              tf.isReady = !0, tf.onLoadedObservable.notifyObservers(tf), tf.onLoadedObservable.clear(), bf && bf()
            }), (ff => {
              ef?.("Can not upload environment levels", ff)
            }))
          } catch (nf) {
            ef?.("Can not upload environment file", nf)
          }
        } else ef && ef("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  53809: (ff, tf, If) => {
    If.d(tf, {
      d: () => df,
      e: () => sf
    });
    var bf = If(41479),
      ef = If(41572),
      Lf = If(41167),
      nf = If(41188),
      Ef = If(41670);
    const af = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class df {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : af;
        this._fullscreenViewport = new ef.d(0, 0, 1, 1);
        const If = tf.positions ?? af.positions,
          Lf = tf.indices ?? af.indices;
        this.engine = ff, this._vertexBuffers = {
          [bf.l.PositionKind]: new bf.l(ff, If, bf.l.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ff.createIndexBuffer(Lf), this._indexBufferLength = Lf.length, this._onContextRestoredObserver = ff.Gtf.add((() => {
          this._indexBuffer = ff.createIndexBuffer(Lf);
          for (const ff in this._vertexBuffers) {
            this._vertexBuffers[ff]._rebuild()
          }
        }))
      }
      setViewport() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(ff)
      }
      bindBuffers(ff) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, ff)
      }
      applyEffectWrapper(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = tf, this.engine.stencilState.stencilTest = If, this.engine.enableEffect(ff.drawWrapper), this.bindBuffers(ff.effect), ff.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(ff) {
        return void 0 !== ff.renderTarget
      }
      render(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ff.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const If = null === tf ? null : this._isRenderTargetTexture(tf) ? tf.renderTarget : tf;
        If && this.engine.bindFramebuffer(If), this.applyEffectWrapper(ff), this.draw(), If && this.engine.unBindFramebuffer(If), this.restoreStates()
      }
      dispose() {
        const ff = this._vertexBuffers[bf.l.PositionKind];
        ff && (ff.dispose(), delete this._vertexBuffers[bf.l.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.Gtf.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class sf {
      static RegisterShaderCodeProcessing(ff, tf) {
        tf ? sf._CustomShaderCodeProcessing[ff ?? ""] = tf : delete sf._CustomShaderCodeProcessing[ff ?? ""]
      }
      static _GetShaderCodeProcessing(ff) {
        return sf._CustomShaderCodeProcessing[ff] ?? sf._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(ff) {
        this.options.name = ff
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
      set effect(ff) {
        this._drawWrapper.effect = ff
      }
      constructor(ff) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new Lf.e(void 0, !0), this.onApplyObservable = new Lf.e, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...ff,
          name: ff.name || "effectWrapper",
          engine: ff.engine,
          uniforms: ff.uniforms || ff.uniformNames || [],
          uniformNames: void 0,
          samplers: ff.samplers || ff.samplerNames || [],
          samplerNames: void 0,
          attributeNames: ff.attributeNames || ["position"],
          uniformBuffers: ff.uniformBuffers || [],
          defines: ff.defines || "",
          useShaderStore: ff.useShaderStore || !1,
          vertexUrl: ff.vertexUrl || ff.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: ff.fragmentShader || "pass",
          indexParameters: ff.indexParameters,
          blockCompilation: ff.blockCompilation || !1,
          shaderLanguage: ff.shaderLanguage || 0,
          onCompiled: ff.onCompiled || void 0,
          extraInitializations: ff.extraInitializations || void 0,
          extraInitializationsAsync: ff.extraInitializationsAsync || void 0,
          useAsPostProcess: ff.useAsPostProcess ?? !1,
          allowEmptySourceTexture: ff.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), ff.vertexUrl || ff.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.Gtf.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Ef.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const tf = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, tf, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bf = arguments.length > 2 ? arguments[2] : void 0,
          ef = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, ef && this._importPromises.push(...ef);
        const Lf = this.options.engine.isWebGPU && !sf.ForceGLSL;
        this._gatherImports(Lf, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Lf && this._webGPUReady ? If.e(366).then((() => If(64884))) : If.e(367).then((() => If(64893)))), void 0 !== bf && bf(Lf, this._importPromises), Lf && this._webGPUReady && (this.options.shaderLanguage = 1), ff || this.updateEffect(tf)
      }
      updateEffect() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          bf = arguments.length > 3 ? arguments[3] : void 0,
          ef = arguments.length > 4 ? arguments[4] : void 0,
          Lf = arguments.length > 5 ? arguments[5] : void 0,
          Ef = arguments.length > 6 ? arguments[6] : void 0,
          af = arguments.length > 7 ? arguments[7] : void 0;
        const df = sf._GetShaderCodeProcessing(this.name);
        if (df?.defineCustomBindings) {
          const bf = tf?.slice() ?? [];
          bf.push(...this.options.uniforms);
          const ef = If?.slice() ?? [];
          ef.push(...this.options.samplers), ff = df.defineCustomBindings(this.name, ff, bf, ef), tf = bf, If = ef
        }
        this.options.defines = ff || "";
        const Df = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let zf;
        zf = this.options.extraInitializationsAsync ? async () => {
          await (Df?.()), await this.options.extraInitializationsAsync()
        }: Df, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Ef ?? this._shaderPath.vertex,
          fragment: af ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: tf || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: If || this.options.samplers,
          defines: null !== ff ? ff : "",
          fallbacks: null,
          onCompiled: ef ?? this.options.onCompiled,
          onError: Lf ?? null,
          indexParameters: bf || this.options.indexParameters,
          processCodeAfterIncludes: df?.processCodeAfterIncludes ? (ff, tf) => df.processCodeAfterIncludes(this.name, ff, tf) : null,
          processFinalCode: df?.processFinalCode ? (ff, tf) => df.processFinalCode(this.name, ff, tf) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: zf
        }, this.options.engine) : this._drawWrapper.effect = new nf.d(this._shaderPath, this.options.attributeNames, tf || this.options.uniforms, If || this.options.samplerNames, this.options.engine, ff, void 0, ef || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, zf), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ff && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), sf._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.mC().Gtf.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    sf.ForceGLSL = !1, sf._CustomShaderCodeProcessing = {}
  },
  53772: (ff, tf, If) => {
    If.d(tf, {
      c: () => df
    });
    var bf = If(41332),
      ef = If(41350),
      Lf = If(41327),
      nf = If(41339),
      Ef = If(41393);
    class af {
      constructor(ff, tf, If, bf) {
        this.name = ff, this.worldAxisForNormal = tf, this.worldAxisForFileX = If, this.worldAxisForFileY = bf
      }
    }
    class df {
      static _NearestPow2Floor(ff) {
        return ff <= 1 ? 1 : 1 << Math.floor(Math.log2(ff))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ff) {
        if (!ff.isCube) return null;
        ff.pW()?.mC().flushFramebuffer();
        const tf = ff.getSize().width,
          If = ff._sphericalPolynomialTargetSize,
          bf = If > 0 ? this._NearestPow2Floor(If) : 0,
          ef = !ff.noMipmap && !0 === ff._texture?.generateMipMaps,
          Lf = bf > 0 && bf < tf && ef,
          nf = Lf ? Math.max(0, Math.round(Math.log2(tf / bf))) : 0,
          Ef = Lf ? Math.max(1, Math.floor(tf / Math.pow(2, nf))) : tf,
          af = ff.readPixels(0, nf, void 0, !1),
          df = ff.readPixels(1, nf, void 0, !1);
        let sf, Df;
        ff.isRenderTarget ? (sf = ff.readPixels(3, nf, void 0, !1), Df = ff.readPixels(2, nf, void 0, !1)) : (sf = ff.readPixels(2, nf, void 0, !1), Df = ff.readPixels(3, nf, void 0, !1));
        const zf = ff.readPixels(4, nf, void 0, !1),
          uf = ff.readPixels(5, nf, void 0, !1),
          Xf = ff.gammaSpace,
          of = bf > 0 && bf < tf && !Lf;
        return new Promise((ff => {
          Promise.all([df, af, sf, Df, zf, uf]).then((If => {
            let [ef, Lf, nf, af, df, sf] = If, Df = Ef;
            if (of) {
              const ff = 4;
              ef = this._DownsampleFace(ef, tf, bf, ff), Lf = this._DownsampleFace(Lf, tf, bf, ff), nf = this._DownsampleFace(nf, tf, bf, ff), af = this._DownsampleFace(af, tf, bf, ff), df = this._DownsampleFace(df, tf, bf, ff), sf = this._DownsampleFace(sf, tf, bf, ff), Df = bf
            }
            const zf = {
              size: Df,
              right: Lf,
              left: ef,
              up: nf,
              down: af,
              front: df,
              back: sf,
              format: 5,
              type: ef instanceof Float32Array ? 1 : 0,
              gammaSpace: Xf
            };
            ff(this.ConvertCubeMapToSphericalPolynomial(zf))
          }))
        }))
      }
      static _AreaElement(ff, tf) {
        return Math.atan2(ff * tf, Math.sqrt(ff * ff + tf * tf + 1))
      }
      static _DownsampleFace(ff, tf, If, bf) {
        const ef = ff instanceof Float32Array ? ff : Float32Array.from(ff),
          Lf = If * If * bf,
          nf = new Float32Array(Lf),
          Ef = tf / If,
          af = 1 / (Ef * Ef);
        for (let sf = 0; sf < If; sf++) {
          const ff = Math.floor(sf * Ef),
            Lf = Math.floor((sf + 1) * Ef);
          for (let df = 0; df < If; df++) {
            const Df = Math.floor(df * Ef),
              zf = Math.floor((df + 1) * Ef),
              uf = (sf * If + df) * bf;
            for (let If = 0; If < bf; If++) {
              let Ef = 0;
              for (let nf = ff; nf < Lf; nf++)
                for (let ff = Df; ff < zf; ff++) Ef += ef[(nf * tf + ff) * bf + If];
              nf[uf + If] = Ef * af
            }
          }
        }
        if (ff instanceof Float32Array) return nf;
        const df = new(0, ff.constructor)(Lf);
        for (let sf = 0; sf < Lf; sf++) df[sf] = nf[sf] + .5 | 0;
        return df
      }
      static ConvertCubeMapToSphericalPolynomial(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const If = tf > 0 ? this._NearestPow2Floor(tf) : 0;
        if (If > 0 && ff.size > If) {
          const tf = 5 === ff.format ? 4 : 3,
            bf = ["right", "left", "up", "down", "front", "back"],
            ef = {};
          for (const Lf of bf) ef[Lf] = this._DownsampleFace(ff[Lf], ff.size, If, tf);
          ff = {
            ...ff,
            ...ef,
            size: If
          }
        }
        const bf = new Lf.c;
        let af = 0;
        const df = 2 / ff.size,
          sf = df,
          Df = .5 * df,
          zf = Df - 1;
        for (let Lf = 0; Lf < 6; Lf++) {
          const tf = this._FileFaces[Lf],
            If = ff[tf.name];
          let uf = zf;
          const Xf = 5 === ff.format ? 4 : 3;
          for (let Lf = 0; Lf < ff.size; Lf++) {
            let of = zf;
            for (let sf = 0; sf < ff.size; sf++) {
              const zf = tf.worldAxisForFileX.scale(of).add(tf.worldAxisForFileY.scale(uf)).add(tf.worldAxisForNormal);
              zf.normalize();
              const Cf = this._AreaElement(of - Df, uf - Df) - this._AreaElement(of - Df, uf + Df) - this._AreaElement(of + Df, uf - Df) + this._AreaElement(of + Df, uf + Df);
              let wf = If[Lf * ff.size * Xf + sf * Xf + 0],
                Uf = If[Lf * ff.size * Xf + sf * Xf + 1],
                Jf = If[Lf * ff.size * Xf + sf * Xf + 2];
              isNaN(wf) && (wf = 0), isNaN(Uf) && (Uf = 0), isNaN(Jf) && (Jf = 0), 0 === ff.type && (wf /= 255, Uf /= 255, Jf /= 255), ff.gammaSpace && (wf = Math.pow((0, ef.b)(wf), nf.j), Uf = Math.pow((0, ef.b)(Uf), nf.j), Jf = Math.pow((0, ef.b)(Jf), nf.j));
              const rf = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ff = Math.max(wf, Uf, Jf);
                if (ff > rf) {
                  const tf = rf / ff;
                  wf *= tf, Uf *= tf, Jf *= tf
                }
              } else wf = (0, ef.b)(wf, 0, rf), Uf = (0, ef.b)(Uf, 0, rf), Jf = (0, ef.b)(Jf, 0, rf);
              const Tf = new Ef.e(wf, Uf, Jf);
              bf.addLight(zf, Tf, Cf), af += Cf, of += df
            }
            uf += sf
          }
        }
        const uf = 6 * (4 * Math.PI) / 6 / af;
        return bf.scaleInPlace(uf), bf.convertIncidentRadianceToIrradiance(), bf.convertIrradianceToLambertianRadiance(), Lf.e.FromHarmonics(bf)
      }
    }
    df._FileFaces = [new af("right", new bf.o(1, 0, 0), new bf.o(0, 0, -1), new bf.o(0, -1, 0)), new af("left", new bf.o(-1, 0, 0), new bf.o(0, 0, 1), new bf.o(0, -1, 0)), new af("up", new bf.o(0, 1, 0), new bf.o(1, 0, 0), new bf.o(0, 0, 1)), new af("down", new bf.o(0, -1, 0), new bf.o(1, 0, 0), new bf.o(0, 0, -1)), new af("front", new bf.o(0, 0, 1), new bf.o(1, 0, 0), new bf.o(0, -1, 0)), new af("back", new bf.o(0, 0, -1), new bf.o(-1, 0, 0), new bf.o(0, -1, 0))], df.MAX_HDRI_VALUE = 4096, df.PRESERVE_CLAMPED_COLORS = !1
  },
  53816: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      Dispose: () => Uf,
      DumpData: () => wf,
      DumpDataAsync: () => Cf,
      DumpFramebuffer: () => of,
      DumpTools: () => Jf,
      EncodeImageAsync: () => Xf,
      RegisterDumpTools: () => Tf
    });
    var bf = If(41363),
      ef = If(53809),
      Lf = If(41438),
      nf = If(41350),
      Ef = If(41175),
      af = If(41192),
      df = If(41414),
      sf = If(41365);
    let Df = null;
    async function zf() {
      return Df || (Df = async function() {
        const ff = Ef.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ff instanceof OffscreenCanvas && af.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: tf
        } = await Promise.resolve().then((() => If(41184)));
        if (!tf.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const bf = new tf(ff, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Ef.c.Instances.pop(), Ef.c.OnEnginesDisposedObservable.add((ff => {
          bf && ff !== bf && !bf.XM && 0 === Ef.c.Instances.length && Uf()
        })), bf.getCaps().parallelShaderCompile = void 0;
        const Lf = new ef.d(bf),
          {
            passPixelShader: nf
          } = await If.e(375).then((() => If(64941))),
          df = new ef.e({
            engine: bf,
            name: nf.name,
            fragmentShader: nf.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ff,
          dumpEngine: {
            engine: bf,
            renderer: Lf,
            wrapper: df
          }
        }
      }()), await Df
    }
    let uf = (() => {
      var ff;
      let tf, If = [];
      return ff = class {
        static async EncodeImageAsync(ff, tf, If, bf, ef, nf) {
          const Ef = await zf(),
            af = Ef.dumpEngine;
          af.engine.setSize(tf, If, !0);
          const df = af.engine.createRawTexture(ff, tf, If, 5, !1, !ef, 1);
          return af.renderer.setViewport(), af.renderer.applyEffectWrapper(af.wrapper), af.wrapper.effect._bindTexture("textureSampler", df), af.renderer.draw(), df.dispose(), await new Promise(((ff, tf) => {
            Lf.d.ToBlob(Ef.canvas, (If => {
              If ? ff(If) : tf(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), bf, nf)
          }))
        }
      }, (() => {
        const ef = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        tf = [sf.f], (0, bf.j)(ff, null, tf, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ff => "EncodeImageAsync" in ff,
            get: ff => ff.EncodeImageAsync
          },
          metadata: ef
        }, null, If), ef && Object.defineProperty(ff, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ef
        }), (0, bf.l)(ff, If)
      })(), ff
    })();
    const Xf = uf.EncodeImageAsync;
    async function of(ff, tf, If, bf) {
      let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Lf = arguments.length > 5 ? arguments[5] : void 0,
        nf = arguments.length > 6 ? arguments[6] : void 0;
      const Ef = await If.readPixels(0, 0, ff, tf);
      wf(ff, tf, new Uint8Array(Ef.buffer), bf, ef, Lf, !0, void 0, nf)
    }
    async function Cf(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ef = arguments.length > 4 ? arguments[4] : void 0,
        Ef = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        sf = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Df = arguments.length > 7 ? arguments[7] : void 0;
      if (If instanceof Float32Array) {
        const ff = new Uint8Array(If.length);
        let tf = If.length;
        for (; tf--;) {
          const bf = If[tf];
          ff[tf] = Math.round(255 * (0, nf.b)(bf))
        }
        If = ff
      }
      const zf = await uf.EncodeImageAsync(If, ff, tf, bf, Ef, Df);
      void 0 !== ef && Lf.d.DownloadBlob(zf, ef), zf.type !== bf && af.c.Warn(`DumpData: The requested mimeType '${bf}' is not supported. The result has mimeType '${zf.type}' instead.`);
      const Xf = await zf.arrayBuffer();
      return sf ? Xf : `data:${bf};base64,${(0,df.i)(Xf)}`
    }

    function wf(ff, tf, If, bf) {
      let ef = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== ef || bf || (ef = ""), Cf(ff, tf, If, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", ef, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ff => {
        bf && bf(ff)
      }))
    }

    function Uf() {
      Df && (Df?.then((ff => {
        ff.canvas instanceof HTMLCanvasElement && ff.canvas.remove(), ff.dumpEngine && (ff.dumpEngine.engine.dispose(), ff.dumpEngine.renderer.dispose(), ff.dumpEngine.wrapper.dispose())
      })), Df = null)
    }
    const Jf = {
      DumpData: wf,
      DumpDataAsync: Cf,
      DumpFramebuffer: of,
      Dispose: Uf
    };
    let rf = !1;

    function Tf() {
      if (rf) return;
      rf = !0;
      Lf.d.DumpData = wf, Lf.d.DumpDataAsync = Cf, Lf.d.DumpFramebuffer = of
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);