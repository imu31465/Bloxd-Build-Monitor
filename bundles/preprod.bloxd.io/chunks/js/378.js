export const id = 378;
export const ids = [378];
export const modules = {
  56097: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      _ENVTextureLoader: () => nO
    });
    var TO = MO(43122),
      SO = MO(43183),
      HO = MO(43201),
      IO = MO(43175),
      uO = MO(43022),
      kO = MO(43220),
      aO = (MO(43316), MO(43223)),
      QO = MO(43336),
      LO = MO(43027),
      gO = MO(43044),
      zO = MO(43227),
      EO = MO(43247),
      PO = MO(43214),
      xO = MO(43088),
      XO = MO(56104);
    let pO = (() => {
        var OO;
        let DO, HO, IO, uO, kO, gO, xO, pO, wO, ZO, KO, UO, sO, AO, RO, jO, eO = [],
          yO = [],
          iO = [],
          YO = [],
          WO = [],
          fO = [],
          NO = [],
          lO = [],
          dO = [],
          qO = [],
          hO = [],
          rO = [],
          cO = [],
          JO = [],
          BO = [],
          mO = [],
          FO = [],
          tO = [],
          oO = [],
          vO = [],
          VO = [],
          bO = [],
          GO = [],
          nO = [],
          OD = [],
          DD = [],
          MD = [],
          TD = [],
          SD = [];
        return OO = class {
          static get ForceGLSL() {
            return XO.e.ForceGLSL
          }
          static set ForceGLSL(OO) {
            XO.e.ForceGLSL = OO
          }
          static RegisterShaderCodeProcessing(OO, DO) {
            XO.e.RegisterShaderCodeProcessing(OO, DO)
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
            return this.zMO
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.EMO(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(DO, MO, TO, HO, IO, uO) {
            let kO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              gO = arguments.length > 7 ? arguments[7] : void 0,
              zO = arguments.length > 8 ? arguments[8] : void 0,
              EO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              PO = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              xO = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              pO = arguments.length > 12 ? arguments[12] : void 0,
              wO = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              ZO = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              KO = arguments.length > 15 ? arguments[15] : void 0,
              UO = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, aO.m)(this, eO), null), this.uniqueId = (0, aO.m)(this, yO, void 0), this.width = ((0, aO.m)(this, iO), (0, aO.m)(this, YO, -1)), this.height = ((0, aO.m)(this, WO), (0, aO.m)(this, fO, -1)), this.nodeMaterialSource = ((0, aO.m)(this, NO), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, aO.m)(this, lO, void 0), this.clearColor = ((0, aO.m)(this, dO), (0, aO.m)(this, qO, void 0)), this.autoClear = ((0, aO.m)(this, hO), (0, aO.m)(this, rO, !0)), this.forceAutoClearInAlphaMode = ((0, aO.m)(this, cO), (0, aO.m)(this, JO, !1)), this.alphaConstants = ((0, aO.m)(this, BO), (0, aO.m)(this, mO, void 0)), this.animations = ((0, aO.m)(this, FO), []), this.enablePixelPerfectMode = (0, aO.m)(this, tO, !1), this.forceFullscreenViewport = ((0, aO.m)(this, oO), (0, aO.m)(this, vO, !0)), this.inspectableCustomProperties = (0, aO.m)(this, VO), this.scaleMode = (0, aO.m)(this, bO, 1), this.alwaysForcePOT = ((0, aO.m)(this, GO), (0, aO.m)(this, nO, !1)), this._samples = ((0, aO.m)(this, OD), (0, aO.m)(this, DD, 1)), this.adaptScaleToCurrentViewport = ((0, aO.m)(this, MD), (0, aO.m)(this, TD, !1)), this.doNotSerialize = ((0, aO.m)(this, SD), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new QO.h(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new SO.m(1, 1), this._texelSize = SO.m.Zero(), this.onActivateObservable = new LO.b, this.onSizeChangedObservable = new LO.b, this.onApplyObservable = new LO.b, this.onBeforeRenderObservable = new LO.b, this.onAfterRenderObservable = new LO.b, this.mG = new LO.b, CO();
            let sO, AO = 1,
              RO = null;
            if (TO && !Array.isArray(TO)) {
              const OO = TO;
              TO = OO.uniforms ?? null, HO = OO.samplers ?? null, AO = OO.size ?? 1, uO = OO.camera ?? null, kO = OO.samplingMode ?? 1, gO = OO.engine, zO = OO.reusable, EO = Array.isArray(OO.defines) ? OO.defines.join("\n") : OO.defines ?? null, PO = OO.textureType ?? 0, xO = OO.vertexUrl ?? "postprocess", pO = OO.indexParameters, wO = OO.blockCompilation ?? !1, ZO = OO.textureFormat ?? 5, KO = OO.shaderLanguage ?? 0, RO = OO.uniformBuffers ?? null, UO = OO.extraInitializations, sO = OO.effectWrapper
            } else IO && (AO = "number" === typeof IO ? IO : {
              width: IO.width,
              height: IO.height
            });
            if (this._useExistingThinPostProcess = !!sO, this._effectWrapper = sO ?? new XO.e({
                name: DO,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: MO,
                engine: gO || uO?.iG().Dp(),
                uniforms: TO,
                samplers: HO,
                uniformBuffers: RO,
                defines: EO,
                vertexUrl: xO,
                indexParameters: pO,
                blockCompilation: !0,
                shaderLanguage: KO,
                extraInitializations: void 0
              }), this.name = DO, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != uO ? (this.zMO = uO, this._scene = uO.iG(), uO.attachPostProcess(this), this._engine = this._scene.Dp(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : gO && (this._engine = gO, this._engine.postProcesses.push(this)), this._options = AO, this.renderTargetSamplingMode = kO || 1, this._reusable = zO || !1, this._textureType = PO, this._textureFormat = ZO, this._shaderLanguage = KO || 0, this._samplers = HO || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = MO, this._vertexUrl = xO, this._parameters = TO || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = RO || [], this._indexParameters = pO, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const DO = [];
              this._gatherImports(this._engine.isWebGPU && !OO.ForceGLSL, DO), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(wO, EO, UO, DO)
            }
          }
          _gatherImports() {
            let OO = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? OO.push(Promise.all([MO.e(410).then((() => MO(67212)))])) : OO.push(Promise.all([MO.e(411).then((() => MO(67217)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          Dp() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(OO) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = OO, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new QO.h(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              TO = arguments.length > 3 ? arguments[3] : void 0,
              SO = arguments.length > 4 ? arguments[4] : void 0,
              HO = arguments.length > 5 ? arguments[5] : void 0,
              IO = arguments.length > 6 ? arguments[6] : void 0,
              uO = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(OO, DO, MO, TO, SO, HO, IO, uO), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let SO = 0; SO < this._textureCache.length; SO++)
              if (this._textureCache[SO].texture.width === OO.width && this._textureCache[SO].texture.height === OO.height && this._textureCache[SO].postProcessChannel === MO && this._textureCache[SO].texture._generateDepthBuffer === DO.generateDepthBuffer && this._textureCache[SO].texture.samples === DO.samples) return this._textureCache[SO].texture;
            const TO = this._engine.createRenderTargetTexture(OO, DO);
            return this._textureCache.push({
              texture: TO,
              postProcessChannel: MO,
              lastUsedRenderId: -1
            }), TO
          }
          _flushTextureCache() {
            const OO = this._renderId;
            for (let DO = this._textureCache.length - 1; DO >= 0; DO--)
              if (OO - this._textureCache[DO].lastUsedRenderId > 100) {
                let OO = !1;
                for (let MO = 0; MO < this._textures.length; MO++)
                  if (this._textures.data[MO] === this._textureCache[DO].texture) {
                    OO = !0;
                    break
                  } OO || (this._textureCache[DO].texture.dispose(), this._textureCache.splice(DO, 1))
              }
          }
          resize(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = OO, this.height = DO;
            let HO = null;
            if (MO)
              for (let kO = 0; kO < MO._postProcesses.length; kO++)
                if (null !== MO._postProcesses[kO]) {
                  HO = MO._postProcesses[kO];
                  break
                } const IO = {
                width: this.width,
                height: this.height
              },
              uO = {
                generateMipMaps: TO,
                generateDepthBuffer: SO || HO === this,
                generateStencilBuffer: (SO || HO === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(IO, uO, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(IO, uO, 1)), this._texelSize.EMO(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let OO;
            if (this._shareOutputWithPostProcess) OO = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) OO = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let DO;
              OO = this.inputTexture;
              for (let MO = 0; MO < this._textureCache.length; MO++)
                if (this._textureCache[MO].texture === OO) {
                  DO = this._textureCache[MO];
                  break
                } DO && (DO.lastUsedRenderId = this._renderId)
            }
            return OO
          }
          activate(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              MO = arguments.length > 2 ? arguments[2] : void 0;
            const SO = null === OO || void 0 !== OO.cameraRigMode ? OO || this.zMO : null,
              HO = SO?.iG() ?? OO,
              IO = HO.Dp(),
              uO = IO.getCaps().maxTextureSize,
              kO = (DO ? DO.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              aO = (DO ? DO.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let QO = this._options.width || kO,
              LO = this._options.height || aO;
            const gO = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let zO = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const OO = IO.currentViewport;
                OO && (QO *= OO.width, LO *= OO.height)
              }(gO || this.alwaysForcePOT) && (this._options.width || (QO = IO.needPOTTextures ? (0, TO.g)(QO, uO, this.scaleMode) : QO), this._options.height || (LO = IO.needPOTTextures ? (0, TO.g)(LO, uO, this.scaleMode) : LO)), this.width === QO && this.height === LO && (zO = this._getTarget()) || this.resize(QO, LO, SO, gO, MO), this._textures.forEach((OO => {
                OO.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(OO, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return zO || (zO = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.EMO(kO / QO, aO / LO), this._engine.bindFramebuffer(zO, 0, kO, aO, this.forceFullscreenViewport)) : (this._scaleRatio.EMO(1, 1), this._engine.bindFramebuffer(zO, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(SO), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : HO.clearColor, HO._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), zO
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
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.Dp().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), OO = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", OO?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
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
            let DO;
            if (OO = OO || this.zMO, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (DO = this._parentContainer.postProcesses.indexOf(this), DO > -1 && this._parentContainer.postProcesses.splice(DO, 1), this._parentContainer = null), DO = this._engine.postProcesses.indexOf(this), -1 !== DO && this._engine.postProcesses.splice(DO, 1), this.mG.notifyObservers(), OO) {
              if (OO.detachPostProcess(this), DO = OO._postProcesses.indexOf(this), 0 === DO && OO._postProcesses.length > 0) {
                const OO = this.zMO._getFirstPostProcess();
                OO && OO.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const OO = EO.d.Serialize(this),
              DO = this.getCamera() || this._scene && this._scene.activeCamera;
            return OO.customType = "BABYLON." + this.getClassName(), OO.cameraId = DO ? DO.id : null, OO.reusable = this._reusable, OO.textureType = this._textureType, OO.fragmentUrl = this._fragmentUrl, OO.parameters = this._parameters, OO.samplers = this._samplers, OO.uniformBuffers = this._uniformBuffers, OO.options = this._options, OO.defines = this._postProcessDefines, OO.textureFormat = this._textureFormat, OO.vertexUrl = this._vertexUrl, OO.indexParameters = this._indexParameters, OO
          }
          clone() {
            const DO = this.serialize();
            DO._engine = this._engine, DO.cameraId = null;
            const MO = OO.Parse(DO, this._scene, "");
            return MO ? (MO.onActivateObservable = this.onActivateObservable.clone(), MO.onSizeChangedObservable = this.onSizeChangedObservable.clone(), MO.onApplyObservable = this.onApplyObservable.clone(), MO.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), MO.onAfterRenderObservable = this.onAfterRenderObservable.clone(), MO._prePassEffectConfiguration = this._prePassEffectConfiguration, MO) : null
          }
          static Parse(OO, DO, MO) {
            const TO = (0, PO.b)(OO.customType);
            if (!TO || !TO._Parse) return null;
            const SO = DO ? DO.getCameraById(OO.cameraId) : null;
            return TO._Parse(OO, SO, DO, MO)
          }
          static _Parse(DO, MO, TO, SO) {
            return EO.d.Parse((() => new OO(DO.name, DO.fragmentUrl, DO.parameters, DO.samplers, DO.options, MO, DO.renderTargetSamplingMode, DO._engine, DO.reusable, DO.defines, DO.textureType, DO.vertexUrl, DO.indexParameters, !1, DO.textureFormat)), DO, TO, SO)
          }
        }, (() => {
          const MO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          DO = [(0, zO.J)()], HO = [(0, zO.J)()], IO = [(0, zO.J)()], uO = [(0, zO.J)()], kO = [(0, zO.J)()], gO = [(0, zO.o)()], xO = [(0, zO.J)()], pO = [(0, zO.J)()], wO = [(0, zO.J)()], ZO = [(0, zO.J)()], KO = [(0, zO.J)()], UO = [(0, zO.J)()], sO = [(0, zO.J)()], AO = [(0, zO.J)()], RO = [(0, zO.J)("samples")], jO = [(0, zO.J)()], (0, aO.j)(OO, null, HO, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: OO => "name" in OO,
              get: OO => OO.name
            },
            metadata: MO
          }, null, eO), (0, aO.j)(OO, null, wO, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: OO => "alphaMode" in OO,
              get: OO => OO.alphaMode
            },
            metadata: MO
          }, null, eO), (0, aO.j)(null, null, DO, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: OO => "uniqueId" in OO,
              get: OO => OO.uniqueId,
              set: (OO, DO) => {
                OO.uniqueId = DO
              }
            },
            metadata: MO
          }, yO, iO), (0, aO.j)(null, null, IO, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: OO => "width" in OO,
              get: OO => OO.width,
              set: (OO, DO) => {
                OO.width = DO
              }
            },
            metadata: MO
          }, YO, WO), (0, aO.j)(null, null, uO, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: OO => "height" in OO,
              get: OO => OO.height,
              set: (OO, DO) => {
                OO.height = DO
              }
            },
            metadata: MO
          }, fO, NO), (0, aO.j)(null, null, kO, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: OO => "renderTargetSamplingMode" in OO,
              get: OO => OO.renderTargetSamplingMode,
              set: (OO, DO) => {
                OO.renderTargetSamplingMode = DO
              }
            },
            metadata: MO
          }, lO, dO), (0, aO.j)(null, null, gO, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: OO => "clearColor" in OO,
              get: OO => OO.clearColor,
              set: (OO, DO) => {
                OO.clearColor = DO
              }
            },
            metadata: MO
          }, qO, hO), (0, aO.j)(null, null, xO, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: OO => "autoClear" in OO,
              get: OO => OO.autoClear,
              set: (OO, DO) => {
                OO.autoClear = DO
              }
            },
            metadata: MO
          }, rO, cO), (0, aO.j)(null, null, pO, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: OO => "forceAutoClearInAlphaMode" in OO,
              get: OO => OO.forceAutoClearInAlphaMode,
              set: (OO, DO) => {
                OO.forceAutoClearInAlphaMode = DO
              }
            },
            metadata: MO
          }, JO, BO), (0, aO.j)(null, null, ZO, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: OO => "alphaConstants" in OO,
              get: OO => OO.alphaConstants,
              set: (OO, DO) => {
                OO.alphaConstants = DO
              }
            },
            metadata: MO
          }, mO, FO), (0, aO.j)(null, null, KO, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: OO => "enablePixelPerfectMode" in OO,
              get: OO => OO.enablePixelPerfectMode,
              set: (OO, DO) => {
                OO.enablePixelPerfectMode = DO
              }
            },
            metadata: MO
          }, tO, oO), (0, aO.j)(null, null, UO, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: OO => "forceFullscreenViewport" in OO,
              get: OO => OO.forceFullscreenViewport,
              set: (OO, DO) => {
                OO.forceFullscreenViewport = DO
              }
            },
            metadata: MO
          }, vO, VO), (0, aO.j)(null, null, sO, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: OO => "scaleMode" in OO,
              get: OO => OO.scaleMode,
              set: (OO, DO) => {
                OO.scaleMode = DO
              }
            },
            metadata: MO
          }, bO, GO), (0, aO.j)(null, null, AO, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: OO => "alwaysForcePOT" in OO,
              get: OO => OO.alwaysForcePOT,
              set: (OO, DO) => {
                OO.alwaysForcePOT = DO
              }
            },
            metadata: MO
          }, nO, OD), (0, aO.j)(null, null, RO, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: OO => "_samples" in OO,
              get: OO => OO._samples,
              set: (OO, DO) => {
                OO._samples = DO
              }
            },
            metadata: MO
          }, DD, MD), (0, aO.j)(null, null, jO, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: OO => "adaptScaleToCurrentViewport" in OO,
              get: OO => OO.adaptScaleToCurrentViewport,
              set: (OO, DO) => {
                OO.adaptScaleToCurrentViewport = DO
              }
            },
            metadata: MO
          }, TD, SD), MO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: MO
          })
        })(), OO
      })(),
      wO = !1;

    function CO() {
      wO || (wO = !0, xO.d.prototype.setTextureFromPostProcess = function(OO, DO, MO) {
        let TO = null;
        DO && (DO._forcedOutputTexture ? TO = DO._forcedOutputTexture : DO._textures.data[DO._currentRenderTextureInd] && (TO = DO._textures.data[DO._currentRenderTextureInd])), this._bindTexture(OO, TO?.texture ?? null, MO)
      }, xO.d.prototype.setTextureFromPostProcessOutput = function(OO, DO, MO) {
        this._bindTexture(OO, DO?._outputTexture?.texture ?? null, MO)
      }, gO.e.prototype.setTextureFromPostProcess = function(OO, DO) {
        this._engine.setTextureFromPostProcess(this._samplers[OO], DO, OO)
      }, gO.e.prototype.setTextureFromPostProcessOutput = function(OO, DO) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[OO], DO, OO)
      }, (0, PO.d)("BABYLON.PostProcess", pO))
    }
    var ZO = MO(43048),
      KO = MO(45678),
      UO = MO(43366),
      sO = MO(43349),
      AO = MO(43382),
      RO = MO(43198),
      jO = MO(43085),
      eO = MO(43441);
    class yO {
      get renderList() {
        return this._renderList
      }
      set renderList(OO) {
        this._renderList !== OO && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), OO && (this._unObserveRenderList = (0, RO.f)(OO, this._renderListHasChanged)), this._renderList = OO)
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
              const DO = this._renderPassIds[OO];
              this._engine._renderPassNames[DO] = `${this._name}#${OO}`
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
      setMaterialForRendering(OO, DO) {
        let MO;
        MO = Array.isArray(OO) ? OO : [OO];
        for (let TO = 0; TO < MO.length; ++TO)
          for (let OO = 0; OO < this.options.numPasses; ++OO) {
            let SO = MO[TO];
            MO[TO].xMO && (SO = MO[TO].XMO), SO.setMaterialForRenderPass(this._renderPassIds[OO], void 0 !== DO ? Array.isArray(DO) ? DO[OO] : DO : void 0)
          }
      }
      _freezeActiveMeshes(OO) {
        this._freezeActiveMeshesCancel = (0, jO.h)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, OO)
            for (let OO = 0; OO < this._activeMeshes.length; OO++) this._activeMeshes.data[OO]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((OO, DO) => {
          this._freezeActiveMeshesCancel = null, DO ? (ZO.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), OO && ZO.e.Error(OO)) : (ZO.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), OO && (ZO.e.Error(OO), OO.stack && ZO.e.Error(OO.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let OO = 0; OO < this._activeMeshes.length; OO++) this._activeMeshes.data[OO]._unFreeze();
        this._isFrozen = !1
      }
      constructor(OO, DO, MO) {
        this._unObserveRenderList = null, this._renderListHasChanged = (OO, DO) => {
          const MO = this._renderList ? this._renderList.length : 0;
          if (0 === DO && MO > 0 || 0 === MO)
            for (const TO of this._scene.meshes) TO._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new LO.b, this.onAfterRenderObservable = new LO.b, this.onBeforeRenderingManagerRenderObservable = new LO.b, this.onAfterRenderingManagerRenderObservable = new LO.b, this.onInitRenderingObservable = new LO.b, this.onFinishRenderingObservable = new LO.b, this.onFastPathRenderObservable = new LO.b, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new QO.h(256), this._activeBoundingBoxes = new QO.h(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = OO, this._scene = DO, this._engine = this._scene.Dp(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...MO
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new AO.c(DO), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const OO of this._scene.lights) OO.getTypeID() === eO.e.LIGHTTYPEID_CLUSTERED_CONTAINER && OO.isSupported && OO._updateBatches(this.activeCamera).render()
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
      _createSceneUBO(OO, DO) {
        const MO = this._scene.Dp(),
          TO = new sO.c(MO, void 0, DO, OO, void 0, !1);
        return TO.addUniform("viewProjection", 16), DO && TO.addUniform("viewProjectionR", 16), TO.addUniform("view", 16), TO.addUniform("projection", 16), TO.addUniform("vEyePosition", 4), TO.addUniform("inverseProjection", 16), TO
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const OO = this._engine._currentRenderTarget,
          DO = !(!OO || !OO.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const OO = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${OO} for ${this.name}`, DO)), this._sceneUBOIsMultiview.push(DO)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== DO && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, DO), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = DO);
        const MO = this._sceneUBOs[this._currentSceneUBOIndex++];
        return MO.unbindEffect(), MO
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
      isReadyForRendering(OO, DO) {
        this.prepareRenderList(), this.initRender(OO, DO);
        const MO = this._checkReadiness();
        return this.finishRender(), MO
      }
      prepareRenderList() {
        const OO = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let DO = 0; DO < this._waitingRenderList.length; DO++) {
              const MO = this._waitingRenderList[DO],
                TO = OO.getMeshById(MO);
              TO && this.renderList.push(TO)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const OO = this._scene.meshes;
          for (let DO = 0; DO < OO.length; DO++) {
            const MO = OO[DO];
            this.renderListPredicate(MO) && this.renderList.push(MO)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(OO, DO) {
        const MO = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), MO && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(MO.getViewMatrix(), MO.getProjectionMatrix(!0)), this._scene._activeCamera = MO, this._engine.setViewport(MO.rigParent ? MO.rigParent.viewport : MO.viewport, OO, DO)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const OO = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (OO.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), OO._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== OO.activeCamera && OO.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), OO.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const MO = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[OO], this.onBeforeRenderObservable.notifyObservers(OO);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(OO);
        else {
          const DO = this._prepareRenderingManager(OO),
            MO = this._scene.getOutlineRenderer?.(),
            TO = MO?.enabled;
          MO && (MO.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(OO), this._renderingManager.render(this.customRenderFunction, DO, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(OO), MO && (MO.enabled = TO)
        }
        DO || this.onAfterRenderObservable.notifyObservers(OO), this._engine.currentRenderPassId = MO
      }
      _checkReadiness() {
        const OO = this._scene,
          DO = this._engine.currentRenderPassId;
        let MO = !0;
        OO.getViewMatrix() || OO.updateTransformMatrix();
        const TO = this.options.numPasses;
        for (let SO = 0; SO < TO && MO; SO++) {
          const DO = this.renderList ? this.renderList : OO.frameGraph ? OO.meshes : OO.getActiveMeshes().data,
            HO = this.renderList || OO.frameGraph ? DO.length : OO.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[SO], this.onBeforeRenderObservable.notifyObservers(SO);
          let IO = null,
            uO = HO;
          this.getCustomRenderList && (IO = this.getCustomRenderList(SO, DO, HO), IO && (uO = IO.length)), IO || (IO = DO), this.options.doNotChangeAspectRatio || OO.updateTransformMatrix(!0);
          for (let OO = 0; OO < uO && MO; ++OO) {
            const DO = IO[OO];
            if (!DO.isEnabled() || DO.isBlocked || !DO.isVisible || !DO.IU) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(DO, this.refreshRate, !0)) {
                MO = !1;
                continue
              }
            } else if (!DO.isReady(!0)) {
              MO = !1;
              continue
            }
            let TO = DO._edgesRenderer,
              SO = DO.hasThinInstances;
            if (DO.xMO) {
              const OO = DO.XMO;
              OO.edgesShareWithInstances && OO._edgesRenderer?.isEnabled && (TO = OO._edgesRenderer, SO = !0)
            } else DO.pMO && DO.edgesShareWithInstances && (SO = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && TO?.isEnabled && (TO.isReady(SO) || (MO = !1))
          }
          if (this.renderParticles && OO.particlesEnabled) {
            const DO = this.particleSystemList || OO.kU;
            for (const OO of DO) OO.isReady() || (MO = !1)
          }
          if (this.renderSprites && OO.spritesEnabled) {
            const DO = this.spriteManagerList || OO.spriteManagers;
            if (DO)
              for (const TO of DO) OO.activeCamera && 0 === (TO.layerMask & OO.activeCamera.layerMask) || TO.isReady && !TO.isReady() && (MO = !1)
          }
          this.onAfterRenderObservable.notifyObservers(SO), TO > 1 && (OO.incrementRenderId(), OO.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = DO, MO
      }
      _prepareRenderingManager() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const MO = this._scene;
        let TO, SO, HO = null;
        const IO = this.renderList ? this.renderList : MO.frameGraph ? MO.meshes : MO.getActiveMeshes().data,
          uO = this.renderList || MO.frameGraph ? IO.length : MO.getActiveMeshes().length;
        if (this.getCustomRenderList && (HO = this.getCustomRenderList(OO, IO, uO)), HO) TO = HO.length, SO = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !DO && !this._engine.isWebGPU) return IO;
          this._defaultRenderListPrepared = !0, HO = IO, TO = uO, SO = !this.renderList || this.forceLayerMaskCheck
        }
        const kO = MO.activeCamera,
          aO = this.cameraForLOD ?? kO,
          QO = MO.getBoundingBoxRenderer?.();
        if (MO._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && QO) {
            QO.reset();
            for (let OO = 0; OO < this._activeBoundingBoxes.length; OO++) {
              const DO = this._activeBoundingBoxes.data[OO];
              QO.renderList.push(DO)
            }
          }
          return HO
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), QO && QO.reset(), this.renderMeshes) {
          const OO = MO.getRenderId(),
            DO = MO.getFrameId();
          for (let IO = 0; IO < TO; IO++) {
            const TO = HO[IO];
            if (TO && !TO.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(TO, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!TO.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let HO, IO;
              if (aO) {
                const OO = TO._internalAbstractMeshDataInfo._currentLOD.get(aO);
                OO && OO[1] === DO ? HO = OO[0] : (HO = MO.customLODSelector ? MO.customLODSelector(TO, aO) : TO.getLOD(aO), OO ? (OO[0] = HO, OO[1] = DO) : TO._internalAbstractMeshDataInfo._currentLOD.set(aO, [HO, DO]))
              } else HO = TO;
              if (!HO) continue;
              if (HO !== TO && 0 !== HO.billboardMode && HO.computeWorldMatrix(), HO._preActivateForIntermediateRendering(OO), IO = !(!SO || !kO) && 0 === (TO.layerMask & kO.layerMask), TO.isEnabled() && TO.isVisible && TO.IU && !IO) {
                if (this._activeMeshes.push(TO), HO._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, HO !== TO && HO._activate(OO, !0), this.enableBoundingBoxRendering && QO && QO._preActiveMesh(TO), TO._activate(OO, !0) && TO.IU.length) {
                  TO.xMO ? TO._internalAbstractMeshDataInfo._actAsRegularMesh && (HO = TO) : HO._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, HO._internalAbstractMeshDataInfo._isActiveIntermediate = !0, MO._prepareSkeleton(HO);
                  for (let OO = 0; OO < HO.IU.length; OO++) {
                    const DO = HO.IU[OO];
                    this.enableBoundingBoxRendering && QO && QO._evaluateSubMesh(TO, DO), this._renderingManager.dispatch(DO, HO)
                  }
                }
                TO._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && QO && DO)
          for (let LO = 0; LO < QO.renderList.length; LO++) {
            const OO = QO.renderList.data[LO];
            this._activeBoundingBoxes.push(OO)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const OO = this.particleSystemList || MO.kU;
          for (let DO = 0; DO < OO.length; DO++) {
            const MO = OO[DO],
              TO = MO.emitter;
            MO.isStarted() && TO && (!TO.position || TO.isEnabled()) && this._renderingManager.dispatchParticles(MO)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return HO
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(OO, DO, MO, TO)
      }
      setRenderingAutoClearDepthStencil(OO, DO) {
        let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          TO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(OO, DO, MO, TO), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const OO = new yO(this.name, this._scene, this.options);
        return this.renderList && (OO.renderList = this.renderList.slice(0)), OO
      }
      dispose() {
        const OO = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          DO = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let MO = 0; MO < DO; MO++) {
          const DO = OO[MO];
          DO && void 0 !== DO.getMaterialForRenderPass(this.renderPassId) && DO.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const MO of this._sceneUBOs) MO.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === yO.REFRESHRATE_RENDER_ONCE && (this.refreshRate = yO.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    yO.REFRESHRATE_RENDER_ONCE = 0, yO.REFRESHRATE_RENDER_ONEVERYFRAME = 1, yO.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var iO = MO(43074);
    class YO extends KO.g {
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
      setMaterialForRendering(OO, DO) {
        this._objectRenderer.setMaterialForRendering(OO, DO)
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
        const DO = this.iG();
        DO && DO.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(OO, DO, MO) {
        let TO, HO, IO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          uO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          kO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          aO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          QO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : KO.g.TRILINEAR_SAMPLINGMODE,
          gO = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          zO = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          EO = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          PO = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          xO = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          XO = arguments.length > 13 ? arguments[13] : void 0,
          pO = arguments.length > 14 ? arguments[14] : void 0,
          wO = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          CO = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          UO = !0,
          sO = !1;
        if ("object" === typeof IO) {
          const OO = IO;
          IO = !!OO.generateMipMaps, uO = OO.doNotChangeAspectRatio ?? !0, kO = OO.type ?? 0, aO = !!OO.isCube, QO = OO.samplingMode ?? KO.g.TRILINEAR_SAMPLINGMODE, gO = OO.generateDepthBuffer ?? !0, zO = !!OO.generateStencilBuffer, EO = !!OO.isMulti, PO = OO.format ?? 5, xO = !!OO.delayAllocation, XO = OO.samples, pO = OO.creationFlags, wO = !!OO.noColorAttachment, CO = !!OO.useSRGBBuffer, TO = OO.colorAttachment, UO = OO.gammaSpace ?? UO, HO = OO.existingObjectRenderer, sO = !!OO.enableClusteredLights
        }
        if (super(null, MO, !IO, void 0, QO, void 0, void 0, void 0, void 0, PO), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new LO.b, this.onAfterUnbindObservable = new LO.b, this.onClearObservable = new LO.b, this.onResizeObservable = new LO.b, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = SO.p.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(MO = this.iG())) return;
        const AO = this.iG().Dp();
        this._gammaSpace = UO, this._coordinatesMode = KO.g.PROJECTION_MODE, this.name = OO, this.isRenderTarget = !0, this._initialSizeParameter = DO, this._dontDisposeObjectRenderer = !!HO, this._processSizeParameter(DO), this._objectRenderer = HO ?? new yO(OO, MO, {
          numPasses: aO ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: uO,
          enableClusteredLights: sO
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const OO = this._scene;
          if (!this._disableEngineStages)
            for (const DO of OO._beforeRenderTargetClearStage) DO.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(AO) : this.skipInitialClear || AO.clear(this.clearColor ?? OO.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || OO.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const DO of OO._beforeRenderTargetDrawStage) DO.action(this, this._currentFaceIndex, this._currentLayer);
          AO._debugPushGroup && AO._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (AO._debugPopGroup && AO._debugPopGroup(), !this._disableEngineStages)
            for (const DO of this._scene._afterRenderTargetDrawStage) DO.action(this, this._currentFaceIndex, this._currentLayer);
          const OO = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const DO of this._scene._afterRenderTargetPostProcessStage) DO.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = OO), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), AO) : ZO.e.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(AO) : this.skipInitialClear || AO.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = AO.onResizeObservable.add((() => {})), this._generateMipMaps = !!IO, this._doNotChangeAspectRatio = uO, EO || (this._renderTargetOptions = {
          generateMipMaps: IO,
          type: kO,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: gO,
          generateStencilBuffer: zO,
          samples: XO,
          creationFlags: pO,
          noColorAttachment: wO,
          useSRGBBuffer: CO,
          colorAttachment: TO,
          label: this.name
        }, this.samplingMode === KO.g.NEAREST_SAMPLINGMODE && (this.wrapU = KO.g.CLAMP_ADDRESSMODE, this.wrapV = KO.g.CLAMP_ADDRESSMODE), xO || (aO ? (this._renderTarget = MO.Dp().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = KO.g.INVCUBIC_MODE, this._textureMatrix = SO.d.Identity()) : this._renderTarget = MO.Dp().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== XO && (this.samples = XO)))
      }
      createDepthStencilTexture() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          HO = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(OO, DO, MO, TO, SO, HO)
      }
      _processSizeParameter(OO) {
        if (OO.ratio) {
          this._sizeRatio = OO.ratio;
          const DO = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(DO.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(DO.getRenderHeight(), this._sizeRatio)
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
          const OO = this.iG();
          if (!OO) return;
          this._postProcessManager = new UO.b(OO), this._postProcesses = new Array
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
        const DO = this._postProcesses.indexOf(OO); - 1 !== DO && (this._postProcesses.splice(DO, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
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
        const DO = this._size.depth;
        return DO || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(OO) {
        const DO = Math.max(1, this.getRenderSize() * OO);
        this.resize(DO)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(OO) {
        const DO = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const MO = this.iG();
        MO && (this._processSizeParameter(OO), this._renderTarget = DO ? MO.Dp().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : MO.Dp().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(OO, DO)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => MO(56106))).then((OO => this._dumpTools = OO))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const OO = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), OO
      }
      _render() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const MO = this.iG();
        if (!MO) return;
        void 0 !== this.useCameraPostProcesses && (OO = this.useCameraPostProcesses);
        const TO = MO.Dp();
        if (TO._debugPushGroup && TO._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let SO = 0; SO < 6; SO++) this._renderToTarget(SO, OO, DO), MO.incrementRenderId(), MO.resetCachedMaterial();
          else this._renderToTarget(0, OO, DO);
        else
          for (let SO = 0; SO < this.getRenderLayers(); SO++) this._renderToTarget(0, OO, DO, SO), MO.incrementRenderId(), MO.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), TO._debugPopGroup && TO._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(OO, DO) {
        const MO = OO * DO,
          SO = (0, TO.o)(MO + 16384 / (128 + MO));
        return Math.min((0, TO.d)(OO), SO)
      }
      _bindFrameBuffer() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const MO = this.iG();
        if (!MO) return;
        const TO = MO.Dp();
        this._renderTarget && TO.bindFramebuffer(this._renderTarget, this.isCube ? OO : void 0, void 0, void 0, this.ignoreCameraViewport, 0, DO)
      }
      _unbindFrameBuffer(OO, DO) {
        this._renderTarget && OO.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(DO)
        }))
      }
      _prepareFrame(OO, DO, MO, TO) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(DO, MO) : TO && OO.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(DO, MO)
      }
      _renderToTarget(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const SO = this.iG();
        if (!SO) return;
        const HO = SO.Dp();
        this._currentFaceIndex = OO, this._currentLayer = TO, this._currentUseCameraPostProcess = DO, this._currentDumpForDebug = MO, this._prepareFrame(SO, OO, TO, DO), this._objectRenderer.render(OO + TO, !0), this._unbindFrameBuffer(HO, OO), this._texture && this.isCube && 5 === OO && HO.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(OO, DO, MO, TO)
      }
      setRenderingAutoClearDepthStencil(OO, DO) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(OO, DO)
      }
      clone() {
        const OO = this.getSize(),
          DO = new YO(this.name, OO, this.iG(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return DO.hasAlpha = this.hasAlpha, DO.level = this.level, DO.coordinatesMode = this.coordinatesMode, this.renderList && (DO.renderList = this.renderList.slice(0)), DO
      }
      serialize() {
        if (!this.name) return null;
        const OO = super.serialize();
        if (OO.renderTargetSize = this.getRenderSize(), OO.renderList = [], this.renderList)
          for (let DO = 0; DO < this.renderList.length; DO++) OO.renderList.push(this.renderList[DO].id);
        return OO
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.iG().Dp().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const OO = this.iG();
        if (!OO) return;
        let DO = OO.customRenderTargets.indexOf(this);
        DO >= 0 && OO.customRenderTargets.splice(DO, 1);
        for (const MO of OO.cameras) DO = MO.customRenderTargets.indexOf(this), DO >= 0 && MO.customRenderTargets.splice(DO, 1);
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
    YO.REFRESHRATE_RENDER_ONCE = yO.REFRESHRATE_RENDER_ONCE, YO.REFRESHRATE_RENDER_ONEVERYFRAME = yO.REFRESHRATE_RENDER_ONEVERYFRAME, YO.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = yO.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(YO.prototype, "noPrePassRenderer") || Object.defineProperty(YO.prototype, "noPrePassRenderer", (0, iO.e)("RenderTargetTexture", "noPrePassRenderer"));
    var WO = MO(43032);
    class fO extends XO.e {
      _gatherImports(OO, DO) {
        OO ? (this._webGPUReady = !0, DO.push(Promise.all([MO.e(418).then((() => MO(67255)))]))) : DO.push(Promise.all([MO.e(419).then((() => MO(67261)))])), super._gatherImports(OO, DO)
      }
      constructor(OO) {
        let DO = arguments.length > 2 ? arguments[2] : void 0;
        const MO = {
          name: OO,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || WO.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: fO.FragmentUrl,
          ...DO
        };
        MO.engine || (MO.engine = WO.b.LastCreatedEngine), super(MO)
      }
    }
    fO.FragmentUrl = "pass";
    class NO extends XO.e {
      _gatherImports(OO, DO) {
        OO ? (this._webGPUReady = !0, DO.push(Promise.all([MO.e(420).then((() => MO(67267)))]))) : DO.push(Promise.all([MO.e(421).then((() => MO(67272)))])), super._gatherImports(OO, DO)
      }
      constructor(OO) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: OO,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || WO.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: NO.FragmentUrl,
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
    NO.FragmentUrl = "passCube";
    (() => {
      var OO;
      let DO, MO = pO,
        TO = [];
      OO = class extends MO {
        get face() {
          return this._effectWrapper.face
        }
        set face(OO) {
          this._effectWrapper.face = OO
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(OO, DO) {
          let MO = arguments.length > 4 ? arguments[4] : void 0;
          const SO = {
            size: "number" === typeof DO ? DO : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: MO,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...DO
          };
          super(OO, fO.FragmentUrl, {
            effectWrapper: "number" !== typeof DO && DO.effectWrapper ? void 0 : new NO(OO, MO, SO),
            ...SO
          }), (0, aO.m)(this, TO)
        }
        static _Parse(DO, MO, TO, SO) {
          return EO.d.Parse((() => new OO(DO.name, DO.options, MO, DO.renderTargetSamplingMode, DO._engine, DO.reusable)), DO, TO, SO)
        }
      }, (() => {
        const SO = "function" === typeof Symbol && Symbol.metadata ? Object.create(MO[Symbol.metadata] ?? null) : void 0;
        DO = [(0, zO.J)()], (0, aO.j)(OO, null, DO, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: OO => "face" in OO,
            get: OO => OO.face
          },
          metadata: SO
        }, null, TO), SO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: SO
        })
      })()
    })();
    var lO = MO(43295);
    lO.l, lO.e;
    MO(56106);
    var dO = MO(43288);
    const qO = "image/png",
      hO = [134, 22, 135, 150, 246, 214, 150, 54];

    function rO(OO) {
      const DO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
      let MO = 0;
      for (let IO = 0; IO < hO.length; IO++)
        if (DO.getUint8(MO++) !== hO[IO]) return ZO.e.Error("Not a babylon environment map"), null;
      let TO, SO = "";
      for (; TO = DO.getUint8(MO++);) SO += String.fromCharCode(TO);
      let HO = JSON.parse(SO);
      return HO = cO(HO), HO.binaryDataPosition = MO, HO.specular && (HO.specular.lodGenerationScale = HO.specular.lodGenerationScale || .8), HO
    }

    function cO(OO) {
      if (OO.version > 2) throw new Error(`Unsupported babylon environment map version "${OO.version}". Latest supported version is "2".`);
      return 2 === OO.version ? OO : OO = {
        ...OO,
        version: 2,
        imageType: qO
      }
    }

    function JO(OO, DO) {
      const MO = (DO = cO(DO)).specular;
      let TO = Math.log2(DO.width);
      if (TO = Math.round(TO) + 1, MO.mipmaps.length !== 6 * TO) throw new Error(`Unsupported specular mipmaps number "${MO.mipmaps.length}"`);
      const SO = new Array(TO);
      for (let HO = 0; HO < TO; HO++) {
        SO[HO] = new Array(6);
        for (let TO = 0; TO < 6; TO++) {
          const IO = MO.mipmaps[6 * HO + TO];
          SO[HO][TO] = new Uint8Array(OO.buffer, OO.byteOffset + DO.binaryDataPosition + IO.position, IO.length)
        }
      }
      return SO
    }

    function BO(OO, DO) {
      DO = cO(DO);
      const MO = new Array(6),
        TO = DO.irradiance?.irradianceTexture;
      if (TO) {
        if (6 !== TO.faces.length) throw new Error(`Incorrect irradiance texture faces number "${TO.faces.length}"`);
        for (let SO = 0; SO < 6; SO++) {
          const HO = TO.faces[SO];
          MO[SO] = new Uint8Array(OO.buffer, OO.byteOffset + DO.binaryDataPosition + HO.position, HO.length)
        }
      }
      return MO
    }

    function mO(OO, DO, MO) {
      const TO = (MO = cO(MO)).specular;
      if (!TO) return Promise.resolve([]);
      OO._lodGenerationScale = TO.lodGenerationScale;
      const HO = [],
        IO = JO(DO, MO);
      HO.push(tO(OO, IO, MO.imageType));
      const uO = MO.irradiance?.irradianceTexture;
      if (uO) {
        const TO = BO(DO, MO);
        let IO = null;
        MO.irradiance?.irradianceTexture?.dominantDirection && (IO = SO.p.FromArray(MO.irradiance.irradianceTexture.dominantDirection)), HO.push(oO(OO, TO, uO.size, MO.imageType, IO))
      }
      return Promise.all(HO)
    }
    async function FO(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO) {
      return await new Promise(((LO, gO) => {
        if (MO) {
          const MO = DO.createTexture(null, !0, !0, null, 1, null, (OO => {
            gO(OO)
          }), OO);
          TO?.onEffectCreatedObservable.addOnce((uO => {
            uO.executeWhenCompiled((() => {
              TO.externalTextureSamplerBinding = !0, TO.onApply = TO => {
                TO._bindTexture("textureSampler", MO), TO.setFloat2("scale", 1, DO._features.needsInvertingBitmap && OO instanceof ImageBitmap ? -1 : 1)
              }, DO.scenes.length && (DO.scenes[0].postProcessManager.directRender([TO], aO, !0, HO, IO), DO.restoreDefaultFramebuffer(), MO.dispose(), URL.revokeObjectURL(SO), LO())
            }))
          }))
        } else {
          if (DO._uploadImageToTexture(QO, OO, HO, IO), uO) {
            const MO = kO[IO];
            MO && DO._uploadImageToTexture(MO._texture, OO, HO, 0)
          }
          LO()
        }
      }))
    }
    async function tO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qO;
      const TO = OO.Dp();
      OO.format = 5, OO.type = 0, OO.generateMipMaps = !0, OO._cachedAnisotropicFilteringLevel = null, TO.updateTextureSamplingMode(3, OO), await vO(OO, DO, !0, MO), OO.isReady = !0
    }
    async function oO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qO,
        SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const HO = OO.Dp(),
        IO = new uO.e(HO, 5),
        aO = new kO.e(HO, IO);
      OO._irradianceTexture = aO, aO._dominantDirection = SO, IO.isCube = !0, IO.format = 5, IO.type = 0, IO.generateMipMaps = !0, IO._cachedAnisotropicFilteringLevel = null, IO.generateMipMaps = !0, IO.width = MO, IO.height = MO, HO.updateTextureSamplingMode(3, IO), await vO(IO, [DO], !1, TO), HO.generateMipMapsForCubemap(IO), IO.isReady = !0
    }
    async function vO(OO, DO, SO) {
      let IO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qO;
      if (!(0, TO.k)(OO.width)) throw new Error("Texture size must be a power of two");
      const aO = (0, HO.h)(OO.width) + 1,
        QO = OO.Dp();
      let LO = !1,
        gO = !1,
        zO = null,
        EO = null,
        PO = null;
      const xO = QO.getCaps();
      xO.textureLOD ? QO._features.supportRenderAndCopyToLodForFloatTextures ? xO.textureHalfFloatRender && xO.textureHalfFloatLinearFiltering ? (LO = !0, OO.type = 2) : xO.textureFloatRender && xO.textureFloatLinearFiltering && (LO = !0, OO.type = 1) : LO = !1 : (LO = !1, gO = SO);
      let XO = 0;
      if (LO) QO.isWebGPU ? (XO = 1, await MO.e(399).then((() => MO(67201)))) : await MO.e(389).then((() => MO(67209))), zO = new pO("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, QO, !1, void 0, OO.type, void 0, null, !1, void 0, XO), OO._isRGBD = !1, OO.invertY = !1, EO = QO.createRenderTargetCubeTexture(OO.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: OO.type,
        format: 5
      });
      else if (OO._isRGBD = !0, OO.invertY = !0, gO) {
        const DO = 3;
        PO = {};
        const MO = OO._lodGenerationScale,
          TO = OO._lodGenerationOffset;
        for (let SO = 0; SO < DO; SO++) {
          const HO = (aO - 1) * MO + TO,
            IO = TO + (HO - TO) * (1 - SO / (DO - 1)),
            LO = Math.round(Math.min(Math.max(IO, 0), HO)),
            gO = new uO.e(QO, 2);
          gO.isCube = !0, gO.invertY = !0, gO.generateMipMaps = !1, QO.updateTextureSamplingMode(2, gO);
          const zO = new kO.e(null);
          switch (zO._isCube = !0, zO._texture = gO, PO[LO] = zO, SO) {
            case 0:
              OO._lodTextureLow = zO;
              break;
            case 1:
              OO._lodTextureMid = zO;
              break;
            case 2:
              OO._lodTextureHigh = zO
          }
        }
      }
      const wO = [];
      for (let MO = 0; MO < DO.length; MO++)
        for (let TO = 0; TO < 6; TO++) {
          const SO = DO[MO][TO],
            HO = (0, dO.k)(SO),
            uO = new Blob([HO], {
              type: IO
            }),
            kO = URL.createObjectURL(uO);
          let aO;
          if (QO._features.forceBitmapOverHTMLImageElement) aO = QO.createImageBitmap(uO, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async DO => await FO(DO, QO, LO, zO, kO, TO, MO, gO, PO, EO, OO)));
          else {
            const DO = new Image;
            DO.src = kO, aO = new Promise(((SO, HO) => {
              DO.onload = () => {
                FO(DO, QO, LO, zO, kO, TO, MO, gO, PO, EO, OO).then((() => SO())).catch((OO => {
                  HO(OO)
                }))
              }, DO.onerror = OO => {
                HO(OO)
              }
            }))
          }
          wO.push(aO)
        }
      if (await Promise.all(wO), DO.length < aO) {
        let MO;
        const TO = Math.pow(2, aO - 1 - DO.length),
          SO = TO * TO * 4;
        switch (OO.type) {
          case 0:
            MO = new Uint8Array(SO);
            break;
          case 2:
            MO = new Uint16Array(SO);
            break;
          case 1:
            MO = new Float32Array(SO)
        }
        for (let HO = DO.length; HO < aO; HO++)
          for (let DO = 0; DO < 6; DO++) QO._uploadArrayBufferViewToTexture(EO?.texture || OO, MO, DO, HO)
      }
      if (EO) {
        const DO = OO._irradianceTexture;
        OO._irradianceTexture = null, QO._releaseTexture(OO), EO._swapAndDie(OO), OO._irradianceTexture = DO
      }
      zO && zO.dispose(), gO && (OO._lodTextureHigh && OO._lodTextureHigh._texture && (OO._lodTextureHigh._texture.isReady = !0), OO._lodTextureMid && OO._lodTextureMid._texture && (OO._lodTextureMid._texture.isReady = !0), OO._lodTextureLow && OO._lodTextureLow._texture && (OO._lodTextureLow._texture.isReady = !0))
    }

    function VO(OO, DO) {
      const MO = (DO = cO(DO)).irradiance;
      if (!MO) return;
      const TO = new IO.e;
      SO.p.FromArrayToRef(MO.x, 0, TO.x), SO.p.FromArrayToRef(MO.y, 0, TO.y), SO.p.FromArrayToRef(MO.z, 0, TO.z), SO.p.FromArrayToRef(MO.xx, 0, TO.xx), SO.p.FromArrayToRef(MO.yy, 0, TO.yy), SO.p.FromArrayToRef(MO.zz, 0, TO.zz), SO.p.FromArrayToRef(MO.yz, 0, TO.yz), SO.p.FromArrayToRef(MO.zx, 0, TO.zx), SO.p.FromArrayToRef(MO.xy, 0, TO.xy), OO._sphericalPolynomial = TO
    }
    var bO = MO(56069);
    let GO = !1;
    class nO {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(OO, DO, MO, TO, SO) {
        if (Array.isArray(OO)) return;
        const HO = rO(OO);
        if (HO) {
          DO.width = HO.width, DO.height = HO.width;
          try {
            GO || (GO = !0, kO.e.prototype._sphericalPolynomialTargetSize = 0, kO.e.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(kO.e.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = bO.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((OO => {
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
            })), VO(DO, HO), mO(DO, OO, HO).then((() => {
              DO.isReady = !0, DO.onLoadedObservable.notifyObservers(DO), DO.onLoadedObservable.clear(), TO && TO()
            }), (OO => {
              SO?.("Can not upload environment levels", OO)
            }))
          } catch (IO) {
            SO?.("Can not upload environment file", IO)
          }
        } else SO && SO("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  56104: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      e: () => QO
    });
    var TO = MO(43360),
      SO = MO(43473),
      HO = MO(43027),
      IO = MO(43044),
      uO = MO(43566);
    const kO = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class aO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO;
        this._fullscreenViewport = new SO.c(0, 0, 1, 1);
        const MO = DO.positions ?? kO.positions,
          HO = DO.indices ?? kO.indices;
        this.engine = OO, this._vertexBuffers = {
          [TO.l.PositionKind]: new TO.l(OO, MO, TO.l.PositionKind, !1, !1, 2)
        }, this._indexBuffer = OO.createIndexBuffer(HO), this._indexBufferLength = HO.length, this._onContextRestoredObserver = OO.wMO.add((() => {
          this._indexBuffer = OO.createIndexBuffer(HO);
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
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = DO, this.engine.stencilState.stencilTest = MO, this.engine.enableEffect(OO.drawWrapper), this.bindBuffers(OO.effect), OO.onApplyObservable.notifyObservers({})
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
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!OO.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const MO = null === DO ? null : this._isRenderTargetTexture(DO) ? DO.renderTarget : DO;
        MO && this.engine.bindFramebuffer(MO), this.applyEffectWrapper(OO), this.draw(), MO && this.engine.unBindFramebuffer(MO), this.restoreStates()
      }
      dispose() {
        const OO = this._vertexBuffers[TO.l.PositionKind];
        OO && (OO.dispose(), delete this._vertexBuffers[TO.l.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.wMO.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class QO {
      static RegisterShaderCodeProcessing(OO, DO) {
        DO ? QO._CustomShaderCodeProcessing[OO ?? ""] = DO : delete QO._CustomShaderCodeProcessing[OO ?? ""]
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
        this.alphaMode = 0, this.onEffectCreatedObservable = new HO.b(void 0, !0), this.onApplyObservable = new HO.b, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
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
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.wMO.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new uO.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const DO = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, DO, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          TO = arguments.length > 2 ? arguments[2] : void 0,
          SO = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, SO && this._importPromises.push(...SO);
        const HO = this.options.engine.isWebGPU && !QO.ForceGLSL;
        this._gatherImports(HO, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(HO && this._webGPUReady ? MO.e(410).then((() => MO(67212))) : MO.e(411).then((() => MO(67217)))), void 0 !== TO && TO(HO, this._importPromises), HO && this._webGPUReady && (this.options.shaderLanguage = 1), OO || this.updateEffect(DO)
      }
      updateEffect() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          TO = arguments.length > 3 ? arguments[3] : void 0,
          SO = arguments.length > 4 ? arguments[4] : void 0,
          HO = arguments.length > 5 ? arguments[5] : void 0,
          uO = arguments.length > 6 ? arguments[6] : void 0,
          kO = arguments.length > 7 ? arguments[7] : void 0;
        const aO = QO._GetShaderCodeProcessing(this.name);
        if (aO?.defineCustomBindings) {
          const TO = DO?.slice() ?? [];
          TO.push(...this.options.uniforms);
          const SO = MO?.slice() ?? [];
          SO.push(...this.options.samplers), OO = aO.defineCustomBindings(this.name, OO, TO, SO), DO = TO, MO = SO
        }
        this.options.defines = OO || "";
        const LO = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let gO;
        gO = this.options.extraInitializationsAsync ? async () => {
          await (LO?.()), await this.options.extraInitializationsAsync()
        }: LO, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: uO ?? this._shaderPath.vertex,
          fragment: kO ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: DO || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: MO || this.options.samplers,
          defines: null !== OO ? OO : "",
          fallbacks: null,
          onCompiled: SO ?? this.options.onCompiled,
          onError: HO ?? null,
          indexParameters: TO || this.options.indexParameters,
          processCodeAfterIncludes: aO?.processCodeAfterIncludes ? (OO, DO) => aO.processCodeAfterIncludes(this.name, OO, DO) : null,
          processFinalCode: aO?.processFinalCode ? (OO, DO) => aO.processFinalCode(this.name, OO, DO) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: gO
        }, this.options.engine) : this._drawWrapper.effect = new IO.e(this._shaderPath, this.options.attributeNames, DO || this.options.uniforms, MO || this.options.samplerNames, this.options.engine, OO, void 0, SO || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, gO), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !OO && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), QO._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.Dp().wMO.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    QO.ForceGLSL = !1, QO._CustomShaderCodeProcessing = {}
  },
  56069: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aO
    });
    var TO = MO(43183),
      SO = MO(43201),
      HO = MO(43175),
      IO = MO(43192),
      uO = MO(43256);
    class kO {
      constructor(OO, DO, MO, TO) {
        this.name = OO, this.worldAxisForNormal = DO, this.worldAxisForFileX = MO, this.worldAxisForFileY = TO
      }
    }
    class aO {
      static _NearestPow2Floor(OO) {
        return OO <= 1 ? 1 : 1 << Math.floor(Math.log2(OO))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(OO) {
        if (!OO.isCube) return null;
        OO.iG()?.Dp().flushFramebuffer();
        const DO = OO.getSize().width,
          MO = OO._sphericalPolynomialTargetSize,
          TO = MO > 0 ? this._NearestPow2Floor(MO) : 0,
          SO = !OO.noMipmap && !0 === OO._texture?.generateMipMaps,
          HO = TO > 0 && TO < DO && SO,
          IO = HO ? Math.max(0, Math.round(Math.log2(DO / TO))) : 0,
          uO = HO ? Math.max(1, Math.floor(DO / Math.pow(2, IO))) : DO,
          kO = OO.readPixels(0, IO, void 0, !1),
          aO = OO.readPixels(1, IO, void 0, !1);
        let QO, LO;
        OO.isRenderTarget ? (QO = OO.readPixels(3, IO, void 0, !1), LO = OO.readPixels(2, IO, void 0, !1)) : (QO = OO.readPixels(2, IO, void 0, !1), LO = OO.readPixels(3, IO, void 0, !1));
        const gO = OO.readPixels(4, IO, void 0, !1),
          zO = OO.readPixels(5, IO, void 0, !1),
          EO = OO.gammaSpace,
          PO = TO > 0 && TO < DO && !HO;
        return new Promise((OO => {
          Promise.all([aO, kO, QO, LO, gO, zO]).then((MO => {
            let [SO, HO, IO, kO, aO, QO] = MO, LO = uO;
            if (PO) {
              const OO = 4;
              SO = this._DownsampleFace(SO, DO, TO, OO), HO = this._DownsampleFace(HO, DO, TO, OO), IO = this._DownsampleFace(IO, DO, TO, OO), kO = this._DownsampleFace(kO, DO, TO, OO), aO = this._DownsampleFace(aO, DO, TO, OO), QO = this._DownsampleFace(QO, DO, TO, OO), LO = TO
            }
            const gO = {
              size: LO,
              right: HO,
              left: SO,
              up: IO,
              down: kO,
              front: aO,
              back: QO,
              format: 5,
              type: SO instanceof Float32Array ? 1 : 0,
              gammaSpace: EO
            };
            OO(this.ConvertCubeMapToSphericalPolynomial(gO))
          }))
        }))
      }
      static _AreaElement(OO, DO) {
        return Math.atan2(OO * DO, Math.sqrt(OO * OO + DO * DO + 1))
      }
      static _DownsampleFace(OO, DO, MO, TO) {
        const SO = OO instanceof Float32Array ? OO : Float32Array.from(OO),
          HO = MO * MO * TO,
          IO = new Float32Array(HO),
          uO = DO / MO,
          kO = 1 / (uO * uO);
        for (let QO = 0; QO < MO; QO++) {
          const OO = Math.floor(QO * uO),
            HO = Math.floor((QO + 1) * uO);
          for (let aO = 0; aO < MO; aO++) {
            const LO = Math.floor(aO * uO),
              gO = Math.floor((aO + 1) * uO),
              zO = (QO * MO + aO) * TO;
            for (let MO = 0; MO < TO; MO++) {
              let uO = 0;
              for (let IO = OO; IO < HO; IO++)
                for (let OO = LO; OO < gO; OO++) uO += SO[(IO * DO + OO) * TO + MO];
              IO[zO + MO] = uO * kO
            }
          }
        }
        if (OO instanceof Float32Array) return IO;
        const aO = new(0, OO.constructor)(HO);
        for (let QO = 0; QO < HO; QO++) aO[QO] = IO[QO] + .5 | 0;
        return aO
      }
      static ConvertCubeMapToSphericalPolynomial(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const MO = DO > 0 ? this._NearestPow2Floor(DO) : 0;
        if (MO > 0 && OO.size > MO) {
          const DO = 5 === OO.format ? 4 : 3,
            TO = ["right", "left", "up", "down", "front", "back"],
            SO = {};
          for (const HO of TO) SO[HO] = this._DownsampleFace(OO[HO], OO.size, MO, DO);
          OO = {
            ...OO,
            ...SO,
            size: MO
          }
        }
        const TO = new HO.b;
        let kO = 0;
        const aO = 2 / OO.size,
          QO = aO,
          LO = .5 * aO,
          gO = LO - 1;
        for (let HO = 0; HO < 6; HO++) {
          const DO = this._FileFaces[HO],
            MO = OO[DO.name];
          let zO = gO;
          const EO = 5 === OO.format ? 4 : 3;
          for (let HO = 0; HO < OO.size; HO++) {
            let PO = gO;
            for (let QO = 0; QO < OO.size; QO++) {
              const gO = DO.worldAxisForFileX.scale(PO).add(DO.worldAxisForFileY.scale(zO)).add(DO.worldAxisForNormal);
              gO.normalize();
              const xO = this._AreaElement(PO - LO, zO - LO) - this._AreaElement(PO - LO, zO + LO) - this._AreaElement(PO + LO, zO - LO) + this._AreaElement(PO + LO, zO + LO);
              let XO = MO[HO * OO.size * EO + QO * EO + 0],
                pO = MO[HO * OO.size * EO + QO * EO + 1],
                wO = MO[HO * OO.size * EO + QO * EO + 2];
              isNaN(XO) && (XO = 0), isNaN(pO) && (pO = 0), isNaN(wO) && (wO = 0), 0 === OO.type && (XO /= 255, pO /= 255, wO /= 255), OO.gammaSpace && (XO = Math.pow((0, SO.e)(XO), IO.f), pO = Math.pow((0, SO.e)(pO), IO.f), wO = Math.pow((0, SO.e)(wO), IO.f));
              const CO = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const OO = Math.max(XO, pO, wO);
                if (OO > CO) {
                  const DO = CO / OO;
                  XO *= DO, pO *= DO, wO *= DO
                }
              } else XO = (0, SO.e)(XO, 0, CO), pO = (0, SO.e)(pO, 0, CO), wO = (0, SO.e)(wO, 0, CO);
              const ZO = new uO.c(XO, pO, wO);
              TO.addLight(gO, ZO, xO), kO += xO, PO += aO
            }
            zO += QO
          }
        }
        const zO = 6 * (4 * Math.PI) / 6 / kO;
        return TO.scaleInPlace(zO), TO.convertIncidentRadianceToIrradiance(), TO.convertIrradianceToLambertianRadiance(), HO.e.FromHarmonics(TO)
      }
    }
    aO._FileFaces = [new kO("right", new TO.p(1, 0, 0), new TO.p(0, 0, -1), new TO.p(0, -1, 0)), new kO("left", new TO.p(-1, 0, 0), new TO.p(0, 0, 1), new TO.p(0, -1, 0)), new kO("up", new TO.p(0, 1, 0), new TO.p(1, 0, 0), new TO.p(0, 0, 1)), new kO("down", new TO.p(0, -1, 0), new TO.p(1, 0, 0), new TO.p(0, 0, -1)), new kO("front", new TO.p(0, 0, 1), new TO.p(1, 0, 0), new TO.p(0, -1, 0)), new kO("back", new TO.p(0, 0, -1), new TO.p(-1, 0, 0), new TO.p(0, -1, 0))], aO.MAX_HDRI_VALUE = 4096, aO.PRESERVE_CLAMPED_COLORS = !1
  },
  56106: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      Dispose: () => pO,
      DumpData: () => XO,
      DumpDataAsync: () => xO,
      DumpFramebuffer: () => PO,
      DumpTools: () => wO,
      EncodeImageAsync: () => EO,
      RegisterDumpTools: () => ZO
    });
    var TO = MO(43223),
      SO = MO(56104),
      HO = MO(43320),
      IO = MO(43201),
      uO = MO(43032),
      kO = MO(43048),
      aO = MO(43280),
      QO = MO(43227);
    let LO = null;
    async function gO() {
      return LO || (LO = async function() {
        const OO = uO.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        OO instanceof OffscreenCanvas && kO.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: DO
        } = await Promise.resolve().then((() => MO(43037)));
        if (!DO.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const TO = new DO(OO, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        uO.b.Instances.pop(), uO.b.OnEnginesDisposedObservable.add((OO => {
          TO && OO !== TO && !TO.mF && 0 === uO.b.Instances.length && pO()
        })), TO.getCaps().parallelShaderCompile = void 0;
        const HO = new SO.b(TO),
          {
            passPixelShader: IO
          } = await MO.e(419).then((() => MO(67261))),
          aO = new SO.e({
            engine: TO,
            name: IO.name,
            fragmentShader: IO.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: OO,
          dumpEngine: {
            engine: TO,
            renderer: HO,
            wrapper: aO
          }
        }
      }()), await LO
    }
    let zO = (() => {
      var OO;
      let DO, MO = [];
      return OO = class {
        static async EncodeImageAsync(OO, DO, MO, TO, SO, IO) {
          const uO = await gO(),
            kO = uO.dumpEngine;
          kO.engine.setSize(DO, MO, !0);
          const aO = kO.engine.createRawTexture(OO, DO, MO, 5, !1, !SO, 1);
          return kO.renderer.setViewport(), kO.renderer.applyEffectWrapper(kO.wrapper), kO.wrapper.effect._bindTexture("textureSampler", aO), kO.renderer.draw(), aO.dispose(), await new Promise(((OO, DO) => {
            HO.f.ToBlob(uO.canvas, (MO => {
              MO ? OO(MO) : DO(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), TO, IO)
          }))
        }
      }, (() => {
        const SO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DO = [QO.e], (0, TO.j)(OO, null, DO, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: OO => "EncodeImageAsync" in OO,
            get: OO => OO.EncodeImageAsync
          },
          metadata: SO
        }, null, MO), SO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: SO
        }), (0, TO.m)(OO, MO)
      })(), OO
    })();
    const EO = zO.EncodeImageAsync;
    async function PO(OO, DO, MO, TO) {
      let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        HO = arguments.length > 5 ? arguments[5] : void 0,
        IO = arguments.length > 6 ? arguments[6] : void 0;
      const uO = await MO.readPixels(0, 0, OO, DO);
      XO(OO, DO, new Uint8Array(uO.buffer), TO, SO, HO, !0, void 0, IO)
    }
    async function xO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        SO = arguments.length > 4 ? arguments[4] : void 0,
        uO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        QO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        LO = arguments.length > 7 ? arguments[7] : void 0;
      if (MO instanceof Float32Array) {
        const OO = new Uint8Array(MO.length);
        let DO = MO.length;
        for (; DO--;) {
          const TO = MO[DO];
          OO[DO] = Math.round(255 * (0, IO.e)(TO))
        }
        MO = OO
      }
      const gO = await zO.EncodeImageAsync(MO, OO, DO, TO, uO, LO);
      void 0 !== SO && HO.f.DownloadBlob(gO, SO), gO.type !== TO && kO.e.Warn(`DumpData: The requested mimeType '${TO}' is not supported. The result has mimeType '${gO.type}' instead.`);
      const EO = await gO.arrayBuffer();
      return QO ? EO : `data:${TO};base64,${(0,aO.g)(EO)}`
    }

    function XO(OO, DO, MO, TO) {
      let SO = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== SO || TO || (SO = ""), xO(OO, DO, MO, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", SO, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((OO => {
        TO && TO(OO)
      }))
    }

    function pO() {
      LO && (LO?.then((OO => {
        OO.canvas instanceof HTMLCanvasElement && OO.canvas.remove(), OO.dumpEngine && (OO.dumpEngine.engine.dispose(), OO.dumpEngine.renderer.dispose(), OO.dumpEngine.wrapper.dispose())
      })), LO = null)
    }
    const wO = {
      DumpData: XO,
      DumpDataAsync: xO,
      DumpFramebuffer: PO,
      Dispose: pO
    };
    let CO = !1;

    function ZO() {
      if (CO) return;
      CO = !0;
      HO.f.DumpData = XO, HO.f.DumpDataAsync = xO, HO.f.DumpFramebuffer = PO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);