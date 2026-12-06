export const id = 317;
export const ids = [317];
export const modules = {
  43986: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks
    });
    let ks = !1
  },
  43579: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => fs
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(40199),
      Ps = ts(40170),
      Os = ts(40194),
      zs = ts(40984),
      hs = ts(43601);
    class ps {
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
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = hs.c.Zero(), this._cachedBaseSize = hs.c.Zero(), this._initialSamplingMode = 2, this._texture = ps._IsRenderTargetWrapper(ss) ? ss.texture : ss, this._texture && (this._engine = this._texture.zH(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(ss, this._texture, this._texture.generateMipMaps && Cs)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var xs, Ds = ts(43608),
      qs = ts(43468);
    let fs = (() => {
      var ss;
      let Cs, ts, hs, xs, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as, Fs, Bs, bs, cs, Ks, Rs = ps,
        Ls = [],
        gs = [],
        Us = [],
        ys = [],
        Ws = [],
        is = [],
        rs = [],
        Zs = [],
        Qs = [],
        Is = [],
        Ys = [],
        ds = [],
        es = [],
        Ns = [],
        ms = [],
        sC = [],
        CC = [],
        tC = [],
        kC = [],
        oC = [],
        EC = [],
        PC = [],
        OC = [],
        zC = [],
        hC = [],
        pC = [],
        xC = [],
        DC = [],
        qC = [],
        fC = [],
        HC = [];
      return ss = class extends Rs {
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
          this.JY()?.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(ss) {
          ss !== this.isRGBD && (this._texture && (this._texture._isRGBD = ss), this.JY()?.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))))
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
          return this._uid || (this._uid = (0, zs.d)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(ss) {
          this._onDisposeObserver && this.mY.remove(this._onDisposeObserver), this._onDisposeObserver = this.mY.add(ss)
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
        constructor(Cs) {
          let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, ks.k)(this, Ls), (0, ks.k)(this, gs, void 0)), this.name = ((0, ks.k)(this, Us), (0, ks.k)(this, ys, void 0)), this.displayName = ((0, ks.k)(this, Ws), (0, ks.k)(this, is, void 0)), this.metadata = ((0, ks.k)(this, rs), (0, ks.k)(this, Zs, null)), this._internalMetadata = (0, ks.k)(this, Qs), this.reservedDataStore = null, this._hasAlpha = (0, ks.k)(this, Is, !1), this._getAlphaFromRGB = ((0, ks.k)(this, Ys), (0, ks.k)(this, ds, !1)), this.level = ((0, ks.k)(this, es), (0, ks.k)(this, Ns, 1)), this._coordinatesIndex = ((0, ks.k)(this, ms), (0, ks.k)(this, sC, 0)), this.optimizeUVAllocation = ((0, ks.k)(this, CC), (0, ks.k)(this, tC, !0)), this._coordinatesMode = ((0, ks.k)(this, kC), (0, ks.k)(this, oC, 0)), this.wrapR = ((0, ks.k)(this, EC), (0, ks.k)(this, PC, 1)), this.anisotropicFilteringLevel = ((0, ks.k)(this, OC), (0, ks.k)(this, zC, ss.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, ks.k)(this, hC), !1), this._gammaSpace = !0, this.invertZ = (0, ks.k)(this, pC, !1), this.lodLevelInAlpha = ((0, ks.k)(this, xC), (0, ks.k)(this, DC, !1)), this._dominantDirection = ((0, ks.k)(this, qC), null), this.isRenderTarget = (0, ks.k)(this, fC, !1), this._prefiltered = ((0, ks.k)(this, HC), !1), this._forceSerialize = !1, this.animations = [], this.mY = new Es.e, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, Cs ? ss._IsScene(Cs) ? this._scene = Cs : this._engine = Cs : this._scene = Os.e.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.zH()), this._texture = ts, this._uid = null
        }
        JY() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return Ps.b.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return Ps.b.IdentityReadOnly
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
        _getFromCache(ss, Cs, ts, ks, os, Es) {
          const Ps = this._getEngine();
          if (!Ps) return null;
          const Os = Ps._getUseSRGBBuffer(!!os, Cs),
            zs = Ps.getLoadedTexturesCache();
          for (let hs = 0; hs < zs.length; hs++) {
            const Ps = zs[hs];
            if ((void 0 === os || Os === Ps._useSRGBBuffer) && (void 0 === ks || ks === Ps.invertY) && Ps.url === ss && Ps.generateMipMaps === !Cs && (!ts || ts === Ps.samplingMode) && (void 0 === Es || Es === Ps.isCube)) return Ps.incrementReferences(), Ps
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
          const ss = this.JY();
          ss && ss.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            zs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const hs = this._getEngine();
          if (!hs) return null;
          const ps = this.getSize();
          let xs = ps.width,
            Ds = ps.height;
          0 !== Cs && (xs /= Math.pow(2, Cs), Ds /= Math.pow(2, Cs), xs = Math.round(xs), Ds = Math.round(Ds)), Os = Math.min(xs, Os), zs = Math.min(Ds, zs);
          try {
            return this._texture.isCube || this._texture.is2DArray ? hs._readTexturePixels(this._texture, Os, zs, ss, Cs, ts, ks, os, Es, Ps) : hs._readTexturePixels(this._texture, Os, zs, -1, Cs, ts, ks, os, Es, Ps)
          } catch (qs) {
            return null
          }
        }
        _readPixelsSync() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const Es = this.getSize();
          let Ps = Es.width,
            Os = Es.height;
          const zs = this._getEngine();
          if (!zs) return null;
          0 != Cs && (Ps /= Math.pow(2, Cs), Os /= Math.pow(2, Cs), Ps = Math.round(Ps), Os = Math.round(Os));
          try {
            return this._texture.isCube ? zs._readTexturePixelsSync(this._texture, Ps, Os, ss, Cs, ts, ks, os) : zs._readTexturePixelsSync(this._texture, Ps, Os, -1, Cs, ts, ks, os)
          } catch (hs) {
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
          this.mY.notifyObservers(this), this.mY.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !ss) return null;
          const Cs = Ds.c.Serialize(this);
          return Ds.c.AppendSerializedAnimations(this, Cs), Cs
        }
        static WhenAllReady(ss, Cs) {
          let ts = ss.length;
          if (0 !== ts)
            for (let ks = 0; ks < ss.length; ks++) {
              const os = ss[ks];
              if (os.isReady()) 0 === --ts && Cs();
              else {
                const ss = os.onLoadObservable;
                ss ? ss.addOnce((() => {
                  0 === --ts && Cs()
                })) : 0 === --ts && Cs()
              }
            } else Cs()
        }
        static _IsScene(ss) {
          return "Scene" === ss.getClassName()
        }
      }, (() => {
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(Rs[Symbol.metadata] ?? null) : void 0;
        Cs = [(0, os.C)()], ts = [(0, os.C)()], hs = [(0, os.C)()], xs = [(0, os.C)()], qs = [(0, os.C)("hasAlpha")], fs = [(0, os.C)("getAlphaFromRGB")], Hs = [(0, os.C)()], Ts = [(0, os.C)("coordinatesIndex")], Ms = [(0, os.C)()], ws = [(0, os.C)("coordinatesMode")], Xs = [(0, os.C)()], As = [(0, os.C)()], Ss = [(0, os.C)()], us = [(0, os.C)()], ns = [(0, os.C)()], vs = [(0, os.C)()], ls = [(0, os.C)()], Vs = [(0, os.C)()], Gs = [(0, os.C)()], as = [(0, os.C)()], Fs = [(0, os.C)()], Bs = [(0, os.C)()], bs = [(0, os.C)()], cs = [(0, os.t)()], Ks = [(0, os.C)()], (0, ks.h)(ss, null, Xs, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapU" in ss,
            get: ss => ss.wrapU
          },
          metadata: Es
        }, null, Ls), (0, ks.h)(ss, null, As, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapV" in ss,
            get: ss => ss.wrapV
          },
          metadata: Es
        }, null, Ls), (0, ks.h)(ss, null, ns, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: ss => "isCube" in ss,
            get: ss => ss.isCube
          },
          metadata: Es
        }, null, Ls), (0, ks.h)(ss, null, vs, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: ss => "is3D" in ss,
            get: ss => ss.is3D
          },
          metadata: Es
        }, null, Ls), (0, ks.h)(ss, null, ls, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: ss => "is2DArray" in ss,
            get: ss => ss.is2DArray
          },
          metadata: Es
        }, null, Ls), (0, ks.h)(ss, null, Vs, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: ss => "gammaSpace" in ss,
            get: ss => ss.gammaSpace
          },
          metadata: Es
        }, null, Ls), (0, ks.h)(ss, null, Fs, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodGenerationOffset" in ss,
            get: ss => ss.lodGenerationOffset
          },
          metadata: Es
        }, null, Ls), (0, ks.h)(ss, null, Bs, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodGenerationScale" in ss,
            get: ss => ss.lodGenerationScale
          },
          metadata: Es
        }, null, Ls), (0, ks.h)(ss, null, bs, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: ss => "linearSpecularLOD" in ss,
            get: ss => ss.linearSpecularLOD
          },
          metadata: Es
        }, null, Ls), (0, ks.h)(ss, null, cs, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "irradianceTexture" in ss,
            get: ss => ss.irradianceTexture
          },
          metadata: Es
        }, null, Ls), (0, ks.h)(null, null, Cs, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, Cs) => {
              ss.uniqueId = Cs
            }
          },
          metadata: Es
        }, gs, Us), (0, ks.h)(null, null, ts, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, Cs) => {
              ss.name = Cs
            }
          },
          metadata: Es
        }, ys, Ws), (0, ks.h)(null, null, hs, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: ss => "displayName" in ss,
            get: ss => ss.displayName,
            set: (ss, Cs) => {
              ss.displayName = Cs
            }
          },
          metadata: Es
        }, is, rs), (0, ks.h)(null, null, xs, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, Cs) => {
              ss.metadata = Cs
            }
          },
          metadata: Es
        }, Zs, Qs), (0, ks.h)(null, null, qs, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "_hasAlpha" in ss,
            get: ss => ss._hasAlpha,
            set: (ss, Cs) => {
              ss._hasAlpha = Cs
            }
          },
          metadata: Es
        }, Is, Ys), (0, ks.h)(null, null, fs, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: ss => "_getAlphaFromRGB" in ss,
            get: ss => ss._getAlphaFromRGB,
            set: (ss, Cs) => {
              ss._getAlphaFromRGB = Cs
            }
          },
          metadata: Es
        }, ds, es), (0, ks.h)(null, null, Hs, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: ss => "level" in ss,
            get: ss => ss.level,
            set: (ss, Cs) => {
              ss.level = Cs
            }
          },
          metadata: Es
        }, Ns, ms), (0, ks.h)(null, null, Ts, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: ss => "_coordinatesIndex" in ss,
            get: ss => ss._coordinatesIndex,
            set: (ss, Cs) => {
              ss._coordinatesIndex = Cs
            }
          },
          metadata: Es
        }, sC, CC), (0, ks.h)(null, null, Ms, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: ss => "optimizeUVAllocation" in ss,
            get: ss => ss.optimizeUVAllocation,
            set: (ss, Cs) => {
              ss.optimizeUVAllocation = Cs
            }
          },
          metadata: Es
        }, tC, kC), (0, ks.h)(null, null, ws, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_coordinatesMode" in ss,
            get: ss => ss._coordinatesMode,
            set: (ss, Cs) => {
              ss._coordinatesMode = Cs
            }
          },
          metadata: Es
        }, oC, EC), (0, ks.h)(null, null, Ss, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapR" in ss,
            get: ss => ss.wrapR,
            set: (ss, Cs) => {
              ss.wrapR = Cs
            }
          },
          metadata: Es
        }, PC, OC), (0, ks.h)(null, null, us, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "anisotropicFilteringLevel" in ss,
            get: ss => ss.anisotropicFilteringLevel,
            set: (ss, Cs) => {
              ss.anisotropicFilteringLevel = Cs
            }
          },
          metadata: Es
        }, zC, hC), (0, ks.h)(null, null, Gs, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertZ" in ss,
            get: ss => ss.invertZ,
            set: (ss, Cs) => {
              ss.invertZ = Cs
            }
          },
          metadata: Es
        }, pC, xC), (0, ks.h)(null, null, as, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodLevelInAlpha" in ss,
            get: ss => ss.lodLevelInAlpha,
            set: (ss, Cs) => {
              ss.lodLevelInAlpha = Cs
            }
          },
          metadata: Es
        }, DC, qC), (0, ks.h)(null, null, Ks, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: ss => "isRenderTarget" in ss,
            get: ss => ss.isRenderTarget,
            set: (ss, Cs) => {
              ss.isRenderTarget = Cs
            }
          },
          metadata: Es
        }, fC, HC), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        })
      })(), ss.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, ss
    })();
    (xs = fs.prototype).forceSphericalPolynomialsRecompute ?? (xs.forceSphericalPolynomialsRecompute = (0, qs.i)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(fs.prototype, "sphericalPolynomial") || Object.defineProperty(fs.prototype, "sphericalPolynomial", (0, qs.g)("BaseTexture", "sphericalPolynomial"))
  },
  44036: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ss,
      f: () => Xs
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(40199),
      Ps = ts(40170),
      Os = ts(43579),
      zs = ts(40220),
      hs = ts(43468),
      ps = ts(43478),
      xs = ts(43689),
      Ds = ts(40841),
      qs = ts(43652);

    function fs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ks = Cs.width,
        os = Cs.height;
      if (ss instanceof Float32Array) {
        let Cs = ss.byteLength / ss.BYTES_PER_ELEMENT;
        const ts = new Uint8Array(Cs);
        for (; --Cs >= 0;) {
          let ks = ss[Cs];
          ks < 0 ? ks = 0 : ks > 1 && (ks = 1), ts[Cs] = 255 * ks
        }
        ss = ts
      }
      const Es = document.createElement("canvas");
      Es.width = ks, Es.height = os;
      const Ps = Es.getContext("2d");
      if (!Ps) return null;
      const Os = Ps.createImageData(ks, os);
      if (Os.data.set(ss), Ps.putImageData(Os, 0, 0), ts) {
        const ss = document.createElement("canvas");
        ss.width = ks, ss.height = os;
        const Cs = ss.getContext("2d");
        return Cs ? (Cs.translate(0, os), Cs.scale(1, -1), Cs.drawImage(Es, 0, 0), ss.toDataURL("image/png")) : null
      }
      return Es.toDataURL("image/png")
    }

    function Hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const ks = ss.getInternalTexture();
      if (!ks) return null;
      const os = ss._readPixelsSync(Cs, ts);
      return os ? fs(os, ss.getSize(), ks.invertY) : null
    }
    async function Ts(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const ks = ss.getInternalTexture();
      if (!ks) return null;
      const os = await ss.readPixels(Cs, ts);
      return os ? fs(os, ss.getSize(), ks.invertY) : null
    }
    var Ms = ts(43986),
      ws = ts(43608);
    let Xs = (() => {
        var ss;
        let Cs, ts, fs, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as, Fs = Os.c,
          Bs = [],
          bs = [],
          cs = [],
          Ks = [],
          Rs = [],
          Ls = [],
          gs = [],
          Us = [],
          ys = [],
          Ws = [],
          is = [],
          rs = [],
          Zs = [],
          Qs = [],
          Is = [],
          Ys = [],
          ds = [],
          es = [],
          Ns = [],
          ms = [],
          sC = [],
          CC = [],
          tC = [],
          kC = [],
          oC = [];
        return ss = class extends Fs {
          static _CreateVideoTexture(Cs, ts, ks) {
            arguments.length > 5 && void 0 !== arguments[5] || ss.TRILINEAR_SAMPLINGMODE;
            throw (0, hs.j)("VideoTexture")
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
          constructor(Cs, ts, os, Ps) {
            let Os, zs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.TRILINEAR_SAMPLINGMODE,
              hs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Ds = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              qs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              fs = arguments.length > 9 ? arguments[9] : void 0,
              Hs = arguments.length > 10 ? arguments[10] : void 0,
              Ts = arguments.length > 11 ? arguments[11] : void 0,
              ws = arguments.length > 12 ? arguments[12] : void 0,
              Xs = arguments.length > 13 ? arguments[13] : void 0;
            super(ts), this.url = ((0, ks.k)(this, Bs), (0, ks.k)(this, bs, null)), this.uOffset = ((0, ks.k)(this, cs), (0, ks.k)(this, Ks, 0)), this.vOffset = ((0, ks.k)(this, Rs), (0, ks.k)(this, Ls, 0)), this.uScale = ((0, ks.k)(this, gs), (0, ks.k)(this, Us, 1)), this.vScale = ((0, ks.k)(this, ys), (0, ks.k)(this, Ws, 1)), this.uAng = ((0, ks.k)(this, is), (0, ks.k)(this, rs, 0)), this.vAng = ((0, ks.k)(this, Zs), (0, ks.k)(this, Qs, 0)), this.wAng = ((0, ks.k)(this, Is), (0, ks.k)(this, Ys, 0)), this.uRotationCenter = ((0, ks.k)(this, ds), (0, ks.k)(this, es, .5)), this.vRotationCenter = ((0, ks.k)(this, Ns), (0, ks.k)(this, ms, .5)), this.wRotationCenter = ((0, ks.k)(this, sC), (0, ks.k)(this, CC, .5)), this.homogeneousRotationInUVTransform = ((0, ks.k)(this, tC), (0, ks.k)(this, kC, !1)), this.inspectableCustomProperties = ((0, ks.k)(this, oC), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Es.e, this._isBlocking = !0, this.name = Cs || "", this.url = Cs;
            let As = !1,
              Ss = null,
              us = !0;
            "object" === typeof os && null !== os ? (Os = os.noMipmap ?? !1, Ps = os.invertY ?? !Ms.b, zs = os.samplingMode ?? ss.TRILINEAR_SAMPLINGMODE, hs = os.onLoad ?? null, xs = os.onError ?? null, Ds = os.buffer ?? null, qs = os.deleteBuffer ?? !1, fs = os.format, Hs = os.mimeType, Ts = os.loaderOptions, ws = os.creationFlags, As = os.useSRGBBuffer ?? !1, Ss = os.internalTexture ?? null, us = os.gammaSpace ?? us, Xs = os.forcedExtension ?? Xs) : Os = !!os, this._gammaSpace = us, this._noMipmap = Os, this._invertY = void 0 === Ps ? !Ms.b : Ps, this._initialSamplingMode = zs, this._buffer = Ds, this._deleteBuffer = qs, this._mimeType = Hs, this._loaderOptions = Ts, this._creationFlags = ws, this._useSRGBBuffer = As, this._forcedExtension = Xs, void 0 !== fs && (this._format = fs);
            const ns = this.JY(),
              vs = this._getEngine();
            if (!vs) return;
            vs.onBeforeTextureInitObservable.notifyObservers(this);
            const ls = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), hs && hs(), !this.isBlocking && ns && ns.resetCachedMaterial()
              },
              Vs = (Cs, ts) => {
                this._loadingError = !0, this._errorObject = {
                  message: Cs,
                  exception: ts
                }, xs && xs(Cs, ts), ss.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !Ss) return this._delayedOnLoad = ls, void(this._delayedOnError = Vs);
            if (this._texture = Ss ?? this._getFromCache(this.url, Os, zs, this._invertY, As, this.isCube), this._texture)
              if (this._texture.isReady) ps.b.SetImmediate((() => ls()));
              else {
                const ss = this._texture.onLoadedObservable.add(ls);
                this._texture.onErrorObservable.add((Cs => {
                  Vs(Cs.message, Cs.exception), this._texture?.onLoadedObservable.remove(ss)
                }))
              }
            else if (ns && ns.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = ls, this._delayedOnError = Vs;
            else {
              try {
                this._texture = vs.createTexture(this.url, Os, this._invertY, ns, zs, ls, Vs, this._buffer, void 0, this._format, this._forcedExtension, Hs, Ts, ws, As)
              } catch (Gs) {
                throw Vs("error loading", Gs), Gs
              }
              qs && (this._buffer = null)
            }
          }
          updateURL(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              ts = arguments.length > 2 ? arguments[2] : void 0,
              ks = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.JY().markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ss), this.url = ss, this._buffer = Cs, this._forcedExtension = ks, this.delayLoadState = 4;
            const os = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              os ? os() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), ts && ts()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const ss = this.JY();
            if (!ss) return;
            let Cs = this.url;
            !Cs && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Cs = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Cs, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? ps.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ss.zH().createTexture(Cs, this._noMipmap, this._invertY, ss, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(ss, Cs, ts, ks) {
            ss *= this._cachedUScale, Cs *= this._cachedVScale, ss -= this.uRotationCenter * this._cachedUScale, Cs -= this.vRotationCenter * this._cachedVScale, ts -= this.wRotationCenter, Ps.r.TransformCoordinatesFromFloatsToRef(ss, Cs, ts, this._rowGenerationMatrix, ks), ks.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, ks.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, ks.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ss === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ss, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Ps.b.Zero(), this._rowGenerationMatrix = new Ps.b, this._t0 = Ps.r.Zero(), this._t1 = Ps.r.Zero(), this._t2 = Ps.r.Zero()), Ps.b.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Ps.b.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Ps.j.Matrix[0]), Ps.b.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Ps.j.Matrix[1]), Ps.b.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Ps.j.Matrix[2]), Ps.b.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Ps.j.Matrix[3]), Ps.j.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ps.j.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ps.j.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ps.j.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.Sps(this._t0), this._t2.Sps(this._t0), Ps.b.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Cs = this.JY();
            if (!Cs) return this._cachedTextureMatrix;
            const ts = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && ts !== this._cachedIdentity3x2 && Cs.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Cs = this.JY();
            if (!Cs) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== ss.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Cs.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Ps.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Ps.b.Zero());
            const ts = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case ss.PLANAR_MODE:
                Ps.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case ss.PROJECTION_MODE: {
                Ps.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const ss = Cs.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = ss.updateFlag, ss.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Ps.b.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return ts && Cs.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Cs = {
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
            return ws.c.Clone((() => new ss(this._texture ? this._texture.url : null, this.JY(), Cs)), this)
          }
          serialize() {
            const Cs = this.name;
            ss.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const ts = super.serialize(ss._SerializeInternalTextureUniqueId);
            if (!ts) return null;
            if (ss.SerializeBuffers || ss.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) ts.base64String = this._buffer, ts.name = ts.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const ss = this.mimeType || "image/png";
              ts.base64String = `data:${ss};base64,${(0,qs.i)(this._buffer)}`
            } else(ss.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (ts.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Hs(this) : Ts(this));
            return ts.invertY = this._invertY, ts.samplingMode = this.samplingMode, ts._creationFlags = this._creationFlags, ts._useSRGBBuffer = this._useSRGBBuffer, ss._SerializeInternalTextureUniqueId && (ts.internalTextureUniqueId = this._texture?.uniqueId), ts.internalTextureLabel = this._texture?.label, ts.noMipmap = this._noMipmap, this.name = Cs, ts
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Cs, ts, ks) {
            if (Cs.customType) {
              const ss = xs.c.Instantiate(Cs.customType).Parse(Cs, ts, ks);
              return Cs.samplingMode && ss.updateSamplingMode && ss._samplingMode && ss._samplingMode !== Cs.samplingMode && ss.updateSamplingMode(Cs.samplingMode), ss
            }
            if (Cs.isCube && !Cs.isRenderTarget) return ss._CubeTextureParser(Cs, ts, ks);
            const os = void 0 !== Cs.internalTextureUniqueId;
            if (!Cs.name && !Cs.isRenderTarget && !os) return null;
            let Es;
            if (os) {
              const ss = ts.zH().getLoadedTexturesCache();
              for (const ts of ss)
                if (ts.uniqueId === Cs.internalTextureUniqueId) {
                  Es = ts;
                  break
                }
            }
            const Ps = ss => {
              if (ss && ss._texture && (ss._texture._cachedWrapU = null, ss._texture._cachedWrapV = null, ss._texture._cachedWrapR = null), Cs.samplingMode) {
                const ts = Cs.samplingMode;
                ss && ss.samplingMode !== ts && ss.updateSamplingMode(ts)
              }
              if (ss && Cs.animations)
                for (let ts = 0; ts < Cs.animations.length; ts++) {
                  const ks = Cs.animations[ts],
                    os = (0, zs.e)("BABYLON.Animation");
                  os && ss.animations.push(os.Parse(ks))
                }
              ss && ss._texture && (os && !Es && ss._texture._setUniqueId(Cs.internalTextureUniqueId), ss._texture.label = Cs.internalTextureLabel)
            };
            return ws.c.Parse((() => {
              let os = !0;
              if (Cs.noMipmap && (os = !1), Cs.mirrorPlane) {
                const ks = ss._CreateMirror(Cs.name, Cs.renderTargetSize, ts, os);
                return ks._waitingRenderList = Cs.renderList, ks.mirrorPlane = Ds.c.FromArray(Cs.mirrorPlane), Ps(ks), ks
              }
              if (Cs.isRenderTarget && !Cs.base64String) {
                let ks = null;
                if (Cs.isCube) {
                  if (ts.reflectionProbes)
                    for (let ss = 0; ss < ts.reflectionProbes.length; ss++) {
                      const ks = ts.reflectionProbes[ss];
                      if (ks.name === Cs.name) return ks.cubeTexture
                    }
                } else ks = ss._CreateRenderTargetTexture(Cs.name, Cs.renderTargetSize, ts, os, Cs._creationFlags ?? 0), ks._waitingRenderList = Cs.renderList;
                return Ps(ks), ks
              }
              if (Cs.isVideo) {
                const Es = ss._CreateVideoTexture(ks + (Cs.url || Cs.name), ks + (Cs.src || Cs.url), ts, os, Cs.invertY, Cs.samplingMode, Cs.settings || {});
                return Ps(Es), Es
              } {
                let Os;
                if ("string" === typeof Cs.base64String && Cs.base64String && !Es) {
                  const ks = {
                      buffer: Cs.base64String,
                      noMipmap: !os,
                      invertY: Cs.invertY,
                      samplingMode: Cs.samplingMode,
                      useSRGBBuffer: Cs._useSRGBBuffer ?? !1,
                      creationFlags: Cs._creationFlags ?? 0,
                      onLoad: () => {
                        Ps(Os)
                      }
                    },
                    Es = Cs.base64String,
                    zs = Es.startsWith("data:") ? Es.substring(5) : Es;
                  Os = ss.CreateFromBase64String("", zs, ts, ks), Os.name = Cs.name
                } else {
                  let zs;
                  zs = Cs.name && (Cs.name.indexOf("://") > 0 || Cs.name.startsWith("data:")) ? Cs.name : ks + Cs.name, Cs.url && (Cs.url.startsWith("data:") || ss.UseSerializedUrlIfAny) && (zs = Cs.url);
                  const hs = {
                    noMipmap: !os,
                    invertY: Cs.invertY,
                    samplingMode: Cs.samplingMode,
                    useSRGBBuffer: Cs._useSRGBBuffer ?? !1,
                    creationFlags: Cs._creationFlags ?? 0,
                    onLoad: () => {
                      Ps(Os)
                    },
                    internalTexture: Es
                  };
                  Os = new ss(zs, ts, hs)
                }
                return Os
              }
            }), Cs, ts)
          }
          static CreateFromBase64String(Cs, ts, ks, os, Es) {
            let Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss.TRILINEAR_SAMPLINGMODE;
            return new ss("data:" + ts, ks, os, Es, Ps, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Cs, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Cs, ts, ks) {
            let os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Es = arguments.length > 4 ? arguments[4] : void 0,
              Ps = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Os = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ss.TRILINEAR_SAMPLINGMODE,
              zs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              hs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              ps = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              xs = arguments.length > 10 ? arguments[10] : void 0,
              Ds = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Cs.substring(0, 5) && (Cs = "data:" + Cs), new ss(Cs, ks, Es, Ps, Os, zs, hs, ts, os, ps, void 0, void 0, xs, Ds)
          }
        }, (() => {
          const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fs[Symbol.metadata] ?? null) : void 0;
          Cs = [(0, os.C)()], ts = [(0, os.C)()], fs = [(0, os.C)()], Xs = [(0, os.C)()], As = [(0, os.C)()], Ss = [(0, os.C)()], us = [(0, os.C)()], ns = [(0, os.C)()], vs = [(0, os.C)()], ls = [(0, os.C)()], Vs = [(0, os.C)()], Gs = [(0, os.C)()], as = [(0, os.C)()], (0, ks.h)(ss, null, as, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: ss => "isBlocking" in ss,
              get: ss => ss.isBlocking
            },
            metadata: Es
          }, null, Bs), (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ss => "url" in ss,
              get: ss => ss.url,
              set: (ss, Cs) => {
                ss.url = Cs
              }
            },
            metadata: Es
          }, bs, cs), (0, ks.h)(null, null, ts, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "uOffset" in ss,
              get: ss => ss.uOffset,
              set: (ss, Cs) => {
                ss.uOffset = Cs
              }
            },
            metadata: Es
          }, Ks, Rs), (0, ks.h)(null, null, fs, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "vOffset" in ss,
              get: ss => ss.vOffset,
              set: (ss, Cs) => {
                ss.vOffset = Cs
              }
            },
            metadata: Es
          }, Ls, gs), (0, ks.h)(null, null, Xs, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "uScale" in ss,
              get: ss => ss.uScale,
              set: (ss, Cs) => {
                ss.uScale = Cs
              }
            },
            metadata: Es
          }, Us, ys), (0, ks.h)(null, null, As, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "vScale" in ss,
              get: ss => ss.vScale,
              set: (ss, Cs) => {
                ss.vScale = Cs
              }
            },
            metadata: Es
          }, Ws, is), (0, ks.h)(null, null, Ss, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "uAng" in ss,
              get: ss => ss.uAng,
              set: (ss, Cs) => {
                ss.uAng = Cs
              }
            },
            metadata: Es
          }, rs, Zs), (0, ks.h)(null, null, us, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "vAng" in ss,
              get: ss => ss.vAng,
              set: (ss, Cs) => {
                ss.vAng = Cs
              }
            },
            metadata: Es
          }, Qs, Is), (0, ks.h)(null, null, ns, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "wAng" in ss,
              get: ss => ss.wAng,
              set: (ss, Cs) => {
                ss.wAng = Cs
              }
            },
            metadata: Es
          }, Ys, ds), (0, ks.h)(null, null, vs, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "uRotationCenter" in ss,
              get: ss => ss.uRotationCenter,
              set: (ss, Cs) => {
                ss.uRotationCenter = Cs
              }
            },
            metadata: Es
          }, es, Ns), (0, ks.h)(null, null, ls, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "vRotationCenter" in ss,
              get: ss => ss.vRotationCenter,
              set: (ss, Cs) => {
                ss.vRotationCenter = Cs
              }
            },
            metadata: Es
          }, ms, sC), (0, ks.h)(null, null, Vs, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "wRotationCenter" in ss,
              get: ss => ss.wRotationCenter,
              set: (ss, Cs) => {
                ss.wRotationCenter = Cs
              }
            },
            metadata: Es
          }, CC, tC), (0, ks.h)(null, null, Gs, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: ss => "homogeneousRotationInUVTransform" in ss,
              get: ss => ss.homogeneousRotationInUVTransform,
              set: (ss, Cs) => {
                ss.homogeneousRotationInUVTransform = Cs
              }
            },
            metadata: Es
          }, kC, oC), Es && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Es
          })
        })(), ss.SerializeBuffers = !0, ss.ForceSerializeBuffers = !1, ss.OnTextureLoadErrorObservable = new Es.e, ss._SerializeInternalTextureUniqueId = !1, ss._CubeTextureParser = (ss, Cs, ts) => {
          throw (0, hs.j)("CubeTexture")
        }, ss._CreateMirror = (ss, Cs, ts, ks) => {
          throw (0, hs.j)("MirrorTexture")
        }, ss._CreateRenderTargetTexture = (ss, Cs, ts, ks, os) => {
          throw (0, hs.j)("RenderTargetTexture")
        }, ss.NEAREST_SAMPLINGMODE = 1, ss.NEAREST_NEAREST_MIPLINEAR = 8, ss.BILINEAR_SAMPLINGMODE = 2, ss.LINEAR_LINEAR_MIPNEAREST = 11, ss.TRILINEAR_SAMPLINGMODE = 3, ss.LINEAR_LINEAR_MIPLINEAR = 3, ss.NEAREST_NEAREST_MIPNEAREST = 4, ss.NEAREST_LINEAR_MIPNEAREST = 5, ss.NEAREST_LINEAR_MIPLINEAR = 6, ss.NEAREST_LINEAR = 7, ss.NEAREST_NEAREST = 1, ss.LINEAR_NEAREST_MIPNEAREST = 9, ss.LINEAR_NEAREST_MIPLINEAR = 10, ss.LINEAR_LINEAR = 2, ss.LINEAR_NEAREST = 12, ss.EXPLICIT_MODE = 0, ss.SPHERICAL_MODE = 1, ss.PLANAR_MODE = 2, ss.CUBIC_MODE = 3, ss.PROJECTION_MODE = 4, ss.SKYBOX_MODE = 5, ss.INVCUBIC_MODE = 6, ss.EQUIRECTANGULAR_MODE = 7, ss.FIXED_EQUIRECTANGULAR_MODE = 8, ss.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ss.CLAMP_ADDRESSMODE = 0, ss.WRAP_ADDRESSMODE = 1, ss.MIRROR_ADDRESSMODE = 2, ss.UseSerializedUrlIfAny = !1, ss
      })(),
      As = !1;

    function Ss() {
      As || (As = !0, (0, zs.g)("BABYLON.Texture", Xs), ws.c._TextureParser = Xs.Parse)
    }
  },
  43601: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    class ks {
      constructor(ss, Cs) {
        this.width = ss, this.height = Cs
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
      UW(ss) {
        this.width = ss.width, this.height = ss.height
      }
      Bks(ss, Cs) {
        return this.width = ss, this.height = Cs, this
      }
      set(ss, Cs) {
        return this.Bks(ss, Cs)
      }
      multiplyByFloats(ss, Cs) {
        return new ks(this.width * ss, this.height * Cs)
      }
      clone() {
        return new ks(this.width, this.height)
      }
      equals(ss) {
        return !!ss && (this.width === ss.width && this.height === ss.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new ks(0, 0)
      }
      add(ss) {
        return new ks(this.width + ss.width, this.height + ss.height)
      }
      subtract(ss) {
        return new ks(this.width - ss.width, this.height - ss.height)
      }
      scale(ss) {
        return new ks(this.width * ss, this.height * ss)
      }
      static Lerp(ss, Cs, ts) {
        const os = ss.width + (Cs.width - ss.width) * ts,
          Es = ss.height + (Cs.height - ss.height) * ts;
        return new ks(os, Es)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);