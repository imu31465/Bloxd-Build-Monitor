export const id = 362;
export const ids = [362];
export const modules = {
  55333: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      _ENVTextureLoader: () => kY
    });
    var lY = bY(42524),
      HY = bY(42582),
      vY = bY(42597),
      qY = bY(42573),
      BY = bY(42414),
      VY = bY(42603),
      yY = (bY(42699), bY(42610)),
      pY = bY(42718),
      ZY = bY(42421),
      fY = bY(42439),
      CY = bY(42618),
      oY = bY(42642),
      FY = bY(42601),
      xY = bY(42493),
      KY = bY(55340);
    let eY = (() => {
        var YY;
        let QY, vY, qY, BY, VY, fY, xY, eY, DY, AY, LY, mY, PY, rY, jY, cY, hY = [],
          wY = [],
          dY = [],
          gY = [],
          zY = [],
          iY = [],
          uY = [],
          OY = [],
          WY = [],
          tY = [],
          EY = [],
          UY = [],
          NY = [],
          IY = [],
          sY = [],
          nY = [],
          MY = [],
          aY = [],
          XY = [],
          TY = [],
          RY = [],
          SY = [],
          JY = [],
          kY = [],
          YQ = [],
          QQ = [],
          bQ = [],
          lQ = [],
          HQ = [];
        return YY = class {
          static get ForceGLSL() {
            return KY.e.ForceGLSL
          }
          static set ForceGLSL(YY) {
            KY.e.ForceGLSL = YY
          }
          static RegisterShaderCodeProcessing(YY, QY) {
            KY.e.RegisterShaderCodeProcessing(YY, QY)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(YY) {
            this._effectWrapper.name = YY
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(YY) {
            this._effectWrapper.alphaMode = YY
          }
          get samples() {
            return this._samples
          }
          set samples(YY) {
            this._samples = Math.min(YY, this._engine.getCaps().maxMSAASamples), this._textures.forEach((YY => {
              YY.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(YY) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), YY && (this._onActivateObserver = this.onActivateObservable.add(YY))
          }
          set onSizeChanged(YY) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(YY)
          }
          set onApply(YY) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(YY)
          }
          set onBeforeRender(YY) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(YY)
          }
          set onAfterRender(YY) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(YY)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(YY) {
            this._forcedOutputTexture = YY
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.XbY
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.TbY(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(QY, bY, lY, vY, qY, BY) {
            let VY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              fY = arguments.length > 7 ? arguments[7] : void 0,
              CY = arguments.length > 8 ? arguments[8] : void 0,
              oY = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              FY = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              xY = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              eY = arguments.length > 12 ? arguments[12] : void 0,
              DY = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              AY = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              LY = arguments.length > 15 ? arguments[15] : void 0,
              mY = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, yY.l)(this, hY), null), this.uniqueId = (0, yY.l)(this, wY, void 0), this.width = ((0, yY.l)(this, dY), (0, yY.l)(this, gY, -1)), this.height = ((0, yY.l)(this, zY), (0, yY.l)(this, iY, -1)), this.nodeMaterialSource = ((0, yY.l)(this, uY), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, yY.l)(this, OY, void 0), this.clearColor = ((0, yY.l)(this, WY), (0, yY.l)(this, tY, void 0)), this.autoClear = ((0, yY.l)(this, EY), (0, yY.l)(this, UY, !0)), this.forceAutoClearInAlphaMode = ((0, yY.l)(this, NY), (0, yY.l)(this, IY, !1)), this.alphaConstants = ((0, yY.l)(this, sY), (0, yY.l)(this, nY, void 0)), this.animations = ((0, yY.l)(this, MY), []), this.enablePixelPerfectMode = (0, yY.l)(this, aY, !1), this.forceFullscreenViewport = ((0, yY.l)(this, XY), (0, yY.l)(this, TY, !0)), this.inspectableCustomProperties = (0, yY.l)(this, RY), this.scaleMode = (0, yY.l)(this, SY, 1), this.alwaysForcePOT = ((0, yY.l)(this, JY), (0, yY.l)(this, kY, !1)), this._samples = ((0, yY.l)(this, YQ), (0, yY.l)(this, QQ, 1)), this.adaptScaleToCurrentViewport = ((0, yY.l)(this, bQ), (0, yY.l)(this, lQ, !1)), this.doNotSerialize = ((0, yY.l)(this, HQ), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new pY.h(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new HY.i(1, 1), this._texelSize = HY.i.Zero(), this.onActivateObservable = new ZY.d, this.onSizeChangedObservable = new ZY.d, this.onApplyObservable = new ZY.d, this.onBeforeRenderObservable = new ZY.d, this.onAfterRenderObservable = new ZY.d, this.h_ = new ZY.d, GY();
            let PY, rY = 1,
              jY = null;
            if (lY && !Array.isArray(lY)) {
              const YY = lY;
              lY = YY.uniforms ?? null, vY = YY.samplers ?? null, rY = YY.size ?? 1, BY = YY.camera ?? null, VY = YY.samplingMode ?? 1, fY = YY.engine, CY = YY.reusable, oY = Array.isArray(YY.defines) ? YY.defines.join("\n") : YY.defines ?? null, FY = YY.textureType ?? 0, xY = YY.vertexUrl ?? "postprocess", eY = YY.indexParameters, DY = YY.blockCompilation ?? !1, AY = YY.textureFormat ?? 5, LY = YY.shaderLanguage ?? 0, jY = YY.uniformBuffers ?? null, mY = YY.extraInitializations, PY = YY.effectWrapper
            } else qY && (rY = "number" === typeof qY ? qY : {
              width: qY.width,
              height: qY.height
            });
            if (this._useExistingThinPostProcess = !!PY, this._effectWrapper = PY ?? new KY.e({
                name: QY,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: bY,
                engine: fY || BY?.F_().GK(),
                uniforms: lY,
                samplers: vY,
                uniformBuffers: jY,
                defines: oY,
                vertexUrl: xY,
                indexParameters: eY,
                blockCompilation: !0,
                shaderLanguage: LY,
                extraInitializations: void 0
              }), this.name = QY, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != BY ? (this.XbY = BY, this._scene = BY.F_(), BY.attachPostProcess(this), this._engine = this._scene.GK(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : fY && (this._engine = fY, this._engine.postProcesses.push(this)), this._options = rY, this.renderTargetSamplingMode = VY || 1, this._reusable = CY || !1, this._textureType = FY, this._textureFormat = AY, this._shaderLanguage = LY || 0, this._samplers = vY || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = bY, this._vertexUrl = xY, this._parameters = lY || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = jY || [], this._indexParameters = eY, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const QY = [];
              this._gatherImports(this._engine.isWebGPU && !YY.ForceGLSL, QY), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(DY, oY, mY, QY)
            }
          }
          _gatherImports() {
            let YY = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? YY.push(Promise.all([bY.e(394).then((() => bY(66371)))])) : YY.push(Promise.all([bY.e(395).then((() => bY(66380)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          GK() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(YY) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = YY, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new pY.h(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              lY = arguments.length > 3 ? arguments[3] : void 0,
              HY = arguments.length > 4 ? arguments[4] : void 0,
              vY = arguments.length > 5 ? arguments[5] : void 0,
              qY = arguments.length > 6 ? arguments[6] : void 0,
              BY = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(YY, QY, bY, lY, HY, vY, qY, BY), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(YY, QY) {
            let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let HY = 0; HY < this._textureCache.length; HY++)
              if (this._textureCache[HY].texture.width === YY.width && this._textureCache[HY].texture.height === YY.height && this._textureCache[HY].postProcessChannel === bY && this._textureCache[HY].texture._generateDepthBuffer === QY.generateDepthBuffer && this._textureCache[HY].texture.samples === QY.samples) return this._textureCache[HY].texture;
            const lY = this._engine.createRenderTargetTexture(YY, QY);
            return this._textureCache.push({
              texture: lY,
              postProcessChannel: bY,
              lastUsedRenderId: -1
            }), lY
          }
          _flushTextureCache() {
            const YY = this._renderId;
            for (let QY = this._textureCache.length - 1; QY >= 0; QY--)
              if (YY - this._textureCache[QY].lastUsedRenderId > 100) {
                let YY = !1;
                for (let bY = 0; bY < this._textures.length; bY++)
                  if (this._textures.data[bY] === this._textureCache[QY].texture) {
                    YY = !0;
                    break
                  } YY || (this._textureCache[QY].texture.dispose(), this._textureCache.splice(QY, 1))
              }
          }
          resize(YY, QY) {
            let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              HY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = YY, this.height = QY;
            let vY = null;
            if (bY)
              for (let VY = 0; VY < bY._postProcesses.length; VY++)
                if (null !== bY._postProcesses[VY]) {
                  vY = bY._postProcesses[VY];
                  break
                } const qY = {
                width: this.width,
                height: this.height
              },
              BY = {
                generateMipMaps: lY,
                generateDepthBuffer: HY || vY === this,
                generateStencilBuffer: (HY || vY === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(qY, BY, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(qY, BY, 1)), this._texelSize.TbY(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let YY;
            if (this._shareOutputWithPostProcess) YY = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) YY = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let QY;
              YY = this.inputTexture;
              for (let bY = 0; bY < this._textureCache.length; bY++)
                if (this._textureCache[bY].texture === YY) {
                  QY = this._textureCache[bY];
                  break
                } QY && (QY.lastUsedRenderId = this._renderId)
            }
            return YY
          }
          activate(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              bY = arguments.length > 2 ? arguments[2] : void 0;
            const HY = null === YY || void 0 !== YY.cameraRigMode ? YY || this.XbY : null,
              vY = HY?.F_() ?? YY,
              qY = vY.GK(),
              BY = qY.getCaps().maxTextureSize,
              VY = (QY ? QY.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              yY = (QY ? QY.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let pY = this._options.width || VY,
              ZY = this._options.height || yY;
            const fY = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let CY = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const YY = qY.currentViewport;
                YY && (pY *= YY.width, ZY *= YY.height)
              }(fY || this.alwaysForcePOT) && (this._options.width || (pY = qY.needPOTTextures ? (0, lY.f)(pY, BY, this.scaleMode) : pY), this._options.height || (ZY = qY.needPOTTextures ? (0, lY.f)(ZY, BY, this.scaleMode) : ZY)), this.width === pY && this.height === ZY && (CY = this._getTarget()) || this.resize(pY, ZY, HY, fY, bY), this._textures.forEach((YY => {
                YY.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(YY, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return CY || (CY = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.TbY(VY / pY, yY / ZY), this._engine.bindFramebuffer(CY, 0, VY, yY, this.forceFullscreenViewport)) : (this._scaleRatio.TbY(1, 1), this._engine.bindFramebuffer(CY, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(HY), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : vY.clearColor, vY._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), CY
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
            let YY;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.GK().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), YY = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", YY?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let YY = this._textureCache.length - 1; YY >= 0; YY--) this._textureCache[YY].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(YY) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = YY.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(YY) {
            let QY;
            if (YY = YY || this.XbY, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (QY = this._parentContainer.postProcesses.indexOf(this), QY > -1 && this._parentContainer.postProcesses.splice(QY, 1), this._parentContainer = null), QY = this._engine.postProcesses.indexOf(this), -1 !== QY && this._engine.postProcesses.splice(QY, 1), this.h_.notifyObservers(), YY) {
              if (YY.detachPostProcess(this), QY = YY._postProcesses.indexOf(this), 0 === QY && YY._postProcesses.length > 0) {
                const YY = this.XbY._getFirstPostProcess();
                YY && YY.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const YY = oY.e.Serialize(this),
              QY = this.getCamera() || this._scene && this._scene.activeCamera;
            return YY.customType = "BABYLON." + this.getClassName(), YY.cameraId = QY ? QY.id : null, YY.reusable = this._reusable, YY.textureType = this._textureType, YY.fragmentUrl = this._fragmentUrl, YY.parameters = this._parameters, YY.samplers = this._samplers, YY.uniformBuffers = this._uniformBuffers, YY.options = this._options, YY.defines = this._postProcessDefines, YY.textureFormat = this._textureFormat, YY.vertexUrl = this._vertexUrl, YY.indexParameters = this._indexParameters, YY
          }
          clone() {
            const QY = this.serialize();
            QY._engine = this._engine, QY.cameraId = null;
            const bY = YY.Parse(QY, this._scene, "");
            return bY ? (bY.onActivateObservable = this.onActivateObservable.clone(), bY.onSizeChangedObservable = this.onSizeChangedObservable.clone(), bY.onApplyObservable = this.onApplyObservable.clone(), bY.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), bY.onAfterRenderObservable = this.onAfterRenderObservable.clone(), bY._prePassEffectConfiguration = this._prePassEffectConfiguration, bY) : null
          }
          static Parse(YY, QY, bY) {
            const lY = (0, FY.d)(YY.customType);
            if (!lY || !lY._Parse) return null;
            const HY = QY ? QY.getCameraById(YY.cameraId) : null;
            return lY._Parse(YY, HY, QY, bY)
          }
          static _Parse(QY, bY, lY, HY) {
            return oY.e.Parse((() => new YY(QY.name, QY.fragmentUrl, QY.parameters, QY.samplers, QY.options, bY, QY.renderTargetSamplingMode, QY._engine, QY.reusable, QY.defines, QY.textureType, QY.vertexUrl, QY.indexParameters, !1, QY.textureFormat)), QY, lY, HY)
          }
        }, (() => {
          const bY = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          QY = [(0, CY.F)()], vY = [(0, CY.F)()], qY = [(0, CY.F)()], BY = [(0, CY.F)()], VY = [(0, CY.F)()], fY = [(0, CY.n)()], xY = [(0, CY.F)()], eY = [(0, CY.F)()], DY = [(0, CY.F)()], AY = [(0, CY.F)()], LY = [(0, CY.F)()], mY = [(0, CY.F)()], PY = [(0, CY.F)()], rY = [(0, CY.F)()], jY = [(0, CY.F)("samples")], cY = [(0, CY.F)()], (0, yY.k)(YY, null, vY, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: YY => "name" in YY,
              get: YY => YY.name
            },
            metadata: bY
          }, null, hY), (0, yY.k)(YY, null, DY, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: YY => "alphaMode" in YY,
              get: YY => YY.alphaMode
            },
            metadata: bY
          }, null, hY), (0, yY.k)(null, null, QY, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: YY => "uniqueId" in YY,
              get: YY => YY.uniqueId,
              set: (YY, QY) => {
                YY.uniqueId = QY
              }
            },
            metadata: bY
          }, wY, dY), (0, yY.k)(null, null, qY, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: YY => "width" in YY,
              get: YY => YY.width,
              set: (YY, QY) => {
                YY.width = QY
              }
            },
            metadata: bY
          }, gY, zY), (0, yY.k)(null, null, BY, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: YY => "height" in YY,
              get: YY => YY.height,
              set: (YY, QY) => {
                YY.height = QY
              }
            },
            metadata: bY
          }, iY, uY), (0, yY.k)(null, null, VY, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: YY => "renderTargetSamplingMode" in YY,
              get: YY => YY.renderTargetSamplingMode,
              set: (YY, QY) => {
                YY.renderTargetSamplingMode = QY
              }
            },
            metadata: bY
          }, OY, WY), (0, yY.k)(null, null, fY, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: YY => "clearColor" in YY,
              get: YY => YY.clearColor,
              set: (YY, QY) => {
                YY.clearColor = QY
              }
            },
            metadata: bY
          }, tY, EY), (0, yY.k)(null, null, xY, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: YY => "autoClear" in YY,
              get: YY => YY.autoClear,
              set: (YY, QY) => {
                YY.autoClear = QY
              }
            },
            metadata: bY
          }, UY, NY), (0, yY.k)(null, null, eY, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: YY => "forceAutoClearInAlphaMode" in YY,
              get: YY => YY.forceAutoClearInAlphaMode,
              set: (YY, QY) => {
                YY.forceAutoClearInAlphaMode = QY
              }
            },
            metadata: bY
          }, IY, sY), (0, yY.k)(null, null, AY, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: YY => "alphaConstants" in YY,
              get: YY => YY.alphaConstants,
              set: (YY, QY) => {
                YY.alphaConstants = QY
              }
            },
            metadata: bY
          }, nY, MY), (0, yY.k)(null, null, LY, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: YY => "enablePixelPerfectMode" in YY,
              get: YY => YY.enablePixelPerfectMode,
              set: (YY, QY) => {
                YY.enablePixelPerfectMode = QY
              }
            },
            metadata: bY
          }, aY, XY), (0, yY.k)(null, null, mY, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: YY => "forceFullscreenViewport" in YY,
              get: YY => YY.forceFullscreenViewport,
              set: (YY, QY) => {
                YY.forceFullscreenViewport = QY
              }
            },
            metadata: bY
          }, TY, RY), (0, yY.k)(null, null, PY, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: YY => "scaleMode" in YY,
              get: YY => YY.scaleMode,
              set: (YY, QY) => {
                YY.scaleMode = QY
              }
            },
            metadata: bY
          }, SY, JY), (0, yY.k)(null, null, rY, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: YY => "alwaysForcePOT" in YY,
              get: YY => YY.alwaysForcePOT,
              set: (YY, QY) => {
                YY.alwaysForcePOT = QY
              }
            },
            metadata: bY
          }, kY, YQ), (0, yY.k)(null, null, jY, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: YY => "_samples" in YY,
              get: YY => YY._samples,
              set: (YY, QY) => {
                YY._samples = QY
              }
            },
            metadata: bY
          }, QQ, bQ), (0, yY.k)(null, null, cY, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: YY => "adaptScaleToCurrentViewport" in YY,
              get: YY => YY.adaptScaleToCurrentViewport,
              set: (YY, QY) => {
                YY.adaptScaleToCurrentViewport = QY
              }
            },
            metadata: bY
          }, lQ, HQ), bY && Object.defineProperty(YY, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bY
          })
        })(), YY
      })(),
      DY = !1;

    function GY() {
      DY || (DY = !0, xY.e.prototype.setTextureFromPostProcess = function(YY, QY, bY) {
        let lY = null;
        QY && (QY._forcedOutputTexture ? lY = QY._forcedOutputTexture : QY._textures.data[QY._currentRenderTextureInd] && (lY = QY._textures.data[QY._currentRenderTextureInd])), this._bindTexture(YY, lY?.texture ?? null, bY)
      }, xY.e.prototype.setTextureFromPostProcessOutput = function(YY, QY, bY) {
        this._bindTexture(YY, QY?._outputTexture?.texture ?? null, bY)
      }, fY.d.prototype.setTextureFromPostProcess = function(YY, QY) {
        this._engine.setTextureFromPostProcess(this._samplers[YY], QY, YY)
      }, fY.d.prototype.setTextureFromPostProcessOutput = function(YY, QY) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[YY], QY, YY)
      }, (0, FY.h)("BABYLON.PostProcess", eY))
    }
    var AY = bY(42441),
      LY = bY(44742),
      mY = bY(42760),
      PY = bY(42742),
      rY = bY(42773),
      jY = bY(42592),
      cY = bY(42490),
      hY = bY(42825);
    class wY {
      get renderList() {
        return this._renderList
      }
      set renderList(YY) {
        this._renderList !== YY && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), YY && (this._unObserveRenderList = (0, jY.i)(YY, this._renderListHasChanged)), this._renderList = YY)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(YY) {
        YY !== this._disableImageProcessing && (this._disableImageProcessing = YY, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(YY) {
        this._disableDepthPrePass = YY, this._renderingManager.disableDepthPrePass = YY
      }
      get name() {
        return this._name
      }
      set name(YY) {
        if (this._name !== YY) {
          if (this._name = YY, this._sceneUBOs)
            for (let YY = 0; YY < this._sceneUBOs.length; ++YY) this._sceneUBOs[YY].name = `Scene ubo #${YY} for ${this.name}`;
          if (this._scene)
            for (let YY = 0; YY < this._renderPassIds.length; ++YY) {
              const QY = this._renderPassIds[YY];
              this._engine._renderPassNames[QY] = `${this._name}#${YY}`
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
      setMaterialForRendering(YY, QY) {
        let bY;
        bY = Array.isArray(YY) ? YY : [YY];
        for (let lY = 0; lY < bY.length; ++lY)
          for (let YY = 0; YY < this.options.numPasses; ++YY) {
            let HY = bY[lY];
            bY[lY].SbY && (HY = bY[lY].JbY), HY.setMaterialForRenderPass(this._renderPassIds[YY], void 0 !== QY ? Array.isArray(QY) ? QY[YY] : QY : void 0)
          }
      }
      _freezeActiveMeshes(YY) {
        this._freezeActiveMeshesCancel = (0, cY.g)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, YY)
            for (let YY = 0; YY < this._activeMeshes.length; YY++) this._activeMeshes.data[YY]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((YY, QY) => {
          this._freezeActiveMeshesCancel = null, QY ? (AY.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), YY && AY.e.Error(YY)) : (AY.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), YY && (AY.e.Error(YY), YY.stack && AY.e.Error(YY.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let YY = 0; YY < this._activeMeshes.length; YY++) this._activeMeshes.data[YY]._unFreeze();
        this._isFrozen = !1
      }
      constructor(YY, QY, bY) {
        this._unObserveRenderList = null, this._renderListHasChanged = (YY, QY) => {
          const bY = this._renderList ? this._renderList.length : 0;
          if (0 === QY && bY > 0 || 0 === bY)
            for (const lY of this._scene.meshes) lY._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new ZY.d, this.onAfterRenderObservable = new ZY.d, this.onBeforeRenderingManagerRenderObservable = new ZY.d, this.onAfterRenderingManagerRenderObservable = new ZY.d, this.onInitRenderingObservable = new ZY.d, this.onFinishRenderingObservable = new ZY.d, this.onFastPathRenderObservable = new ZY.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new pY.h(256), this._activeBoundingBoxes = new pY.h(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = YY, this._scene = QY, this._engine = this._scene.GK(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...bY
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new rY.e(QY), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const YY of this._scene.lights) YY.getTypeID() === hY.e.LIGHTTYPEID_CLUSTERED_CONTAINER && YY.isSupported && YY._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let YY = 0; YY < this.options.numPasses; ++YY) this._engine.releaseRenderPassId(this._renderPassIds[YY]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let YY = 0; YY < this.options.numPasses; ++YY) this._renderPassIds[YY] = this._engine.createRenderPassId(`${this.name}#${YY}`)
      }
      _createSceneUBO(YY, QY) {
        const bY = this._scene.GK(),
          lY = new PY.e(bY, void 0, QY, YY, void 0, !1);
        return lY.addUniform("viewProjection", 16), QY && lY.addUniform("viewProjectionR", 16), lY.addUniform("view", 16), lY.addUniform("projection", 16), lY.addUniform("vEyePosition", 4), lY.addUniform("inverseProjection", 16), lY
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const YY = this._engine._currentRenderTarget,
          QY = !(!YY || !YY.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const YY = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${YY} for ${this.name}`, QY)), this._sceneUBOIsMultiview.push(QY)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== QY && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, QY), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = QY);
        const bY = this._sceneUBOs[this._currentSceneUBOIndex++];
        return bY.unbindEffect(), bY
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(YY) {
        this._refreshRate = YY, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(YY, QY) {
        this.prepareRenderList(), this.initRender(YY, QY);
        const bY = this._checkReadiness();
        return this.finishRender(), bY
      }
      prepareRenderList() {
        const YY = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let QY = 0; QY < this._waitingRenderList.length; QY++) {
              const bY = this._waitingRenderList[QY],
                lY = YY.getMeshById(bY);
              lY && this.renderList.push(lY)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const YY = this._scene.meshes;
          for (let QY = 0; QY < YY.length; QY++) {
            const bY = YY[QY];
            this.renderListPredicate(bY) && this.renderList.push(bY)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(YY, QY) {
        const bY = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), bY && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(bY.getViewMatrix(), bY.getProjectionMatrix(!0)), this._scene._activeCamera = bY, this._engine.setViewport(bY.rigParent ? bY.rigParent.viewport : bY.viewport, YY, QY)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const YY = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (YY.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), YY._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== YY.activeCamera && YY.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), YY.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bY = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[YY], this.onBeforeRenderObservable.notifyObservers(YY);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(YY);
        else {
          const QY = this._prepareRenderingManager(YY),
            bY = this._scene.getOutlineRenderer?.(),
            lY = bY?.enabled;
          bY && (bY.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(YY), this._renderingManager.render(this.customRenderFunction, QY, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(YY), bY && (bY.enabled = lY)
        }
        QY || this.onAfterRenderObservable.notifyObservers(YY), this._engine.currentRenderPassId = bY
      }
      _checkReadiness() {
        const YY = this._scene,
          QY = this._engine.currentRenderPassId;
        let bY = !0;
        YY.getViewMatrix() || YY.updateTransformMatrix();
        const lY = this.options.numPasses;
        for (let HY = 0; HY < lY && bY; HY++) {
          const QY = this.renderList ? this.renderList : YY.frameGraph ? YY.meshes : YY.getActiveMeshes().data,
            vY = this.renderList || YY.frameGraph ? QY.length : YY.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[HY], this.onBeforeRenderObservable.notifyObservers(HY);
          let qY = null,
            BY = vY;
          this.getCustomRenderList && (qY = this.getCustomRenderList(HY, QY, vY), qY && (BY = qY.length)), qY || (qY = QY), this.options.doNotChangeAspectRatio || YY.updateTransformMatrix(!0);
          for (let YY = 0; YY < BY && bY; ++YY) {
            const QY = qY[YY];
            if (!QY.isEnabled() || QY.isBlocked || !QY.isVisible || !QY.Gw) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(QY, this.refreshRate, !0)) {
                bY = !1;
                continue
              }
            } else if (!QY.isReady(!0)) {
              bY = !1;
              continue
            }
            let lY = QY._edgesRenderer,
              HY = QY.hasThinInstances;
            if (QY.SbY) {
              const YY = QY.JbY;
              YY.edgesShareWithInstances && YY._edgesRenderer?.isEnabled && (lY = YY._edgesRenderer, HY = !0)
            } else QY.kbY && QY.edgesShareWithInstances && (HY = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && lY?.isEnabled && (lY.isReady(HY) || (bY = !1))
          }
          if (this.renderParticles && YY.particlesEnabled) {
            const QY = this.particleSystemList || YY.mw;
            for (const YY of QY) YY.isReady() || (bY = !1)
          }
          if (this.renderSprites && YY.spritesEnabled) {
            const QY = this.spriteManagerList || YY.spriteManagers;
            if (QY)
              for (const lY of QY) YY.activeCamera && 0 === (lY.layerMask & YY.activeCamera.layerMask) || lY.isReady && !lY.isReady() && (bY = !1)
          }
          this.onAfterRenderObservable.notifyObservers(HY), lY > 1 && (YY.incrementRenderId(), YY.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = QY, bY
      }
      _prepareRenderingManager() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bY = this._scene;
        let lY, HY, vY = null;
        const qY = this.renderList ? this.renderList : bY.frameGraph ? bY.meshes : bY.getActiveMeshes().data,
          BY = this.renderList || bY.frameGraph ? qY.length : bY.getActiveMeshes().length;
        if (this.getCustomRenderList && (vY = this.getCustomRenderList(YY, qY, BY)), vY) lY = vY.length, HY = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !QY && !this._engine.isWebGPU) return qY;
          this._defaultRenderListPrepared = !0, vY = qY, lY = BY, HY = !this.renderList || this.forceLayerMaskCheck
        }
        const VY = bY.activeCamera,
          yY = this.cameraForLOD ?? VY,
          pY = bY.getBoundingBoxRenderer?.();
        if (bY._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && pY) {
            pY.reset();
            for (let YY = 0; YY < this._activeBoundingBoxes.length; YY++) {
              const QY = this._activeBoundingBoxes.data[YY];
              pY.renderList.push(QY)
            }
          }
          return vY
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), pY && pY.reset(), this.renderMeshes) {
          const YY = bY.getRenderId(),
            QY = bY.getFrameId();
          for (let qY = 0; qY < lY; qY++) {
            const lY = vY[qY];
            if (lY && !lY.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(lY, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!lY.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let vY, qY;
              if (yY) {
                const YY = lY._internalAbstractMeshDataInfo._currentLOD.get(yY);
                YY && YY[1] === QY ? vY = YY[0] : (vY = bY.customLODSelector ? bY.customLODSelector(lY, yY) : lY.getLOD(yY), YY ? (YY[0] = vY, YY[1] = QY) : lY._internalAbstractMeshDataInfo._currentLOD.set(yY, [vY, QY]))
              } else vY = lY;
              if (!vY) continue;
              if (vY !== lY && 0 !== vY.billboardMode && vY.computeWorldMatrix(), vY._preActivateForIntermediateRendering(YY), qY = !(!HY || !VY) && 0 === (lY.layerMask & VY.layerMask), lY.isEnabled() && lY.isVisible && lY.Gw && !qY) {
                if (this._activeMeshes.push(lY), vY._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, vY !== lY && vY._activate(YY, !0), this.enableBoundingBoxRendering && pY && pY._preActiveMesh(lY), lY._activate(YY, !0) && lY.Gw.length) {
                  lY.SbY ? lY._internalAbstractMeshDataInfo._actAsRegularMesh && (vY = lY) : vY._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, vY._internalAbstractMeshDataInfo._isActiveIntermediate = !0, bY._prepareSkeleton(vY);
                  for (let YY = 0; YY < vY.Gw.length; YY++) {
                    const QY = vY.Gw[YY];
                    this.enableBoundingBoxRendering && pY && pY._evaluateSubMesh(lY, QY), this._renderingManager.dispatch(QY, vY)
                  }
                }
                lY._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && pY && QY)
          for (let ZY = 0; ZY < pY.renderList.length; ZY++) {
            const YY = pY.renderList.data[ZY];
            this._activeBoundingBoxes.push(YY)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const YY = this.particleSystemList || bY.mw;
          for (let QY = 0; QY < YY.length; QY++) {
            const bY = YY[QY],
              lY = bY.emitter;
            bY.isStarted() && lY && (!lY.position || lY.isEnabled()) && this._renderingManager.dispatchParticles(bY)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return vY
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(YY, QY, bY, lY)
      }
      setRenderingAutoClearDepthStencil(YY, QY) {
        let bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          lY = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(YY, QY, bY, lY), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const YY = new wY(this.name, this._scene, this.options);
        return this.renderList && (YY.renderList = this.renderList.slice(0)), YY
      }
      dispose() {
        const YY = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          QY = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let bY = 0; bY < QY; bY++) {
          const QY = YY[bY];
          QY && void 0 !== QY.getMaterialForRenderPass(this.renderPassId) && QY.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const bY of this._sceneUBOs) bY.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === wY.REFRESHRATE_RENDER_ONCE && (this.refreshRate = wY.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    wY.REFRESHRATE_RENDER_ONCE = 0, wY.REFRESHRATE_RENDER_ONEVERYFRAME = 1, wY.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var dY = bY(42479);
    class gY extends LY.f {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(YY) {
        this._objectRenderer.renderListPredicate = YY
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(YY) {
        this._objectRenderer.renderList = YY
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(YY) {
        this._objectRenderer.particleSystemList = YY
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(YY) {
        this._objectRenderer.getCustomRenderList = YY
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(YY) {
        this._objectRenderer.renderParticles = YY
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(YY) {
        this._objectRenderer.renderSprites = YY
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(YY) {
        this._objectRenderer.enableBoundingBoxRendering = YY
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(YY) {
        this._objectRenderer.enableOutlineRendering = YY
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(YY) {
        this._objectRenderer.forceLayerMaskCheck = YY
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(YY) {
        this._objectRenderer.activeCamera = YY
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(YY) {
        this._objectRenderer.cameraForLOD = YY
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(YY) {
        this._objectRenderer.disableImageProcessing = YY
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(YY) {
        this._objectRenderer.customIsReadyFunction = YY
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(YY) {
        this._objectRenderer.customRenderFunction = YY
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(YY) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(YY)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(YY) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(YY)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(YY) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(YY)
      }
      set onClear(YY) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(YY)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(YY) {
        this._objectRenderer._waitingRenderList = YY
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
      setMaterialForRendering(YY, QY) {
        this._objectRenderer.setMaterialForRendering(YY, QY)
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
      set boundingBoxSize(YY) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(YY)) return;
        this._boundingBoxSize = YY;
        const QY = this.F_();
        QY && QY.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(YY, QY, bY) {
        let lY, vY, qY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          BY = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          VY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          yY = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          pY = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : LY.f.TRILINEAR_SAMPLINGMODE,
          fY = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          CY = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          oY = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          FY = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          xY = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          KY = arguments.length > 13 ? arguments[13] : void 0,
          eY = arguments.length > 14 ? arguments[14] : void 0,
          DY = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          GY = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          mY = !0,
          PY = !1;
        if ("object" === typeof qY) {
          const YY = qY;
          qY = !!YY.generateMipMaps, BY = YY.doNotChangeAspectRatio ?? !0, VY = YY.type ?? 0, yY = !!YY.isCube, pY = YY.samplingMode ?? LY.f.TRILINEAR_SAMPLINGMODE, fY = YY.generateDepthBuffer ?? !0, CY = !!YY.generateStencilBuffer, oY = !!YY.isMulti, FY = YY.format ?? 5, xY = !!YY.delayAllocation, KY = YY.samples, eY = YY.creationFlags, DY = !!YY.noColorAttachment, GY = !!YY.useSRGBBuffer, lY = YY.colorAttachment, mY = YY.gammaSpace ?? mY, vY = YY.existingObjectRenderer, PY = !!YY.enableClusteredLights
        }
        if (super(null, bY, !qY, void 0, pY, void 0, void 0, void 0, void 0, FY), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new ZY.d, this.onAfterUnbindObservable = new ZY.d, this.onClearObservable = new ZY.d, this.onResizeObservable = new ZY.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = HY.l.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(bY = this.F_())) return;
        const rY = this.F_().GK();
        this._gammaSpace = mY, this._coordinatesMode = LY.f.PROJECTION_MODE, this.name = YY, this.isRenderTarget = !0, this._initialSizeParameter = QY, this._dontDisposeObjectRenderer = !!vY, this._processSizeParameter(QY), this._objectRenderer = vY ?? new wY(YY, bY, {
          numPasses: yY ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: BY,
          enableClusteredLights: PY
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const YY = this._scene;
          if (!this._disableEngineStages)
            for (const QY of YY._beforeRenderTargetClearStage) QY.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(rY) : this.skipInitialClear || rY.clear(this.clearColor ?? YY.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || YY.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const QY of YY._beforeRenderTargetDrawStage) QY.action(this, this._currentFaceIndex, this._currentLayer);
          rY._debugPushGroup && rY._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (rY._debugPopGroup && rY._debugPopGroup(), !this._disableEngineStages)
            for (const QY of this._scene._afterRenderTargetDrawStage) QY.action(this, this._currentFaceIndex, this._currentLayer);
          const YY = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const QY of this._scene._afterRenderTargetPostProcessStage) QY.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = YY), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), rY) : AY.e.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(rY) : this.skipInitialClear || rY.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = rY.onResizeObservable.add((() => {})), this._generateMipMaps = !!qY, this._doNotChangeAspectRatio = BY, oY || (this._renderTargetOptions = {
          generateMipMaps: qY,
          type: VY,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: fY,
          generateStencilBuffer: CY,
          samples: KY,
          creationFlags: eY,
          noColorAttachment: DY,
          useSRGBBuffer: GY,
          colorAttachment: lY,
          label: this.name
        }, this.samplingMode === LY.f.NEAREST_SAMPLINGMODE && (this.wrapU = LY.f.CLAMP_ADDRESSMODE, this.wrapV = LY.f.CLAMP_ADDRESSMODE), xY || (yY ? (this._renderTarget = bY.GK().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = LY.f.INVCUBIC_MODE, this._textureMatrix = HY.d.Identity()) : this._renderTarget = bY.GK().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== KY && (this.samples = KY)))
      }
      createDepthStencilTexture() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          vY = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(YY, QY, bY, lY, HY, vY)
      }
      _processSizeParameter(YY) {
        if (YY.ratio) {
          this._sizeRatio = YY.ratio;
          const QY = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(QY.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(QY.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = YY
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(YY) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(YY))
      }
      addPostProcess(YY) {
        if (!this._postProcessManager) {
          const YY = this.F_();
          if (!YY) return;
          this._postProcessManager = new mY.b(YY), this._postProcesses = new Array
        }
        this._postProcesses.push(YY), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (YY)
            for (const YY of this._postProcesses) YY.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(YY) {
        if (!this._postProcesses) return;
        const QY = this._postProcesses.indexOf(YY); - 1 !== QY && (this._postProcesses.splice(QY, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(YY) {
        this._objectRenderer.refreshRate = YY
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
        const YY = this._size.layers;
        if (YY) return YY;
        const QY = this._size.depth;
        return QY || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(YY) {
        const QY = Math.max(1, this.getRenderSize() * YY);
        this.resize(QY)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(YY) {
        const QY = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const bY = this.F_();
        bY && (this._processSizeParameter(YY), this._renderTarget = QY ? bY.GK().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : bY.GK().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(YY, QY)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => bY(55349))).then((YY => this._dumpTools = YY))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const YY = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), YY
      }
      _render() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bY = this.F_();
        if (!bY) return;
        void 0 !== this.useCameraPostProcesses && (YY = this.useCameraPostProcesses);
        const lY = bY.GK();
        if (lY._debugPushGroup && lY._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let HY = 0; HY < 6; HY++) this._renderToTarget(HY, YY, QY), bY.incrementRenderId(), bY.resetCachedMaterial();
          else this._renderToTarget(0, YY, QY);
        else
          for (let HY = 0; HY < this.getRenderLayers(); HY++) this._renderToTarget(0, YY, QY, HY), bY.incrementRenderId(), bY.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), lY._debugPopGroup && lY._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(YY, QY) {
        const bY = YY * QY,
          HY = (0, lY.l)(bY + 16384 / (128 + bY));
        return Math.min((0, lY.e)(YY), HY)
      }
      _bindFrameBuffer() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bY = this.F_();
        if (!bY) return;
        const lY = bY.GK();
        this._renderTarget && lY.bindFramebuffer(this._renderTarget, this.isCube ? YY : void 0, void 0, void 0, this.ignoreCameraViewport, 0, QY)
      }
      _unbindFrameBuffer(YY, QY) {
        this._renderTarget && YY.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(QY)
        }))
      }
      _prepareFrame(YY, QY, bY, lY) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(QY, bY) : lY && YY.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(QY, bY)
      }
      _renderToTarget(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const HY = this.F_();
        if (!HY) return;
        const vY = HY.GK();
        this._currentFaceIndex = YY, this._currentLayer = lY, this._currentUseCameraPostProcess = QY, this._currentDumpForDebug = bY, this._prepareFrame(HY, YY, lY, QY), this._objectRenderer.render(YY + lY, !0), this._unbindFrameBuffer(vY, YY), this._texture && this.isCube && 5 === YY && vY.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(YY, QY, bY, lY)
      }
      setRenderingAutoClearDepthStencil(YY, QY) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(YY, QY)
      }
      clone() {
        const YY = this.getSize(),
          QY = new gY(this.name, YY, this.F_(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return QY.hasAlpha = this.hasAlpha, QY.level = this.level, QY.coordinatesMode = this.coordinatesMode, this.renderList && (QY.renderList = this.renderList.slice(0)), QY
      }
      serialize() {
        if (!this.name) return null;
        const YY = super.serialize();
        if (YY.renderTargetSize = this.getRenderSize(), YY.renderList = [], this.renderList)
          for (let QY = 0; QY < this.renderList.length; QY++) YY.renderList.push(this.renderList[QY].id);
        return YY
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.F_().GK().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const YY = this.F_();
        if (!YY) return;
        let QY = YY.customRenderTargets.indexOf(this);
        QY >= 0 && YY.customRenderTargets.splice(QY, 1);
        for (const bY of YY.cameras) QY = bY.customRenderTargets.indexOf(this), QY >= 0 && bY.customRenderTargets.splice(QY, 1);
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
    gY.REFRESHRATE_RENDER_ONCE = wY.REFRESHRATE_RENDER_ONCE, gY.REFRESHRATE_RENDER_ONEVERYFRAME = wY.REFRESHRATE_RENDER_ONEVERYFRAME, gY.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = wY.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(gY.prototype, "noPrePassRenderer") || Object.defineProperty(gY.prototype, "noPrePassRenderer", (0, dY.d)("RenderTargetTexture", "noPrePassRenderer"));
    var zY = bY(42426);
    class iY extends KY.e {
      _gatherImports(YY, QY) {
        YY ? (this._webGPUReady = !0, QY.push(Promise.all([bY.e(402).then((() => bY(66430)))]))) : QY.push(Promise.all([bY.e(403).then((() => bY(66438)))])), super._gatherImports(YY, QY)
      }
      constructor(YY) {
        let QY = arguments.length > 2 ? arguments[2] : void 0;
        const bY = {
          name: YY,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || zY.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: iY.FragmentUrl,
          ...QY
        };
        bY.engine || (bY.engine = zY.c.LastCreatedEngine), super(bY)
      }
    }
    iY.FragmentUrl = "pass";
    class uY extends KY.e {
      _gatherImports(YY, QY) {
        YY ? (this._webGPUReady = !0, QY.push(Promise.all([bY.e(404).then((() => bY(66442)))]))) : QY.push(Promise.all([bY.e(405).then((() => bY(66446)))])), super._gatherImports(YY, QY)
      }
      constructor(YY) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: YY,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || zY.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: uY.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(YY) {
        if (!(YY < 0 || YY > 5)) switch (this._face = YY, this._face) {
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
    uY.FragmentUrl = "passCube";
    (() => {
      var YY;
      let QY, bY = eY,
        lY = [];
      YY = class extends bY {
        get face() {
          return this._effectWrapper.face
        }
        set face(YY) {
          this._effectWrapper.face = YY
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(YY, QY) {
          let bY = arguments.length > 4 ? arguments[4] : void 0;
          const HY = {
            size: "number" === typeof QY ? QY : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: bY,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...QY
          };
          super(YY, iY.FragmentUrl, {
            effectWrapper: "number" !== typeof QY && QY.effectWrapper ? void 0 : new uY(YY, bY, HY),
            ...HY
          }), (0, yY.l)(this, lY)
        }
        static _Parse(QY, bY, lY, HY) {
          return oY.e.Parse((() => new YY(QY.name, QY.options, bY, QY.renderTargetSamplingMode, QY._engine, QY.reusable)), QY, lY, HY)
        }
      }, (() => {
        const HY = "function" === typeof Symbol && Symbol.metadata ? Object.create(bY[Symbol.metadata] ?? null) : void 0;
        QY = [(0, CY.F)()], (0, yY.k)(YY, null, QY, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: YY => "face" in YY,
            get: YY => YY.face
          },
          metadata: HY
        }, null, lY), HY && Object.defineProperty(YY, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: HY
        })
      })()
    })();
    var OY = bY(42681);
    OY.g, OY.b;
    bY(55349);
    var WY = bY(42679);
    const tY = "image/png",
      EY = [134, 22, 135, 150, 246, 214, 150, 54];

    function UY(YY) {
      const QY = new DataView(YY.buffer, YY.byteOffset, YY.byteLength);
      let bY = 0;
      for (let qY = 0; qY < EY.length; qY++)
        if (QY.getUint8(bY++) !== EY[qY]) return AY.e.Error("Not a babylon environment map"), null;
      let lY, HY = "";
      for (; lY = QY.getUint8(bY++);) HY += String.fromCharCode(lY);
      let vY = JSON.parse(HY);
      return vY = NY(vY), vY.binaryDataPosition = bY, vY.specular && (vY.specular.lodGenerationScale = vY.specular.lodGenerationScale || .8), vY
    }

    function NY(YY) {
      if (YY.version > 2) throw new Error(`Unsupported babylon environment map version "${YY.version}". Latest supported version is "2".`);
      return 2 === YY.version ? YY : YY = {
        ...YY,
        version: 2,
        imageType: tY
      }
    }

    function IY(YY, QY) {
      const bY = (QY = NY(QY)).specular;
      let lY = Math.log2(QY.width);
      if (lY = Math.round(lY) + 1, bY.mipmaps.length !== 6 * lY) throw new Error(`Unsupported specular mipmaps number "${bY.mipmaps.length}"`);
      const HY = new Array(lY);
      for (let vY = 0; vY < lY; vY++) {
        HY[vY] = new Array(6);
        for (let lY = 0; lY < 6; lY++) {
          const qY = bY.mipmaps[6 * vY + lY];
          HY[vY][lY] = new Uint8Array(YY.buffer, YY.byteOffset + QY.binaryDataPosition + qY.position, qY.length)
        }
      }
      return HY
    }

    function sY(YY, QY) {
      QY = NY(QY);
      const bY = new Array(6),
        lY = QY.irradiance?.irradianceTexture;
      if (lY) {
        if (6 !== lY.faces.length) throw new Error(`Incorrect irradiance texture faces number "${lY.faces.length}"`);
        for (let HY = 0; HY < 6; HY++) {
          const vY = lY.faces[HY];
          bY[HY] = new Uint8Array(YY.buffer, YY.byteOffset + QY.binaryDataPosition + vY.position, vY.length)
        }
      }
      return bY
    }

    function nY(YY, QY, bY) {
      const lY = (bY = NY(bY)).specular;
      if (!lY) return Promise.resolve([]);
      YY._lodGenerationScale = lY.lodGenerationScale;
      const vY = [],
        qY = IY(QY, bY);
      vY.push(aY(YY, qY, bY.imageType));
      const BY = bY.irradiance?.irradianceTexture;
      if (BY) {
        const lY = sY(QY, bY);
        let qY = null;
        bY.irradiance?.irradianceTexture?.dominantDirection && (qY = HY.l.FromArray(bY.irradiance.irradianceTexture.dominantDirection)), vY.push(XY(YY, lY, BY.size, bY.imageType, qY))
      }
      return Promise.all(vY)
    }
    async function MY(YY, QY, bY, lY, HY, vY, qY, BY, VY, yY, pY) {
      return await new Promise(((ZY, fY) => {
        if (bY) {
          const bY = QY.createTexture(null, !0, !0, null, 1, null, (YY => {
            fY(YY)
          }), YY);
          lY?.onEffectCreatedObservable.addOnce((BY => {
            BY.executeWhenCompiled((() => {
              lY.externalTextureSamplerBinding = !0, lY.onApply = lY => {
                lY._bindTexture("textureSampler", bY), lY.setFloat2("scale", 1, QY._features.needsInvertingBitmap && YY instanceof ImageBitmap ? -1 : 1)
              }, QY.scenes.length && (QY.scenes[0].postProcessManager.directRender([lY], yY, !0, vY, qY), QY.restoreDefaultFramebuffer(), bY.dispose(), URL.revokeObjectURL(HY), ZY())
            }))
          }))
        } else {
          if (QY._uploadImageToTexture(pY, YY, vY, qY), BY) {
            const bY = VY[qY];
            bY && QY._uploadImageToTexture(bY._texture, YY, vY, 0)
          }
          ZY()
        }
      }))
    }
    async function aY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tY;
      const lY = YY.GK();
      YY.format = 5, YY.type = 0, YY.generateMipMaps = !0, YY._cachedAnisotropicFilteringLevel = null, lY.updateTextureSamplingMode(3, YY), await TY(YY, QY, !0, bY), YY.isReady = !0
    }
    async function XY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tY,
        HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const vY = YY.GK(),
        qY = new BY.b(vY, 5),
        yY = new VY.d(vY, qY);
      YY._irradianceTexture = yY, yY._dominantDirection = HY, qY.isCube = !0, qY.format = 5, qY.type = 0, qY.generateMipMaps = !0, qY._cachedAnisotropicFilteringLevel = null, qY.generateMipMaps = !0, qY.width = bY, qY.height = bY, vY.updateTextureSamplingMode(3, qY), await TY(qY, [QY], !1, lY), vY.generateMipMapsForCubemap(qY), qY.isReady = !0
    }
    async function TY(YY, QY, HY) {
      let qY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tY;
      if (!(0, lY.h)(YY.width)) throw new Error("Texture size must be a power of two");
      const yY = (0, vY.k)(YY.width) + 1,
        pY = YY.GK();
      let ZY = !1,
        fY = !1,
        CY = null,
        oY = null,
        FY = null;
      const xY = pY.getCaps();
      xY.textureLOD ? pY._features.supportRenderAndCopyToLodForFloatTextures ? xY.textureHalfFloatRender && xY.textureHalfFloatLinearFiltering ? (ZY = !0, YY.type = 2) : xY.textureFloatRender && xY.textureFloatLinearFiltering && (ZY = !0, YY.type = 1) : ZY = !1 : (ZY = !1, fY = HY);
      let KY = 0;
      if (ZY) pY.isWebGPU ? (KY = 1, await bY.e(383).then((() => bY(66356)))) : await bY.e(373).then((() => bY(66364))), CY = new eY("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, pY, !1, void 0, YY.type, void 0, null, !1, void 0, KY), YY._isRGBD = !1, YY.invertY = !1, oY = pY.createRenderTargetCubeTexture(YY.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: YY.type,
        format: 5
      });
      else if (YY._isRGBD = !0, YY.invertY = !0, fY) {
        const QY = 3;
        FY = {};
        const bY = YY._lodGenerationScale,
          lY = YY._lodGenerationOffset;
        for (let HY = 0; HY < QY; HY++) {
          const vY = (yY - 1) * bY + lY,
            qY = lY + (vY - lY) * (1 - HY / (QY - 1)),
            ZY = Math.round(Math.min(Math.max(qY, 0), vY)),
            fY = new BY.b(pY, 2);
          fY.isCube = !0, fY.invertY = !0, fY.generateMipMaps = !1, pY.updateTextureSamplingMode(2, fY);
          const CY = new VY.d(null);
          switch (CY._isCube = !0, CY._texture = fY, FY[ZY] = CY, HY) {
            case 0:
              YY._lodTextureLow = CY;
              break;
            case 1:
              YY._lodTextureMid = CY;
              break;
            case 2:
              YY._lodTextureHigh = CY
          }
        }
      }
      const DY = [];
      for (let bY = 0; bY < QY.length; bY++)
        for (let lY = 0; lY < 6; lY++) {
          const HY = QY[bY][lY],
            vY = (0, WY.i)(HY),
            BY = new Blob([vY], {
              type: qY
            }),
            VY = URL.createObjectURL(BY);
          let yY;
          if (pY._features.forceBitmapOverHTMLImageElement) yY = pY.createImageBitmap(BY, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async QY => await MY(QY, pY, ZY, CY, VY, lY, bY, fY, FY, oY, YY)));
          else {
            const QY = new Image;
            QY.src = VY, yY = new Promise(((HY, vY) => {
              QY.onload = () => {
                MY(QY, pY, ZY, CY, VY, lY, bY, fY, FY, oY, YY).then((() => HY())).catch((YY => {
                  vY(YY)
                }))
              }, QY.onerror = YY => {
                vY(YY)
              }
            }))
          }
          DY.push(yY)
        }
      if (await Promise.all(DY), QY.length < yY) {
        let bY;
        const lY = Math.pow(2, yY - 1 - QY.length),
          HY = lY * lY * 4;
        switch (YY.type) {
          case 0:
            bY = new Uint8Array(HY);
            break;
          case 2:
            bY = new Uint16Array(HY);
            break;
          case 1:
            bY = new Float32Array(HY)
        }
        for (let vY = QY.length; vY < yY; vY++)
          for (let QY = 0; QY < 6; QY++) pY._uploadArrayBufferViewToTexture(oY?.texture || YY, bY, QY, vY)
      }
      if (oY) {
        const QY = YY._irradianceTexture;
        YY._irradianceTexture = null, pY._releaseTexture(YY), oY._swapAndDie(YY), YY._irradianceTexture = QY
      }
      CY && CY.dispose(), fY && (YY._lodTextureHigh && YY._lodTextureHigh._texture && (YY._lodTextureHigh._texture.isReady = !0), YY._lodTextureMid && YY._lodTextureMid._texture && (YY._lodTextureMid._texture.isReady = !0), YY._lodTextureLow && YY._lodTextureLow._texture && (YY._lodTextureLow._texture.isReady = !0))
    }

    function RY(YY, QY) {
      const bY = (QY = NY(QY)).irradiance;
      if (!bY) return;
      const lY = new qY.h;
      HY.l.FromArrayToRef(bY.x, 0, lY.x), HY.l.FromArrayToRef(bY.y, 0, lY.y), HY.l.FromArrayToRef(bY.z, 0, lY.z), HY.l.FromArrayToRef(bY.xx, 0, lY.xx), HY.l.FromArrayToRef(bY.yy, 0, lY.yy), HY.l.FromArrayToRef(bY.zz, 0, lY.zz), HY.l.FromArrayToRef(bY.yz, 0, lY.yz), HY.l.FromArrayToRef(bY.zx, 0, lY.zx), HY.l.FromArrayToRef(bY.xy, 0, lY.xy), YY._sphericalPolynomial = lY
    }
    var SY = bY(55313);
    let JY = !1;
    class kY {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(YY, QY, bY, lY, HY) {
        if (Array.isArray(YY)) return;
        const vY = UY(YY);
        if (vY) {
          QY.width = vY.width, QY.height = vY.width;
          try {
            JY || (JY = !0, VY.d.prototype._sphericalPolynomialTargetSize = 0, VY.d.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(VY.d.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = SY.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((YY => {
                    this._texture._sphericalPolynomial = YY, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(YY) {
                this._texture && (this._texture._sphericalPolynomial = YY)
              },
              enumerable: !0,
              configurable: !0
            })), RY(QY, vY), nY(QY, YY, vY).then((() => {
              QY.isReady = !0, QY.onLoadedObservable.notifyObservers(QY), QY.onLoadedObservable.clear(), lY && lY()
            }), (YY => {
              HY?.("Can not upload environment levels", YY)
            }))
          } catch (qY) {
            HY?.("Can not upload environment file", qY)
          }
        } else HY && HY("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55340: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY,
      e: () => pY
    });
    var lY = bY(42751),
      HY = bY(42852),
      vY = bY(42421),
      qY = bY(42439),
      BY = bY(42941);
    const VY = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class yY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VY;
        this._fullscreenViewport = new HY.c(0, 0, 1, 1);
        const bY = QY.positions ?? VY.positions,
          vY = QY.indices ?? VY.indices;
        this.engine = YY, this._vertexBuffers = {
          [lY.l.PositionKind]: new lY.l(YY, bY, lY.l.PositionKind, !1, !1, 2)
        }, this._indexBuffer = YY.createIndexBuffer(vY), this._indexBufferLength = vY.length, this._onContextRestoredObserver = YY.YlY.add((() => {
          this._indexBuffer = YY.createIndexBuffer(vY);
          for (const YY in this._vertexBuffers) {
            this._vertexBuffers[YY]._rebuild()
          }
        }))
      }
      setViewport() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(YY)
      }
      bindBuffers(YY) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, YY)
      }
      applyEffectWrapper(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = QY, this.engine.stencilState.stencilTest = bY, this.engine.enableEffect(YY.drawWrapper), this.bindBuffers(YY.effect), YY.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(YY) {
        return void 0 !== YY.renderTarget
      }
      render(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!YY.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const bY = null === QY ? null : this._isRenderTargetTexture(QY) ? QY.renderTarget : QY;
        bY && this.engine.bindFramebuffer(bY), this.applyEffectWrapper(YY), this.draw(), bY && this.engine.unBindFramebuffer(bY), this.restoreStates()
      }
      dispose() {
        const YY = this._vertexBuffers[lY.l.PositionKind];
        YY && (YY.dispose(), delete this._vertexBuffers[lY.l.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.YlY.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class pY {
      static RegisterShaderCodeProcessing(YY, QY) {
        QY ? pY._CustomShaderCodeProcessing[YY ?? ""] = QY : delete pY._CustomShaderCodeProcessing[YY ?? ""]
      }
      static _GetShaderCodeProcessing(YY) {
        return pY._CustomShaderCodeProcessing[YY] ?? pY._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(YY) {
        this.options.name = YY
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
      set effect(YY) {
        this._drawWrapper.effect = YY
      }
      constructor(YY) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new vY.d(void 0, !0), this.onApplyObservable = new vY.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...YY,
          name: YY.name || "effectWrapper",
          engine: YY.engine,
          uniforms: YY.uniforms || YY.uniformNames || [],
          uniformNames: void 0,
          samplers: YY.samplers || YY.samplerNames || [],
          samplerNames: void 0,
          attributeNames: YY.attributeNames || ["position"],
          uniformBuffers: YY.uniformBuffers || [],
          defines: YY.defines || "",
          useShaderStore: YY.useShaderStore || !1,
          vertexUrl: YY.vertexUrl || YY.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: YY.fragmentShader || "pass",
          indexParameters: YY.indexParameters,
          blockCompilation: YY.blockCompilation || !1,
          shaderLanguage: YY.shaderLanguage || 0,
          onCompiled: YY.onCompiled || void 0,
          extraInitializations: YY.extraInitializations || void 0,
          extraInitializationsAsync: YY.extraInitializationsAsync || void 0,
          useAsPostProcess: YY.useAsPostProcess ?? !1,
          allowEmptySourceTexture: YY.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), YY.vertexUrl || YY.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.YlY.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new BY.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const QY = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, QY, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lY = arguments.length > 2 ? arguments[2] : void 0,
          HY = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, HY && this._importPromises.push(...HY);
        const vY = this.options.engine.isWebGPU && !pY.ForceGLSL;
        this._gatherImports(vY, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(vY && this._webGPUReady ? bY.e(394).then((() => bY(66371))) : bY.e(395).then((() => bY(66380)))), void 0 !== lY && lY(vY, this._importPromises), vY && this._webGPUReady && (this.options.shaderLanguage = 1), YY || this.updateEffect(QY)
      }
      updateEffect() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          lY = arguments.length > 3 ? arguments[3] : void 0,
          HY = arguments.length > 4 ? arguments[4] : void 0,
          vY = arguments.length > 5 ? arguments[5] : void 0,
          BY = arguments.length > 6 ? arguments[6] : void 0,
          VY = arguments.length > 7 ? arguments[7] : void 0;
        const yY = pY._GetShaderCodeProcessing(this.name);
        if (yY?.defineCustomBindings) {
          const lY = QY?.slice() ?? [];
          lY.push(...this.options.uniforms);
          const HY = bY?.slice() ?? [];
          HY.push(...this.options.samplers), YY = yY.defineCustomBindings(this.name, YY, lY, HY), QY = lY, bY = HY
        }
        this.options.defines = YY || "";
        const ZY = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let fY;
        fY = this.options.extraInitializationsAsync ? async () => {
          await (ZY?.()), await this.options.extraInitializationsAsync()
        }: ZY, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: BY ?? this._shaderPath.vertex,
          fragment: VY ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: QY || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: bY || this.options.samplers,
          defines: null !== YY ? YY : "",
          fallbacks: null,
          onCompiled: HY ?? this.options.onCompiled,
          onError: vY ?? null,
          indexParameters: lY || this.options.indexParameters,
          processCodeAfterIncludes: yY?.processCodeAfterIncludes ? (YY, QY) => yY.processCodeAfterIncludes(this.name, YY, QY) : null,
          processFinalCode: yY?.processFinalCode ? (YY, QY) => yY.processFinalCode(this.name, YY, QY) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: fY
        }, this.options.engine) : this._drawWrapper.effect = new qY.d(this._shaderPath, this.options.attributeNames, QY || this.options.uniforms, bY || this.options.samplerNames, this.options.engine, YY, void 0, HY || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, fY), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !YY && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), pY._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.GK().YlY.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    pY.ForceGLSL = !1, pY._CustomShaderCodeProcessing = {}
  },
  55313: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY
    });
    var lY = bY(42582),
      HY = bY(42597),
      vY = bY(42573),
      qY = bY(42584),
      BY = bY(42659);
    class VY {
      constructor(YY, QY, bY, lY) {
        this.name = YY, this.worldAxisForNormal = QY, this.worldAxisForFileX = bY, this.worldAxisForFileY = lY
      }
    }
    class yY {
      static _NearestPow2Floor(YY) {
        return YY <= 1 ? 1 : 1 << Math.floor(Math.log2(YY))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(YY) {
        if (!YY.isCube) return null;
        YY.F_()?.GK().flushFramebuffer();
        const QY = YY.getSize().width,
          bY = YY._sphericalPolynomialTargetSize,
          lY = bY > 0 ? this._NearestPow2Floor(bY) : 0,
          HY = !YY.noMipmap && !0 === YY._texture?.generateMipMaps,
          vY = lY > 0 && lY < QY && HY,
          qY = vY ? Math.max(0, Math.round(Math.log2(QY / lY))) : 0,
          BY = vY ? Math.max(1, Math.floor(QY / Math.pow(2, qY))) : QY,
          VY = YY.readPixels(0, qY, void 0, !1),
          yY = YY.readPixels(1, qY, void 0, !1);
        let pY, ZY;
        YY.isRenderTarget ? (pY = YY.readPixels(3, qY, void 0, !1), ZY = YY.readPixels(2, qY, void 0, !1)) : (pY = YY.readPixels(2, qY, void 0, !1), ZY = YY.readPixels(3, qY, void 0, !1));
        const fY = YY.readPixels(4, qY, void 0, !1),
          CY = YY.readPixels(5, qY, void 0, !1),
          oY = YY.gammaSpace,
          FY = lY > 0 && lY < QY && !vY;
        return new Promise((YY => {
          Promise.all([yY, VY, pY, ZY, fY, CY]).then((bY => {
            let [HY, vY, qY, VY, yY, pY] = bY, ZY = BY;
            if (FY) {
              const YY = 4;
              HY = this._DownsampleFace(HY, QY, lY, YY), vY = this._DownsampleFace(vY, QY, lY, YY), qY = this._DownsampleFace(qY, QY, lY, YY), VY = this._DownsampleFace(VY, QY, lY, YY), yY = this._DownsampleFace(yY, QY, lY, YY), pY = this._DownsampleFace(pY, QY, lY, YY), ZY = lY
            }
            const fY = {
              size: ZY,
              right: vY,
              left: HY,
              up: qY,
              down: VY,
              front: yY,
              back: pY,
              format: 5,
              type: HY instanceof Float32Array ? 1 : 0,
              gammaSpace: oY
            };
            YY(this.ConvertCubeMapToSphericalPolynomial(fY))
          }))
        }))
      }
      static _AreaElement(YY, QY) {
        return Math.atan2(YY * QY, Math.sqrt(YY * YY + QY * QY + 1))
      }
      static _DownsampleFace(YY, QY, bY, lY) {
        const HY = YY instanceof Float32Array ? YY : Float32Array.from(YY),
          vY = bY * bY * lY,
          qY = new Float32Array(vY),
          BY = QY / bY,
          VY = 1 / (BY * BY);
        for (let pY = 0; pY < bY; pY++) {
          const YY = Math.floor(pY * BY),
            vY = Math.floor((pY + 1) * BY);
          for (let yY = 0; yY < bY; yY++) {
            const ZY = Math.floor(yY * BY),
              fY = Math.floor((yY + 1) * BY),
              CY = (pY * bY + yY) * lY;
            for (let bY = 0; bY < lY; bY++) {
              let BY = 0;
              for (let qY = YY; qY < vY; qY++)
                for (let YY = ZY; YY < fY; YY++) BY += HY[(qY * QY + YY) * lY + bY];
              qY[CY + bY] = BY * VY
            }
          }
        }
        if (YY instanceof Float32Array) return qY;
        const yY = new(0, YY.constructor)(vY);
        for (let pY = 0; pY < vY; pY++) yY[pY] = qY[pY] + .5 | 0;
        return yY
      }
      static ConvertCubeMapToSphericalPolynomial(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bY = QY > 0 ? this._NearestPow2Floor(QY) : 0;
        if (bY > 0 && YY.size > bY) {
          const QY = 5 === YY.format ? 4 : 3,
            lY = ["right", "left", "up", "down", "front", "back"],
            HY = {};
          for (const vY of lY) HY[vY] = this._DownsampleFace(YY[vY], YY.size, bY, QY);
          YY = {
            ...YY,
            ...HY,
            size: bY
          }
        }
        const lY = new vY.e;
        let VY = 0;
        const yY = 2 / YY.size,
          pY = yY,
          ZY = .5 * yY,
          fY = ZY - 1;
        for (let vY = 0; vY < 6; vY++) {
          const QY = this._FileFaces[vY],
            bY = YY[QY.name];
          let CY = fY;
          const oY = 5 === YY.format ? 4 : 3;
          for (let vY = 0; vY < YY.size; vY++) {
            let FY = fY;
            for (let pY = 0; pY < YY.size; pY++) {
              const fY = QY.worldAxisForFileX.scale(FY).add(QY.worldAxisForFileY.scale(CY)).add(QY.worldAxisForNormal);
              fY.normalize();
              const xY = this._AreaElement(FY - ZY, CY - ZY) - this._AreaElement(FY - ZY, CY + ZY) - this._AreaElement(FY + ZY, CY - ZY) + this._AreaElement(FY + ZY, CY + ZY);
              let KY = bY[vY * YY.size * oY + pY * oY + 0],
                eY = bY[vY * YY.size * oY + pY * oY + 1],
                DY = bY[vY * YY.size * oY + pY * oY + 2];
              isNaN(KY) && (KY = 0), isNaN(eY) && (eY = 0), isNaN(DY) && (DY = 0), 0 === YY.type && (KY /= 255, eY /= 255, DY /= 255), YY.gammaSpace && (KY = Math.pow((0, HY.e)(KY), qY.k), eY = Math.pow((0, HY.e)(eY), qY.k), DY = Math.pow((0, HY.e)(DY), qY.k));
              const GY = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const YY = Math.max(KY, eY, DY);
                if (YY > GY) {
                  const QY = GY / YY;
                  KY *= QY, eY *= QY, DY *= QY
                }
              } else KY = (0, HY.e)(KY, 0, GY), eY = (0, HY.e)(eY, 0, GY), DY = (0, HY.e)(DY, 0, GY);
              const AY = new BY.d(KY, eY, DY);
              lY.addLight(fY, AY, xY), VY += xY, FY += yY
            }
            CY += pY
          }
        }
        const CY = 6 * (4 * Math.PI) / 6 / VY;
        return lY.scaleInPlace(CY), lY.convertIncidentRadianceToIrradiance(), lY.convertIrradianceToLambertianRadiance(), vY.h.FromHarmonics(lY)
      }
    }
    yY._FileFaces = [new VY("right", new lY.l(1, 0, 0), new lY.l(0, 0, -1), new lY.l(0, -1, 0)), new VY("left", new lY.l(-1, 0, 0), new lY.l(0, 0, 1), new lY.l(0, -1, 0)), new VY("up", new lY.l(0, 1, 0), new lY.l(1, 0, 0), new lY.l(0, 0, 1)), new VY("down", new lY.l(0, -1, 0), new lY.l(1, 0, 0), new lY.l(0, 0, -1)), new VY("front", new lY.l(0, 0, 1), new lY.l(1, 0, 0), new lY.l(0, -1, 0)), new VY("back", new lY.l(0, 0, -1), new lY.l(-1, 0, 0), new lY.l(0, -1, 0))], yY.MAX_HDRI_VALUE = 4096, yY.PRESERVE_CLAMPED_COLORS = !1
  },
  55349: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      Dispose: () => eY,
      DumpData: () => KY,
      DumpDataAsync: () => xY,
      DumpFramebuffer: () => FY,
      DumpTools: () => DY,
      EncodeImageAsync: () => oY,
      RegisterDumpTools: () => AY
    });
    var lY = bY(42610),
      HY = bY(55340),
      vY = bY(42706),
      qY = bY(42597),
      BY = bY(42426),
      VY = bY(42441),
      yY = bY(42676),
      pY = bY(42618);
    let ZY = null;
    async function fY() {
      return ZY || (ZY = async function() {
        const YY = BY.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        YY instanceof OffscreenCanvas && VY.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: QY
        } = await Promise.resolve().then((() => bY(42430)));
        if (!QY.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const lY = new QY(YY, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        BY.c.Instances.pop(), BY.c.OnEnginesDisposedObservable.add((YY => {
          lY && YY !== lY && !lY.E1 && 0 === BY.c.Instances.length && eY()
        })), lY.getCaps().parallelShaderCompile = void 0;
        const vY = new HY.c(lY),
          {
            passPixelShader: qY
          } = await bY.e(403).then((() => bY(66438))),
          yY = new HY.e({
            engine: lY,
            name: qY.name,
            fragmentShader: qY.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: YY,
          dumpEngine: {
            engine: lY,
            renderer: vY,
            wrapper: yY
          }
        }
      }()), await ZY
    }
    let CY = (() => {
      var YY;
      let QY, bY = [];
      return YY = class {
        static async EncodeImageAsync(YY, QY, bY, lY, HY, qY) {
          const BY = await fY(),
            VY = BY.dumpEngine;
          VY.engine.setSize(QY, bY, !0);
          const yY = VY.engine.createRawTexture(YY, QY, bY, 5, !1, !HY, 1);
          return VY.renderer.setViewport(), VY.renderer.applyEffectWrapper(VY.wrapper), VY.wrapper.effect._bindTexture("textureSampler", yY), VY.renderer.draw(), yY.dispose(), await new Promise(((YY, QY) => {
            vY.f.ToBlob(BY.canvas, (bY => {
              bY ? YY(bY) : QY(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), lY, qY)
          }))
        }
      }, (() => {
        const HY = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        QY = [pY.e], (0, lY.k)(YY, null, QY, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: YY => "EncodeImageAsync" in YY,
            get: YY => YY.EncodeImageAsync
          },
          metadata: HY
        }, null, bY), HY && Object.defineProperty(YY, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: HY
        }), (0, lY.l)(YY, bY)
      })(), YY
    })();
    const oY = CY.EncodeImageAsync;
    async function FY(YY, QY, bY, lY) {
      let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        vY = arguments.length > 5 ? arguments[5] : void 0,
        qY = arguments.length > 6 ? arguments[6] : void 0;
      const BY = await bY.readPixels(0, 0, YY, QY);
      KY(YY, QY, new Uint8Array(BY.buffer), lY, HY, vY, !0, void 0, qY)
    }
    async function xY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        HY = arguments.length > 4 ? arguments[4] : void 0,
        BY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        pY = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        ZY = arguments.length > 7 ? arguments[7] : void 0;
      if (bY instanceof Float32Array) {
        const YY = new Uint8Array(bY.length);
        let QY = bY.length;
        for (; QY--;) {
          const lY = bY[QY];
          YY[QY] = Math.round(255 * (0, qY.e)(lY))
        }
        bY = YY
      }
      const fY = await CY.EncodeImageAsync(bY, YY, QY, lY, BY, ZY);
      void 0 !== HY && vY.f.DownloadBlob(fY, HY), fY.type !== lY && VY.e.Warn(`DumpData: The requested mimeType '${lY}' is not supported. The result has mimeType '${fY.type}' instead.`);
      const oY = await fY.arrayBuffer();
      return pY ? oY : `data:${lY};base64,${(0,yY.e)(oY)}`
    }

    function KY(YY, QY, bY, lY) {
      let HY = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== HY || lY || (HY = ""), xY(YY, QY, bY, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", HY, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((YY => {
        lY && lY(YY)
      }))
    }

    function eY() {
      ZY && (ZY?.then((YY => {
        YY.canvas instanceof HTMLCanvasElement && YY.canvas.remove(), YY.dumpEngine && (YY.dumpEngine.engine.dispose(), YY.dumpEngine.renderer.dispose(), YY.dumpEngine.wrapper.dispose())
      })), ZY = null)
    }
    const DY = {
      DumpData: KY,
      DumpDataAsync: xY,
      DumpFramebuffer: FY,
      Dispose: eY
    };
    let GY = !1;

    function AY() {
      if (GY) return;
      GY = !0;
      vY.f.DumpData = KY, vY.f.DumpDataAsync = xY, vY.f.DumpFramebuffer = FY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);