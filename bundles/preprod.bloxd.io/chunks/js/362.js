export const id = 362;
export const ids = [362];
export const modules = {
  55183: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      _ENVTextureLoader: () => po
    });
    var Zp = gp(42247),
      Tp = gp(42311),
      zp = gp(42337),
      Op = gp(42304),
      Dp = gp(42136),
      ap = gp(42350),
      Bp = (gp(42432), gp(42356)),
      Ip = gp(42451),
      lp = gp(42143),
      bp = gp(42153),
      jp = gp(42358),
      qp = gp(42378),
      Cp = gp(42347),
      ip = gp(42199),
      Up = gp(55185);
    let rp = (() => {
        var pp;
        let op, zp, Op, Dp, ap, bp, ip, rp, dp, vp, Sp, Rp, Fp, Ap, yp, sp, Jp = [],
          Lp = [],
          kp = [],
          Mp = [],
          np = [],
          Xp = [],
          mp = [],
          Wp = [],
          cp = [],
          Gp = [],
          wp = [],
          Pp = [],
          Hp = [],
          Yp = [],
          xp = [],
          Qp = [],
          Ep = [],
          hp = [],
          tp = [],
          ep = [],
          fp = [],
          Kp = [],
          Np = [],
          po = [],
          oo = [],
          go = [],
          Zo = [],
          To = [],
          zo = [];
        return pp = class {
          static get ForceGLSL() {
            return Up.f.ForceGLSL
          }
          static set ForceGLSL(pp) {
            Up.f.ForceGLSL = pp
          }
          static RegisterShaderCodeProcessing(pp, op) {
            Up.f.RegisterShaderCodeProcessing(pp, op)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(pp) {
            this._effectWrapper.name = pp
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(pp) {
            this._effectWrapper.alphaMode = pp
          }
          get samples() {
            return this._samples
          }
          set samples(pp) {
            this._samples = Math.min(pp, this._engine.getCaps().maxMSAASamples), this._textures.forEach((pp => {
              pp.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(pp) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), pp && (this._onActivateObserver = this.onActivateObservable.add(pp))
          }
          set onSizeChanged(pp) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(pp)
          }
          set onApply(pp) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(pp)
          }
          set onBeforeRender(pp) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(pp)
          }
          set onAfterRender(pp) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(pp)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(pp) {
            this._forcedOutputTexture = pp
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.Igp
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.lgp(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(op, gp, Zp, zp, Op, Dp) {
            let ap = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              bp = arguments.length > 7 ? arguments[7] : void 0,
              jp = arguments.length > 8 ? arguments[8] : void 0,
              qp = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Cp = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              ip = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              rp = arguments.length > 12 ? arguments[12] : void 0,
              dp = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              vp = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Sp = arguments.length > 15 ? arguments[15] : void 0,
              Rp = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Bp.n)(this, Jp), null), this.uniqueId = (0, Bp.n)(this, Lp, void 0), this.width = ((0, Bp.n)(this, kp), (0, Bp.n)(this, Mp, -1)), this.height = ((0, Bp.n)(this, np), (0, Bp.n)(this, Xp, -1)), this.nodeMaterialSource = ((0, Bp.n)(this, mp), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Bp.n)(this, Wp, void 0), this.clearColor = ((0, Bp.n)(this, cp), (0, Bp.n)(this, Gp, void 0)), this.autoClear = ((0, Bp.n)(this, wp), (0, Bp.n)(this, Pp, !0)), this.forceAutoClearInAlphaMode = ((0, Bp.n)(this, Hp), (0, Bp.n)(this, Yp, !1)), this.alphaConstants = ((0, Bp.n)(this, xp), (0, Bp.n)(this, Qp, void 0)), this.animations = ((0, Bp.n)(this, Ep), []), this.enablePixelPerfectMode = (0, Bp.n)(this, hp, !1), this.forceFullscreenViewport = ((0, Bp.n)(this, tp), (0, Bp.n)(this, ep, !0)), this.inspectableCustomProperties = (0, Bp.n)(this, fp), this.scaleMode = (0, Bp.n)(this, Kp, 1), this.alwaysForcePOT = ((0, Bp.n)(this, Np), (0, Bp.n)(this, po, !1)), this._samples = ((0, Bp.n)(this, oo), (0, Bp.n)(this, go, 1)), this.adaptScaleToCurrentViewport = ((0, Bp.n)(this, Zo), (0, Bp.n)(this, To, !1)), this.doNotSerialize = ((0, Bp.n)(this, zo), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Ip.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Tp.n(1, 1), this._texelSize = Tp.n.Zero(), this.onActivateObservable = new lp.d, this.onSizeChangedObservable = new lp.d, this.onApplyObservable = new lp.d, this.onBeforeRenderObservable = new lp.d, this.onAfterRenderObservable = new lp.d, this.NK = new lp.d, Vp();
            let Fp, Ap = 1,
              yp = null;
            if (Zp && !Array.isArray(Zp)) {
              const pp = Zp;
              Zp = pp.uniforms ?? null, zp = pp.samplers ?? null, Ap = pp.size ?? 1, Dp = pp.camera ?? null, ap = pp.samplingMode ?? 1, bp = pp.engine, jp = pp.reusable, qp = Array.isArray(pp.defines) ? pp.defines.join("\n") : pp.defines ?? null, Cp = pp.textureType ?? 0, ip = pp.vertexUrl ?? "postprocess", rp = pp.indexParameters, dp = pp.blockCompilation ?? !1, vp = pp.textureFormat ?? 5, Sp = pp.shaderLanguage ?? 0, yp = pp.uniformBuffers ?? null, Rp = pp.extraInitializations, Fp = pp.effectWrapper
            } else Op && (Ap = "number" === typeof Op ? Op : {
              width: Op.width,
              height: Op.height
            });
            if (this._useExistingThinPostProcess = !!Fp, this._effectWrapper = Fp ?? new Up.f({
                name: op,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: gp,
                engine: bp || Dp?.rK().kU(),
                uniforms: Zp,
                samplers: zp,
                uniformBuffers: yp,
                defines: qp,
                vertexUrl: ip,
                indexParameters: rp,
                blockCompilation: !0,
                shaderLanguage: Sp,
                extraInitializations: void 0
              }), this.name = op, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Dp ? (this.Igp = Dp, this._scene = Dp.rK(), Dp.attachPostProcess(this), this._engine = this._scene.kU(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : bp && (this._engine = bp, this._engine.postProcesses.push(this)), this._options = Ap, this.renderTargetSamplingMode = ap || 1, this._reusable = jp || !1, this._textureType = Cp, this._textureFormat = vp, this._shaderLanguage = Sp || 0, this._samplers = zp || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = gp, this._vertexUrl = ip, this._parameters = Zp || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = yp || [], this._indexParameters = rp, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const op = [];
              this._gatherImports(this._engine.isWebGPU && !pp.ForceGLSL, op), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(dp, qp, Rp, op)
            }
          }
          _gatherImports() {
            let pp = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? pp.push(Promise.all([gp.e(394).then((() => gp(66079)))])) : pp.push(Promise.all([gp.e(395).then((() => gp(66083)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          kU() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(pp) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = pp, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Ip.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Zp = arguments.length > 3 ? arguments[3] : void 0,
              Tp = arguments.length > 4 ? arguments[4] : void 0,
              zp = arguments.length > 5 ? arguments[5] : void 0,
              Op = arguments.length > 6 ? arguments[6] : void 0,
              Dp = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(pp, op, gp, Zp, Tp, zp, Op, Dp), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Tp = 0; Tp < this._textureCache.length; Tp++)
              if (this._textureCache[Tp].texture.width === pp.width && this._textureCache[Tp].texture.height === pp.height && this._textureCache[Tp].postProcessChannel === gp && this._textureCache[Tp].texture._generateDepthBuffer === op.generateDepthBuffer && this._textureCache[Tp].texture.samples === op.samples) return this._textureCache[Tp].texture;
            const Zp = this._engine.createRenderTargetTexture(pp, op);
            return this._textureCache.push({
              texture: Zp,
              postProcessChannel: gp,
              lastUsedRenderId: -1
            }), Zp
          }
          _flushTextureCache() {
            const pp = this._renderId;
            for (let op = this._textureCache.length - 1; op >= 0; op--)
              if (pp - this._textureCache[op].lastUsedRenderId > 100) {
                let pp = !1;
                for (let gp = 0; gp < this._textures.length; gp++)
                  if (this._textures.data[gp] === this._textureCache[op].texture) {
                    pp = !0;
                    break
                  } pp || (this._textureCache[op].texture.dispose(), this._textureCache.splice(op, 1))
              }
          }
          resize(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Tp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = pp, this.height = op;
            let zp = null;
            if (gp)
              for (let ap = 0; ap < gp._postProcesses.length; ap++)
                if (null !== gp._postProcesses[ap]) {
                  zp = gp._postProcesses[ap];
                  break
                } const Op = {
                width: this.width,
                height: this.height
              },
              Dp = {
                generateMipMaps: Zp,
                generateDepthBuffer: Tp || zp === this,
                generateStencilBuffer: (Tp || zp === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Op, Dp, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Op, Dp, 1)), this._texelSize.lgp(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let pp;
            if (this._shareOutputWithPostProcess) pp = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) pp = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let op;
              pp = this.inputTexture;
              for (let gp = 0; gp < this._textureCache.length; gp++)
                if (this._textureCache[gp].texture === pp) {
                  op = this._textureCache[gp];
                  break
                } op && (op.lastUsedRenderId = this._renderId)
            }
            return pp
          }
          activate(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              gp = arguments.length > 2 ? arguments[2] : void 0;
            const Tp = null === pp || void 0 !== pp.cameraRigMode ? pp || this.Igp : null,
              zp = Tp?.rK() ?? pp,
              Op = zp.kU(),
              Dp = Op.getCaps().maxTextureSize,
              ap = (op ? op.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Bp = (op ? op.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Ip = this._options.width || ap,
              lp = this._options.height || Bp;
            const bp = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let jp = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const pp = Op.currentViewport;
                pp && (Ip *= pp.width, lp *= pp.height)
              }(bp || this.alwaysForcePOT) && (this._options.width || (Ip = Op.needPOTTextures ? (0, Zp.d)(Ip, Dp, this.scaleMode) : Ip), this._options.height || (lp = Op.needPOTTextures ? (0, Zp.d)(lp, Dp, this.scaleMode) : lp)), this.width === Ip && this.height === lp && (jp = this._getTarget()) || this.resize(Ip, lp, Tp, bp, gp), this._textures.forEach((pp => {
                pp.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(pp, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return jp || (jp = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.lgp(ap / Ip, Bp / lp), this._engine.bindFramebuffer(jp, 0, ap, Bp, this.forceFullscreenViewport)) : (this._scaleRatio.lgp(1, 1), this._engine.bindFramebuffer(jp, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Tp), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : zp.clearColor, zp._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), jp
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
            let pp;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.kU().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), pp = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", pp?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let pp = this._textureCache.length - 1; pp >= 0; pp--) this._textureCache[pp].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(pp) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = pp.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(pp) {
            let op;
            if (pp = pp || this.Igp, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (op = this._parentContainer.postProcesses.indexOf(this), op > -1 && this._parentContainer.postProcesses.splice(op, 1), this._parentContainer = null), op = this._engine.postProcesses.indexOf(this), -1 !== op && this._engine.postProcesses.splice(op, 1), this.NK.notifyObservers(), pp) {
              if (pp.detachPostProcess(this), op = pp._postProcesses.indexOf(this), 0 === op && pp._postProcesses.length > 0) {
                const pp = this.Igp._getFirstPostProcess();
                pp && pp.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const pp = qp.d.Serialize(this),
              op = this.getCamera() || this._scene && this._scene.activeCamera;
            return pp.customType = "BABYLON." + this.getClassName(), pp.cameraId = op ? op.id : null, pp.reusable = this._reusable, pp.textureType = this._textureType, pp.fragmentUrl = this._fragmentUrl, pp.parameters = this._parameters, pp.samplers = this._samplers, pp.uniformBuffers = this._uniformBuffers, pp.options = this._options, pp.defines = this._postProcessDefines, pp.textureFormat = this._textureFormat, pp.vertexUrl = this._vertexUrl, pp.indexParameters = this._indexParameters, pp
          }
          clone() {
            const op = this.serialize();
            op._engine = this._engine, op.cameraId = null;
            const gp = pp.Parse(op, this._scene, "");
            return gp ? (gp.onActivateObservable = this.onActivateObservable.clone(), gp.onSizeChangedObservable = this.onSizeChangedObservable.clone(), gp.onApplyObservable = this.onApplyObservable.clone(), gp.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), gp.onAfterRenderObservable = this.onAfterRenderObservable.clone(), gp._prePassEffectConfiguration = this._prePassEffectConfiguration, gp) : null
          }
          static Parse(pp, op, gp) {
            const Zp = (0, Cp.e)(pp.customType);
            if (!Zp || !Zp._Parse) return null;
            const Tp = op ? op.getCameraById(pp.cameraId) : null;
            return Zp._Parse(pp, Tp, op, gp)
          }
          static _Parse(op, gp, Zp, Tp) {
            return qp.d.Parse((() => new pp(op.name, op.fragmentUrl, op.parameters, op.samplers, op.options, gp, op.renderTargetSamplingMode, op._engine, op.reusable, op.defines, op.textureType, op.vertexUrl, op.indexParameters, !1, op.textureFormat)), op, Zp, Tp)
          }
        }, (() => {
          const gp = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          op = [(0, jp.J)()], zp = [(0, jp.J)()], Op = [(0, jp.J)()], Dp = [(0, jp.J)()], ap = [(0, jp.J)()], bp = [(0, jp.r)()], ip = [(0, jp.J)()], rp = [(0, jp.J)()], dp = [(0, jp.J)()], vp = [(0, jp.J)()], Sp = [(0, jp.J)()], Rp = [(0, jp.J)()], Fp = [(0, jp.J)()], Ap = [(0, jp.J)()], yp = [(0, jp.J)("samples")], sp = [(0, jp.J)()], (0, Bp.j)(pp, null, zp, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: pp => "name" in pp,
              get: pp => pp.name
            },
            metadata: gp
          }, null, Jp), (0, Bp.j)(pp, null, dp, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: pp => "alphaMode" in pp,
              get: pp => pp.alphaMode
            },
            metadata: gp
          }, null, Jp), (0, Bp.j)(null, null, op, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: pp => "uniqueId" in pp,
              get: pp => pp.uniqueId,
              set: (pp, op) => {
                pp.uniqueId = op
              }
            },
            metadata: gp
          }, Lp, kp), (0, Bp.j)(null, null, Op, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: pp => "width" in pp,
              get: pp => pp.width,
              set: (pp, op) => {
                pp.width = op
              }
            },
            metadata: gp
          }, Mp, np), (0, Bp.j)(null, null, Dp, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: pp => "height" in pp,
              get: pp => pp.height,
              set: (pp, op) => {
                pp.height = op
              }
            },
            metadata: gp
          }, Xp, mp), (0, Bp.j)(null, null, ap, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: pp => "renderTargetSamplingMode" in pp,
              get: pp => pp.renderTargetSamplingMode,
              set: (pp, op) => {
                pp.renderTargetSamplingMode = op
              }
            },
            metadata: gp
          }, Wp, cp), (0, Bp.j)(null, null, bp, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: pp => "clearColor" in pp,
              get: pp => pp.clearColor,
              set: (pp, op) => {
                pp.clearColor = op
              }
            },
            metadata: gp
          }, Gp, wp), (0, Bp.j)(null, null, ip, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: pp => "autoClear" in pp,
              get: pp => pp.autoClear,
              set: (pp, op) => {
                pp.autoClear = op
              }
            },
            metadata: gp
          }, Pp, Hp), (0, Bp.j)(null, null, rp, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: pp => "forceAutoClearInAlphaMode" in pp,
              get: pp => pp.forceAutoClearInAlphaMode,
              set: (pp, op) => {
                pp.forceAutoClearInAlphaMode = op
              }
            },
            metadata: gp
          }, Yp, xp), (0, Bp.j)(null, null, vp, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: pp => "alphaConstants" in pp,
              get: pp => pp.alphaConstants,
              set: (pp, op) => {
                pp.alphaConstants = op
              }
            },
            metadata: gp
          }, Qp, Ep), (0, Bp.j)(null, null, Sp, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: pp => "enablePixelPerfectMode" in pp,
              get: pp => pp.enablePixelPerfectMode,
              set: (pp, op) => {
                pp.enablePixelPerfectMode = op
              }
            },
            metadata: gp
          }, hp, tp), (0, Bp.j)(null, null, Rp, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: pp => "forceFullscreenViewport" in pp,
              get: pp => pp.forceFullscreenViewport,
              set: (pp, op) => {
                pp.forceFullscreenViewport = op
              }
            },
            metadata: gp
          }, ep, fp), (0, Bp.j)(null, null, Fp, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: pp => "scaleMode" in pp,
              get: pp => pp.scaleMode,
              set: (pp, op) => {
                pp.scaleMode = op
              }
            },
            metadata: gp
          }, Kp, Np), (0, Bp.j)(null, null, Ap, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: pp => "alwaysForcePOT" in pp,
              get: pp => pp.alwaysForcePOT,
              set: (pp, op) => {
                pp.alwaysForcePOT = op
              }
            },
            metadata: gp
          }, po, oo), (0, Bp.j)(null, null, yp, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: pp => "_samples" in pp,
              get: pp => pp._samples,
              set: (pp, op) => {
                pp._samples = op
              }
            },
            metadata: gp
          }, go, Zo), (0, Bp.j)(null, null, sp, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: pp => "adaptScaleToCurrentViewport" in pp,
              get: pp => pp.adaptScaleToCurrentViewport,
              set: (pp, op) => {
                pp.adaptScaleToCurrentViewport = op
              }
            },
            metadata: gp
          }, To, zo), gp && Object.defineProperty(pp, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gp
          })
        })(), pp
      })(),
      dp = !1;

    function Vp() {
      dp || (dp = !0, ip.d.prototype.setTextureFromPostProcess = function(pp, op, gp) {
        let Zp = null;
        op && (op._forcedOutputTexture ? Zp = op._forcedOutputTexture : op._textures.data[op._currentRenderTextureInd] && (Zp = op._textures.data[op._currentRenderTextureInd])), this._bindTexture(pp, Zp?.texture ?? null, gp)
      }, ip.d.prototype.setTextureFromPostProcessOutput = function(pp, op, gp) {
        this._bindTexture(pp, op?._outputTexture?.texture ?? null, gp)
      }, bp.c.prototype.setTextureFromPostProcess = function(pp, op) {
        this._engine.setTextureFromPostProcess(this._samplers[pp], op, pp)
      }, bp.c.prototype.setTextureFromPostProcessOutput = function(pp, op) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[pp], op, pp)
      }, (0, Cp.g)("BABYLON.PostProcess", rp))
    }
    var vp = gp(42162),
      Sp = gp(44493),
      Rp = gp(42488),
      Fp = gp(42472),
      Ap = gp(42505),
      yp = gp(42328),
      sp = gp(42197),
      Jp = gp(42553);
    class Lp {
      get renderList() {
        return this._renderList
      }
      set renderList(pp) {
        this._renderList !== pp && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), pp && (this._unObserveRenderList = (0, yp.f)(pp, this._renderListHasChanged)), this._renderList = pp)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(pp) {
        pp !== this._disableImageProcessing && (this._disableImageProcessing = pp, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(pp) {
        this._disableDepthPrePass = pp, this._renderingManager.disableDepthPrePass = pp
      }
      get name() {
        return this._name
      }
      set name(pp) {
        if (this._name !== pp) {
          if (this._name = pp, this._sceneUBOs)
            for (let pp = 0; pp < this._sceneUBOs.length; ++pp) this._sceneUBOs[pp].name = `Scene ubo #${pp} for ${this.name}`;
          if (this._scene)
            for (let pp = 0; pp < this._renderPassIds.length; ++pp) {
              const op = this._renderPassIds[pp];
              this._engine._renderPassNames[op] = `${this._name}#${pp}`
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
      setMaterialForRendering(pp, op) {
        let gp;
        gp = Array.isArray(pp) ? pp : [pp];
        for (let Zp = 0; Zp < gp.length; ++Zp)
          for (let pp = 0; pp < this.options.numPasses; ++pp) {
            let Tp = gp[Zp];
            gp[Zp].jgp && (Tp = gp[Zp].qgp), Tp.setMaterialForRenderPass(this._renderPassIds[pp], void 0 !== op ? Array.isArray(op) ? op[pp] : op : void 0)
          }
      }
      _freezeActiveMeshes(pp) {
        this._freezeActiveMeshesCancel = (0, sp.e)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, pp)
            for (let pp = 0; pp < this._activeMeshes.length; pp++) this._activeMeshes.data[pp]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((pp, op) => {
          this._freezeActiveMeshesCancel = null, op ? (vp.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), pp && vp.c.Error(pp)) : (vp.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), pp && (vp.c.Error(pp), pp.stack && vp.c.Error(pp.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let pp = 0; pp < this._activeMeshes.length; pp++) this._activeMeshes.data[pp]._unFreeze();
        this._isFrozen = !1
      }
      constructor(pp, op, gp) {
        this._unObserveRenderList = null, this._renderListHasChanged = (pp, op) => {
          const gp = this._renderList ? this._renderList.length : 0;
          if (0 === op && gp > 0 || 0 === gp)
            for (const Zp of this._scene.meshes) Zp._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new lp.d, this.onAfterRenderObservable = new lp.d, this.onBeforeRenderingManagerRenderObservable = new lp.d, this.onAfterRenderingManagerRenderObservable = new lp.d, this.onInitRenderingObservable = new lp.d, this.onFinishRenderingObservable = new lp.d, this.onFastPathRenderObservable = new lp.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Ip.e(256), this._activeBoundingBoxes = new Ip.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = pp, this._scene = op, this._engine = this._scene.kU(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...gp
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Ap.e(op), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const pp of this._scene.lights) pp.getTypeID() === Jp.d.LIGHTTYPEID_CLUSTERED_CONTAINER && pp.isSupported && pp._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let pp = 0; pp < this.options.numPasses; ++pp) this._engine.releaseRenderPassId(this._renderPassIds[pp]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let pp = 0; pp < this.options.numPasses; ++pp) this._renderPassIds[pp] = this._engine.createRenderPassId(`${this.name}#${pp}`)
      }
      _createSceneUBO(pp, op) {
        const gp = this._scene.kU(),
          Zp = new Fp.b(gp, void 0, op, pp, void 0, !1);
        return Zp.addUniform("viewProjection", 16), op && Zp.addUniform("viewProjectionR", 16), Zp.addUniform("view", 16), Zp.addUniform("projection", 16), Zp.addUniform("vEyePosition", 4), Zp.addUniform("inverseProjection", 16), Zp
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const pp = this._engine._currentRenderTarget,
          op = !(!pp || !pp.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const pp = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${pp} for ${this.name}`, op)), this._sceneUBOIsMultiview.push(op)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== op && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, op), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = op);
        const gp = this._sceneUBOs[this._currentSceneUBOIndex++];
        return gp.unbindEffect(), gp
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(pp) {
        this._refreshRate = pp, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(pp, op) {
        this.prepareRenderList(), this.initRender(pp, op);
        const gp = this._checkReadiness();
        return this.finishRender(), gp
      }
      prepareRenderList() {
        const pp = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let op = 0; op < this._waitingRenderList.length; op++) {
              const gp = this._waitingRenderList[op],
                Zp = pp.getMeshById(gp);
              Zp && this.renderList.push(Zp)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const pp = this._scene.meshes;
          for (let op = 0; op < pp.length; op++) {
            const gp = pp[op];
            this.renderListPredicate(gp) && this.renderList.push(gp)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(pp, op) {
        const gp = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), gp && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(gp.getViewMatrix(), gp.getProjectionMatrix(!0)), this._scene._activeCamera = gp, this._engine.setViewport(gp.rigParent ? gp.rigParent.viewport : gp.viewport, pp, op)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const pp = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (pp.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), pp._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== pp.activeCamera && pp.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), pp.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gp = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[pp], this.onBeforeRenderObservable.notifyObservers(pp);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(pp);
        else {
          const op = this._prepareRenderingManager(pp),
            gp = this._scene.getOutlineRenderer?.(),
            Zp = gp?.enabled;
          gp && (gp.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(pp), this._renderingManager.render(this.customRenderFunction, op, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(pp), gp && (gp.enabled = Zp)
        }
        op || this.onAfterRenderObservable.notifyObservers(pp), this._engine.currentRenderPassId = gp
      }
      _checkReadiness() {
        const pp = this._scene,
          op = this._engine.currentRenderPassId;
        let gp = !0;
        pp.getViewMatrix() || pp.updateTransformMatrix();
        const Zp = this.options.numPasses;
        for (let Tp = 0; Tp < Zp && gp; Tp++) {
          const op = this.renderList ? this.renderList : pp.frameGraph ? pp.meshes : pp.getActiveMeshes().data,
            zp = this.renderList || pp.frameGraph ? op.length : pp.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Tp], this.onBeforeRenderObservable.notifyObservers(Tp);
          let Op = null,
            Dp = zp;
          this.getCustomRenderList && (Op = this.getCustomRenderList(Tp, op, zp), Op && (Dp = Op.length)), Op || (Op = op), this.options.doNotChangeAspectRatio || pp.updateTransformMatrix(!0);
          for (let pp = 0; pp < Dp && gp; ++pp) {
            const op = Op[pp];
            if (!op.isEnabled() || op.isBlocked || !op.isVisible || !op.Ey) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(op, this.refreshRate, !0)) {
                gp = !1;
                continue
              }
            } else if (!op.isReady(!0)) {
              gp = !1;
              continue
            }
            let Zp = op._edgesRenderer,
              Tp = op.hasThinInstances;
            if (op.jgp) {
              const pp = op.qgp;
              pp.edgesShareWithInstances && pp._edgesRenderer?.isEnabled && (Zp = pp._edgesRenderer, Tp = !0)
            } else op.Cgp && op.edgesShareWithInstances && (Tp = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && Zp?.isEnabled && (Zp.isReady(Tp) || (gp = !1))
          }
          if (this.renderParticles && pp.particlesEnabled) {
            const op = this.particleSystemList || pp.gJ;
            for (const pp of op) pp.isReady() || (gp = !1)
          }
          if (this.renderSprites && pp.spritesEnabled) {
            const op = this.spriteManagerList || pp.spriteManagers;
            if (op)
              for (const Zp of op) pp.activeCamera && 0 === (Zp.layerMask & pp.activeCamera.layerMask) || Zp.isReady && !Zp.isReady() && (gp = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Tp), Zp > 1 && (pp.incrementRenderId(), pp.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = op, gp
      }
      _prepareRenderingManager() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gp = this._scene;
        let Zp, Tp, zp = null;
        const Op = this.renderList ? this.renderList : gp.frameGraph ? gp.meshes : gp.getActiveMeshes().data,
          Dp = this.renderList || gp.frameGraph ? Op.length : gp.getActiveMeshes().length;
        if (this.getCustomRenderList && (zp = this.getCustomRenderList(pp, Op, Dp)), zp) Zp = zp.length, Tp = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !op && !this._engine.isWebGPU) return Op;
          this._defaultRenderListPrepared = !0, zp = Op, Zp = Dp, Tp = !this.renderList || this.forceLayerMaskCheck
        }
        const ap = gp.activeCamera,
          Bp = this.cameraForLOD ?? ap,
          Ip = gp.getBoundingBoxRenderer?.();
        if (gp._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Ip) {
            Ip.reset();
            for (let pp = 0; pp < this._activeBoundingBoxes.length; pp++) {
              const op = this._activeBoundingBoxes.data[pp];
              Ip.renderList.push(op)
            }
          }
          return zp
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Ip && Ip.reset(), this.renderMeshes) {
          const pp = gp.getRenderId(),
            op = gp.getFrameId();
          for (let Op = 0; Op < Zp; Op++) {
            const Zp = zp[Op];
            if (Zp && !Zp.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(Zp, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!Zp.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let zp, Op;
              if (Bp) {
                const pp = Zp._internalAbstractMeshDataInfo._currentLOD.get(Bp);
                pp && pp[1] === op ? zp = pp[0] : (zp = gp.customLODSelector ? gp.customLODSelector(Zp, Bp) : Zp.getLOD(Bp), pp ? (pp[0] = zp, pp[1] = op) : Zp._internalAbstractMeshDataInfo._currentLOD.set(Bp, [zp, op]))
              } else zp = Zp;
              if (!zp) continue;
              if (zp !== Zp && 0 !== zp.billboardMode && zp.computeWorldMatrix(), zp._preActivateForIntermediateRendering(pp), Op = !(!Tp || !ap) && 0 === (Zp.layerMask & ap.layerMask), Zp.isEnabled() && Zp.isVisible && Zp.Ey && !Op) {
                if (this._activeMeshes.push(Zp), zp._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, zp !== Zp && zp._activate(pp, !0), this.enableBoundingBoxRendering && Ip && Ip._preActiveMesh(Zp), Zp._activate(pp, !0) && Zp.Ey.length) {
                  Zp.jgp ? Zp._internalAbstractMeshDataInfo._actAsRegularMesh && (zp = Zp) : zp._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, zp._internalAbstractMeshDataInfo._isActiveIntermediate = !0, gp._prepareSkeleton(zp);
                  for (let pp = 0; pp < zp.Ey.length; pp++) {
                    const op = zp.Ey[pp];
                    this.enableBoundingBoxRendering && Ip && Ip._evaluateSubMesh(Zp, op), this._renderingManager.dispatch(op, zp)
                  }
                }
                Zp._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Ip && op)
          for (let lp = 0; lp < Ip.renderList.length; lp++) {
            const pp = Ip.renderList.data[lp];
            this._activeBoundingBoxes.push(pp)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const pp = this.particleSystemList || gp.gJ;
          for (let op = 0; op < pp.length; op++) {
            const gp = pp[op],
              Zp = gp.emitter;
            gp.isStarted() && Zp && (!Zp.position || Zp.isEnabled()) && this._renderingManager.dispatchParticles(gp)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return zp
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(pp, op, gp, Zp)
      }
      setRenderingAutoClearDepthStencil(pp, op) {
        let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Zp = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(pp, op, gp, Zp), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const pp = new Lp(this.name, this._scene, this.options);
        return this.renderList && (pp.renderList = this.renderList.slice(0)), pp
      }
      dispose() {
        const pp = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          op = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let gp = 0; gp < op; gp++) {
          const op = pp[gp];
          op && void 0 !== op.getMaterialForRenderPass(this.renderPassId) && op.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const gp of this._sceneUBOs) gp.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === Lp.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Lp.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    Lp.REFRESHRATE_RENDER_ONCE = 0, Lp.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Lp.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var kp = gp(42190);
    class Mp extends Sp.d {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(pp) {
        this._objectRenderer.renderListPredicate = pp
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(pp) {
        this._objectRenderer.renderList = pp
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(pp) {
        this._objectRenderer.particleSystemList = pp
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(pp) {
        this._objectRenderer.getCustomRenderList = pp
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(pp) {
        this._objectRenderer.renderParticles = pp
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(pp) {
        this._objectRenderer.renderSprites = pp
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(pp) {
        this._objectRenderer.enableBoundingBoxRendering = pp
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(pp) {
        this._objectRenderer.enableOutlineRendering = pp
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(pp) {
        this._objectRenderer.forceLayerMaskCheck = pp
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(pp) {
        this._objectRenderer.activeCamera = pp
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(pp) {
        this._objectRenderer.cameraForLOD = pp
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(pp) {
        this._objectRenderer.disableImageProcessing = pp
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(pp) {
        this._objectRenderer.customIsReadyFunction = pp
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(pp) {
        this._objectRenderer.customRenderFunction = pp
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(pp) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(pp)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(pp) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(pp)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(pp) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(pp)
      }
      set onClear(pp) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(pp)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(pp) {
        this._objectRenderer._waitingRenderList = pp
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
      setMaterialForRendering(pp, op) {
        this._objectRenderer.setMaterialForRendering(pp, op)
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
      set boundingBoxSize(pp) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(pp)) return;
        this._boundingBoxSize = pp;
        const op = this.rK();
        op && op.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(pp, op, gp) {
        let Zp, zp, Op = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Dp = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ap = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Bp = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Ip = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Sp.d.TRILINEAR_SAMPLINGMODE,
          bp = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          jp = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          qp = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Cp = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          ip = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          Up = arguments.length > 13 ? arguments[13] : void 0,
          rp = arguments.length > 14 ? arguments[14] : void 0,
          dp = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Vp = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Rp = !0,
          Fp = !1;
        if ("object" === typeof Op) {
          const pp = Op;
          Op = !!pp.generateMipMaps, Dp = pp.doNotChangeAspectRatio ?? !0, ap = pp.type ?? 0, Bp = !!pp.isCube, Ip = pp.samplingMode ?? Sp.d.TRILINEAR_SAMPLINGMODE, bp = pp.generateDepthBuffer ?? !0, jp = !!pp.generateStencilBuffer, qp = !!pp.isMulti, Cp = pp.format ?? 5, ip = !!pp.delayAllocation, Up = pp.samples, rp = pp.creationFlags, dp = !!pp.noColorAttachment, Vp = !!pp.useSRGBBuffer, Zp = pp.colorAttachment, Rp = pp.gammaSpace ?? Rp, zp = pp.existingObjectRenderer, Fp = !!pp.enableClusteredLights
        }
        if (super(null, gp, !Op, void 0, Ip, void 0, void 0, void 0, void 0, Cp), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new lp.d, this.onAfterUnbindObservable = new lp.d, this.onClearObservable = new lp.d, this.onResizeObservable = new lp.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Tp.r.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(gp = this.rK())) return;
        const Ap = this.rK().kU();
        this._gammaSpace = Rp, this._coordinatesMode = Sp.d.PROJECTION_MODE, this.name = pp, this.isRenderTarget = !0, this._initialSizeParameter = op, this._dontDisposeObjectRenderer = !!zp, this._processSizeParameter(op), this._objectRenderer = zp ?? new Lp(pp, gp, {
          numPasses: Bp ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Dp,
          enableClusteredLights: Fp
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const pp = this._scene;
          if (!this._disableEngineStages)
            for (const op of pp._beforeRenderTargetClearStage) op.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Ap) : this.skipInitialClear || Ap.clear(this.clearColor ?? pp.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || pp.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const op of pp._beforeRenderTargetDrawStage) op.action(this, this._currentFaceIndex, this._currentLayer);
          Ap._debugPushGroup && Ap._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Ap._debugPopGroup && Ap._debugPopGroup(), !this._disableEngineStages)
            for (const op of this._scene._afterRenderTargetDrawStage) op.action(this, this._currentFaceIndex, this._currentLayer);
          const pp = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const op of this._scene._afterRenderTargetPostProcessStage) op.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = pp), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Ap) : vp.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Ap) : this.skipInitialClear || Ap.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Ap.onResizeObservable.add((() => {})), this._generateMipMaps = !!Op, this._doNotChangeAspectRatio = Dp, qp || (this._renderTargetOptions = {
          generateMipMaps: Op,
          type: ap,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: bp,
          generateStencilBuffer: jp,
          samples: Up,
          creationFlags: rp,
          noColorAttachment: dp,
          useSRGBBuffer: Vp,
          colorAttachment: Zp,
          label: this.name
        }, this.samplingMode === Sp.d.NEAREST_SAMPLINGMODE && (this.wrapU = Sp.d.CLAMP_ADDRESSMODE, this.wrapV = Sp.d.CLAMP_ADDRESSMODE), ip || (Bp ? (this._renderTarget = gp.kU().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Sp.d.INVCUBIC_MODE, this._textureMatrix = Tp.c.Identity()) : this._renderTarget = gp.kU().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== Up && (this.samples = Up)))
      }
      createDepthStencilTexture() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          zp = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(pp, op, gp, Zp, Tp, zp)
      }
      _processSizeParameter(pp) {
        if (pp.ratio) {
          this._sizeRatio = pp.ratio;
          const op = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(op.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(op.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = pp
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(pp) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(pp))
      }
      addPostProcess(pp) {
        if (!this._postProcessManager) {
          const pp = this.rK();
          if (!pp) return;
          this._postProcessManager = new Rp.d(pp), this._postProcesses = new Array
        }
        this._postProcesses.push(pp), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (pp)
            for (const pp of this._postProcesses) pp.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(pp) {
        if (!this._postProcesses) return;
        const op = this._postProcesses.indexOf(pp); - 1 !== op && (this._postProcesses.splice(op, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(pp) {
        this._objectRenderer.refreshRate = pp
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
        const pp = this._size.layers;
        if (pp) return pp;
        const op = this._size.depth;
        return op || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(pp) {
        const op = Math.max(1, this.getRenderSize() * pp);
        this.resize(op)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(pp) {
        const op = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const gp = this.rK();
        gp && (this._processSizeParameter(pp), this._renderTarget = op ? gp.kU().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : gp.kU().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(pp, op)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => gp(55187))).then((pp => this._dumpTools = pp))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const pp = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), pp
      }
      _render() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gp = this.rK();
        if (!gp) return;
        void 0 !== this.useCameraPostProcesses && (pp = this.useCameraPostProcesses);
        const Zp = gp.kU();
        if (Zp._debugPushGroup && Zp._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Tp = 0; Tp < 6; Tp++) this._renderToTarget(Tp, pp, op), gp.incrementRenderId(), gp.resetCachedMaterial();
          else this._renderToTarget(0, pp, op);
        else
          for (let Tp = 0; Tp < this.getRenderLayers(); Tp++) this._renderToTarget(0, pp, op, Tp), gp.incrementRenderId(), gp.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), Zp._debugPopGroup && Zp._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(pp, op) {
        const gp = pp * op,
          Tp = (0, Zp.k)(gp + 16384 / (128 + gp));
        return Math.min((0, Zp.b)(pp), Tp)
      }
      _bindFrameBuffer() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gp = this.rK();
        if (!gp) return;
        const Zp = gp.kU();
        this._renderTarget && Zp.bindFramebuffer(this._renderTarget, this.isCube ? pp : void 0, void 0, void 0, this.ignoreCameraViewport, 0, op)
      }
      _unbindFrameBuffer(pp, op) {
        this._renderTarget && pp.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(op)
        }))
      }
      _prepareFrame(pp, op, gp, Zp) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(op, gp) : Zp && pp.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(op, gp)
      }
      _renderToTarget(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Tp = this.rK();
        if (!Tp) return;
        const zp = Tp.kU();
        this._currentFaceIndex = pp, this._currentLayer = Zp, this._currentUseCameraPostProcess = op, this._currentDumpForDebug = gp, this._prepareFrame(Tp, pp, Zp, op), this._objectRenderer.render(pp + Zp, !0), this._unbindFrameBuffer(zp, pp), this._texture && this.isCube && 5 === pp && zp.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(pp, op, gp, Zp)
      }
      setRenderingAutoClearDepthStencil(pp, op) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(pp, op)
      }
      clone() {
        const pp = this.getSize(),
          op = new Mp(this.name, pp, this.rK(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return op.hasAlpha = this.hasAlpha, op.level = this.level, op.coordinatesMode = this.coordinatesMode, this.renderList && (op.renderList = this.renderList.slice(0)), op
      }
      serialize() {
        if (!this.name) return null;
        const pp = super.serialize();
        if (pp.renderTargetSize = this.getRenderSize(), pp.renderList = [], this.renderList)
          for (let op = 0; op < this.renderList.length; op++) pp.renderList.push(this.renderList[op].id);
        return pp
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.rK().kU().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const pp = this.rK();
        if (!pp) return;
        let op = pp.customRenderTargets.indexOf(this);
        op >= 0 && pp.customRenderTargets.splice(op, 1);
        for (const gp of pp.cameras) op = gp.customRenderTargets.indexOf(this), op >= 0 && gp.customRenderTargets.splice(op, 1);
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
    Mp.REFRESHRATE_RENDER_ONCE = Lp.REFRESHRATE_RENDER_ONCE, Mp.REFRESHRATE_RENDER_ONEVERYFRAME = Lp.REFRESHRATE_RENDER_ONEVERYFRAME, Mp.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Lp.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Mp.prototype, "noPrePassRenderer") || Object.defineProperty(Mp.prototype, "noPrePassRenderer", (0, kp.d)("RenderTargetTexture", "noPrePassRenderer"));
    var np = gp(42145);
    class Xp extends Up.f {
      _gatherImports(pp, op) {
        pp ? (this._webGPUReady = !0, op.push(Promise.all([gp.e(402).then((() => gp(66126)))]))) : op.push(Promise.all([gp.e(403).then((() => gp(66128)))])), super._gatherImports(pp, op)
      }
      constructor(pp) {
        let op = arguments.length > 2 ? arguments[2] : void 0;
        const gp = {
          name: pp,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || np.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Xp.FragmentUrl,
          ...op
        };
        gp.engine || (gp.engine = np.c.LastCreatedEngine), super(gp)
      }
    }
    Xp.FragmentUrl = "pass";
    class mp extends Up.f {
      _gatherImports(pp, op) {
        pp ? (this._webGPUReady = !0, op.push(Promise.all([gp.e(404).then((() => gp(66136)))]))) : op.push(Promise.all([gp.e(405).then((() => gp(66143)))])), super._gatherImports(pp, op)
      }
      constructor(pp) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: pp,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || np.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: mp.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(pp) {
        if (!(pp < 0 || pp > 5)) switch (this._face = pp, this._face) {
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
    mp.FragmentUrl = "passCube";
    (() => {
      var pp;
      let op, gp = rp,
        Zp = [];
      pp = class extends gp {
        get face() {
          return this._effectWrapper.face
        }
        set face(pp) {
          this._effectWrapper.face = pp
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(pp, op) {
          let gp = arguments.length > 4 ? arguments[4] : void 0;
          const Tp = {
            size: "number" === typeof op ? op : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: gp,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...op
          };
          super(pp, Xp.FragmentUrl, {
            effectWrapper: "number" !== typeof op && op.effectWrapper ? void 0 : new mp(pp, gp, Tp),
            ...Tp
          }), (0, Bp.n)(this, Zp)
        }
        static _Parse(op, gp, Zp, Tp) {
          return qp.d.Parse((() => new pp(op.name, op.options, gp, op.renderTargetSamplingMode, op._engine, op.reusable)), op, Zp, Tp)
        }
      }, (() => {
        const Tp = "function" === typeof Symbol && Symbol.metadata ? Object.create(gp[Symbol.metadata] ?? null) : void 0;
        op = [(0, jp.J)()], (0, Bp.j)(pp, null, op, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: pp => "face" in pp,
            get: pp => pp.face
          },
          metadata: Tp
        }, null, Zp), Tp && Object.defineProperty(pp, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Tp
        })
      })()
    })();
    var Wp = gp(42419);
    Wp.m, Wp.e;
    gp(55187);
    var cp = gp(42417);
    const Gp = "image/png",
      wp = [134, 22, 135, 150, 246, 214, 150, 54];

    function Pp(pp) {
      const op = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
      let gp = 0;
      for (let Op = 0; Op < wp.length; Op++)
        if (op.getUint8(gp++) !== wp[Op]) return vp.c.Error("Not a babylon environment map"), null;
      let Zp, Tp = "";
      for (; Zp = op.getUint8(gp++);) Tp += String.fromCharCode(Zp);
      let zp = JSON.parse(Tp);
      return zp = Hp(zp), zp.binaryDataPosition = gp, zp.specular && (zp.specular.lodGenerationScale = zp.specular.lodGenerationScale || .8), zp
    }

    function Hp(pp) {
      if (pp.version > 2) throw new Error(`Unsupported babylon environment map version "${pp.version}". Latest supported version is "2".`);
      return 2 === pp.version ? pp : pp = {
        ...pp,
        version: 2,
        imageType: Gp
      }
    }

    function Yp(pp, op) {
      const gp = (op = Hp(op)).specular;
      let Zp = Math.log2(op.width);
      if (Zp = Math.round(Zp) + 1, gp.mipmaps.length !== 6 * Zp) throw new Error(`Unsupported specular mipmaps number "${gp.mipmaps.length}"`);
      const Tp = new Array(Zp);
      for (let zp = 0; zp < Zp; zp++) {
        Tp[zp] = new Array(6);
        for (let Zp = 0; Zp < 6; Zp++) {
          const Op = gp.mipmaps[6 * zp + Zp];
          Tp[zp][Zp] = new Uint8Array(pp.buffer, pp.byteOffset + op.binaryDataPosition + Op.position, Op.length)
        }
      }
      return Tp
    }

    function xp(pp, op) {
      op = Hp(op);
      const gp = new Array(6),
        Zp = op.irradiance?.irradianceTexture;
      if (Zp) {
        if (6 !== Zp.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Zp.faces.length}"`);
        for (let Tp = 0; Tp < 6; Tp++) {
          const zp = Zp.faces[Tp];
          gp[Tp] = new Uint8Array(pp.buffer, pp.byteOffset + op.binaryDataPosition + zp.position, zp.length)
        }
      }
      return gp
    }

    function Qp(pp, op, gp) {
      const Zp = (gp = Hp(gp)).specular;
      if (!Zp) return Promise.resolve([]);
      pp._lodGenerationScale = Zp.lodGenerationScale;
      const zp = [],
        Op = Yp(op, gp);
      zp.push(hp(pp, Op, gp.imageType));
      const Dp = gp.irradiance?.irradianceTexture;
      if (Dp) {
        const Zp = xp(op, gp);
        let Op = null;
        gp.irradiance?.irradianceTexture?.dominantDirection && (Op = Tp.r.FromArray(gp.irradiance.irradianceTexture.dominantDirection)), zp.push(tp(pp, Zp, Dp.size, gp.imageType, Op))
      }
      return Promise.all(zp)
    }
    async function Ep(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip) {
      return await new Promise(((lp, bp) => {
        if (gp) {
          const gp = op.createTexture(null, !0, !0, null, 1, null, (pp => {
            bp(pp)
          }), pp);
          Zp?.onEffectCreatedObservable.addOnce((Dp => {
            Dp.executeWhenCompiled((() => {
              Zp.externalTextureSamplerBinding = !0, Zp.onApply = Zp => {
                Zp._bindTexture("textureSampler", gp), Zp.setFloat2("scale", 1, op._features.needsInvertingBitmap && pp instanceof ImageBitmap ? -1 : 1)
              }, op.scenes.length && (op.scenes[0].postProcessManager.directRender([Zp], Bp, !0, zp, Op), op.restoreDefaultFramebuffer(), gp.dispose(), URL.revokeObjectURL(Tp), lp())
            }))
          }))
        } else {
          if (op._uploadImageToTexture(Ip, pp, zp, Op), Dp) {
            const gp = ap[Op];
            gp && op._uploadImageToTexture(gp._texture, pp, zp, 0)
          }
          lp()
        }
      }))
    }
    async function hp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gp;
      const Zp = pp.kU();
      pp.format = 5, pp.type = 0, pp.generateMipMaps = !0, pp._cachedAnisotropicFilteringLevel = null, Zp.updateTextureSamplingMode(3, pp), await ep(pp, op, !0, gp), pp.isReady = !0
    }
    async function tp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Gp,
        Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const zp = pp.kU(),
        Op = new Dp.d(zp, 5),
        Bp = new ap.c(zp, Op);
      pp._irradianceTexture = Bp, Bp._dominantDirection = Tp, Op.isCube = !0, Op.format = 5, Op.type = 0, Op.generateMipMaps = !0, Op._cachedAnisotropicFilteringLevel = null, Op.generateMipMaps = !0, Op.width = gp, Op.height = gp, zp.updateTextureSamplingMode(3, Op), await ep(Op, [op], !1, Zp), zp.generateMipMapsForCubemap(Op), Op.isReady = !0
    }
    async function ep(pp, op, Tp) {
      let Op = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Gp;
      if (!(0, Zp.e)(pp.width)) throw new Error("Texture size must be a power of two");
      const Bp = (0, zp.i)(pp.width) + 1,
        Ip = pp.kU();
      let lp = !1,
        bp = !1,
        jp = null,
        qp = null,
        Cp = null;
      const ip = Ip.getCaps();
      ip.textureLOD ? Ip._features.supportRenderAndCopyToLodForFloatTextures ? ip.textureHalfFloatRender && ip.textureHalfFloatLinearFiltering ? (lp = !0, pp.type = 2) : ip.textureFloatRender && ip.textureFloatLinearFiltering && (lp = !0, pp.type = 1) : lp = !1 : (lp = !1, bp = Tp);
      let Up = 0;
      if (lp) Ip.isWebGPU ? (Up = 1, await gp.e(383).then((() => gp(66066)))) : await gp.e(373).then((() => gp(66075))), jp = new rp("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Ip, !1, void 0, pp.type, void 0, null, !1, void 0, Up), pp._isRGBD = !1, pp.invertY = !1, qp = Ip.createRenderTargetCubeTexture(pp.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: pp.type,
        format: 5
      });
      else if (pp._isRGBD = !0, pp.invertY = !0, bp) {
        const op = 3;
        Cp = {};
        const gp = pp._lodGenerationScale,
          Zp = pp._lodGenerationOffset;
        for (let Tp = 0; Tp < op; Tp++) {
          const zp = (Bp - 1) * gp + Zp,
            Op = Zp + (zp - Zp) * (1 - Tp / (op - 1)),
            lp = Math.round(Math.min(Math.max(Op, 0), zp)),
            bp = new Dp.d(Ip, 2);
          bp.isCube = !0, bp.invertY = !0, bp.generateMipMaps = !1, Ip.updateTextureSamplingMode(2, bp);
          const jp = new ap.c(null);
          switch (jp._isCube = !0, jp._texture = bp, Cp[lp] = jp, Tp) {
            case 0:
              pp._lodTextureLow = jp;
              break;
            case 1:
              pp._lodTextureMid = jp;
              break;
            case 2:
              pp._lodTextureHigh = jp
          }
        }
      }
      const dp = [];
      for (let gp = 0; gp < op.length; gp++)
        for (let Zp = 0; Zp < 6; Zp++) {
          const Tp = op[gp][Zp],
            zp = (0, cp.j)(Tp),
            Dp = new Blob([zp], {
              type: Op
            }),
            ap = URL.createObjectURL(Dp);
          let Bp;
          if (Ip._features.forceBitmapOverHTMLImageElement) Bp = Ip.createImageBitmap(Dp, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async op => await Ep(op, Ip, lp, jp, ap, Zp, gp, bp, Cp, qp, pp)));
          else {
            const op = new Image;
            op.src = ap, Bp = new Promise(((Tp, zp) => {
              op.onload = () => {
                Ep(op, Ip, lp, jp, ap, Zp, gp, bp, Cp, qp, pp).then((() => Tp())).catch((pp => {
                  zp(pp)
                }))
              }, op.onerror = pp => {
                zp(pp)
              }
            }))
          }
          dp.push(Bp)
        }
      if (await Promise.all(dp), op.length < Bp) {
        let gp;
        const Zp = Math.pow(2, Bp - 1 - op.length),
          Tp = Zp * Zp * 4;
        switch (pp.type) {
          case 0:
            gp = new Uint8Array(Tp);
            break;
          case 2:
            gp = new Uint16Array(Tp);
            break;
          case 1:
            gp = new Float32Array(Tp)
        }
        for (let zp = op.length; zp < Bp; zp++)
          for (let op = 0; op < 6; op++) Ip._uploadArrayBufferViewToTexture(qp?.texture || pp, gp, op, zp)
      }
      if (qp) {
        const op = pp._irradianceTexture;
        pp._irradianceTexture = null, Ip._releaseTexture(pp), qp._swapAndDie(pp), pp._irradianceTexture = op
      }
      jp && jp.dispose(), bp && (pp._lodTextureHigh && pp._lodTextureHigh._texture && (pp._lodTextureHigh._texture.isReady = !0), pp._lodTextureMid && pp._lodTextureMid._texture && (pp._lodTextureMid._texture.isReady = !0), pp._lodTextureLow && pp._lodTextureLow._texture && (pp._lodTextureLow._texture.isReady = !0))
    }

    function fp(pp, op) {
      const gp = (op = Hp(op)).irradiance;
      if (!gp) return;
      const Zp = new Op.f;
      Tp.r.FromArrayToRef(gp.x, 0, Zp.x), Tp.r.FromArrayToRef(gp.y, 0, Zp.y), Tp.r.FromArrayToRef(gp.z, 0, Zp.z), Tp.r.FromArrayToRef(gp.xx, 0, Zp.xx), Tp.r.FromArrayToRef(gp.yy, 0, Zp.yy), Tp.r.FromArrayToRef(gp.zz, 0, Zp.zz), Tp.r.FromArrayToRef(gp.yz, 0, Zp.yz), Tp.r.FromArrayToRef(gp.zx, 0, Zp.zx), Tp.r.FromArrayToRef(gp.xy, 0, Zp.xy), pp._sphericalPolynomial = Zp
    }
    var Kp = gp(55154);
    let Np = !1;
    class po {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(pp, op, gp, Zp, Tp) {
        if (Array.isArray(pp)) return;
        const zp = Pp(pp);
        if (zp) {
          op.width = zp.width, op.height = zp.width;
          try {
            Np || (Np = !0, ap.c.prototype._sphericalPolynomialTargetSize = 0, ap.c.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(ap.c.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Kp.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((pp => {
                    this._texture._sphericalPolynomial = pp, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(pp) {
                this._texture && (this._texture._sphericalPolynomial = pp)
              },
              enumerable: !0,
              configurable: !0
            })), fp(op, zp), Qp(op, pp, zp).then((() => {
              op.isReady = !0, op.onLoadedObservable.notifyObservers(op), op.onLoadedObservable.clear(), Zp && Zp()
            }), (pp => {
              Tp?.("Can not upload environment levels", pp)
            }))
          } catch (Op) {
            Tp?.("Can not upload environment file", Op)
          }
        } else Tp && Tp("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55185: (pp, op, gp) => {
    gp.d(op, {
      e: () => Bp,
      f: () => Ip
    });
    var Zp = gp(42482),
      Tp = gp(42586),
      zp = gp(42143),
      Op = gp(42153),
      Dp = gp(42693);
    const ap = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Bp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ap;
        this._fullscreenViewport = new Tp.c(0, 0, 1, 1);
        const gp = op.positions ?? ap.positions,
          zp = op.indices ?? ap.indices;
        this.engine = pp, this._vertexBuffers = {
          [Zp.i.PositionKind]: new Zp.i(pp, gp, Zp.i.PositionKind, !1, !1, 2)
        }, this._indexBuffer = pp.createIndexBuffer(zp), this._indexBufferLength = zp.length, this._onContextRestoredObserver = pp.Ugp.add((() => {
          this._indexBuffer = pp.createIndexBuffer(zp);
          for (const pp in this._vertexBuffers) {
            this._vertexBuffers[pp]._rebuild()
          }
        }))
      }
      setViewport() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(pp)
      }
      bindBuffers(pp) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, pp)
      }
      applyEffectWrapper(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = op, this.engine.stencilState.stencilTest = gp, this.engine.enableEffect(pp.drawWrapper), this.bindBuffers(pp.effect), pp.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(pp) {
        return void 0 !== pp.renderTarget
      }
      render(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!pp.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const gp = null === op ? null : this._isRenderTargetTexture(op) ? op.renderTarget : op;
        gp && this.engine.bindFramebuffer(gp), this.applyEffectWrapper(pp), this.draw(), gp && this.engine.unBindFramebuffer(gp), this.restoreStates()
      }
      dispose() {
        const pp = this._vertexBuffers[Zp.i.PositionKind];
        pp && (pp.dispose(), delete this._vertexBuffers[Zp.i.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.Ugp.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Ip {
      static RegisterShaderCodeProcessing(pp, op) {
        op ? Ip._CustomShaderCodeProcessing[pp ?? ""] = op : delete Ip._CustomShaderCodeProcessing[pp ?? ""]
      }
      static _GetShaderCodeProcessing(pp) {
        return Ip._CustomShaderCodeProcessing[pp] ?? Ip._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(pp) {
        this.options.name = pp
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
      set effect(pp) {
        this._drawWrapper.effect = pp
      }
      constructor(pp) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new zp.d(void 0, !0), this.onApplyObservable = new zp.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...pp,
          name: pp.name || "effectWrapper",
          engine: pp.engine,
          uniforms: pp.uniforms || pp.uniformNames || [],
          uniformNames: void 0,
          samplers: pp.samplers || pp.samplerNames || [],
          samplerNames: void 0,
          attributeNames: pp.attributeNames || ["position"],
          uniformBuffers: pp.uniformBuffers || [],
          defines: pp.defines || "",
          useShaderStore: pp.useShaderStore || !1,
          vertexUrl: pp.vertexUrl || pp.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: pp.fragmentShader || "pass",
          indexParameters: pp.indexParameters,
          blockCompilation: pp.blockCompilation || !1,
          shaderLanguage: pp.shaderLanguage || 0,
          onCompiled: pp.onCompiled || void 0,
          extraInitializations: pp.extraInitializations || void 0,
          extraInitializationsAsync: pp.extraInitializationsAsync || void 0,
          useAsPostProcess: pp.useAsPostProcess ?? !1,
          allowEmptySourceTexture: pp.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), pp.vertexUrl || pp.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.Ugp.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Dp.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const op = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, op, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Zp = arguments.length > 2 ? arguments[2] : void 0,
          Tp = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Tp && this._importPromises.push(...Tp);
        const zp = this.options.engine.isWebGPU && !Ip.ForceGLSL;
        this._gatherImports(zp, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(zp && this._webGPUReady ? gp.e(394).then((() => gp(66079))) : gp.e(395).then((() => gp(66083)))), void 0 !== Zp && Zp(zp, this._importPromises), zp && this._webGPUReady && (this.options.shaderLanguage = 1), pp || this.updateEffect(op)
      }
      updateEffect() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zp = arguments.length > 3 ? arguments[3] : void 0,
          Tp = arguments.length > 4 ? arguments[4] : void 0,
          zp = arguments.length > 5 ? arguments[5] : void 0,
          Dp = arguments.length > 6 ? arguments[6] : void 0,
          ap = arguments.length > 7 ? arguments[7] : void 0;
        const Bp = Ip._GetShaderCodeProcessing(this.name);
        if (Bp?.defineCustomBindings) {
          const Zp = op?.slice() ?? [];
          Zp.push(...this.options.uniforms);
          const Tp = gp?.slice() ?? [];
          Tp.push(...this.options.samplers), pp = Bp.defineCustomBindings(this.name, pp, Zp, Tp), op = Zp, gp = Tp
        }
        this.options.defines = pp || "";
        const lp = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let bp;
        bp = this.options.extraInitializationsAsync ? async () => {
          await (lp?.()), await this.options.extraInitializationsAsync()
        }: lp, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Dp ?? this._shaderPath.vertex,
          fragment: ap ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: op || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: gp || this.options.samplers,
          defines: null !== pp ? pp : "",
          fallbacks: null,
          onCompiled: Tp ?? this.options.onCompiled,
          onError: zp ?? null,
          indexParameters: Zp || this.options.indexParameters,
          processCodeAfterIncludes: Bp?.processCodeAfterIncludes ? (pp, op) => Bp.processCodeAfterIncludes(this.name, pp, op) : null,
          processFinalCode: Bp?.processFinalCode ? (pp, op) => Bp.processFinalCode(this.name, pp, op) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: bp
        }, this.options.engine) : this._drawWrapper.effect = new Op.c(this._shaderPath, this.options.attributeNames, op || this.options.uniforms, gp || this.options.samplerNames, this.options.engine, pp, void 0, Tp || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, bp), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !pp && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Ip._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.kU().Ugp.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Ip.ForceGLSL = !1, Ip._CustomShaderCodeProcessing = {}
  },
  55154: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp
    });
    var Zp = gp(42311),
      Tp = gp(42337),
      zp = gp(42304),
      Op = gp(42319),
      Dp = gp(42390);
    class ap {
      constructor(pp, op, gp, Zp) {
        this.name = pp, this.worldAxisForNormal = op, this.worldAxisForFileX = gp, this.worldAxisForFileY = Zp
      }
    }
    class Bp {
      static _NearestPow2Floor(pp) {
        return pp <= 1 ? 1 : 1 << Math.floor(Math.log2(pp))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(pp) {
        if (!pp.isCube) return null;
        pp.rK()?.kU().flushFramebuffer();
        const op = pp.getSize().width,
          gp = pp._sphericalPolynomialTargetSize,
          Zp = gp > 0 ? this._NearestPow2Floor(gp) : 0,
          Tp = !pp.noMipmap && !0 === pp._texture?.generateMipMaps,
          zp = Zp > 0 && Zp < op && Tp,
          Op = zp ? Math.max(0, Math.round(Math.log2(op / Zp))) : 0,
          Dp = zp ? Math.max(1, Math.floor(op / Math.pow(2, Op))) : op,
          ap = pp.readPixels(0, Op, void 0, !1),
          Bp = pp.readPixels(1, Op, void 0, !1);
        let Ip, lp;
        pp.isRenderTarget ? (Ip = pp.readPixels(3, Op, void 0, !1), lp = pp.readPixels(2, Op, void 0, !1)) : (Ip = pp.readPixels(2, Op, void 0, !1), lp = pp.readPixels(3, Op, void 0, !1));
        const bp = pp.readPixels(4, Op, void 0, !1),
          jp = pp.readPixels(5, Op, void 0, !1),
          qp = pp.gammaSpace,
          Cp = Zp > 0 && Zp < op && !zp;
        return new Promise((pp => {
          Promise.all([Bp, ap, Ip, lp, bp, jp]).then((gp => {
            let [Tp, zp, Op, ap, Bp, Ip] = gp, lp = Dp;
            if (Cp) {
              const pp = 4;
              Tp = this._DownsampleFace(Tp, op, Zp, pp), zp = this._DownsampleFace(zp, op, Zp, pp), Op = this._DownsampleFace(Op, op, Zp, pp), ap = this._DownsampleFace(ap, op, Zp, pp), Bp = this._DownsampleFace(Bp, op, Zp, pp), Ip = this._DownsampleFace(Ip, op, Zp, pp), lp = Zp
            }
            const bp = {
              size: lp,
              right: zp,
              left: Tp,
              up: Op,
              down: ap,
              front: Bp,
              back: Ip,
              format: 5,
              type: Tp instanceof Float32Array ? 1 : 0,
              gammaSpace: qp
            };
            pp(this.ConvertCubeMapToSphericalPolynomial(bp))
          }))
        }))
      }
      static _AreaElement(pp, op) {
        return Math.atan2(pp * op, Math.sqrt(pp * pp + op * op + 1))
      }
      static _DownsampleFace(pp, op, gp, Zp) {
        const Tp = pp instanceof Float32Array ? pp : Float32Array.from(pp),
          zp = gp * gp * Zp,
          Op = new Float32Array(zp),
          Dp = op / gp,
          ap = 1 / (Dp * Dp);
        for (let Ip = 0; Ip < gp; Ip++) {
          const pp = Math.floor(Ip * Dp),
            zp = Math.floor((Ip + 1) * Dp);
          for (let Bp = 0; Bp < gp; Bp++) {
            const lp = Math.floor(Bp * Dp),
              bp = Math.floor((Bp + 1) * Dp),
              jp = (Ip * gp + Bp) * Zp;
            for (let gp = 0; gp < Zp; gp++) {
              let Dp = 0;
              for (let Op = pp; Op < zp; Op++)
                for (let pp = lp; pp < bp; pp++) Dp += Tp[(Op * op + pp) * Zp + gp];
              Op[jp + gp] = Dp * ap
            }
          }
        }
        if (pp instanceof Float32Array) return Op;
        const Bp = new(0, pp.constructor)(zp);
        for (let Ip = 0; Ip < zp; Ip++) Bp[Ip] = Op[Ip] + .5 | 0;
        return Bp
      }
      static ConvertCubeMapToSphericalPolynomial(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gp = op > 0 ? this._NearestPow2Floor(op) : 0;
        if (gp > 0 && pp.size > gp) {
          const op = 5 === pp.format ? 4 : 3,
            Zp = ["right", "left", "up", "down", "front", "back"],
            Tp = {};
          for (const zp of Zp) Tp[zp] = this._DownsampleFace(pp[zp], pp.size, gp, op);
          pp = {
            ...pp,
            ...Tp,
            size: gp
          }
        }
        const Zp = new zp.e;
        let ap = 0;
        const Bp = 2 / pp.size,
          Ip = Bp,
          lp = .5 * Bp,
          bp = lp - 1;
        for (let zp = 0; zp < 6; zp++) {
          const op = this._FileFaces[zp],
            gp = pp[op.name];
          let jp = bp;
          const qp = 5 === pp.format ? 4 : 3;
          for (let zp = 0; zp < pp.size; zp++) {
            let Cp = bp;
            for (let Ip = 0; Ip < pp.size; Ip++) {
              const bp = op.worldAxisForFileX.scale(Cp).add(op.worldAxisForFileY.scale(jp)).add(op.worldAxisForNormal);
              bp.normalize();
              const ip = this._AreaElement(Cp - lp, jp - lp) - this._AreaElement(Cp - lp, jp + lp) - this._AreaElement(Cp + lp, jp - lp) + this._AreaElement(Cp + lp, jp + lp);
              let Up = gp[zp * pp.size * qp + Ip * qp + 0],
                rp = gp[zp * pp.size * qp + Ip * qp + 1],
                dp = gp[zp * pp.size * qp + Ip * qp + 2];
              isNaN(Up) && (Up = 0), isNaN(rp) && (rp = 0), isNaN(dp) && (dp = 0), 0 === pp.type && (Up /= 255, rp /= 255, dp /= 255), pp.gammaSpace && (Up = Math.pow((0, Tp.d)(Up), Op.h), rp = Math.pow((0, Tp.d)(rp), Op.h), dp = Math.pow((0, Tp.d)(dp), Op.h));
              const Vp = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const pp = Math.max(Up, rp, dp);
                if (pp > Vp) {
                  const op = Vp / pp;
                  Up *= op, rp *= op, dp *= op
                }
              } else Up = (0, Tp.d)(Up, 0, Vp), rp = (0, Tp.d)(rp, 0, Vp), dp = (0, Tp.d)(dp, 0, Vp);
              const vp = new Dp.b(Up, rp, dp);
              Zp.addLight(bp, vp, ip), ap += ip, Cp += Bp
            }
            jp += Ip
          }
        }
        const jp = 6 * (4 * Math.PI) / 6 / ap;
        return Zp.scaleInPlace(jp), Zp.convertIncidentRadianceToIrradiance(), Zp.convertIrradianceToLambertianRadiance(), zp.f.FromHarmonics(Zp)
      }
    }
    Bp._FileFaces = [new ap("right", new Zp.r(1, 0, 0), new Zp.r(0, 0, -1), new Zp.r(0, -1, 0)), new ap("left", new Zp.r(-1, 0, 0), new Zp.r(0, 0, 1), new Zp.r(0, -1, 0)), new ap("up", new Zp.r(0, 1, 0), new Zp.r(1, 0, 0), new Zp.r(0, 0, 1)), new ap("down", new Zp.r(0, -1, 0), new Zp.r(1, 0, 0), new Zp.r(0, 0, -1)), new ap("front", new Zp.r(0, 0, 1), new Zp.r(1, 0, 0), new Zp.r(0, -1, 0)), new ap("back", new Zp.r(0, 0, -1), new Zp.r(-1, 0, 0), new Zp.r(0, -1, 0))], Bp.MAX_HDRI_VALUE = 4096, Bp.PRESERVE_CLAMPED_COLORS = !1
  },
  55187: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      Dispose: () => rp,
      DumpData: () => Up,
      DumpDataAsync: () => ip,
      DumpFramebuffer: () => Cp,
      DumpTools: () => dp,
      EncodeImageAsync: () => qp,
      RegisterDumpTools: () => vp
    });
    var Zp = gp(42356),
      Tp = gp(55185),
      zp = gp(42436),
      Op = gp(42337),
      Dp = gp(42145),
      ap = gp(42162),
      Bp = gp(42413),
      Ip = gp(42358);
    let lp = null;
    async function bp() {
      return lp || (lp = async function() {
        const pp = Dp.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        pp instanceof OffscreenCanvas && ap.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: op
        } = await Promise.resolve().then((() => gp(42148)));
        if (!op.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const Zp = new op(pp, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Dp.c.Instances.pop(), Dp.c.OnEnginesDisposedObservable.add((pp => {
          Zp && pp !== Zp && !Zp.Kx && 0 === Dp.c.Instances.length && rp()
        })), Zp.getCaps().parallelShaderCompile = void 0;
        const zp = new Tp.e(Zp),
          {
            passPixelShader: Op
          } = await gp.e(403).then((() => gp(66128))),
          Bp = new Tp.f({
            engine: Zp,
            name: Op.name,
            fragmentShader: Op.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: pp,
          dumpEngine: {
            engine: Zp,
            renderer: zp,
            wrapper: Bp
          }
        }
      }()), await lp
    }
    let jp = (() => {
      var pp;
      let op, gp = [];
      return pp = class {
        static async EncodeImageAsync(pp, op, gp, Zp, Tp, Op) {
          const Dp = await bp(),
            ap = Dp.dumpEngine;
          ap.engine.setSize(op, gp, !0);
          const Bp = ap.engine.createRawTexture(pp, op, gp, 5, !1, !Tp, 1);
          return ap.renderer.setViewport(), ap.renderer.applyEffectWrapper(ap.wrapper), ap.wrapper.effect._bindTexture("textureSampler", Bp), ap.renderer.draw(), Bp.dispose(), await new Promise(((pp, op) => {
            zp.f.ToBlob(Dp.canvas, (gp => {
              gp ? pp(gp) : op(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), Zp, Op)
          }))
        }
      }, (() => {
        const Tp = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        op = [Ip.h], (0, Zp.j)(pp, null, op, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: pp => "EncodeImageAsync" in pp,
            get: pp => pp.EncodeImageAsync
          },
          metadata: Tp
        }, null, gp), Tp && Object.defineProperty(pp, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Tp
        }), (0, Zp.n)(pp, gp)
      })(), pp
    })();
    const qp = jp.EncodeImageAsync;
    async function Cp(pp, op, gp, Zp) {
      let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        zp = arguments.length > 5 ? arguments[5] : void 0,
        Op = arguments.length > 6 ? arguments[6] : void 0;
      const Dp = await gp.readPixels(0, 0, pp, op);
      Up(pp, op, new Uint8Array(Dp.buffer), Zp, Tp, zp, !0, void 0, Op)
    }
    async function ip(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Tp = arguments.length > 4 ? arguments[4] : void 0,
        Dp = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ip = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        lp = arguments.length > 7 ? arguments[7] : void 0;
      if (gp instanceof Float32Array) {
        const pp = new Uint8Array(gp.length);
        let op = gp.length;
        for (; op--;) {
          const Zp = gp[op];
          pp[op] = Math.round(255 * (0, Op.d)(Zp))
        }
        gp = pp
      }
      const bp = await jp.EncodeImageAsync(gp, pp, op, Zp, Dp, lp);
      void 0 !== Tp && zp.f.DownloadBlob(bp, Tp), bp.type !== Zp && ap.c.Warn(`DumpData: The requested mimeType '${Zp}' is not supported. The result has mimeType '${bp.type}' instead.`);
      const qp = await bp.arrayBuffer();
      return Ip ? qp : `data:${Zp};base64,${(0,Bp.h)(qp)}`
    }

    function Up(pp, op, gp, Zp) {
      let Tp = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Tp || Zp || (Tp = ""), ip(pp, op, gp, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Tp, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((pp => {
        Zp && Zp(pp)
      }))
    }

    function rp() {
      lp && (lp?.then((pp => {
        pp.canvas instanceof HTMLCanvasElement && pp.canvas.remove(), pp.dumpEngine && (pp.dumpEngine.engine.dispose(), pp.dumpEngine.renderer.dispose(), pp.dumpEngine.wrapper.dispose())
      })), lp = null)
    }
    const dp = {
      DumpData: Up,
      DumpDataAsync: ip,
      DumpFramebuffer: Cp,
      Dispose: rp
    };
    let Vp = !1;

    function vp() {
      if (Vp) return;
      Vp = !0;
      zp.f.DumpData = Up, zp.f.DumpDataAsync = ip, zp.f.DumpFramebuffer = Cp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);