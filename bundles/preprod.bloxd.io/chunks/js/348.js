export const id = 348;
export const ids = [348];
export const modules = {
  53945: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      _ENVTextureLoader: () => HT
    });
    var dT = NT(41232),
      yT = NT(41278),
      rT = NT(41297),
      xT = NT(41272),
      YT = NT(41136),
      GT = NT(41316),
      oT = (NT(41400), NT(41319)),
      VT = NT(41430),
      hT = NT(41143),
      mT = NT(41156),
      WT = NT(41323),
      BT = NT(41341),
      FT = NT(41311),
      RT = NT(41199),
      ST = NT(53948);
    let AT = (() => {
        var TT;
        let wT, rT, xT, YT, GT, mT, RT, AT, DT, uT, fT, kT, XT, UT, lT, bT, gT = [],
          eT = [],
          LT = [],
          ET = [],
          iT = [],
          cT = [],
          KT = [],
          jT = [],
          PT = [],
          qT = [],
          zT = [],
          sT = [],
          aT = [],
          pT = [],
          nT = [],
          vT = [],
          JT = [],
          OT = [],
          CT = [],
          ZT = [],
          IT = [],
          tT = [],
          QT = [],
          HT = [],
          Tw = [],
          ww = [],
          Nw = [],
          dw = [],
          yw = [];
        return TT = class {
          static get ForceGLSL() {
            return ST.i.ForceGLSL
          }
          static set ForceGLSL(TT) {
            ST.i.ForceGLSL = TT
          }
          static RegisterShaderCodeProcessing(TT, wT) {
            ST.i.RegisterShaderCodeProcessing(TT, wT)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(TT) {
            this._effectWrapper.name = TT
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(TT) {
            this._effectWrapper.alphaMode = TT
          }
          get samples() {
            return this._samples
          }
          set samples(TT) {
            this._samples = Math.min(TT, this._engine.getCaps().maxMSAASamples), this._textures.forEach((TT => {
              TT.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(TT) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), TT && (this._onActivateObserver = this.onActivateObservable.add(TT))
          }
          set onSizeChanged(TT) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(TT)
          }
          set onApply(TT) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(TT)
          }
          set onBeforeRender(TT) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(TT)
          }
          set onAfterRender(TT) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(TT)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(TT) {
            this._forcedOutputTexture = TT
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.odT
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.VdT(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(wT, NT, dT, rT, xT, YT) {
            let GT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              mT = arguments.length > 7 ? arguments[7] : void 0,
              WT = arguments.length > 8 ? arguments[8] : void 0,
              BT = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              FT = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              RT = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              AT = arguments.length > 12 ? arguments[12] : void 0,
              DT = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              uT = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              fT = arguments.length > 15 ? arguments[15] : void 0,
              kT = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, oT.k)(this, gT), null), this.uniqueId = (0, oT.k)(this, eT, void 0), this.width = ((0, oT.k)(this, LT), (0, oT.k)(this, ET, -1)), this.height = ((0, oT.k)(this, iT), (0, oT.k)(this, cT, -1)), this.nodeMaterialSource = ((0, oT.k)(this, KT), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, oT.k)(this, jT, void 0), this.clearColor = ((0, oT.k)(this, PT), (0, oT.k)(this, qT, void 0)), this.autoClear = ((0, oT.k)(this, zT), (0, oT.k)(this, sT, !0)), this.forceAutoClearInAlphaMode = ((0, oT.k)(this, aT), (0, oT.k)(this, pT, !1)), this.alphaConstants = ((0, oT.k)(this, nT), (0, oT.k)(this, vT, void 0)), this.animations = ((0, oT.k)(this, JT), []), this.enablePixelPerfectMode = (0, oT.k)(this, OT, !1), this.forceFullscreenViewport = ((0, oT.k)(this, CT), (0, oT.k)(this, ZT, !0)), this.inspectableCustomProperties = (0, oT.k)(this, IT), this.scaleMode = (0, oT.k)(this, tT, 1), this.alwaysForcePOT = ((0, oT.k)(this, QT), (0, oT.k)(this, HT, !1)), this._samples = ((0, oT.k)(this, Tw), (0, oT.k)(this, ww, 1)), this.adaptScaleToCurrentViewport = ((0, oT.k)(this, Nw), (0, oT.k)(this, dw, !1)), this.doNotSerialize = ((0, oT.k)(this, yw), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new VT.f(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new yT.l(1, 1), this._texelSize = yT.l.Zero(), this.onActivateObservable = new hT.e, this.onSizeChangedObservable = new hT.e, this.onApplyObservable = new hT.e, this.onBeforeRenderObservable = new hT.e, this.onAfterRenderObservable = new hT.e, this.hTT = new hT.e, MT();
            let XT, UT = 1,
              lT = null;
            if (dT && !Array.isArray(dT)) {
              const TT = dT;
              dT = TT.uniforms ?? null, rT = TT.samplers ?? null, UT = TT.size ?? 1, YT = TT.camera ?? null, GT = TT.samplingMode ?? 1, mT = TT.engine, WT = TT.reusable, BT = Array.isArray(TT.defines) ? TT.defines.join("\n") : TT.defines ?? null, FT = TT.textureType ?? 0, RT = TT.vertexUrl ?? "postprocess", AT = TT.indexParameters, DT = TT.blockCompilation ?? !1, uT = TT.textureFormat ?? 5, fT = TT.shaderLanguage ?? 0, lT = TT.uniformBuffers ?? null, kT = TT.extraInitializations, XT = TT.effectWrapper
            } else xT && (UT = "number" === typeof xT ? xT : {
              width: xT.width,
              height: xT.height
            });
            if (this._useExistingThinPostProcess = !!XT, this._effectWrapper = XT ?? new ST.i({
                name: wT,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: NT,
                engine: mT || YT?.dTT().bS(),
                uniforms: dT,
                samplers: rT,
                uniformBuffers: lT,
                defines: BT,
                vertexUrl: RT,
                indexParameters: AT,
                blockCompilation: !0,
                shaderLanguage: fT,
                extraInitializations: void 0
              }), this.name = wT, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != YT ? (this.odT = YT, this._scene = YT.dTT(), YT.attachPostProcess(this), this._engine = this._scene.bS(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : mT && (this._engine = mT, this._engine.postProcesses.push(this)), this._options = UT, this.renderTargetSamplingMode = GT || 1, this._reusable = WT || !1, this._textureType = FT, this._textureFormat = uT, this._shaderLanguage = fT || 0, this._samplers = rT || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = NT, this._vertexUrl = RT, this._parameters = dT || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = lT || [], this._indexParameters = AT, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const wT = [];
              this._gatherImports(this._engine.isWebGPU && !TT.ForceGLSL, wT), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(DT, BT, kT, wT)
            }
          }
          _gatherImports() {
            let TT = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? TT.push(Promise.all([NT.e(380).then((() => NT(64894)))])) : TT.push(Promise.all([NT.e(381).then((() => NT(64897)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          bS() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(TT) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = TT, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new VT.f(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              dT = arguments.length > 3 ? arguments[3] : void 0,
              yT = arguments.length > 4 ? arguments[4] : void 0,
              rT = arguments.length > 5 ? arguments[5] : void 0,
              xT = arguments.length > 6 ? arguments[6] : void 0,
              YT = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(TT, wT, NT, dT, yT, rT, xT, YT), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let yT = 0; yT < this._textureCache.length; yT++)
              if (this._textureCache[yT].texture.width === TT.width && this._textureCache[yT].texture.height === TT.height && this._textureCache[yT].postProcessChannel === NT && this._textureCache[yT].texture._generateDepthBuffer === wT.generateDepthBuffer && this._textureCache[yT].texture.samples === wT.samples) return this._textureCache[yT].texture;
            const dT = this._engine.createRenderTargetTexture(TT, wT);
            return this._textureCache.push({
              texture: dT,
              postProcessChannel: NT,
              lastUsedRenderId: -1
            }), dT
          }
          _flushTextureCache() {
            const TT = this._renderId;
            for (let wT = this._textureCache.length - 1; wT >= 0; wT--)
              if (TT - this._textureCache[wT].lastUsedRenderId > 100) {
                let TT = !1;
                for (let NT = 0; NT < this._textures.length; NT++)
                  if (this._textures.data[NT] === this._textureCache[wT].texture) {
                    TT = !0;
                    break
                  } TT || (this._textureCache[wT].texture.dispose(), this._textureCache.splice(wT, 1))
              }
          }
          resize(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              yT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = TT, this.height = wT;
            let rT = null;
            if (NT)
              for (let GT = 0; GT < NT._postProcesses.length; GT++)
                if (null !== NT._postProcesses[GT]) {
                  rT = NT._postProcesses[GT];
                  break
                } const xT = {
                width: this.width,
                height: this.height
              },
              YT = {
                generateMipMaps: dT,
                generateDepthBuffer: yT || rT === this,
                generateStencilBuffer: (yT || rT === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(xT, YT, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(xT, YT, 1)), this._texelSize.VdT(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let TT;
            if (this._shareOutputWithPostProcess) TT = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) TT = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let wT;
              TT = this.inputTexture;
              for (let NT = 0; NT < this._textureCache.length; NT++)
                if (this._textureCache[NT].texture === TT) {
                  wT = this._textureCache[NT];
                  break
                } wT && (wT.lastUsedRenderId = this._renderId)
            }
            return TT
          }
          activate(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              NT = arguments.length > 2 ? arguments[2] : void 0;
            const yT = null === TT || void 0 !== TT.cameraRigMode ? TT || this.odT : null,
              rT = yT?.dTT() ?? TT,
              xT = rT.bS(),
              YT = xT.getCaps().maxTextureSize,
              GT = (wT ? wT.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              oT = (wT ? wT.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let VT = this._options.width || GT,
              hT = this._options.height || oT;
            const mT = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let WT = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const TT = xT.currentViewport;
                TT && (VT *= TT.width, hT *= TT.height)
              }(mT || this.alwaysForcePOT) && (this._options.width || (VT = xT.needPOTTextures ? (0, dT.h)(VT, YT, this.scaleMode) : VT), this._options.height || (hT = xT.needPOTTextures ? (0, dT.h)(hT, YT, this.scaleMode) : hT)), this.width === VT && this.height === hT && (WT = this._getTarget()) || this.resize(VT, hT, yT, mT, NT), this._textures.forEach((TT => {
                TT.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(TT, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return WT || (WT = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.VdT(GT / VT, oT / hT), this._engine.bindFramebuffer(WT, 0, GT, oT, this.forceFullscreenViewport)) : (this._scaleRatio.VdT(1, 1), this._engine.bindFramebuffer(WT, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(yT), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : rT.clearColor, rT._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), WT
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
            let TT;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.bS().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), TT = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", TT?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let TT = this._textureCache.length - 1; TT >= 0; TT--) this._textureCache[TT].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(TT) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = TT.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(TT) {
            let wT;
            if (TT = TT || this.odT, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (wT = this._parentContainer.postProcesses.indexOf(this), wT > -1 && this._parentContainer.postProcesses.splice(wT, 1), this._parentContainer = null), wT = this._engine.postProcesses.indexOf(this), -1 !== wT && this._engine.postProcesses.splice(wT, 1), this.hTT.notifyObservers(), TT) {
              if (TT.detachPostProcess(this), wT = TT._postProcesses.indexOf(this), 0 === wT && TT._postProcesses.length > 0) {
                const TT = this.odT._getFirstPostProcess();
                TT && TT.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const TT = BT.b.Serialize(this),
              wT = this.getCamera() || this._scene && this._scene.activeCamera;
            return TT.customType = "BABYLON." + this.getClassName(), TT.cameraId = wT ? wT.id : null, TT.reusable = this._reusable, TT.textureType = this._textureType, TT.fragmentUrl = this._fragmentUrl, TT.parameters = this._parameters, TT.samplers = this._samplers, TT.uniformBuffers = this._uniformBuffers, TT.options = this._options, TT.defines = this._postProcessDefines, TT.textureFormat = this._textureFormat, TT.vertexUrl = this._vertexUrl, TT.indexParameters = this._indexParameters, TT
          }
          clone() {
            const wT = this.serialize();
            wT._engine = this._engine, wT.cameraId = null;
            const NT = TT.Parse(wT, this._scene, "");
            return NT ? (NT.onActivateObservable = this.onActivateObservable.clone(), NT.onSizeChangedObservable = this.onSizeChangedObservable.clone(), NT.onApplyObservable = this.onApplyObservable.clone(), NT.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), NT.onAfterRenderObservable = this.onAfterRenderObservable.clone(), NT._prePassEffectConfiguration = this._prePassEffectConfiguration, NT) : null
          }
          static Parse(TT, wT, NT) {
            const dT = (0, FT.e)(TT.customType);
            if (!dT || !dT._Parse) return null;
            const yT = wT ? wT.getCameraById(TT.cameraId) : null;
            return dT._Parse(TT, yT, wT, NT)
          }
          static _Parse(wT, NT, dT, yT) {
            return BT.b.Parse((() => new TT(wT.name, wT.fragmentUrl, wT.parameters, wT.samplers, wT.options, NT, wT.renderTargetSamplingMode, wT._engine, wT.reusable, wT.defines, wT.textureType, wT.vertexUrl, wT.indexParameters, !1, wT.textureFormat)), wT, dT, yT)
          }
        }, (() => {
          const NT = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          wT = [(0, WT.J)()], rT = [(0, WT.J)()], xT = [(0, WT.J)()], YT = [(0, WT.J)()], GT = [(0, WT.J)()], mT = [(0, WT.n)()], RT = [(0, WT.J)()], AT = [(0, WT.J)()], DT = [(0, WT.J)()], uT = [(0, WT.J)()], fT = [(0, WT.J)()], kT = [(0, WT.J)()], XT = [(0, WT.J)()], UT = [(0, WT.J)()], lT = [(0, WT.J)("samples")], bT = [(0, WT.J)()], (0, oT.h)(TT, null, rT, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: TT => "name" in TT,
              get: TT => TT.name
            },
            metadata: NT
          }, null, gT), (0, oT.h)(TT, null, DT, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: TT => "alphaMode" in TT,
              get: TT => TT.alphaMode
            },
            metadata: NT
          }, null, gT), (0, oT.h)(null, null, wT, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: TT => "uniqueId" in TT,
              get: TT => TT.uniqueId,
              set: (TT, wT) => {
                TT.uniqueId = wT
              }
            },
            metadata: NT
          }, eT, LT), (0, oT.h)(null, null, xT, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: TT => "width" in TT,
              get: TT => TT.width,
              set: (TT, wT) => {
                TT.width = wT
              }
            },
            metadata: NT
          }, ET, iT), (0, oT.h)(null, null, YT, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: TT => "height" in TT,
              get: TT => TT.height,
              set: (TT, wT) => {
                TT.height = wT
              }
            },
            metadata: NT
          }, cT, KT), (0, oT.h)(null, null, GT, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: TT => "renderTargetSamplingMode" in TT,
              get: TT => TT.renderTargetSamplingMode,
              set: (TT, wT) => {
                TT.renderTargetSamplingMode = wT
              }
            },
            metadata: NT
          }, jT, PT), (0, oT.h)(null, null, mT, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: TT => "clearColor" in TT,
              get: TT => TT.clearColor,
              set: (TT, wT) => {
                TT.clearColor = wT
              }
            },
            metadata: NT
          }, qT, zT), (0, oT.h)(null, null, RT, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: TT => "autoClear" in TT,
              get: TT => TT.autoClear,
              set: (TT, wT) => {
                TT.autoClear = wT
              }
            },
            metadata: NT
          }, sT, aT), (0, oT.h)(null, null, AT, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: TT => "forceAutoClearInAlphaMode" in TT,
              get: TT => TT.forceAutoClearInAlphaMode,
              set: (TT, wT) => {
                TT.forceAutoClearInAlphaMode = wT
              }
            },
            metadata: NT
          }, pT, nT), (0, oT.h)(null, null, uT, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: TT => "alphaConstants" in TT,
              get: TT => TT.alphaConstants,
              set: (TT, wT) => {
                TT.alphaConstants = wT
              }
            },
            metadata: NT
          }, vT, JT), (0, oT.h)(null, null, fT, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: TT => "enablePixelPerfectMode" in TT,
              get: TT => TT.enablePixelPerfectMode,
              set: (TT, wT) => {
                TT.enablePixelPerfectMode = wT
              }
            },
            metadata: NT
          }, OT, CT), (0, oT.h)(null, null, kT, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: TT => "forceFullscreenViewport" in TT,
              get: TT => TT.forceFullscreenViewport,
              set: (TT, wT) => {
                TT.forceFullscreenViewport = wT
              }
            },
            metadata: NT
          }, ZT, IT), (0, oT.h)(null, null, XT, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: TT => "scaleMode" in TT,
              get: TT => TT.scaleMode,
              set: (TT, wT) => {
                TT.scaleMode = wT
              }
            },
            metadata: NT
          }, tT, QT), (0, oT.h)(null, null, UT, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: TT => "alwaysForcePOT" in TT,
              get: TT => TT.alwaysForcePOT,
              set: (TT, wT) => {
                TT.alwaysForcePOT = wT
              }
            },
            metadata: NT
          }, HT, Tw), (0, oT.h)(null, null, lT, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: TT => "_samples" in TT,
              get: TT => TT._samples,
              set: (TT, wT) => {
                TT._samples = wT
              }
            },
            metadata: NT
          }, ww, Nw), (0, oT.h)(null, null, bT, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: TT => "adaptScaleToCurrentViewport" in TT,
              get: TT => TT.adaptScaleToCurrentViewport,
              set: (TT, wT) => {
                TT.adaptScaleToCurrentViewport = wT
              }
            },
            metadata: NT
          }, dw, yw), NT && Object.defineProperty(TT, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: NT
          })
        })(), TT
      })(),
      DT = !1;

    function MT() {
      DT || (DT = !0, RT.c.prototype.setTextureFromPostProcess = function(TT, wT, NT) {
        let dT = null;
        wT && (wT._forcedOutputTexture ? dT = wT._forcedOutputTexture : wT._textures.data[wT._currentRenderTextureInd] && (dT = wT._textures.data[wT._currentRenderTextureInd])), this._bindTexture(TT, dT?.texture ?? null, NT)
      }, RT.c.prototype.setTextureFromPostProcessOutput = function(TT, wT, NT) {
        this._bindTexture(TT, wT?._outputTexture?.texture ?? null, NT)
      }, mT.b.prototype.setTextureFromPostProcess = function(TT, wT) {
        this._engine.setTextureFromPostProcess(this._samplers[TT], wT, TT)
      }, mT.b.prototype.setTextureFromPostProcessOutput = function(TT, wT) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[TT], wT, TT)
      }, (0, FT.g)("BABYLON.PostProcess", AT))
    }
    var uT = NT(41165),
      fT = NT(43285),
      kT = NT(41463),
      XT = NT(41449),
      UT = NT(41479),
      lT = NT(41291),
      bT = NT(41197),
      gT = NT(41525);
    class eT {
      get renderList() {
        return this._renderList
      }
      set renderList(TT) {
        this._renderList !== TT && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), TT && (this._unObserveRenderList = (0, lT.i)(TT, this._renderListHasChanged)), this._renderList = TT)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(TT) {
        TT !== this._disableImageProcessing && (this._disableImageProcessing = TT, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(TT) {
        this._disableDepthPrePass = TT, this._renderingManager.disableDepthPrePass = TT
      }
      get name() {
        return this._name
      }
      set name(TT) {
        if (this._name !== TT) {
          if (this._name = TT, this._sceneUBOs)
            for (let TT = 0; TT < this._sceneUBOs.length; ++TT) this._sceneUBOs[TT].name = `Scene ubo #${TT} for ${this.name}`;
          if (this._scene)
            for (let TT = 0; TT < this._renderPassIds.length; ++TT) {
              const wT = this._renderPassIds[TT];
              this._engine._renderPassNames[wT] = `${this._name}#${TT}`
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
      setMaterialForRendering(TT, wT) {
        let NT;
        NT = Array.isArray(TT) ? TT : [TT];
        for (let dT = 0; dT < NT.length; ++dT)
          for (let TT = 0; TT < this.options.numPasses; ++TT) {
            let yT = NT[dT];
            NT[dT].mdT && (yT = NT[dT].WdT), yT.setMaterialForRenderPass(this._renderPassIds[TT], void 0 !== wT ? Array.isArray(wT) ? wT[TT] : wT : void 0)
          }
      }
      _freezeActiveMeshes(TT) {
        this._freezeActiveMeshesCancel = (0, bT.h)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, TT)
            for (let TT = 0; TT < this._activeMeshes.length; TT++) this._activeMeshes.data[TT]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((TT, wT) => {
          this._freezeActiveMeshesCancel = null, wT ? (uT.b.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), TT && uT.b.Error(TT)) : (uT.b.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), TT && (uT.b.Error(TT), TT.stack && uT.b.Error(TT.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let TT = 0; TT < this._activeMeshes.length; TT++) this._activeMeshes.data[TT]._unFreeze();
        this._isFrozen = !1
      }
      constructor(TT, wT, NT) {
        this._unObserveRenderList = null, this._renderListHasChanged = (TT, wT) => {
          const NT = this._renderList ? this._renderList.length : 0;
          if (0 === wT && NT > 0 || 0 === NT)
            for (const dT of this._scene.meshes) dT._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new hT.e, this.onAfterRenderObservable = new hT.e, this.onBeforeRenderingManagerRenderObservable = new hT.e, this.onAfterRenderingManagerRenderObservable = new hT.e, this.onInitRenderingObservable = new hT.e, this.onFinishRenderingObservable = new hT.e, this.onFastPathRenderObservable = new hT.e, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new VT.f(256), this._activeBoundingBoxes = new VT.f(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = TT, this._scene = wT, this._engine = this._scene.bS(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...NT
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new UT.b(wT), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const TT of this._scene.lights) TT.getTypeID() === gT.b.LIGHTTYPEID_CLUSTERED_CONTAINER && TT.isSupported && TT._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let TT = 0; TT < this.options.numPasses; ++TT) this._engine.releaseRenderPassId(this._renderPassIds[TT]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let TT = 0; TT < this.options.numPasses; ++TT) this._renderPassIds[TT] = this._engine.createRenderPassId(`${this.name}#${TT}`)
      }
      _createSceneUBO(TT, wT) {
        const NT = this._scene.bS(),
          dT = new XT.b(NT, void 0, wT, TT, void 0, !1);
        return dT.addUniform("viewProjection", 16), wT && dT.addUniform("viewProjectionR", 16), dT.addUniform("view", 16), dT.addUniform("projection", 16), dT.addUniform("vEyePosition", 4), dT.addUniform("inverseProjection", 16), dT
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const TT = this._engine._currentRenderTarget,
          wT = !(!TT || !TT.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const TT = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${TT} for ${this.name}`, wT)), this._sceneUBOIsMultiview.push(wT)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== wT && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, wT), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = wT);
        const NT = this._sceneUBOs[this._currentSceneUBOIndex++];
        return NT.unbindEffect(), NT
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(TT) {
        this._refreshRate = TT, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(TT, wT) {
        this.prepareRenderList(), this.initRender(TT, wT);
        const NT = this._checkReadiness();
        return this.finishRender(), NT
      }
      prepareRenderList() {
        const TT = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let wT = 0; wT < this._waitingRenderList.length; wT++) {
              const NT = this._waitingRenderList[wT],
                dT = TT.getMeshById(NT);
              dT && this.renderList.push(dT)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const TT = this._scene.meshes;
          for (let wT = 0; wT < TT.length; wT++) {
            const NT = TT[wT];
            this.renderListPredicate(NT) && this.renderList.push(NT)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(TT, wT) {
        const NT = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), NT && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(NT.getViewMatrix(), NT.getProjectionMatrix(!0)), this._scene._activeCamera = NT, this._engine.setViewport(NT.rigParent ? NT.rigParent.viewport : NT.viewport, TT, wT)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const TT = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (TT.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), TT._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== TT.activeCamera && TT.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), TT.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const NT = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[TT], this.onBeforeRenderObservable.notifyObservers(TT);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(TT);
        else {
          const wT = this._prepareRenderingManager(TT),
            NT = this._scene.getOutlineRenderer?.(),
            dT = NT?.enabled;
          NT && (NT.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(TT), this._renderingManager.render(this.customRenderFunction, wT, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(TT), NT && (NT.enabled = dT)
        }
        wT || this.onAfterRenderObservable.notifyObservers(TT), this._engine.currentRenderPassId = NT
      }
      _checkReadiness() {
        const TT = this._scene,
          wT = this._engine.currentRenderPassId;
        let NT = !0;
        TT.getViewMatrix() || TT.updateTransformMatrix();
        const dT = this.options.numPasses;
        for (let yT = 0; yT < dT && NT; yT++) {
          const wT = this.renderList ? this.renderList : TT.frameGraph ? TT.meshes : TT.getActiveMeshes().data,
            rT = this.renderList || TT.frameGraph ? wT.length : TT.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[yT], this.onBeforeRenderObservable.notifyObservers(yT);
          let xT = null,
            YT = rT;
          this.getCustomRenderList && (xT = this.getCustomRenderList(yT, wT, rT), xT && (YT = xT.length)), xT || (xT = wT), this.options.doNotChangeAspectRatio || TT.updateTransformMatrix(!0);
          for (let TT = 0; TT < YT && NT; ++TT) {
            const wT = xT[TT];
            if (!wT.isEnabled() || wT.isBlocked || !wT.isVisible || !wT.rK) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(wT, this.refreshRate, !0)) {
                NT = !1;
                continue
              }
            } else if (!wT.isReady(!0)) {
              NT = !1;
              continue
            }
            let dT = wT._edgesRenderer,
              yT = wT.hasThinInstances;
            if (wT.mdT) {
              const TT = wT.WdT;
              TT.edgesShareWithInstances && TT._edgesRenderer?.isEnabled && (dT = TT._edgesRenderer, yT = !0)
            } else wT.BdT && wT.edgesShareWithInstances && (yT = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && dT?.isEnabled && (dT.isReady(yT) || (NT = !1))
          }
          if (this.renderParticles && TT.particlesEnabled) {
            const wT = this.particleSystemList || TT.GK;
            for (const TT of wT) TT.isReady() || (NT = !1)
          }
          if (this.renderSprites && TT.spritesEnabled) {
            const wT = this.spriteManagerList || TT.spriteManagers;
            if (wT)
              for (const dT of wT) TT.activeCamera && 0 === (dT.layerMask & TT.activeCamera.layerMask) || dT.isReady && !dT.isReady() && (NT = !1)
          }
          this.onAfterRenderObservable.notifyObservers(yT), dT > 1 && (TT.incrementRenderId(), TT.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = wT, NT
      }
      _prepareRenderingManager() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const NT = this._scene;
        let dT, yT, rT = null;
        const xT = this.renderList ? this.renderList : NT.frameGraph ? NT.meshes : NT.getActiveMeshes().data,
          YT = this.renderList || NT.frameGraph ? xT.length : NT.getActiveMeshes().length;
        if (this.getCustomRenderList && (rT = this.getCustomRenderList(TT, xT, YT)), rT) dT = rT.length, yT = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !wT && !this._engine.isWebGPU) return xT;
          this._defaultRenderListPrepared = !0, rT = xT, dT = YT, yT = !this.renderList || this.forceLayerMaskCheck
        }
        const GT = NT.activeCamera,
          oT = this.cameraForLOD ?? GT,
          VT = NT.getBoundingBoxRenderer?.();
        if (NT._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && VT) {
            VT.reset();
            for (let TT = 0; TT < this._activeBoundingBoxes.length; TT++) {
              const wT = this._activeBoundingBoxes.data[TT];
              VT.renderList.push(wT)
            }
          }
          return rT
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), VT && VT.reset(), this.renderMeshes) {
          const TT = NT.getRenderId(),
            wT = NT.getFrameId();
          for (let xT = 0; xT < dT; xT++) {
            const dT = rT[xT];
            if (dT && !dT.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(dT, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!dT.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let rT, xT;
              if (oT) {
                const TT = dT._internalAbstractMeshDataInfo._currentLOD.get(oT);
                TT && TT[1] === wT ? rT = TT[0] : (rT = NT.customLODSelector ? NT.customLODSelector(dT, oT) : dT.getLOD(oT), TT ? (TT[0] = rT, TT[1] = wT) : dT._internalAbstractMeshDataInfo._currentLOD.set(oT, [rT, wT]))
              } else rT = dT;
              if (!rT) continue;
              if (rT !== dT && 0 !== rT.billboardMode && rT.computeWorldMatrix(), rT._preActivateForIntermediateRendering(TT), xT = !(!yT || !GT) && 0 === (dT.layerMask & GT.layerMask), dT.isEnabled() && dT.isVisible && dT.rK && !xT) {
                if (this._activeMeshes.push(dT), rT._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, rT !== dT && rT._activate(TT, !0), this.enableBoundingBoxRendering && VT && VT._preActiveMesh(dT), dT._activate(TT, !0) && dT.rK.length) {
                  dT.mdT ? dT._internalAbstractMeshDataInfo._actAsRegularMesh && (rT = dT) : rT._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, rT._internalAbstractMeshDataInfo._isActiveIntermediate = !0, NT._prepareSkeleton(rT);
                  for (let TT = 0; TT < rT.rK.length; TT++) {
                    const wT = rT.rK[TT];
                    this.enableBoundingBoxRendering && VT && VT._evaluateSubMesh(dT, wT), this._renderingManager.dispatch(wT, rT)
                  }
                }
                dT._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && VT && wT)
          for (let hT = 0; hT < VT.renderList.length; hT++) {
            const TT = VT.renderList.data[hT];
            this._activeBoundingBoxes.push(TT)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const TT = this.particleSystemList || NT.GK;
          for (let wT = 0; wT < TT.length; wT++) {
            const NT = TT[wT],
              dT = NT.emitter;
            NT.isStarted() && dT && (!dT.position || dT.isEnabled()) && this._renderingManager.dispatchParticles(NT)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return rT
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(TT, wT, NT, dT)
      }
      setRenderingAutoClearDepthStencil(TT, wT) {
        let NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dT = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(TT, wT, NT, dT), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const TT = new eT(this.name, this._scene, this.options);
        return this.renderList && (TT.renderList = this.renderList.slice(0)), TT
      }
      dispose() {
        const TT = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          wT = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let NT = 0; NT < wT; NT++) {
          const wT = TT[NT];
          wT && void 0 !== wT.getMaterialForRenderPass(this.renderPassId) && wT.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const NT of this._sceneUBOs) NT.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === eT.REFRESHRATE_RENDER_ONCE && (this.refreshRate = eT.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    eT.REFRESHRATE_RENDER_ONCE = 0, eT.REFRESHRATE_RENDER_ONEVERYFRAME = 1, eT.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var LT = NT(41188);
    class ET extends fT.f {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(TT) {
        this._objectRenderer.renderListPredicate = TT
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(TT) {
        this._objectRenderer.renderList = TT
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(TT) {
        this._objectRenderer.particleSystemList = TT
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(TT) {
        this._objectRenderer.getCustomRenderList = TT
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(TT) {
        this._objectRenderer.renderParticles = TT
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(TT) {
        this._objectRenderer.renderSprites = TT
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(TT) {
        this._objectRenderer.enableBoundingBoxRendering = TT
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(TT) {
        this._objectRenderer.enableOutlineRendering = TT
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(TT) {
        this._objectRenderer.forceLayerMaskCheck = TT
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(TT) {
        this._objectRenderer.activeCamera = TT
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(TT) {
        this._objectRenderer.cameraForLOD = TT
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(TT) {
        this._objectRenderer.disableImageProcessing = TT
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(TT) {
        this._objectRenderer.customIsReadyFunction = TT
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(TT) {
        this._objectRenderer.customRenderFunction = TT
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(TT) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(TT)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(TT) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(TT)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(TT) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(TT)
      }
      set onClear(TT) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(TT)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(TT) {
        this._objectRenderer._waitingRenderList = TT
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
      setMaterialForRendering(TT, wT) {
        this._objectRenderer.setMaterialForRendering(TT, wT)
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
      set boundingBoxSize(TT) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(TT)) return;
        this._boundingBoxSize = TT;
        const wT = this.dTT();
        wT && wT.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(TT, wT, NT) {
        let dT, rT, xT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          YT = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          GT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          oT = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          VT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : fT.f.TRILINEAR_SAMPLINGMODE,
          mT = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          WT = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          BT = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          FT = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          RT = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          ST = arguments.length > 13 ? arguments[13] : void 0,
          AT = arguments.length > 14 ? arguments[14] : void 0,
          DT = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          MT = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          kT = !0,
          XT = !1;
        if ("object" === typeof xT) {
          const TT = xT;
          xT = !!TT.generateMipMaps, YT = TT.doNotChangeAspectRatio ?? !0, GT = TT.type ?? 0, oT = !!TT.isCube, VT = TT.samplingMode ?? fT.f.TRILINEAR_SAMPLINGMODE, mT = TT.generateDepthBuffer ?? !0, WT = !!TT.generateStencilBuffer, BT = !!TT.isMulti, FT = TT.format ?? 5, RT = !!TT.delayAllocation, ST = TT.samples, AT = TT.creationFlags, DT = !!TT.noColorAttachment, MT = !!TT.useSRGBBuffer, dT = TT.colorAttachment, kT = TT.gammaSpace ?? kT, rT = TT.existingObjectRenderer, XT = !!TT.enableClusteredLights
        }
        if (super(null, NT, !xT, void 0, VT, void 0, void 0, void 0, void 0, FT), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new hT.e, this.onAfterUnbindObservable = new hT.e, this.onClearObservable = new hT.e, this.onResizeObservable = new hT.e, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = yT.p.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(NT = this.dTT())) return;
        const UT = this.dTT().bS();
        this._gammaSpace = kT, this._coordinatesMode = fT.f.PROJECTION_MODE, this.name = TT, this.isRenderTarget = !0, this._initialSizeParameter = wT, this._dontDisposeObjectRenderer = !!rT, this._processSizeParameter(wT), this._objectRenderer = rT ?? new eT(TT, NT, {
          numPasses: oT ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: YT,
          enableClusteredLights: XT
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const TT = this._scene;
          if (!this._disableEngineStages)
            for (const wT of TT._beforeRenderTargetClearStage) wT.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(UT) : this.skipInitialClear || UT.clear(this.clearColor ?? TT.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || TT.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const wT of TT._beforeRenderTargetDrawStage) wT.action(this, this._currentFaceIndex, this._currentLayer);
          UT._debugPushGroup && UT._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (UT._debugPopGroup && UT._debugPopGroup(), !this._disableEngineStages)
            for (const wT of this._scene._afterRenderTargetDrawStage) wT.action(this, this._currentFaceIndex, this._currentLayer);
          const TT = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const wT of this._scene._afterRenderTargetPostProcessStage) wT.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = TT), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), UT) : uT.b.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(UT) : this.skipInitialClear || UT.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = UT.onResizeObservable.add((() => {})), this._generateMipMaps = !!xT, this._doNotChangeAspectRatio = YT, BT || (this._renderTargetOptions = {
          generateMipMaps: xT,
          type: GT,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: mT,
          generateStencilBuffer: WT,
          samples: ST,
          creationFlags: AT,
          noColorAttachment: DT,
          useSRGBBuffer: MT,
          colorAttachment: dT,
          label: this.name
        }, this.samplingMode === fT.f.NEAREST_SAMPLINGMODE && (this.wrapU = fT.f.CLAMP_ADDRESSMODE, this.wrapV = fT.f.CLAMP_ADDRESSMODE), RT || (oT ? (this._renderTarget = NT.bS().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = fT.f.INVCUBIC_MODE, this._textureMatrix = yT.c.Identity()) : this._renderTarget = NT.bS().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== ST && (this.samples = ST)))
      }
      createDepthStencilTexture() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          rT = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(TT, wT, NT, dT, yT, rT)
      }
      _processSizeParameter(TT) {
        if (TT.ratio) {
          this._sizeRatio = TT.ratio;
          const wT = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(wT.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(wT.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = TT
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(TT) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(TT))
      }
      addPostProcess(TT) {
        if (!this._postProcessManager) {
          const TT = this.dTT();
          if (!TT) return;
          this._postProcessManager = new kT.c(TT), this._postProcesses = new Array
        }
        this._postProcesses.push(TT), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (TT)
            for (const TT of this._postProcesses) TT.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(TT) {
        if (!this._postProcesses) return;
        const wT = this._postProcesses.indexOf(TT); - 1 !== wT && (this._postProcesses.splice(wT, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(TT) {
        this._objectRenderer.refreshRate = TT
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
        const TT = this._size.layers;
        if (TT) return TT;
        const wT = this._size.depth;
        return wT || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(TT) {
        const wT = Math.max(1, this.getRenderSize() * TT);
        this.resize(wT)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(TT) {
        const wT = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const NT = this.dTT();
        NT && (this._processSizeParameter(TT), this._renderTarget = wT ? NT.bS().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : NT.bS().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(TT, wT)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => NT(53950))).then((TT => this._dumpTools = TT))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const TT = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), TT
      }
      _render() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const NT = this.dTT();
        if (!NT) return;
        void 0 !== this.useCameraPostProcesses && (TT = this.useCameraPostProcesses);
        const dT = NT.bS();
        if (dT._debugPushGroup && dT._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let yT = 0; yT < 6; yT++) this._renderToTarget(yT, TT, wT), NT.incrementRenderId(), NT.resetCachedMaterial();
          else this._renderToTarget(0, TT, wT);
        else
          for (let yT = 0; yT < this.getRenderLayers(); yT++) this._renderToTarget(0, TT, wT, yT), NT.incrementRenderId(), NT.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), dT._debugPopGroup && dT._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(TT, wT) {
        const NT = TT * wT,
          yT = (0, dT.n)(NT + 16384 / (128 + NT));
        return Math.min((0, dT.d)(TT), yT)
      }
      _bindFrameBuffer() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const NT = this.dTT();
        if (!NT) return;
        const dT = NT.bS();
        this._renderTarget && dT.bindFramebuffer(this._renderTarget, this.isCube ? TT : void 0, void 0, void 0, this.ignoreCameraViewport, 0, wT)
      }
      _unbindFrameBuffer(TT, wT) {
        this._renderTarget && TT.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(wT)
        }))
      }
      _prepareFrame(TT, wT, NT, dT) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(wT, NT) : dT && TT.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(wT, NT)
      }
      _renderToTarget(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const yT = this.dTT();
        if (!yT) return;
        const rT = yT.bS();
        this._currentFaceIndex = TT, this._currentLayer = dT, this._currentUseCameraPostProcess = wT, this._currentDumpForDebug = NT, this._prepareFrame(yT, TT, dT, wT), this._objectRenderer.render(TT + dT, !0), this._unbindFrameBuffer(rT, TT), this._texture && this.isCube && 5 === TT && rT.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(TT, wT, NT, dT)
      }
      setRenderingAutoClearDepthStencil(TT, wT) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(TT, wT)
      }
      clone() {
        const TT = this.getSize(),
          wT = new ET(this.name, TT, this.dTT(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return wT.hasAlpha = this.hasAlpha, wT.level = this.level, wT.coordinatesMode = this.coordinatesMode, this.renderList && (wT.renderList = this.renderList.slice(0)), wT
      }
      serialize() {
        if (!this.name) return null;
        const TT = super.serialize();
        if (TT.renderTargetSize = this.getRenderSize(), TT.renderList = [], this.renderList)
          for (let wT = 0; wT < this.renderList.length; wT++) TT.renderList.push(this.renderList[wT].id);
        return TT
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.dTT().bS().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const TT = this.dTT();
        if (!TT) return;
        let wT = TT.customRenderTargets.indexOf(this);
        wT >= 0 && TT.customRenderTargets.splice(wT, 1);
        for (const NT of TT.cameras) wT = NT.customRenderTargets.indexOf(this), wT >= 0 && NT.customRenderTargets.splice(wT, 1);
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
    ET.REFRESHRATE_RENDER_ONCE = eT.REFRESHRATE_RENDER_ONCE, ET.REFRESHRATE_RENDER_ONEVERYFRAME = eT.REFRESHRATE_RENDER_ONEVERYFRAME, ET.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = eT.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(ET.prototype, "noPrePassRenderer") || Object.defineProperty(ET.prototype, "noPrePassRenderer", (0, LT.h)("RenderTargetTexture", "noPrePassRenderer"));
    var iT = NT(41149);
    class cT extends ST.i {
      _gatherImports(TT, wT) {
        TT ? (this._webGPUReady = !0, wT.push(Promise.all([NT.e(388).then((() => NT(64941)))]))) : wT.push(Promise.all([NT.e(389).then((() => NT(64945)))])), super._gatherImports(TT, wT)
      }
      constructor(TT) {
        let wT = arguments.length > 2 ? arguments[2] : void 0;
        const NT = {
          name: TT,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || iT.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: cT.FragmentUrl,
          ...wT
        };
        NT.engine || (NT.engine = iT.e.LastCreatedEngine), super(NT)
      }
    }
    cT.FragmentUrl = "pass";
    class KT extends ST.i {
      _gatherImports(TT, wT) {
        TT ? (this._webGPUReady = !0, wT.push(Promise.all([NT.e(390).then((() => NT(64951)))]))) : wT.push(Promise.all([NT.e(391).then((() => NT(64958)))])), super._gatherImports(TT, wT)
      }
      constructor(TT) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: TT,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || iT.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: KT.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(TT) {
        if (!(TT < 0 || TT > 5)) switch (this._face = TT, this._face) {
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
    KT.FragmentUrl = "passCube";
    (() => {
      var TT;
      let wT, NT = AT,
        dT = [];
      TT = class extends NT {
        get face() {
          return this._effectWrapper.face
        }
        set face(TT) {
          this._effectWrapper.face = TT
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(TT, wT) {
          let NT = arguments.length > 4 ? arguments[4] : void 0;
          const yT = {
            size: "number" === typeof wT ? wT : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: NT,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...wT
          };
          super(TT, cT.FragmentUrl, {
            effectWrapper: "number" !== typeof wT && wT.effectWrapper ? void 0 : new KT(TT, NT, yT),
            ...yT
          }), (0, oT.k)(this, dT)
        }
        static _Parse(wT, NT, dT, yT) {
          return BT.b.Parse((() => new TT(wT.name, wT.options, NT, wT.renderTargetSamplingMode, wT._engine, wT.reusable)), wT, dT, yT)
        }
      }, (() => {
        const yT = "function" === typeof Symbol && Symbol.metadata ? Object.create(NT[Symbol.metadata] ?? null) : void 0;
        wT = [(0, WT.J)()], (0, oT.h)(TT, null, wT, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: TT => "face" in TT,
            get: TT => TT.face
          },
          metadata: yT
        }, null, dT), yT && Object.defineProperty(TT, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: yT
        })
      })()
    })();
    var jT = NT(41383);
    jT.j, jT.e;
    NT(53950);
    var PT = NT(41374);
    const qT = "image/png",
      zT = [134, 22, 135, 150, 246, 214, 150, 54];

    function sT(TT) {
      const wT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
      let NT = 0;
      for (let xT = 0; xT < zT.length; xT++)
        if (wT.getUint8(NT++) !== zT[xT]) return uT.b.Error("Not a babylon environment map"), null;
      let dT, yT = "";
      for (; dT = wT.getUint8(NT++);) yT += String.fromCharCode(dT);
      let rT = JSON.parse(yT);
      return rT = aT(rT), rT.binaryDataPosition = NT, rT.specular && (rT.specular.lodGenerationScale = rT.specular.lodGenerationScale || .8), rT
    }

    function aT(TT) {
      if (TT.version > 2) throw new Error(`Unsupported babylon environment map version "${TT.version}". Latest supported version is "2".`);
      return 2 === TT.version ? TT : TT = {
        ...TT,
        version: 2,
        imageType: qT
      }
    }

    function pT(TT, wT) {
      const NT = (wT = aT(wT)).specular;
      let dT = Math.log2(wT.width);
      if (dT = Math.round(dT) + 1, NT.mipmaps.length !== 6 * dT) throw new Error(`Unsupported specular mipmaps number "${NT.mipmaps.length}"`);
      const yT = new Array(dT);
      for (let rT = 0; rT < dT; rT++) {
        yT[rT] = new Array(6);
        for (let dT = 0; dT < 6; dT++) {
          const xT = NT.mipmaps[6 * rT + dT];
          yT[rT][dT] = new Uint8Array(TT.buffer, TT.byteOffset + wT.binaryDataPosition + xT.position, xT.length)
        }
      }
      return yT
    }

    function nT(TT, wT) {
      wT = aT(wT);
      const NT = new Array(6),
        dT = wT.irradiance?.irradianceTexture;
      if (dT) {
        if (6 !== dT.faces.length) throw new Error(`Incorrect irradiance texture faces number "${dT.faces.length}"`);
        for (let yT = 0; yT < 6; yT++) {
          const rT = dT.faces[yT];
          NT[yT] = new Uint8Array(TT.buffer, TT.byteOffset + wT.binaryDataPosition + rT.position, rT.length)
        }
      }
      return NT
    }

    function vT(TT, wT, NT) {
      const dT = (NT = aT(NT)).specular;
      if (!dT) return Promise.resolve([]);
      TT._lodGenerationScale = dT.lodGenerationScale;
      const rT = [],
        xT = pT(wT, NT);
      rT.push(OT(TT, xT, NT.imageType));
      const YT = NT.irradiance?.irradianceTexture;
      if (YT) {
        const dT = nT(wT, NT);
        let xT = null;
        NT.irradiance?.irradianceTexture?.dominantDirection && (xT = yT.p.FromArray(NT.irradiance.irradianceTexture.dominantDirection)), rT.push(CT(TT, dT, YT.size, NT.imageType, xT))
      }
      return Promise.all(rT)
    }
    async function JT(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT, VT) {
      return await new Promise(((hT, mT) => {
        if (NT) {
          const NT = wT.createTexture(null, !0, !0, null, 1, null, (TT => {
            mT(TT)
          }), TT);
          dT?.onEffectCreatedObservable.addOnce((YT => {
            YT.executeWhenCompiled((() => {
              dT.externalTextureSamplerBinding = !0, dT.onApply = dT => {
                dT._bindTexture("textureSampler", NT), dT.setFloat2("scale", 1, wT._features.needsInvertingBitmap && TT instanceof ImageBitmap ? -1 : 1)
              }, wT.scenes.length && (wT.scenes[0].postProcessManager.directRender([dT], oT, !0, rT, xT), wT.restoreDefaultFramebuffer(), NT.dispose(), URL.revokeObjectURL(yT), hT())
            }))
          }))
        } else {
          if (wT._uploadImageToTexture(VT, TT, rT, xT), YT) {
            const NT = GT[xT];
            NT && wT._uploadImageToTexture(NT._texture, TT, rT, 0)
          }
          hT()
        }
      }))
    }
    async function OT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qT;
      const dT = TT.bS();
      TT.format = 5, TT.type = 0, TT.generateMipMaps = !0, TT._cachedAnisotropicFilteringLevel = null, dT.updateTextureSamplingMode(3, TT), await ZT(TT, wT, !0, NT), TT.isReady = !0
    }
    async function CT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qT,
        yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const rT = TT.bS(),
        xT = new YT.b(rT, 5),
        oT = new GT.d(rT, xT);
      TT._irradianceTexture = oT, oT._dominantDirection = yT, xT.isCube = !0, xT.format = 5, xT.type = 0, xT.generateMipMaps = !0, xT._cachedAnisotropicFilteringLevel = null, xT.generateMipMaps = !0, xT.width = NT, xT.height = NT, rT.updateTextureSamplingMode(3, xT), await ZT(xT, [wT], !1, dT), rT.generateMipMapsForCubemap(xT), xT.isReady = !0
    }
    async function ZT(TT, wT, yT) {
      let xT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qT;
      if (!(0, dT.k)(TT.width)) throw new Error("Texture size must be a power of two");
      const oT = (0, rT.g)(TT.width) + 1,
        VT = TT.bS();
      let hT = !1,
        mT = !1,
        WT = null,
        BT = null,
        FT = null;
      const RT = VT.getCaps();
      RT.textureLOD ? VT._features.supportRenderAndCopyToLodForFloatTextures ? RT.textureHalfFloatRender && RT.textureHalfFloatLinearFiltering ? (hT = !0, TT.type = 2) : RT.textureFloatRender && RT.textureFloatLinearFiltering && (hT = !0, TT.type = 1) : hT = !1 : (hT = !1, mT = yT);
      let ST = 0;
      if (hT) VT.isWebGPU ? (ST = 1, await NT.e(369).then((() => NT(64882)))) : await NT.e(359).then((() => NT(64888))), WT = new AT("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, VT, !1, void 0, TT.type, void 0, null, !1, void 0, ST), TT._isRGBD = !1, TT.invertY = !1, BT = VT.createRenderTargetCubeTexture(TT.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: TT.type,
        format: 5
      });
      else if (TT._isRGBD = !0, TT.invertY = !0, mT) {
        const wT = 3;
        FT = {};
        const NT = TT._lodGenerationScale,
          dT = TT._lodGenerationOffset;
        for (let yT = 0; yT < wT; yT++) {
          const rT = (oT - 1) * NT + dT,
            xT = dT + (rT - dT) * (1 - yT / (wT - 1)),
            hT = Math.round(Math.min(Math.max(xT, 0), rT)),
            mT = new YT.b(VT, 2);
          mT.isCube = !0, mT.invertY = !0, mT.generateMipMaps = !1, VT.updateTextureSamplingMode(2, mT);
          const WT = new GT.d(null);
          switch (WT._isCube = !0, WT._texture = mT, FT[hT] = WT, yT) {
            case 0:
              TT._lodTextureLow = WT;
              break;
            case 1:
              TT._lodTextureMid = WT;
              break;
            case 2:
              TT._lodTextureHigh = WT
          }
        }
      }
      const DT = [];
      for (let NT = 0; NT < wT.length; NT++)
        for (let dT = 0; dT < 6; dT++) {
          const yT = wT[NT][dT],
            rT = (0, PT.f)(yT),
            YT = new Blob([rT], {
              type: xT
            }),
            GT = URL.createObjectURL(YT);
          let oT;
          if (VT._features.forceBitmapOverHTMLImageElement) oT = VT.createImageBitmap(YT, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async wT => await JT(wT, VT, hT, WT, GT, dT, NT, mT, FT, BT, TT)));
          else {
            const wT = new Image;
            wT.src = GT, oT = new Promise(((yT, rT) => {
              wT.onload = () => {
                JT(wT, VT, hT, WT, GT, dT, NT, mT, FT, BT, TT).then((() => yT())).catch((TT => {
                  rT(TT)
                }))
              }, wT.onerror = TT => {
                rT(TT)
              }
            }))
          }
          DT.push(oT)
        }
      if (await Promise.all(DT), wT.length < oT) {
        let NT;
        const dT = Math.pow(2, oT - 1 - wT.length),
          yT = dT * dT * 4;
        switch (TT.type) {
          case 0:
            NT = new Uint8Array(yT);
            break;
          case 2:
            NT = new Uint16Array(yT);
            break;
          case 1:
            NT = new Float32Array(yT)
        }
        for (let rT = wT.length; rT < oT; rT++)
          for (let wT = 0; wT < 6; wT++) VT._uploadArrayBufferViewToTexture(BT?.texture || TT, NT, wT, rT)
      }
      if (BT) {
        const wT = TT._irradianceTexture;
        TT._irradianceTexture = null, VT._releaseTexture(TT), BT._swapAndDie(TT), TT._irradianceTexture = wT
      }
      WT && WT.dispose(), mT && (TT._lodTextureHigh && TT._lodTextureHigh._texture && (TT._lodTextureHigh._texture.isReady = !0), TT._lodTextureMid && TT._lodTextureMid._texture && (TT._lodTextureMid._texture.isReady = !0), TT._lodTextureLow && TT._lodTextureLow._texture && (TT._lodTextureLow._texture.isReady = !0))
    }

    function IT(TT, wT) {
      const NT = (wT = aT(wT)).irradiance;
      if (!NT) return;
      const dT = new xT.f;
      yT.p.FromArrayToRef(NT.x, 0, dT.x), yT.p.FromArrayToRef(NT.y, 0, dT.y), yT.p.FromArrayToRef(NT.z, 0, dT.z), yT.p.FromArrayToRef(NT.xx, 0, dT.xx), yT.p.FromArrayToRef(NT.yy, 0, dT.yy), yT.p.FromArrayToRef(NT.zz, 0, dT.zz), yT.p.FromArrayToRef(NT.yz, 0, dT.yz), yT.p.FromArrayToRef(NT.zx, 0, dT.zx), yT.p.FromArrayToRef(NT.xy, 0, dT.xy), TT._sphericalPolynomial = dT
    }
    var tT = NT(53916);
    let QT = !1;
    class HT {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(TT, wT, NT, dT, yT) {
        if (Array.isArray(TT)) return;
        const rT = sT(TT);
        if (rT) {
          wT.width = rT.width, wT.height = rT.width;
          try {
            QT || (QT = !0, GT.d.prototype._sphericalPolynomialTargetSize = 0, GT.d.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(GT.d.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tT.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((TT => {
                    this._texture._sphericalPolynomial = TT, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(TT) {
                this._texture && (this._texture._sphericalPolynomial = TT)
              },
              enumerable: !0,
              configurable: !0
            })), IT(wT, rT), vT(wT, TT, rT).then((() => {
              wT.isReady = !0, wT.onLoadedObservable.notifyObservers(wT), wT.onLoadedObservable.clear(), dT && dT()
            }), (TT => {
              yT?.("Can not upload environment levels", TT)
            }))
          } catch (xT) {
            yT?.("Can not upload environment file", xT)
          }
        } else yT && yT("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  53948: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => oT,
      i: () => VT
    });
    var dT = NT(41460),
      yT = NT(41548),
      rT = NT(41143),
      xT = NT(41156),
      YT = NT(41627);
    const GT = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class oT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GT;
        this._fullscreenViewport = new yT.d(0, 0, 1, 1);
        const NT = wT.positions ?? GT.positions,
          rT = wT.indices ?? GT.indices;
        this.engine = TT, this._vertexBuffers = {
          [dT.j.PositionKind]: new dT.j(TT, NT, dT.j.PositionKind, !1, !1, 2)
        }, this._indexBuffer = TT.createIndexBuffer(rT), this._indexBufferLength = rT.length, this._onContextRestoredObserver = TT.FdT.add((() => {
          this._indexBuffer = TT.createIndexBuffer(rT);
          for (const TT in this._vertexBuffers) {
            this._vertexBuffers[TT]._rebuild()
          }
        }))
      }
      setViewport() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(TT)
      }
      bindBuffers(TT) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, TT)
      }
      applyEffectWrapper(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = wT, this.engine.stencilState.stencilTest = NT, this.engine.enableEffect(TT.drawWrapper), this.bindBuffers(TT.effect), TT.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(TT) {
        return void 0 !== TT.renderTarget
      }
      render(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!TT.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const NT = null === wT ? null : this._isRenderTargetTexture(wT) ? wT.renderTarget : wT;
        NT && this.engine.bindFramebuffer(NT), this.applyEffectWrapper(TT), this.draw(), NT && this.engine.unBindFramebuffer(NT), this.restoreStates()
      }
      dispose() {
        const TT = this._vertexBuffers[dT.j.PositionKind];
        TT && (TT.dispose(), delete this._vertexBuffers[dT.j.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.FdT.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class VT {
      static RegisterShaderCodeProcessing(TT, wT) {
        wT ? VT._CustomShaderCodeProcessing[TT ?? ""] = wT : delete VT._CustomShaderCodeProcessing[TT ?? ""]
      }
      static _GetShaderCodeProcessing(TT) {
        return VT._CustomShaderCodeProcessing[TT] ?? VT._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(TT) {
        this.options.name = TT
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
      set effect(TT) {
        this._drawWrapper.effect = TT
      }
      constructor(TT) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new rT.e(void 0, !0), this.onApplyObservable = new rT.e, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...TT,
          name: TT.name || "effectWrapper",
          engine: TT.engine,
          uniforms: TT.uniforms || TT.uniformNames || [],
          uniformNames: void 0,
          samplers: TT.samplers || TT.samplerNames || [],
          samplerNames: void 0,
          attributeNames: TT.attributeNames || ["position"],
          uniformBuffers: TT.uniformBuffers || [],
          defines: TT.defines || "",
          useShaderStore: TT.useShaderStore || !1,
          vertexUrl: TT.vertexUrl || TT.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: TT.fragmentShader || "pass",
          indexParameters: TT.indexParameters,
          blockCompilation: TT.blockCompilation || !1,
          shaderLanguage: TT.shaderLanguage || 0,
          onCompiled: TT.onCompiled || void 0,
          extraInitializations: TT.extraInitializations || void 0,
          extraInitializationsAsync: TT.extraInitializationsAsync || void 0,
          useAsPostProcess: TT.useAsPostProcess ?? !1,
          allowEmptySourceTexture: TT.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), TT.vertexUrl || TT.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.FdT.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new YT.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const wT = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, wT, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          dT = arguments.length > 2 ? arguments[2] : void 0,
          yT = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, yT && this._importPromises.push(...yT);
        const rT = this.options.engine.isWebGPU && !VT.ForceGLSL;
        this._gatherImports(rT, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(rT && this._webGPUReady ? NT.e(380).then((() => NT(64894))) : NT.e(381).then((() => NT(64897)))), void 0 !== dT && dT(rT, this._importPromises), rT && this._webGPUReady && (this.options.shaderLanguage = 1), TT || this.updateEffect(wT)
      }
      updateEffect() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dT = arguments.length > 3 ? arguments[3] : void 0,
          yT = arguments.length > 4 ? arguments[4] : void 0,
          rT = arguments.length > 5 ? arguments[5] : void 0,
          YT = arguments.length > 6 ? arguments[6] : void 0,
          GT = arguments.length > 7 ? arguments[7] : void 0;
        const oT = VT._GetShaderCodeProcessing(this.name);
        if (oT?.defineCustomBindings) {
          const dT = wT?.slice() ?? [];
          dT.push(...this.options.uniforms);
          const yT = NT?.slice() ?? [];
          yT.push(...this.options.samplers), TT = oT.defineCustomBindings(this.name, TT, dT, yT), wT = dT, NT = yT
        }
        this.options.defines = TT || "";
        const hT = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let mT;
        mT = this.options.extraInitializationsAsync ? async () => {
          await (hT?.()), await this.options.extraInitializationsAsync()
        }: hT, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: YT ?? this._shaderPath.vertex,
          fragment: GT ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: wT || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: NT || this.options.samplers,
          defines: null !== TT ? TT : "",
          fallbacks: null,
          onCompiled: yT ?? this.options.onCompiled,
          onError: rT ?? null,
          indexParameters: dT || this.options.indexParameters,
          processCodeAfterIncludes: oT?.processCodeAfterIncludes ? (TT, wT) => oT.processCodeAfterIncludes(this.name, TT, wT) : null,
          processFinalCode: oT?.processFinalCode ? (TT, wT) => oT.processFinalCode(this.name, TT, wT) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: mT
        }, this.options.engine) : this._drawWrapper.effect = new xT.b(this._shaderPath, this.options.attributeNames, wT || this.options.uniforms, NT || this.options.samplerNames, this.options.engine, TT, void 0, yT || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, mT), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !TT && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), VT._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.bS().FdT.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    VT.ForceGLSL = !1, VT._CustomShaderCodeProcessing = {}
  },
  53916: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => oT
    });
    var dT = NT(41278),
      yT = NT(41297),
      rT = NT(41272),
      xT = NT(41284),
      YT = NT(41349);
    class GT {
      constructor(TT, wT, NT, dT) {
        this.name = TT, this.worldAxisForNormal = wT, this.worldAxisForFileX = NT, this.worldAxisForFileY = dT
      }
    }
    class oT {
      static _NearestPow2Floor(TT) {
        return TT <= 1 ? 1 : 1 << Math.floor(Math.log2(TT))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(TT) {
        if (!TT.isCube) return null;
        TT.dTT()?.bS().flushFramebuffer();
        const wT = TT.getSize().width,
          NT = TT._sphericalPolynomialTargetSize,
          dT = NT > 0 ? this._NearestPow2Floor(NT) : 0,
          yT = !TT.noMipmap && !0 === TT._texture?.generateMipMaps,
          rT = dT > 0 && dT < wT && yT,
          xT = rT ? Math.max(0, Math.round(Math.log2(wT / dT))) : 0,
          YT = rT ? Math.max(1, Math.floor(wT / Math.pow(2, xT))) : wT,
          GT = TT.readPixels(0, xT, void 0, !1),
          oT = TT.readPixels(1, xT, void 0, !1);
        let VT, hT;
        TT.isRenderTarget ? (VT = TT.readPixels(3, xT, void 0, !1), hT = TT.readPixels(2, xT, void 0, !1)) : (VT = TT.readPixels(2, xT, void 0, !1), hT = TT.readPixels(3, xT, void 0, !1));
        const mT = TT.readPixels(4, xT, void 0, !1),
          WT = TT.readPixels(5, xT, void 0, !1),
          BT = TT.gammaSpace,
          FT = dT > 0 && dT < wT && !rT;
        return new Promise((TT => {
          Promise.all([oT, GT, VT, hT, mT, WT]).then((NT => {
            let [yT, rT, xT, GT, oT, VT] = NT, hT = YT;
            if (FT) {
              const TT = 4;
              yT = this._DownsampleFace(yT, wT, dT, TT), rT = this._DownsampleFace(rT, wT, dT, TT), xT = this._DownsampleFace(xT, wT, dT, TT), GT = this._DownsampleFace(GT, wT, dT, TT), oT = this._DownsampleFace(oT, wT, dT, TT), VT = this._DownsampleFace(VT, wT, dT, TT), hT = dT
            }
            const mT = {
              size: hT,
              right: rT,
              left: yT,
              up: xT,
              down: GT,
              front: oT,
              back: VT,
              format: 5,
              type: yT instanceof Float32Array ? 1 : 0,
              gammaSpace: BT
            };
            TT(this.ConvertCubeMapToSphericalPolynomial(mT))
          }))
        }))
      }
      static _AreaElement(TT, wT) {
        return Math.atan2(TT * wT, Math.sqrt(TT * TT + wT * wT + 1))
      }
      static _DownsampleFace(TT, wT, NT, dT) {
        const yT = TT instanceof Float32Array ? TT : Float32Array.from(TT),
          rT = NT * NT * dT,
          xT = new Float32Array(rT),
          YT = wT / NT,
          GT = 1 / (YT * YT);
        for (let VT = 0; VT < NT; VT++) {
          const TT = Math.floor(VT * YT),
            rT = Math.floor((VT + 1) * YT);
          for (let oT = 0; oT < NT; oT++) {
            const hT = Math.floor(oT * YT),
              mT = Math.floor((oT + 1) * YT),
              WT = (VT * NT + oT) * dT;
            for (let NT = 0; NT < dT; NT++) {
              let YT = 0;
              for (let xT = TT; xT < rT; xT++)
                for (let TT = hT; TT < mT; TT++) YT += yT[(xT * wT + TT) * dT + NT];
              xT[WT + NT] = YT * GT
            }
          }
        }
        if (TT instanceof Float32Array) return xT;
        const oT = new(0, TT.constructor)(rT);
        for (let VT = 0; VT < rT; VT++) oT[VT] = xT[VT] + .5 | 0;
        return oT
      }
      static ConvertCubeMapToSphericalPolynomial(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const NT = wT > 0 ? this._NearestPow2Floor(wT) : 0;
        if (NT > 0 && TT.size > NT) {
          const wT = 5 === TT.format ? 4 : 3,
            dT = ["right", "left", "up", "down", "front", "back"],
            yT = {};
          for (const rT of dT) yT[rT] = this._DownsampleFace(TT[rT], TT.size, NT, wT);
          TT = {
            ...TT,
            ...yT,
            size: NT
          }
        }
        const dT = new rT.c;
        let GT = 0;
        const oT = 2 / TT.size,
          VT = oT,
          hT = .5 * oT,
          mT = hT - 1;
        for (let rT = 0; rT < 6; rT++) {
          const wT = this._FileFaces[rT],
            NT = TT[wT.name];
          let WT = mT;
          const BT = 5 === TT.format ? 4 : 3;
          for (let rT = 0; rT < TT.size; rT++) {
            let FT = mT;
            for (let VT = 0; VT < TT.size; VT++) {
              const mT = wT.worldAxisForFileX.scale(FT).add(wT.worldAxisForFileY.scale(WT)).add(wT.worldAxisForNormal);
              mT.normalize();
              const RT = this._AreaElement(FT - hT, WT - hT) - this._AreaElement(FT - hT, WT + hT) - this._AreaElement(FT + hT, WT - hT) + this._AreaElement(FT + hT, WT + hT);
              let ST = NT[rT * TT.size * BT + VT * BT + 0],
                AT = NT[rT * TT.size * BT + VT * BT + 1],
                DT = NT[rT * TT.size * BT + VT * BT + 2];
              isNaN(ST) && (ST = 0), isNaN(AT) && (AT = 0), isNaN(DT) && (DT = 0), 0 === TT.type && (ST /= 255, AT /= 255, DT /= 255), TT.gammaSpace && (ST = Math.pow((0, yT.d)(ST), xT.g), AT = Math.pow((0, yT.d)(AT), xT.g), DT = Math.pow((0, yT.d)(DT), xT.g));
              const MT = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const TT = Math.max(ST, AT, DT);
                if (TT > MT) {
                  const wT = MT / TT;
                  ST *= wT, AT *= wT, DT *= wT
                }
              } else ST = (0, yT.d)(ST, 0, MT), AT = (0, yT.d)(AT, 0, MT), DT = (0, yT.d)(DT, 0, MT);
              const uT = new YT.d(ST, AT, DT);
              dT.addLight(mT, uT, RT), GT += RT, FT += oT
            }
            WT += VT
          }
        }
        const WT = 6 * (4 * Math.PI) / 6 / GT;
        return dT.scaleInPlace(WT), dT.convertIncidentRadianceToIrradiance(), dT.convertIrradianceToLambertianRadiance(), rT.f.FromHarmonics(dT)
      }
    }
    oT._FileFaces = [new GT("right", new dT.p(1, 0, 0), new dT.p(0, 0, -1), new dT.p(0, -1, 0)), new GT("left", new dT.p(-1, 0, 0), new dT.p(0, 0, 1), new dT.p(0, -1, 0)), new GT("up", new dT.p(0, 1, 0), new dT.p(1, 0, 0), new dT.p(0, 0, 1)), new GT("down", new dT.p(0, -1, 0), new dT.p(1, 0, 0), new dT.p(0, 0, -1)), new GT("front", new dT.p(0, 0, 1), new dT.p(1, 0, 0), new dT.p(0, -1, 0)), new GT("back", new dT.p(0, 0, -1), new dT.p(-1, 0, 0), new dT.p(0, -1, 0))], oT.MAX_HDRI_VALUE = 4096, oT.PRESERVE_CLAMPED_COLORS = !1
  },
  53950: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      Dispose: () => AT,
      DumpData: () => ST,
      DumpDataAsync: () => RT,
      DumpFramebuffer: () => FT,
      DumpTools: () => DT,
      EncodeImageAsync: () => BT,
      RegisterDumpTools: () => uT
    });
    var dT = NT(41319),
      yT = NT(53948),
      rT = NT(41408),
      xT = NT(41297),
      YT = NT(41149),
      GT = NT(41165),
      oT = NT(41369),
      VT = NT(41323);
    let hT = null;
    async function mT() {
      return hT || (hT = async function() {
        const TT = YT.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        TT instanceof OffscreenCanvas && GT.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: wT
        } = await Promise.resolve().then((() => NT(41153)));
        if (!wT.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const dT = new wT(TT, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        YT.e.Instances.pop(), YT.e.OnEnginesDisposedObservable.add((TT => {
          dT && TT !== dT && !dT.K3 && 0 === YT.e.Instances.length && AT()
        })), dT.getCaps().parallelShaderCompile = void 0;
        const rT = new yT.e(dT),
          {
            passPixelShader: xT
          } = await NT.e(389).then((() => NT(64945))),
          oT = new yT.i({
            engine: dT,
            name: xT.name,
            fragmentShader: xT.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: TT,
          dumpEngine: {
            engine: dT,
            renderer: rT,
            wrapper: oT
          }
        }
      }()), await hT
    }
    let WT = (() => {
      var TT;
      let wT, NT = [];
      return TT = class {
        static async EncodeImageAsync(TT, wT, NT, dT, yT, xT) {
          const YT = await mT(),
            GT = YT.dumpEngine;
          GT.engine.setSize(wT, NT, !0);
          const oT = GT.engine.createRawTexture(TT, wT, NT, 5, !1, !yT, 1);
          return GT.renderer.setViewport(), GT.renderer.applyEffectWrapper(GT.wrapper), GT.wrapper.effect._bindTexture("textureSampler", oT), GT.renderer.draw(), oT.dispose(), await new Promise(((TT, wT) => {
            rT.e.ToBlob(YT.canvas, (NT => {
              NT ? TT(NT) : wT(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), dT, xT)
          }))
        }
      }, (() => {
        const yT = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        wT = [VT.i], (0, dT.h)(TT, null, wT, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: TT => "EncodeImageAsync" in TT,
            get: TT => TT.EncodeImageAsync
          },
          metadata: yT
        }, null, NT), yT && Object.defineProperty(TT, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: yT
        }), (0, dT.k)(TT, NT)
      })(), TT
    })();
    const BT = WT.EncodeImageAsync;
    async function FT(TT, wT, NT, dT) {
      let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        rT = arguments.length > 5 ? arguments[5] : void 0,
        xT = arguments.length > 6 ? arguments[6] : void 0;
      const YT = await NT.readPixels(0, 0, TT, wT);
      ST(TT, wT, new Uint8Array(YT.buffer), dT, yT, rT, !0, void 0, xT)
    }
    async function RT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        yT = arguments.length > 4 ? arguments[4] : void 0,
        YT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        VT = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        hT = arguments.length > 7 ? arguments[7] : void 0;
      if (NT instanceof Float32Array) {
        const TT = new Uint8Array(NT.length);
        let wT = NT.length;
        for (; wT--;) {
          const dT = NT[wT];
          TT[wT] = Math.round(255 * (0, xT.d)(dT))
        }
        NT = TT
      }
      const mT = await WT.EncodeImageAsync(NT, TT, wT, dT, YT, hT);
      void 0 !== yT && rT.e.DownloadBlob(mT, yT), mT.type !== dT && GT.b.Warn(`DumpData: The requested mimeType '${dT}' is not supported. The result has mimeType '${mT.type}' instead.`);
      const BT = await mT.arrayBuffer();
      return VT ? BT : `data:${dT};base64,${(0,oT.d)(BT)}`
    }

    function ST(TT, wT, NT, dT) {
      let yT = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== yT || dT || (yT = ""), RT(TT, wT, NT, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", yT, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((TT => {
        dT && dT(TT)
      }))
    }

    function AT() {
      hT && (hT?.then((TT => {
        TT.canvas instanceof HTMLCanvasElement && TT.canvas.remove(), TT.dumpEngine && (TT.dumpEngine.engine.dispose(), TT.dumpEngine.renderer.dispose(), TT.dumpEngine.wrapper.dispose())
      })), hT = null)
    }
    const DT = {
      DumpData: ST,
      DumpDataAsync: RT,
      DumpFramebuffer: FT,
      Dispose: AT
    };
    let MT = !1;

    function uT() {
      if (MT) return;
      MT = !0;
      rT.e.DumpData = ST, rT.e.DumpDataAsync = RT, rT.e.DumpFramebuffer = FT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);