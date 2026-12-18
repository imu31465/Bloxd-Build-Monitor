export const id = 381;
export const ids = [381];
export const modules = {
  55628: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      _ENVTextureLoader: () => be
    });
    var Me = Ne(43062),
      qe = Ne(43110),
      ye = Ne(43127),
      Ye = Ne(43107),
      te = Ne(42931),
      le = Ne(43141),
      se = (Ne(43234), Ne(43148)),
      Qe = Ne(43258),
      xe = Ne(42938),
      Re = Ne(42948),
      Le = Ne(43155),
      me = Ne(43177),
      he = Ne(43137),
      ue = Ne(43016),
      He = Ne(55630);
    let Xe = (() => {
        var ee;
        let Pe, ye, Ye, te, le, Re, ue, Xe, de, Fe, Se, Ze, je, Ke, ze, We, ke = [],
          De = [],
          Je = [],
          ve = [],
          pe = [],
          Ae = [],
          ne = [],
          Ue = [],
          we = [],
          Ee = [],
          Te = [],
          oe = [],
          ge = [],
          Ge = [],
          re = [],
          Be = [],
          Ce = [],
          fe = [],
          Ie = [],
          ie = [],
          Oe = [],
          ce = [],
          ae = [],
          be = [],
          eP = [],
          PP = [],
          NP = [],
          MP = [],
          qP = [];
        return ee = class {
          static get ForceGLSL() {
            return He.d.ForceGLSL
          }
          static set ForceGLSL(ee) {
            He.d.ForceGLSL = ee
          }
          static RegisterShaderCodeProcessing(ee, Pe) {
            He.d.RegisterShaderCodeProcessing(ee, Pe)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(ee) {
            this._effectWrapper.name = ee
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(ee) {
            this._effectWrapper.alphaMode = ee
          }
          get samples() {
            return this._samples
          }
          set samples(ee) {
            this._samples = Math.min(ee, this._engine.getCaps().maxMSAASamples), this._textures.forEach((ee => {
              ee.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(ee) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), ee && (this._onActivateObserver = this.onActivateObservable.add(ee))
          }
          set onSizeChanged(ee) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(ee)
          }
          set onApply(ee) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(ee)
          }
          set onBeforeRender(ee) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ee)
          }
          set onAfterRender(ee) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ee)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(ee) {
            this._forcedOutputTexture = ee
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.oNe
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.gNe(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Pe, Ne, Me, ye, Ye, te) {
            let le = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              Re = arguments.length > 7 ? arguments[7] : void 0,
              Le = arguments.length > 8 ? arguments[8] : void 0,
              me = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              he = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              ue = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Xe = arguments.length > 12 ? arguments[12] : void 0,
              de = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Fe = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Se = arguments.length > 15 ? arguments[15] : void 0,
              Ze = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, se.l)(this, ke), null), this.uniqueId = (0, se.l)(this, De, void 0), this.width = ((0, se.l)(this, Je), (0, se.l)(this, ve, -1)), this.height = ((0, se.l)(this, pe), (0, se.l)(this, Ae, -1)), this.nodeMaterialSource = ((0, se.l)(this, ne), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, se.l)(this, Ue, void 0), this.clearColor = ((0, se.l)(this, we), (0, se.l)(this, Ee, void 0)), this.autoClear = ((0, se.l)(this, Te), (0, se.l)(this, oe, !0)), this.forceAutoClearInAlphaMode = ((0, se.l)(this, ge), (0, se.l)(this, Ge, !1)), this.alphaConstants = ((0, se.l)(this, re), (0, se.l)(this, Be, void 0)), this.animations = ((0, se.l)(this, Ce), []), this.enablePixelPerfectMode = (0, se.l)(this, fe, !1), this.forceFullscreenViewport = ((0, se.l)(this, Ie), (0, se.l)(this, ie, !0)), this.inspectableCustomProperties = (0, se.l)(this, Oe), this.scaleMode = (0, se.l)(this, ce, 1), this.alwaysForcePOT = ((0, se.l)(this, ae), (0, se.l)(this, be, !1)), this._samples = ((0, se.l)(this, eP), (0, se.l)(this, PP, 1)), this.adaptScaleToCurrentViewport = ((0, se.l)(this, NP), (0, se.l)(this, MP, !1)), this.doNotSerialize = ((0, se.l)(this, qP), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Qe.d(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new qe.o(1, 1), this._texelSize = qe.o.Zero(), this.onActivateObservable = new xe.b, this.onSizeChangedObservable = new xe.b, this.onApplyObservable = new xe.b, this.onBeforeRenderObservable = new xe.b, this.onAfterRenderObservable = new xe.b, this.K8 = new xe.b, Ve();
            let je, Ke = 1,
              ze = null;
            if (Me && !Array.isArray(Me)) {
              const ee = Me;
              Me = ee.uniforms ?? null, ye = ee.samplers ?? null, Ke = ee.size ?? 1, te = ee.camera ?? null, le = ee.samplingMode ?? 1, Re = ee.engine, Le = ee.reusable, me = Array.isArray(ee.defines) ? ee.defines.join("\n") : ee.defines ?? null, he = ee.textureType ?? 0, ue = ee.vertexUrl ?? "postprocess", Xe = ee.indexParameters, de = ee.blockCompilation ?? !1, Fe = ee.textureFormat ?? 5, Se = ee.shaderLanguage ?? 0, ze = ee.uniformBuffers ?? null, Ze = ee.extraInitializations, je = ee.effectWrapper
            } else Ye && (Ke = "number" === typeof Ye ? Ye : {
              width: Ye.width,
              height: Ye.height
            });
            if (this._useExistingThinPostProcess = !!je, this._effectWrapper = je ?? new He.d({
                name: Pe,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Ne,
                engine: Re || te?.W4().IH(),
                uniforms: Me,
                samplers: ye,
                uniformBuffers: ze,
                defines: me,
                vertexUrl: ue,
                indexParameters: Xe,
                blockCompilation: !0,
                shaderLanguage: Se,
                extraInitializations: void 0
              }), this.name = Pe, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != te ? (this.oNe = te, this._scene = te.W4(), te.attachPostProcess(this), this._engine = this._scene.IH(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : Re && (this._engine = Re, this._engine.postProcesses.push(this)), this._options = Ke, this.renderTargetSamplingMode = le || 1, this._reusable = Le || !1, this._textureType = he, this._textureFormat = Fe, this._shaderLanguage = Se || 0, this._samplers = ye || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Ne, this._vertexUrl = ue, this._parameters = Me || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = ze || [], this._indexParameters = Xe, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Pe = [];
              this._gatherImports(this._engine.isWebGPU && !ee.ForceGLSL, Pe), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(de, me, Ze, Pe)
            }
          }
          _gatherImports() {
            let ee = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ee.push(Promise.all([Ne.e(413).then((() => Ne(66636)))])) : ee.push(Promise.all([Ne.e(414).then((() => Ne(66644)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          IH() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(ee) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ee, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Qe.d(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Me = arguments.length > 3 ? arguments[3] : void 0,
              qe = arguments.length > 4 ? arguments[4] : void 0,
              ye = arguments.length > 5 ? arguments[5] : void 0,
              Ye = arguments.length > 6 ? arguments[6] : void 0,
              te = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ee, Pe, Ne, Me, qe, ye, Ye, te), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let qe = 0; qe < this._textureCache.length; qe++)
              if (this._textureCache[qe].texture.width === ee.width && this._textureCache[qe].texture.height === ee.height && this._textureCache[qe].postProcessChannel === Ne && this._textureCache[qe].texture._generateDepthBuffer === Pe.generateDepthBuffer && this._textureCache[qe].texture.samples === Pe.samples) return this._textureCache[qe].texture;
            const Me = this._engine.createRenderTargetTexture(ee, Pe);
            return this._textureCache.push({
              texture: Me,
              postProcessChannel: Ne,
              lastUsedRenderId: -1
            }), Me
          }
          _flushTextureCache() {
            const ee = this._renderId;
            for (let Pe = this._textureCache.length - 1; Pe >= 0; Pe--)
              if (ee - this._textureCache[Pe].lastUsedRenderId > 100) {
                let ee = !1;
                for (let Ne = 0; Ne < this._textures.length; Ne++)
                  if (this._textures.data[Ne] === this._textureCache[Pe].texture) {
                    ee = !0;
                    break
                  } ee || (this._textureCache[Pe].texture.dispose(), this._textureCache.splice(Pe, 1))
              }
          }
          resize(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ee, this.height = Pe;
            let ye = null;
            if (Ne)
              for (let le = 0; le < Ne._postProcesses.length; le++)
                if (null !== Ne._postProcesses[le]) {
                  ye = Ne._postProcesses[le];
                  break
                } const Ye = {
                width: this.width,
                height: this.height
              },
              te = {
                generateMipMaps: Me,
                generateDepthBuffer: qe || ye === this,
                generateStencilBuffer: (qe || ye === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Ye, te, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Ye, te, 1)), this._texelSize.gNe(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ee;
            if (this._shareOutputWithPostProcess) ee = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ee = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Pe;
              ee = this.inputTexture;
              for (let Ne = 0; Ne < this._textureCache.length; Ne++)
                if (this._textureCache[Ne].texture === ee) {
                  Pe = this._textureCache[Ne];
                  break
                } Pe && (Pe.lastUsedRenderId = this._renderId)
            }
            return ee
          }
          activate(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Ne = arguments.length > 2 ? arguments[2] : void 0;
            const qe = null === ee || void 0 !== ee.cameraRigMode ? ee || this.oNe : null,
              ye = qe?.W4() ?? ee,
              Ye = ye.IH(),
              te = Ye.getCaps().maxTextureSize,
              le = (Pe ? Pe.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              se = (Pe ? Pe.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Qe = this._options.width || le,
              xe = this._options.height || se;
            const Re = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Le = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ee = Ye.currentViewport;
                ee && (Qe *= ee.width, xe *= ee.height)
              }(Re || this.alwaysForcePOT) && (this._options.width || (Qe = Ye.needPOTTextures ? (0, Me.g)(Qe, te, this.scaleMode) : Qe), this._options.height || (xe = Ye.needPOTTextures ? (0, Me.g)(xe, te, this.scaleMode) : xe)), this.width === Qe && this.height === xe && (Le = this._getTarget()) || this.resize(Qe, xe, qe, Re, Ne), this._textures.forEach((ee => {
                ee.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ee, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Le || (Le = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.gNe(le / Qe, se / xe), this._engine.bindFramebuffer(Le, 0, le, se, this.forceFullscreenViewport)) : (this._scaleRatio.gNe(1, 1), this._engine.bindFramebuffer(Le, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(qe), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : ye.clearColor, ye._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Le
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
            let ee;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.IH().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ee = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ee?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let ee = this._textureCache.length - 1; ee >= 0; ee--) this._textureCache[ee].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(ee) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = ee.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(ee) {
            let Pe;
            if (ee = ee || this.oNe, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Pe = this._parentContainer.postProcesses.indexOf(this), Pe > -1 && this._parentContainer.postProcesses.splice(Pe, 1), this._parentContainer = null), Pe = this._engine.postProcesses.indexOf(this), -1 !== Pe && this._engine.postProcesses.splice(Pe, 1), this.K8.notifyObservers(), ee) {
              if (ee.detachPostProcess(this), Pe = ee._postProcesses.indexOf(this), 0 === Pe && ee._postProcesses.length > 0) {
                const ee = this.oNe._getFirstPostProcess();
                ee && ee.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ee = me.e.Serialize(this),
              Pe = this.getCamera() || this._scene && this._scene.activeCamera;
            return ee.customType = "BABYLON." + this.getClassName(), ee.cameraId = Pe ? Pe.id : null, ee.reusable = this._reusable, ee.textureType = this._textureType, ee.fragmentUrl = this._fragmentUrl, ee.parameters = this._parameters, ee.samplers = this._samplers, ee.uniformBuffers = this._uniformBuffers, ee.options = this._options, ee.defines = this._postProcessDefines, ee.textureFormat = this._textureFormat, ee.vertexUrl = this._vertexUrl, ee.indexParameters = this._indexParameters, ee
          }
          clone() {
            const Pe = this.serialize();
            Pe._engine = this._engine, Pe.cameraId = null;
            const Ne = ee.Parse(Pe, this._scene, "");
            return Ne ? (Ne.onActivateObservable = this.onActivateObservable.clone(), Ne.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Ne.onApplyObservable = this.onApplyObservable.clone(), Ne.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Ne.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Ne._prePassEffectConfiguration = this._prePassEffectConfiguration, Ne) : null
          }
          static Parse(ee, Pe, Ne) {
            const Me = (0, he.d)(ee.customType);
            if (!Me || !Me._Parse) return null;
            const qe = Pe ? Pe.getCameraById(ee.cameraId) : null;
            return Me._Parse(ee, qe, Pe, Ne)
          }
          static _Parse(Pe, Ne, Me, qe) {
            return me.e.Parse((() => new ee(Pe.name, Pe.fragmentUrl, Pe.parameters, Pe.samplers, Pe.options, Ne, Pe.renderTargetSamplingMode, Pe._engine, Pe.reusable, Pe.defines, Pe.textureType, Pe.vertexUrl, Pe.indexParameters, !1, Pe.textureFormat)), Pe, Me, qe)
          }
        }, (() => {
          const Ne = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [(0, Le.K)()], ye = [(0, Le.K)()], Ye = [(0, Le.K)()], te = [(0, Le.K)()], le = [(0, Le.K)()], Re = [(0, Le.m)()], ue = [(0, Le.K)()], Xe = [(0, Le.K)()], de = [(0, Le.K)()], Fe = [(0, Le.K)()], Se = [(0, Le.K)()], Ze = [(0, Le.K)()], je = [(0, Le.K)()], Ke = [(0, Le.K)()], ze = [(0, Le.K)("samples")], We = [(0, Le.K)()], (0, se.j)(ee, null, ye, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ee => "name" in ee,
              get: ee => ee.name
            },
            metadata: Ne
          }, null, ke), (0, se.j)(ee, null, de, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "alphaMode" in ee,
              get: ee => ee.alphaMode
            },
            metadata: Ne
          }, null, ke), (0, se.j)(null, null, Pe, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ee => "uniqueId" in ee,
              get: ee => ee.uniqueId,
              set: (ee, Pe) => {
                ee.uniqueId = Pe
              }
            },
            metadata: Ne
          }, De, Je), (0, se.j)(null, null, Ye, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ee => "width" in ee,
              get: ee => ee.width,
              set: (ee, Pe) => {
                ee.width = Pe
              }
            },
            metadata: Ne
          }, ve, pe), (0, se.j)(null, null, te, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ee => "height" in ee,
              get: ee => ee.height,
              set: (ee, Pe) => {
                ee.height = Pe
              }
            },
            metadata: Ne
          }, Ae, ne), (0, se.j)(null, null, le, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "renderTargetSamplingMode" in ee,
              get: ee => ee.renderTargetSamplingMode,
              set: (ee, Pe) => {
                ee.renderTargetSamplingMode = Pe
              }
            },
            metadata: Ne
          }, Ue, we), (0, se.j)(null, null, Re, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "clearColor" in ee,
              get: ee => ee.clearColor,
              set: (ee, Pe) => {
                ee.clearColor = Pe
              }
            },
            metadata: Ne
          }, Ee, Te), (0, se.j)(null, null, ue, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ee => "autoClear" in ee,
              get: ee => ee.autoClear,
              set: (ee, Pe) => {
                ee.autoClear = Pe
              }
            },
            metadata: Ne
          }, oe, ge), (0, se.j)(null, null, Xe, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "forceAutoClearInAlphaMode" in ee,
              get: ee => ee.forceAutoClearInAlphaMode,
              set: (ee, Pe) => {
                ee.forceAutoClearInAlphaMode = Pe
              }
            },
            metadata: Ne
          }, Ge, re), (0, se.j)(null, null, Fe, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ee => "alphaConstants" in ee,
              get: ee => ee.alphaConstants,
              set: (ee, Pe) => {
                ee.alphaConstants = Pe
              }
            },
            metadata: Ne
          }, Be, Ce), (0, se.j)(null, null, Se, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "enablePixelPerfectMode" in ee,
              get: ee => ee.enablePixelPerfectMode,
              set: (ee, Pe) => {
                ee.enablePixelPerfectMode = Pe
              }
            },
            metadata: Ne
          }, fe, Ie), (0, se.j)(null, null, Ze, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ee => "forceFullscreenViewport" in ee,
              get: ee => ee.forceFullscreenViewport,
              set: (ee, Pe) => {
                ee.forceFullscreenViewport = Pe
              }
            },
            metadata: Ne
          }, ie, Oe), (0, se.j)(null, null, je, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "scaleMode" in ee,
              get: ee => ee.scaleMode,
              set: (ee, Pe) => {
                ee.scaleMode = Pe
              }
            },
            metadata: Ne
          }, ce, ae), (0, se.j)(null, null, Ke, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ee => "alwaysForcePOT" in ee,
              get: ee => ee.alwaysForcePOT,
              set: (ee, Pe) => {
                ee.alwaysForcePOT = Pe
              }
            },
            metadata: Ne
          }, be, eP), (0, se.j)(null, null, ze, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ee => "_samples" in ee,
              get: ee => ee._samples,
              set: (ee, Pe) => {
                ee._samples = Pe
              }
            },
            metadata: Ne
          }, PP, NP), (0, se.j)(null, null, We, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ee => "adaptScaleToCurrentViewport" in ee,
              get: ee => ee.adaptScaleToCurrentViewport,
              set: (ee, Pe) => {
                ee.adaptScaleToCurrentViewport = Pe
              }
            },
            metadata: Ne
          }, MP, qP), Ne && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ne
          })
        })(), ee
      })(),
      de = !1;

    function Ve() {
      de || (de = !0, ue.d.prototype.setTextureFromPostProcess = function(ee, Pe, Ne) {
        let Me = null;
        Pe && (Pe._forcedOutputTexture ? Me = Pe._forcedOutputTexture : Pe._textures.data[Pe._currentRenderTextureInd] && (Me = Pe._textures.data[Pe._currentRenderTextureInd])), this._bindTexture(ee, Me?.texture ?? null, Ne)
      }, ue.d.prototype.setTextureFromPostProcessOutput = function(ee, Pe, Ne) {
        this._bindTexture(ee, Pe?._outputTexture?.texture ?? null, Ne)
      }, Re.d.prototype.setTextureFromPostProcess = function(ee, Pe) {
        this._engine.setTextureFromPostProcess(this._samplers[ee], Pe, ee)
      }, Re.d.prototype.setTextureFromPostProcessOutput = function(ee, Pe) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ee], Pe, ee)
      }, (0, he.g)("BABYLON.PostProcess", Xe))
    }
    var Fe = Ne(42956),
      Se = Ne(45456),
      Ze = Ne(43293),
      je = Ne(43277),
      Ke = Ne(43304),
      ze = Ne(43119),
      We = Ne(43007),
      ke = Ne(43349);
    class De {
      get renderList() {
        return this._renderList
      }
      set renderList(ee) {
        this._renderList !== ee && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ee && (this._unObserveRenderList = (0, ze.g)(ee, this._renderListHasChanged)), this._renderList = ee)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(ee) {
        ee !== this._disableImageProcessing && (this._disableImageProcessing = ee, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ee) {
        this._disableDepthPrePass = ee, this._renderingManager.disableDepthPrePass = ee
      }
      get name() {
        return this._name
      }
      set name(ee) {
        if (this._name !== ee) {
          if (this._name = ee, this._sceneUBOs)
            for (let ee = 0; ee < this._sceneUBOs.length; ++ee) this._sceneUBOs[ee].name = `Scene ubo #${ee} for ${this.name}`;
          if (this._scene)
            for (let ee = 0; ee < this._renderPassIds.length; ++ee) {
              const Pe = this._renderPassIds[ee];
              this._engine._renderPassNames[Pe] = `${this._name}#${ee}`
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
      setMaterialForRendering(ee, Pe) {
        let Ne;
        Ne = Array.isArray(ee) ? ee : [ee];
        for (let Me = 0; Me < Ne.length; ++Me)
          for (let ee = 0; ee < this.options.numPasses; ++ee) {
            let qe = Ne[Me];
            Ne[Me].rNe && (qe = Ne[Me].BNe), qe.setMaterialForRenderPass(this._renderPassIds[ee], void 0 !== Pe ? Array.isArray(Pe) ? Pe[ee] : Pe : void 0)
          }
      }
      _freezeActiveMeshes(ee) {
        this._freezeActiveMeshesCancel = (0, We.g)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ee)
            for (let ee = 0; ee < this._activeMeshes.length; ee++) this._activeMeshes.data[ee]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ee, Pe) => {
          this._freezeActiveMeshesCancel = null, Pe ? (Fe.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ee && Fe.c.Error(ee)) : (Fe.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ee && (Fe.c.Error(ee), ee.stack && Fe.c.Error(ee.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ee = 0; ee < this._activeMeshes.length; ee++) this._activeMeshes.data[ee]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ee, Pe, Ne) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ee, Pe) => {
          const Ne = this._renderList ? this._renderList.length : 0;
          if (0 === Pe && Ne > 0 || 0 === Ne)
            for (const Me of this._scene.meshes) Me._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new xe.b, this.onAfterRenderObservable = new xe.b, this.onBeforeRenderingManagerRenderObservable = new xe.b, this.onAfterRenderingManagerRenderObservable = new xe.b, this.onInitRenderingObservable = new xe.b, this.onFinishRenderingObservable = new xe.b, this.onFastPathRenderObservable = new xe.b, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Qe.d(256), this._activeBoundingBoxes = new Qe.d(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ee, this._scene = Pe, this._engine = this._scene.IH(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Ne
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Ke.b(Pe), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ee of this._scene.lights) ee.getTypeID() === ke.b.LIGHTTYPEID_CLUSTERED_CONTAINER && ee.isSupported && ee._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let ee = 0; ee < this.options.numPasses; ++ee) this._engine.releaseRenderPassId(this._renderPassIds[ee]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let ee = 0; ee < this.options.numPasses; ++ee) this._renderPassIds[ee] = this._engine.createRenderPassId(`${this.name}#${ee}`)
      }
      _createSceneUBO(ee, Pe) {
        const Ne = this._scene.IH(),
          Me = new je.e(Ne, void 0, Pe, ee, void 0, !1);
        return Me.addUniform("viewProjection", 16), Pe && Me.addUniform("viewProjectionR", 16), Me.addUniform("view", 16), Me.addUniform("projection", 16), Me.addUniform("vEyePosition", 4), Me.addUniform("inverseProjection", 16), Me
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ee = this._engine._currentRenderTarget,
          Pe = !(!ee || !ee.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ee = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ee} for ${this.name}`, Pe)), this._sceneUBOIsMultiview.push(Pe)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Pe && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Pe), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Pe);
        const Ne = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Ne.unbindEffect(), Ne
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(ee) {
        this._refreshRate = ee, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(ee, Pe) {
        this.prepareRenderList(), this.initRender(ee, Pe);
        const Ne = this._checkReadiness();
        return this.finishRender(), Ne
      }
      prepareRenderList() {
        const ee = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Pe = 0; Pe < this._waitingRenderList.length; Pe++) {
              const Ne = this._waitingRenderList[Pe],
                Me = ee.getMeshById(Ne);
              Me && this.renderList.push(Me)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ee = this._scene.meshes;
          for (let Pe = 0; Pe < ee.length; Pe++) {
            const Ne = ee[Pe];
            this.renderListPredicate(Ne) && this.renderList.push(Ne)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ee, Pe) {
        const Ne = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Ne && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Ne.getViewMatrix(), Ne.getProjectionMatrix(!0)), this._scene._activeCamera = Ne, this._engine.setViewport(Ne.rigParent ? Ne.rigParent.viewport : Ne.viewport, ee, Pe)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ee = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ee.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ee._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ee.activeCamera && ee.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ee.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ne = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ee], this.onBeforeRenderObservable.notifyObservers(ee);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ee);
        else {
          const Pe = this._prepareRenderingManager(ee),
            Ne = this._scene.getOutlineRenderer?.(),
            Me = Ne?.enabled;
          Ne && (Ne.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ee), this._renderingManager.render(this.customRenderFunction, Pe, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ee), Ne && (Ne.enabled = Me)
        }
        Pe || this.onAfterRenderObservable.notifyObservers(ee), this._engine.currentRenderPassId = Ne
      }
      _checkReadiness() {
        const ee = this._scene,
          Pe = this._engine.currentRenderPassId;
        let Ne = !0;
        ee.getViewMatrix() || ee.updateTransformMatrix();
        const Me = this.options.numPasses;
        for (let qe = 0; qe < Me && Ne; qe++) {
          const Pe = this.renderList ? this.renderList : ee.frameGraph ? ee.meshes : ee.getActiveMeshes().data,
            ye = this.renderList || ee.frameGraph ? Pe.length : ee.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[qe], this.onBeforeRenderObservable.notifyObservers(qe);
          let Ye = null,
            te = ye;
          this.getCustomRenderList && (Ye = this.getCustomRenderList(qe, Pe, ye), Ye && (te = Ye.length)), Ye || (Ye = Pe), this.options.doNotChangeAspectRatio || ee.updateTransformMatrix(!0);
          for (let ee = 0; ee < te && Ne; ++ee) {
            const Pe = Ye[ee];
            if (!Pe.isEnabled() || Pe.isBlocked || !Pe.isVisible || !Pe.FW) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Pe, this.refreshRate, !0)) {
                Ne = !1;
                continue
              }
            } else if (!Pe.isReady(!0)) {
              Ne = !1;
              continue
            }
            let Me = Pe._edgesRenderer,
              qe = Pe.hasThinInstances;
            if (Pe.rNe) {
              const ee = Pe.BNe;
              ee.edgesShareWithInstances && ee._edgesRenderer?.isEnabled && (Me = ee._edgesRenderer, qe = !0)
            } else Pe.CNe && Pe.edgesShareWithInstances && (qe = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && Me?.isEnabled && (Me.isReady(qe) || (Ne = !1))
          }
          if (this.renderParticles && ee.particlesEnabled) {
            const Pe = this.particleSystemList || ee.jW;
            for (const ee of Pe) ee.isReady() || (Ne = !1)
          }
          if (this.renderSprites && ee.spritesEnabled) {
            const Pe = this.spriteManagerList || ee.spriteManagers;
            if (Pe)
              for (const Me of Pe) ee.activeCamera && 0 === (Me.layerMask & ee.activeCamera.layerMask) || Me.isReady && !Me.isReady() && (Ne = !1)
          }
          this.onAfterRenderObservable.notifyObservers(qe), Me > 1 && (ee.incrementRenderId(), ee.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Pe, Ne
      }
      _prepareRenderingManager() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ne = this._scene;
        let Me, qe, ye = null;
        const Ye = this.renderList ? this.renderList : Ne.frameGraph ? Ne.meshes : Ne.getActiveMeshes().data,
          te = this.renderList || Ne.frameGraph ? Ye.length : Ne.getActiveMeshes().length;
        if (this.getCustomRenderList && (ye = this.getCustomRenderList(ee, Ye, te)), ye) Me = ye.length, qe = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Pe && !this._engine.isWebGPU) return Ye;
          this._defaultRenderListPrepared = !0, ye = Ye, Me = te, qe = !this.renderList || this.forceLayerMaskCheck
        }
        const le = Ne.activeCamera,
          se = this.cameraForLOD ?? le,
          Qe = Ne.getBoundingBoxRenderer?.();
        if (Ne._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Qe) {
            Qe.reset();
            for (let ee = 0; ee < this._activeBoundingBoxes.length; ee++) {
              const Pe = this._activeBoundingBoxes.data[ee];
              Qe.renderList.push(Pe)
            }
          }
          return ye
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Qe && Qe.reset(), this.renderMeshes) {
          const ee = Ne.getRenderId(),
            Pe = Ne.getFrameId();
          for (let Ye = 0; Ye < Me; Ye++) {
            const Me = ye[Ye];
            if (Me && !Me.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(Me, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!Me.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let ye, Ye;
              if (se) {
                const ee = Me._internalAbstractMeshDataInfo._currentLOD.get(se);
                ee && ee[1] === Pe ? ye = ee[0] : (ye = Ne.customLODSelector ? Ne.customLODSelector(Me, se) : Me.getLOD(se), ee ? (ee[0] = ye, ee[1] = Pe) : Me._internalAbstractMeshDataInfo._currentLOD.set(se, [ye, Pe]))
              } else ye = Me;
              if (!ye) continue;
              if (ye !== Me && 0 !== ye.billboardMode && ye.computeWorldMatrix(), ye._preActivateForIntermediateRendering(ee), Ye = !(!qe || !le) && 0 === (Me.layerMask & le.layerMask), Me.isEnabled() && Me.isVisible && Me.FW && !Ye) {
                if (this._activeMeshes.push(Me), ye._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, ye !== Me && ye._activate(ee, !0), this.enableBoundingBoxRendering && Qe && Qe._preActiveMesh(Me), Me._activate(ee, !0) && Me.FW.length) {
                  Me.rNe ? Me._internalAbstractMeshDataInfo._actAsRegularMesh && (ye = Me) : ye._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, ye._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Ne._prepareSkeleton(ye);
                  for (let ee = 0; ee < ye.FW.length; ee++) {
                    const Pe = ye.FW[ee];
                    this.enableBoundingBoxRendering && Qe && Qe._evaluateSubMesh(Me, Pe), this._renderingManager.dispatch(Pe, ye)
                  }
                }
                Me._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Qe && Pe)
          for (let xe = 0; xe < Qe.renderList.length; xe++) {
            const ee = Qe.renderList.data[xe];
            this._activeBoundingBoxes.push(ee)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ee = this.particleSystemList || Ne.jW;
          for (let Pe = 0; Pe < ee.length; Pe++) {
            const Ne = ee[Pe],
              Me = Ne.emitter;
            Ne.isStarted() && Me && (!Me.position || Me.isEnabled()) && this._renderingManager.dispatchParticles(Ne)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return ye
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ee, Pe, Ne, Me)
      }
      setRenderingAutoClearDepthStencil(ee, Pe) {
        let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ee, Pe, Ne, Me), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ee = new De(this.name, this._scene, this.options);
        return this.renderList && (ee.renderList = this.renderList.slice(0)), ee
      }
      dispose() {
        const ee = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Pe = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Ne = 0; Ne < Pe; Ne++) {
          const Pe = ee[Ne];
          Pe && void 0 !== Pe.getMaterialForRenderPass(this.renderPassId) && Pe.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Ne of this._sceneUBOs) Ne.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === De.REFRESHRATE_RENDER_ONCE && (this.refreshRate = De.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    De.REFRESHRATE_RENDER_ONCE = 0, De.REFRESHRATE_RENDER_ONEVERYFRAME = 1, De.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Je = Ne(43e3);
    class ve extends Se.g {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(ee) {
        this._objectRenderer.renderListPredicate = ee
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(ee) {
        this._objectRenderer.renderList = ee
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(ee) {
        this._objectRenderer.particleSystemList = ee
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(ee) {
        this._objectRenderer.getCustomRenderList = ee
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(ee) {
        this._objectRenderer.renderParticles = ee
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(ee) {
        this._objectRenderer.renderSprites = ee
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(ee) {
        this._objectRenderer.enableBoundingBoxRendering = ee
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(ee) {
        this._objectRenderer.enableOutlineRendering = ee
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(ee) {
        this._objectRenderer.forceLayerMaskCheck = ee
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(ee) {
        this._objectRenderer.activeCamera = ee
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(ee) {
        this._objectRenderer.cameraForLOD = ee
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(ee) {
        this._objectRenderer.disableImageProcessing = ee
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(ee) {
        this._objectRenderer.customIsReadyFunction = ee
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(ee) {
        this._objectRenderer.customRenderFunction = ee
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(ee) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(ee)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(ee) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ee)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(ee) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ee)
      }
      set onClear(ee) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(ee)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(ee) {
        this._objectRenderer._waitingRenderList = ee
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
      setMaterialForRendering(ee, Pe) {
        this._objectRenderer.setMaterialForRendering(ee, Pe)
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
      set boundingBoxSize(ee) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(ee)) return;
        this._boundingBoxSize = ee;
        const Pe = this.W4();
        Pe && Pe.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ee, Pe, Ne) {
        let Me, ye, Ye = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          te = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          le = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          se = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Se.g.TRILINEAR_SAMPLINGMODE,
          Re = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Le = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          me = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          he = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          ue = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          He = arguments.length > 13 ? arguments[13] : void 0,
          Xe = arguments.length > 14 ? arguments[14] : void 0,
          de = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Ve = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Ze = !0,
          je = !1;
        if ("object" === typeof Ye) {
          const ee = Ye;
          Ye = !!ee.generateMipMaps, te = ee.doNotChangeAspectRatio ?? !0, le = ee.type ?? 0, se = !!ee.isCube, Qe = ee.samplingMode ?? Se.g.TRILINEAR_SAMPLINGMODE, Re = ee.generateDepthBuffer ?? !0, Le = !!ee.generateStencilBuffer, me = !!ee.isMulti, he = ee.format ?? 5, ue = !!ee.delayAllocation, He = ee.samples, Xe = ee.creationFlags, de = !!ee.noColorAttachment, Ve = !!ee.useSRGBBuffer, Me = ee.colorAttachment, Ze = ee.gammaSpace ?? Ze, ye = ee.existingObjectRenderer, je = !!ee.enableClusteredLights
        }
        if (super(null, Ne, !Ye, void 0, Qe, void 0, void 0, void 0, void 0, he), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new xe.b, this.onAfterUnbindObservable = new xe.b, this.onClearObservable = new xe.b, this.onResizeObservable = new xe.b, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = qe.q.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Ne = this.W4())) return;
        const Ke = this.W4().IH();
        this._gammaSpace = Ze, this._coordinatesMode = Se.g.PROJECTION_MODE, this.name = ee, this.isRenderTarget = !0, this._initialSizeParameter = Pe, this._dontDisposeObjectRenderer = !!ye, this._processSizeParameter(Pe), this._objectRenderer = ye ?? new De(ee, Ne, {
          numPasses: se ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: te,
          enableClusteredLights: je
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ee = this._scene;
          if (!this._disableEngineStages)
            for (const Pe of ee._beforeRenderTargetClearStage) Pe.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Ke) : this.skipInitialClear || Ke.clear(this.clearColor ?? ee.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ee.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Pe of ee._beforeRenderTargetDrawStage) Pe.action(this, this._currentFaceIndex, this._currentLayer);
          Ke._debugPushGroup && Ke._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Ke._debugPopGroup && Ke._debugPopGroup(), !this._disableEngineStages)
            for (const Pe of this._scene._afterRenderTargetDrawStage) Pe.action(this, this._currentFaceIndex, this._currentLayer);
          const ee = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Pe of this._scene._afterRenderTargetPostProcessStage) Pe.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ee), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Ke) : Fe.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Ke) : this.skipInitialClear || Ke.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Ke.onResizeObservable.add((() => {})), this._generateMipMaps = !!Ye, this._doNotChangeAspectRatio = te, me || (this._renderTargetOptions = {
          generateMipMaps: Ye,
          type: le,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Re,
          generateStencilBuffer: Le,
          samples: He,
          creationFlags: Xe,
          noColorAttachment: de,
          useSRGBBuffer: Ve,
          colorAttachment: Me,
          label: this.name
        }, this.samplingMode === Se.g.NEAREST_SAMPLINGMODE && (this.wrapU = Se.g.CLAMP_ADDRESSMODE, this.wrapV = Se.g.CLAMP_ADDRESSMODE), ue || (se ? (this._renderTarget = Ne.IH().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Se.g.INVCUBIC_MODE, this._textureMatrix = qe.c.Identity()) : this._renderTarget = Ne.IH().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== He && (this.samples = He)))
      }
      createDepthStencilTexture() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          ye = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ee, Pe, Ne, Me, qe, ye)
      }
      _processSizeParameter(ee) {
        if (ee.ratio) {
          this._sizeRatio = ee.ratio;
          const Pe = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Pe.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Pe.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = ee
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(ee) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(ee))
      }
      addPostProcess(ee) {
        if (!this._postProcessManager) {
          const ee = this.W4();
          if (!ee) return;
          this._postProcessManager = new Ze.b(ee), this._postProcesses = new Array
        }
        this._postProcesses.push(ee), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (ee)
            for (const ee of this._postProcesses) ee.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(ee) {
        if (!this._postProcesses) return;
        const Pe = this._postProcesses.indexOf(ee); - 1 !== Pe && (this._postProcesses.splice(Pe, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(ee) {
        this._objectRenderer.refreshRate = ee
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
        const ee = this._size.layers;
        if (ee) return ee;
        const Pe = this._size.depth;
        return Pe || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ee) {
        const Pe = Math.max(1, this.getRenderSize() * ee);
        this.resize(Pe)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ee) {
        const Pe = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Ne = this.W4();
        Ne && (this._processSizeParameter(ee), this._renderTarget = Pe ? Ne.IH().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Ne.IH().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ee, Pe)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Ne(55632))).then((ee => this._dumpTools = ee))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ee = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ee
      }
      _render() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ne = this.W4();
        if (!Ne) return;
        void 0 !== this.useCameraPostProcesses && (ee = this.useCameraPostProcesses);
        const Me = Ne.IH();
        if (Me._debugPushGroup && Me._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let qe = 0; qe < 6; qe++) this._renderToTarget(qe, ee, Pe), Ne.incrementRenderId(), Ne.resetCachedMaterial();
          else this._renderToTarget(0, ee, Pe);
        else
          for (let qe = 0; qe < this.getRenderLayers(); qe++) this._renderToTarget(0, ee, Pe, qe), Ne.incrementRenderId(), Ne.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), Me._debugPopGroup && Me._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ee, Pe) {
        const Ne = ee * Pe,
          qe = (0, Me.o)(Ne + 16384 / (128 + Ne));
        return Math.min((0, Me.c)(ee), qe)
      }
      _bindFrameBuffer() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ne = this.W4();
        if (!Ne) return;
        const Me = Ne.IH();
        this._renderTarget && Me.bindFramebuffer(this._renderTarget, this.isCube ? ee : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Pe)
      }
      _unbindFrameBuffer(ee, Pe) {
        this._renderTarget && ee.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Pe)
        }))
      }
      _prepareFrame(ee, Pe, Ne, Me) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Pe, Ne) : Me && ee.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Pe, Ne)
      }
      _renderToTarget(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const qe = this.W4();
        if (!qe) return;
        const ye = qe.IH();
        this._currentFaceIndex = ee, this._currentLayer = Me, this._currentUseCameraPostProcess = Pe, this._currentDumpForDebug = Ne, this._prepareFrame(qe, ee, Me, Pe), this._objectRenderer.render(ee + Me, !0), this._unbindFrameBuffer(ye, ee), this._texture && this.isCube && 5 === ee && ye.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ee, Pe, Ne, Me)
      }
      setRenderingAutoClearDepthStencil(ee, Pe) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ee, Pe)
      }
      clone() {
        const ee = this.getSize(),
          Pe = new ve(this.name, ee, this.W4(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Pe.hasAlpha = this.hasAlpha, Pe.level = this.level, Pe.coordinatesMode = this.coordinatesMode, this.renderList && (Pe.renderList = this.renderList.slice(0)), Pe
      }
      serialize() {
        if (!this.name) return null;
        const ee = super.serialize();
        if (ee.renderTargetSize = this.getRenderSize(), ee.renderList = [], this.renderList)
          for (let Pe = 0; Pe < this.renderList.length; Pe++) ee.renderList.push(this.renderList[Pe].id);
        return ee
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.W4().IH().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ee = this.W4();
        if (!ee) return;
        let Pe = ee.customRenderTargets.indexOf(this);
        Pe >= 0 && ee.customRenderTargets.splice(Pe, 1);
        for (const Ne of ee.cameras) Pe = Ne.customRenderTargets.indexOf(this), Pe >= 0 && Ne.customRenderTargets.splice(Pe, 1);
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
    ve.REFRESHRATE_RENDER_ONCE = De.REFRESHRATE_RENDER_ONCE, ve.REFRESHRATE_RENDER_ONEVERYFRAME = De.REFRESHRATE_RENDER_ONEVERYFRAME, ve.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = De.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(ve.prototype, "noPrePassRenderer") || Object.defineProperty(ve.prototype, "noPrePassRenderer", (0, Je.h)("RenderTargetTexture", "noPrePassRenderer"));
    var pe = Ne(42943);
    class Ae extends He.d {
      _gatherImports(ee, Pe) {
        ee ? (this._webGPUReady = !0, Pe.push(Promise.all([Ne.e(421).then((() => Ne(66712)))]))) : Pe.push(Promise.all([Ne.e(422).then((() => Ne(66714)))])), super._gatherImports(ee, Pe)
      }
      constructor(ee) {
        let Pe = arguments.length > 2 ? arguments[2] : void 0;
        const Ne = {
          name: ee,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || pe.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Ae.FragmentUrl,
          ...Pe
        };
        Ne.engine || (Ne.engine = pe.d.LastCreatedEngine), super(Ne)
      }
    }
    Ae.FragmentUrl = "pass";
    class ne extends He.d {
      _gatherImports(ee, Pe) {
        ee ? (this._webGPUReady = !0, Pe.push(Promise.all([Ne.e(423).then((() => Ne(66721)))]))) : Pe.push(Promise.all([Ne.e(424).then((() => Ne(66728)))])), super._gatherImports(ee, Pe)
      }
      constructor(ee) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ee,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || pe.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: ne.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(ee) {
        if (!(ee < 0 || ee > 5)) switch (this._face = ee, this._face) {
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
    ne.FragmentUrl = "passCube";
    (() => {
      var ee;
      let Pe, Ne = Xe,
        Me = [];
      ee = class extends Ne {
        get face() {
          return this._effectWrapper.face
        }
        set face(ee) {
          this._effectWrapper.face = ee
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ee, Pe) {
          let Ne = arguments.length > 4 ? arguments[4] : void 0;
          const qe = {
            size: "number" === typeof Pe ? Pe : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Ne,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Pe
          };
          super(ee, Ae.FragmentUrl, {
            effectWrapper: "number" !== typeof Pe && Pe.effectWrapper ? void 0 : new ne(ee, Ne, qe),
            ...qe
          }), (0, se.l)(this, Me)
        }
        static _Parse(Pe, Ne, Me, qe) {
          return me.e.Parse((() => new ee(Pe.name, Pe.options, Ne, Pe.renderTargetSamplingMode, Pe._engine, Pe.reusable)), Pe, Me, qe)
        }
      }, (() => {
        const qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ne[Symbol.metadata] ?? null) : void 0;
        Pe = [(0, Le.K)()], (0, se.j)(ee, null, Pe, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ee => "face" in ee,
            get: ee => ee.face
          },
          metadata: qe
        }, null, Me), qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: qe
        })
      })()
    })();
    var Ue = Ne(43220);
    Ue.j, Ue.d;
    Ne(55632);
    var we = Ne(43218);
    const Ee = "image/png",
      Te = [134, 22, 135, 150, 246, 214, 150, 54];

    function oe(ee) {
      const Pe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      let Ne = 0;
      for (let Ye = 0; Ye < Te.length; Ye++)
        if (Pe.getUint8(Ne++) !== Te[Ye]) return Fe.c.Error("Not a babylon environment map"), null;
      let Me, qe = "";
      for (; Me = Pe.getUint8(Ne++);) qe += String.fromCharCode(Me);
      let ye = JSON.parse(qe);
      return ye = ge(ye), ye.binaryDataPosition = Ne, ye.specular && (ye.specular.lodGenerationScale = ye.specular.lodGenerationScale || .8), ye
    }

    function ge(ee) {
      if (ee.version > 2) throw new Error(`Unsupported babylon environment map version "${ee.version}". Latest supported version is "2".`);
      return 2 === ee.version ? ee : ee = {
        ...ee,
        version: 2,
        imageType: Ee
      }
    }

    function Ge(ee, Pe) {
      const Ne = (Pe = ge(Pe)).specular;
      let Me = Math.log2(Pe.width);
      if (Me = Math.round(Me) + 1, Ne.mipmaps.length !== 6 * Me) throw new Error(`Unsupported specular mipmaps number "${Ne.mipmaps.length}"`);
      const qe = new Array(Me);
      for (let ye = 0; ye < Me; ye++) {
        qe[ye] = new Array(6);
        for (let Me = 0; Me < 6; Me++) {
          const Ye = Ne.mipmaps[6 * ye + Me];
          qe[ye][Me] = new Uint8Array(ee.buffer, ee.byteOffset + Pe.binaryDataPosition + Ye.position, Ye.length)
        }
      }
      return qe
    }

    function re(ee, Pe) {
      Pe = ge(Pe);
      const Ne = new Array(6),
        Me = Pe.irradiance?.irradianceTexture;
      if (Me) {
        if (6 !== Me.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Me.faces.length}"`);
        for (let qe = 0; qe < 6; qe++) {
          const ye = Me.faces[qe];
          Ne[qe] = new Uint8Array(ee.buffer, ee.byteOffset + Pe.binaryDataPosition + ye.position, ye.length)
        }
      }
      return Ne
    }

    function Be(ee, Pe, Ne) {
      const Me = (Ne = ge(Ne)).specular;
      if (!Me) return Promise.resolve([]);
      ee._lodGenerationScale = Me.lodGenerationScale;
      const ye = [],
        Ye = Ge(Pe, Ne);
      ye.push(fe(ee, Ye, Ne.imageType));
      const te = Ne.irradiance?.irradianceTexture;
      if (te) {
        const Me = re(Pe, Ne);
        let Ye = null;
        Ne.irradiance?.irradianceTexture?.dominantDirection && (Ye = qe.q.FromArray(Ne.irradiance.irradianceTexture.dominantDirection)), ye.push(Ie(ee, Me, te.size, Ne.imageType, Ye))
      }
      return Promise.all(ye)
    }
    async function Ce(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe) {
      return await new Promise(((xe, Re) => {
        if (Ne) {
          const Ne = Pe.createTexture(null, !0, !0, null, 1, null, (ee => {
            Re(ee)
          }), ee);
          Me?.onEffectCreatedObservable.addOnce((te => {
            te.executeWhenCompiled((() => {
              Me.externalTextureSamplerBinding = !0, Me.onApply = Me => {
                Me._bindTexture("textureSampler", Ne), Me.setFloat2("scale", 1, Pe._features.needsInvertingBitmap && ee instanceof ImageBitmap ? -1 : 1)
              }, Pe.scenes.length && (Pe.scenes[0].postProcessManager.directRender([Me], se, !0, ye, Ye), Pe.restoreDefaultFramebuffer(), Ne.dispose(), URL.revokeObjectURL(qe), xe())
            }))
          }))
        } else {
          if (Pe._uploadImageToTexture(Qe, ee, ye, Ye), te) {
            const Ne = le[Ye];
            Ne && Pe._uploadImageToTexture(Ne._texture, ee, ye, 0)
          }
          xe()
        }
      }))
    }
    async function fe(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ee;
      const Me = ee.IH();
      ee.format = 5, ee.type = 0, ee.generateMipMaps = !0, ee._cachedAnisotropicFilteringLevel = null, Me.updateTextureSamplingMode(3, ee), await ie(ee, Pe, !0, Ne), ee.isReady = !0
    }
    async function Ie(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ee,
        qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const ye = ee.IH(),
        Ye = new te.e(ye, 5),
        se = new le.d(ye, Ye);
      ee._irradianceTexture = se, se._dominantDirection = qe, Ye.isCube = !0, Ye.format = 5, Ye.type = 0, Ye.generateMipMaps = !0, Ye._cachedAnisotropicFilteringLevel = null, Ye.generateMipMaps = !0, Ye.width = Ne, Ye.height = Ne, ye.updateTextureSamplingMode(3, Ye), await ie(Ye, [Pe], !1, Me), ye.generateMipMapsForCubemap(Ye), Ye.isReady = !0
    }
    async function ie(ee, Pe, qe) {
      let Ye = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ee;
      if (!(0, Me.k)(ee.width)) throw new Error("Texture size must be a power of two");
      const se = (0, ye.g)(ee.width) + 1,
        Qe = ee.IH();
      let xe = !1,
        Re = !1,
        Le = null,
        me = null,
        he = null;
      const ue = Qe.getCaps();
      ue.textureLOD ? Qe._features.supportRenderAndCopyToLodForFloatTextures ? ue.textureHalfFloatRender && ue.textureHalfFloatLinearFiltering ? (xe = !0, ee.type = 2) : ue.textureFloatRender && ue.textureFloatLinearFiltering && (xe = !0, ee.type = 1) : xe = !1 : (xe = !1, Re = qe);
      let He = 0;
      if (xe) Qe.isWebGPU ? (He = 1, await Ne.e(402).then((() => Ne(66621)))) : await Ne.e(392).then((() => Ne(66627))), Le = new Xe("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Qe, !1, void 0, ee.type, void 0, null, !1, void 0, He), ee._isRGBD = !1, ee.invertY = !1, me = Qe.createRenderTargetCubeTexture(ee.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ee.type,
        format: 5
      });
      else if (ee._isRGBD = !0, ee.invertY = !0, Re) {
        const Pe = 3;
        he = {};
        const Ne = ee._lodGenerationScale,
          Me = ee._lodGenerationOffset;
        for (let qe = 0; qe < Pe; qe++) {
          const ye = (se - 1) * Ne + Me,
            Ye = Me + (ye - Me) * (1 - qe / (Pe - 1)),
            xe = Math.round(Math.min(Math.max(Ye, 0), ye)),
            Re = new te.e(Qe, 2);
          Re.isCube = !0, Re.invertY = !0, Re.generateMipMaps = !1, Qe.updateTextureSamplingMode(2, Re);
          const Le = new le.d(null);
          switch (Le._isCube = !0, Le._texture = Re, he[xe] = Le, qe) {
            case 0:
              ee._lodTextureLow = Le;
              break;
            case 1:
              ee._lodTextureMid = Le;
              break;
            case 2:
              ee._lodTextureHigh = Le
          }
        }
      }
      const de = [];
      for (let Ne = 0; Ne < Pe.length; Ne++)
        for (let Me = 0; Me < 6; Me++) {
          const qe = Pe[Ne][Me],
            ye = (0, we.j)(qe),
            te = new Blob([ye], {
              type: Ye
            }),
            le = URL.createObjectURL(te);
          let se;
          if (Qe._features.forceBitmapOverHTMLImageElement) se = Qe.createImageBitmap(te, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Pe => await Ce(Pe, Qe, xe, Le, le, Me, Ne, Re, he, me, ee)));
          else {
            const Pe = new Image;
            Pe.src = le, se = new Promise(((qe, ye) => {
              Pe.onload = () => {
                Ce(Pe, Qe, xe, Le, le, Me, Ne, Re, he, me, ee).then((() => qe())).catch((ee => {
                  ye(ee)
                }))
              }, Pe.onerror = ee => {
                ye(ee)
              }
            }))
          }
          de.push(se)
        }
      if (await Promise.all(de), Pe.length < se) {
        let Ne;
        const Me = Math.pow(2, se - 1 - Pe.length),
          qe = Me * Me * 4;
        switch (ee.type) {
          case 0:
            Ne = new Uint8Array(qe);
            break;
          case 2:
            Ne = new Uint16Array(qe);
            break;
          case 1:
            Ne = new Float32Array(qe)
        }
        for (let ye = Pe.length; ye < se; ye++)
          for (let Pe = 0; Pe < 6; Pe++) Qe._uploadArrayBufferViewToTexture(me?.texture || ee, Ne, Pe, ye)
      }
      if (me) {
        const Pe = ee._irradianceTexture;
        ee._irradianceTexture = null, Qe._releaseTexture(ee), me._swapAndDie(ee), ee._irradianceTexture = Pe
      }
      Le && Le.dispose(), Re && (ee._lodTextureHigh && ee._lodTextureHigh._texture && (ee._lodTextureHigh._texture.isReady = !0), ee._lodTextureMid && ee._lodTextureMid._texture && (ee._lodTextureMid._texture.isReady = !0), ee._lodTextureLow && ee._lodTextureLow._texture && (ee._lodTextureLow._texture.isReady = !0))
    }

    function Oe(ee, Pe) {
      const Ne = (Pe = ge(Pe)).irradiance;
      if (!Ne) return;
      const Me = new Ye.e;
      qe.q.FromArrayToRef(Ne.x, 0, Me.x), qe.q.FromArrayToRef(Ne.y, 0, Me.y), qe.q.FromArrayToRef(Ne.z, 0, Me.z), qe.q.FromArrayToRef(Ne.xx, 0, Me.xx), qe.q.FromArrayToRef(Ne.yy, 0, Me.yy), qe.q.FromArrayToRef(Ne.zz, 0, Me.zz), qe.q.FromArrayToRef(Ne.yz, 0, Me.yz), qe.q.FromArrayToRef(Ne.zx, 0, Me.zx), qe.q.FromArrayToRef(Ne.xy, 0, Me.xy), ee._sphericalPolynomial = Me
    }
    var ce = Ne(55599);
    let ae = !1;
    class be {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ee, Pe, Ne, Me, qe) {
        if (Array.isArray(ee)) return;
        const ye = oe(ee);
        if (ye) {
          Pe.width = ye.width, Pe.height = ye.width;
          try {
            ae || (ae = !0, le.d.prototype._sphericalPolynomialTargetSize = 0, le.d.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(le.d.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = ce.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ee => {
                    this._texture._sphericalPolynomial = ee, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(ee) {
                this._texture && (this._texture._sphericalPolynomial = ee)
              },
              enumerable: !0,
              configurable: !0
            })), Oe(Pe, ye), Be(Pe, ee, ye).then((() => {
              Pe.isReady = !0, Pe.onLoadedObservable.notifyObservers(Pe), Pe.onLoadedObservable.clear(), Me && Me()
            }), (ee => {
              qe?.("Can not upload environment levels", ee)
            }))
          } catch (Ye) {
            qe?.("Can not upload environment file", Ye)
          }
        } else qe && qe("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55630: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      d: () => Qe
    });
    var Me = Ne(43286),
      qe = Ne(43378),
      ye = Ne(42938),
      Ye = Ne(42948),
      te = Ne(43461);
    const le = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class se {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le;
        this._fullscreenViewport = new qe.c(0, 0, 1, 1);
        const Ne = Pe.positions ?? le.positions,
          ye = Pe.indices ?? le.indices;
        this.engine = ee, this._vertexBuffers = {
          [Me.o.PositionKind]: new Me.o(ee, Ne, Me.o.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ee.createIndexBuffer(ye), this._indexBufferLength = ye.length, this._onContextRestoredObserver = ee.fNe.add((() => {
          this._indexBuffer = ee.createIndexBuffer(ye);
          for (const ee in this._vertexBuffers) {
            this._vertexBuffers[ee]._rebuild()
          }
        }))
      }
      setViewport() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(ee)
      }
      bindBuffers(ee) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, ee)
      }
      applyEffectWrapper(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Pe, this.engine.stencilState.stencilTest = Ne, this.engine.enableEffect(ee.drawWrapper), this.bindBuffers(ee.effect), ee.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(ee) {
        return void 0 !== ee.renderTarget
      }
      render(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ee.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Ne = null === Pe ? null : this._isRenderTargetTexture(Pe) ? Pe.renderTarget : Pe;
        Ne && this.engine.bindFramebuffer(Ne), this.applyEffectWrapper(ee), this.draw(), Ne && this.engine.unBindFramebuffer(Ne), this.restoreStates()
      }
      dispose() {
        const ee = this._vertexBuffers[Me.o.PositionKind];
        ee && (ee.dispose(), delete this._vertexBuffers[Me.o.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.fNe.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Qe {
      static RegisterShaderCodeProcessing(ee, Pe) {
        Pe ? Qe._CustomShaderCodeProcessing[ee ?? ""] = Pe : delete Qe._CustomShaderCodeProcessing[ee ?? ""]
      }
      static _GetShaderCodeProcessing(ee) {
        return Qe._CustomShaderCodeProcessing[ee] ?? Qe._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(ee) {
        this.options.name = ee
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
      set effect(ee) {
        this._drawWrapper.effect = ee
      }
      constructor(ee) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new ye.b(void 0, !0), this.onApplyObservable = new ye.b, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...ee,
          name: ee.name || "effectWrapper",
          engine: ee.engine,
          uniforms: ee.uniforms || ee.uniformNames || [],
          uniformNames: void 0,
          samplers: ee.samplers || ee.samplerNames || [],
          samplerNames: void 0,
          attributeNames: ee.attributeNames || ["position"],
          uniformBuffers: ee.uniformBuffers || [],
          defines: ee.defines || "",
          useShaderStore: ee.useShaderStore || !1,
          vertexUrl: ee.vertexUrl || ee.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: ee.fragmentShader || "pass",
          indexParameters: ee.indexParameters,
          blockCompilation: ee.blockCompilation || !1,
          shaderLanguage: ee.shaderLanguage || 0,
          onCompiled: ee.onCompiled || void 0,
          extraInitializations: ee.extraInitializations || void 0,
          extraInitializationsAsync: ee.extraInitializationsAsync || void 0,
          useAsPostProcess: ee.useAsPostProcess ?? !1,
          allowEmptySourceTexture: ee.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), ee.vertexUrl || ee.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.fNe.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new te.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Pe = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Pe, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Me = arguments.length > 2 ? arguments[2] : void 0,
          qe = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, qe && this._importPromises.push(...qe);
        const ye = this.options.engine.isWebGPU && !Qe.ForceGLSL;
        this._gatherImports(ye, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(ye && this._webGPUReady ? Ne.e(413).then((() => Ne(66636))) : Ne.e(414).then((() => Ne(66644)))), void 0 !== Me && Me(ye, this._importPromises), ye && this._webGPUReady && (this.options.shaderLanguage = 1), ee || this.updateEffect(Pe)
      }
      updateEffect() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Me = arguments.length > 3 ? arguments[3] : void 0,
          qe = arguments.length > 4 ? arguments[4] : void 0,
          ye = arguments.length > 5 ? arguments[5] : void 0,
          te = arguments.length > 6 ? arguments[6] : void 0,
          le = arguments.length > 7 ? arguments[7] : void 0;
        const se = Qe._GetShaderCodeProcessing(this.name);
        if (se?.defineCustomBindings) {
          const Me = Pe?.slice() ?? [];
          Me.push(...this.options.uniforms);
          const qe = Ne?.slice() ?? [];
          qe.push(...this.options.samplers), ee = se.defineCustomBindings(this.name, ee, Me, qe), Pe = Me, Ne = qe
        }
        this.options.defines = ee || "";
        const xe = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let Re;
        Re = this.options.extraInitializationsAsync ? async () => {
          await (xe?.()), await this.options.extraInitializationsAsync()
        }: xe, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: te ?? this._shaderPath.vertex,
          fragment: le ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Pe || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Ne || this.options.samplers,
          defines: null !== ee ? ee : "",
          fallbacks: null,
          onCompiled: qe ?? this.options.onCompiled,
          onError: ye ?? null,
          indexParameters: Me || this.options.indexParameters,
          processCodeAfterIncludes: se?.processCodeAfterIncludes ? (ee, Pe) => se.processCodeAfterIncludes(this.name, ee, Pe) : null,
          processFinalCode: se?.processFinalCode ? (ee, Pe) => se.processFinalCode(this.name, ee, Pe) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: Re
        }, this.options.engine) : this._drawWrapper.effect = new Ye.d(this._shaderPath, this.options.attributeNames, Pe || this.options.uniforms, Ne || this.options.samplerNames, this.options.engine, ee, void 0, qe || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, Re), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ee && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Qe._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.IH().fNe.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Qe.ForceGLSL = !1, Qe._CustomShaderCodeProcessing = {}
  },
  55599: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se
    });
    var Me = Ne(43110),
      qe = Ne(43127),
      ye = Ne(43107),
      Ye = Ne(43117),
      te = Ne(43184);
    class le {
      constructor(ee, Pe, Ne, Me) {
        this.name = ee, this.worldAxisForNormal = Pe, this.worldAxisForFileX = Ne, this.worldAxisForFileY = Me
      }
    }
    class se {
      static _NearestPow2Floor(ee) {
        return ee <= 1 ? 1 : 1 << Math.floor(Math.log2(ee))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ee) {
        if (!ee.isCube) return null;
        ee.W4()?.IH().flushFramebuffer();
        const Pe = ee.getSize().width,
          Ne = ee._sphericalPolynomialTargetSize,
          Me = Ne > 0 ? this._NearestPow2Floor(Ne) : 0,
          qe = !ee.noMipmap && !0 === ee._texture?.generateMipMaps,
          ye = Me > 0 && Me < Pe && qe,
          Ye = ye ? Math.max(0, Math.round(Math.log2(Pe / Me))) : 0,
          te = ye ? Math.max(1, Math.floor(Pe / Math.pow(2, Ye))) : Pe,
          le = ee.readPixels(0, Ye, void 0, !1),
          se = ee.readPixels(1, Ye, void 0, !1);
        let Qe, xe;
        ee.isRenderTarget ? (Qe = ee.readPixels(3, Ye, void 0, !1), xe = ee.readPixels(2, Ye, void 0, !1)) : (Qe = ee.readPixels(2, Ye, void 0, !1), xe = ee.readPixels(3, Ye, void 0, !1));
        const Re = ee.readPixels(4, Ye, void 0, !1),
          Le = ee.readPixels(5, Ye, void 0, !1),
          me = ee.gammaSpace,
          he = Me > 0 && Me < Pe && !ye;
        return new Promise((ee => {
          Promise.all([se, le, Qe, xe, Re, Le]).then((Ne => {
            let [qe, ye, Ye, le, se, Qe] = Ne, xe = te;
            if (he) {
              const ee = 4;
              qe = this._DownsampleFace(qe, Pe, Me, ee), ye = this._DownsampleFace(ye, Pe, Me, ee), Ye = this._DownsampleFace(Ye, Pe, Me, ee), le = this._DownsampleFace(le, Pe, Me, ee), se = this._DownsampleFace(se, Pe, Me, ee), Qe = this._DownsampleFace(Qe, Pe, Me, ee), xe = Me
            }
            const Re = {
              size: xe,
              right: ye,
              left: qe,
              up: Ye,
              down: le,
              front: se,
              back: Qe,
              format: 5,
              type: qe instanceof Float32Array ? 1 : 0,
              gammaSpace: me
            };
            ee(this.ConvertCubeMapToSphericalPolynomial(Re))
          }))
        }))
      }
      static _AreaElement(ee, Pe) {
        return Math.atan2(ee * Pe, Math.sqrt(ee * ee + Pe * Pe + 1))
      }
      static _DownsampleFace(ee, Pe, Ne, Me) {
        const qe = ee instanceof Float32Array ? ee : Float32Array.from(ee),
          ye = Ne * Ne * Me,
          Ye = new Float32Array(ye),
          te = Pe / Ne,
          le = 1 / (te * te);
        for (let Qe = 0; Qe < Ne; Qe++) {
          const ee = Math.floor(Qe * te),
            ye = Math.floor((Qe + 1) * te);
          for (let se = 0; se < Ne; se++) {
            const xe = Math.floor(se * te),
              Re = Math.floor((se + 1) * te),
              Le = (Qe * Ne + se) * Me;
            for (let Ne = 0; Ne < Me; Ne++) {
              let te = 0;
              for (let Ye = ee; Ye < ye; Ye++)
                for (let ee = xe; ee < Re; ee++) te += qe[(Ye * Pe + ee) * Me + Ne];
              Ye[Le + Ne] = te * le
            }
          }
        }
        if (ee instanceof Float32Array) return Ye;
        const se = new(0, ee.constructor)(ye);
        for (let Qe = 0; Qe < ye; Qe++) se[Qe] = Ye[Qe] + .5 | 0;
        return se
      }
      static ConvertCubeMapToSphericalPolynomial(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ne = Pe > 0 ? this._NearestPow2Floor(Pe) : 0;
        if (Ne > 0 && ee.size > Ne) {
          const Pe = 5 === ee.format ? 4 : 3,
            Me = ["right", "left", "up", "down", "front", "back"],
            qe = {};
          for (const ye of Me) qe[ye] = this._DownsampleFace(ee[ye], ee.size, Ne, Pe);
          ee = {
            ...ee,
            ...qe,
            size: Ne
          }
        }
        const Me = new ye.c;
        let le = 0;
        const se = 2 / ee.size,
          Qe = se,
          xe = .5 * se,
          Re = xe - 1;
        for (let ye = 0; ye < 6; ye++) {
          const Pe = this._FileFaces[ye],
            Ne = ee[Pe.name];
          let Le = Re;
          const me = 5 === ee.format ? 4 : 3;
          for (let ye = 0; ye < ee.size; ye++) {
            let he = Re;
            for (let Qe = 0; Qe < ee.size; Qe++) {
              const Re = Pe.worldAxisForFileX.scale(he).add(Pe.worldAxisForFileY.scale(Le)).add(Pe.worldAxisForNormal);
              Re.normalize();
              const ue = this._AreaElement(he - xe, Le - xe) - this._AreaElement(he - xe, Le + xe) - this._AreaElement(he + xe, Le - xe) + this._AreaElement(he + xe, Le + xe);
              let He = Ne[ye * ee.size * me + Qe * me + 0],
                Xe = Ne[ye * ee.size * me + Qe * me + 1],
                de = Ne[ye * ee.size * me + Qe * me + 2];
              isNaN(He) && (He = 0), isNaN(Xe) && (Xe = 0), isNaN(de) && (de = 0), 0 === ee.type && (He /= 255, Xe /= 255, de /= 255), ee.gammaSpace && (He = Math.pow((0, qe.d)(He), Ye.i), Xe = Math.pow((0, qe.d)(Xe), Ye.i), de = Math.pow((0, qe.d)(de), Ye.i));
              const Ve = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ee = Math.max(He, Xe, de);
                if (ee > Ve) {
                  const Pe = Ve / ee;
                  He *= Pe, Xe *= Pe, de *= Pe
                }
              } else He = (0, qe.d)(He, 0, Ve), Xe = (0, qe.d)(Xe, 0, Ve), de = (0, qe.d)(de, 0, Ve);
              const Fe = new te.d(He, Xe, de);
              Me.addLight(Re, Fe, ue), le += ue, he += se
            }
            Le += Qe
          }
        }
        const Le = 6 * (4 * Math.PI) / 6 / le;
        return Me.scaleInPlace(Le), Me.convertIncidentRadianceToIrradiance(), Me.convertIrradianceToLambertianRadiance(), ye.e.FromHarmonics(Me)
      }
    }
    se._FileFaces = [new le("right", new Me.q(1, 0, 0), new Me.q(0, 0, -1), new Me.q(0, -1, 0)), new le("left", new Me.q(-1, 0, 0), new Me.q(0, 0, 1), new Me.q(0, -1, 0)), new le("up", new Me.q(0, 1, 0), new Me.q(1, 0, 0), new Me.q(0, 0, 1)), new le("down", new Me.q(0, -1, 0), new Me.q(1, 0, 0), new Me.q(0, 0, -1)), new le("front", new Me.q(0, 0, 1), new Me.q(1, 0, 0), new Me.q(0, -1, 0)), new le("back", new Me.q(0, 0, -1), new Me.q(-1, 0, 0), new Me.q(0, -1, 0))], se.MAX_HDRI_VALUE = 4096, se.PRESERVE_CLAMPED_COLORS = !1
  },
  55632: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      Dispose: () => Xe,
      DumpData: () => He,
      DumpDataAsync: () => ue,
      DumpFramebuffer: () => he,
      DumpTools: () => de,
      EncodeImageAsync: () => me,
      RegisterDumpTools: () => Fe
    });
    var Me = Ne(43148),
      qe = Ne(55630),
      ye = Ne(43243),
      Ye = Ne(43127),
      te = Ne(42943),
      le = Ne(42956),
      se = Ne(43214),
      Qe = Ne(43155);
    let xe = null;
    async function Re() {
      return xe || (xe = async function() {
        const ee = te.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ee instanceof OffscreenCanvas && le.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Pe
        } = await Promise.resolve().then((() => Ne(42946)));
        if (!Pe.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const Me = new Pe(ee, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        te.d.Instances.pop(), te.d.OnEnginesDisposedObservable.add((ee => {
          Me && ee !== Me && !Me.zC && 0 === te.d.Instances.length && Xe()
        })), Me.getCaps().parallelShaderCompile = void 0;
        const ye = new qe.c(Me),
          {
            passPixelShader: Ye
          } = await Ne.e(422).then((() => Ne(66714))),
          se = new qe.d({
            engine: Me,
            name: Ye.name,
            fragmentShader: Ye.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ee,
          dumpEngine: {
            engine: Me,
            renderer: ye,
            wrapper: se
          }
        }
      }()), await xe
    }
    let Le = (() => {
      var ee;
      let Pe, Ne = [];
      return ee = class {
        static async EncodeImageAsync(ee, Pe, Ne, Me, qe, Ye) {
          const te = await Re(),
            le = te.dumpEngine;
          le.engine.setSize(Pe, Ne, !0);
          const se = le.engine.createRawTexture(ee, Pe, Ne, 5, !1, !qe, 1);
          return le.renderer.setViewport(), le.renderer.applyEffectWrapper(le.wrapper), le.wrapper.effect._bindTexture("textureSampler", se), le.renderer.draw(), se.dispose(), await new Promise(((ee, Pe) => {
            ye.f.ToBlob(te.canvas, (Ne => {
              Ne ? ee(Ne) : Pe(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), Me, Ye)
          }))
        }
      }, (() => {
        const qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pe = [Qe.d], (0, Me.j)(ee, null, Pe, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ee => "EncodeImageAsync" in ee,
            get: ee => ee.EncodeImageAsync
          },
          metadata: qe
        }, null, Ne), qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: qe
        }), (0, Me.l)(ee, Ne)
      })(), ee
    })();
    const me = Le.EncodeImageAsync;
    async function he(ee, Pe, Ne, Me) {
      let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        ye = arguments.length > 5 ? arguments[5] : void 0,
        Ye = arguments.length > 6 ? arguments[6] : void 0;
      const te = await Ne.readPixels(0, 0, ee, Pe);
      He(ee, Pe, new Uint8Array(te.buffer), Me, qe, ye, !0, void 0, Ye)
    }
    async function ue(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        qe = arguments.length > 4 ? arguments[4] : void 0,
        te = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        xe = arguments.length > 7 ? arguments[7] : void 0;
      if (Ne instanceof Float32Array) {
        const ee = new Uint8Array(Ne.length);
        let Pe = Ne.length;
        for (; Pe--;) {
          const Me = Ne[Pe];
          ee[Pe] = Math.round(255 * (0, Ye.d)(Me))
        }
        Ne = ee
      }
      const Re = await Le.EncodeImageAsync(Ne, ee, Pe, Me, te, xe);
      void 0 !== qe && ye.f.DownloadBlob(Re, qe), Re.type !== Me && le.c.Warn(`DumpData: The requested mimeType '${Me}' is not supported. The result has mimeType '${Re.type}' instead.`);
      const me = await Re.arrayBuffer();
      return Qe ? me : `data:${Me};base64,${(0,se.g)(me)}`
    }

    function He(ee, Pe, Ne, Me) {
      let qe = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== qe || Me || (qe = ""), ue(ee, Pe, Ne, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", qe, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ee => {
        Me && Me(ee)
      }))
    }

    function Xe() {
      xe && (xe?.then((ee => {
        ee.canvas instanceof HTMLCanvasElement && ee.canvas.remove(), ee.dumpEngine && (ee.dumpEngine.engine.dispose(), ee.dumpEngine.renderer.dispose(), ee.dumpEngine.wrapper.dispose())
      })), xe = null)
    }
    const de = {
      DumpData: He,
      DumpDataAsync: ue,
      DumpFramebuffer: he,
      Dispose: Xe
    };
    let Ve = !1;

    function Fe() {
      if (Ve) return;
      Ve = !0;
      ye.f.DumpData = He, ye.f.DumpDataAsync = ue, ye.f.DumpFramebuffer = he
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);