export const id = 330;
export const ids = [330];
export const modules = {
  44935: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    let us = !1
  },
  44504: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => qs
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(41119),
      Es = Gs(41092),
      Ks = Gs(41116),
      bs = Gs(41901),
      os = Gs(44526);
    class Zs {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(ss) {
        this._wrapU = ss
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(ss) {
        this._wrapV = ss
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(ss) {
        this._texture && (this._texture.isCube = ss)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(ss) {
        this._texture && (this._texture.is3D = ss)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(ss) {
        this._texture && (this._texture.is2DArray = ss)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(ss) {
        return void 0 !== ss?.shareDepth
      }
      constructor(ss) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = os.d.Zero(), this._cachedBaseSize = os.d.Zero(), this._initialSamplingMode = 2, this._texture = Zs._IsRenderTargetWrapper(ss) ? ss.texture : ss, this._texture && (this._engine = this._texture.NP(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
      }
      isReady() {
        return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
      }
      delayLoad() {}
      getInternalTexture() {
        return this._texture
      }
      getSize() {
        if (this._texture) {
          if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
          if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
        }
        return this._cachedSize
      }
      getBaseSize() {
        return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height = this._texture.baseHeight, this._cachedBaseSize) : (this._cachedBaseSize.width = 0, this._cachedBaseSize.height = 0, this._cachedBaseSize)
      }
      get samplingMode() {
        return this._texture ? this._texture.samplingMode : this._initialSamplingMode
      }
      updateSamplingMode(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(ss, this._texture, this._texture.generateMipMaps && ws)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var Us, Ps = Gs(44535),
      xs = Gs(44391);
    let qs = (() => {
      var ss;
      let ws, Gs, os, Us, xs, qs, ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys, Fs, zs, Os, Is, es, Bs, Hs, Ts, hs, Ss = Zs,
        ts = [],
        Rs = [],
        Ws = [],
        Vs = [],
        Ls = [],
        ps = [],
        vs = [],
        Ys = [],
        as = [],
        fs = [],
        Ns = [],
        Xs = [],
        As = [],
        ds = [],
        is = [],
        sw = [],
        ww = [],
        Gw = [],
        uw = [],
        nw = [],
        Ew = [],
        Jw = [],
        Kw = [],
        jw = [],
        bw = [],
        ow = [],
        Zw = [],
        Uw = [],
        Pw = [],
        xw = [],
        qw = [];
      return ss = class extends Ss {
        set hasAlpha(ss) {
          this._hasAlpha = ss
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(ss) {
          this._getAlphaFromRGB !== ss && (this._getAlphaFromRGB = ss, this._scene && this._scene.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(ss) {
          this._coordinatesIndex !== ss && (this._coordinatesIndex = ss, this._scene && this._scene.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(ss) {
          this._coordinatesMode !== ss && (this._coordinatesMode = ss, this._scene && this._scene.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(ss) {
          this._wrapU = ss
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(ss) {
          this._wrapV = ss
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(ss) {
          this._texture ? this._texture.isCube = ss : this._isCube = ss
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(ss) {
          this._texture && (this._texture.is3D = ss)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(ss) {
          this._texture && (this._texture.is2DArray = ss)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(ss) {
          if (this._texture) {
            if (this._texture._gammaSpace === ss) return;
            this._texture._gammaSpace = ss
          } else {
            if (this._gammaSpace === ss) return;
            this._gammaSpace = ss
          }
          this.RY()?.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(ss) {
          ss !== this.isRGBD && (this._texture && (this._texture._isRGBD = ss), this.RY()?.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(ss) {
          this._texture && (this._texture._lodGenerationOffset = ss)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(ss) {
          this._texture && (this._texture._lodGenerationScale = ss)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(ss) {
          this._texture && (this._texture._linearSpecularLOD = ss)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(ss) {
          this._texture && (this._texture._irradianceTexture = ss)
        }
        get uid() {
          return this._uid || (this._uid = (0, bs.e)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(ss) {
          this._onDisposeObserver && this.VY.remove(this._onDisposeObserver), this._onDisposeObserver = this.VY.add(ss)
        }
        get isBlocking() {
          return !0
        }
        get loadingError() {
          return this._loadingError
        }
        get errorObject() {
          return this._errorObject
        }
        constructor(ws) {
          let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, us.g)(this, ts), (0, us.g)(this, Rs, void 0)), this.name = ((0, us.g)(this, Ws), (0, us.g)(this, Vs, void 0)), this.displayName = ((0, us.g)(this, Ls), (0, us.g)(this, ps, void 0)), this.metadata = ((0, us.g)(this, vs), (0, us.g)(this, Ys, null)), this._internalMetadata = (0, us.g)(this, as), this.reservedDataStore = null, this._hasAlpha = (0, us.g)(this, fs, !1), this._getAlphaFromRGB = ((0, us.g)(this, Ns), (0, us.g)(this, Xs, !1)), this.level = ((0, us.g)(this, As), (0, us.g)(this, ds, 1)), this._coordinatesIndex = ((0, us.g)(this, is), (0, us.g)(this, sw, 0)), this.optimizeUVAllocation = ((0, us.g)(this, ww), (0, us.g)(this, Gw, !0)), this._coordinatesMode = ((0, us.g)(this, uw), (0, us.g)(this, nw, 0)), this.wrapR = ((0, us.g)(this, Ew), (0, us.g)(this, Jw, 1)), this.anisotropicFilteringLevel = ((0, us.g)(this, Kw), (0, us.g)(this, jw, ss.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, us.g)(this, bw), !1), this._gammaSpace = !0, this.invertZ = (0, us.g)(this, ow, !1), this.lodLevelInAlpha = ((0, us.g)(this, Zw), (0, us.g)(this, Uw, !1)), this._dominantDirection = ((0, us.g)(this, Pw), null), this.isRenderTarget = (0, us.g)(this, xw, !1), this._prefiltered = ((0, us.g)(this, qw), !1), this._forceSerialize = !1, this.animations = [], this.VY = new cs.b, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, ws ? ss._IsScene(ws) ? this._scene = ws : this._engine = ws : this._scene = Ks.c.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.NP()), this._texture = Gs, this._uid = null
        }
        RY() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return Es.d.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return Es.d.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(ss) {}
        get canRescale() {
          return !1
        }
        _getFromCache(ss, ws, Gs, us, ns, cs) {
          const Es = this._getEngine();
          if (!Es) return null;
          const Ks = Es._getUseSRGBBuffer(!!ns, ws),
            bs = Es.getLoadedTexturesCache();
          for (let os = 0; os < bs.length; os++) {
            const Es = bs[os];
            if ((void 0 === ns || Ks === Es._useSRGBBuffer) && (void 0 === us || us === Es.invertY) && Es.url === ss && Es.generateMipMaps === !ws && (!Gs || Gs === Es.samplingMode) && (void 0 === cs || cs === Es.isCube)) return Es.incrementReferences(), Es
          }
          return null
        }
        _rebuild() {}
        clone() {
          return null
        }
        get textureType() {
          return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
        }
        get textureFormat() {
          return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
        }
        _markAllSubMeshesAsTexturesDirty() {
          const ss = this.RY();
          ss && ss.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            bs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const os = this._getEngine();
          if (!os) return null;
          const Zs = this.getSize();
          let Us = Zs.width,
            Ps = Zs.height;
          0 !== ws && (Us /= Math.pow(2, ws), Ps /= Math.pow(2, ws), Us = Math.round(Us), Ps = Math.round(Ps)), Ks = Math.min(Us, Ks), bs = Math.min(Ps, bs);
          try {
            return this._texture.isCube || this._texture.is2DArray ? os._readTexturePixels(this._texture, Ks, bs, ss, ws, Gs, us, ns, cs, Es) : os._readTexturePixels(this._texture, Ks, bs, -1, ws, Gs, us, ns, cs, Es)
          } catch (xs) {
            return null
          }
        }
        _readPixelsSync() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const cs = this.getSize();
          let Es = cs.width,
            Ks = cs.height;
          const bs = this._getEngine();
          if (!bs) return null;
          0 != ws && (Es /= Math.pow(2, ws), Ks /= Math.pow(2, ws), Es = Math.round(Es), Ks = Math.round(Ks));
          try {
            return this._texture.isCube ? bs._readTexturePixelsSync(this._texture, Es, Ks, ss, ws, Gs, us, ns) : bs._readTexturePixelsSync(this._texture, Es, Ks, -1, ws, Gs, us, ns)
          } catch (os) {
            return null
          }
        }
        get _lodTextureHigh() {
          return this._texture ? this._texture._lodTextureHigh : null
        }
        get _lodTextureMid() {
          return this._texture ? this._texture._lodTextureMid : null
        }
        get _lodTextureLow() {
          return this._texture ? this._texture._lodTextureLow : null
        }
        dispose() {
          if (this._scene) {
            this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
            const ss = this._scene.textures.indexOf(this);
            if (ss >= 0 && this._scene.textures.splice(ss, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const ss = this._parentContainer.textures.indexOf(this);
              ss > -1 && this._parentContainer.textures.splice(ss, 1), this._parentContainer = null
            }
          }
          this.VY.notifyObservers(this), this.VY.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !ss) return null;
          const ws = Ps.b.Serialize(this);
          return Ps.b.AppendSerializedAnimations(this, ws), ws
        }
        static WhenAllReady(ss, ws) {
          let Gs = ss.length;
          if (0 !== Gs)
            for (let us = 0; us < ss.length; us++) {
              const ns = ss[us];
              if (ns.isReady()) 0 === --Gs && ws();
              else {
                const ss = ns.onLoadObservable;
                ss ? ss.addOnce((() => {
                  0 === --Gs && ws()
                })) : 0 === --Gs && ws()
              }
            } else ws()
        }
        static _IsScene(ss) {
          return "Scene" === ss.getClassName()
        }
      }, (() => {
        const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ss[Symbol.metadata] ?? null) : void 0;
        ws = [(0, ns.P)()], Gs = [(0, ns.P)()], os = [(0, ns.P)()], Us = [(0, ns.P)()], xs = [(0, ns.P)("hasAlpha")], qs = [(0, ns.P)("getAlphaFromRGB")], ks = [(0, ns.P)()], Qs = [(0, ns.P)("coordinatesIndex")], Ms = [(0, ns.P)()], ls = [(0, ns.P)("coordinatesMode")], Cs = [(0, ns.P)()], ms = [(0, ns.P)()], gs = [(0, ns.P)()], rs = [(0, ns.P)()], Ds = [(0, ns.P)()], ys = [(0, ns.P)()], Fs = [(0, ns.P)()], zs = [(0, ns.P)()], Os = [(0, ns.P)()], Is = [(0, ns.P)()], es = [(0, ns.P)()], Bs = [(0, ns.P)()], Hs = [(0, ns.P)()], Ts = [(0, ns.E)()], hs = [(0, ns.P)()], (0, us.f)(ss, null, Cs, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapU" in ss,
            get: ss => ss.wrapU
          },
          metadata: cs
        }, null, ts), (0, us.f)(ss, null, ms, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapV" in ss,
            get: ss => ss.wrapV
          },
          metadata: cs
        }, null, ts), (0, us.f)(ss, null, Ds, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: ss => "isCube" in ss,
            get: ss => ss.isCube
          },
          metadata: cs
        }, null, ts), (0, us.f)(ss, null, ys, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: ss => "is3D" in ss,
            get: ss => ss.is3D
          },
          metadata: cs
        }, null, ts), (0, us.f)(ss, null, Fs, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: ss => "is2DArray" in ss,
            get: ss => ss.is2DArray
          },
          metadata: cs
        }, null, ts), (0, us.f)(ss, null, zs, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: ss => "gammaSpace" in ss,
            get: ss => ss.gammaSpace
          },
          metadata: cs
        }, null, ts), (0, us.f)(ss, null, es, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodGenerationOffset" in ss,
            get: ss => ss.lodGenerationOffset
          },
          metadata: cs
        }, null, ts), (0, us.f)(ss, null, Bs, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodGenerationScale" in ss,
            get: ss => ss.lodGenerationScale
          },
          metadata: cs
        }, null, ts), (0, us.f)(ss, null, Hs, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: ss => "linearSpecularLOD" in ss,
            get: ss => ss.linearSpecularLOD
          },
          metadata: cs
        }, null, ts), (0, us.f)(ss, null, Ts, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "irradianceTexture" in ss,
            get: ss => ss.irradianceTexture
          },
          metadata: cs
        }, null, ts), (0, us.f)(null, null, ws, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, ws) => {
              ss.uniqueId = ws
            }
          },
          metadata: cs
        }, Rs, Ws), (0, us.f)(null, null, Gs, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, ws) => {
              ss.name = ws
            }
          },
          metadata: cs
        }, Vs, Ls), (0, us.f)(null, null, os, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: ss => "displayName" in ss,
            get: ss => ss.displayName,
            set: (ss, ws) => {
              ss.displayName = ws
            }
          },
          metadata: cs
        }, ps, vs), (0, us.f)(null, null, Us, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, ws) => {
              ss.metadata = ws
            }
          },
          metadata: cs
        }, Ys, as), (0, us.f)(null, null, xs, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "_hasAlpha" in ss,
            get: ss => ss._hasAlpha,
            set: (ss, ws) => {
              ss._hasAlpha = ws
            }
          },
          metadata: cs
        }, fs, Ns), (0, us.f)(null, null, qs, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: ss => "_getAlphaFromRGB" in ss,
            get: ss => ss._getAlphaFromRGB,
            set: (ss, ws) => {
              ss._getAlphaFromRGB = ws
            }
          },
          metadata: cs
        }, Xs, As), (0, us.f)(null, null, ks, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: ss => "level" in ss,
            get: ss => ss.level,
            set: (ss, ws) => {
              ss.level = ws
            }
          },
          metadata: cs
        }, ds, is), (0, us.f)(null, null, Qs, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: ss => "_coordinatesIndex" in ss,
            get: ss => ss._coordinatesIndex,
            set: (ss, ws) => {
              ss._coordinatesIndex = ws
            }
          },
          metadata: cs
        }, sw, ww), (0, us.f)(null, null, Ms, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: ss => "optimizeUVAllocation" in ss,
            get: ss => ss.optimizeUVAllocation,
            set: (ss, ws) => {
              ss.optimizeUVAllocation = ws
            }
          },
          metadata: cs
        }, Gw, uw), (0, us.f)(null, null, ls, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_coordinatesMode" in ss,
            get: ss => ss._coordinatesMode,
            set: (ss, ws) => {
              ss._coordinatesMode = ws
            }
          },
          metadata: cs
        }, nw, Ew), (0, us.f)(null, null, gs, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapR" in ss,
            get: ss => ss.wrapR,
            set: (ss, ws) => {
              ss.wrapR = ws
            }
          },
          metadata: cs
        }, Jw, Kw), (0, us.f)(null, null, rs, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "anisotropicFilteringLevel" in ss,
            get: ss => ss.anisotropicFilteringLevel,
            set: (ss, ws) => {
              ss.anisotropicFilteringLevel = ws
            }
          },
          metadata: cs
        }, jw, bw), (0, us.f)(null, null, Os, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertZ" in ss,
            get: ss => ss.invertZ,
            set: (ss, ws) => {
              ss.invertZ = ws
            }
          },
          metadata: cs
        }, ow, Zw), (0, us.f)(null, null, Is, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodLevelInAlpha" in ss,
            get: ss => ss.lodLevelInAlpha,
            set: (ss, ws) => {
              ss.lodLevelInAlpha = ws
            }
          },
          metadata: cs
        }, Uw, Pw), (0, us.f)(null, null, hs, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: ss => "isRenderTarget" in ss,
            get: ss => ss.isRenderTarget,
            set: (ss, ws) => {
              ss.isRenderTarget = ws
            }
          },
          metadata: cs
        }, xw, qw), cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cs
        })
      })(), ss.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, ss
    })();
    (Us = qs.prototype).forceSphericalPolynomialsRecompute ?? (Us.forceSphericalPolynomialsRecompute = (0, xs.j)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(qs.prototype, "sphericalPolynomial") || Object.defineProperty(qs.prototype, "sphericalPolynomial", (0, xs.f)("BaseTexture", "sphericalPolynomial"))
  },
  44985: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => gs,
      d: () => Cs
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(41119),
      Es = Gs(41092),
      Ks = Gs(44504),
      bs = Gs(41135),
      os = Gs(44391),
      Zs = Gs(44398),
      Us = Gs(44610),
      Ps = Gs(41747),
      xs = Gs(44567);

    function qs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const us = ws.width,
        ns = ws.height;
      if (ss instanceof Float32Array) {
        let ws = ss.byteLength / ss.BYTES_PER_ELEMENT;
        const Gs = new Uint8Array(ws);
        for (; --ws >= 0;) {
          let us = ss[ws];
          us < 0 ? us = 0 : us > 1 && (us = 1), Gs[ws] = 255 * us
        }
        ss = Gs
      }
      const cs = document.createElement("canvas");
      cs.width = us, cs.height = ns;
      const Es = cs.getContext("2d");
      if (!Es) return null;
      const Ks = Es.createImageData(us, ns);
      if (Ks.data.set(ss), Es.putImageData(Ks, 0, 0), Gs) {
        const ss = document.createElement("canvas");
        ss.width = us, ss.height = ns;
        const ws = ss.getContext("2d");
        return ws ? (ws.translate(0, ns), ws.scale(1, -1), ws.drawImage(cs, 0, 0), ss.toDataURL("image/png")) : null
      }
      return cs.toDataURL("image/png")
    }

    function ks(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const us = ss.getInternalTexture();
      if (!us) return null;
      const ns = ss._readPixelsSync(ws, Gs);
      return ns ? qs(ns, ss.getSize(), us.invertY) : null
    }
    async function Qs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const us = ss.getInternalTexture();
      if (!us) return null;
      const ns = await ss.readPixels(ws, Gs);
      return ns ? qs(ns, ss.getSize(), us.invertY) : null
    }
    var Ms = Gs(44935),
      ls = Gs(44535);
    let Cs = (() => {
        var ss;
        let ws, Gs, qs, Cs, ms, gs, rs, Ds, ys, Fs, zs, Os, Is, es = Ks.d,
          Bs = [],
          Hs = [],
          Ts = [],
          hs = [],
          Ss = [],
          ts = [],
          Rs = [],
          Ws = [],
          Vs = [],
          Ls = [],
          ps = [],
          vs = [],
          Ys = [],
          as = [],
          fs = [],
          Ns = [],
          Xs = [],
          As = [],
          ds = [],
          is = [],
          sw = [],
          ww = [],
          Gw = [],
          uw = [],
          nw = [];
        return ss = class extends es {
          static _CreateVideoTexture(ws, Gs, us) {
            arguments.length > 5 && void 0 !== arguments[5] || ss.TRILINEAR_SAMPLINGMODE;
            throw (0, os.n)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(ss) {
            this._isBlocking = ss
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(ws, Gs, ns, Es) {
            let Ks, bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.TRILINEAR_SAMPLINGMODE,
              os = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Us = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Ps = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              xs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              qs = arguments.length > 9 ? arguments[9] : void 0,
              ks = arguments.length > 10 ? arguments[10] : void 0,
              Qs = arguments.length > 11 ? arguments[11] : void 0,
              ls = arguments.length > 12 ? arguments[12] : void 0,
              Cs = arguments.length > 13 ? arguments[13] : void 0;
            super(Gs), this.url = ((0, us.g)(this, Bs), (0, us.g)(this, Hs, null)), this.uOffset = ((0, us.g)(this, Ts), (0, us.g)(this, hs, 0)), this.vOffset = ((0, us.g)(this, Ss), (0, us.g)(this, ts, 0)), this.uScale = ((0, us.g)(this, Rs), (0, us.g)(this, Ws, 1)), this.vScale = ((0, us.g)(this, Vs), (0, us.g)(this, Ls, 1)), this.uAng = ((0, us.g)(this, ps), (0, us.g)(this, vs, 0)), this.vAng = ((0, us.g)(this, Ys), (0, us.g)(this, as, 0)), this.wAng = ((0, us.g)(this, fs), (0, us.g)(this, Ns, 0)), this.uRotationCenter = ((0, us.g)(this, Xs), (0, us.g)(this, As, .5)), this.vRotationCenter = ((0, us.g)(this, ds), (0, us.g)(this, is, .5)), this.wRotationCenter = ((0, us.g)(this, sw), (0, us.g)(this, ww, .5)), this.homogeneousRotationInUVTransform = ((0, us.g)(this, Gw), (0, us.g)(this, uw, !1)), this.inspectableCustomProperties = ((0, us.g)(this, nw), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new cs.b, this._isBlocking = !0, this.name = ws || "", this.url = ws;
            let ms = !1,
              gs = null,
              rs = !0;
            "object" === typeof ns && null !== ns ? (Ks = ns.noMipmap ?? !1, Es = ns.invertY ?? !Ms.d, bs = ns.samplingMode ?? ss.TRILINEAR_SAMPLINGMODE, os = ns.onLoad ?? null, Us = ns.onError ?? null, Ps = ns.buffer ?? null, xs = ns.deleteBuffer ?? !1, qs = ns.format, ks = ns.mimeType, Qs = ns.loaderOptions, ls = ns.creationFlags, ms = ns.useSRGBBuffer ?? !1, gs = ns.internalTexture ?? null, rs = ns.gammaSpace ?? rs, Cs = ns.forcedExtension ?? Cs) : Ks = !!ns, this._gammaSpace = rs, this._noMipmap = Ks, this._invertY = void 0 === Es ? !Ms.d : Es, this._initialSamplingMode = bs, this._buffer = Ps, this._deleteBuffer = xs, this._mimeType = ks, this._loaderOptions = Qs, this._creationFlags = ls, this._useSRGBBuffer = ms, this._forcedExtension = Cs, void 0 !== qs && (this._format = qs);
            const Ds = this.RY(),
              ys = this._getEngine();
            if (!ys) return;
            ys.onBeforeTextureInitObservable.notifyObservers(this);
            const Fs = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), os && os(), !this.isBlocking && Ds && Ds.resetCachedMaterial()
              },
              zs = (ws, Gs) => {
                this._loadingError = !0, this._errorObject = {
                  message: ws,
                  exception: Gs
                }, Us && Us(ws, Gs), ss.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !gs) return this._delayedOnLoad = Fs, void(this._delayedOnError = zs);
            if (this._texture = gs ?? this._getFromCache(this.url, Ks, bs, this._invertY, ms, this.isCube), this._texture)
              if (this._texture.isReady) Zs.b.SetImmediate((() => Fs()));
              else {
                const ss = this._texture.onLoadedObservable.add(Fs);
                this._texture.onErrorObservable.add((ws => {
                  zs(ws.message, ws.exception), this._texture?.onLoadedObservable.remove(ss)
                }))
              }
            else if (Ds && Ds.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Fs, this._delayedOnError = zs;
            else {
              try {
                this._texture = ys.createTexture(this.url, Ks, this._invertY, Ds, bs, Fs, zs, this._buffer, void 0, this._format, this._forcedExtension, ks, Qs, ls, ms)
              } catch (Os) {
                throw zs("error loading", Os), Os
              }
              xs && (this._buffer = null)
            }
          }
          updateURL(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Gs = arguments.length > 2 ? arguments[2] : void 0,
              us = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.RY().markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ss), this.url = ss, this._buffer = ws, this._forcedExtension = us, this.delayLoadState = 4;
            const ns = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              ns ? ns() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Gs && Gs()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const ss = this.RY();
            if (!ss) return;
            let ws = this.url;
            !ws && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (ws = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(ws, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Zs.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ss.NP().createTexture(ws, this._noMipmap, this._invertY, ss, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(ss, ws, Gs, us) {
            ss *= this._cachedUScale, ws *= this._cachedVScale, ss -= this.uRotationCenter * this._cachedUScale, ws -= this.vRotationCenter * this._cachedVScale, Gs -= this.wRotationCenter, Es.o.TransformCoordinatesFromFloatsToRef(ss, ws, Gs, this._rowGenerationMatrix, us), us.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, us.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, us.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ss === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ss, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Es.d.Zero(), this._rowGenerationMatrix = new Es.d, this._t0 = Es.o.Zero(), this._t1 = Es.o.Zero(), this._t2 = Es.o.Zero()), Es.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Es.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Es.l.Matrix[0]), Es.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Es.l.Matrix[1]), Es.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Es.l.Matrix[2]), Es.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Es.l.Matrix[3]), Es.l.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Es.l.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Es.l.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Es.l.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.Cbs(this._t0), this._t2.Cbs(this._t0), Es.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const ws = this.RY();
            if (!ws) return this._cachedTextureMatrix;
            const Gs = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Gs !== this._cachedIdentity3x2 && ws.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const ws = this.RY();
            if (!ws) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== ss.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === ws.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Es.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Es.d.Zero());
            const Gs = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case ss.PLANAR_MODE:
                Es.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case ss.PROJECTION_MODE: {
                Es.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const ss = ws.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = ss.updateFlag, ss.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Es.d.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return Gs && ws.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const ws = {
              noMipmap: this._noMipmap,
              invertY: this._invertY,
              samplingMode: this.samplingMode,
              onLoad: void 0,
              onError: void 0,
              buffer: this._texture ? this._texture._buffer : void 0,
              deleteBuffer: this._deleteBuffer,
              format: this.textureFormat,
              mimeType: this.mimeType,
              loaderOptions: this._loaderOptions,
              creationFlags: this._creationFlags,
              useSRGBBuffer: this._useSRGBBuffer
            };
            return ls.b.Clone((() => new ss(this._texture ? this._texture.url : null, this.RY(), ws)), this)
          }
          serialize() {
            const ws = this.name;
            ss.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const Gs = super.serialize(ss._SerializeInternalTextureUniqueId);
            if (!Gs) return null;
            if (ss.SerializeBuffers || ss.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Gs.base64String = this._buffer, Gs.name = Gs.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const ss = this.mimeType || "image/png";
              Gs.base64String = `data:${ss};base64,${(0,xs.h)(this._buffer)}`
            } else(ss.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Gs.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? ks(this) : Qs(this));
            return Gs.invertY = this._invertY, Gs.samplingMode = this.samplingMode, Gs._creationFlags = this._creationFlags, Gs._useSRGBBuffer = this._useSRGBBuffer, ss._SerializeInternalTextureUniqueId && (Gs.internalTextureUniqueId = this._texture?.uniqueId), Gs.internalTextureLabel = this._texture?.label, Gs.noMipmap = this._noMipmap, this.name = ws, Gs
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(ws, Gs, us) {
            if (ws.customType) {
              const ss = Us.c.Instantiate(ws.customType).Parse(ws, Gs, us);
              return ws.samplingMode && ss.updateSamplingMode && ss._samplingMode && ss._samplingMode !== ws.samplingMode && ss.updateSamplingMode(ws.samplingMode), ss
            }
            if (ws.isCube && !ws.isRenderTarget) return ss._CubeTextureParser(ws, Gs, us);
            const ns = void 0 !== ws.internalTextureUniqueId;
            if (!ws.name && !ws.isRenderTarget && !ns) return null;
            let cs;
            if (ns) {
              const ss = Gs.NP().getLoadedTexturesCache();
              for (const Gs of ss)
                if (Gs.uniqueId === ws.internalTextureUniqueId) {
                  cs = Gs;
                  break
                }
            }
            const Es = ss => {
              if (ss && ss._texture && (ss._texture._cachedWrapU = null, ss._texture._cachedWrapV = null, ss._texture._cachedWrapR = null), ws.samplingMode) {
                const Gs = ws.samplingMode;
                ss && ss.samplingMode !== Gs && ss.updateSamplingMode(Gs)
              }
              if (ss && ws.animations)
                for (let Gs = 0; Gs < ws.animations.length; Gs++) {
                  const us = ws.animations[Gs],
                    ns = (0, bs.b)("BABYLON.Animation");
                  ns && ss.animations.push(ns.Parse(us))
                }
              ss && ss._texture && (ns && !cs && ss._texture._setUniqueId(ws.internalTextureUniqueId), ss._texture.label = ws.internalTextureLabel)
            };
            return ls.b.Parse((() => {
              let ns = !0;
              if (ws.noMipmap && (ns = !1), ws.mirrorPlane) {
                const us = ss._CreateMirror(ws.name, ws.renderTargetSize, Gs, ns);
                return us._waitingRenderList = ws.renderList, us.mirrorPlane = Ps.e.FromArray(ws.mirrorPlane), Es(us), us
              }
              if (ws.isRenderTarget && !ws.base64String) {
                let us = null;
                if (ws.isCube) {
                  if (Gs.reflectionProbes)
                    for (let ss = 0; ss < Gs.reflectionProbes.length; ss++) {
                      const us = Gs.reflectionProbes[ss];
                      if (us.name === ws.name) return us.cubeTexture
                    }
                } else us = ss._CreateRenderTargetTexture(ws.name, ws.renderTargetSize, Gs, ns, ws._creationFlags ?? 0), us._waitingRenderList = ws.renderList;
                return Es(us), us
              }
              if (ws.isVideo) {
                const cs = ss._CreateVideoTexture(us + (ws.url || ws.name), us + (ws.src || ws.url), Gs, ns, ws.invertY, ws.samplingMode, ws.settings || {});
                return Es(cs), cs
              } {
                let Ks;
                if ("string" === typeof ws.base64String && ws.base64String && !cs) {
                  const us = {
                      buffer: ws.base64String,
                      noMipmap: !ns,
                      invertY: ws.invertY,
                      samplingMode: ws.samplingMode,
                      useSRGBBuffer: ws._useSRGBBuffer ?? !1,
                      creationFlags: ws._creationFlags ?? 0,
                      onLoad: () => {
                        Es(Ks)
                      }
                    },
                    cs = ws.base64String,
                    bs = cs.startsWith("data:") ? cs.substring(5) : cs;
                  Ks = ss.CreateFromBase64String("", bs, Gs, us), Ks.name = ws.name
                } else {
                  let bs;
                  bs = ws.name && (ws.name.indexOf("://") > 0 || ws.name.startsWith("data:")) ? ws.name : us + ws.name, ws.url && (ws.url.startsWith("data:") || ss.UseSerializedUrlIfAny) && (bs = ws.url);
                  const os = {
                    noMipmap: !ns,
                    invertY: ws.invertY,
                    samplingMode: ws.samplingMode,
                    useSRGBBuffer: ws._useSRGBBuffer ?? !1,
                    creationFlags: ws._creationFlags ?? 0,
                    onLoad: () => {
                      Es(Ks)
                    },
                    internalTexture: cs
                  };
                  Ks = new ss(bs, Gs, os)
                }
                return Ks
              }
            }), ws, Gs)
          }
          static CreateFromBase64String(ws, Gs, us, ns, cs) {
            let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss.TRILINEAR_SAMPLINGMODE;
            return new ss("data:" + Gs, us, ns, cs, Es, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, ws, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(ws, Gs, us) {
            let ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              cs = arguments.length > 4 ? arguments[4] : void 0,
              Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ss.TRILINEAR_SAMPLINGMODE,
              bs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              os = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Zs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              Us = arguments.length > 10 ? arguments[10] : void 0,
              Ps = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== ws.substring(0, 5) && (ws = "data:" + ws), new ss(ws, us, cs, Es, Ks, bs, os, Gs, ns, Zs, void 0, void 0, Us, Ps)
          }
        }, (() => {
          const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(es[Symbol.metadata] ?? null) : void 0;
          ws = [(0, ns.P)()], Gs = [(0, ns.P)()], qs = [(0, ns.P)()], Cs = [(0, ns.P)()], ms = [(0, ns.P)()], gs = [(0, ns.P)()], rs = [(0, ns.P)()], Ds = [(0, ns.P)()], ys = [(0, ns.P)()], Fs = [(0, ns.P)()], zs = [(0, ns.P)()], Os = [(0, ns.P)()], Is = [(0, ns.P)()], (0, us.f)(ss, null, Is, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: ss => "isBlocking" in ss,
              get: ss => ss.isBlocking
            },
            metadata: cs
          }, null, Bs), (0, us.f)(null, null, ws, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ss => "url" in ss,
              get: ss => ss.url,
              set: (ss, ws) => {
                ss.url = ws
              }
            },
            metadata: cs
          }, Hs, Ts), (0, us.f)(null, null, Gs, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "uOffset" in ss,
              get: ss => ss.uOffset,
              set: (ss, ws) => {
                ss.uOffset = ws
              }
            },
            metadata: cs
          }, hs, Ss), (0, us.f)(null, null, qs, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "vOffset" in ss,
              get: ss => ss.vOffset,
              set: (ss, ws) => {
                ss.vOffset = ws
              }
            },
            metadata: cs
          }, ts, Rs), (0, us.f)(null, null, Cs, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "uScale" in ss,
              get: ss => ss.uScale,
              set: (ss, ws) => {
                ss.uScale = ws
              }
            },
            metadata: cs
          }, Ws, Vs), (0, us.f)(null, null, ms, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "vScale" in ss,
              get: ss => ss.vScale,
              set: (ss, ws) => {
                ss.vScale = ws
              }
            },
            metadata: cs
          }, Ls, ps), (0, us.f)(null, null, gs, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "uAng" in ss,
              get: ss => ss.uAng,
              set: (ss, ws) => {
                ss.uAng = ws
              }
            },
            metadata: cs
          }, vs, Ys), (0, us.f)(null, null, rs, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "vAng" in ss,
              get: ss => ss.vAng,
              set: (ss, ws) => {
                ss.vAng = ws
              }
            },
            metadata: cs
          }, as, fs), (0, us.f)(null, null, Ds, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "wAng" in ss,
              get: ss => ss.wAng,
              set: (ss, ws) => {
                ss.wAng = ws
              }
            },
            metadata: cs
          }, Ns, Xs), (0, us.f)(null, null, ys, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "uRotationCenter" in ss,
              get: ss => ss.uRotationCenter,
              set: (ss, ws) => {
                ss.uRotationCenter = ws
              }
            },
            metadata: cs
          }, As, ds), (0, us.f)(null, null, Fs, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "vRotationCenter" in ss,
              get: ss => ss.vRotationCenter,
              set: (ss, ws) => {
                ss.vRotationCenter = ws
              }
            },
            metadata: cs
          }, is, sw), (0, us.f)(null, null, zs, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "wRotationCenter" in ss,
              get: ss => ss.wRotationCenter,
              set: (ss, ws) => {
                ss.wRotationCenter = ws
              }
            },
            metadata: cs
          }, ww, Gw), (0, us.f)(null, null, Os, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: ss => "homogeneousRotationInUVTransform" in ss,
              get: ss => ss.homogeneousRotationInUVTransform,
              set: (ss, ws) => {
                ss.homogeneousRotationInUVTransform = ws
              }
            },
            metadata: cs
          }, uw, nw), cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cs
          })
        })(), ss.SerializeBuffers = !0, ss.ForceSerializeBuffers = !1, ss.OnTextureLoadErrorObservable = new cs.b, ss._SerializeInternalTextureUniqueId = !1, ss._CubeTextureParser = (ss, ws, Gs) => {
          throw (0, os.n)("CubeTexture")
        }, ss._CreateMirror = (ss, ws, Gs, us) => {
          throw (0, os.n)("MirrorTexture")
        }, ss._CreateRenderTargetTexture = (ss, ws, Gs, us, ns) => {
          throw (0, os.n)("RenderTargetTexture")
        }, ss.NEAREST_SAMPLINGMODE = 1, ss.NEAREST_NEAREST_MIPLINEAR = 8, ss.BILINEAR_SAMPLINGMODE = 2, ss.LINEAR_LINEAR_MIPNEAREST = 11, ss.TRILINEAR_SAMPLINGMODE = 3, ss.LINEAR_LINEAR_MIPLINEAR = 3, ss.NEAREST_NEAREST_MIPNEAREST = 4, ss.NEAREST_LINEAR_MIPNEAREST = 5, ss.NEAREST_LINEAR_MIPLINEAR = 6, ss.NEAREST_LINEAR = 7, ss.NEAREST_NEAREST = 1, ss.LINEAR_NEAREST_MIPNEAREST = 9, ss.LINEAR_NEAREST_MIPLINEAR = 10, ss.LINEAR_LINEAR = 2, ss.LINEAR_NEAREST = 12, ss.EXPLICIT_MODE = 0, ss.SPHERICAL_MODE = 1, ss.PLANAR_MODE = 2, ss.CUBIC_MODE = 3, ss.PROJECTION_MODE = 4, ss.SKYBOX_MODE = 5, ss.INVCUBIC_MODE = 6, ss.EQUIRECTANGULAR_MODE = 7, ss.FIXED_EQUIRECTANGULAR_MODE = 8, ss.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ss.CLAMP_ADDRESSMODE = 0, ss.WRAP_ADDRESSMODE = 1, ss.MIRROR_ADDRESSMODE = 2, ss.UseSerializedUrlIfAny = !1, ss
      })(),
      ms = !1;

    function gs() {
      ms || (ms = !0, (0, bs.c)("BABYLON.Texture", Cs), ls.b._TextureParser = Cs.Parse)
    }
  },
  44526: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    class us {
      constructor(ss, ws) {
        this.width = ss, this.height = ws
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let ss = 0 | this.width;
        return ss = 397 * ss ^ this.height, ss
      }
      iW(ss) {
        this.width = ss.width, this.height = ss.height
      }
      Hus(ss, ws) {
        return this.width = ss, this.height = ws, this
      }
      set(ss, ws) {
        return this.Hus(ss, ws)
      }
      multiplyByFloats(ss, ws) {
        return new us(this.width * ss, this.height * ws)
      }
      clone() {
        return new us(this.width, this.height)
      }
      equals(ss) {
        return !!ss && (this.width === ss.width && this.height === ss.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new us(0, 0)
      }
      add(ss) {
        return new us(this.width + ss.width, this.height + ss.height)
      }
      subtract(ss) {
        return new us(this.width - ss.width, this.height - ss.height)
      }
      scale(ss) {
        return new us(this.width * ss, this.height * ss)
      }
      static Lerp(ss, ws, Gs) {
        const ns = ss.width + (ws.width - ss.width) * Gs,
          cs = ss.height + (ws.height - ss.height) * Gs;
        return new us(ns, cs)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);