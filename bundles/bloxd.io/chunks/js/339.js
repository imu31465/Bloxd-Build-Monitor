export const id = 339;
export const ids = [339];
export const modules = {
  53984: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      _ENVTextureLoader: () => sx
    });
    var Kx = Hx(41470),
      rx = Hx(41527),
      vx = Hx(41544),
      Bx = Hx(41522),
      ox = Hx(41354),
      fx = Hx(41554),
      cx = (Hx(41630), Hx(41556)),
      Tx = Hx(41657),
      px = Hx(41363),
      hx = Hx(41384),
      Px = Hx(41563),
      Zx = Hx(41586),
      jx = Hx(41552),
      Yx = Hx(41448),
      Sx = Hx(53989);
    let dx = (() => {
        var xx;
        let Ex, vx, Bx, ox, fx, hx, Yx, dx, Gx, ax, Rx, tx, Ax, bx, Qx, nx, wx = [],
          Dx = [],
          Fx = [],
          Xx = [],
          qx = [],
          gx = [],
          Vx = [],
          Ix = [],
          lx = [],
          yx = [],
          Ux = [],
          kx = [],
          Mx = [],
          Jx = [],
          ex = [],
          mx = [],
          Lx = [],
          Ox = [],
          Wx = [],
          ix = [],
          zx = [],
          Nx = [],
          Cx = [],
          sx = [],
          xE = [],
          EE = [],
          HE = [],
          KE = [],
          rE = [];
        return xx = class {
          static get ForceGLSL() {
            return Sx.f.ForceGLSL
          }
          static set ForceGLSL(xx) {
            Sx.f.ForceGLSL = xx
          }
          static RegisterShaderCodeProcessing(xx, Ex) {
            Sx.f.RegisterShaderCodeProcessing(xx, Ex)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(xx) {
            this._effectWrapper.name = xx
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(xx) {
            this._effectWrapper.alphaMode = xx
          }
          get samples() {
            return this._samples
          }
          set samples(xx) {
            this._samples = Math.min(xx, this._engine.getCaps().maxMSAASamples), this._textures.forEach((xx => {
              xx.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(xx) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), xx && (this._onActivateObserver = this.onActivateObservable.add(xx))
          }
          set onSizeChanged(xx) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(xx)
          }
          set onApply(xx) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(xx)
          }
          set onBeforeRender(xx) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(xx)
          }
          set onAfterRender(xx) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(xx)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(xx) {
            this._forcedOutputTexture = xx
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.ZHx
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.jHx(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Ex, Hx, Kx, vx, Bx, ox) {
            let fx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              hx = arguments.length > 7 ? arguments[7] : void 0,
              Px = arguments.length > 8 ? arguments[8] : void 0,
              Zx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              jx = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              Yx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              dx = arguments.length > 12 ? arguments[12] : void 0,
              Gx = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              ax = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Rx = arguments.length > 15 ? arguments[15] : void 0,
              tx = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, cx.j)(this, wx), null), this.uniqueId = (0, cx.j)(this, Dx, void 0), this.width = ((0, cx.j)(this, Fx), (0, cx.j)(this, Xx, -1)), this.height = ((0, cx.j)(this, qx), (0, cx.j)(this, gx, -1)), this.nodeMaterialSource = ((0, cx.j)(this, Vx), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, cx.j)(this, Ix, void 0), this.clearColor = ((0, cx.j)(this, lx), (0, cx.j)(this, yx, void 0)), this.autoClear = ((0, cx.j)(this, Ux), (0, cx.j)(this, kx, !0)), this.forceAutoClearInAlphaMode = ((0, cx.j)(this, Mx), (0, cx.j)(this, Jx, !1)), this.alphaConstants = ((0, cx.j)(this, ex), (0, cx.j)(this, mx, void 0)), this.animations = ((0, cx.j)(this, Lx), []), this.enablePixelPerfectMode = (0, cx.j)(this, Ox, !1), this.forceFullscreenViewport = ((0, cx.j)(this, Wx), (0, cx.j)(this, ix, !0)), this.inspectableCustomProperties = (0, cx.j)(this, zx), this.scaleMode = (0, cx.j)(this, Nx, 1), this.alwaysForcePOT = ((0, cx.j)(this, Cx), (0, cx.j)(this, sx, !1)), this._samples = ((0, cx.j)(this, xE), (0, cx.j)(this, EE, 1)), this.adaptScaleToCurrentViewport = ((0, cx.j)(this, HE), (0, cx.j)(this, KE, !1)), this.doNotSerialize = ((0, cx.j)(this, rE), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Tx.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new rx.j(1, 1), this._texelSize = rx.j.Zero(), this.onActivateObservable = new px.b, this.onSizeChangedObservable = new px.b, this.onApplyObservable = new px.b, this.onBeforeRenderObservable = new px.b, this.onAfterRenderObservable = new px.b, this.h_ = new px.b, ux();
            let Ax, bx = 1,
              Qx = null;
            if (Kx && !Array.isArray(Kx)) {
              const xx = Kx;
              Kx = xx.uniforms ?? null, vx = xx.samplers ?? null, bx = xx.size ?? 1, ox = xx.camera ?? null, fx = xx.samplingMode ?? 1, hx = xx.engine, Px = xx.reusable, Zx = Array.isArray(xx.defines) ? xx.defines.join("\n") : xx.defines ?? null, jx = xx.textureType ?? 0, Yx = xx.vertexUrl ?? "postprocess", dx = xx.indexParameters, Gx = xx.blockCompilation ?? !1, ax = xx.textureFormat ?? 5, Rx = xx.shaderLanguage ?? 0, Qx = xx.uniformBuffers ?? null, tx = xx.extraInitializations, Ax = xx.effectWrapper
            } else Bx && (bx = "number" === typeof Bx ? Bx : {
              width: Bx.width,
              height: Bx.height
            });
            if (this._useExistingThinPostProcess = !!Ax, this._effectWrapper = Ax ?? new Sx.f({
                name: Ex,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Hx,
                engine: hx || ox?.r_().bS(),
                uniforms: Kx,
                samplers: vx,
                uniformBuffers: Qx,
                defines: Zx,
                vertexUrl: Yx,
                indexParameters: dx,
                blockCompilation: !0,
                shaderLanguage: Rx,
                extraInitializations: void 0
              }), this.name = Ex, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != ox ? (this.ZHx = ox, this._scene = ox.r_(), ox.attachPostProcess(this), this._engine = this._scene.bS(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : hx && (this._engine = hx, this._engine.postProcesses.push(this)), this._options = bx, this.renderTargetSamplingMode = fx || 1, this._reusable = Px || !1, this._textureType = jx, this._textureFormat = ax, this._shaderLanguage = Rx || 0, this._samplers = vx || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Hx, this._vertexUrl = Yx, this._parameters = Kx || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Qx || [], this._indexParameters = dx, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Ex = [];
              this._gatherImports(this._engine.isWebGPU && !xx.ForceGLSL, Ex), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(Gx, Zx, tx, Ex)
            }
          }
          _gatherImports() {
            let xx = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? xx.push(Promise.all([Hx.e(371).then((() => Hx(64888)))])) : xx.push(Promise.all([Hx.e(372).then((() => Hx(64897)))]))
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
          shareOutputWith(xx) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = xx, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Tx.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Kx = arguments.length > 3 ? arguments[3] : void 0,
              rx = arguments.length > 4 ? arguments[4] : void 0,
              vx = arguments.length > 5 ? arguments[5] : void 0,
              Bx = arguments.length > 6 ? arguments[6] : void 0,
              ox = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(xx, Ex, Hx, Kx, rx, vx, Bx, ox), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(xx, Ex) {
            let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let rx = 0; rx < this._textureCache.length; rx++)
              if (this._textureCache[rx].texture.width === xx.width && this._textureCache[rx].texture.height === xx.height && this._textureCache[rx].postProcessChannel === Hx && this._textureCache[rx].texture._generateDepthBuffer === Ex.generateDepthBuffer && this._textureCache[rx].texture.samples === Ex.samples) return this._textureCache[rx].texture;
            const Kx = this._engine.createRenderTargetTexture(xx, Ex);
            return this._textureCache.push({
              texture: Kx,
              postProcessChannel: Hx,
              lastUsedRenderId: -1
            }), Kx
          }
          _flushTextureCache() {
            const xx = this._renderId;
            for (let Ex = this._textureCache.length - 1; Ex >= 0; Ex--)
              if (xx - this._textureCache[Ex].lastUsedRenderId > 100) {
                let xx = !1;
                for (let Hx = 0; Hx < this._textures.length; Hx++)
                  if (this._textures.data[Hx] === this._textureCache[Ex].texture) {
                    xx = !0;
                    break
                  } xx || (this._textureCache[Ex].texture.dispose(), this._textureCache.splice(Ex, 1))
              }
          }
          resize(xx, Ex) {
            let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = xx, this.height = Ex;
            let vx = null;
            if (Hx)
              for (let fx = 0; fx < Hx._postProcesses.length; fx++)
                if (null !== Hx._postProcesses[fx]) {
                  vx = Hx._postProcesses[fx];
                  break
                } const Bx = {
                width: this.width,
                height: this.height
              },
              ox = {
                generateMipMaps: Kx,
                generateDepthBuffer: rx || vx === this,
                generateStencilBuffer: (rx || vx === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Bx, ox, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Bx, ox, 1)), this._texelSize.jHx(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let xx;
            if (this._shareOutputWithPostProcess) xx = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) xx = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Ex;
              xx = this.inputTexture;
              for (let Hx = 0; Hx < this._textureCache.length; Hx++)
                if (this._textureCache[Hx].texture === xx) {
                  Ex = this._textureCache[Hx];
                  break
                } Ex && (Ex.lastUsedRenderId = this._renderId)
            }
            return xx
          }
          activate(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Hx = arguments.length > 2 ? arguments[2] : void 0;
            const rx = null === xx || void 0 !== xx.cameraRigMode ? xx || this.ZHx : null,
              vx = rx?.r_() ?? xx,
              Bx = vx.bS(),
              ox = Bx.getCaps().maxTextureSize,
              fx = (Ex ? Ex.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              cx = (Ex ? Ex.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Tx = this._options.width || fx,
              px = this._options.height || cx;
            const hx = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Px = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const xx = Bx.currentViewport;
                xx && (Tx *= xx.width, px *= xx.height)
              }(hx || this.alwaysForcePOT) && (this._options.width || (Tx = Bx.needPOTTextures ? (0, Kx.f)(Tx, ox, this.scaleMode) : Tx), this._options.height || (px = Bx.needPOTTextures ? (0, Kx.f)(px, ox, this.scaleMode) : px)), this.width === Tx && this.height === px && (Px = this._getTarget()) || this.resize(Tx, px, rx, hx, Hx), this._textures.forEach((xx => {
                xx.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(xx, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Px || (Px = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.jHx(fx / Tx, cx / px), this._engine.bindFramebuffer(Px, 0, fx, cx, this.forceFullscreenViewport)) : (this._scaleRatio.jHx(1, 1), this._engine.bindFramebuffer(Px, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(rx), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : vx.clearColor, vx._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Px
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
            let xx;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.bS().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), xx = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", xx?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let xx = this._textureCache.length - 1; xx >= 0; xx--) this._textureCache[xx].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(xx) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = xx.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(xx) {
            let Ex;
            if (xx = xx || this.ZHx, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Ex = this._parentContainer.postProcesses.indexOf(this), Ex > -1 && this._parentContainer.postProcesses.splice(Ex, 1), this._parentContainer = null), Ex = this._engine.postProcesses.indexOf(this), -1 !== Ex && this._engine.postProcesses.splice(Ex, 1), this.h_.notifyObservers(), xx) {
              if (xx.detachPostProcess(this), Ex = xx._postProcesses.indexOf(this), 0 === Ex && xx._postProcesses.length > 0) {
                const xx = this.ZHx._getFirstPostProcess();
                xx && xx.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const xx = Zx.b.Serialize(this),
              Ex = this.getCamera() || this._scene && this._scene.activeCamera;
            return xx.customType = "BABYLON." + this.getClassName(), xx.cameraId = Ex ? Ex.id : null, xx.reusable = this._reusable, xx.textureType = this._textureType, xx.fragmentUrl = this._fragmentUrl, xx.parameters = this._parameters, xx.samplers = this._samplers, xx.uniformBuffers = this._uniformBuffers, xx.options = this._options, xx.defines = this._postProcessDefines, xx.textureFormat = this._textureFormat, xx.vertexUrl = this._vertexUrl, xx.indexParameters = this._indexParameters, xx
          }
          clone() {
            const Ex = this.serialize();
            Ex._engine = this._engine, Ex.cameraId = null;
            const Hx = xx.Parse(Ex, this._scene, "");
            return Hx ? (Hx.onActivateObservable = this.onActivateObservable.clone(), Hx.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Hx.onApplyObservable = this.onApplyObservable.clone(), Hx.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Hx.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Hx._prePassEffectConfiguration = this._prePassEffectConfiguration, Hx) : null
          }
          static Parse(xx, Ex, Hx) {
            const Kx = (0, jx.d)(xx.customType);
            if (!Kx || !Kx._Parse) return null;
            const rx = Ex ? Ex.getCameraById(xx.cameraId) : null;
            return Kx._Parse(xx, rx, Ex, Hx)
          }
          static _Parse(Ex, Hx, Kx, rx) {
            return Zx.b.Parse((() => new xx(Ex.name, Ex.fragmentUrl, Ex.parameters, Ex.samplers, Ex.options, Hx, Ex.renderTargetSamplingMode, Ex._engine, Ex.reusable, Ex.defines, Ex.textureType, Ex.vertexUrl, Ex.indexParameters, !1, Ex.textureFormat)), Ex, Kx, rx)
          }
        }, (() => {
          const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ex = [(0, Px.H)()], vx = [(0, Px.H)()], Bx = [(0, Px.H)()], ox = [(0, Px.H)()], fx = [(0, Px.H)()], hx = [(0, Px.j)()], Yx = [(0, Px.H)()], dx = [(0, Px.H)()], Gx = [(0, Px.H)()], ax = [(0, Px.H)()], Rx = [(0, Px.H)()], tx = [(0, Px.H)()], Ax = [(0, Px.H)()], bx = [(0, Px.H)()], Qx = [(0, Px.H)("samples")], nx = [(0, Px.H)()], (0, cx.g)(xx, null, vx, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: xx => "name" in xx,
              get: xx => xx.name
            },
            metadata: Hx
          }, null, wx), (0, cx.g)(xx, null, Gx, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "alphaMode" in xx,
              get: xx => xx.alphaMode
            },
            metadata: Hx
          }, null, wx), (0, cx.g)(null, null, Ex, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: xx => "uniqueId" in xx,
              get: xx => xx.uniqueId,
              set: (xx, Ex) => {
                xx.uniqueId = Ex
              }
            },
            metadata: Hx
          }, Dx, Fx), (0, cx.g)(null, null, Bx, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: xx => "width" in xx,
              get: xx => xx.width,
              set: (xx, Ex) => {
                xx.width = Ex
              }
            },
            metadata: Hx
          }, Xx, qx), (0, cx.g)(null, null, ox, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: xx => "height" in xx,
              get: xx => xx.height,
              set: (xx, Ex) => {
                xx.height = Ex
              }
            },
            metadata: Hx
          }, gx, Vx), (0, cx.g)(null, null, fx, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "renderTargetSamplingMode" in xx,
              get: xx => xx.renderTargetSamplingMode,
              set: (xx, Ex) => {
                xx.renderTargetSamplingMode = Ex
              }
            },
            metadata: Hx
          }, Ix, lx), (0, cx.g)(null, null, hx, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "clearColor" in xx,
              get: xx => xx.clearColor,
              set: (xx, Ex) => {
                xx.clearColor = Ex
              }
            },
            metadata: Hx
          }, yx, Ux), (0, cx.g)(null, null, Yx, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: xx => "autoClear" in xx,
              get: xx => xx.autoClear,
              set: (xx, Ex) => {
                xx.autoClear = Ex
              }
            },
            metadata: Hx
          }, kx, Mx), (0, cx.g)(null, null, dx, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "forceAutoClearInAlphaMode" in xx,
              get: xx => xx.forceAutoClearInAlphaMode,
              set: (xx, Ex) => {
                xx.forceAutoClearInAlphaMode = Ex
              }
            },
            metadata: Hx
          }, Jx, ex), (0, cx.g)(null, null, ax, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: xx => "alphaConstants" in xx,
              get: xx => xx.alphaConstants,
              set: (xx, Ex) => {
                xx.alphaConstants = Ex
              }
            },
            metadata: Hx
          }, mx, Lx), (0, cx.g)(null, null, Rx, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "enablePixelPerfectMode" in xx,
              get: xx => xx.enablePixelPerfectMode,
              set: (xx, Ex) => {
                xx.enablePixelPerfectMode = Ex
              }
            },
            metadata: Hx
          }, Ox, Wx), (0, cx.g)(null, null, tx, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: xx => "forceFullscreenViewport" in xx,
              get: xx => xx.forceFullscreenViewport,
              set: (xx, Ex) => {
                xx.forceFullscreenViewport = Ex
              }
            },
            metadata: Hx
          }, ix, zx), (0, cx.g)(null, null, Ax, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "scaleMode" in xx,
              get: xx => xx.scaleMode,
              set: (xx, Ex) => {
                xx.scaleMode = Ex
              }
            },
            metadata: Hx
          }, Nx, Cx), (0, cx.g)(null, null, bx, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: xx => "alwaysForcePOT" in xx,
              get: xx => xx.alwaysForcePOT,
              set: (xx, Ex) => {
                xx.alwaysForcePOT = Ex
              }
            },
            metadata: Hx
          }, sx, xE), (0, cx.g)(null, null, Qx, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: xx => "_samples" in xx,
              get: xx => xx._samples,
              set: (xx, Ex) => {
                xx._samples = Ex
              }
            },
            metadata: Hx
          }, EE, HE), (0, cx.g)(null, null, nx, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: xx => "adaptScaleToCurrentViewport" in xx,
              get: xx => xx.adaptScaleToCurrentViewport,
              set: (xx, Ex) => {
                xx.adaptScaleToCurrentViewport = Ex
              }
            },
            metadata: Hx
          }, KE, rE), Hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hx
          })
        })(), xx
      })(),
      Gx = !1;

    function ux() {
      Gx || (Gx = !0, Yx.d.prototype.setTextureFromPostProcess = function(xx, Ex, Hx) {
        let Kx = null;
        Ex && (Ex._forcedOutputTexture ? Kx = Ex._forcedOutputTexture : Ex._textures.data[Ex._currentRenderTextureInd] && (Kx = Ex._textures.data[Ex._currentRenderTextureInd])), this._bindTexture(xx, Kx?.texture ?? null, Hx)
      }, Yx.d.prototype.setTextureFromPostProcessOutput = function(xx, Ex, Hx) {
        this._bindTexture(xx, Ex?._outputTexture?.texture ?? null, Hx)
      }, hx.b.prototype.setTextureFromPostProcess = function(xx, Ex) {
        this._engine.setTextureFromPostProcess(this._samplers[xx], Ex, xx)
      }, hx.b.prototype.setTextureFromPostProcessOutput = function(xx, Ex) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[xx], Ex, xx)
      }, (0, jx.f)("BABYLON.PostProcess", dx))
    }
    var ax = Hx(41392),
      Rx = Hx(43572),
      tx = Hx(41698),
      Ax = Hx(41679),
      bx = Hx(41708),
      Qx = Hx(41536),
      nx = Hx(41442),
      wx = Hx(41763);
    class Dx {
      get renderList() {
        return this._renderList
      }
      set renderList(xx) {
        this._renderList !== xx && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), xx && (this._unObserveRenderList = (0, Qx.j)(xx, this._renderListHasChanged)), this._renderList = xx)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(xx) {
        xx !== this._disableImageProcessing && (this._disableImageProcessing = xx, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(xx) {
        this._disableDepthPrePass = xx, this._renderingManager.disableDepthPrePass = xx
      }
      get name() {
        return this._name
      }
      set name(xx) {
        if (this._name !== xx) {
          if (this._name = xx, this._sceneUBOs)
            for (let xx = 0; xx < this._sceneUBOs.length; ++xx) this._sceneUBOs[xx].name = `Scene ubo #${xx} for ${this.name}`;
          if (this._scene)
            for (let xx = 0; xx < this._renderPassIds.length; ++xx) {
              const Ex = this._renderPassIds[xx];
              this._engine._renderPassNames[Ex] = `${this._name}#${xx}`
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
      setMaterialForRendering(xx, Ex) {
        let Hx;
        Hx = Array.isArray(xx) ? xx : [xx];
        for (let Kx = 0; Kx < Hx.length; ++Kx)
          for (let xx = 0; xx < this.options.numPasses; ++xx) {
            let rx = Hx[Kx];
            Hx[Kx].SHx && (rx = Hx[Kx].dHx), rx.setMaterialForRenderPass(this._renderPassIds[xx], void 0 !== Ex ? Array.isArray(Ex) ? Ex[xx] : Ex : void 0)
          }
      }
      _freezeActiveMeshes(xx) {
        this._freezeActiveMeshesCancel = (0, nx.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, xx)
            for (let xx = 0; xx < this._activeMeshes.length; xx++) this._activeMeshes.data[xx]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((xx, Ex) => {
          this._freezeActiveMeshesCancel = null, Ex ? (ax.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), xx && ax.d.Error(xx)) : (ax.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), xx && (ax.d.Error(xx), xx.stack && ax.d.Error(xx.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let xx = 0; xx < this._activeMeshes.length; xx++) this._activeMeshes.data[xx]._unFreeze();
        this._isFrozen = !1
      }
      constructor(xx, Ex, Hx) {
        this._unObserveRenderList = null, this._renderListHasChanged = (xx, Ex) => {
          const Hx = this._renderList ? this._renderList.length : 0;
          if (0 === Ex && Hx > 0 || 0 === Hx)
            for (const Kx of this._scene.meshes) Kx._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new px.b, this.onAfterRenderObservable = new px.b, this.onBeforeRenderingManagerRenderObservable = new px.b, this.onAfterRenderingManagerRenderObservable = new px.b, this.onInitRenderingObservable = new px.b, this.onFinishRenderingObservable = new px.b, this.onFastPathRenderObservable = new px.b, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Tx.e(256), this._activeBoundingBoxes = new Tx.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = xx, this._scene = Ex, this._engine = this._scene.bS(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Hx
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new bx.b(Ex), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const xx of this._scene.lights) xx.getTypeID() === wx.c.LIGHTTYPEID_CLUSTERED_CONTAINER && xx.isSupported && xx._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let xx = 0; xx < this.options.numPasses; ++xx) this._engine.releaseRenderPassId(this._renderPassIds[xx]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let xx = 0; xx < this.options.numPasses; ++xx) this._renderPassIds[xx] = this._engine.createRenderPassId(`${this.name}#${xx}`)
      }
      _createSceneUBO(xx, Ex) {
        const Hx = this._scene.bS(),
          Kx = new Ax.b(Hx, void 0, Ex, xx, void 0, !1);
        return Kx.addUniform("viewProjection", 16), Ex && Kx.addUniform("viewProjectionR", 16), Kx.addUniform("view", 16), Kx.addUniform("projection", 16), Kx.addUniform("vEyePosition", 4), Kx.addUniform("inverseProjection", 16), Kx
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const xx = this._engine._currentRenderTarget,
          Ex = !(!xx || !xx.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const xx = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${xx} for ${this.name}`, Ex)), this._sceneUBOIsMultiview.push(Ex)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Ex && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Ex), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Ex);
        const Hx = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Hx.unbindEffect(), Hx
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(xx) {
        this._refreshRate = xx, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(xx, Ex) {
        this.prepareRenderList(), this.initRender(xx, Ex);
        const Hx = this._checkReadiness();
        return this.finishRender(), Hx
      }
      prepareRenderList() {
        const xx = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Ex = 0; Ex < this._waitingRenderList.length; Ex++) {
              const Hx = this._waitingRenderList[Ex],
                Kx = xx.getMeshById(Hx);
              Kx && this.renderList.push(Kx)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const xx = this._scene.meshes;
          for (let Ex = 0; Ex < xx.length; Ex++) {
            const Hx = xx[Ex];
            this.renderListPredicate(Hx) && this.renderList.push(Hx)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(xx, Ex) {
        const Hx = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Hx && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Hx.getViewMatrix(), Hx.getProjectionMatrix(!0)), this._scene._activeCamera = Hx, this._engine.setViewport(Hx.rigParent ? Hx.rigParent.viewport : Hx.viewport, xx, Ex)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const xx = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (xx.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), xx._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== xx.activeCamera && xx.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), xx.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Hx = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[xx], this.onBeforeRenderObservable.notifyObservers(xx);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(xx);
        else {
          const Ex = this._prepareRenderingManager(xx),
            Hx = this._scene.getOutlineRenderer?.(),
            Kx = Hx?.enabled;
          Hx && (Hx.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(xx), this._renderingManager.render(this.customRenderFunction, Ex, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(xx), Hx && (Hx.enabled = Kx)
        }
        Ex || this.onAfterRenderObservable.notifyObservers(xx), this._engine.currentRenderPassId = Hx
      }
      _checkReadiness() {
        const xx = this._scene,
          Ex = this._engine.currentRenderPassId;
        let Hx = !0;
        xx.getViewMatrix() || xx.updateTransformMatrix();
        const Kx = this.options.numPasses;
        for (let rx = 0; rx < Kx && Hx; rx++) {
          const Ex = this.renderList ? this.renderList : xx.frameGraph ? xx.meshes : xx.getActiveMeshes().data,
            vx = this.renderList || xx.frameGraph ? Ex.length : xx.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[rx], this.onBeforeRenderObservable.notifyObservers(rx);
          let Bx = null,
            ox = vx;
          this.getCustomRenderList && (Bx = this.getCustomRenderList(rx, Ex, vx), Bx && (ox = Bx.length)), Bx || (Bx = Ex), this.options.doNotChangeAspectRatio || xx.updateTransformMatrix(!0);
          for (let xx = 0; xx < ox && Hx; ++xx) {
            const Ex = Bx[xx];
            if (!Ex.isEnabled() || Ex.isBlocked || !Ex.isVisible || !Ex.lD) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Ex, this.refreshRate, !0)) {
                Hx = !1;
                continue
              }
            } else if (!Ex.isReady(!0)) {
              Hx = !1;
              continue
            }
            let Kx = Ex._edgesRenderer,
              rx = Ex.hasThinInstances;
            if (Ex.SHx) {
              const xx = Ex.dHx;
              xx.edgesShareWithInstances && xx._edgesRenderer?.isEnabled && (Kx = xx._edgesRenderer, rx = !0)
            } else Ex.GHx && Ex.edgesShareWithInstances && (rx = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && Kx?.isEnabled && (Kx.isReady(rx) || (Hx = !1))
          }
          if (this.renderParticles && xx.particlesEnabled) {
            const Ex = this.particleSystemList || xx.mD;
            for (const xx of Ex) xx.isReady() || (Hx = !1)
          }
          if (this.renderSprites && xx.spritesEnabled) {
            const Ex = this.spriteManagerList || xx.spriteManagers;
            if (Ex)
              for (const Kx of Ex) xx.activeCamera && 0 === (Kx.layerMask & xx.activeCamera.layerMask) || Kx.isReady && !Kx.isReady() && (Hx = !1)
          }
          this.onAfterRenderObservable.notifyObservers(rx), Kx > 1 && (xx.incrementRenderId(), xx.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Ex, Hx
      }
      _prepareRenderingManager() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Hx = this._scene;
        let Kx, rx, vx = null;
        const Bx = this.renderList ? this.renderList : Hx.frameGraph ? Hx.meshes : Hx.getActiveMeshes().data,
          ox = this.renderList || Hx.frameGraph ? Bx.length : Hx.getActiveMeshes().length;
        if (this.getCustomRenderList && (vx = this.getCustomRenderList(xx, Bx, ox)), vx) Kx = vx.length, rx = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Ex && !this._engine.isWebGPU) return Bx;
          this._defaultRenderListPrepared = !0, vx = Bx, Kx = ox, rx = !this.renderList || this.forceLayerMaskCheck
        }
        const fx = Hx.activeCamera,
          cx = this.cameraForLOD ?? fx,
          Tx = Hx.getBoundingBoxRenderer?.();
        if (Hx._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Tx) {
            Tx.reset();
            for (let xx = 0; xx < this._activeBoundingBoxes.length; xx++) {
              const Ex = this._activeBoundingBoxes.data[xx];
              Tx.renderList.push(Ex)
            }
          }
          return vx
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Tx && Tx.reset(), this.renderMeshes) {
          const xx = Hx.getRenderId(),
            Ex = Hx.getFrameId();
          for (let Bx = 0; Bx < Kx; Bx++) {
            const Kx = vx[Bx];
            if (Kx && !Kx.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(Kx, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!Kx.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let vx, Bx;
              if (cx) {
                const xx = Kx._internalAbstractMeshDataInfo._currentLOD.get(cx);
                xx && xx[1] === Ex ? vx = xx[0] : (vx = Hx.customLODSelector ? Hx.customLODSelector(Kx, cx) : Kx.getLOD(cx), xx ? (xx[0] = vx, xx[1] = Ex) : Kx._internalAbstractMeshDataInfo._currentLOD.set(cx, [vx, Ex]))
              } else vx = Kx;
              if (!vx) continue;
              if (vx !== Kx && 0 !== vx.billboardMode && vx.computeWorldMatrix(), vx._preActivateForIntermediateRendering(xx), Bx = !(!rx || !fx) && 0 === (Kx.layerMask & fx.layerMask), Kx.isEnabled() && Kx.isVisible && Kx.lD && !Bx) {
                if (this._activeMeshes.push(Kx), vx._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, vx !== Kx && vx._activate(xx, !0), this.enableBoundingBoxRendering && Tx && Tx._preActiveMesh(Kx), Kx._activate(xx, !0) && Kx.lD.length) {
                  Kx.SHx ? Kx._internalAbstractMeshDataInfo._actAsRegularMesh && (vx = Kx) : vx._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, vx._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Hx._prepareSkeleton(vx);
                  for (let xx = 0; xx < vx.lD.length; xx++) {
                    const Ex = vx.lD[xx];
                    this.enableBoundingBoxRendering && Tx && Tx._evaluateSubMesh(Kx, Ex), this._renderingManager.dispatch(Ex, vx)
                  }
                }
                Kx._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Tx && Ex)
          for (let px = 0; px < Tx.renderList.length; px++) {
            const xx = Tx.renderList.data[px];
            this._activeBoundingBoxes.push(xx)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const xx = this.particleSystemList || Hx.mD;
          for (let Ex = 0; Ex < xx.length; Ex++) {
            const Hx = xx[Ex],
              Kx = Hx.emitter;
            Hx.isStarted() && Kx && (!Kx.position || Kx.isEnabled()) && this._renderingManager.dispatchParticles(Hx)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return vx
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(xx, Ex, Hx, Kx)
      }
      setRenderingAutoClearDepthStencil(xx, Ex) {
        let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Kx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(xx, Ex, Hx, Kx), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const xx = new Dx(this.name, this._scene, this.options);
        return this.renderList && (xx.renderList = this.renderList.slice(0)), xx
      }
      dispose() {
        const xx = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Ex = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Hx = 0; Hx < Ex; Hx++) {
          const Ex = xx[Hx];
          Ex && void 0 !== Ex.getMaterialForRenderPass(this.renderPassId) && Ex.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Hx of this._sceneUBOs) Hx.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === Dx.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Dx.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    Dx.REFRESHRATE_RENDER_ONCE = 0, Dx.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Dx.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Fx = Hx(41432);
    class Xx extends Rx.f {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(xx) {
        this._objectRenderer.renderListPredicate = xx
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(xx) {
        this._objectRenderer.renderList = xx
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(xx) {
        this._objectRenderer.particleSystemList = xx
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(xx) {
        this._objectRenderer.getCustomRenderList = xx
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(xx) {
        this._objectRenderer.renderParticles = xx
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(xx) {
        this._objectRenderer.renderSprites = xx
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(xx) {
        this._objectRenderer.enableBoundingBoxRendering = xx
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(xx) {
        this._objectRenderer.enableOutlineRendering = xx
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(xx) {
        this._objectRenderer.forceLayerMaskCheck = xx
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(xx) {
        this._objectRenderer.activeCamera = xx
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(xx) {
        this._objectRenderer.cameraForLOD = xx
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(xx) {
        this._objectRenderer.disableImageProcessing = xx
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(xx) {
        this._objectRenderer.customIsReadyFunction = xx
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(xx) {
        this._objectRenderer.customRenderFunction = xx
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(xx) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(xx)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(xx) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(xx)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(xx) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(xx)
      }
      set onClear(xx) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(xx)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(xx) {
        this._objectRenderer._waitingRenderList = xx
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
      setMaterialForRendering(xx, Ex) {
        this._objectRenderer.setMaterialForRendering(xx, Ex)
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
      set boundingBoxSize(xx) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(xx)) return;
        this._boundingBoxSize = xx;
        const Ex = this.r_();
        Ex && Ex.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(xx, Ex, Hx) {
        let Kx, vx, Bx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ox = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Tx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Rx.f.TRILINEAR_SAMPLINGMODE,
          hx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Px = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Zx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          jx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Yx = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          Sx = arguments.length > 13 ? arguments[13] : void 0,
          dx = arguments.length > 14 ? arguments[14] : void 0,
          Gx = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          ux = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          tx = !0,
          Ax = !1;
        if ("object" === typeof Bx) {
          const xx = Bx;
          Bx = !!xx.generateMipMaps, ox = xx.doNotChangeAspectRatio ?? !0, fx = xx.type ?? 0, cx = !!xx.isCube, Tx = xx.samplingMode ?? Rx.f.TRILINEAR_SAMPLINGMODE, hx = xx.generateDepthBuffer ?? !0, Px = !!xx.generateStencilBuffer, Zx = !!xx.isMulti, jx = xx.format ?? 5, Yx = !!xx.delayAllocation, Sx = xx.samples, dx = xx.creationFlags, Gx = !!xx.noColorAttachment, ux = !!xx.useSRGBBuffer, Kx = xx.colorAttachment, tx = xx.gammaSpace ?? tx, vx = xx.existingObjectRenderer, Ax = !!xx.enableClusteredLights
        }
        if (super(null, Hx, !Bx, void 0, Tx, void 0, void 0, void 0, void 0, jx), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new px.b, this.onAfterUnbindObservable = new px.b, this.onClearObservable = new px.b, this.onResizeObservable = new px.b, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = rx.m.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Hx = this.r_())) return;
        const bx = this.r_().bS();
        this._gammaSpace = tx, this._coordinatesMode = Rx.f.PROJECTION_MODE, this.name = xx, this.isRenderTarget = !0, this._initialSizeParameter = Ex, this._dontDisposeObjectRenderer = !!vx, this._processSizeParameter(Ex), this._objectRenderer = vx ?? new Dx(xx, Hx, {
          numPasses: cx ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: ox,
          enableClusteredLights: Ax
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const xx = this._scene;
          if (!this._disableEngineStages)
            for (const Ex of xx._beforeRenderTargetClearStage) Ex.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(bx) : this.skipInitialClear || bx.clear(this.clearColor ?? xx.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || xx.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Ex of xx._beforeRenderTargetDrawStage) Ex.action(this, this._currentFaceIndex, this._currentLayer);
          bx._debugPushGroup && bx._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (bx._debugPopGroup && bx._debugPopGroup(), !this._disableEngineStages)
            for (const Ex of this._scene._afterRenderTargetDrawStage) Ex.action(this, this._currentFaceIndex, this._currentLayer);
          const xx = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Ex of this._scene._afterRenderTargetPostProcessStage) Ex.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = xx), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), bx) : ax.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(bx) : this.skipInitialClear || bx.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = bx.onResizeObservable.add((() => {})), this._generateMipMaps = !!Bx, this._doNotChangeAspectRatio = ox, Zx || (this._renderTargetOptions = {
          generateMipMaps: Bx,
          type: fx,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: hx,
          generateStencilBuffer: Px,
          samples: Sx,
          creationFlags: dx,
          noColorAttachment: Gx,
          useSRGBBuffer: ux,
          colorAttachment: Kx,
          label: this.name
        }, this.samplingMode === Rx.f.NEAREST_SAMPLINGMODE && (this.wrapU = Rx.f.CLAMP_ADDRESSMODE, this.wrapV = Rx.f.CLAMP_ADDRESSMODE), Yx || (cx ? (this._renderTarget = Hx.bS().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Rx.f.INVCUBIC_MODE, this._textureMatrix = rx.c.Identity()) : this._renderTarget = Hx.bS().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== Sx && (this.samples = Sx)))
      }
      createDepthStencilTexture() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          vx = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(xx, Ex, Hx, Kx, rx, vx)
      }
      _processSizeParameter(xx) {
        if (xx.ratio) {
          this._sizeRatio = xx.ratio;
          const Ex = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Ex.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Ex.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = xx
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(xx) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(xx))
      }
      addPostProcess(xx) {
        if (!this._postProcessManager) {
          const xx = this.r_();
          if (!xx) return;
          this._postProcessManager = new tx.c(xx), this._postProcesses = new Array
        }
        this._postProcesses.push(xx), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (xx)
            for (const xx of this._postProcesses) xx.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(xx) {
        if (!this._postProcesses) return;
        const Ex = this._postProcesses.indexOf(xx); - 1 !== Ex && (this._postProcesses.splice(Ex, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(xx) {
        this._objectRenderer.refreshRate = xx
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
        const xx = this._size.layers;
        if (xx) return xx;
        const Ex = this._size.depth;
        return Ex || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(xx) {
        const Ex = Math.max(1, this.getRenderSize() * xx);
        this.resize(Ex)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(xx) {
        const Ex = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Hx = this.r_();
        Hx && (this._processSizeParameter(xx), this._renderTarget = Ex ? Hx.bS().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Hx.bS().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(xx, Ex)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Hx(53998))).then((xx => this._dumpTools = xx))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const xx = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), xx
      }
      _render() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Hx = this.r_();
        if (!Hx) return;
        void 0 !== this.useCameraPostProcesses && (xx = this.useCameraPostProcesses);
        const Kx = Hx.bS();
        if (Kx._debugPushGroup && Kx._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let rx = 0; rx < 6; rx++) this._renderToTarget(rx, xx, Ex), Hx.incrementRenderId(), Hx.resetCachedMaterial();
          else this._renderToTarget(0, xx, Ex);
        else
          for (let rx = 0; rx < this.getRenderLayers(); rx++) this._renderToTarget(0, xx, Ex, rx), Hx.incrementRenderId(), Hx.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), Kx._debugPopGroup && Kx._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(xx, Ex) {
        const Hx = xx * Ex,
          rx = (0, Kx.l)(Hx + 16384 / (128 + Hx));
        return Math.min((0, Kx.c)(xx), rx)
      }
      _bindFrameBuffer() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Hx = this.r_();
        if (!Hx) return;
        const Kx = Hx.bS();
        this._renderTarget && Kx.bindFramebuffer(this._renderTarget, this.isCube ? xx : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Ex)
      }
      _unbindFrameBuffer(xx, Ex) {
        this._renderTarget && xx.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Ex)
        }))
      }
      _prepareFrame(xx, Ex, Hx, Kx) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Ex, Hx) : Kx && xx.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Ex, Hx)
      }
      _renderToTarget(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const rx = this.r_();
        if (!rx) return;
        const vx = rx.bS();
        this._currentFaceIndex = xx, this._currentLayer = Kx, this._currentUseCameraPostProcess = Ex, this._currentDumpForDebug = Hx, this._prepareFrame(rx, xx, Kx, Ex), this._objectRenderer.render(xx + Kx, !0), this._unbindFrameBuffer(vx, xx), this._texture && this.isCube && 5 === xx && vx.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(xx, Ex, Hx, Kx)
      }
      setRenderingAutoClearDepthStencil(xx, Ex) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(xx, Ex)
      }
      clone() {
        const xx = this.getSize(),
          Ex = new Xx(this.name, xx, this.r_(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Ex.hasAlpha = this.hasAlpha, Ex.level = this.level, Ex.coordinatesMode = this.coordinatesMode, this.renderList && (Ex.renderList = this.renderList.slice(0)), Ex
      }
      serialize() {
        if (!this.name) return null;
        const xx = super.serialize();
        if (xx.renderTargetSize = this.getRenderSize(), xx.renderList = [], this.renderList)
          for (let Ex = 0; Ex < this.renderList.length; Ex++) xx.renderList.push(this.renderList[Ex].id);
        return xx
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.r_().bS().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const xx = this.r_();
        if (!xx) return;
        let Ex = xx.customRenderTargets.indexOf(this);
        Ex >= 0 && xx.customRenderTargets.splice(Ex, 1);
        for (const Hx of xx.cameras) Ex = Hx.customRenderTargets.indexOf(this), Ex >= 0 && Hx.customRenderTargets.splice(Ex, 1);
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
    Xx.REFRESHRATE_RENDER_ONCE = Dx.REFRESHRATE_RENDER_ONCE, Xx.REFRESHRATE_RENDER_ONEVERYFRAME = Dx.REFRESHRATE_RENDER_ONEVERYFRAME, Xx.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Dx.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Xx.prototype, "noPrePassRenderer") || Object.defineProperty(Xx.prototype, "noPrePassRenderer", (0, Fx.g)("RenderTargetTexture", "noPrePassRenderer"));
    var qx = Hx(41368);
    class gx extends Sx.f {
      _gatherImports(xx, Ex) {
        xx ? (this._webGPUReady = !0, Ex.push(Promise.all([Hx.e(379).then((() => Hx(64951)))]))) : Ex.push(Promise.all([Hx.e(380).then((() => Hx(64959)))])), super._gatherImports(xx, Ex)
      }
      constructor(xx) {
        let Ex = arguments.length > 2 ? arguments[2] : void 0;
        const Hx = {
          name: xx,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || qx.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: gx.FragmentUrl,
          ...Ex
        };
        Hx.engine || (Hx.engine = qx.c.LastCreatedEngine), super(Hx)
      }
    }
    gx.FragmentUrl = "pass";
    class Vx extends Sx.f {
      _gatherImports(xx, Ex) {
        xx ? (this._webGPUReady = !0, Ex.push(Promise.all([Hx.e(381).then((() => Hx(64961)))]))) : Ex.push(Promise.all([Hx.e(382).then((() => Hx(64970)))])), super._gatherImports(xx, Ex)
      }
      constructor(xx) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: xx,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || qx.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Vx.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(xx) {
        if (!(xx < 0 || xx > 5)) switch (this._face = xx, this._face) {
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
    Vx.FragmentUrl = "passCube";
    (() => {
      var xx;
      let Ex, Hx = dx,
        Kx = [];
      xx = class extends Hx {
        get face() {
          return this._effectWrapper.face
        }
        set face(xx) {
          this._effectWrapper.face = xx
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(xx, Ex) {
          let Hx = arguments.length > 4 ? arguments[4] : void 0;
          const rx = {
            size: "number" === typeof Ex ? Ex : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Hx,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Ex
          };
          super(xx, gx.FragmentUrl, {
            effectWrapper: "number" !== typeof Ex && Ex.effectWrapper ? void 0 : new Vx(xx, Hx, rx),
            ...rx
          }), (0, cx.j)(this, Kx)
        }
        static _Parse(Ex, Hx, Kx, rx) {
          return Zx.b.Parse((() => new xx(Ex.name, Ex.options, Hx, Ex.renderTargetSamplingMode, Ex._engine, Ex.reusable)), Ex, Kx, rx)
        }
      }, (() => {
        const rx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Hx[Symbol.metadata] ?? null) : void 0;
        Ex = [(0, Px.H)()], (0, cx.g)(xx, null, Ex, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: xx => "face" in xx,
            get: xx => xx.face
          },
          metadata: rx
        }, null, Kx), rx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: rx
        })
      })()
    })();
    var Ix = Hx(41617);
    Ix.i, Ix.d;
    Hx(53998);
    var lx = Hx(41614);
    const yx = "image/png",
      Ux = [134, 22, 135, 150, 246, 214, 150, 54];

    function kx(xx) {
      const Ex = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
      let Hx = 0;
      for (let Bx = 0; Bx < Ux.length; Bx++)
        if (Ex.getUint8(Hx++) !== Ux[Bx]) return ax.d.Error("Not a babylon environment map"), null;
      let Kx, rx = "";
      for (; Kx = Ex.getUint8(Hx++);) rx += String.fromCharCode(Kx);
      let vx = JSON.parse(rx);
      return vx = Mx(vx), vx.binaryDataPosition = Hx, vx.specular && (vx.specular.lodGenerationScale = vx.specular.lodGenerationScale || .8), vx
    }

    function Mx(xx) {
      if (xx.version > 2) throw new Error(`Unsupported babylon environment map version "${xx.version}". Latest supported version is "2".`);
      return 2 === xx.version ? xx : xx = {
        ...xx,
        version: 2,
        imageType: yx
      }
    }

    function Jx(xx, Ex) {
      const Hx = (Ex = Mx(Ex)).specular;
      let Kx = Math.log2(Ex.width);
      if (Kx = Math.round(Kx) + 1, Hx.mipmaps.length !== 6 * Kx) throw new Error(`Unsupported specular mipmaps number "${Hx.mipmaps.length}"`);
      const rx = new Array(Kx);
      for (let vx = 0; vx < Kx; vx++) {
        rx[vx] = new Array(6);
        for (let Kx = 0; Kx < 6; Kx++) {
          const Bx = Hx.mipmaps[6 * vx + Kx];
          rx[vx][Kx] = new Uint8Array(xx.buffer, xx.byteOffset + Ex.binaryDataPosition + Bx.position, Bx.length)
        }
      }
      return rx
    }

    function ex(xx, Ex) {
      Ex = Mx(Ex);
      const Hx = new Array(6),
        Kx = Ex.irradiance?.irradianceTexture;
      if (Kx) {
        if (6 !== Kx.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Kx.faces.length}"`);
        for (let rx = 0; rx < 6; rx++) {
          const vx = Kx.faces[rx];
          Hx[rx] = new Uint8Array(xx.buffer, xx.byteOffset + Ex.binaryDataPosition + vx.position, vx.length)
        }
      }
      return Hx
    }

    function mx(xx, Ex, Hx) {
      const Kx = (Hx = Mx(Hx)).specular;
      if (!Kx) return Promise.resolve([]);
      xx._lodGenerationScale = Kx.lodGenerationScale;
      const vx = [],
        Bx = Jx(Ex, Hx);
      vx.push(Ox(xx, Bx, Hx.imageType));
      const ox = Hx.irradiance?.irradianceTexture;
      if (ox) {
        const Kx = ex(Ex, Hx);
        let Bx = null;
        Hx.irradiance?.irradianceTexture?.dominantDirection && (Bx = rx.m.FromArray(Hx.irradiance.irradianceTexture.dominantDirection)), vx.push(Wx(xx, Kx, ox.size, Hx.imageType, Bx))
      }
      return Promise.all(vx)
    }
    async function Lx(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx) {
      return await new Promise(((px, hx) => {
        if (Hx) {
          const Hx = Ex.createTexture(null, !0, !0, null, 1, null, (xx => {
            hx(xx)
          }), xx);
          Kx?.onEffectCreatedObservable.addOnce((ox => {
            ox.executeWhenCompiled((() => {
              Kx.externalTextureSamplerBinding = !0, Kx.onApply = Kx => {
                Kx._bindTexture("textureSampler", Hx), Kx.setFloat2("scale", 1, Ex._features.needsInvertingBitmap && xx instanceof ImageBitmap ? -1 : 1)
              }, Ex.scenes.length && (Ex.scenes[0].postProcessManager.directRender([Kx], cx, !0, vx, Bx), Ex.restoreDefaultFramebuffer(), Hx.dispose(), URL.revokeObjectURL(rx), px())
            }))
          }))
        } else {
          if (Ex._uploadImageToTexture(Tx, xx, vx, Bx), ox) {
            const Hx = fx[Bx];
            Hx && Ex._uploadImageToTexture(Hx._texture, xx, vx, 0)
          }
          px()
        }
      }))
    }
    async function Ox(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yx;
      const Kx = xx.bS();
      xx.format = 5, xx.type = 0, xx.generateMipMaps = !0, xx._cachedAnisotropicFilteringLevel = null, Kx.updateTextureSamplingMode(3, xx), await ix(xx, Ex, !0, Hx), xx.isReady = !0
    }
    async function Wx(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yx,
        rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const vx = xx.bS(),
        Bx = new ox.e(vx, 5),
        cx = new fx.b(vx, Bx);
      xx._irradianceTexture = cx, cx._dominantDirection = rx, Bx.isCube = !0, Bx.format = 5, Bx.type = 0, Bx.generateMipMaps = !0, Bx._cachedAnisotropicFilteringLevel = null, Bx.generateMipMaps = !0, Bx.width = Hx, Bx.height = Hx, vx.updateTextureSamplingMode(3, Bx), await ix(Bx, [Ex], !1, Kx), vx.generateMipMapsForCubemap(Bx), Bx.isReady = !0
    }
    async function ix(xx, Ex, rx) {
      let Bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yx;
      if (!(0, Kx.h)(xx.width)) throw new Error("Texture size must be a power of two");
      const cx = (0, vx.f)(xx.width) + 1,
        Tx = xx.bS();
      let px = !1,
        hx = !1,
        Px = null,
        Zx = null,
        jx = null;
      const Yx = Tx.getCaps();
      Yx.textureLOD ? Tx._features.supportRenderAndCopyToLodForFloatTextures ? Yx.textureHalfFloatRender && Yx.textureHalfFloatLinearFiltering ? (px = !0, xx.type = 2) : Yx.textureFloatRender && Yx.textureFloatLinearFiltering && (px = !0, xx.type = 1) : px = !1 : (px = !1, hx = rx);
      let Sx = 0;
      if (px) Tx.isWebGPU ? (Sx = 1, await Hx.e(360).then((() => Hx(64882)))) : await Hx.e(350).then((() => Hx(64884))), Px = new dx("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Tx, !1, void 0, xx.type, void 0, null, !1, void 0, Sx), xx._isRGBD = !1, xx.invertY = !1, Zx = Tx.createRenderTargetCubeTexture(xx.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: xx.type,
        format: 5
      });
      else if (xx._isRGBD = !0, xx.invertY = !0, hx) {
        const Ex = 3;
        jx = {};
        const Hx = xx._lodGenerationScale,
          Kx = xx._lodGenerationOffset;
        for (let rx = 0; rx < Ex; rx++) {
          const vx = (cx - 1) * Hx + Kx,
            Bx = Kx + (vx - Kx) * (1 - rx / (Ex - 1)),
            px = Math.round(Math.min(Math.max(Bx, 0), vx)),
            hx = new ox.e(Tx, 2);
          hx.isCube = !0, hx.invertY = !0, hx.generateMipMaps = !1, Tx.updateTextureSamplingMode(2, hx);
          const Px = new fx.b(null);
          switch (Px._isCube = !0, Px._texture = hx, jx[px] = Px, rx) {
            case 0:
              xx._lodTextureLow = Px;
              break;
            case 1:
              xx._lodTextureMid = Px;
              break;
            case 2:
              xx._lodTextureHigh = Px
          }
        }
      }
      const Gx = [];
      for (let Hx = 0; Hx < Ex.length; Hx++)
        for (let Kx = 0; Kx < 6; Kx++) {
          const rx = Ex[Hx][Kx],
            vx = (0, lx.g)(rx),
            ox = new Blob([vx], {
              type: Bx
            }),
            fx = URL.createObjectURL(ox);
          let cx;
          if (Tx._features.forceBitmapOverHTMLImageElement) cx = Tx.createImageBitmap(ox, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Ex => await Lx(Ex, Tx, px, Px, fx, Kx, Hx, hx, jx, Zx, xx)));
          else {
            const Ex = new Image;
            Ex.src = fx, cx = new Promise(((rx, vx) => {
              Ex.onload = () => {
                Lx(Ex, Tx, px, Px, fx, Kx, Hx, hx, jx, Zx, xx).then((() => rx())).catch((xx => {
                  vx(xx)
                }))
              }, Ex.onerror = xx => {
                vx(xx)
              }
            }))
          }
          Gx.push(cx)
        }
      if (await Promise.all(Gx), Ex.length < cx) {
        let Hx;
        const Kx = Math.pow(2, cx - 1 - Ex.length),
          rx = Kx * Kx * 4;
        switch (xx.type) {
          case 0:
            Hx = new Uint8Array(rx);
            break;
          case 2:
            Hx = new Uint16Array(rx);
            break;
          case 1:
            Hx = new Float32Array(rx)
        }
        for (let vx = Ex.length; vx < cx; vx++)
          for (let Ex = 0; Ex < 6; Ex++) Tx._uploadArrayBufferViewToTexture(Zx?.texture || xx, Hx, Ex, vx)
      }
      if (Zx) {
        const Ex = xx._irradianceTexture;
        xx._irradianceTexture = null, Tx._releaseTexture(xx), Zx._swapAndDie(xx), xx._irradianceTexture = Ex
      }
      Px && Px.dispose(), hx && (xx._lodTextureHigh && xx._lodTextureHigh._texture && (xx._lodTextureHigh._texture.isReady = !0), xx._lodTextureMid && xx._lodTextureMid._texture && (xx._lodTextureMid._texture.isReady = !0), xx._lodTextureLow && xx._lodTextureLow._texture && (xx._lodTextureLow._texture.isReady = !0))
    }

    function zx(xx, Ex) {
      const Hx = (Ex = Mx(Ex)).irradiance;
      if (!Hx) return;
      const Kx = new Bx.e;
      rx.m.FromArrayToRef(Hx.x, 0, Kx.x), rx.m.FromArrayToRef(Hx.y, 0, Kx.y), rx.m.FromArrayToRef(Hx.z, 0, Kx.z), rx.m.FromArrayToRef(Hx.xx, 0, Kx.xx), rx.m.FromArrayToRef(Hx.yy, 0, Kx.yy), rx.m.FromArrayToRef(Hx.zz, 0, Kx.zz), rx.m.FromArrayToRef(Hx.yz, 0, Kx.yz), rx.m.FromArrayToRef(Hx.zx, 0, Kx.zx), rx.m.FromArrayToRef(Hx.xy, 0, Kx.xy), xx._sphericalPolynomial = Kx
    }
    var Nx = Hx(53962);
    let Cx = !1;
    class sx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(xx, Ex, Hx, Kx, rx) {
        if (Array.isArray(xx)) return;
        const vx = kx(xx);
        if (vx) {
          Ex.width = vx.width, Ex.height = vx.width;
          try {
            Cx || (Cx = !0, fx.b.prototype._sphericalPolynomialTargetSize = 0, fx.b.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(fx.b.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Nx.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((xx => {
                    this._texture._sphericalPolynomial = xx, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(xx) {
                this._texture && (this._texture._sphericalPolynomial = xx)
              },
              enumerable: !0,
              configurable: !0
            })), zx(Ex, vx), mx(Ex, xx, vx).then((() => {
              Ex.isReady = !0, Ex.onLoadedObservable.notifyObservers(Ex), Ex.onLoadedObservable.clear(), Kx && Kx()
            }), (xx => {
              rx?.("Can not upload environment levels", xx)
            }))
          } catch (Bx) {
            rx?.("Can not upload environment file", Bx)
          }
        } else rx && rx("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  53989: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => cx,
      f: () => Tx
    });
    var Kx = Hx(41691),
      rx = Hx(41792),
      vx = Hx(41363),
      Bx = Hx(41384),
      ox = Hx(41882);
    const fx = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class cx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fx;
        this._fullscreenViewport = new rx.c(0, 0, 1, 1);
        const Hx = Ex.positions ?? fx.positions,
          vx = Ex.indices ?? fx.indices;
        this.engine = xx, this._vertexBuffers = {
          [Kx.m.PositionKind]: new Kx.m(xx, Hx, Kx.m.PositionKind, !1, !1, 2)
        }, this._indexBuffer = xx.createIndexBuffer(vx), this._indexBufferLength = vx.length, this._onContextRestoredObserver = xx.uHx.add((() => {
          this._indexBuffer = xx.createIndexBuffer(vx);
          for (const xx in this._vertexBuffers) {
            this._vertexBuffers[xx]._rebuild()
          }
        }))
      }
      setViewport() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(xx)
      }
      bindBuffers(xx) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, xx)
      }
      applyEffectWrapper(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Ex, this.engine.stencilState.stencilTest = Hx, this.engine.enableEffect(xx.drawWrapper), this.bindBuffers(xx.effect), xx.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(xx) {
        return void 0 !== xx.renderTarget
      }
      render(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!xx.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Hx = null === Ex ? null : this._isRenderTargetTexture(Ex) ? Ex.renderTarget : Ex;
        Hx && this.engine.bindFramebuffer(Hx), this.applyEffectWrapper(xx), this.draw(), Hx && this.engine.unBindFramebuffer(Hx), this.restoreStates()
      }
      dispose() {
        const xx = this._vertexBuffers[Kx.m.PositionKind];
        xx && (xx.dispose(), delete this._vertexBuffers[Kx.m.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.uHx.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Tx {
      static RegisterShaderCodeProcessing(xx, Ex) {
        Ex ? Tx._CustomShaderCodeProcessing[xx ?? ""] = Ex : delete Tx._CustomShaderCodeProcessing[xx ?? ""]
      }
      static _GetShaderCodeProcessing(xx) {
        return Tx._CustomShaderCodeProcessing[xx] ?? Tx._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(xx) {
        this.options.name = xx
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
      set effect(xx) {
        this._drawWrapper.effect = xx
      }
      constructor(xx) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new vx.b(void 0, !0), this.onApplyObservable = new vx.b, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...xx,
          name: xx.name || "effectWrapper",
          engine: xx.engine,
          uniforms: xx.uniforms || xx.uniformNames || [],
          uniformNames: void 0,
          samplers: xx.samplers || xx.samplerNames || [],
          samplerNames: void 0,
          attributeNames: xx.attributeNames || ["position"],
          uniformBuffers: xx.uniformBuffers || [],
          defines: xx.defines || "",
          useShaderStore: xx.useShaderStore || !1,
          vertexUrl: xx.vertexUrl || xx.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: xx.fragmentShader || "pass",
          indexParameters: xx.indexParameters,
          blockCompilation: xx.blockCompilation || !1,
          shaderLanguage: xx.shaderLanguage || 0,
          onCompiled: xx.onCompiled || void 0,
          extraInitializations: xx.extraInitializations || void 0,
          extraInitializationsAsync: xx.extraInitializationsAsync || void 0,
          useAsPostProcess: xx.useAsPostProcess ?? !1,
          allowEmptySourceTexture: xx.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), xx.vertexUrl || xx.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.uHx.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new ox.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Ex = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Ex, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Kx = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, rx && this._importPromises.push(...rx);
        const vx = this.options.engine.isWebGPU && !Tx.ForceGLSL;
        this._gatherImports(vx, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(vx && this._webGPUReady ? Hx.e(371).then((() => Hx(64888))) : Hx.e(372).then((() => Hx(64897)))), void 0 !== Kx && Kx(vx, this._importPromises), vx && this._webGPUReady && (this.options.shaderLanguage = 1), xx || this.updateEffect(Ex)
      }
      updateEffect() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Kx = arguments.length > 3 ? arguments[3] : void 0,
          rx = arguments.length > 4 ? arguments[4] : void 0,
          vx = arguments.length > 5 ? arguments[5] : void 0,
          ox = arguments.length > 6 ? arguments[6] : void 0,
          fx = arguments.length > 7 ? arguments[7] : void 0;
        const cx = Tx._GetShaderCodeProcessing(this.name);
        if (cx?.defineCustomBindings) {
          const Kx = Ex?.slice() ?? [];
          Kx.push(...this.options.uniforms);
          const rx = Hx?.slice() ?? [];
          rx.push(...this.options.samplers), xx = cx.defineCustomBindings(this.name, xx, Kx, rx), Ex = Kx, Hx = rx
        }
        this.options.defines = xx || "";
        const px = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let hx;
        hx = this.options.extraInitializationsAsync ? async () => {
          await (px?.()), await this.options.extraInitializationsAsync()
        }: px, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: ox ?? this._shaderPath.vertex,
          fragment: fx ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Ex || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Hx || this.options.samplers,
          defines: null !== xx ? xx : "",
          fallbacks: null,
          onCompiled: rx ?? this.options.onCompiled,
          onError: vx ?? null,
          indexParameters: Kx || this.options.indexParameters,
          processCodeAfterIncludes: cx?.processCodeAfterIncludes ? (xx, Ex) => cx.processCodeAfterIncludes(this.name, xx, Ex) : null,
          processFinalCode: cx?.processFinalCode ? (xx, Ex) => cx.processFinalCode(this.name, xx, Ex) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: hx
        }, this.options.engine) : this._drawWrapper.effect = new Bx.b(this._shaderPath, this.options.attributeNames, Ex || this.options.uniforms, Hx || this.options.samplerNames, this.options.engine, xx, void 0, rx || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, hx), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !xx && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Tx._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.bS().uHx.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Tx.ForceGLSL = !1, Tx._CustomShaderCodeProcessing = {}
  },
  53962: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => cx
    });
    var Kx = Hx(41527),
      rx = Hx(41544),
      vx = Hx(41522),
      Bx = Hx(41529),
      ox = Hx(41593);
    class fx {
      constructor(xx, Ex, Hx, Kx) {
        this.name = xx, this.worldAxisForNormal = Ex, this.worldAxisForFileX = Hx, this.worldAxisForFileY = Kx
      }
    }
    class cx {
      static _NearestPow2Floor(xx) {
        return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(xx) {
        if (!xx.isCube) return null;
        xx.r_()?.bS().flushFramebuffer();
        const Ex = xx.getSize().width,
          Hx = xx._sphericalPolynomialTargetSize,
          Kx = Hx > 0 ? this._NearestPow2Floor(Hx) : 0,
          rx = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
          vx = Kx > 0 && Kx < Ex && rx,
          Bx = vx ? Math.max(0, Math.round(Math.log2(Ex / Kx))) : 0,
          ox = vx ? Math.max(1, Math.floor(Ex / Math.pow(2, Bx))) : Ex,
          fx = xx.readPixels(0, Bx, void 0, !1),
          cx = xx.readPixels(1, Bx, void 0, !1);
        let Tx, px;
        xx.isRenderTarget ? (Tx = xx.readPixels(3, Bx, void 0, !1), px = xx.readPixels(2, Bx, void 0, !1)) : (Tx = xx.readPixels(2, Bx, void 0, !1), px = xx.readPixels(3, Bx, void 0, !1));
        const hx = xx.readPixels(4, Bx, void 0, !1),
          Px = xx.readPixels(5, Bx, void 0, !1),
          Zx = xx.gammaSpace,
          jx = Kx > 0 && Kx < Ex && !vx;
        return new Promise((xx => {
          Promise.all([cx, fx, Tx, px, hx, Px]).then((Hx => {
            let [rx, vx, Bx, fx, cx, Tx] = Hx, px = ox;
            if (jx) {
              const xx = 4;
              rx = this._DownsampleFace(rx, Ex, Kx, xx), vx = this._DownsampleFace(vx, Ex, Kx, xx), Bx = this._DownsampleFace(Bx, Ex, Kx, xx), fx = this._DownsampleFace(fx, Ex, Kx, xx), cx = this._DownsampleFace(cx, Ex, Kx, xx), Tx = this._DownsampleFace(Tx, Ex, Kx, xx), px = Kx
            }
            const hx = {
              size: px,
              right: vx,
              left: rx,
              up: Bx,
              down: fx,
              front: cx,
              back: Tx,
              format: 5,
              type: rx instanceof Float32Array ? 1 : 0,
              gammaSpace: Zx
            };
            xx(this.ConvertCubeMapToSphericalPolynomial(hx))
          }))
        }))
      }
      static _AreaElement(xx, Ex) {
        return Math.atan2(xx * Ex, Math.sqrt(xx * xx + Ex * Ex + 1))
      }
      static _DownsampleFace(xx, Ex, Hx, Kx) {
        const rx = xx instanceof Float32Array ? xx : Float32Array.from(xx),
          vx = Hx * Hx * Kx,
          Bx = new Float32Array(vx),
          ox = Ex / Hx,
          fx = 1 / (ox * ox);
        for (let Tx = 0; Tx < Hx; Tx++) {
          const xx = Math.floor(Tx * ox),
            vx = Math.floor((Tx + 1) * ox);
          for (let cx = 0; cx < Hx; cx++) {
            const px = Math.floor(cx * ox),
              hx = Math.floor((cx + 1) * ox),
              Px = (Tx * Hx + cx) * Kx;
            for (let Hx = 0; Hx < Kx; Hx++) {
              let ox = 0;
              for (let Bx = xx; Bx < vx; Bx++)
                for (let xx = px; xx < hx; xx++) ox += rx[(Bx * Ex + xx) * Kx + Hx];
              Bx[Px + Hx] = ox * fx
            }
          }
        }
        if (xx instanceof Float32Array) return Bx;
        const cx = new(0, xx.constructor)(vx);
        for (let Tx = 0; Tx < vx; Tx++) cx[Tx] = Bx[Tx] + .5 | 0;
        return cx
      }
      static ConvertCubeMapToSphericalPolynomial(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Hx = Ex > 0 ? this._NearestPow2Floor(Ex) : 0;
        if (Hx > 0 && xx.size > Hx) {
          const Ex = 5 === xx.format ? 4 : 3,
            Kx = ["right", "left", "up", "down", "front", "back"],
            rx = {};
          for (const vx of Kx) rx[vx] = this._DownsampleFace(xx[vx], xx.size, Hx, Ex);
          xx = {
            ...xx,
            ...rx,
            size: Hx
          }
        }
        const Kx = new vx.d;
        let fx = 0;
        const cx = 2 / xx.size,
          Tx = cx,
          px = .5 * cx,
          hx = px - 1;
        for (let vx = 0; vx < 6; vx++) {
          const Ex = this._FileFaces[vx],
            Hx = xx[Ex.name];
          let Px = hx;
          const Zx = 5 === xx.format ? 4 : 3;
          for (let vx = 0; vx < xx.size; vx++) {
            let jx = hx;
            for (let Tx = 0; Tx < xx.size; Tx++) {
              const hx = Ex.worldAxisForFileX.scale(jx).add(Ex.worldAxisForFileY.scale(Px)).add(Ex.worldAxisForNormal);
              hx.normalize();
              const Yx = this._AreaElement(jx - px, Px - px) - this._AreaElement(jx - px, Px + px) - this._AreaElement(jx + px, Px - px) + this._AreaElement(jx + px, Px + px);
              let Sx = Hx[vx * xx.size * Zx + Tx * Zx + 0],
                dx = Hx[vx * xx.size * Zx + Tx * Zx + 1],
                Gx = Hx[vx * xx.size * Zx + Tx * Zx + 2];
              isNaN(Sx) && (Sx = 0), isNaN(dx) && (dx = 0), isNaN(Gx) && (Gx = 0), 0 === xx.type && (Sx /= 255, dx /= 255, Gx /= 255), xx.gammaSpace && (Sx = Math.pow((0, rx.b)(Sx), Bx.j), dx = Math.pow((0, rx.b)(dx), Bx.j), Gx = Math.pow((0, rx.b)(Gx), Bx.j));
              const ux = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const xx = Math.max(Sx, dx, Gx);
                if (xx > ux) {
                  const Ex = ux / xx;
                  Sx *= Ex, dx *= Ex, Gx *= Ex
                }
              } else Sx = (0, rx.b)(Sx, 0, ux), dx = (0, rx.b)(dx, 0, ux), Gx = (0, rx.b)(Gx, 0, ux);
              const ax = new ox.e(Sx, dx, Gx);
              Kx.addLight(hx, ax, Yx), fx += Yx, jx += cx
            }
            Px += Tx
          }
        }
        const Px = 6 * (4 * Math.PI) / 6 / fx;
        return Kx.scaleInPlace(Px), Kx.convertIncidentRadianceToIrradiance(), Kx.convertIrradianceToLambertianRadiance(), vx.e.FromHarmonics(Kx)
      }
    }
    cx._FileFaces = [new fx("right", new Kx.m(1, 0, 0), new Kx.m(0, 0, -1), new Kx.m(0, -1, 0)), new fx("left", new Kx.m(-1, 0, 0), new Kx.m(0, 0, 1), new Kx.m(0, -1, 0)), new fx("up", new Kx.m(0, 1, 0), new Kx.m(1, 0, 0), new Kx.m(0, 0, 1)), new fx("down", new Kx.m(0, -1, 0), new Kx.m(1, 0, 0), new Kx.m(0, 0, -1)), new fx("front", new Kx.m(0, 0, 1), new Kx.m(1, 0, 0), new Kx.m(0, -1, 0)), new fx("back", new Kx.m(0, 0, -1), new Kx.m(-1, 0, 0), new Kx.m(0, -1, 0))], cx.MAX_HDRI_VALUE = 4096, cx.PRESERVE_CLAMPED_COLORS = !1
  },
  53998: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      Dispose: () => dx,
      DumpData: () => Sx,
      DumpDataAsync: () => Yx,
      DumpFramebuffer: () => jx,
      DumpTools: () => Gx,
      EncodeImageAsync: () => Zx,
      RegisterDumpTools: () => ax
    });
    var Kx = Hx(41556),
      rx = Hx(53989),
      vx = Hx(41636),
      Bx = Hx(41544),
      ox = Hx(41368),
      fx = Hx(41392),
      cx = Hx(41612),
      Tx = Hx(41563);
    let px = null;
    async function hx() {
      return px || (px = async function() {
        const xx = ox.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        xx instanceof OffscreenCanvas && fx.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Ex
        } = await Promise.resolve().then((() => Hx(41376)));
        if (!Ex.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const Kx = new Ex(xx, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        ox.c.Instances.pop(), ox.c.OnEnginesDisposedObservable.add((xx => {
          Kx && xx !== Kx && !Kx.JC && 0 === ox.c.Instances.length && dx()
        })), Kx.getCaps().parallelShaderCompile = void 0;
        const vx = new rx.c(Kx),
          {
            passPixelShader: Bx
          } = await Hx.e(380).then((() => Hx(64959))),
          cx = new rx.f({
            engine: Kx,
            name: Bx.name,
            fragmentShader: Bx.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: xx,
          dumpEngine: {
            engine: Kx,
            renderer: vx,
            wrapper: cx
          }
        }
      }()), await px
    }
    let Px = (() => {
      var xx;
      let Ex, Hx = [];
      return xx = class {
        static async EncodeImageAsync(xx, Ex, Hx, Kx, rx, Bx) {
          const ox = await hx(),
            fx = ox.dumpEngine;
          fx.engine.setSize(Ex, Hx, !0);
          const cx = fx.engine.createRawTexture(xx, Ex, Hx, 5, !1, !rx, 1);
          return fx.renderer.setViewport(), fx.renderer.applyEffectWrapper(fx.wrapper), fx.wrapper.effect._bindTexture("textureSampler", cx), fx.renderer.draw(), cx.dispose(), await new Promise(((xx, Ex) => {
            vx.e.ToBlob(ox.canvas, (Hx => {
              Hx ? xx(Hx) : Ex(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), Kx, Bx)
          }))
        }
      }, (() => {
        const rx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ex = [Tx.e], (0, Kx.g)(xx, null, Ex, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: xx => "EncodeImageAsync" in xx,
            get: xx => xx.EncodeImageAsync
          },
          metadata: rx
        }, null, Hx), rx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: rx
        }), (0, Kx.j)(xx, Hx)
      })(), xx
    })();
    const Zx = Px.EncodeImageAsync;
    async function jx(xx, Ex, Hx, Kx) {
      let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        vx = arguments.length > 5 ? arguments[5] : void 0,
        Bx = arguments.length > 6 ? arguments[6] : void 0;
      const ox = await Hx.readPixels(0, 0, xx, Ex);
      Sx(xx, Ex, new Uint8Array(ox.buffer), Kx, rx, vx, !0, void 0, Bx)
    }
    async function Yx(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        rx = arguments.length > 4 ? arguments[4] : void 0,
        ox = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Tx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        px = arguments.length > 7 ? arguments[7] : void 0;
      if (Hx instanceof Float32Array) {
        const xx = new Uint8Array(Hx.length);
        let Ex = Hx.length;
        for (; Ex--;) {
          const Kx = Hx[Ex];
          xx[Ex] = Math.round(255 * (0, Bx.b)(Kx))
        }
        Hx = xx
      }
      const hx = await Px.EncodeImageAsync(Hx, xx, Ex, Kx, ox, px);
      void 0 !== rx && vx.e.DownloadBlob(hx, rx), hx.type !== Kx && fx.d.Warn(`DumpData: The requested mimeType '${Kx}' is not supported. The result has mimeType '${hx.type}' instead.`);
      const Zx = await hx.arrayBuffer();
      return Tx ? Zx : `data:${Kx};base64,${(0,cx.h)(Zx)}`
    }

    function Sx(xx, Ex, Hx, Kx) {
      let rx = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== rx || Kx || (rx = ""), Yx(xx, Ex, Hx, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", rx, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((xx => {
        Kx && Kx(xx)
      }))
    }

    function dx() {
      px && (px?.then((xx => {
        xx.canvas instanceof HTMLCanvasElement && xx.canvas.remove(), xx.dumpEngine && (xx.dumpEngine.engine.dispose(), xx.dumpEngine.renderer.dispose(), xx.dumpEngine.wrapper.dispose())
      })), px = null)
    }
    const Gx = {
      DumpData: Sx,
      DumpDataAsync: Yx,
      DumpFramebuffer: jx,
      Dispose: dx
    };
    let ux = !1;

    function ax() {
      if (ux) return;
      ux = !0;
      vx.e.DumpData = Sx, vx.e.DumpDataAsync = Yx, vx.e.DumpFramebuffer = jx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);