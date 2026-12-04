export const id = 318;
export const ids = [318];
export const modules = {
  44170: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs
    });
    let fs = !1
  },
  43715: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ls
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(40298),
      Ys = xs(40273),
      Xs = xs(40293),
      rs = xs(41150),
      Es = xs(43732);
    class qs {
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
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = Es.c.Zero(), this._cachedBaseSize = Es.c.Zero(), this._initialSamplingMode = 2, this._texture = qs._IsRenderTargetWrapper(ss) ? ss.texture : ss, this._texture && (this._engine = this._texture.IK(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(ss, this._texture, this._texture.generateMipMaps && ds)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var Ns, Ks = xs(43740),
      ws = xs(43610);
    let Ls = (() => {
      var ss;
      let ds, xs, Es, Ns, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us, Ts, ys, Zs, Cs = qs,
        As = [],
        zs = [],
        as = [],
        ls = [],
        os = [],
        ms = [],
        Is = [],
        Qs = [],
        ks = [],
        Ps = [],
        ns = [],
        Ms = [],
        ts = [],
        hs = [],
        Ds = [],
        sj = [],
        jj = [],
        dj = [],
        xj = [],
        fj = [],
        Jj = [],
        Bj = [],
        Gj = [],
        Yj = [],
        Xj = [],
        rj = [],
        Ej = [],
        qj = [],
        Nj = [],
        Kj = [],
        wj = [];
      return ss = class extends Cs {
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
          this.x_()?.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(ss) {
          ss !== this.isRGBD && (this._texture && (this._texture._isRGBD = ss), this.x_()?.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))))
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
          return this._uid || (this._uid = (0, rs.d)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(ss) {
          this._onDisposeObserver && this.f_.remove(this._onDisposeObserver), this._onDisposeObserver = this.f_.add(ss)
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
        constructor(ds) {
          let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, fs.l)(this, As), (0, fs.l)(this, zs, void 0)), this.name = ((0, fs.l)(this, as), (0, fs.l)(this, ls, void 0)), this.displayName = ((0, fs.l)(this, os), (0, fs.l)(this, ms, void 0)), this.metadata = ((0, fs.l)(this, Is), (0, fs.l)(this, Qs, null)), this._internalMetadata = (0, fs.l)(this, ks), this.reservedDataStore = null, this._hasAlpha = (0, fs.l)(this, Ps, !1), this._getAlphaFromRGB = ((0, fs.l)(this, ns), (0, fs.l)(this, Ms, !1)), this.level = ((0, fs.l)(this, ts), (0, fs.l)(this, hs, 1)), this._coordinatesIndex = ((0, fs.l)(this, Ds), (0, fs.l)(this, sj, 0)), this.optimizeUVAllocation = ((0, fs.l)(this, jj), (0, fs.l)(this, dj, !0)), this._coordinatesMode = ((0, fs.l)(this, xj), (0, fs.l)(this, fj, 0)), this.wrapR = ((0, fs.l)(this, Jj), (0, fs.l)(this, Bj, 1)), this.anisotropicFilteringLevel = ((0, fs.l)(this, Gj), (0, fs.l)(this, Yj, ss.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, fs.l)(this, Xj), !1), this._gammaSpace = !0, this.invertZ = (0, fs.l)(this, rj, !1), this.lodLevelInAlpha = ((0, fs.l)(this, Ej), (0, fs.l)(this, qj, !1)), this._dominantDirection = ((0, fs.l)(this, Nj), null), this.isRenderTarget = (0, fs.l)(this, Kj, !1), this._prefiltered = ((0, fs.l)(this, wj), !1), this._forceSerialize = !1, this.animations = [], this.f_ = new Gs.c, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, ds ? ss._IsScene(ds) ? this._scene = ds : this._engine = ds : this._scene = Xs.c.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.IK()), this._texture = xs, this._uid = null
        }
        x_() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return Ys.d.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return Ys.d.IdentityReadOnly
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
        _getFromCache(ss, ds, xs, fs, Bs, Gs) {
          const Ys = this._getEngine();
          if (!Ys) return null;
          const Xs = Ys._getUseSRGBBuffer(!!Bs, ds),
            rs = Ys.getLoadedTexturesCache();
          for (let Es = 0; Es < rs.length; Es++) {
            const Ys = rs[Es];
            if ((void 0 === Bs || Xs === Ys._useSRGBBuffer) && (void 0 === fs || fs === Ys.invertY) && Ys.url === ss && Ys.generateMipMaps === !ds && (!xs || xs === Ys.samplingMode) && (void 0 === Gs || Gs === Ys.isCube)) return Ys.incrementReferences(), Ys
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
          const ss = this.x_();
          ss && ss.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            rs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const Es = this._getEngine();
          if (!Es) return null;
          const qs = this.getSize();
          let Ns = qs.width,
            Ks = qs.height;
          0 !== ds && (Ns /= Math.pow(2, ds), Ks /= Math.pow(2, ds), Ns = Math.round(Ns), Ks = Math.round(Ks)), Xs = Math.min(Ns, Xs), rs = Math.min(Ks, rs);
          try {
            return this._texture.isCube || this._texture.is2DArray ? Es._readTexturePixels(this._texture, Xs, rs, ss, ds, xs, fs, Bs, Gs, Ys) : Es._readTexturePixels(this._texture, Xs, rs, -1, ds, xs, fs, Bs, Gs, Ys)
          } catch (ws) {
            return null
          }
        }
        _readPixelsSync() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const Gs = this.getSize();
          let Ys = Gs.width,
            Xs = Gs.height;
          const rs = this._getEngine();
          if (!rs) return null;
          0 != ds && (Ys /= Math.pow(2, ds), Xs /= Math.pow(2, ds), Ys = Math.round(Ys), Xs = Math.round(Xs));
          try {
            return this._texture.isCube ? rs._readTexturePixelsSync(this._texture, Ys, Xs, ss, ds, xs, fs, Bs) : rs._readTexturePixelsSync(this._texture, Ys, Xs, -1, ds, xs, fs, Bs)
          } catch (Es) {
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
          this.f_.notifyObservers(this), this.f_.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !ss) return null;
          const ds = Ks.b.Serialize(this);
          return Ks.b.AppendSerializedAnimations(this, ds), ds
        }
        static WhenAllReady(ss, ds) {
          let xs = ss.length;
          if (0 !== xs)
            for (let fs = 0; fs < ss.length; fs++) {
              const Bs = ss[fs];
              if (Bs.isReady()) 0 === --xs && ds();
              else {
                const ss = Bs.onLoadObservable;
                ss ? ss.addOnce((() => {
                  0 === --xs && ds()
                })) : 0 === --xs && ds()
              }
            } else ds()
        }
        static _IsScene(ss) {
          return "Scene" === ss.getClassName()
        }
      }, (() => {
        const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Cs[Symbol.metadata] ?? null) : void 0;
        ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Es = [(0, Bs.I)()], Ns = [(0, Bs.I)()], ws = [(0, Bs.I)("hasAlpha")], Ls = [(0, Bs.I)("getAlphaFromRGB")], Vs = [(0, Bs.I)()], Fs = [(0, Bs.I)("coordinatesIndex")], is = [(0, Bs.I)()], Os = [(0, Bs.I)("coordinatesMode")], ps = [(0, Bs.I)()], us = [(0, Bs.I)()], gs = [(0, Bs.I)()], es = [(0, Bs.I)()], Rs = [(0, Bs.I)()], Ss = [(0, Bs.I)()], bs = [(0, Bs.I)()], Ws = [(0, Bs.I)()], cs = [(0, Bs.I)()], Hs = [(0, Bs.I)()], vs = [(0, Bs.I)()], Us = [(0, Bs.I)()], Ts = [(0, Bs.I)()], ys = [(0, Bs.A)()], Zs = [(0, Bs.I)()], (0, fs.h)(ss, null, ps, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapU" in ss,
            get: ss => ss.wrapU
          },
          metadata: Gs
        }, null, As), (0, fs.h)(ss, null, us, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapV" in ss,
            get: ss => ss.wrapV
          },
          metadata: Gs
        }, null, As), (0, fs.h)(ss, null, Rs, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: ss => "isCube" in ss,
            get: ss => ss.isCube
          },
          metadata: Gs
        }, null, As), (0, fs.h)(ss, null, Ss, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: ss => "is3D" in ss,
            get: ss => ss.is3D
          },
          metadata: Gs
        }, null, As), (0, fs.h)(ss, null, bs, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: ss => "is2DArray" in ss,
            get: ss => ss.is2DArray
          },
          metadata: Gs
        }, null, As), (0, fs.h)(ss, null, Ws, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: ss => "gammaSpace" in ss,
            get: ss => ss.gammaSpace
          },
          metadata: Gs
        }, null, As), (0, fs.h)(ss, null, vs, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodGenerationOffset" in ss,
            get: ss => ss.lodGenerationOffset
          },
          metadata: Gs
        }, null, As), (0, fs.h)(ss, null, Us, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodGenerationScale" in ss,
            get: ss => ss.lodGenerationScale
          },
          metadata: Gs
        }, null, As), (0, fs.h)(ss, null, Ts, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: ss => "linearSpecularLOD" in ss,
            get: ss => ss.linearSpecularLOD
          },
          metadata: Gs
        }, null, As), (0, fs.h)(ss, null, ys, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "irradianceTexture" in ss,
            get: ss => ss.irradianceTexture
          },
          metadata: Gs
        }, null, As), (0, fs.h)(null, null, ds, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, ds) => {
              ss.uniqueId = ds
            }
          },
          metadata: Gs
        }, zs, as), (0, fs.h)(null, null, xs, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, ds) => {
              ss.name = ds
            }
          },
          metadata: Gs
        }, ls, os), (0, fs.h)(null, null, Es, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: ss => "displayName" in ss,
            get: ss => ss.displayName,
            set: (ss, ds) => {
              ss.displayName = ds
            }
          },
          metadata: Gs
        }, ms, Is), (0, fs.h)(null, null, Ns, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, ds) => {
              ss.metadata = ds
            }
          },
          metadata: Gs
        }, Qs, ks), (0, fs.h)(null, null, ws, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "_hasAlpha" in ss,
            get: ss => ss._hasAlpha,
            set: (ss, ds) => {
              ss._hasAlpha = ds
            }
          },
          metadata: Gs
        }, Ps, ns), (0, fs.h)(null, null, Ls, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: ss => "_getAlphaFromRGB" in ss,
            get: ss => ss._getAlphaFromRGB,
            set: (ss, ds) => {
              ss._getAlphaFromRGB = ds
            }
          },
          metadata: Gs
        }, Ms, ts), (0, fs.h)(null, null, Vs, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: ss => "level" in ss,
            get: ss => ss.level,
            set: (ss, ds) => {
              ss.level = ds
            }
          },
          metadata: Gs
        }, hs, Ds), (0, fs.h)(null, null, Fs, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: ss => "_coordinatesIndex" in ss,
            get: ss => ss._coordinatesIndex,
            set: (ss, ds) => {
              ss._coordinatesIndex = ds
            }
          },
          metadata: Gs
        }, sj, jj), (0, fs.h)(null, null, is, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: ss => "optimizeUVAllocation" in ss,
            get: ss => ss.optimizeUVAllocation,
            set: (ss, ds) => {
              ss.optimizeUVAllocation = ds
            }
          },
          metadata: Gs
        }, dj, xj), (0, fs.h)(null, null, Os, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_coordinatesMode" in ss,
            get: ss => ss._coordinatesMode,
            set: (ss, ds) => {
              ss._coordinatesMode = ds
            }
          },
          metadata: Gs
        }, fj, Jj), (0, fs.h)(null, null, gs, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapR" in ss,
            get: ss => ss.wrapR,
            set: (ss, ds) => {
              ss.wrapR = ds
            }
          },
          metadata: Gs
        }, Bj, Gj), (0, fs.h)(null, null, es, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "anisotropicFilteringLevel" in ss,
            get: ss => ss.anisotropicFilteringLevel,
            set: (ss, ds) => {
              ss.anisotropicFilteringLevel = ds
            }
          },
          metadata: Gs
        }, Yj, Xj), (0, fs.h)(null, null, cs, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertZ" in ss,
            get: ss => ss.invertZ,
            set: (ss, ds) => {
              ss.invertZ = ds
            }
          },
          metadata: Gs
        }, rj, Ej), (0, fs.h)(null, null, Hs, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodLevelInAlpha" in ss,
            get: ss => ss.lodLevelInAlpha,
            set: (ss, ds) => {
              ss.lodLevelInAlpha = ds
            }
          },
          metadata: Gs
        }, qj, Nj), (0, fs.h)(null, null, Zs, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: ss => "isRenderTarget" in ss,
            get: ss => ss.isRenderTarget,
            set: (ss, ds) => {
              ss.isRenderTarget = ds
            }
          },
          metadata: Gs
        }, Kj, wj), Gs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Gs
        })
      })(), ss.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, ss
    })();
    (Ns = Ls.prototype).forceSphericalPolynomialsRecompute ?? (Ns.forceSphericalPolynomialsRecompute = (0, ws.g)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Ls.prototype, "sphericalPolynomial") || Object.defineProperty(Ls.prototype, "sphericalPolynomial", (0, ws.f)("BaseTexture", "sphericalPolynomial"))
  },
  44225: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => gs,
      i: () => ps
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(40298),
      Ys = xs(40273),
      Xs = xs(43715),
      rs = xs(40317),
      Es = xs(43610),
      qs = xs(43621),
      Ns = xs(43828),
      Ks = xs(40997),
      ws = xs(43777);

    function Ls(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const fs = ds.width,
        Bs = ds.height;
      if (ss instanceof Float32Array) {
        let ds = ss.byteLength / ss.BYTES_PER_ELEMENT;
        const xs = new Uint8Array(ds);
        for (; --ds >= 0;) {
          let fs = ss[ds];
          fs < 0 ? fs = 0 : fs > 1 && (fs = 1), xs[ds] = 255 * fs
        }
        ss = xs
      }
      const Gs = document.createElement("canvas");
      Gs.width = fs, Gs.height = Bs;
      const Ys = Gs.getContext("2d");
      if (!Ys) return null;
      const Xs = Ys.createImageData(fs, Bs);
      if (Xs.data.set(ss), Ys.putImageData(Xs, 0, 0), xs) {
        const ss = document.createElement("canvas");
        ss.width = fs, ss.height = Bs;
        const ds = ss.getContext("2d");
        return ds ? (ds.translate(0, Bs), ds.scale(1, -1), ds.drawImage(Gs, 0, 0), ss.toDataURL("image/png")) : null
      }
      return Gs.toDataURL("image/png")
    }

    function Vs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const fs = ss.getInternalTexture();
      if (!fs) return null;
      const Bs = ss._readPixelsSync(ds, xs);
      return Bs ? Ls(Bs, ss.getSize(), fs.invertY) : null
    }
    async function Fs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const fs = ss.getInternalTexture();
      if (!fs) return null;
      const Bs = await ss.readPixels(ds, xs);
      return Bs ? Ls(Bs, ss.getSize(), fs.invertY) : null
    }
    var is = xs(44170),
      Os = xs(43740);
    let ps = (() => {
        var ss;
        let ds, xs, Ls, ps, us, gs, es, Rs, Ss, bs, Ws, cs, Hs, vs = Xs.e,
          Us = [],
          Ts = [],
          ys = [],
          Zs = [],
          Cs = [],
          As = [],
          zs = [],
          as = [],
          ls = [],
          os = [],
          ms = [],
          Is = [],
          Qs = [],
          ks = [],
          Ps = [],
          ns = [],
          Ms = [],
          ts = [],
          hs = [],
          Ds = [],
          sj = [],
          jj = [],
          dj = [],
          xj = [],
          fj = [];
        return ss = class extends vs {
          static _CreateVideoTexture(ds, xs, fs) {
            arguments.length > 5 && void 0 !== arguments[5] || ss.TRILINEAR_SAMPLINGMODE;
            throw (0, Es.h)("VideoTexture")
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
          constructor(ds, xs, Bs, Ys) {
            let Xs, rs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.TRILINEAR_SAMPLINGMODE,
              Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ns = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              ws = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Ls = arguments.length > 9 ? arguments[9] : void 0,
              Vs = arguments.length > 10 ? arguments[10] : void 0,
              Fs = arguments.length > 11 ? arguments[11] : void 0,
              Os = arguments.length > 12 ? arguments[12] : void 0,
              ps = arguments.length > 13 ? arguments[13] : void 0;
            super(xs), this.url = ((0, fs.l)(this, Us), (0, fs.l)(this, Ts, null)), this.uOffset = ((0, fs.l)(this, ys), (0, fs.l)(this, Zs, 0)), this.vOffset = ((0, fs.l)(this, Cs), (0, fs.l)(this, As, 0)), this.uScale = ((0, fs.l)(this, zs), (0, fs.l)(this, as, 1)), this.vScale = ((0, fs.l)(this, ls), (0, fs.l)(this, os, 1)), this.uAng = ((0, fs.l)(this, ms), (0, fs.l)(this, Is, 0)), this.vAng = ((0, fs.l)(this, Qs), (0, fs.l)(this, ks, 0)), this.wAng = ((0, fs.l)(this, Ps), (0, fs.l)(this, ns, 0)), this.uRotationCenter = ((0, fs.l)(this, Ms), (0, fs.l)(this, ts, .5)), this.vRotationCenter = ((0, fs.l)(this, hs), (0, fs.l)(this, Ds, .5)), this.wRotationCenter = ((0, fs.l)(this, sj), (0, fs.l)(this, jj, .5)), this.homogeneousRotationInUVTransform = ((0, fs.l)(this, dj), (0, fs.l)(this, xj, !1)), this.inspectableCustomProperties = ((0, fs.l)(this, fj), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Gs.c, this._isBlocking = !0, this.name = ds || "", this.url = ds;
            let us = !1,
              gs = null,
              es = !0;
            "object" === typeof Bs && null !== Bs ? (Xs = Bs.noMipmap ?? !1, Ys = Bs.invertY ?? !is.b, rs = Bs.samplingMode ?? ss.TRILINEAR_SAMPLINGMODE, Es = Bs.onLoad ?? null, Ns = Bs.onError ?? null, Ks = Bs.buffer ?? null, ws = Bs.deleteBuffer ?? !1, Ls = Bs.format, Vs = Bs.mimeType, Fs = Bs.loaderOptions, Os = Bs.creationFlags, us = Bs.useSRGBBuffer ?? !1, gs = Bs.internalTexture ?? null, es = Bs.gammaSpace ?? es, ps = Bs.forcedExtension ?? ps) : Xs = !!Bs, this._gammaSpace = es, this._noMipmap = Xs, this._invertY = void 0 === Ys ? !is.b : Ys, this._initialSamplingMode = rs, this._buffer = Ks, this._deleteBuffer = ws, this._mimeType = Vs, this._loaderOptions = Fs, this._creationFlags = Os, this._useSRGBBuffer = us, this._forcedExtension = ps, void 0 !== Ls && (this._format = Ls);
            const Rs = this.x_(),
              Ss = this._getEngine();
            if (!Ss) return;
            Ss.onBeforeTextureInitObservable.notifyObservers(this);
            const bs = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Es && Es(), !this.isBlocking && Rs && Rs.resetCachedMaterial()
              },
              Ws = (ds, xs) => {
                this._loadingError = !0, this._errorObject = {
                  message: ds,
                  exception: xs
                }, Ns && Ns(ds, xs), ss.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !gs) return this._delayedOnLoad = bs, void(this._delayedOnError = Ws);
            if (this._texture = gs ?? this._getFromCache(this.url, Xs, rs, this._invertY, us, this.isCube), this._texture)
              if (this._texture.isReady) qs.b.SetImmediate((() => bs()));
              else {
                const ss = this._texture.onLoadedObservable.add(bs);
                this._texture.onErrorObservable.add((ds => {
                  Ws(ds.message, ds.exception), this._texture?.onLoadedObservable.remove(ss)
                }))
              }
            else if (Rs && Rs.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = bs, this._delayedOnError = Ws;
            else {
              try {
                this._texture = Ss.createTexture(this.url, Xs, this._invertY, Rs, rs, bs, Ws, this._buffer, void 0, this._format, this._forcedExtension, Vs, Fs, Os, us)
              } catch (cs) {
                throw Ws("error loading", cs), cs
              }
              ws && (this._buffer = null)
            }
          }
          updateURL(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              xs = arguments.length > 2 ? arguments[2] : void 0,
              fs = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.x_().markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ss), this.url = ss, this._buffer = ds, this._forcedExtension = fs, this.delayLoadState = 4;
            const Bs = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              Bs ? Bs() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), xs && xs()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const ss = this.x_();
            if (!ss) return;
            let ds = this.url;
            !ds && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (ds = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(ds, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? qs.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ss.IK().createTexture(ds, this._noMipmap, this._invertY, ss, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(ss, ds, xs, fs) {
            ss *= this._cachedUScale, ds *= this._cachedVScale, ss -= this.uRotationCenter * this._cachedUScale, ds -= this.vRotationCenter * this._cachedVScale, xs -= this.wRotationCenter, Ys.o.TransformCoordinatesFromFloatsToRef(ss, ds, xs, this._rowGenerationMatrix, fs), fs.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, fs.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, fs.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ss === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ss, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Ys.d.Zero(), this._rowGenerationMatrix = new Ys.d, this._t0 = Ys.o.Zero(), this._t1 = Ys.o.Zero(), this._t2 = Ys.o.Zero()), Ys.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Ys.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Ys.k.Matrix[0]), Ys.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Ys.k.Matrix[1]), Ys.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Ys.k.Matrix[2]), Ys.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Ys.k.Matrix[3]), Ys.k.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ys.k.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ys.k.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ys.k.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.yrs(this._t0), this._t2.yrs(this._t0), Ys.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const ds = this.x_();
            if (!ds) return this._cachedTextureMatrix;
            const xs = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && xs !== this._cachedIdentity3x2 && ds.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const ds = this.x_();
            if (!ds) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== ss.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === ds.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Ys.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Ys.d.Zero());
            const xs = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case ss.PLANAR_MODE:
                Ys.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case ss.PROJECTION_MODE: {
                Ys.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const ss = ds.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = ss.updateFlag, ss.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Ys.d.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return xs && ds.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const ds = {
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
            return Os.b.Clone((() => new ss(this._texture ? this._texture.url : null, this.x_(), ds)), this)
          }
          serialize() {
            const ds = this.name;
            ss.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const xs = super.serialize(ss._SerializeInternalTextureUniqueId);
            if (!xs) return null;
            if (ss.SerializeBuffers || ss.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) xs.base64String = this._buffer, xs.name = xs.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const ss = this.mimeType || "image/png";
              xs.base64String = `data:${ss};base64,${(0,ws.j)(this._buffer)}`
            } else(ss.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (xs.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Vs(this) : Fs(this));
            return xs.invertY = this._invertY, xs.samplingMode = this.samplingMode, xs._creationFlags = this._creationFlags, xs._useSRGBBuffer = this._useSRGBBuffer, ss._SerializeInternalTextureUniqueId && (xs.internalTextureUniqueId = this._texture?.uniqueId), xs.internalTextureLabel = this._texture?.label, xs.noMipmap = this._noMipmap, this.name = ds, xs
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(ds, xs, fs) {
            if (ds.customType) {
              const ss = Ns.b.Instantiate(ds.customType).Parse(ds, xs, fs);
              return ds.samplingMode && ss.updateSamplingMode && ss._samplingMode && ss._samplingMode !== ds.samplingMode && ss.updateSamplingMode(ds.samplingMode), ss
            }
            if (ds.isCube && !ds.isRenderTarget) return ss._CubeTextureParser(ds, xs, fs);
            const Bs = void 0 !== ds.internalTextureUniqueId;
            if (!ds.name && !ds.isRenderTarget && !Bs) return null;
            let Gs;
            if (Bs) {
              const ss = xs.IK().getLoadedTexturesCache();
              for (const xs of ss)
                if (xs.uniqueId === ds.internalTextureUniqueId) {
                  Gs = xs;
                  break
                }
            }
            const Ys = ss => {
              if (ss && ss._texture && (ss._texture._cachedWrapU = null, ss._texture._cachedWrapV = null, ss._texture._cachedWrapR = null), ds.samplingMode) {
                const xs = ds.samplingMode;
                ss && ss.samplingMode !== xs && ss.updateSamplingMode(xs)
              }
              if (ss && ds.animations)
                for (let xs = 0; xs < ds.animations.length; xs++) {
                  const fs = ds.animations[xs],
                    Bs = (0, rs.c)("BABYLON.Animation");
                  Bs && ss.animations.push(Bs.Parse(fs))
                }
              ss && ss._texture && (Bs && !Gs && ss._texture._setUniqueId(ds.internalTextureUniqueId), ss._texture.label = ds.internalTextureLabel)
            };
            return Os.b.Parse((() => {
              let Bs = !0;
              if (ds.noMipmap && (Bs = !1), ds.mirrorPlane) {
                const fs = ss._CreateMirror(ds.name, ds.renderTargetSize, xs, Bs);
                return fs._waitingRenderList = ds.renderList, fs.mirrorPlane = Ks.b.FromArray(ds.mirrorPlane), Ys(fs), fs
              }
              if (ds.isRenderTarget && !ds.base64String) {
                let fs = null;
                if (ds.isCube) {
                  if (xs.reflectionProbes)
                    for (let ss = 0; ss < xs.reflectionProbes.length; ss++) {
                      const fs = xs.reflectionProbes[ss];
                      if (fs.name === ds.name) return fs.cubeTexture
                    }
                } else fs = ss._CreateRenderTargetTexture(ds.name, ds.renderTargetSize, xs, Bs, ds._creationFlags ?? 0), fs._waitingRenderList = ds.renderList;
                return Ys(fs), fs
              }
              if (ds.isVideo) {
                const Gs = ss._CreateVideoTexture(fs + (ds.url || ds.name), fs + (ds.src || ds.url), xs, Bs, ds.invertY, ds.samplingMode, ds.settings || {});
                return Ys(Gs), Gs
              } {
                let Xs;
                if ("string" === typeof ds.base64String && ds.base64String && !Gs) {
                  const fs = {
                      buffer: ds.base64String,
                      noMipmap: !Bs,
                      invertY: ds.invertY,
                      samplingMode: ds.samplingMode,
                      useSRGBBuffer: ds._useSRGBBuffer ?? !1,
                      creationFlags: ds._creationFlags ?? 0,
                      onLoad: () => {
                        Ys(Xs)
                      }
                    },
                    Gs = ds.base64String,
                    rs = Gs.startsWith("data:") ? Gs.substring(5) : Gs;
                  Xs = ss.CreateFromBase64String("", rs, xs, fs), Xs.name = ds.name
                } else {
                  let rs;
                  rs = ds.name && (ds.name.indexOf("://") > 0 || ds.name.startsWith("data:")) ? ds.name : fs + ds.name, ds.url && (ds.url.startsWith("data:") || ss.UseSerializedUrlIfAny) && (rs = ds.url);
                  const Es = {
                    noMipmap: !Bs,
                    invertY: ds.invertY,
                    samplingMode: ds.samplingMode,
                    useSRGBBuffer: ds._useSRGBBuffer ?? !1,
                    creationFlags: ds._creationFlags ?? 0,
                    onLoad: () => {
                      Ys(Xs)
                    },
                    internalTexture: Gs
                  };
                  Xs = new ss(rs, xs, Es)
                }
                return Xs
              }
            }), ds, xs)
          }
          static CreateFromBase64String(ds, xs, fs, Bs, Gs) {
            let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss.TRILINEAR_SAMPLINGMODE;
            return new ss("data:" + xs, fs, Bs, Gs, Ys, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, ds, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(ds, xs, fs) {
            let Bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Gs = arguments.length > 4 ? arguments[4] : void 0,
              Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ss.TRILINEAR_SAMPLINGMODE,
              rs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Es = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              qs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              Ns = arguments.length > 10 ? arguments[10] : void 0,
              Ks = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== ds.substring(0, 5) && (ds = "data:" + ds), new ss(ds, fs, Gs, Ys, Xs, rs, Es, xs, Bs, qs, void 0, void 0, Ns, Ks)
          }
        }, (() => {
          const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(vs[Symbol.metadata] ?? null) : void 0;
          ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Ls = [(0, Bs.I)()], ps = [(0, Bs.I)()], us = [(0, Bs.I)()], gs = [(0, Bs.I)()], es = [(0, Bs.I)()], Rs = [(0, Bs.I)()], Ss = [(0, Bs.I)()], bs = [(0, Bs.I)()], Ws = [(0, Bs.I)()], cs = [(0, Bs.I)()], Hs = [(0, Bs.I)()], (0, fs.h)(ss, null, Hs, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: ss => "isBlocking" in ss,
              get: ss => ss.isBlocking
            },
            metadata: Gs
          }, null, Us), (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ss => "url" in ss,
              get: ss => ss.url,
              set: (ss, ds) => {
                ss.url = ds
              }
            },
            metadata: Gs
          }, Ts, ys), (0, fs.h)(null, null, xs, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "uOffset" in ss,
              get: ss => ss.uOffset,
              set: (ss, ds) => {
                ss.uOffset = ds
              }
            },
            metadata: Gs
          }, Zs, Cs), (0, fs.h)(null, null, Ls, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "vOffset" in ss,
              get: ss => ss.vOffset,
              set: (ss, ds) => {
                ss.vOffset = ds
              }
            },
            metadata: Gs
          }, As, zs), (0, fs.h)(null, null, ps, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "uScale" in ss,
              get: ss => ss.uScale,
              set: (ss, ds) => {
                ss.uScale = ds
              }
            },
            metadata: Gs
          }, as, ls), (0, fs.h)(null, null, us, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "vScale" in ss,
              get: ss => ss.vScale,
              set: (ss, ds) => {
                ss.vScale = ds
              }
            },
            metadata: Gs
          }, os, ms), (0, fs.h)(null, null, gs, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "uAng" in ss,
              get: ss => ss.uAng,
              set: (ss, ds) => {
                ss.uAng = ds
              }
            },
            metadata: Gs
          }, Is, Qs), (0, fs.h)(null, null, es, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "vAng" in ss,
              get: ss => ss.vAng,
              set: (ss, ds) => {
                ss.vAng = ds
              }
            },
            metadata: Gs
          }, ks, Ps), (0, fs.h)(null, null, Rs, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "wAng" in ss,
              get: ss => ss.wAng,
              set: (ss, ds) => {
                ss.wAng = ds
              }
            },
            metadata: Gs
          }, ns, Ms), (0, fs.h)(null, null, Ss, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "uRotationCenter" in ss,
              get: ss => ss.uRotationCenter,
              set: (ss, ds) => {
                ss.uRotationCenter = ds
              }
            },
            metadata: Gs
          }, ts, hs), (0, fs.h)(null, null, bs, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "vRotationCenter" in ss,
              get: ss => ss.vRotationCenter,
              set: (ss, ds) => {
                ss.vRotationCenter = ds
              }
            },
            metadata: Gs
          }, Ds, sj), (0, fs.h)(null, null, Ws, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "wRotationCenter" in ss,
              get: ss => ss.wRotationCenter,
              set: (ss, ds) => {
                ss.wRotationCenter = ds
              }
            },
            metadata: Gs
          }, jj, dj), (0, fs.h)(null, null, cs, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: ss => "homogeneousRotationInUVTransform" in ss,
              get: ss => ss.homogeneousRotationInUVTransform,
              set: (ss, ds) => {
                ss.homogeneousRotationInUVTransform = ds
              }
            },
            metadata: Gs
          }, xj, fj), Gs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gs
          })
        })(), ss.SerializeBuffers = !0, ss.ForceSerializeBuffers = !1, ss.OnTextureLoadErrorObservable = new Gs.c, ss._SerializeInternalTextureUniqueId = !1, ss._CubeTextureParser = (ss, ds, xs) => {
          throw (0, Es.h)("CubeTexture")
        }, ss._CreateMirror = (ss, ds, xs, fs) => {
          throw (0, Es.h)("MirrorTexture")
        }, ss._CreateRenderTargetTexture = (ss, ds, xs, fs, Bs) => {
          throw (0, Es.h)("RenderTargetTexture")
        }, ss.NEAREST_SAMPLINGMODE = 1, ss.NEAREST_NEAREST_MIPLINEAR = 8, ss.BILINEAR_SAMPLINGMODE = 2, ss.LINEAR_LINEAR_MIPNEAREST = 11, ss.TRILINEAR_SAMPLINGMODE = 3, ss.LINEAR_LINEAR_MIPLINEAR = 3, ss.NEAREST_NEAREST_MIPNEAREST = 4, ss.NEAREST_LINEAR_MIPNEAREST = 5, ss.NEAREST_LINEAR_MIPLINEAR = 6, ss.NEAREST_LINEAR = 7, ss.NEAREST_NEAREST = 1, ss.LINEAR_NEAREST_MIPNEAREST = 9, ss.LINEAR_NEAREST_MIPLINEAR = 10, ss.LINEAR_LINEAR = 2, ss.LINEAR_NEAREST = 12, ss.EXPLICIT_MODE = 0, ss.SPHERICAL_MODE = 1, ss.PLANAR_MODE = 2, ss.CUBIC_MODE = 3, ss.PROJECTION_MODE = 4, ss.SKYBOX_MODE = 5, ss.INVCUBIC_MODE = 6, ss.EQUIRECTANGULAR_MODE = 7, ss.FIXED_EQUIRECTANGULAR_MODE = 8, ss.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ss.CLAMP_ADDRESSMODE = 0, ss.WRAP_ADDRESSMODE = 1, ss.MIRROR_ADDRESSMODE = 2, ss.UseSerializedUrlIfAny = !1, ss
      })(),
      us = !1;

    function gs() {
      us || (us = !0, (0, rs.e)("BABYLON.Texture", ps), Os.b._TextureParser = ps.Parse)
    }
  },
  43732: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor(ss, ds) {
        this.width = ss, this.height = ds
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
      Xk(ss) {
        this.width = ss.width, this.height = ss.height
      }
      Bfs(ss, ds) {
        return this.width = ss, this.height = ds, this
      }
      set(ss, ds) {
        return this.Bfs(ss, ds)
      }
      multiplyByFloats(ss, ds) {
        return new fs(this.width * ss, this.height * ds)
      }
      clone() {
        return new fs(this.width, this.height)
      }
      equals(ss) {
        return !!ss && (this.width === ss.width && this.height === ss.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new fs(0, 0)
      }
      add(ss) {
        return new fs(this.width + ss.width, this.height + ss.height)
      }
      subtract(ss) {
        return new fs(this.width - ss.width, this.height - ss.height)
      }
      scale(ss) {
        return new fs(this.width * ss, this.height * ss)
      }
      static Lerp(ss, ds, xs) {
        const Bs = ss.width + (ds.width - ss.width) * xs,
          Gs = ss.height + (ds.height - ss.height) * xs;
        return new fs(Bs, Gs)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);