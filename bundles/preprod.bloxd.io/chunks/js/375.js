export const id = 375;
export const ids = [375];
export const modules = {
  56040: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      _ENVTextureLoader: () => AD
    });
    var kD = FD(43231),
      sD = FD(43276),
      UD = FD(43292),
      xD = FD(43271),
      dD = FD(43105),
      uD = FD(43305),
      pD = (FD(43390), FD(43307)),
      zD = FD(43410),
      jD = FD(43112),
      tD = FD(43122),
      eD = FD(43310),
      yD = FD(43329),
      hD = FD(43300),
      rD = FD(43182),
      GD = FD(56049);
    let BD = (() => {
        var DD;
        let JD, UD, xD, dD, uD, tD, rD, BD, LD, fD, nD, qD, ID, cD, CD, ZD, VD = [],
          bD = [],
          TD = [],
          iD = [],
          mD = [],
          KD = [],
          ED = [],
          YD = [],
          MD = [],
          ND = [],
          aD = [],
          RD = [],
          HD = [],
          oD = [],
          gD = [],
          vD = [],
          PD = [],
          lD = [],
          OD = [],
          QD = [],
          XD = [],
          wD = [],
          WD = [],
          AD = [],
          DJ = [],
          JJ = [],
          FJ = [],
          kJ = [],
          sJ = [];
        return DD = class {
          static get ForceGLSL() {
            return GD.c.ForceGLSL
          }
          static set ForceGLSL(DD) {
            GD.c.ForceGLSL = DD
          }
          static RegisterShaderCodeProcessing(DD, JD) {
            GD.c.RegisterShaderCodeProcessing(DD, JD)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(DD) {
            this._effectWrapper.name = DD
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(DD) {
            this._effectWrapper.alphaMode = DD
          }
          get samples() {
            return this._samples
          }
          set samples(DD) {
            this._samples = Math.min(DD, this._engine.getCaps().maxMSAASamples), this._textures.forEach((DD => {
              DD.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(DD) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), DD && (this._onActivateObserver = this.onActivateObservable.add(DD))
          }
          set onSizeChanged(DD) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(DD)
          }
          set onApply(DD) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(DD)
          }
          set onBeforeRender(DD) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(DD)
          }
          set onAfterRender(DD) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(DD)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(DD) {
            this._forcedOutputTexture = DD
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.BFD
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.LFD(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(JD, FD, kD, UD, xD, dD) {
            let uD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              tD = arguments.length > 7 ? arguments[7] : void 0,
              eD = arguments.length > 8 ? arguments[8] : void 0,
              yD = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              hD = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              rD = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              BD = arguments.length > 12 ? arguments[12] : void 0,
              LD = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              fD = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              nD = arguments.length > 15 ? arguments[15] : void 0,
              qD = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, pD.l)(this, VD), null), this.uniqueId = (0, pD.l)(this, bD, void 0), this.width = ((0, pD.l)(this, TD), (0, pD.l)(this, iD, -1)), this.height = ((0, pD.l)(this, mD), (0, pD.l)(this, KD, -1)), this.nodeMaterialSource = ((0, pD.l)(this, ED), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, pD.l)(this, YD, void 0), this.clearColor = ((0, pD.l)(this, MD), (0, pD.l)(this, ND, void 0)), this.autoClear = ((0, pD.l)(this, aD), (0, pD.l)(this, RD, !0)), this.forceAutoClearInAlphaMode = ((0, pD.l)(this, HD), (0, pD.l)(this, oD, !1)), this.alphaConstants = ((0, pD.l)(this, gD), (0, pD.l)(this, vD, void 0)), this.animations = ((0, pD.l)(this, PD), []), this.enablePixelPerfectMode = (0, pD.l)(this, lD, !1), this.forceFullscreenViewport = ((0, pD.l)(this, OD), (0, pD.l)(this, QD, !0)), this.inspectableCustomProperties = (0, pD.l)(this, XD), this.scaleMode = (0, pD.l)(this, wD, 1), this.alwaysForcePOT = ((0, pD.l)(this, WD), (0, pD.l)(this, AD, !1)), this._samples = ((0, pD.l)(this, DJ), (0, pD.l)(this, JJ, 1)), this.adaptScaleToCurrentViewport = ((0, pD.l)(this, FJ), (0, pD.l)(this, kJ, !1)), this.doNotSerialize = ((0, pD.l)(this, sJ), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new zD.h(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new sD.k(1, 1), this._texelSize = sD.k.Zero(), this.onActivateObservable = new jD.e, this.onSizeChangedObservable = new jD.e, this.onApplyObservable = new jD.e, this.onBeforeRenderObservable = new jD.e, this.onAfterRenderObservable = new jD.e, this.J9 = new jD.e, SD();
            let ID, cD = 1,
              CD = null;
            if (kD && !Array.isArray(kD)) {
              const DD = kD;
              kD = DD.uniforms ?? null, UD = DD.samplers ?? null, cD = DD.size ?? 1, dD = DD.camera ?? null, uD = DD.samplingMode ?? 1, tD = DD.engine, eD = DD.reusable, yD = Array.isArray(DD.defines) ? DD.defines.join("\n") : DD.defines ?? null, hD = DD.textureType ?? 0, rD = DD.vertexUrl ?? "postprocess", BD = DD.indexParameters, LD = DD.blockCompilation ?? !1, fD = DD.textureFormat ?? 5, nD = DD.shaderLanguage ?? 0, CD = DD.uniformBuffers ?? null, qD = DD.extraInitializations, ID = DD.effectWrapper
            } else xD && (cD = "number" === typeof xD ? xD : {
              width: xD.width,
              height: xD.height
            });
            if (this._useExistingThinPostProcess = !!ID, this._effectWrapper = ID ?? new GD.c({
                name: JD,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: FD,
                engine: tD || dD?.pW().vG(),
                uniforms: kD,
                samplers: UD,
                uniformBuffers: CD,
                defines: yD,
                vertexUrl: rD,
                indexParameters: BD,
                blockCompilation: !0,
                shaderLanguage: nD,
                extraInitializations: void 0
              }), this.name = JD, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != dD ? (this.BFD = dD, this._scene = dD.pW(), dD.attachPostProcess(this), this._engine = this._scene.vG(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : tD && (this._engine = tD, this._engine.postProcesses.push(this)), this._options = cD, this.renderTargetSamplingMode = uD || 1, this._reusable = eD || !1, this._textureType = hD, this._textureFormat = fD, this._shaderLanguage = nD || 0, this._samplers = UD || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = FD, this._vertexUrl = rD, this._parameters = kD || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = CD || [], this._indexParameters = BD, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const JD = [];
              this._gatherImports(this._engine.isWebGPU && !DD.ForceGLSL, JD), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(LD, yD, qD, JD)
            }
          }
          _gatherImports() {
            let DD = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? DD.push(Promise.all([FD.e(407).then((() => FD(67066)))])) : DD.push(Promise.all([FD.e(408).then((() => FD(67068)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          vG() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(DD) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = DD, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new zD.h(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              kD = arguments.length > 3 ? arguments[3] : void 0,
              sD = arguments.length > 4 ? arguments[4] : void 0,
              UD = arguments.length > 5 ? arguments[5] : void 0,
              xD = arguments.length > 6 ? arguments[6] : void 0,
              dD = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(DD, JD, FD, kD, sD, UD, xD, dD), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let sD = 0; sD < this._textureCache.length; sD++)
              if (this._textureCache[sD].texture.width === DD.width && this._textureCache[sD].texture.height === DD.height && this._textureCache[sD].postProcessChannel === FD && this._textureCache[sD].texture._generateDepthBuffer === JD.generateDepthBuffer && this._textureCache[sD].texture.samples === JD.samples) return this._textureCache[sD].texture;
            const kD = this._engine.createRenderTargetTexture(DD, JD);
            return this._textureCache.push({
              texture: kD,
              postProcessChannel: FD,
              lastUsedRenderId: -1
            }), kD
          }
          _flushTextureCache() {
            const DD = this._renderId;
            for (let JD = this._textureCache.length - 1; JD >= 0; JD--)
              if (DD - this._textureCache[JD].lastUsedRenderId > 100) {
                let DD = !1;
                for (let FD = 0; FD < this._textures.length; FD++)
                  if (this._textures.data[FD] === this._textureCache[JD].texture) {
                    DD = !0;
                    break
                  } DD || (this._textureCache[JD].texture.dispose(), this._textureCache.splice(JD, 1))
              }
          }
          resize(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = DD, this.height = JD;
            let UD = null;
            if (FD)
              for (let uD = 0; uD < FD._postProcesses.length; uD++)
                if (null !== FD._postProcesses[uD]) {
                  UD = FD._postProcesses[uD];
                  break
                } const xD = {
                width: this.width,
                height: this.height
              },
              dD = {
                generateMipMaps: kD,
                generateDepthBuffer: sD || UD === this,
                generateStencilBuffer: (sD || UD === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(xD, dD, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(xD, dD, 1)), this._texelSize.LFD(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let DD;
            if (this._shareOutputWithPostProcess) DD = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) DD = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let JD;
              DD = this.inputTexture;
              for (let FD = 0; FD < this._textureCache.length; FD++)
                if (this._textureCache[FD].texture === DD) {
                  JD = this._textureCache[FD];
                  break
                } JD && (JD.lastUsedRenderId = this._renderId)
            }
            return DD
          }
          activate(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              FD = arguments.length > 2 ? arguments[2] : void 0;
            const sD = null === DD || void 0 !== DD.cameraRigMode ? DD || this.BFD : null,
              UD = sD?.pW() ?? DD,
              xD = UD.vG(),
              dD = xD.getCaps().maxTextureSize,
              uD = (JD ? JD.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              pD = (JD ? JD.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let zD = this._options.width || uD,
              jD = this._options.height || pD;
            const tD = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let eD = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const DD = xD.currentViewport;
                DD && (zD *= DD.width, jD *= DD.height)
              }(tD || this.alwaysForcePOT) && (this._options.width || (zD = xD.needPOTTextures ? (0, kD.c)(zD, dD, this.scaleMode) : zD), this._options.height || (jD = xD.needPOTTextures ? (0, kD.c)(jD, dD, this.scaleMode) : jD)), this.width === zD && this.height === jD && (eD = this._getTarget()) || this.resize(zD, jD, sD, tD, FD), this._textures.forEach((DD => {
                DD.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(DD, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return eD || (eD = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.LFD(uD / zD, pD / jD), this._engine.bindFramebuffer(eD, 0, uD, pD, this.forceFullscreenViewport)) : (this._scaleRatio.LFD(1, 1), this._engine.bindFramebuffer(eD, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(sD), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : UD.clearColor, UD._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), eD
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
            let DD;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.vG().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), DD = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", DD?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let DD = this._textureCache.length - 1; DD >= 0; DD--) this._textureCache[DD].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(DD) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = DD.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(DD) {
            let JD;
            if (DD = DD || this.BFD, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (JD = this._parentContainer.postProcesses.indexOf(this), JD > -1 && this._parentContainer.postProcesses.splice(JD, 1), this._parentContainer = null), JD = this._engine.postProcesses.indexOf(this), -1 !== JD && this._engine.postProcesses.splice(JD, 1), this.J9.notifyObservers(), DD) {
              if (DD.detachPostProcess(this), JD = DD._postProcesses.indexOf(this), 0 === JD && DD._postProcesses.length > 0) {
                const DD = this.BFD._getFirstPostProcess();
                DD && DD.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const DD = yD.b.Serialize(this),
              JD = this.getCamera() || this._scene && this._scene.activeCamera;
            return DD.customType = "BABYLON." + this.getClassName(), DD.cameraId = JD ? JD.id : null, DD.reusable = this._reusable, DD.textureType = this._textureType, DD.fragmentUrl = this._fragmentUrl, DD.parameters = this._parameters, DD.samplers = this._samplers, DD.uniformBuffers = this._uniformBuffers, DD.options = this._options, DD.defines = this._postProcessDefines, DD.textureFormat = this._textureFormat, DD.vertexUrl = this._vertexUrl, DD.indexParameters = this._indexParameters, DD
          }
          clone() {
            const JD = this.serialize();
            JD._engine = this._engine, JD.cameraId = null;
            const FD = DD.Parse(JD, this._scene, "");
            return FD ? (FD.onActivateObservable = this.onActivateObservable.clone(), FD.onSizeChangedObservable = this.onSizeChangedObservable.clone(), FD.onApplyObservable = this.onApplyObservable.clone(), FD.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), FD.onAfterRenderObservable = this.onAfterRenderObservable.clone(), FD._prePassEffectConfiguration = this._prePassEffectConfiguration, FD) : null
          }
          static Parse(DD, JD, FD) {
            const kD = (0, hD.b)(DD.customType);
            if (!kD || !kD._Parse) return null;
            const sD = JD ? JD.getCameraById(DD.cameraId) : null;
            return kD._Parse(DD, sD, JD, FD)
          }
          static _Parse(JD, FD, kD, sD) {
            return yD.b.Parse((() => new DD(JD.name, JD.fragmentUrl, JD.parameters, JD.samplers, JD.options, FD, JD.renderTargetSamplingMode, JD._engine, JD.reusable, JD.defines, JD.textureType, JD.vertexUrl, JD.indexParameters, !1, JD.textureFormat)), JD, kD, sD)
          }
        }, (() => {
          const FD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          JD = [(0, eD.I)()], UD = [(0, eD.I)()], xD = [(0, eD.I)()], dD = [(0, eD.I)()], uD = [(0, eD.I)()], tD = [(0, eD.n)()], rD = [(0, eD.I)()], BD = [(0, eD.I)()], LD = [(0, eD.I)()], fD = [(0, eD.I)()], nD = [(0, eD.I)()], qD = [(0, eD.I)()], ID = [(0, eD.I)()], cD = [(0, eD.I)()], CD = [(0, eD.I)("samples")], ZD = [(0, eD.I)()], (0, pD.h)(DD, null, UD, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: DD => "name" in DD,
              get: DD => DD.name
            },
            metadata: FD
          }, null, VD), (0, pD.h)(DD, null, LD, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: DD => "alphaMode" in DD,
              get: DD => DD.alphaMode
            },
            metadata: FD
          }, null, VD), (0, pD.h)(null, null, JD, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: DD => "uniqueId" in DD,
              get: DD => DD.uniqueId,
              set: (DD, JD) => {
                DD.uniqueId = JD
              }
            },
            metadata: FD
          }, bD, TD), (0, pD.h)(null, null, xD, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: DD => "width" in DD,
              get: DD => DD.width,
              set: (DD, JD) => {
                DD.width = JD
              }
            },
            metadata: FD
          }, iD, mD), (0, pD.h)(null, null, dD, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: DD => "height" in DD,
              get: DD => DD.height,
              set: (DD, JD) => {
                DD.height = JD
              }
            },
            metadata: FD
          }, KD, ED), (0, pD.h)(null, null, uD, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: DD => "renderTargetSamplingMode" in DD,
              get: DD => DD.renderTargetSamplingMode,
              set: (DD, JD) => {
                DD.renderTargetSamplingMode = JD
              }
            },
            metadata: FD
          }, YD, MD), (0, pD.h)(null, null, tD, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: DD => "clearColor" in DD,
              get: DD => DD.clearColor,
              set: (DD, JD) => {
                DD.clearColor = JD
              }
            },
            metadata: FD
          }, ND, aD), (0, pD.h)(null, null, rD, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: DD => "autoClear" in DD,
              get: DD => DD.autoClear,
              set: (DD, JD) => {
                DD.autoClear = JD
              }
            },
            metadata: FD
          }, RD, HD), (0, pD.h)(null, null, BD, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: DD => "forceAutoClearInAlphaMode" in DD,
              get: DD => DD.forceAutoClearInAlphaMode,
              set: (DD, JD) => {
                DD.forceAutoClearInAlphaMode = JD
              }
            },
            metadata: FD
          }, oD, gD), (0, pD.h)(null, null, fD, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: DD => "alphaConstants" in DD,
              get: DD => DD.alphaConstants,
              set: (DD, JD) => {
                DD.alphaConstants = JD
              }
            },
            metadata: FD
          }, vD, PD), (0, pD.h)(null, null, nD, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: DD => "enablePixelPerfectMode" in DD,
              get: DD => DD.enablePixelPerfectMode,
              set: (DD, JD) => {
                DD.enablePixelPerfectMode = JD
              }
            },
            metadata: FD
          }, lD, OD), (0, pD.h)(null, null, qD, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: DD => "forceFullscreenViewport" in DD,
              get: DD => DD.forceFullscreenViewport,
              set: (DD, JD) => {
                DD.forceFullscreenViewport = JD
              }
            },
            metadata: FD
          }, QD, XD), (0, pD.h)(null, null, ID, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: DD => "scaleMode" in DD,
              get: DD => DD.scaleMode,
              set: (DD, JD) => {
                DD.scaleMode = JD
              }
            },
            metadata: FD
          }, wD, WD), (0, pD.h)(null, null, cD, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: DD => "alwaysForcePOT" in DD,
              get: DD => DD.alwaysForcePOT,
              set: (DD, JD) => {
                DD.alwaysForcePOT = JD
              }
            },
            metadata: FD
          }, AD, DJ), (0, pD.h)(null, null, CD, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: DD => "_samples" in DD,
              get: DD => DD._samples,
              set: (DD, JD) => {
                DD._samples = JD
              }
            },
            metadata: FD
          }, JJ, FJ), (0, pD.h)(null, null, ZD, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: DD => "adaptScaleToCurrentViewport" in DD,
              get: DD => DD.adaptScaleToCurrentViewport,
              set: (DD, JD) => {
                DD.adaptScaleToCurrentViewport = JD
              }
            },
            metadata: FD
          }, kJ, sJ), FD && Object.defineProperty(DD, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: FD
          })
        })(), DD
      })(),
      LD = !1;

    function SD() {
      LD || (LD = !0, rD.e.prototype.setTextureFromPostProcess = function(DD, JD, FD) {
        let kD = null;
        JD && (JD._forcedOutputTexture ? kD = JD._forcedOutputTexture : JD._textures.data[JD._currentRenderTextureInd] && (kD = JD._textures.data[JD._currentRenderTextureInd])), this._bindTexture(DD, kD?.texture ?? null, FD)
      }, rD.e.prototype.setTextureFromPostProcessOutput = function(DD, JD, FD) {
        this._bindTexture(DD, JD?._outputTexture?.texture ?? null, FD)
      }, tD.d.prototype.setTextureFromPostProcess = function(DD, JD) {
        this._engine.setTextureFromPostProcess(this._samplers[DD], JD, DD)
      }, tD.d.prototype.setTextureFromPostProcessOutput = function(DD, JD) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[DD], JD, DD)
      }, (0, hD.c)("BABYLON.PostProcess", BD))
    }
    var fD = FD(43127),
      nD = FD(45703),
      qD = FD(43444),
      ID = FD(43429),
      cD = FD(43453),
      CD = FD(43287),
      ZD = FD(43177),
      VD = FD(43502);
    class bD {
      get renderList() {
        return this._renderList
      }
      set renderList(DD) {
        this._renderList !== DD && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), DD && (this._unObserveRenderList = (0, CD.i)(DD, this._renderListHasChanged)), this._renderList = DD)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(DD) {
        DD !== this._disableImageProcessing && (this._disableImageProcessing = DD, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(DD) {
        this._disableDepthPrePass = DD, this._renderingManager.disableDepthPrePass = DD
      }
      get name() {
        return this._name
      }
      set name(DD) {
        if (this._name !== DD) {
          if (this._name = DD, this._sceneUBOs)
            for (let DD = 0; DD < this._sceneUBOs.length; ++DD) this._sceneUBOs[DD].name = `Scene ubo #${DD} for ${this.name}`;
          if (this._scene)
            for (let DD = 0; DD < this._renderPassIds.length; ++DD) {
              const JD = this._renderPassIds[DD];
              this._engine._renderPassNames[JD] = `${this._name}#${DD}`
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
      setMaterialForRendering(DD, JD) {
        let FD;
        FD = Array.isArray(DD) ? DD : [DD];
        for (let kD = 0; kD < FD.length; ++kD)
          for (let DD = 0; DD < this.options.numPasses; ++DD) {
            let sD = FD[kD];
            FD[kD].fFD && (sD = FD[kD].nFD), sD.setMaterialForRenderPass(this._renderPassIds[DD], void 0 !== JD ? Array.isArray(JD) ? JD[DD] : JD : void 0)
          }
      }
      _freezeActiveMeshes(DD) {
        this._freezeActiveMeshesCancel = (0, ZD.e)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, DD)
            for (let DD = 0; DD < this._activeMeshes.length; DD++) this._activeMeshes.data[DD]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((DD, JD) => {
          this._freezeActiveMeshesCancel = null, JD ? (fD.b.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), DD && fD.b.Error(DD)) : (fD.b.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), DD && (fD.b.Error(DD), DD.stack && fD.b.Error(DD.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let DD = 0; DD < this._activeMeshes.length; DD++) this._activeMeshes.data[DD]._unFreeze();
        this._isFrozen = !1
      }
      constructor(DD, JD, FD) {
        this._unObserveRenderList = null, this._renderListHasChanged = (DD, JD) => {
          const FD = this._renderList ? this._renderList.length : 0;
          if (0 === JD && FD > 0 || 0 === FD)
            for (const kD of this._scene.meshes) kD._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new jD.e, this.onAfterRenderObservable = new jD.e, this.onBeforeRenderingManagerRenderObservable = new jD.e, this.onAfterRenderingManagerRenderObservable = new jD.e, this.onInitRenderingObservable = new jD.e, this.onFinishRenderingObservable = new jD.e, this.onFastPathRenderObservable = new jD.e, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new zD.h(256), this._activeBoundingBoxes = new zD.h(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = DD, this._scene = JD, this._engine = this._scene.vG(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...FD
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new cD.b(JD), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const DD of this._scene.lights) DD.getTypeID() === VD.c.LIGHTTYPEID_CLUSTERED_CONTAINER && DD.isSupported && DD._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let DD = 0; DD < this.options.numPasses; ++DD) this._engine.releaseRenderPassId(this._renderPassIds[DD]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let DD = 0; DD < this.options.numPasses; ++DD) this._renderPassIds[DD] = this._engine.createRenderPassId(`${this.name}#${DD}`)
      }
      _createSceneUBO(DD, JD) {
        const FD = this._scene.vG(),
          kD = new ID.b(FD, void 0, JD, DD, void 0, !1);
        return kD.addUniform("viewProjection", 16), JD && kD.addUniform("viewProjectionR", 16), kD.addUniform("view", 16), kD.addUniform("projection", 16), kD.addUniform("vEyePosition", 4), kD.addUniform("inverseProjection", 16), kD
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const DD = this._engine._currentRenderTarget,
          JD = !(!DD || !DD.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const DD = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${DD} for ${this.name}`, JD)), this._sceneUBOIsMultiview.push(JD)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== JD && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, JD), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = JD);
        const FD = this._sceneUBOs[this._currentSceneUBOIndex++];
        return FD.unbindEffect(), FD
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(DD) {
        this._refreshRate = DD, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(DD, JD) {
        this.prepareRenderList(), this.initRender(DD, JD);
        const FD = this._checkReadiness();
        return this.finishRender(), FD
      }
      prepareRenderList() {
        const DD = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let JD = 0; JD < this._waitingRenderList.length; JD++) {
              const FD = this._waitingRenderList[JD],
                kD = DD.getMeshById(FD);
              kD && this.renderList.push(kD)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const DD = this._scene.meshes;
          for (let JD = 0; JD < DD.length; JD++) {
            const FD = DD[JD];
            this.renderListPredicate(FD) && this.renderList.push(FD)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(DD, JD) {
        const FD = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), FD && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(FD.getViewMatrix(), FD.getProjectionMatrix(!0)), this._scene._activeCamera = FD, this._engine.setViewport(FD.rigParent ? FD.rigParent.viewport : FD.viewport, DD, JD)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const DD = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (DD.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), DD._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== DD.activeCamera && DD.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), DD.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FD = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[DD], this.onBeforeRenderObservable.notifyObservers(DD);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(DD);
        else {
          const JD = this._prepareRenderingManager(DD),
            FD = this._scene.getOutlineRenderer?.(),
            kD = FD?.enabled;
          FD && (FD.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(DD), this._renderingManager.render(this.customRenderFunction, JD, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(DD), FD && (FD.enabled = kD)
        }
        JD || this.onAfterRenderObservable.notifyObservers(DD), this._engine.currentRenderPassId = FD
      }
      _checkReadiness() {
        const DD = this._scene,
          JD = this._engine.currentRenderPassId;
        let FD = !0;
        DD.getViewMatrix() || DD.updateTransformMatrix();
        const kD = this.options.numPasses;
        for (let sD = 0; sD < kD && FD; sD++) {
          const JD = this.renderList ? this.renderList : DD.frameGraph ? DD.meshes : DD.getActiveMeshes().data,
            UD = this.renderList || DD.frameGraph ? JD.length : DD.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[sD], this.onBeforeRenderObservable.notifyObservers(sD);
          let xD = null,
            dD = UD;
          this.getCustomRenderList && (xD = this.getCustomRenderList(sD, JD, UD), xD && (dD = xD.length)), xD || (xD = JD), this.options.doNotChangeAspectRatio || DD.updateTransformMatrix(!0);
          for (let DD = 0; DD < dD && FD; ++DD) {
            const JD = xD[DD];
            if (!JD.isEnabled() || JD.isBlocked || !JD.isVisible || !JD.eZ) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(JD, this.refreshRate, !0)) {
                FD = !1;
                continue
              }
            } else if (!JD.isReady(!0)) {
              FD = !1;
              continue
            }
            let kD = JD._edgesRenderer,
              sD = JD.hasThinInstances;
            if (JD.fFD) {
              const DD = JD.nFD;
              DD.edgesShareWithInstances && DD._edgesRenderer?.isEnabled && (kD = DD._edgesRenderer, sD = !0)
            } else JD.qFD && JD.edgesShareWithInstances && (sD = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && kD?.isEnabled && (kD.isReady(sD) || (FD = !1))
          }
          if (this.renderParticles && DD.particlesEnabled) {
            const JD = this.particleSystemList || DD.VZ;
            for (const DD of JD) DD.isReady() || (FD = !1)
          }
          if (this.renderSprites && DD.spritesEnabled) {
            const JD = this.spriteManagerList || DD.spriteManagers;
            if (JD)
              for (const kD of JD) DD.activeCamera && 0 === (kD.layerMask & DD.activeCamera.layerMask) || kD.isReady && !kD.isReady() && (FD = !1)
          }
          this.onAfterRenderObservable.notifyObservers(sD), kD > 1 && (DD.incrementRenderId(), DD.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = JD, FD
      }
      _prepareRenderingManager() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FD = this._scene;
        let kD, sD, UD = null;
        const xD = this.renderList ? this.renderList : FD.frameGraph ? FD.meshes : FD.getActiveMeshes().data,
          dD = this.renderList || FD.frameGraph ? xD.length : FD.getActiveMeshes().length;
        if (this.getCustomRenderList && (UD = this.getCustomRenderList(DD, xD, dD)), UD) kD = UD.length, sD = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !JD && !this._engine.isWebGPU) return xD;
          this._defaultRenderListPrepared = !0, UD = xD, kD = dD, sD = !this.renderList || this.forceLayerMaskCheck
        }
        const uD = FD.activeCamera,
          pD = this.cameraForLOD ?? uD,
          zD = FD.getBoundingBoxRenderer?.();
        if (FD._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && zD) {
            zD.reset();
            for (let DD = 0; DD < this._activeBoundingBoxes.length; DD++) {
              const JD = this._activeBoundingBoxes.data[DD];
              zD.renderList.push(JD)
            }
          }
          return UD
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), zD && zD.reset(), this.renderMeshes) {
          const DD = FD.getRenderId(),
            JD = FD.getFrameId();
          for (let xD = 0; xD < kD; xD++) {
            const kD = UD[xD];
            if (kD && !kD.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(kD, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!kD.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let UD, xD;
              if (pD) {
                const DD = kD._internalAbstractMeshDataInfo._currentLOD.get(pD);
                DD && DD[1] === JD ? UD = DD[0] : (UD = FD.customLODSelector ? FD.customLODSelector(kD, pD) : kD.getLOD(pD), DD ? (DD[0] = UD, DD[1] = JD) : kD._internalAbstractMeshDataInfo._currentLOD.set(pD, [UD, JD]))
              } else UD = kD;
              if (!UD) continue;
              if (UD !== kD && 0 !== UD.billboardMode && UD.computeWorldMatrix(), UD._preActivateForIntermediateRendering(DD), xD = !(!sD || !uD) && 0 === (kD.layerMask & uD.layerMask), kD.isEnabled() && kD.isVisible && kD.eZ && !xD) {
                if (this._activeMeshes.push(kD), UD._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, UD !== kD && UD._activate(DD, !0), this.enableBoundingBoxRendering && zD && zD._preActiveMesh(kD), kD._activate(DD, !0) && kD.eZ.length) {
                  kD.fFD ? kD._internalAbstractMeshDataInfo._actAsRegularMesh && (UD = kD) : UD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, UD._internalAbstractMeshDataInfo._isActiveIntermediate = !0, FD._prepareSkeleton(UD);
                  for (let DD = 0; DD < UD.eZ.length; DD++) {
                    const JD = UD.eZ[DD];
                    this.enableBoundingBoxRendering && zD && zD._evaluateSubMesh(kD, JD), this._renderingManager.dispatch(JD, UD)
                  }
                }
                kD._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && zD && JD)
          for (let jD = 0; jD < zD.renderList.length; jD++) {
            const DD = zD.renderList.data[jD];
            this._activeBoundingBoxes.push(DD)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const DD = this.particleSystemList || FD.VZ;
          for (let JD = 0; JD < DD.length; JD++) {
            const FD = DD[JD],
              kD = FD.emitter;
            FD.isStarted() && kD && (!kD.position || kD.isEnabled()) && this._renderingManager.dispatchParticles(FD)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return UD
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(DD, JD, FD, kD)
      }
      setRenderingAutoClearDepthStencil(DD, JD) {
        let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          kD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(DD, JD, FD, kD), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const DD = new bD(this.name, this._scene, this.options);
        return this.renderList && (DD.renderList = this.renderList.slice(0)), DD
      }
      dispose() {
        const DD = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          JD = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let FD = 0; FD < JD; FD++) {
          const JD = DD[FD];
          JD && void 0 !== JD.getMaterialForRenderPass(this.renderPassId) && JD.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const FD of this._sceneUBOs) FD.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === bD.REFRESHRATE_RENDER_ONCE && (this.refreshRate = bD.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    bD.REFRESHRATE_RENDER_ONCE = 0, bD.REFRESHRATE_RENDER_ONEVERYFRAME = 1, bD.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var TD = FD(43163);
    class iD extends nD.g {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(DD) {
        this._objectRenderer.renderListPredicate = DD
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(DD) {
        this._objectRenderer.renderList = DD
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(DD) {
        this._objectRenderer.particleSystemList = DD
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(DD) {
        this._objectRenderer.getCustomRenderList = DD
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(DD) {
        this._objectRenderer.renderParticles = DD
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(DD) {
        this._objectRenderer.renderSprites = DD
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(DD) {
        this._objectRenderer.enableBoundingBoxRendering = DD
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(DD) {
        this._objectRenderer.enableOutlineRendering = DD
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(DD) {
        this._objectRenderer.forceLayerMaskCheck = DD
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(DD) {
        this._objectRenderer.activeCamera = DD
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(DD) {
        this._objectRenderer.cameraForLOD = DD
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(DD) {
        this._objectRenderer.disableImageProcessing = DD
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(DD) {
        this._objectRenderer.customIsReadyFunction = DD
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(DD) {
        this._objectRenderer.customRenderFunction = DD
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(DD) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(DD)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(DD) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(DD)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(DD) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(DD)
      }
      set onClear(DD) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(DD)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(DD) {
        this._objectRenderer._waitingRenderList = DD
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
      setMaterialForRendering(DD, JD) {
        this._objectRenderer.setMaterialForRendering(DD, JD)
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
      set boundingBoxSize(DD) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(DD)) return;
        this._boundingBoxSize = DD;
        const JD = this.pW();
        JD && JD.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(DD, JD, FD) {
        let kD, UD, xD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          dD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          uD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          pD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          zD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : nD.g.TRILINEAR_SAMPLINGMODE,
          tD = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          eD = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          yD = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          hD = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          rD = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          GD = arguments.length > 13 ? arguments[13] : void 0,
          BD = arguments.length > 14 ? arguments[14] : void 0,
          LD = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          SD = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          qD = !0,
          ID = !1;
        if ("object" === typeof xD) {
          const DD = xD;
          xD = !!DD.generateMipMaps, dD = DD.doNotChangeAspectRatio ?? !0, uD = DD.type ?? 0, pD = !!DD.isCube, zD = DD.samplingMode ?? nD.g.TRILINEAR_SAMPLINGMODE, tD = DD.generateDepthBuffer ?? !0, eD = !!DD.generateStencilBuffer, yD = !!DD.isMulti, hD = DD.format ?? 5, rD = !!DD.delayAllocation, GD = DD.samples, BD = DD.creationFlags, LD = !!DD.noColorAttachment, SD = !!DD.useSRGBBuffer, kD = DD.colorAttachment, qD = DD.gammaSpace ?? qD, UD = DD.existingObjectRenderer, ID = !!DD.enableClusteredLights
        }
        if (super(null, FD, !xD, void 0, zD, void 0, void 0, void 0, void 0, hD), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new jD.e, this.onAfterUnbindObservable = new jD.e, this.onClearObservable = new jD.e, this.onResizeObservable = new jD.e, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = sD.l.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(FD = this.pW())) return;
        const cD = this.pW().vG();
        this._gammaSpace = qD, this._coordinatesMode = nD.g.PROJECTION_MODE, this.name = DD, this.isRenderTarget = !0, this._initialSizeParameter = JD, this._dontDisposeObjectRenderer = !!UD, this._processSizeParameter(JD), this._objectRenderer = UD ?? new bD(DD, FD, {
          numPasses: pD ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: dD,
          enableClusteredLights: ID
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const DD = this._scene;
          if (!this._disableEngineStages)
            for (const JD of DD._beforeRenderTargetClearStage) JD.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(cD) : this.skipInitialClear || cD.clear(this.clearColor ?? DD.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || DD.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const JD of DD._beforeRenderTargetDrawStage) JD.action(this, this._currentFaceIndex, this._currentLayer);
          cD._debugPushGroup && cD._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (cD._debugPopGroup && cD._debugPopGroup(), !this._disableEngineStages)
            for (const JD of this._scene._afterRenderTargetDrawStage) JD.action(this, this._currentFaceIndex, this._currentLayer);
          const DD = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const JD of this._scene._afterRenderTargetPostProcessStage) JD.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = DD), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), cD) : fD.b.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(cD) : this.skipInitialClear || cD.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = cD.onResizeObservable.add((() => {})), this._generateMipMaps = !!xD, this._doNotChangeAspectRatio = dD, yD || (this._renderTargetOptions = {
          generateMipMaps: xD,
          type: uD,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: tD,
          generateStencilBuffer: eD,
          samples: GD,
          creationFlags: BD,
          noColorAttachment: LD,
          useSRGBBuffer: SD,
          colorAttachment: kD,
          label: this.name
        }, this.samplingMode === nD.g.NEAREST_SAMPLINGMODE && (this.wrapU = nD.g.CLAMP_ADDRESSMODE, this.wrapV = nD.g.CLAMP_ADDRESSMODE), rD || (pD ? (this._renderTarget = FD.vG().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = nD.g.INVCUBIC_MODE, this._textureMatrix = sD.c.Identity()) : this._renderTarget = FD.vG().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== GD && (this.samples = GD)))
      }
      createDepthStencilTexture() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          UD = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(DD, JD, FD, kD, sD, UD)
      }
      _processSizeParameter(DD) {
        if (DD.ratio) {
          this._sizeRatio = DD.ratio;
          const JD = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(JD.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(JD.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = DD
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(DD) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(DD))
      }
      addPostProcess(DD) {
        if (!this._postProcessManager) {
          const DD = this.pW();
          if (!DD) return;
          this._postProcessManager = new qD.b(DD), this._postProcesses = new Array
        }
        this._postProcesses.push(DD), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (DD)
            for (const DD of this._postProcesses) DD.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(DD) {
        if (!this._postProcesses) return;
        const JD = this._postProcesses.indexOf(DD); - 1 !== JD && (this._postProcesses.splice(JD, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(DD) {
        this._objectRenderer.refreshRate = DD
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
        const DD = this._size.layers;
        if (DD) return DD;
        const JD = this._size.depth;
        return JD || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(DD) {
        const JD = Math.max(1, this.getRenderSize() * DD);
        this.resize(JD)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(DD) {
        const JD = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const FD = this.pW();
        FD && (this._processSizeParameter(DD), this._renderTarget = JD ? FD.vG().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : FD.vG().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(DD, JD)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => FD(56054))).then((DD => this._dumpTools = DD))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const DD = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), DD
      }
      _render() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FD = this.pW();
        if (!FD) return;
        void 0 !== this.useCameraPostProcesses && (DD = this.useCameraPostProcesses);
        const kD = FD.vG();
        if (kD._debugPushGroup && kD._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let sD = 0; sD < 6; sD++) this._renderToTarget(sD, DD, JD), FD.incrementRenderId(), FD.resetCachedMaterial();
          else this._renderToTarget(0, DD, JD);
        else
          for (let sD = 0; sD < this.getRenderLayers(); sD++) this._renderToTarget(0, DD, JD, sD), FD.incrementRenderId(), FD.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), kD._debugPopGroup && kD._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(DD, JD) {
        const FD = DD * JD,
          sD = (0, kD.n)(FD + 16384 / (128 + FD));
        return Math.min((0, kD.b)(DD), sD)
      }
      _bindFrameBuffer() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FD = this.pW();
        if (!FD) return;
        const kD = FD.vG();
        this._renderTarget && kD.bindFramebuffer(this._renderTarget, this.isCube ? DD : void 0, void 0, void 0, this.ignoreCameraViewport, 0, JD)
      }
      _unbindFrameBuffer(DD, JD) {
        this._renderTarget && DD.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(JD)
        }))
      }
      _prepareFrame(DD, JD, FD, kD) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(JD, FD) : kD && DD.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(JD, FD)
      }
      _renderToTarget(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sD = this.pW();
        if (!sD) return;
        const UD = sD.vG();
        this._currentFaceIndex = DD, this._currentLayer = kD, this._currentUseCameraPostProcess = JD, this._currentDumpForDebug = FD, this._prepareFrame(sD, DD, kD, JD), this._objectRenderer.render(DD + kD, !0), this._unbindFrameBuffer(UD, DD), this._texture && this.isCube && 5 === DD && UD.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(DD, JD, FD, kD)
      }
      setRenderingAutoClearDepthStencil(DD, JD) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(DD, JD)
      }
      clone() {
        const DD = this.getSize(),
          JD = new iD(this.name, DD, this.pW(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return JD.hasAlpha = this.hasAlpha, JD.level = this.level, JD.coordinatesMode = this.coordinatesMode, this.renderList && (JD.renderList = this.renderList.slice(0)), JD
      }
      serialize() {
        if (!this.name) return null;
        const DD = super.serialize();
        if (DD.renderTargetSize = this.getRenderSize(), DD.renderList = [], this.renderList)
          for (let JD = 0; JD < this.renderList.length; JD++) DD.renderList.push(this.renderList[JD].id);
        return DD
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.pW().vG().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const DD = this.pW();
        if (!DD) return;
        let JD = DD.customRenderTargets.indexOf(this);
        JD >= 0 && DD.customRenderTargets.splice(JD, 1);
        for (const FD of DD.cameras) JD = FD.customRenderTargets.indexOf(this), JD >= 0 && FD.customRenderTargets.splice(JD, 1);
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
    iD.REFRESHRATE_RENDER_ONCE = bD.REFRESHRATE_RENDER_ONCE, iD.REFRESHRATE_RENDER_ONEVERYFRAME = bD.REFRESHRATE_RENDER_ONEVERYFRAME, iD.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = bD.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(iD.prototype, "noPrePassRenderer") || Object.defineProperty(iD.prototype, "noPrePassRenderer", (0, TD.d)("RenderTargetTexture", "noPrePassRenderer"));
    var mD = FD(43115);
    class KD extends GD.c {
      _gatherImports(DD, JD) {
        DD ? (this._webGPUReady = !0, JD.push(Promise.all([FD.e(415).then((() => FD(67128)))]))) : JD.push(Promise.all([FD.e(416).then((() => FD(67133)))])), super._gatherImports(DD, JD)
      }
      constructor(DD) {
        let JD = arguments.length > 2 ? arguments[2] : void 0;
        const FD = {
          name: DD,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || mD.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: KD.FragmentUrl,
          ...JD
        };
        FD.engine || (FD.engine = mD.d.LastCreatedEngine), super(FD)
      }
    }
    KD.FragmentUrl = "pass";
    class ED extends GD.c {
      _gatherImports(DD, JD) {
        DD ? (this._webGPUReady = !0, JD.push(Promise.all([FD.e(417).then((() => FD(67137)))]))) : JD.push(Promise.all([FD.e(418).then((() => FD(67146)))])), super._gatherImports(DD, JD)
      }
      constructor(DD) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: DD,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || mD.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: ED.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(DD) {
        if (!(DD < 0 || DD > 5)) switch (this._face = DD, this._face) {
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
    ED.FragmentUrl = "passCube";
    (() => {
      var DD;
      let JD, FD = BD,
        kD = [];
      DD = class extends FD {
        get face() {
          return this._effectWrapper.face
        }
        set face(DD) {
          this._effectWrapper.face = DD
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(DD, JD) {
          let FD = arguments.length > 4 ? arguments[4] : void 0;
          const sD = {
            size: "number" === typeof JD ? JD : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: FD,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...JD
          };
          super(DD, KD.FragmentUrl, {
            effectWrapper: "number" !== typeof JD && JD.effectWrapper ? void 0 : new ED(DD, FD, sD),
            ...sD
          }), (0, pD.l)(this, kD)
        }
        static _Parse(JD, FD, kD, sD) {
          return yD.b.Parse((() => new DD(JD.name, JD.options, FD, JD.renderTargetSamplingMode, JD._engine, JD.reusable)), JD, kD, sD)
        }
      }, (() => {
        const sD = "function" === typeof Symbol && Symbol.metadata ? Object.create(FD[Symbol.metadata] ?? null) : void 0;
        JD = [(0, eD.I)()], (0, pD.h)(DD, null, JD, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: DD => "face" in DD,
            get: DD => DD.face
          },
          metadata: sD
        }, null, kD), sD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sD
        })
      })()
    })();
    var YD = FD(43370);
    YD.g, YD.c;
    FD(56054);
    var MD = FD(43364);
    const ND = "image/png",
      aD = [134, 22, 135, 150, 246, 214, 150, 54];

    function RD(DD) {
      const JD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
      let FD = 0;
      for (let xD = 0; xD < aD.length; xD++)
        if (JD.getUint8(FD++) !== aD[xD]) return fD.b.Error("Not a babylon environment map"), null;
      let kD, sD = "";
      for (; kD = JD.getUint8(FD++);) sD += String.fromCharCode(kD);
      let UD = JSON.parse(sD);
      return UD = HD(UD), UD.binaryDataPosition = FD, UD.specular && (UD.specular.lodGenerationScale = UD.specular.lodGenerationScale || .8), UD
    }

    function HD(DD) {
      if (DD.version > 2) throw new Error(`Unsupported babylon environment map version "${DD.version}". Latest supported version is "2".`);
      return 2 === DD.version ? DD : DD = {
        ...DD,
        version: 2,
        imageType: ND
      }
    }

    function oD(DD, JD) {
      const FD = (JD = HD(JD)).specular;
      let kD = Math.log2(JD.width);
      if (kD = Math.round(kD) + 1, FD.mipmaps.length !== 6 * kD) throw new Error(`Unsupported specular mipmaps number "${FD.mipmaps.length}"`);
      const sD = new Array(kD);
      for (let UD = 0; UD < kD; UD++) {
        sD[UD] = new Array(6);
        for (let kD = 0; kD < 6; kD++) {
          const xD = FD.mipmaps[6 * UD + kD];
          sD[UD][kD] = new Uint8Array(DD.buffer, DD.byteOffset + JD.binaryDataPosition + xD.position, xD.length)
        }
      }
      return sD
    }

    function gD(DD, JD) {
      JD = HD(JD);
      const FD = new Array(6),
        kD = JD.irradiance?.irradianceTexture;
      if (kD) {
        if (6 !== kD.faces.length) throw new Error(`Incorrect irradiance texture faces number "${kD.faces.length}"`);
        for (let sD = 0; sD < 6; sD++) {
          const UD = kD.faces[sD];
          FD[sD] = new Uint8Array(DD.buffer, DD.byteOffset + JD.binaryDataPosition + UD.position, UD.length)
        }
      }
      return FD
    }

    function vD(DD, JD, FD) {
      const kD = (FD = HD(FD)).specular;
      if (!kD) return Promise.resolve([]);
      DD._lodGenerationScale = kD.lodGenerationScale;
      const UD = [],
        xD = oD(JD, FD);
      UD.push(lD(DD, xD, FD.imageType));
      const dD = FD.irradiance?.irradianceTexture;
      if (dD) {
        const kD = gD(JD, FD);
        let xD = null;
        FD.irradiance?.irradianceTexture?.dominantDirection && (xD = sD.l.FromArray(FD.irradiance.irradianceTexture.dominantDirection)), UD.push(OD(DD, kD, dD.size, FD.imageType, xD))
      }
      return Promise.all(UD)
    }
    async function PD(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD) {
      return await new Promise(((jD, tD) => {
        if (FD) {
          const FD = JD.createTexture(null, !0, !0, null, 1, null, (DD => {
            tD(DD)
          }), DD);
          kD?.onEffectCreatedObservable.addOnce((dD => {
            dD.executeWhenCompiled((() => {
              kD.externalTextureSamplerBinding = !0, kD.onApply = kD => {
                kD._bindTexture("textureSampler", FD), kD.setFloat2("scale", 1, JD._features.needsInvertingBitmap && DD instanceof ImageBitmap ? -1 : 1)
              }, JD.scenes.length && (JD.scenes[0].postProcessManager.directRender([kD], pD, !0, UD, xD), JD.restoreDefaultFramebuffer(), FD.dispose(), URL.revokeObjectURL(sD), jD())
            }))
          }))
        } else {
          if (JD._uploadImageToTexture(zD, DD, UD, xD), dD) {
            const FD = uD[xD];
            FD && JD._uploadImageToTexture(FD._texture, DD, UD, 0)
          }
          jD()
        }
      }))
    }
    async function lD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ND;
      const kD = DD.vG();
      DD.format = 5, DD.type = 0, DD.generateMipMaps = !0, DD._cachedAnisotropicFilteringLevel = null, kD.updateTextureSamplingMode(3, DD), await QD(DD, JD, !0, FD), DD.isReady = !0
    }
    async function OD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ND,
        sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const UD = DD.vG(),
        xD = new dD.b(UD, 5),
        pD = new uD.e(UD, xD);
      DD._irradianceTexture = pD, pD._dominantDirection = sD, xD.isCube = !0, xD.format = 5, xD.type = 0, xD.generateMipMaps = !0, xD._cachedAnisotropicFilteringLevel = null, xD.generateMipMaps = !0, xD.width = FD, xD.height = FD, UD.updateTextureSamplingMode(3, xD), await QD(xD, [JD], !1, kD), UD.generateMipMapsForCubemap(xD), xD.isReady = !0
    }
    async function QD(DD, JD, sD) {
      let xD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ND;
      if (!(0, kD.g)(DD.width)) throw new Error("Texture size must be a power of two");
      const pD = (0, UD.i)(DD.width) + 1,
        zD = DD.vG();
      let jD = !1,
        tD = !1,
        eD = null,
        yD = null,
        hD = null;
      const rD = zD.getCaps();
      rD.textureLOD ? zD._features.supportRenderAndCopyToLodForFloatTextures ? rD.textureHalfFloatRender && rD.textureHalfFloatLinearFiltering ? (jD = !0, DD.type = 2) : rD.textureFloatRender && rD.textureFloatLinearFiltering && (jD = !0, DD.type = 1) : jD = !1 : (jD = !1, tD = sD);
      let GD = 0;
      if (jD) zD.isWebGPU ? (GD = 1, await FD.e(396).then((() => FD(67051)))) : await FD.e(386).then((() => FD(67059))), eD = new BD("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, zD, !1, void 0, DD.type, void 0, null, !1, void 0, GD), DD._isRGBD = !1, DD.invertY = !1, yD = zD.createRenderTargetCubeTexture(DD.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: DD.type,
        format: 5
      });
      else if (DD._isRGBD = !0, DD.invertY = !0, tD) {
        const JD = 3;
        hD = {};
        const FD = DD._lodGenerationScale,
          kD = DD._lodGenerationOffset;
        for (let sD = 0; sD < JD; sD++) {
          const UD = (pD - 1) * FD + kD,
            xD = kD + (UD - kD) * (1 - sD / (JD - 1)),
            jD = Math.round(Math.min(Math.max(xD, 0), UD)),
            tD = new dD.b(zD, 2);
          tD.isCube = !0, tD.invertY = !0, tD.generateMipMaps = !1, zD.updateTextureSamplingMode(2, tD);
          const eD = new uD.e(null);
          switch (eD._isCube = !0, eD._texture = tD, hD[jD] = eD, sD) {
            case 0:
              DD._lodTextureLow = eD;
              break;
            case 1:
              DD._lodTextureMid = eD;
              break;
            case 2:
              DD._lodTextureHigh = eD
          }
        }
      }
      const LD = [];
      for (let FD = 0; FD < JD.length; FD++)
        for (let kD = 0; kD < 6; kD++) {
          const sD = JD[FD][kD],
            UD = (0, MD.l)(sD),
            dD = new Blob([UD], {
              type: xD
            }),
            uD = URL.createObjectURL(dD);
          let pD;
          if (zD._features.forceBitmapOverHTMLImageElement) pD = zD.createImageBitmap(dD, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async JD => await PD(JD, zD, jD, eD, uD, kD, FD, tD, hD, yD, DD)));
          else {
            const JD = new Image;
            JD.src = uD, pD = new Promise(((sD, UD) => {
              JD.onload = () => {
                PD(JD, zD, jD, eD, uD, kD, FD, tD, hD, yD, DD).then((() => sD())).catch((DD => {
                  UD(DD)
                }))
              }, JD.onerror = DD => {
                UD(DD)
              }
            }))
          }
          LD.push(pD)
        }
      if (await Promise.all(LD), JD.length < pD) {
        let FD;
        const kD = Math.pow(2, pD - 1 - JD.length),
          sD = kD * kD * 4;
        switch (DD.type) {
          case 0:
            FD = new Uint8Array(sD);
            break;
          case 2:
            FD = new Uint16Array(sD);
            break;
          case 1:
            FD = new Float32Array(sD)
        }
        for (let UD = JD.length; UD < pD; UD++)
          for (let JD = 0; JD < 6; JD++) zD._uploadArrayBufferViewToTexture(yD?.texture || DD, FD, JD, UD)
      }
      if (yD) {
        const JD = DD._irradianceTexture;
        DD._irradianceTexture = null, zD._releaseTexture(DD), yD._swapAndDie(DD), DD._irradianceTexture = JD
      }
      eD && eD.dispose(), tD && (DD._lodTextureHigh && DD._lodTextureHigh._texture && (DD._lodTextureHigh._texture.isReady = !0), DD._lodTextureMid && DD._lodTextureMid._texture && (DD._lodTextureMid._texture.isReady = !0), DD._lodTextureLow && DD._lodTextureLow._texture && (DD._lodTextureLow._texture.isReady = !0))
    }

    function XD(DD, JD) {
      const FD = (JD = HD(JD)).irradiance;
      if (!FD) return;
      const kD = new xD.c;
      sD.l.FromArrayToRef(FD.x, 0, kD.x), sD.l.FromArrayToRef(FD.y, 0, kD.y), sD.l.FromArrayToRef(FD.z, 0, kD.z), sD.l.FromArrayToRef(FD.xx, 0, kD.xx), sD.l.FromArrayToRef(FD.yy, 0, kD.yy), sD.l.FromArrayToRef(FD.zz, 0, kD.zz), sD.l.FromArrayToRef(FD.yz, 0, kD.yz), sD.l.FromArrayToRef(FD.zx, 0, kD.zx), sD.l.FromArrayToRef(FD.xy, 0, kD.xy), DD._sphericalPolynomial = kD
    }
    var wD = FD(56019);
    let WD = !1;
    class AD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(DD, JD, FD, kD, sD) {
        if (Array.isArray(DD)) return;
        const UD = RD(DD);
        if (UD) {
          JD.width = UD.width, JD.height = UD.width;
          try {
            WD || (WD = !0, uD.e.prototype._sphericalPolynomialTargetSize = 0, uD.e.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(uD.e.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = wD.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((DD => {
                    this._texture._sphericalPolynomial = DD, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(DD) {
                this._texture && (this._texture._sphericalPolynomial = DD)
              },
              enumerable: !0,
              configurable: !0
            })), XD(JD, UD), vD(JD, DD, UD).then((() => {
              JD.isReady = !0, JD.onLoadedObservable.notifyObservers(JD), JD.onLoadedObservable.clear(), kD && kD()
            }), (DD => {
              sD?.("Can not upload environment levels", DD)
            }))
          } catch (xD) {
            sD?.("Can not upload environment file", xD)
          }
        } else sD && sD("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  56049: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => pD,
      c: () => zD
    });
    var kD = FD(43442),
      sD = FD(43532),
      UD = FD(43112),
      xD = FD(43122),
      dD = FD(43623);
    const uD = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class pD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uD;
        this._fullscreenViewport = new sD.c(0, 0, 1, 1);
        const FD = JD.positions ?? uD.positions,
          UD = JD.indices ?? uD.indices;
        this.engine = DD, this._vertexBuffers = {
          [kD.k.PositionKind]: new kD.k(DD, FD, kD.k.PositionKind, !1, !1, 2)
        }, this._indexBuffer = DD.createIndexBuffer(UD), this._indexBufferLength = UD.length, this._onContextRestoredObserver = DD.IFD.add((() => {
          this._indexBuffer = DD.createIndexBuffer(UD);
          for (const DD in this._vertexBuffers) {
            this._vertexBuffers[DD]._rebuild()
          }
        }))
      }
      setViewport() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(DD)
      }
      bindBuffers(DD) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, DD)
      }
      applyEffectWrapper(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = JD, this.engine.stencilState.stencilTest = FD, this.engine.enableEffect(DD.drawWrapper), this.bindBuffers(DD.effect), DD.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(DD) {
        return void 0 !== DD.renderTarget
      }
      render(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!DD.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const FD = null === JD ? null : this._isRenderTargetTexture(JD) ? JD.renderTarget : JD;
        FD && this.engine.bindFramebuffer(FD), this.applyEffectWrapper(DD), this.draw(), FD && this.engine.unBindFramebuffer(FD), this.restoreStates()
      }
      dispose() {
        const DD = this._vertexBuffers[kD.k.PositionKind];
        DD && (DD.dispose(), delete this._vertexBuffers[kD.k.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.IFD.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class zD {
      static RegisterShaderCodeProcessing(DD, JD) {
        JD ? zD._CustomShaderCodeProcessing[DD ?? ""] = JD : delete zD._CustomShaderCodeProcessing[DD ?? ""]
      }
      static _GetShaderCodeProcessing(DD) {
        return zD._CustomShaderCodeProcessing[DD] ?? zD._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(DD) {
        this.options.name = DD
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
      set effect(DD) {
        this._drawWrapper.effect = DD
      }
      constructor(DD) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new UD.e(void 0, !0), this.onApplyObservable = new UD.e, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...DD,
          name: DD.name || "effectWrapper",
          engine: DD.engine,
          uniforms: DD.uniforms || DD.uniformNames || [],
          uniformNames: void 0,
          samplers: DD.samplers || DD.samplerNames || [],
          samplerNames: void 0,
          attributeNames: DD.attributeNames || ["position"],
          uniformBuffers: DD.uniformBuffers || [],
          defines: DD.defines || "",
          useShaderStore: DD.useShaderStore || !1,
          vertexUrl: DD.vertexUrl || DD.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: DD.fragmentShader || "pass",
          indexParameters: DD.indexParameters,
          blockCompilation: DD.blockCompilation || !1,
          shaderLanguage: DD.shaderLanguage || 0,
          onCompiled: DD.onCompiled || void 0,
          extraInitializations: DD.extraInitializations || void 0,
          extraInitializationsAsync: DD.extraInitializationsAsync || void 0,
          useAsPostProcess: DD.useAsPostProcess ?? !1,
          allowEmptySourceTexture: DD.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), DD.vertexUrl || DD.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.IFD.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new dD.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const JD = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, JD, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          kD = arguments.length > 2 ? arguments[2] : void 0,
          sD = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, sD && this._importPromises.push(...sD);
        const UD = this.options.engine.isWebGPU && !zD.ForceGLSL;
        this._gatherImports(UD, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(UD && this._webGPUReady ? FD.e(407).then((() => FD(67066))) : FD.e(408).then((() => FD(67068)))), void 0 !== kD && kD(UD, this._importPromises), UD && this._webGPUReady && (this.options.shaderLanguage = 1), DD || this.updateEffect(JD)
      }
      updateEffect() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kD = arguments.length > 3 ? arguments[3] : void 0,
          sD = arguments.length > 4 ? arguments[4] : void 0,
          UD = arguments.length > 5 ? arguments[5] : void 0,
          dD = arguments.length > 6 ? arguments[6] : void 0,
          uD = arguments.length > 7 ? arguments[7] : void 0;
        const pD = zD._GetShaderCodeProcessing(this.name);
        if (pD?.defineCustomBindings) {
          const kD = JD?.slice() ?? [];
          kD.push(...this.options.uniforms);
          const sD = FD?.slice() ?? [];
          sD.push(...this.options.samplers), DD = pD.defineCustomBindings(this.name, DD, kD, sD), JD = kD, FD = sD
        }
        this.options.defines = DD || "";
        const jD = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let tD;
        tD = this.options.extraInitializationsAsync ? async () => {
          await (jD?.()), await this.options.extraInitializationsAsync()
        }: jD, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: dD ?? this._shaderPath.vertex,
          fragment: uD ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: JD || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: FD || this.options.samplers,
          defines: null !== DD ? DD : "",
          fallbacks: null,
          onCompiled: sD ?? this.options.onCompiled,
          onError: UD ?? null,
          indexParameters: kD || this.options.indexParameters,
          processCodeAfterIncludes: pD?.processCodeAfterIncludes ? (DD, JD) => pD.processCodeAfterIncludes(this.name, DD, JD) : null,
          processFinalCode: pD?.processFinalCode ? (DD, JD) => pD.processFinalCode(this.name, DD, JD) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: tD
        }, this.options.engine) : this._drawWrapper.effect = new xD.d(this._shaderPath, this.options.attributeNames, JD || this.options.uniforms, FD || this.options.samplerNames, this.options.engine, DD, void 0, sD || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, tD), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !DD && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), zD._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.vG().IFD.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    zD.ForceGLSL = !1, zD._CustomShaderCodeProcessing = {}
  },
  56019: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD
    });
    var kD = FD(43276),
      sD = FD(43292),
      UD = FD(43271),
      xD = FD(43283),
      dD = FD(43340);
    class uD {
      constructor(DD, JD, FD, kD) {
        this.name = DD, this.worldAxisForNormal = JD, this.worldAxisForFileX = FD, this.worldAxisForFileY = kD
      }
    }
    class pD {
      static _NearestPow2Floor(DD) {
        return DD <= 1 ? 1 : 1 << Math.floor(Math.log2(DD))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(DD) {
        if (!DD.isCube) return null;
        DD.pW()?.vG().flushFramebuffer();
        const JD = DD.getSize().width,
          FD = DD._sphericalPolynomialTargetSize,
          kD = FD > 0 ? this._NearestPow2Floor(FD) : 0,
          sD = !DD.noMipmap && !0 === DD._texture?.generateMipMaps,
          UD = kD > 0 && kD < JD && sD,
          xD = UD ? Math.max(0, Math.round(Math.log2(JD / kD))) : 0,
          dD = UD ? Math.max(1, Math.floor(JD / Math.pow(2, xD))) : JD,
          uD = DD.readPixels(0, xD, void 0, !1),
          pD = DD.readPixels(1, xD, void 0, !1);
        let zD, jD;
        DD.isRenderTarget ? (zD = DD.readPixels(3, xD, void 0, !1), jD = DD.readPixels(2, xD, void 0, !1)) : (zD = DD.readPixels(2, xD, void 0, !1), jD = DD.readPixels(3, xD, void 0, !1));
        const tD = DD.readPixels(4, xD, void 0, !1),
          eD = DD.readPixels(5, xD, void 0, !1),
          yD = DD.gammaSpace,
          hD = kD > 0 && kD < JD && !UD;
        return new Promise((DD => {
          Promise.all([pD, uD, zD, jD, tD, eD]).then((FD => {
            let [sD, UD, xD, uD, pD, zD] = FD, jD = dD;
            if (hD) {
              const DD = 4;
              sD = this._DownsampleFace(sD, JD, kD, DD), UD = this._DownsampleFace(UD, JD, kD, DD), xD = this._DownsampleFace(xD, JD, kD, DD), uD = this._DownsampleFace(uD, JD, kD, DD), pD = this._DownsampleFace(pD, JD, kD, DD), zD = this._DownsampleFace(zD, JD, kD, DD), jD = kD
            }
            const tD = {
              size: jD,
              right: UD,
              left: sD,
              up: xD,
              down: uD,
              front: pD,
              back: zD,
              format: 5,
              type: sD instanceof Float32Array ? 1 : 0,
              gammaSpace: yD
            };
            DD(this.ConvertCubeMapToSphericalPolynomial(tD))
          }))
        }))
      }
      static _AreaElement(DD, JD) {
        return Math.atan2(DD * JD, Math.sqrt(DD * DD + JD * JD + 1))
      }
      static _DownsampleFace(DD, JD, FD, kD) {
        const sD = DD instanceof Float32Array ? DD : Float32Array.from(DD),
          UD = FD * FD * kD,
          xD = new Float32Array(UD),
          dD = JD / FD,
          uD = 1 / (dD * dD);
        for (let zD = 0; zD < FD; zD++) {
          const DD = Math.floor(zD * dD),
            UD = Math.floor((zD + 1) * dD);
          for (let pD = 0; pD < FD; pD++) {
            const jD = Math.floor(pD * dD),
              tD = Math.floor((pD + 1) * dD),
              eD = (zD * FD + pD) * kD;
            for (let FD = 0; FD < kD; FD++) {
              let dD = 0;
              for (let xD = DD; xD < UD; xD++)
                for (let DD = jD; DD < tD; DD++) dD += sD[(xD * JD + DD) * kD + FD];
              xD[eD + FD] = dD * uD
            }
          }
        }
        if (DD instanceof Float32Array) return xD;
        const pD = new(0, DD.constructor)(UD);
        for (let zD = 0; zD < UD; zD++) pD[zD] = xD[zD] + .5 | 0;
        return pD
      }
      static ConvertCubeMapToSphericalPolynomial(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FD = JD > 0 ? this._NearestPow2Floor(JD) : 0;
        if (FD > 0 && DD.size > FD) {
          const JD = 5 === DD.format ? 4 : 3,
            kD = ["right", "left", "up", "down", "front", "back"],
            sD = {};
          for (const UD of kD) sD[UD] = this._DownsampleFace(DD[UD], DD.size, FD, JD);
          DD = {
            ...DD,
            ...sD,
            size: FD
          }
        }
        const kD = new UD.b;
        let uD = 0;
        const pD = 2 / DD.size,
          zD = pD,
          jD = .5 * pD,
          tD = jD - 1;
        for (let UD = 0; UD < 6; UD++) {
          const JD = this._FileFaces[UD],
            FD = DD[JD.name];
          let eD = tD;
          const yD = 5 === DD.format ? 4 : 3;
          for (let UD = 0; UD < DD.size; UD++) {
            let hD = tD;
            for (let zD = 0; zD < DD.size; zD++) {
              const tD = JD.worldAxisForFileX.scale(hD).add(JD.worldAxisForFileY.scale(eD)).add(JD.worldAxisForNormal);
              tD.normalize();
              const rD = this._AreaElement(hD - jD, eD - jD) - this._AreaElement(hD - jD, eD + jD) - this._AreaElement(hD + jD, eD - jD) + this._AreaElement(hD + jD, eD + jD);
              let GD = FD[UD * DD.size * yD + zD * yD + 0],
                BD = FD[UD * DD.size * yD + zD * yD + 1],
                LD = FD[UD * DD.size * yD + zD * yD + 2];
              isNaN(GD) && (GD = 0), isNaN(BD) && (BD = 0), isNaN(LD) && (LD = 0), 0 === DD.type && (GD /= 255, BD /= 255, LD /= 255), DD.gammaSpace && (GD = Math.pow((0, sD.c)(GD), xD.g), BD = Math.pow((0, sD.c)(BD), xD.g), LD = Math.pow((0, sD.c)(LD), xD.g));
              const SD = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const DD = Math.max(GD, BD, LD);
                if (DD > SD) {
                  const JD = SD / DD;
                  GD *= JD, BD *= JD, LD *= JD
                }
              } else GD = (0, sD.c)(GD, 0, SD), BD = (0, sD.c)(BD, 0, SD), LD = (0, sD.c)(LD, 0, SD);
              const fD = new dD.d(GD, BD, LD);
              kD.addLight(tD, fD, rD), uD += rD, hD += pD
            }
            eD += zD
          }
        }
        const eD = 6 * (4 * Math.PI) / 6 / uD;
        return kD.scaleInPlace(eD), kD.convertIncidentRadianceToIrradiance(), kD.convertIrradianceToLambertianRadiance(), UD.c.FromHarmonics(kD)
      }
    }
    pD._FileFaces = [new uD("right", new kD.l(1, 0, 0), new kD.l(0, 0, -1), new kD.l(0, -1, 0)), new uD("left", new kD.l(-1, 0, 0), new kD.l(0, 0, 1), new kD.l(0, -1, 0)), new uD("up", new kD.l(0, 1, 0), new kD.l(1, 0, 0), new kD.l(0, 0, 1)), new uD("down", new kD.l(0, -1, 0), new kD.l(1, 0, 0), new kD.l(0, 0, -1)), new uD("front", new kD.l(0, 0, 1), new kD.l(1, 0, 0), new kD.l(0, -1, 0)), new uD("back", new kD.l(0, 0, -1), new kD.l(-1, 0, 0), new kD.l(0, -1, 0))], pD.MAX_HDRI_VALUE = 4096, pD.PRESERVE_CLAMPED_COLORS = !1
  },
  56054: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      Dispose: () => BD,
      DumpData: () => GD,
      DumpDataAsync: () => rD,
      DumpFramebuffer: () => hD,
      DumpTools: () => LD,
      EncodeImageAsync: () => yD,
      RegisterDumpTools: () => fD
    });
    var kD = FD(43307),
      sD = FD(56049),
      UD = FD(43397),
      xD = FD(43292),
      dD = FD(43115),
      uD = FD(43127),
      pD = FD(43360),
      zD = FD(43310);
    let jD = null;
    async function tD() {
      return jD || (jD = async function() {
        const DD = dD.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        DD instanceof OffscreenCanvas && uD.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: JD
        } = await Promise.resolve().then((() => FD(43118)));
        if (!JD.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const kD = new JD(DD, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        dD.d.Instances.pop(), dD.d.OnEnginesDisposedObservable.add((DD => {
          kD && DD !== kD && !kD.qP && 0 === dD.d.Instances.length && BD()
        })), kD.getCaps().parallelShaderCompile = void 0;
        const UD = new sD.b(kD),
          {
            passPixelShader: xD
          } = await FD.e(416).then((() => FD(67133))),
          pD = new sD.c({
            engine: kD,
            name: xD.name,
            fragmentShader: xD.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: DD,
          dumpEngine: {
            engine: kD,
            renderer: UD,
            wrapper: pD
          }
        }
      }()), await jD
    }
    let eD = (() => {
      var DD;
      let JD, FD = [];
      return DD = class {
        static async EncodeImageAsync(DD, JD, FD, kD, sD, xD) {
          const dD = await tD(),
            uD = dD.dumpEngine;
          uD.engine.setSize(JD, FD, !0);
          const pD = uD.engine.createRawTexture(DD, JD, FD, 5, !1, !sD, 1);
          return uD.renderer.setViewport(), uD.renderer.applyEffectWrapper(uD.wrapper), uD.wrapper.effect._bindTexture("textureSampler", pD), uD.renderer.draw(), pD.dispose(), await new Promise(((DD, JD) => {
            UD.g.ToBlob(dD.canvas, (FD => {
              FD ? DD(FD) : JD(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), kD, xD)
          }))
        }
      }, (() => {
        const sD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JD = [zD.g], (0, kD.h)(DD, null, JD, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: DD => "EncodeImageAsync" in DD,
            get: DD => DD.EncodeImageAsync
          },
          metadata: sD
        }, null, FD), sD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sD
        }), (0, kD.l)(DD, FD)
      })(), DD
    })();
    const yD = eD.EncodeImageAsync;
    async function hD(DD, JD, FD, kD) {
      let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        UD = arguments.length > 5 ? arguments[5] : void 0,
        xD = arguments.length > 6 ? arguments[6] : void 0;
      const dD = await FD.readPixels(0, 0, DD, JD);
      GD(DD, JD, new Uint8Array(dD.buffer), kD, sD, UD, !0, void 0, xD)
    }
    async function rD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sD = arguments.length > 4 ? arguments[4] : void 0,
        dD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        zD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        jD = arguments.length > 7 ? arguments[7] : void 0;
      if (FD instanceof Float32Array) {
        const DD = new Uint8Array(FD.length);
        let JD = FD.length;
        for (; JD--;) {
          const kD = FD[JD];
          DD[JD] = Math.round(255 * (0, xD.c)(kD))
        }
        FD = DD
      }
      const tD = await eD.EncodeImageAsync(FD, DD, JD, kD, dD, jD);
      void 0 !== sD && UD.g.DownloadBlob(tD, sD), tD.type !== kD && uD.b.Warn(`DumpData: The requested mimeType '${kD}' is not supported. The result has mimeType '${tD.type}' instead.`);
      const yD = await tD.arrayBuffer();
      return zD ? yD : `data:${kD};base64,${(0,pD.h)(yD)}`
    }

    function GD(DD, JD, FD, kD) {
      let sD = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== sD || kD || (sD = ""), rD(DD, JD, FD, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", sD, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((DD => {
        kD && kD(DD)
      }))
    }

    function BD() {
      jD && (jD?.then((DD => {
        DD.canvas instanceof HTMLCanvasElement && DD.canvas.remove(), DD.dumpEngine && (DD.dumpEngine.engine.dispose(), DD.dumpEngine.renderer.dispose(), DD.dumpEngine.wrapper.dispose())
      })), jD = null)
    }
    const LD = {
      DumpData: GD,
      DumpDataAsync: rD,
      DumpFramebuffer: hD,
      Dispose: BD
    };
    let SD = !1;

    function fD() {
      if (SD) return;
      SD = !0;
      UD.g.DumpData = GD, UD.g.DumpDataAsync = rD, UD.g.DumpFramebuffer = hD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);