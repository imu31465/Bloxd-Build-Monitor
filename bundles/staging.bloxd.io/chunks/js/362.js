export const id = 362;
export const ids = [362];
export const modules = {
  55016: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      _ENVTextureLoader: () => MO
    });
    var kO = EO(42166),
      LO = EO(42213),
      zO = EO(42229),
      nO = EO(42208),
      dO = EO(42048),
      BO = EO(42249),
      HO = (EO(42353), EO(42254)),
      QO = EO(42377),
      hO = EO(42057),
      VO = EO(42074),
      tO = EO(42259),
      gO = EO(42284),
      wO = EO(42246),
      bO = EO(42122),
      DO = EO(55024);
    let UO = (() => {
        var OO;
        let yO, zO, nO, dO, BO, VO, bO, UO, RO, cO, FO, fO, GO, ZO, vO, JO, pO = [],
          mO = [],
          jO = [],
          sO = [],
          oO = [],
          iO = [],
          lO = [],
          TO = [],
          uO = [],
          qO = [],
          xO = [],
          NO = [],
          IO = [],
          YO = [],
          XO = [],
          aO = [],
          CO = [],
          PO = [],
          rO = [],
          WO = [],
          AO = [],
          eO = [],
          SO = [],
          MO = [],
          Oy = [],
          yy = [],
          Ey = [],
          ky = [],
          Ly = [];
        return OO = class {
          static get ForceGLSL() {
            return DO.g.ForceGLSL
          }
          static set ForceGLSL(OO) {
            DO.g.ForceGLSL = OO
          }
          static RegisterShaderCodeProcessing(OO, yO) {
            DO.g.RegisterShaderCodeProcessing(OO, yO)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(OO) {
            this._effectWrapper.name = OO
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(OO) {
            this._effectWrapper.alphaMode = OO
          }
          get samples() {
            return this._samples
          }
          set samples(OO) {
            this._samples = Math.min(OO, this._engine.getCaps().maxMSAASamples), this._textures.forEach((OO => {
              OO.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(OO) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), OO && (this._onActivateObserver = this.onActivateObservable.add(OO))
          }
          set onSizeChanged(OO) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(OO)
          }
          set onApply(OO) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(OO)
          }
          set onBeforeRender(OO) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(OO)
          }
          set onAfterRender(OO) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(OO)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(OO) {
            this._forcedOutputTexture = OO
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.qEO
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.xEO(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(yO, EO, kO, zO, nO, dO) {
            let BO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              VO = arguments.length > 7 ? arguments[7] : void 0,
              tO = arguments.length > 8 ? arguments[8] : void 0,
              gO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              wO = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              bO = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              UO = arguments.length > 12 ? arguments[12] : void 0,
              RO = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              cO = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              FO = arguments.length > 15 ? arguments[15] : void 0,
              fO = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, HO.p)(this, pO), null), this.uniqueId = (0, HO.p)(this, mO, void 0), this.width = ((0, HO.p)(this, jO), (0, HO.p)(this, sO, -1)), this.height = ((0, HO.p)(this, oO), (0, HO.p)(this, iO, -1)), this.nodeMaterialSource = ((0, HO.p)(this, lO), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, HO.p)(this, TO, void 0), this.clearColor = ((0, HO.p)(this, uO), (0, HO.p)(this, qO, void 0)), this.autoClear = ((0, HO.p)(this, xO), (0, HO.p)(this, NO, !0)), this.forceAutoClearInAlphaMode = ((0, HO.p)(this, IO), (0, HO.p)(this, YO, !1)), this.alphaConstants = ((0, HO.p)(this, XO), (0, HO.p)(this, aO, void 0)), this.animations = ((0, HO.p)(this, CO), []), this.enablePixelPerfectMode = (0, HO.p)(this, PO, !1), this.forceFullscreenViewport = ((0, HO.p)(this, rO), (0, HO.p)(this, WO, !0)), this.inspectableCustomProperties = (0, HO.p)(this, AO), this.scaleMode = (0, HO.p)(this, eO, 1), this.alwaysForcePOT = ((0, HO.p)(this, SO), (0, HO.p)(this, MO, !1)), this._samples = ((0, HO.p)(this, Oy), (0, HO.p)(this, yy, 1)), this.adaptScaleToCurrentViewport = ((0, HO.p)(this, Ey), (0, HO.p)(this, ky, !1)), this.doNotSerialize = ((0, HO.p)(this, Ly), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new QO.d(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new LO.o(1, 1), this._texelSize = LO.o.Zero(), this.onActivateObservable = new hO.c, this.onSizeChangedObservable = new hO.c, this.onApplyObservable = new hO.c, this.onBeforeRenderObservable = new hO.c, this.onAfterRenderObservable = new hO.c, this.T_ = new hO.c, KO();
            let GO, ZO = 1,
              vO = null;
            if (kO && !Array.isArray(kO)) {
              const OO = kO;
              kO = OO.uniforms ?? null, zO = OO.samplers ?? null, ZO = OO.size ?? 1, dO = OO.camera ?? null, BO = OO.samplingMode ?? 1, VO = OO.engine, tO = OO.reusable, gO = Array.isArray(OO.defines) ? OO.defines.join("\n") : OO.defines ?? null, wO = OO.textureType ?? 0, bO = OO.vertexUrl ?? "postprocess", UO = OO.indexParameters, RO = OO.blockCompilation ?? !1, cO = OO.textureFormat ?? 5, FO = OO.shaderLanguage ?? 0, vO = OO.uniformBuffers ?? null, fO = OO.extraInitializations, GO = OO.effectWrapper
            } else nO && (ZO = "number" === typeof nO ? nO : {
              width: nO.width,
              height: nO.height
            });
            if (this._useExistingThinPostProcess = !!GO, this._effectWrapper = GO ?? new DO.g({
                name: yO,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: EO,
                engine: VO || dO?.p_().IU(),
                uniforms: kO,
                samplers: zO,
                uniformBuffers: vO,
                defines: gO,
                vertexUrl: bO,
                indexParameters: UO,
                blockCompilation: !0,
                shaderLanguage: FO,
                extraInitializations: void 0
              }), this.name = yO, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != dO ? (this.qEO = dO, this._scene = dO.p_(), dO.attachPostProcess(this), this._engine = this._scene.IU(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : VO && (this._engine = VO, this._engine.postProcesses.push(this)), this._options = ZO, this.renderTargetSamplingMode = BO || 1, this._reusable = tO || !1, this._textureType = wO, this._textureFormat = cO, this._shaderLanguage = FO || 0, this._samplers = zO || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = EO, this._vertexUrl = bO, this._parameters = kO || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = vO || [], this._indexParameters = UO, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const yO = [];
              this._gatherImports(this._engine.isWebGPU && !OO.ForceGLSL, yO), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(RO, gO, fO, yO)
            }
          }
          _gatherImports() {
            let OO = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? OO.push(Promise.all([EO.e(394).then((() => EO(65913)))])) : OO.push(Promise.all([EO.e(395).then((() => EO(65920)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          IU() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(OO) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = OO, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new QO.d(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              kO = arguments.length > 3 ? arguments[3] : void 0,
              LO = arguments.length > 4 ? arguments[4] : void 0,
              zO = arguments.length > 5 ? arguments[5] : void 0,
              nO = arguments.length > 6 ? arguments[6] : void 0,
              dO = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(OO, yO, EO, kO, LO, zO, nO, dO), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let LO = 0; LO < this._textureCache.length; LO++)
              if (this._textureCache[LO].texture.width === OO.width && this._textureCache[LO].texture.height === OO.height && this._textureCache[LO].postProcessChannel === EO && this._textureCache[LO].texture._generateDepthBuffer === yO.generateDepthBuffer && this._textureCache[LO].texture.samples === yO.samples) return this._textureCache[LO].texture;
            const kO = this._engine.createRenderTargetTexture(OO, yO);
            return this._textureCache.push({
              texture: kO,
              postProcessChannel: EO,
              lastUsedRenderId: -1
            }), kO
          }
          _flushTextureCache() {
            const OO = this._renderId;
            for (let yO = this._textureCache.length - 1; yO >= 0; yO--)
              if (OO - this._textureCache[yO].lastUsedRenderId > 100) {
                let OO = !1;
                for (let EO = 0; EO < this._textures.length; EO++)
                  if (this._textures.data[EO] === this._textureCache[yO].texture) {
                    OO = !0;
                    break
                  } OO || (this._textureCache[yO].texture.dispose(), this._textureCache.splice(yO, 1))
              }
          }
          resize(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              LO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = OO, this.height = yO;
            let zO = null;
            if (EO)
              for (let BO = 0; BO < EO._postProcesses.length; BO++)
                if (null !== EO._postProcesses[BO]) {
                  zO = EO._postProcesses[BO];
                  break
                } const nO = {
                width: this.width,
                height: this.height
              },
              dO = {
                generateMipMaps: kO,
                generateDepthBuffer: LO || zO === this,
                generateStencilBuffer: (LO || zO === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(nO, dO, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(nO, dO, 1)), this._texelSize.xEO(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let OO;
            if (this._shareOutputWithPostProcess) OO = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) OO = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let yO;
              OO = this.inputTexture;
              for (let EO = 0; EO < this._textureCache.length; EO++)
                if (this._textureCache[EO].texture === OO) {
                  yO = this._textureCache[EO];
                  break
                } yO && (yO.lastUsedRenderId = this._renderId)
            }
            return OO
          }
          activate(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              EO = arguments.length > 2 ? arguments[2] : void 0;
            const LO = null === OO || void 0 !== OO.cameraRigMode ? OO || this.qEO : null,
              zO = LO?.p_() ?? OO,
              nO = zO.IU(),
              dO = nO.getCaps().maxTextureSize,
              BO = (yO ? yO.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              HO = (yO ? yO.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let QO = this._options.width || BO,
              hO = this._options.height || HO;
            const VO = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let tO = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const OO = nO.currentViewport;
                OO && (QO *= OO.width, hO *= OO.height)
              }(VO || this.alwaysForcePOT) && (this._options.width || (QO = nO.needPOTTextures ? (0, kO.g)(QO, dO, this.scaleMode) : QO), this._options.height || (hO = nO.needPOTTextures ? (0, kO.g)(hO, dO, this.scaleMode) : hO)), this.width === QO && this.height === hO && (tO = this._getTarget()) || this.resize(QO, hO, LO, VO, EO), this._textures.forEach((OO => {
                OO.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(OO, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return tO || (tO = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.xEO(BO / QO, HO / hO), this._engine.bindFramebuffer(tO, 0, BO, HO, this.forceFullscreenViewport)) : (this._scaleRatio.xEO(1, 1), this._engine.bindFramebuffer(tO, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(LO), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : zO.clearColor, zO._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), tO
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
            let OO;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.IU().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), OO = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", OO?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let OO = this._textureCache.length - 1; OO >= 0; OO--) this._textureCache[OO].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(OO) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = OO.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(OO) {
            let yO;
            if (OO = OO || this.qEO, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (yO = this._parentContainer.postProcesses.indexOf(this), yO > -1 && this._parentContainer.postProcesses.splice(yO, 1), this._parentContainer = null), yO = this._engine.postProcesses.indexOf(this), -1 !== yO && this._engine.postProcesses.splice(yO, 1), this.T_.notifyObservers(), OO) {
              if (OO.detachPostProcess(this), yO = OO._postProcesses.indexOf(this), 0 === yO && OO._postProcesses.length > 0) {
                const OO = this.qEO._getFirstPostProcess();
                OO && OO.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const OO = gO.c.Serialize(this),
              yO = this.getCamera() || this._scene && this._scene.activeCamera;
            return OO.customType = "BABYLON." + this.getClassName(), OO.cameraId = yO ? yO.id : null, OO.reusable = this._reusable, OO.textureType = this._textureType, OO.fragmentUrl = this._fragmentUrl, OO.parameters = this._parameters, OO.samplers = this._samplers, OO.uniformBuffers = this._uniformBuffers, OO.options = this._options, OO.defines = this._postProcessDefines, OO.textureFormat = this._textureFormat, OO.vertexUrl = this._vertexUrl, OO.indexParameters = this._indexParameters, OO
          }
          clone() {
            const yO = this.serialize();
            yO._engine = this._engine, yO.cameraId = null;
            const EO = OO.Parse(yO, this._scene, "");
            return EO ? (EO.onActivateObservable = this.onActivateObservable.clone(), EO.onSizeChangedObservable = this.onSizeChangedObservable.clone(), EO.onApplyObservable = this.onApplyObservable.clone(), EO.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), EO.onAfterRenderObservable = this.onAfterRenderObservable.clone(), EO._prePassEffectConfiguration = this._prePassEffectConfiguration, EO) : null
          }
          static Parse(OO, yO, EO) {
            const kO = (0, wO.c)(OO.customType);
            if (!kO || !kO._Parse) return null;
            const LO = yO ? yO.getCameraById(OO.cameraId) : null;
            return kO._Parse(OO, LO, yO, EO)
          }
          static _Parse(yO, EO, kO, LO) {
            return gO.c.Parse((() => new OO(yO.name, yO.fragmentUrl, yO.parameters, yO.samplers, yO.options, EO, yO.renderTargetSamplingMode, yO._engine, yO.reusable, yO.defines, yO.textureType, yO.vertexUrl, yO.indexParameters, !1, yO.textureFormat)), yO, kO, LO)
          }
        }, (() => {
          const EO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          yO = [(0, tO.O)()], zO = [(0, tO.O)()], nO = [(0, tO.O)()], dO = [(0, tO.O)()], BO = [(0, tO.O)()], VO = [(0, tO.q)()], bO = [(0, tO.O)()], UO = [(0, tO.O)()], RO = [(0, tO.O)()], cO = [(0, tO.O)()], FO = [(0, tO.O)()], fO = [(0, tO.O)()], GO = [(0, tO.O)()], ZO = [(0, tO.O)()], vO = [(0, tO.O)("samples")], JO = [(0, tO.O)()], (0, HO.l)(OO, null, zO, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: OO => "name" in OO,
              get: OO => OO.name
            },
            metadata: EO
          }, null, pO), (0, HO.l)(OO, null, RO, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: OO => "alphaMode" in OO,
              get: OO => OO.alphaMode
            },
            metadata: EO
          }, null, pO), (0, HO.l)(null, null, yO, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: OO => "uniqueId" in OO,
              get: OO => OO.uniqueId,
              set: (OO, yO) => {
                OO.uniqueId = yO
              }
            },
            metadata: EO
          }, mO, jO), (0, HO.l)(null, null, nO, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: OO => "width" in OO,
              get: OO => OO.width,
              set: (OO, yO) => {
                OO.width = yO
              }
            },
            metadata: EO
          }, sO, oO), (0, HO.l)(null, null, dO, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: OO => "height" in OO,
              get: OO => OO.height,
              set: (OO, yO) => {
                OO.height = yO
              }
            },
            metadata: EO
          }, iO, lO), (0, HO.l)(null, null, BO, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: OO => "renderTargetSamplingMode" in OO,
              get: OO => OO.renderTargetSamplingMode,
              set: (OO, yO) => {
                OO.renderTargetSamplingMode = yO
              }
            },
            metadata: EO
          }, TO, uO), (0, HO.l)(null, null, VO, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: OO => "clearColor" in OO,
              get: OO => OO.clearColor,
              set: (OO, yO) => {
                OO.clearColor = yO
              }
            },
            metadata: EO
          }, qO, xO), (0, HO.l)(null, null, bO, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: OO => "autoClear" in OO,
              get: OO => OO.autoClear,
              set: (OO, yO) => {
                OO.autoClear = yO
              }
            },
            metadata: EO
          }, NO, IO), (0, HO.l)(null, null, UO, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: OO => "forceAutoClearInAlphaMode" in OO,
              get: OO => OO.forceAutoClearInAlphaMode,
              set: (OO, yO) => {
                OO.forceAutoClearInAlphaMode = yO
              }
            },
            metadata: EO
          }, YO, XO), (0, HO.l)(null, null, cO, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: OO => "alphaConstants" in OO,
              get: OO => OO.alphaConstants,
              set: (OO, yO) => {
                OO.alphaConstants = yO
              }
            },
            metadata: EO
          }, aO, CO), (0, HO.l)(null, null, FO, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: OO => "enablePixelPerfectMode" in OO,
              get: OO => OO.enablePixelPerfectMode,
              set: (OO, yO) => {
                OO.enablePixelPerfectMode = yO
              }
            },
            metadata: EO
          }, PO, rO), (0, HO.l)(null, null, fO, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: OO => "forceFullscreenViewport" in OO,
              get: OO => OO.forceFullscreenViewport,
              set: (OO, yO) => {
                OO.forceFullscreenViewport = yO
              }
            },
            metadata: EO
          }, WO, AO), (0, HO.l)(null, null, GO, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: OO => "scaleMode" in OO,
              get: OO => OO.scaleMode,
              set: (OO, yO) => {
                OO.scaleMode = yO
              }
            },
            metadata: EO
          }, eO, SO), (0, HO.l)(null, null, ZO, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: OO => "alwaysForcePOT" in OO,
              get: OO => OO.alwaysForcePOT,
              set: (OO, yO) => {
                OO.alwaysForcePOT = yO
              }
            },
            metadata: EO
          }, MO, Oy), (0, HO.l)(null, null, vO, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: OO => "_samples" in OO,
              get: OO => OO._samples,
              set: (OO, yO) => {
                OO._samples = yO
              }
            },
            metadata: EO
          }, yy, Ey), (0, HO.l)(null, null, JO, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: OO => "adaptScaleToCurrentViewport" in OO,
              get: OO => OO.adaptScaleToCurrentViewport,
              set: (OO, yO) => {
                OO.adaptScaleToCurrentViewport = yO
              }
            },
            metadata: EO
          }, ky, Ly), EO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: EO
          })
        })(), OO
      })(),
      RO = !1;

    function KO() {
      RO || (RO = !0, bO.e.prototype.setTextureFromPostProcess = function(OO, yO, EO) {
        let kO = null;
        yO && (yO._forcedOutputTexture ? kO = yO._forcedOutputTexture : yO._textures.data[yO._currentRenderTextureInd] && (kO = yO._textures.data[yO._currentRenderTextureInd])), this._bindTexture(OO, kO?.texture ?? null, EO)
      }, bO.e.prototype.setTextureFromPostProcessOutput = function(OO, yO, EO) {
        this._bindTexture(OO, yO?._outputTexture?.texture ?? null, EO)
      }, VO.d.prototype.setTextureFromPostProcess = function(OO, yO) {
        this._engine.setTextureFromPostProcess(this._samplers[OO], yO, OO)
      }, VO.d.prototype.setTextureFromPostProcessOutput = function(OO, yO) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[OO], yO, OO)
      }, (0, wO.d)("BABYLON.PostProcess", UO))
    }
    var cO = EO(42079),
      FO = EO(44404),
      fO = EO(42410),
      GO = EO(42401),
      ZO = EO(42419),
      vO = EO(42227),
      JO = EO(42117),
      pO = EO(42469);
    class mO {
      get renderList() {
        return this._renderList
      }
      set renderList(OO) {
        this._renderList !== OO && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), OO && (this._unObserveRenderList = (0, vO.i)(OO, this._renderListHasChanged)), this._renderList = OO)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(OO) {
        OO !== this._disableImageProcessing && (this._disableImageProcessing = OO, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(OO) {
        this._disableDepthPrePass = OO, this._renderingManager.disableDepthPrePass = OO
      }
      get name() {
        return this._name
      }
      set name(OO) {
        if (this._name !== OO) {
          if (this._name = OO, this._sceneUBOs)
            for (let OO = 0; OO < this._sceneUBOs.length; ++OO) this._sceneUBOs[OO].name = `Scene ubo #${OO} for ${this.name}`;
          if (this._scene)
            for (let OO = 0; OO < this._renderPassIds.length; ++OO) {
              const yO = this._renderPassIds[OO];
              this._engine._renderPassNames[yO] = `${this._name}#${OO}`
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
      setMaterialForRendering(OO, yO) {
        let EO;
        EO = Array.isArray(OO) ? OO : [OO];
        for (let kO = 0; kO < EO.length; ++kO)
          for (let OO = 0; OO < this.options.numPasses; ++OO) {
            let LO = EO[kO];
            EO[kO].IEO && (LO = EO[kO].YEO), LO.setMaterialForRenderPass(this._renderPassIds[OO], void 0 !== yO ? Array.isArray(yO) ? yO[OO] : yO : void 0)
          }
      }
      _freezeActiveMeshes(OO) {
        this._freezeActiveMeshesCancel = (0, JO.g)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, OO)
            for (let OO = 0; OO < this._activeMeshes.length; OO++) this._activeMeshes.data[OO]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((OO, yO) => {
          this._freezeActiveMeshesCancel = null, yO ? (cO.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), OO && cO.e.Error(OO)) : (cO.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), OO && (cO.e.Error(OO), OO.stack && cO.e.Error(OO.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let OO = 0; OO < this._activeMeshes.length; OO++) this._activeMeshes.data[OO]._unFreeze();
        this._isFrozen = !1
      }
      constructor(OO, yO, EO) {
        this._unObserveRenderList = null, this._renderListHasChanged = (OO, yO) => {
          const EO = this._renderList ? this._renderList.length : 0;
          if (0 === yO && EO > 0 || 0 === EO)
            for (const kO of this._scene.meshes) kO._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new hO.c, this.onAfterRenderObservable = new hO.c, this.onBeforeRenderingManagerRenderObservable = new hO.c, this.onAfterRenderingManagerRenderObservable = new hO.c, this.onInitRenderingObservable = new hO.c, this.onFinishRenderingObservable = new hO.c, this.onFastPathRenderObservable = new hO.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new QO.d(256), this._activeBoundingBoxes = new QO.d(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = OO, this._scene = yO, this._engine = this._scene.IU(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...EO
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new ZO.b(yO), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const OO of this._scene.lights) OO.getTypeID() === pO.c.LIGHTTYPEID_CLUSTERED_CONTAINER && OO.isSupported && OO._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let OO = 0; OO < this.options.numPasses; ++OO) this._engine.releaseRenderPassId(this._renderPassIds[OO]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let OO = 0; OO < this.options.numPasses; ++OO) this._renderPassIds[OO] = this._engine.createRenderPassId(`${this.name}#${OO}`)
      }
      _createSceneUBO(OO, yO) {
        const EO = this._scene.IU(),
          kO = new GO.b(EO, void 0, yO, OO, void 0, !1);
        return kO.addUniform("viewProjection", 16), yO && kO.addUniform("viewProjectionR", 16), kO.addUniform("view", 16), kO.addUniform("projection", 16), kO.addUniform("vEyePosition", 4), kO.addUniform("inverseProjection", 16), kO
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const OO = this._engine._currentRenderTarget,
          yO = !(!OO || !OO.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const OO = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${OO} for ${this.name}`, yO)), this._sceneUBOIsMultiview.push(yO)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== yO && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, yO), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = yO);
        const EO = this._sceneUBOs[this._currentSceneUBOIndex++];
        return EO.unbindEffect(), EO
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(OO) {
        this._refreshRate = OO, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(OO, yO) {
        this.prepareRenderList(), this.initRender(OO, yO);
        const EO = this._checkReadiness();
        return this.finishRender(), EO
      }
      prepareRenderList() {
        const OO = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let yO = 0; yO < this._waitingRenderList.length; yO++) {
              const EO = this._waitingRenderList[yO],
                kO = OO.getMeshById(EO);
              kO && this.renderList.push(kO)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const OO = this._scene.meshes;
          for (let yO = 0; yO < OO.length; yO++) {
            const EO = OO[yO];
            this.renderListPredicate(EO) && this.renderList.push(EO)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(OO, yO) {
        const EO = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), EO && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(EO.getViewMatrix(), EO.getProjectionMatrix(!0)), this._scene._activeCamera = EO, this._engine.setViewport(EO.rigParent ? EO.rigParent.viewport : EO.viewport, OO, yO)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const OO = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (OO.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), OO._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== OO.activeCamera && OO.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), OO.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const EO = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[OO], this.onBeforeRenderObservable.notifyObservers(OO);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(OO);
        else {
          const yO = this._prepareRenderingManager(OO),
            EO = this._scene.getOutlineRenderer?.(),
            kO = EO?.enabled;
          EO && (EO.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(OO), this._renderingManager.render(this.customRenderFunction, yO, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(OO), EO && (EO.enabled = kO)
        }
        yO || this.onAfterRenderObservable.notifyObservers(OO), this._engine.currentRenderPassId = EO
      }
      _checkReadiness() {
        const OO = this._scene,
          yO = this._engine.currentRenderPassId;
        let EO = !0;
        OO.getViewMatrix() || OO.updateTransformMatrix();
        const kO = this.options.numPasses;
        for (let LO = 0; LO < kO && EO; LO++) {
          const yO = this.renderList ? this.renderList : OO.frameGraph ? OO.meshes : OO.getActiveMeshes().data,
            zO = this.renderList || OO.frameGraph ? yO.length : OO.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[LO], this.onBeforeRenderObservable.notifyObservers(LO);
          let nO = null,
            dO = zO;
          this.getCustomRenderList && (nO = this.getCustomRenderList(LO, yO, zO), nO && (dO = nO.length)), nO || (nO = yO), this.options.doNotChangeAspectRatio || OO.updateTransformMatrix(!0);
          for (let OO = 0; OO < dO && EO; ++OO) {
            const yO = nO[OO];
            if (!yO.isEnabled() || yO.isBlocked || !yO.isVisible || !yO.xG) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(yO, this.refreshRate, !0)) {
                EO = !1;
                continue
              }
            } else if (!yO.isReady(!0)) {
              EO = !1;
              continue
            }
            let kO = yO._edgesRenderer,
              LO = yO.hasThinInstances;
            if (yO.IEO) {
              const OO = yO.YEO;
              OO.edgesShareWithInstances && OO._edgesRenderer?.isEnabled && (kO = OO._edgesRenderer, LO = !0)
            } else yO.XEO && yO.edgesShareWithInstances && (LO = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && kO?.isEnabled && (kO.isReady(LO) || (EO = !1))
          }
          if (this.renderParticles && OO.particlesEnabled) {
            const yO = this.particleSystemList || OO.IG;
            for (const OO of yO) OO.isReady() || (EO = !1)
          }
          if (this.renderSprites && OO.spritesEnabled) {
            const yO = this.spriteManagerList || OO.spriteManagers;
            if (yO)
              for (const kO of yO) OO.activeCamera && 0 === (kO.layerMask & OO.activeCamera.layerMask) || kO.isReady && !kO.isReady() && (EO = !1)
          }
          this.onAfterRenderObservable.notifyObservers(LO), kO > 1 && (OO.incrementRenderId(), OO.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = yO, EO
      }
      _prepareRenderingManager() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const EO = this._scene;
        let kO, LO, zO = null;
        const nO = this.renderList ? this.renderList : EO.frameGraph ? EO.meshes : EO.getActiveMeshes().data,
          dO = this.renderList || EO.frameGraph ? nO.length : EO.getActiveMeshes().length;
        if (this.getCustomRenderList && (zO = this.getCustomRenderList(OO, nO, dO)), zO) kO = zO.length, LO = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !yO && !this._engine.isWebGPU) return nO;
          this._defaultRenderListPrepared = !0, zO = nO, kO = dO, LO = !this.renderList || this.forceLayerMaskCheck
        }
        const BO = EO.activeCamera,
          HO = this.cameraForLOD ?? BO,
          QO = EO.getBoundingBoxRenderer?.();
        if (EO._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && QO) {
            QO.reset();
            for (let OO = 0; OO < this._activeBoundingBoxes.length; OO++) {
              const yO = this._activeBoundingBoxes.data[OO];
              QO.renderList.push(yO)
            }
          }
          return zO
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), QO && QO.reset(), this.renderMeshes) {
          const OO = EO.getRenderId(),
            yO = EO.getFrameId();
          for (let nO = 0; nO < kO; nO++) {
            const kO = zO[nO];
            if (kO && !kO.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(kO, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!kO.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let zO, nO;
              if (HO) {
                const OO = kO._internalAbstractMeshDataInfo._currentLOD.get(HO);
                OO && OO[1] === yO ? zO = OO[0] : (zO = EO.customLODSelector ? EO.customLODSelector(kO, HO) : kO.getLOD(HO), OO ? (OO[0] = zO, OO[1] = yO) : kO._internalAbstractMeshDataInfo._currentLOD.set(HO, [zO, yO]))
              } else zO = kO;
              if (!zO) continue;
              if (zO !== kO && 0 !== zO.billboardMode && zO.computeWorldMatrix(), zO._preActivateForIntermediateRendering(OO), nO = !(!LO || !BO) && 0 === (kO.layerMask & BO.layerMask), kO.isEnabled() && kO.isVisible && kO.xG && !nO) {
                if (this._activeMeshes.push(kO), zO._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, zO !== kO && zO._activate(OO, !0), this.enableBoundingBoxRendering && QO && QO._preActiveMesh(kO), kO._activate(OO, !0) && kO.xG.length) {
                  kO.IEO ? kO._internalAbstractMeshDataInfo._actAsRegularMesh && (zO = kO) : zO._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, zO._internalAbstractMeshDataInfo._isActiveIntermediate = !0, EO._prepareSkeleton(zO);
                  for (let OO = 0; OO < zO.xG.length; OO++) {
                    const yO = zO.xG[OO];
                    this.enableBoundingBoxRendering && QO && QO._evaluateSubMesh(kO, yO), this._renderingManager.dispatch(yO, zO)
                  }
                }
                kO._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && QO && yO)
          for (let hO = 0; hO < QO.renderList.length; hO++) {
            const OO = QO.renderList.data[hO];
            this._activeBoundingBoxes.push(OO)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const OO = this.particleSystemList || EO.IG;
          for (let yO = 0; yO < OO.length; yO++) {
            const EO = OO[yO],
              kO = EO.emitter;
            EO.isStarted() && kO && (!kO.position || kO.isEnabled()) && this._renderingManager.dispatchParticles(EO)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return zO
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(OO, yO, EO, kO)
      }
      setRenderingAutoClearDepthStencil(OO, yO) {
        let EO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          kO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(OO, yO, EO, kO), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const OO = new mO(this.name, this._scene, this.options);
        return this.renderList && (OO.renderList = this.renderList.slice(0)), OO
      }
      dispose() {
        const OO = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          yO = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let EO = 0; EO < yO; EO++) {
          const yO = OO[EO];
          yO && void 0 !== yO.getMaterialForRenderPass(this.renderPassId) && yO.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const EO of this._sceneUBOs) EO.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === mO.REFRESHRATE_RENDER_ONCE && (this.refreshRate = mO.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    mO.REFRESHRATE_RENDER_ONCE = 0, mO.REFRESHRATE_RENDER_ONEVERYFRAME = 1, mO.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var jO = EO(42109);
    class sO extends FO.g {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(OO) {
        this._objectRenderer.renderListPredicate = OO
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(OO) {
        this._objectRenderer.renderList = OO
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(OO) {
        this._objectRenderer.particleSystemList = OO
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(OO) {
        this._objectRenderer.getCustomRenderList = OO
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(OO) {
        this._objectRenderer.renderParticles = OO
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(OO) {
        this._objectRenderer.renderSprites = OO
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(OO) {
        this._objectRenderer.enableBoundingBoxRendering = OO
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(OO) {
        this._objectRenderer.enableOutlineRendering = OO
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(OO) {
        this._objectRenderer.forceLayerMaskCheck = OO
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(OO) {
        this._objectRenderer.activeCamera = OO
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(OO) {
        this._objectRenderer.cameraForLOD = OO
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(OO) {
        this._objectRenderer.disableImageProcessing = OO
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(OO) {
        this._objectRenderer.customIsReadyFunction = OO
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(OO) {
        this._objectRenderer.customRenderFunction = OO
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(OO) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(OO)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(OO) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(OO)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(OO) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(OO)
      }
      set onClear(OO) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(OO)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(OO) {
        this._objectRenderer._waitingRenderList = OO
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
      setMaterialForRendering(OO, yO) {
        this._objectRenderer.setMaterialForRendering(OO, yO)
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
      set boundingBoxSize(OO) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(OO)) return;
        this._boundingBoxSize = OO;
        const yO = this.p_();
        yO && yO.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(OO, yO, EO) {
        let kO, zO, nO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          dO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          BO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          HO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          QO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : FO.g.TRILINEAR_SAMPLINGMODE,
          VO = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          tO = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          gO = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          wO = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          bO = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          DO = arguments.length > 13 ? arguments[13] : void 0,
          UO = arguments.length > 14 ? arguments[14] : void 0,
          RO = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          KO = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          fO = !0,
          GO = !1;
        if ("object" === typeof nO) {
          const OO = nO;
          nO = !!OO.generateMipMaps, dO = OO.doNotChangeAspectRatio ?? !0, BO = OO.type ?? 0, HO = !!OO.isCube, QO = OO.samplingMode ?? FO.g.TRILINEAR_SAMPLINGMODE, VO = OO.generateDepthBuffer ?? !0, tO = !!OO.generateStencilBuffer, gO = !!OO.isMulti, wO = OO.format ?? 5, bO = !!OO.delayAllocation, DO = OO.samples, UO = OO.creationFlags, RO = !!OO.noColorAttachment, KO = !!OO.useSRGBBuffer, kO = OO.colorAttachment, fO = OO.gammaSpace ?? fO, zO = OO.existingObjectRenderer, GO = !!OO.enableClusteredLights
        }
        if (super(null, EO, !nO, void 0, QO, void 0, void 0, void 0, void 0, wO), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new hO.c, this.onAfterUnbindObservable = new hO.c, this.onClearObservable = new hO.c, this.onResizeObservable = new hO.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = LO.p.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(EO = this.p_())) return;
        const ZO = this.p_().IU();
        this._gammaSpace = fO, this._coordinatesMode = FO.g.PROJECTION_MODE, this.name = OO, this.isRenderTarget = !0, this._initialSizeParameter = yO, this._dontDisposeObjectRenderer = !!zO, this._processSizeParameter(yO), this._objectRenderer = zO ?? new mO(OO, EO, {
          numPasses: HO ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: dO,
          enableClusteredLights: GO
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const OO = this._scene;
          if (!this._disableEngineStages)
            for (const yO of OO._beforeRenderTargetClearStage) yO.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ZO) : this.skipInitialClear || ZO.clear(this.clearColor ?? OO.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || OO.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const yO of OO._beforeRenderTargetDrawStage) yO.action(this, this._currentFaceIndex, this._currentLayer);
          ZO._debugPushGroup && ZO._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (ZO._debugPopGroup && ZO._debugPopGroup(), !this._disableEngineStages)
            for (const yO of this._scene._afterRenderTargetDrawStage) yO.action(this, this._currentFaceIndex, this._currentLayer);
          const OO = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const yO of this._scene._afterRenderTargetPostProcessStage) yO.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = OO), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), ZO) : cO.e.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ZO) : this.skipInitialClear || ZO.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = ZO.onResizeObservable.add((() => {})), this._generateMipMaps = !!nO, this._doNotChangeAspectRatio = dO, gO || (this._renderTargetOptions = {
          generateMipMaps: nO,
          type: BO,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: VO,
          generateStencilBuffer: tO,
          samples: DO,
          creationFlags: UO,
          noColorAttachment: RO,
          useSRGBBuffer: KO,
          colorAttachment: kO,
          label: this.name
        }, this.samplingMode === FO.g.NEAREST_SAMPLINGMODE && (this.wrapU = FO.g.CLAMP_ADDRESSMODE, this.wrapV = FO.g.CLAMP_ADDRESSMODE), bO || (HO ? (this._renderTarget = EO.IU().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = FO.g.INVCUBIC_MODE, this._textureMatrix = LO.d.Identity()) : this._renderTarget = EO.IU().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== DO && (this.samples = DO)))
      }
      createDepthStencilTexture() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          zO = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(OO, yO, EO, kO, LO, zO)
      }
      _processSizeParameter(OO) {
        if (OO.ratio) {
          this._sizeRatio = OO.ratio;
          const yO = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(yO.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(yO.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = OO
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(OO) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(OO))
      }
      addPostProcess(OO) {
        if (!this._postProcessManager) {
          const OO = this.p_();
          if (!OO) return;
          this._postProcessManager = new fO.b(OO), this._postProcesses = new Array
        }
        this._postProcesses.push(OO), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (OO)
            for (const OO of this._postProcesses) OO.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(OO) {
        if (!this._postProcesses) return;
        const yO = this._postProcesses.indexOf(OO); - 1 !== yO && (this._postProcesses.splice(yO, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(OO) {
        this._objectRenderer.refreshRate = OO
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
        const OO = this._size.layers;
        if (OO) return OO;
        const yO = this._size.depth;
        return yO || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(OO) {
        const yO = Math.max(1, this.getRenderSize() * OO);
        this.resize(yO)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(OO) {
        const yO = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const EO = this.p_();
        EO && (this._processSizeParameter(OO), this._renderTarget = yO ? EO.IU().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : EO.IU().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(OO, yO)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => EO(55027))).then((OO => this._dumpTools = OO))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const OO = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), OO
      }
      _render() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const EO = this.p_();
        if (!EO) return;
        void 0 !== this.useCameraPostProcesses && (OO = this.useCameraPostProcesses);
        const kO = EO.IU();
        if (kO._debugPushGroup && kO._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let LO = 0; LO < 6; LO++) this._renderToTarget(LO, OO, yO), EO.incrementRenderId(), EO.resetCachedMaterial();
          else this._renderToTarget(0, OO, yO);
        else
          for (let LO = 0; LO < this.getRenderLayers(); LO++) this._renderToTarget(0, OO, yO, LO), EO.incrementRenderId(), EO.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), kO._debugPopGroup && kO._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(OO, yO) {
        const EO = OO * yO,
          LO = (0, kO.n)(EO + 16384 / (128 + EO));
        return Math.min((0, kO.c)(OO), LO)
      }
      _bindFrameBuffer() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const EO = this.p_();
        if (!EO) return;
        const kO = EO.IU();
        this._renderTarget && kO.bindFramebuffer(this._renderTarget, this.isCube ? OO : void 0, void 0, void 0, this.ignoreCameraViewport, 0, yO)
      }
      _unbindFrameBuffer(OO, yO) {
        this._renderTarget && OO.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(yO)
        }))
      }
      _prepareFrame(OO, yO, EO, kO) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(yO, EO) : kO && OO.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(yO, EO)
      }
      _renderToTarget(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const LO = this.p_();
        if (!LO) return;
        const zO = LO.IU();
        this._currentFaceIndex = OO, this._currentLayer = kO, this._currentUseCameraPostProcess = yO, this._currentDumpForDebug = EO, this._prepareFrame(LO, OO, kO, yO), this._objectRenderer.render(OO + kO, !0), this._unbindFrameBuffer(zO, OO), this._texture && this.isCube && 5 === OO && zO.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(OO, yO, EO, kO)
      }
      setRenderingAutoClearDepthStencil(OO, yO) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(OO, yO)
      }
      clone() {
        const OO = this.getSize(),
          yO = new sO(this.name, OO, this.p_(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return yO.hasAlpha = this.hasAlpha, yO.level = this.level, yO.coordinatesMode = this.coordinatesMode, this.renderList && (yO.renderList = this.renderList.slice(0)), yO
      }
      serialize() {
        if (!this.name) return null;
        const OO = super.serialize();
        if (OO.renderTargetSize = this.getRenderSize(), OO.renderList = [], this.renderList)
          for (let yO = 0; yO < this.renderList.length; yO++) OO.renderList.push(this.renderList[yO].id);
        return OO
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.p_().IU().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const OO = this.p_();
        if (!OO) return;
        let yO = OO.customRenderTargets.indexOf(this);
        yO >= 0 && OO.customRenderTargets.splice(yO, 1);
        for (const EO of OO.cameras) yO = EO.customRenderTargets.indexOf(this), yO >= 0 && EO.customRenderTargets.splice(yO, 1);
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
    sO.REFRESHRATE_RENDER_ONCE = mO.REFRESHRATE_RENDER_ONCE, sO.REFRESHRATE_RENDER_ONEVERYFRAME = mO.REFRESHRATE_RENDER_ONEVERYFRAME, sO.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = mO.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(sO.prototype, "noPrePassRenderer") || Object.defineProperty(sO.prototype, "noPrePassRenderer", (0, jO.h)("RenderTargetTexture", "noPrePassRenderer"));
    var oO = EO(42064);
    class iO extends DO.g {
      _gatherImports(OO, yO) {
        OO ? (this._webGPUReady = !0, yO.push(Promise.all([EO.e(402).then((() => EO(65971)))]))) : yO.push(Promise.all([EO.e(403).then((() => EO(65978)))])), super._gatherImports(OO, yO)
      }
      constructor(OO) {
        let yO = arguments.length > 2 ? arguments[2] : void 0;
        const EO = {
          name: OO,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || oO.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: iO.FragmentUrl,
          ...yO
        };
        EO.engine || (EO.engine = oO.d.LastCreatedEngine), super(EO)
      }
    }
    iO.FragmentUrl = "pass";
    class lO extends DO.g {
      _gatherImports(OO, yO) {
        OO ? (this._webGPUReady = !0, yO.push(Promise.all([EO.e(404).then((() => EO(65984)))]))) : yO.push(Promise.all([EO.e(405).then((() => EO(65990)))])), super._gatherImports(OO, yO)
      }
      constructor(OO) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: OO,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || oO.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: lO.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(OO) {
        if (!(OO < 0 || OO > 5)) switch (this._face = OO, this._face) {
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
    lO.FragmentUrl = "passCube";
    (() => {
      var OO;
      let yO, EO = UO,
        kO = [];
      OO = class extends EO {
        get face() {
          return this._effectWrapper.face
        }
        set face(OO) {
          this._effectWrapper.face = OO
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(OO, yO) {
          let EO = arguments.length > 4 ? arguments[4] : void 0;
          const LO = {
            size: "number" === typeof yO ? yO : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: EO,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...yO
          };
          super(OO, iO.FragmentUrl, {
            effectWrapper: "number" !== typeof yO && yO.effectWrapper ? void 0 : new lO(OO, EO, LO),
            ...LO
          }), (0, HO.p)(this, kO)
        }
        static _Parse(yO, EO, kO, LO) {
          return gO.c.Parse((() => new OO(yO.name, yO.options, EO, yO.renderTargetSamplingMode, yO._engine, yO.reusable)), yO, kO, LO)
        }
      }, (() => {
        const LO = "function" === typeof Symbol && Symbol.metadata ? Object.create(EO[Symbol.metadata] ?? null) : void 0;
        yO = [(0, tO.O)()], (0, HO.l)(OO, null, yO, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: OO => "face" in OO,
            get: OO => OO.face
          },
          metadata: LO
        }, null, kO), LO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: LO
        })
      })()
    })();
    var TO = EO(42331);
    TO.i, TO.c;
    EO(55027);
    var uO = EO(42324);
    const qO = "image/png",
      xO = [134, 22, 135, 150, 246, 214, 150, 54];

    function NO(OO) {
      const yO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
      let EO = 0;
      for (let nO = 0; nO < xO.length; nO++)
        if (yO.getUint8(EO++) !== xO[nO]) return cO.e.Error("Not a babylon environment map"), null;
      let kO, LO = "";
      for (; kO = yO.getUint8(EO++);) LO += String.fromCharCode(kO);
      let zO = JSON.parse(LO);
      return zO = IO(zO), zO.binaryDataPosition = EO, zO.specular && (zO.specular.lodGenerationScale = zO.specular.lodGenerationScale || .8), zO
    }

    function IO(OO) {
      if (OO.version > 2) throw new Error(`Unsupported babylon environment map version "${OO.version}". Latest supported version is "2".`);
      return 2 === OO.version ? OO : OO = {
        ...OO,
        version: 2,
        imageType: qO
      }
    }

    function YO(OO, yO) {
      const EO = (yO = IO(yO)).specular;
      let kO = Math.log2(yO.width);
      if (kO = Math.round(kO) + 1, EO.mipmaps.length !== 6 * kO) throw new Error(`Unsupported specular mipmaps number "${EO.mipmaps.length}"`);
      const LO = new Array(kO);
      for (let zO = 0; zO < kO; zO++) {
        LO[zO] = new Array(6);
        for (let kO = 0; kO < 6; kO++) {
          const nO = EO.mipmaps[6 * zO + kO];
          LO[zO][kO] = new Uint8Array(OO.buffer, OO.byteOffset + yO.binaryDataPosition + nO.position, nO.length)
        }
      }
      return LO
    }

    function XO(OO, yO) {
      yO = IO(yO);
      const EO = new Array(6),
        kO = yO.irradiance?.irradianceTexture;
      if (kO) {
        if (6 !== kO.faces.length) throw new Error(`Incorrect irradiance texture faces number "${kO.faces.length}"`);
        for (let LO = 0; LO < 6; LO++) {
          const zO = kO.faces[LO];
          EO[LO] = new Uint8Array(OO.buffer, OO.byteOffset + yO.binaryDataPosition + zO.position, zO.length)
        }
      }
      return EO
    }

    function aO(OO, yO, EO) {
      const kO = (EO = IO(EO)).specular;
      if (!kO) return Promise.resolve([]);
      OO._lodGenerationScale = kO.lodGenerationScale;
      const zO = [],
        nO = YO(yO, EO);
      zO.push(PO(OO, nO, EO.imageType));
      const dO = EO.irradiance?.irradianceTexture;
      if (dO) {
        const kO = XO(yO, EO);
        let nO = null;
        EO.irradiance?.irradianceTexture?.dominantDirection && (nO = LO.p.FromArray(EO.irradiance.irradianceTexture.dominantDirection)), zO.push(rO(OO, kO, dO.size, EO.imageType, nO))
      }
      return Promise.all(zO)
    }
    async function CO(OO, yO, EO, kO, LO, zO, nO, dO, BO, HO, QO) {
      return await new Promise(((hO, VO) => {
        if (EO) {
          const EO = yO.createTexture(null, !0, !0, null, 1, null, (OO => {
            VO(OO)
          }), OO);
          kO?.onEffectCreatedObservable.addOnce((dO => {
            dO.executeWhenCompiled((() => {
              kO.externalTextureSamplerBinding = !0, kO.onApply = kO => {
                kO._bindTexture("textureSampler", EO), kO.setFloat2("scale", 1, yO._features.needsInvertingBitmap && OO instanceof ImageBitmap ? -1 : 1)
              }, yO.scenes.length && (yO.scenes[0].postProcessManager.directRender([kO], HO, !0, zO, nO), yO.restoreDefaultFramebuffer(), EO.dispose(), URL.revokeObjectURL(LO), hO())
            }))
          }))
        } else {
          if (yO._uploadImageToTexture(QO, OO, zO, nO), dO) {
            const EO = BO[nO];
            EO && yO._uploadImageToTexture(EO._texture, OO, zO, 0)
          }
          hO()
        }
      }))
    }
    async function PO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qO;
      const kO = OO.IU();
      OO.format = 5, OO.type = 0, OO.generateMipMaps = !0, OO._cachedAnisotropicFilteringLevel = null, kO.updateTextureSamplingMode(3, OO), await WO(OO, yO, !0, EO), OO.isReady = !0
    }
    async function rO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qO,
        LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const zO = OO.IU(),
        nO = new dO.e(zO, 5),
        HO = new BO.e(zO, nO);
      OO._irradianceTexture = HO, HO._dominantDirection = LO, nO.isCube = !0, nO.format = 5, nO.type = 0, nO.generateMipMaps = !0, nO._cachedAnisotropicFilteringLevel = null, nO.generateMipMaps = !0, nO.width = EO, nO.height = EO, zO.updateTextureSamplingMode(3, nO), await WO(nO, [yO], !1, kO), zO.generateMipMapsForCubemap(nO), nO.isReady = !0
    }
    async function WO(OO, yO, LO) {
      let nO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qO;
      if (!(0, kO.j)(OO.width)) throw new Error("Texture size must be a power of two");
      const HO = (0, zO.f)(OO.width) + 1,
        QO = OO.IU();
      let hO = !1,
        VO = !1,
        tO = null,
        gO = null,
        wO = null;
      const bO = QO.getCaps();
      bO.textureLOD ? QO._features.supportRenderAndCopyToLodForFloatTextures ? bO.textureHalfFloatRender && bO.textureHalfFloatLinearFiltering ? (hO = !0, OO.type = 2) : bO.textureFloatRender && bO.textureFloatLinearFiltering && (hO = !0, OO.type = 1) : hO = !1 : (hO = !1, VO = LO);
      let DO = 0;
      if (hO) QO.isWebGPU ? (DO = 1, await EO.e(383).then((() => EO(65909)))) : await EO.e(373).then((() => EO(65911))), tO = new UO("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, QO, !1, void 0, OO.type, void 0, null, !1, void 0, DO), OO._isRGBD = !1, OO.invertY = !1, gO = QO.createRenderTargetCubeTexture(OO.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: OO.type,
        format: 5
      });
      else if (OO._isRGBD = !0, OO.invertY = !0, VO) {
        const yO = 3;
        wO = {};
        const EO = OO._lodGenerationScale,
          kO = OO._lodGenerationOffset;
        for (let LO = 0; LO < yO; LO++) {
          const zO = (HO - 1) * EO + kO,
            nO = kO + (zO - kO) * (1 - LO / (yO - 1)),
            hO = Math.round(Math.min(Math.max(nO, 0), zO)),
            VO = new dO.e(QO, 2);
          VO.isCube = !0, VO.invertY = !0, VO.generateMipMaps = !1, QO.updateTextureSamplingMode(2, VO);
          const tO = new BO.e(null);
          switch (tO._isCube = !0, tO._texture = VO, wO[hO] = tO, LO) {
            case 0:
              OO._lodTextureLow = tO;
              break;
            case 1:
              OO._lodTextureMid = tO;
              break;
            case 2:
              OO._lodTextureHigh = tO
          }
        }
      }
      const RO = [];
      for (let EO = 0; EO < yO.length; EO++)
        for (let kO = 0; kO < 6; kO++) {
          const LO = yO[EO][kO],
            zO = (0, uO.l)(LO),
            dO = new Blob([zO], {
              type: nO
            }),
            BO = URL.createObjectURL(dO);
          let HO;
          if (QO._features.forceBitmapOverHTMLImageElement) HO = QO.createImageBitmap(dO, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async yO => await CO(yO, QO, hO, tO, BO, kO, EO, VO, wO, gO, OO)));
          else {
            const yO = new Image;
            yO.src = BO, HO = new Promise(((LO, zO) => {
              yO.onload = () => {
                CO(yO, QO, hO, tO, BO, kO, EO, VO, wO, gO, OO).then((() => LO())).catch((OO => {
                  zO(OO)
                }))
              }, yO.onerror = OO => {
                zO(OO)
              }
            }))
          }
          RO.push(HO)
        }
      if (await Promise.all(RO), yO.length < HO) {
        let EO;
        const kO = Math.pow(2, HO - 1 - yO.length),
          LO = kO * kO * 4;
        switch (OO.type) {
          case 0:
            EO = new Uint8Array(LO);
            break;
          case 2:
            EO = new Uint16Array(LO);
            break;
          case 1:
            EO = new Float32Array(LO)
        }
        for (let zO = yO.length; zO < HO; zO++)
          for (let yO = 0; yO < 6; yO++) QO._uploadArrayBufferViewToTexture(gO?.texture || OO, EO, yO, zO)
      }
      if (gO) {
        const yO = OO._irradianceTexture;
        OO._irradianceTexture = null, QO._releaseTexture(OO), gO._swapAndDie(OO), OO._irradianceTexture = yO
      }
      tO && tO.dispose(), VO && (OO._lodTextureHigh && OO._lodTextureHigh._texture && (OO._lodTextureHigh._texture.isReady = !0), OO._lodTextureMid && OO._lodTextureMid._texture && (OO._lodTextureMid._texture.isReady = !0), OO._lodTextureLow && OO._lodTextureLow._texture && (OO._lodTextureLow._texture.isReady = !0))
    }

    function AO(OO, yO) {
      const EO = (yO = IO(yO)).irradiance;
      if (!EO) return;
      const kO = new nO.c;
      LO.p.FromArrayToRef(EO.x, 0, kO.x), LO.p.FromArrayToRef(EO.y, 0, kO.y), LO.p.FromArrayToRef(EO.z, 0, kO.z), LO.p.FromArrayToRef(EO.xx, 0, kO.xx), LO.p.FromArrayToRef(EO.yy, 0, kO.yy), LO.p.FromArrayToRef(EO.zz, 0, kO.zz), LO.p.FromArrayToRef(EO.yz, 0, kO.yz), LO.p.FromArrayToRef(EO.zx, 0, kO.zx), LO.p.FromArrayToRef(EO.xy, 0, kO.xy), OO._sphericalPolynomial = kO
    }
    var eO = EO(54987);
    let SO = !1;
    class MO {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(OO, yO, EO, kO, LO) {
        if (Array.isArray(OO)) return;
        const zO = NO(OO);
        if (zO) {
          yO.width = zO.width, yO.height = zO.width;
          try {
            SO || (SO = !0, BO.e.prototype._sphericalPolynomialTargetSize = 0, BO.e.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(BO.e.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = eO.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((OO => {
                    this._texture._sphericalPolynomial = OO, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(OO) {
                this._texture && (this._texture._sphericalPolynomial = OO)
              },
              enumerable: !0,
              configurable: !0
            })), AO(yO, zO), aO(yO, OO, zO).then((() => {
              yO.isReady = !0, yO.onLoadedObservable.notifyObservers(yO), yO.onLoadedObservable.clear(), kO && kO()
            }), (OO => {
              LO?.("Can not upload environment levels", OO)
            }))
          } catch (nO) {
            LO?.("Can not upload environment file", nO)
          }
        } else LO && LO("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55024: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => HO,
      g: () => QO
    });
    var kO = EO(42406),
      LO = EO(42502),
      zO = EO(42057),
      nO = EO(42074),
      dO = EO(42585);
    const BO = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class HO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BO;
        this._fullscreenViewport = new LO.c(0, 0, 1, 1);
        const EO = yO.positions ?? BO.positions,
          zO = yO.indices ?? BO.indices;
        this.engine = OO, this._vertexBuffers = {
          [kO.h.PositionKind]: new kO.h(OO, EO, kO.h.PositionKind, !1, !1, 2)
        }, this._indexBuffer = OO.createIndexBuffer(zO), this._indexBufferLength = zO.length, this._onContextRestoredObserver = OO.aEO.add((() => {
          this._indexBuffer = OO.createIndexBuffer(zO);
          for (const OO in this._vertexBuffers) {
            this._vertexBuffers[OO]._rebuild()
          }
        }))
      }
      setViewport() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(OO)
      }
      bindBuffers(OO) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, OO)
      }
      applyEffectWrapper(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = yO, this.engine.stencilState.stencilTest = EO, this.engine.enableEffect(OO.drawWrapper), this.bindBuffers(OO.effect), OO.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(OO) {
        return void 0 !== OO.renderTarget
      }
      render(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!OO.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const EO = null === yO ? null : this._isRenderTargetTexture(yO) ? yO.renderTarget : yO;
        EO && this.engine.bindFramebuffer(EO), this.applyEffectWrapper(OO), this.draw(), EO && this.engine.unBindFramebuffer(EO), this.restoreStates()
      }
      dispose() {
        const OO = this._vertexBuffers[kO.h.PositionKind];
        OO && (OO.dispose(), delete this._vertexBuffers[kO.h.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.aEO.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class QO {
      static RegisterShaderCodeProcessing(OO, yO) {
        yO ? QO._CustomShaderCodeProcessing[OO ?? ""] = yO : delete QO._CustomShaderCodeProcessing[OO ?? ""]
      }
      static _GetShaderCodeProcessing(OO) {
        return QO._CustomShaderCodeProcessing[OO] ?? QO._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(OO) {
        this.options.name = OO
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
      set effect(OO) {
        this._drawWrapper.effect = OO
      }
      constructor(OO) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new zO.c(void 0, !0), this.onApplyObservable = new zO.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...OO,
          name: OO.name || "effectWrapper",
          engine: OO.engine,
          uniforms: OO.uniforms || OO.uniformNames || [],
          uniformNames: void 0,
          samplers: OO.samplers || OO.samplerNames || [],
          samplerNames: void 0,
          attributeNames: OO.attributeNames || ["position"],
          uniformBuffers: OO.uniformBuffers || [],
          defines: OO.defines || "",
          useShaderStore: OO.useShaderStore || !1,
          vertexUrl: OO.vertexUrl || OO.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: OO.fragmentShader || "pass",
          indexParameters: OO.indexParameters,
          blockCompilation: OO.blockCompilation || !1,
          shaderLanguage: OO.shaderLanguage || 0,
          onCompiled: OO.onCompiled || void 0,
          extraInitializations: OO.extraInitializations || void 0,
          extraInitializationsAsync: OO.extraInitializationsAsync || void 0,
          useAsPostProcess: OO.useAsPostProcess ?? !1,
          allowEmptySourceTexture: OO.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), OO.vertexUrl || OO.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.aEO.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new dO.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const yO = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, yO, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          kO = arguments.length > 2 ? arguments[2] : void 0,
          LO = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, LO && this._importPromises.push(...LO);
        const zO = this.options.engine.isWebGPU && !QO.ForceGLSL;
        this._gatherImports(zO, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(zO && this._webGPUReady ? EO.e(394).then((() => EO(65913))) : EO.e(395).then((() => EO(65920)))), void 0 !== kO && kO(zO, this._importPromises), zO && this._webGPUReady && (this.options.shaderLanguage = 1), OO || this.updateEffect(yO)
      }
      updateEffect() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kO = arguments.length > 3 ? arguments[3] : void 0,
          LO = arguments.length > 4 ? arguments[4] : void 0,
          zO = arguments.length > 5 ? arguments[5] : void 0,
          dO = arguments.length > 6 ? arguments[6] : void 0,
          BO = arguments.length > 7 ? arguments[7] : void 0;
        const HO = QO._GetShaderCodeProcessing(this.name);
        if (HO?.defineCustomBindings) {
          const kO = yO?.slice() ?? [];
          kO.push(...this.options.uniforms);
          const LO = EO?.slice() ?? [];
          LO.push(...this.options.samplers), OO = HO.defineCustomBindings(this.name, OO, kO, LO), yO = kO, EO = LO
        }
        this.options.defines = OO || "";
        const hO = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let VO;
        VO = this.options.extraInitializationsAsync ? async () => {
          await (hO?.()), await this.options.extraInitializationsAsync()
        }: hO, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: dO ?? this._shaderPath.vertex,
          fragment: BO ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: yO || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: EO || this.options.samplers,
          defines: null !== OO ? OO : "",
          fallbacks: null,
          onCompiled: LO ?? this.options.onCompiled,
          onError: zO ?? null,
          indexParameters: kO || this.options.indexParameters,
          processCodeAfterIncludes: HO?.processCodeAfterIncludes ? (OO, yO) => HO.processCodeAfterIncludes(this.name, OO, yO) : null,
          processFinalCode: HO?.processFinalCode ? (OO, yO) => HO.processFinalCode(this.name, OO, yO) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: VO
        }, this.options.engine) : this._drawWrapper.effect = new nO.d(this._shaderPath, this.options.attributeNames, yO || this.options.uniforms, EO || this.options.samplerNames, this.options.engine, OO, void 0, LO || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, VO), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !OO && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), QO._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.IU().aEO.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    QO.ForceGLSL = !1, QO._CustomShaderCodeProcessing = {}
  },
  54987: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => HO
    });
    var kO = EO(42213),
      LO = EO(42229),
      zO = EO(42208),
      nO = EO(42222),
      dO = EO(42297);
    class BO {
      constructor(OO, yO, EO, kO) {
        this.name = OO, this.worldAxisForNormal = yO, this.worldAxisForFileX = EO, this.worldAxisForFileY = kO
      }
    }
    class HO {
      static _NearestPow2Floor(OO) {
        return OO <= 1 ? 1 : 1 << Math.floor(Math.log2(OO))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(OO) {
        if (!OO.isCube) return null;
        OO.p_()?.IU().flushFramebuffer();
        const yO = OO.getSize().width,
          EO = OO._sphericalPolynomialTargetSize,
          kO = EO > 0 ? this._NearestPow2Floor(EO) : 0,
          LO = !OO.noMipmap && !0 === OO._texture?.generateMipMaps,
          zO = kO > 0 && kO < yO && LO,
          nO = zO ? Math.max(0, Math.round(Math.log2(yO / kO))) : 0,
          dO = zO ? Math.max(1, Math.floor(yO / Math.pow(2, nO))) : yO,
          BO = OO.readPixels(0, nO, void 0, !1),
          HO = OO.readPixels(1, nO, void 0, !1);
        let QO, hO;
        OO.isRenderTarget ? (QO = OO.readPixels(3, nO, void 0, !1), hO = OO.readPixels(2, nO, void 0, !1)) : (QO = OO.readPixels(2, nO, void 0, !1), hO = OO.readPixels(3, nO, void 0, !1));
        const VO = OO.readPixels(4, nO, void 0, !1),
          tO = OO.readPixels(5, nO, void 0, !1),
          gO = OO.gammaSpace,
          wO = kO > 0 && kO < yO && !zO;
        return new Promise((OO => {
          Promise.all([HO, BO, QO, hO, VO, tO]).then((EO => {
            let [LO, zO, nO, BO, HO, QO] = EO, hO = dO;
            if (wO) {
              const OO = 4;
              LO = this._DownsampleFace(LO, yO, kO, OO), zO = this._DownsampleFace(zO, yO, kO, OO), nO = this._DownsampleFace(nO, yO, kO, OO), BO = this._DownsampleFace(BO, yO, kO, OO), HO = this._DownsampleFace(HO, yO, kO, OO), QO = this._DownsampleFace(QO, yO, kO, OO), hO = kO
            }
            const VO = {
              size: hO,
              right: zO,
              left: LO,
              up: nO,
              down: BO,
              front: HO,
              back: QO,
              format: 5,
              type: LO instanceof Float32Array ? 1 : 0,
              gammaSpace: gO
            };
            OO(this.ConvertCubeMapToSphericalPolynomial(VO))
          }))
        }))
      }
      static _AreaElement(OO, yO) {
        return Math.atan2(OO * yO, Math.sqrt(OO * OO + yO * yO + 1))
      }
      static _DownsampleFace(OO, yO, EO, kO) {
        const LO = OO instanceof Float32Array ? OO : Float32Array.from(OO),
          zO = EO * EO * kO,
          nO = new Float32Array(zO),
          dO = yO / EO,
          BO = 1 / (dO * dO);
        for (let QO = 0; QO < EO; QO++) {
          const OO = Math.floor(QO * dO),
            zO = Math.floor((QO + 1) * dO);
          for (let HO = 0; HO < EO; HO++) {
            const hO = Math.floor(HO * dO),
              VO = Math.floor((HO + 1) * dO),
              tO = (QO * EO + HO) * kO;
            for (let EO = 0; EO < kO; EO++) {
              let dO = 0;
              for (let nO = OO; nO < zO; nO++)
                for (let OO = hO; OO < VO; OO++) dO += LO[(nO * yO + OO) * kO + EO];
              nO[tO + EO] = dO * BO
            }
          }
        }
        if (OO instanceof Float32Array) return nO;
        const HO = new(0, OO.constructor)(zO);
        for (let QO = 0; QO < zO; QO++) HO[QO] = nO[QO] + .5 | 0;
        return HO
      }
      static ConvertCubeMapToSphericalPolynomial(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const EO = yO > 0 ? this._NearestPow2Floor(yO) : 0;
        if (EO > 0 && OO.size > EO) {
          const yO = 5 === OO.format ? 4 : 3,
            kO = ["right", "left", "up", "down", "front", "back"],
            LO = {};
          for (const zO of kO) LO[zO] = this._DownsampleFace(OO[zO], OO.size, EO, yO);
          OO = {
            ...OO,
            ...LO,
            size: EO
          }
        }
        const kO = new zO.b;
        let BO = 0;
        const HO = 2 / OO.size,
          QO = HO,
          hO = .5 * HO,
          VO = hO - 1;
        for (let zO = 0; zO < 6; zO++) {
          const yO = this._FileFaces[zO],
            EO = OO[yO.name];
          let tO = VO;
          const gO = 5 === OO.format ? 4 : 3;
          for (let zO = 0; zO < OO.size; zO++) {
            let wO = VO;
            for (let QO = 0; QO < OO.size; QO++) {
              const VO = yO.worldAxisForFileX.scale(wO).add(yO.worldAxisForFileY.scale(tO)).add(yO.worldAxisForNormal);
              VO.normalize();
              const bO = this._AreaElement(wO - hO, tO - hO) - this._AreaElement(wO - hO, tO + hO) - this._AreaElement(wO + hO, tO - hO) + this._AreaElement(wO + hO, tO + hO);
              let DO = EO[zO * OO.size * gO + QO * gO + 0],
                UO = EO[zO * OO.size * gO + QO * gO + 1],
                RO = EO[zO * OO.size * gO + QO * gO + 2];
              isNaN(DO) && (DO = 0), isNaN(UO) && (UO = 0), isNaN(RO) && (RO = 0), 0 === OO.type && (DO /= 255, UO /= 255, RO /= 255), OO.gammaSpace && (DO = Math.pow((0, LO.b)(DO), nO.g), UO = Math.pow((0, LO.b)(UO), nO.g), RO = Math.pow((0, LO.b)(RO), nO.g));
              const KO = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const OO = Math.max(DO, UO, RO);
                if (OO > KO) {
                  const yO = KO / OO;
                  DO *= yO, UO *= yO, RO *= yO
                }
              } else DO = (0, LO.b)(DO, 0, KO), UO = (0, LO.b)(UO, 0, KO), RO = (0, LO.b)(RO, 0, KO);
              const cO = new dO.d(DO, UO, RO);
              kO.addLight(VO, cO, bO), BO += bO, wO += HO
            }
            tO += QO
          }
        }
        const tO = 6 * (4 * Math.PI) / 6 / BO;
        return kO.scaleInPlace(tO), kO.convertIncidentRadianceToIrradiance(), kO.convertIrradianceToLambertianRadiance(), zO.c.FromHarmonics(kO)
      }
    }
    HO._FileFaces = [new BO("right", new kO.p(1, 0, 0), new kO.p(0, 0, -1), new kO.p(0, -1, 0)), new BO("left", new kO.p(-1, 0, 0), new kO.p(0, 0, 1), new kO.p(0, -1, 0)), new BO("up", new kO.p(0, 1, 0), new kO.p(1, 0, 0), new kO.p(0, 0, 1)), new BO("down", new kO.p(0, -1, 0), new kO.p(1, 0, 0), new kO.p(0, 0, -1)), new BO("front", new kO.p(0, 0, 1), new kO.p(1, 0, 0), new kO.p(0, -1, 0)), new BO("back", new kO.p(0, 0, -1), new kO.p(-1, 0, 0), new kO.p(0, -1, 0))], HO.MAX_HDRI_VALUE = 4096, HO.PRESERVE_CLAMPED_COLORS = !1
  },
  55027: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      Dispose: () => UO,
      DumpData: () => DO,
      DumpDataAsync: () => bO,
      DumpFramebuffer: () => wO,
      DumpTools: () => RO,
      EncodeImageAsync: () => gO,
      RegisterDumpTools: () => cO
    });
    var kO = EO(42254),
      LO = EO(55024),
      zO = EO(42358),
      nO = EO(42229),
      dO = EO(42064),
      BO = EO(42079),
      HO = EO(42318),
      QO = EO(42259);
    let hO = null;
    async function VO() {
      return hO || (hO = async function() {
        const OO = dO.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        OO instanceof OffscreenCanvas && BO.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: yO
        } = await Promise.resolve().then((() => EO(42071)));
        if (!yO.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const kO = new yO(OO, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        dO.d.Instances.pop(), dO.d.OnEnginesDisposedObservable.add((OO => {
          kO && OO !== kO && !kO.YM && 0 === dO.d.Instances.length && UO()
        })), kO.getCaps().parallelShaderCompile = void 0;
        const zO = new LO.d(kO),
          {
            passPixelShader: nO
          } = await EO.e(403).then((() => EO(65978))),
          HO = new LO.g({
            engine: kO,
            name: nO.name,
            fragmentShader: nO.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: OO,
          dumpEngine: {
            engine: kO,
            renderer: zO,
            wrapper: HO
          }
        }
      }()), await hO
    }
    let tO = (() => {
      var OO;
      let yO, EO = [];
      return OO = class {
        static async EncodeImageAsync(OO, yO, EO, kO, LO, nO) {
          const dO = await VO(),
            BO = dO.dumpEngine;
          BO.engine.setSize(yO, EO, !0);
          const HO = BO.engine.createRawTexture(OO, yO, EO, 5, !1, !LO, 1);
          return BO.renderer.setViewport(), BO.renderer.applyEffectWrapper(BO.wrapper), BO.wrapper.effect._bindTexture("textureSampler", HO), BO.renderer.draw(), HO.dispose(), await new Promise(((OO, yO) => {
            zO.i.ToBlob(dO.canvas, (EO => {
              EO ? OO(EO) : yO(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), kO, nO)
          }))
        }
      }, (() => {
        const LO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        yO = [QO.f], (0, kO.l)(OO, null, yO, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: OO => "EncodeImageAsync" in OO,
            get: OO => OO.EncodeImageAsync
          },
          metadata: LO
        }, null, EO), LO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: LO
        }), (0, kO.p)(OO, EO)
      })(), OO
    })();
    const gO = tO.EncodeImageAsync;
    async function wO(OO, yO, EO, kO) {
      let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        zO = arguments.length > 5 ? arguments[5] : void 0,
        nO = arguments.length > 6 ? arguments[6] : void 0;
      const dO = await EO.readPixels(0, 0, OO, yO);
      DO(OO, yO, new Uint8Array(dO.buffer), kO, LO, zO, !0, void 0, nO)
    }
    async function bO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        LO = arguments.length > 4 ? arguments[4] : void 0,
        dO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        QO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        hO = arguments.length > 7 ? arguments[7] : void 0;
      if (EO instanceof Float32Array) {
        const OO = new Uint8Array(EO.length);
        let yO = EO.length;
        for (; yO--;) {
          const kO = EO[yO];
          OO[yO] = Math.round(255 * (0, nO.b)(kO))
        }
        EO = OO
      }
      const VO = await tO.EncodeImageAsync(EO, OO, yO, kO, dO, hO);
      void 0 !== LO && zO.i.DownloadBlob(VO, LO), VO.type !== kO && BO.e.Warn(`DumpData: The requested mimeType '${kO}' is not supported. The result has mimeType '${VO.type}' instead.`);
      const gO = await VO.arrayBuffer();
      return QO ? gO : `data:${kO};base64,${(0,HO.e)(gO)}`
    }

    function DO(OO, yO, EO, kO) {
      let LO = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== LO || kO || (LO = ""), bO(OO, yO, EO, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", LO, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((OO => {
        kO && kO(OO)
      }))
    }

    function UO() {
      hO && (hO?.then((OO => {
        OO.canvas instanceof HTMLCanvasElement && OO.canvas.remove(), OO.dumpEngine && (OO.dumpEngine.engine.dispose(), OO.dumpEngine.renderer.dispose(), OO.dumpEngine.wrapper.dispose())
      })), hO = null)
    }
    const RO = {
      DumpData: DO,
      DumpDataAsync: bO,
      DumpFramebuffer: wO,
      Dispose: UO
    };
    let KO = !1;

    function cO() {
      if (KO) return;
      KO = !0;
      zO.i.DumpData = DO, zO.i.DumpDataAsync = bO, zO.i.DumpFramebuffer = wO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);