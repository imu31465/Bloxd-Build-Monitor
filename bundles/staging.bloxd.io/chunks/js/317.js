export const id = 317;
export const ids = [317];
export const modules = {
  43967: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    let Ps = !1
  },
  43527: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Bs
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(40093),
      bs = qs(40067),
      gs = qs(40091),
      vs = qs(40945),
      Fs = qs(43544);
    class zs {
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
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = Fs.b.Zero(), this._cachedBaseSize = Fs.b.Zero(), this._initialSamplingMode = 2, this._texture = zs._IsRenderTargetWrapper(ss) ? ss.texture : ss, this._texture && (this._engine = this._texture.hB(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(ss, this._texture, this._texture.generateMipMaps && Ms)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var Xs, ds = qs(43552),
      os = qs(43408);
    let Bs = (() => {
      var ss;
      let Ms, qs, Fs, Xs, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, cs, Ss, ps, Hs, Ks, ns, Is, ks, xs, Ls = zs,
        Ts = [],
        ls = [],
        As = [],
        fs = [],
        Rs = [],
        ys = [],
        Cs = [],
        es = [],
        hs = [],
        Ns = [],
        us = [],
        Vs = [],
        ws = [],
        rs = [],
        ms = [],
        sM = [],
        MM = [],
        qM = [],
        PM = [],
        aM = [],
        YM = [],
        bM = [],
        gM = [],
        vM = [],
        FM = [],
        zM = [],
        XM = [],
        dM = [],
        oM = [],
        BM = [],
        OM = [];
      return ss = class extends Ls {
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
          this.kN()?.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(ss) {
          ss !== this.isRGBD && (this._texture && (this._texture._isRGBD = ss), this.kN()?.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))))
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
          return this._uid || (this._uid = (0, vs.b)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(ss) {
          this._onDisposeObserver && this.lN.remove(this._onDisposeObserver), this._onDisposeObserver = this.lN.add(ss)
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
        constructor(Ms) {
          let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, Ps.m)(this, Ts), (0, Ps.m)(this, ls, void 0)), this.name = ((0, Ps.m)(this, As), (0, Ps.m)(this, fs, void 0)), this.displayName = ((0, Ps.m)(this, Rs), (0, Ps.m)(this, ys, void 0)), this.metadata = ((0, Ps.m)(this, Cs), (0, Ps.m)(this, es, null)), this._internalMetadata = (0, Ps.m)(this, hs), this.reservedDataStore = null, this._hasAlpha = (0, Ps.m)(this, Ns, !1), this._getAlphaFromRGB = ((0, Ps.m)(this, us), (0, Ps.m)(this, Vs, !1)), this.level = ((0, Ps.m)(this, ws), (0, Ps.m)(this, rs, 1)), this._coordinatesIndex = ((0, Ps.m)(this, ms), (0, Ps.m)(this, sM, 0)), this.optimizeUVAllocation = ((0, Ps.m)(this, MM), (0, Ps.m)(this, qM, !0)), this._coordinatesMode = ((0, Ps.m)(this, PM), (0, Ps.m)(this, aM, 0)), this.wrapR = ((0, Ps.m)(this, YM), (0, Ps.m)(this, bM, 1)), this.anisotropicFilteringLevel = ((0, Ps.m)(this, gM), (0, Ps.m)(this, vM, ss.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, Ps.m)(this, FM), !1), this._gammaSpace = !0, this.invertZ = (0, Ps.m)(this, zM, !1), this.lodLevelInAlpha = ((0, Ps.m)(this, XM), (0, Ps.m)(this, dM, !1)), this._dominantDirection = ((0, Ps.m)(this, oM), null), this.isRenderTarget = (0, Ps.m)(this, BM, !1), this._prefiltered = ((0, Ps.m)(this, OM), !1), this._forceSerialize = !1, this.animations = [], this.lN = new Ys.d, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, Ms ? ss._IsScene(Ms) ? this._scene = Ms : this._engine = Ms : this._scene = gs.d.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.hB()), this._texture = qs, this._uid = null
        }
        kN() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return bs.c.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return bs.c.IdentityReadOnly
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
        _getFromCache(ss, Ms, qs, Ps, as, Ys) {
          const bs = this._getEngine();
          if (!bs) return null;
          const gs = bs._getUseSRGBBuffer(!!as, Ms),
            vs = bs.getLoadedTexturesCache();
          for (let Fs = 0; Fs < vs.length; Fs++) {
            const bs = vs[Fs];
            if ((void 0 === as || gs === bs._useSRGBBuffer) && (void 0 === Ps || Ps === bs.invertY) && bs.url === ss && bs.generateMipMaps === !Ms && (!qs || qs === bs.samplingMode) && (void 0 === Ys || Ys === bs.isCube)) return bs.incrementReferences(), bs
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
          const ss = this.kN();
          ss && ss.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const Fs = this._getEngine();
          if (!Fs) return null;
          const zs = this.getSize();
          let Xs = zs.width,
            ds = zs.height;
          0 !== Ms && (Xs /= Math.pow(2, Ms), ds /= Math.pow(2, Ms), Xs = Math.round(Xs), ds = Math.round(ds)), gs = Math.min(Xs, gs), vs = Math.min(ds, vs);
          try {
            return this._texture.isCube || this._texture.is2DArray ? Fs._readTexturePixels(this._texture, gs, vs, ss, Ms, qs, Ps, as, Ys, bs) : Fs._readTexturePixels(this._texture, gs, vs, -1, Ms, qs, Ps, as, Ys, bs)
          } catch (os) {
            return null
          }
        }
        _readPixelsSync() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const Ys = this.getSize();
          let bs = Ys.width,
            gs = Ys.height;
          const vs = this._getEngine();
          if (!vs) return null;
          0 != Ms && (bs /= Math.pow(2, Ms), gs /= Math.pow(2, Ms), bs = Math.round(bs), gs = Math.round(gs));
          try {
            return this._texture.isCube ? vs._readTexturePixelsSync(this._texture, bs, gs, ss, Ms, qs, Ps, as) : vs._readTexturePixelsSync(this._texture, bs, gs, -1, Ms, qs, Ps, as)
          } catch (Fs) {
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
          this.lN.notifyObservers(this), this.lN.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !ss) return null;
          const Ms = ds.e.Serialize(this);
          return ds.e.AppendSerializedAnimations(this, Ms), Ms
        }
        static WhenAllReady(ss, Ms) {
          let qs = ss.length;
          if (0 !== qs)
            for (let Ps = 0; Ps < ss.length; Ps++) {
              const as = ss[Ps];
              if (as.isReady()) 0 === --qs && Ms();
              else {
                const ss = as.onLoadObservable;
                ss ? ss.addOnce((() => {
                  0 === --qs && Ms()
                })) : 0 === --qs && Ms()
              }
            } else Ms()
        }
        static _IsScene(ss) {
          return "Scene" === ss.getClassName()
        }
      }, (() => {
        const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ls[Symbol.metadata] ?? null) : void 0;
        Ms = [(0, as.M)()], qs = [(0, as.M)()], Fs = [(0, as.M)()], Xs = [(0, as.M)()], os = [(0, as.M)("hasAlpha")], Bs = [(0, as.M)("getAlphaFromRGB")], Os = [(0, as.M)()], is = [(0, as.M)("coordinatesIndex")], Ds = [(0, as.M)()], ts = [(0, as.M)("coordinatesMode")], Gs = [(0, as.M)()], Zs = [(0, as.M)()], Us = [(0, as.M)()], Qs = [(0, as.M)()], Ws = [(0, as.M)()], Es = [(0, as.M)()], cs = [(0, as.M)()], Ss = [(0, as.M)()], ps = [(0, as.M)()], Hs = [(0, as.M)()], Ks = [(0, as.M)()], ns = [(0, as.M)()], Is = [(0, as.M)()], ks = [(0, as.G)()], xs = [(0, as.M)()], (0, Ps.i)(ss, null, Gs, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapU" in ss,
            get: ss => ss.wrapU
          },
          metadata: Ys
        }, null, Ts), (0, Ps.i)(ss, null, Zs, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapV" in ss,
            get: ss => ss.wrapV
          },
          metadata: Ys
        }, null, Ts), (0, Ps.i)(ss, null, Ws, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: ss => "isCube" in ss,
            get: ss => ss.isCube
          },
          metadata: Ys
        }, null, Ts), (0, Ps.i)(ss, null, Es, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: ss => "is3D" in ss,
            get: ss => ss.is3D
          },
          metadata: Ys
        }, null, Ts), (0, Ps.i)(ss, null, cs, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: ss => "is2DArray" in ss,
            get: ss => ss.is2DArray
          },
          metadata: Ys
        }, null, Ts), (0, Ps.i)(ss, null, Ss, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: ss => "gammaSpace" in ss,
            get: ss => ss.gammaSpace
          },
          metadata: Ys
        }, null, Ts), (0, Ps.i)(ss, null, Ks, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodGenerationOffset" in ss,
            get: ss => ss.lodGenerationOffset
          },
          metadata: Ys
        }, null, Ts), (0, Ps.i)(ss, null, ns, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodGenerationScale" in ss,
            get: ss => ss.lodGenerationScale
          },
          metadata: Ys
        }, null, Ts), (0, Ps.i)(ss, null, Is, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: ss => "linearSpecularLOD" in ss,
            get: ss => ss.linearSpecularLOD
          },
          metadata: Ys
        }, null, Ts), (0, Ps.i)(ss, null, ks, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "irradianceTexture" in ss,
            get: ss => ss.irradianceTexture
          },
          metadata: Ys
        }, null, Ts), (0, Ps.i)(null, null, Ms, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, Ms) => {
              ss.uniqueId = Ms
            }
          },
          metadata: Ys
        }, ls, As), (0, Ps.i)(null, null, qs, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, Ms) => {
              ss.name = Ms
            }
          },
          metadata: Ys
        }, fs, Rs), (0, Ps.i)(null, null, Fs, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: ss => "displayName" in ss,
            get: ss => ss.displayName,
            set: (ss, Ms) => {
              ss.displayName = Ms
            }
          },
          metadata: Ys
        }, ys, Cs), (0, Ps.i)(null, null, Xs, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, Ms) => {
              ss.metadata = Ms
            }
          },
          metadata: Ys
        }, es, hs), (0, Ps.i)(null, null, os, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "_hasAlpha" in ss,
            get: ss => ss._hasAlpha,
            set: (ss, Ms) => {
              ss._hasAlpha = Ms
            }
          },
          metadata: Ys
        }, Ns, us), (0, Ps.i)(null, null, Bs, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: ss => "_getAlphaFromRGB" in ss,
            get: ss => ss._getAlphaFromRGB,
            set: (ss, Ms) => {
              ss._getAlphaFromRGB = Ms
            }
          },
          metadata: Ys
        }, Vs, ws), (0, Ps.i)(null, null, Os, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: ss => "level" in ss,
            get: ss => ss.level,
            set: (ss, Ms) => {
              ss.level = Ms
            }
          },
          metadata: Ys
        }, rs, ms), (0, Ps.i)(null, null, is, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: ss => "_coordinatesIndex" in ss,
            get: ss => ss._coordinatesIndex,
            set: (ss, Ms) => {
              ss._coordinatesIndex = Ms
            }
          },
          metadata: Ys
        }, sM, MM), (0, Ps.i)(null, null, Ds, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: ss => "optimizeUVAllocation" in ss,
            get: ss => ss.optimizeUVAllocation,
            set: (ss, Ms) => {
              ss.optimizeUVAllocation = Ms
            }
          },
          metadata: Ys
        }, qM, PM), (0, Ps.i)(null, null, ts, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_coordinatesMode" in ss,
            get: ss => ss._coordinatesMode,
            set: (ss, Ms) => {
              ss._coordinatesMode = Ms
            }
          },
          metadata: Ys
        }, aM, YM), (0, Ps.i)(null, null, Us, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapR" in ss,
            get: ss => ss.wrapR,
            set: (ss, Ms) => {
              ss.wrapR = Ms
            }
          },
          metadata: Ys
        }, bM, gM), (0, Ps.i)(null, null, Qs, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "anisotropicFilteringLevel" in ss,
            get: ss => ss.anisotropicFilteringLevel,
            set: (ss, Ms) => {
              ss.anisotropicFilteringLevel = Ms
            }
          },
          metadata: Ys
        }, vM, FM), (0, Ps.i)(null, null, ps, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertZ" in ss,
            get: ss => ss.invertZ,
            set: (ss, Ms) => {
              ss.invertZ = Ms
            }
          },
          metadata: Ys
        }, zM, XM), (0, Ps.i)(null, null, Hs, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodLevelInAlpha" in ss,
            get: ss => ss.lodLevelInAlpha,
            set: (ss, Ms) => {
              ss.lodLevelInAlpha = Ms
            }
          },
          metadata: Ys
        }, dM, oM), (0, Ps.i)(null, null, xs, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: ss => "isRenderTarget" in ss,
            get: ss => ss.isRenderTarget,
            set: (ss, Ms) => {
              ss.isRenderTarget = Ms
            }
          },
          metadata: Ys
        }, BM, OM), Ys && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ys
        })
      })(), ss.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, ss
    })();
    (Xs = Bs.prototype).forceSphericalPolynomialsRecompute ?? (Xs.forceSphericalPolynomialsRecompute = (0, os.k)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Bs.prototype, "sphericalPolynomial") || Object.defineProperty(Bs.prototype, "sphericalPolynomial", (0, os.g)("BaseTexture", "sphericalPolynomial"))
  },
  44014: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Us,
      e: () => Gs
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(40093),
      bs = qs(40067),
      gs = qs(43527),
      vs = qs(40115),
      Fs = qs(43408),
      zs = qs(43419),
      Xs = qs(43644),
      ds = qs(40809),
      os = qs(43598);

    function Bs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Ps = Ms.width,
        as = Ms.height;
      if (ss instanceof Float32Array) {
        let Ms = ss.byteLength / ss.BYTES_PER_ELEMENT;
        const qs = new Uint8Array(Ms);
        for (; --Ms >= 0;) {
          let Ps = ss[Ms];
          Ps < 0 ? Ps = 0 : Ps > 1 && (Ps = 1), qs[Ms] = 255 * Ps
        }
        ss = qs
      }
      const Ys = document.createElement("canvas");
      Ys.width = Ps, Ys.height = as;
      const bs = Ys.getContext("2d");
      if (!bs) return null;
      const gs = bs.createImageData(Ps, as);
      if (gs.data.set(ss), bs.putImageData(gs, 0, 0), qs) {
        const ss = document.createElement("canvas");
        ss.width = Ps, ss.height = as;
        const Ms = ss.getContext("2d");
        return Ms ? (Ms.translate(0, as), Ms.scale(1, -1), Ms.drawImage(Ys, 0, 0), ss.toDataURL("image/png")) : null
      }
      return Ys.toDataURL("image/png")
    }

    function Os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Ps = ss.getInternalTexture();
      if (!Ps) return null;
      const as = ss._readPixelsSync(Ms, qs);
      return as ? Bs(as, ss.getSize(), Ps.invertY) : null
    }
    async function is(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Ps = ss.getInternalTexture();
      if (!Ps) return null;
      const as = await ss.readPixels(Ms, qs);
      return as ? Bs(as, ss.getSize(), Ps.invertY) : null
    }
    var Ds = qs(43967),
      ts = qs(43552);
    let Gs = (() => {
        var ss;
        let Ms, qs, Bs, Gs, Zs, Us, Qs, Ws, Es, cs, Ss, ps, Hs, Ks = gs.d,
          ns = [],
          Is = [],
          ks = [],
          xs = [],
          Ls = [],
          Ts = [],
          ls = [],
          As = [],
          fs = [],
          Rs = [],
          ys = [],
          Cs = [],
          es = [],
          hs = [],
          Ns = [],
          us = [],
          Vs = [],
          ws = [],
          rs = [],
          ms = [],
          sM = [],
          MM = [],
          qM = [],
          PM = [],
          aM = [];
        return ss = class extends Ks {
          static _CreateVideoTexture(Ms, qs, Ps) {
            arguments.length > 5 && void 0 !== arguments[5] || ss.TRILINEAR_SAMPLINGMODE;
            throw (0, Fs.m)("VideoTexture")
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
          constructor(Ms, qs, as, bs) {
            let gs, vs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.TRILINEAR_SAMPLINGMODE,
              Fs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              ds = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              os = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Bs = arguments.length > 9 ? arguments[9] : void 0,
              Os = arguments.length > 10 ? arguments[10] : void 0,
              is = arguments.length > 11 ? arguments[11] : void 0,
              ts = arguments.length > 12 ? arguments[12] : void 0,
              Gs = arguments.length > 13 ? arguments[13] : void 0;
            super(qs), this.url = ((0, Ps.m)(this, ns), (0, Ps.m)(this, Is, null)), this.uOffset = ((0, Ps.m)(this, ks), (0, Ps.m)(this, xs, 0)), this.vOffset = ((0, Ps.m)(this, Ls), (0, Ps.m)(this, Ts, 0)), this.uScale = ((0, Ps.m)(this, ls), (0, Ps.m)(this, As, 1)), this.vScale = ((0, Ps.m)(this, fs), (0, Ps.m)(this, Rs, 1)), this.uAng = ((0, Ps.m)(this, ys), (0, Ps.m)(this, Cs, 0)), this.vAng = ((0, Ps.m)(this, es), (0, Ps.m)(this, hs, 0)), this.wAng = ((0, Ps.m)(this, Ns), (0, Ps.m)(this, us, 0)), this.uRotationCenter = ((0, Ps.m)(this, Vs), (0, Ps.m)(this, ws, .5)), this.vRotationCenter = ((0, Ps.m)(this, rs), (0, Ps.m)(this, ms, .5)), this.wRotationCenter = ((0, Ps.m)(this, sM), (0, Ps.m)(this, MM, .5)), this.homogeneousRotationInUVTransform = ((0, Ps.m)(this, qM), (0, Ps.m)(this, PM, !1)), this.inspectableCustomProperties = ((0, Ps.m)(this, aM), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Ys.d, this._isBlocking = !0, this.name = Ms || "", this.url = Ms;
            let Zs = !1,
              Us = null,
              Qs = !0;
            "object" === typeof as && null !== as ? (gs = as.noMipmap ?? !1, bs = as.invertY ?? !Ds.b, vs = as.samplingMode ?? ss.TRILINEAR_SAMPLINGMODE, Fs = as.onLoad ?? null, Xs = as.onError ?? null, ds = as.buffer ?? null, os = as.deleteBuffer ?? !1, Bs = as.format, Os = as.mimeType, is = as.loaderOptions, ts = as.creationFlags, Zs = as.useSRGBBuffer ?? !1, Us = as.internalTexture ?? null, Qs = as.gammaSpace ?? Qs, Gs = as.forcedExtension ?? Gs) : gs = !!as, this._gammaSpace = Qs, this._noMipmap = gs, this._invertY = void 0 === bs ? !Ds.b : bs, this._initialSamplingMode = vs, this._buffer = ds, this._deleteBuffer = os, this._mimeType = Os, this._loaderOptions = is, this._creationFlags = ts, this._useSRGBBuffer = Zs, this._forcedExtension = Gs, void 0 !== Bs && (this._format = Bs);
            const Ws = this.kN(),
              Es = this._getEngine();
            if (!Es) return;
            Es.onBeforeTextureInitObservable.notifyObservers(this);
            const cs = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Fs && Fs(), !this.isBlocking && Ws && Ws.resetCachedMaterial()
              },
              Ss = (Ms, qs) => {
                this._loadingError = !0, this._errorObject = {
                  message: Ms,
                  exception: qs
                }, Xs && Xs(Ms, qs), ss.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !Us) return this._delayedOnLoad = cs, void(this._delayedOnError = Ss);
            if (this._texture = Us ?? this._getFromCache(this.url, gs, vs, this._invertY, Zs, this.isCube), this._texture)
              if (this._texture.isReady) zs.c.SetImmediate((() => cs()));
              else {
                const ss = this._texture.onLoadedObservable.add(cs);
                this._texture.onErrorObservable.add((Ms => {
                  Ss(Ms.message, Ms.exception), this._texture?.onLoadedObservable.remove(ss)
                }))
              }
            else if (Ws && Ws.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = cs, this._delayedOnError = Ss;
            else {
              try {
                this._texture = Es.createTexture(this.url, gs, this._invertY, Ws, vs, cs, Ss, this._buffer, void 0, this._format, this._forcedExtension, Os, is, ts, Zs)
              } catch (ps) {
                throw Ss("error loading", ps), ps
              }
              os && (this._buffer = null)
            }
          }
          updateURL(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              qs = arguments.length > 2 ? arguments[2] : void 0,
              Ps = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.kN().markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ss), this.url = ss, this._buffer = Ms, this._forcedExtension = Ps, this.delayLoadState = 4;
            const as = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              as ? as() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), qs && qs()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const ss = this.kN();
            if (!ss) return;
            let Ms = this.url;
            !Ms && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Ms = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Ms, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? zs.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ss.hB().createTexture(Ms, this._noMipmap, this._invertY, ss, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(ss, Ms, qs, Ps) {
            ss *= this._cachedUScale, Ms *= this._cachedVScale, ss -= this.uRotationCenter * this._cachedUScale, Ms -= this.vRotationCenter * this._cachedVScale, qs -= this.wRotationCenter, bs.l.TransformCoordinatesFromFloatsToRef(ss, Ms, qs, this._rowGenerationMatrix, Ps), Ps.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, Ps.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, Ps.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ss === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ss, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = bs.c.Zero(), this._rowGenerationMatrix = new bs.c, this._t0 = bs.l.Zero(), this._t1 = bs.l.Zero(), this._t2 = bs.l.Zero()), bs.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (bs.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, bs.i.Matrix[0]), bs.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, bs.i.Matrix[1]), bs.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, bs.i.Matrix[2]), bs.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, bs.i.Matrix[3]), bs.i.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(bs.i.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(bs.i.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(bs.i.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.Mzs(this._t0), this._t2.Mzs(this._t0), bs.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Ms = this.kN();
            if (!Ms) return this._cachedTextureMatrix;
            const qs = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && qs !== this._cachedIdentity3x2 && Ms.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Ms = this.kN();
            if (!Ms) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== ss.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Ms.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = bs.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = bs.c.Zero());
            const qs = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case ss.PLANAR_MODE:
                bs.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case ss.PROJECTION_MODE: {
                bs.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const ss = Ms.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = ss.updateFlag, ss.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                bs.c.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return qs && Ms.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Ms = {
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
            return ts.e.Clone((() => new ss(this._texture ? this._texture.url : null, this.kN(), Ms)), this)
          }
          serialize() {
            const Ms = this.name;
            ss.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const qs = super.serialize(ss._SerializeInternalTextureUniqueId);
            if (!qs) return null;
            if (ss.SerializeBuffers || ss.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) qs.base64String = this._buffer, qs.name = qs.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const ss = this.mimeType || "image/png";
              qs.base64String = `data:${ss};base64,${(0,os.i)(this._buffer)}`
            } else(ss.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (qs.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Os(this) : is(this));
            return qs.invertY = this._invertY, qs.samplingMode = this.samplingMode, qs._creationFlags = this._creationFlags, qs._useSRGBBuffer = this._useSRGBBuffer, ss._SerializeInternalTextureUniqueId && (qs.internalTextureUniqueId = this._texture?.uniqueId), qs.internalTextureLabel = this._texture?.label, qs.noMipmap = this._noMipmap, this.name = Ms, qs
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Ms, qs, Ps) {
            if (Ms.customType) {
              const ss = Xs.b.Instantiate(Ms.customType).Parse(Ms, qs, Ps);
              return Ms.samplingMode && ss.updateSamplingMode && ss._samplingMode && ss._samplingMode !== Ms.samplingMode && ss.updateSamplingMode(Ms.samplingMode), ss
            }
            if (Ms.isCube && !Ms.isRenderTarget) return ss._CubeTextureParser(Ms, qs, Ps);
            const as = void 0 !== Ms.internalTextureUniqueId;
            if (!Ms.name && !Ms.isRenderTarget && !as) return null;
            let Ys;
            if (as) {
              const ss = qs.hB().getLoadedTexturesCache();
              for (const qs of ss)
                if (qs.uniqueId === Ms.internalTextureUniqueId) {
                  Ys = qs;
                  break
                }
            }
            const bs = ss => {
              if (ss && ss._texture && (ss._texture._cachedWrapU = null, ss._texture._cachedWrapV = null, ss._texture._cachedWrapR = null), Ms.samplingMode) {
                const qs = Ms.samplingMode;
                ss && ss.samplingMode !== qs && ss.updateSamplingMode(qs)
              }
              if (ss && Ms.animations)
                for (let qs = 0; qs < Ms.animations.length; qs++) {
                  const Ps = Ms.animations[qs],
                    as = (0, vs.b)("BABYLON.Animation");
                  as && ss.animations.push(as.Parse(Ps))
                }
              ss && ss._texture && (as && !Ys && ss._texture._setUniqueId(Ms.internalTextureUniqueId), ss._texture.label = Ms.internalTextureLabel)
            };
            return ts.e.Parse((() => {
              let as = !0;
              if (Ms.noMipmap && (as = !1), Ms.mirrorPlane) {
                const Ps = ss._CreateMirror(Ms.name, Ms.renderTargetSize, qs, as);
                return Ps._waitingRenderList = Ms.renderList, Ps.mirrorPlane = ds.b.FromArray(Ms.mirrorPlane), bs(Ps), Ps
              }
              if (Ms.isRenderTarget && !Ms.base64String) {
                let Ps = null;
                if (Ms.isCube) {
                  if (qs.reflectionProbes)
                    for (let ss = 0; ss < qs.reflectionProbes.length; ss++) {
                      const Ps = qs.reflectionProbes[ss];
                      if (Ps.name === Ms.name) return Ps.cubeTexture
                    }
                } else Ps = ss._CreateRenderTargetTexture(Ms.name, Ms.renderTargetSize, qs, as, Ms._creationFlags ?? 0), Ps._waitingRenderList = Ms.renderList;
                return bs(Ps), Ps
              }
              if (Ms.isVideo) {
                const Ys = ss._CreateVideoTexture(Ps + (Ms.url || Ms.name), Ps + (Ms.src || Ms.url), qs, as, Ms.invertY, Ms.samplingMode, Ms.settings || {});
                return bs(Ys), Ys
              } {
                let gs;
                if ("string" === typeof Ms.base64String && Ms.base64String && !Ys) {
                  const Ps = {
                      buffer: Ms.base64String,
                      noMipmap: !as,
                      invertY: Ms.invertY,
                      samplingMode: Ms.samplingMode,
                      useSRGBBuffer: Ms._useSRGBBuffer ?? !1,
                      creationFlags: Ms._creationFlags ?? 0,
                      onLoad: () => {
                        bs(gs)
                      }
                    },
                    Ys = Ms.base64String,
                    vs = Ys.startsWith("data:") ? Ys.substring(5) : Ys;
                  gs = ss.CreateFromBase64String("", vs, qs, Ps), gs.name = Ms.name
                } else {
                  let vs;
                  vs = Ms.name && (Ms.name.indexOf("://") > 0 || Ms.name.startsWith("data:")) ? Ms.name : Ps + Ms.name, Ms.url && (Ms.url.startsWith("data:") || ss.UseSerializedUrlIfAny) && (vs = Ms.url);
                  const Fs = {
                    noMipmap: !as,
                    invertY: Ms.invertY,
                    samplingMode: Ms.samplingMode,
                    useSRGBBuffer: Ms._useSRGBBuffer ?? !1,
                    creationFlags: Ms._creationFlags ?? 0,
                    onLoad: () => {
                      bs(gs)
                    },
                    internalTexture: Ys
                  };
                  gs = new ss(vs, qs, Fs)
                }
                return gs
              }
            }), Ms, qs)
          }
          static CreateFromBase64String(Ms, qs, Ps, as, Ys) {
            let bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss.TRILINEAR_SAMPLINGMODE;
            return new ss("data:" + qs, Ps, as, Ys, bs, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Ms, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Ms, qs, Ps) {
            let as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Ys = arguments.length > 4 ? arguments[4] : void 0,
              bs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              gs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ss.TRILINEAR_SAMPLINGMODE,
              vs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Fs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              zs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              Xs = arguments.length > 10 ? arguments[10] : void 0,
              ds = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Ms.substring(0, 5) && (Ms = "data:" + Ms), new ss(Ms, Ps, Ys, bs, gs, vs, Fs, qs, as, zs, void 0, void 0, Xs, ds)
          }
        }, (() => {
          const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ks[Symbol.metadata] ?? null) : void 0;
          Ms = [(0, as.M)()], qs = [(0, as.M)()], Bs = [(0, as.M)()], Gs = [(0, as.M)()], Zs = [(0, as.M)()], Us = [(0, as.M)()], Qs = [(0, as.M)()], Ws = [(0, as.M)()], Es = [(0, as.M)()], cs = [(0, as.M)()], Ss = [(0, as.M)()], ps = [(0, as.M)()], Hs = [(0, as.M)()], (0, Ps.i)(ss, null, Hs, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: ss => "isBlocking" in ss,
              get: ss => ss.isBlocking
            },
            metadata: Ys
          }, null, ns), (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ss => "url" in ss,
              get: ss => ss.url,
              set: (ss, Ms) => {
                ss.url = Ms
              }
            },
            metadata: Ys
          }, Is, ks), (0, Ps.i)(null, null, qs, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "uOffset" in ss,
              get: ss => ss.uOffset,
              set: (ss, Ms) => {
                ss.uOffset = Ms
              }
            },
            metadata: Ys
          }, xs, Ls), (0, Ps.i)(null, null, Bs, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "vOffset" in ss,
              get: ss => ss.vOffset,
              set: (ss, Ms) => {
                ss.vOffset = Ms
              }
            },
            metadata: Ys
          }, Ts, ls), (0, Ps.i)(null, null, Gs, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "uScale" in ss,
              get: ss => ss.uScale,
              set: (ss, Ms) => {
                ss.uScale = Ms
              }
            },
            metadata: Ys
          }, As, fs), (0, Ps.i)(null, null, Zs, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "vScale" in ss,
              get: ss => ss.vScale,
              set: (ss, Ms) => {
                ss.vScale = Ms
              }
            },
            metadata: Ys
          }, Rs, ys), (0, Ps.i)(null, null, Us, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "uAng" in ss,
              get: ss => ss.uAng,
              set: (ss, Ms) => {
                ss.uAng = Ms
              }
            },
            metadata: Ys
          }, Cs, es), (0, Ps.i)(null, null, Qs, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "vAng" in ss,
              get: ss => ss.vAng,
              set: (ss, Ms) => {
                ss.vAng = Ms
              }
            },
            metadata: Ys
          }, hs, Ns), (0, Ps.i)(null, null, Ws, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "wAng" in ss,
              get: ss => ss.wAng,
              set: (ss, Ms) => {
                ss.wAng = Ms
              }
            },
            metadata: Ys
          }, us, Vs), (0, Ps.i)(null, null, Es, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "uRotationCenter" in ss,
              get: ss => ss.uRotationCenter,
              set: (ss, Ms) => {
                ss.uRotationCenter = Ms
              }
            },
            metadata: Ys
          }, ws, rs), (0, Ps.i)(null, null, cs, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "vRotationCenter" in ss,
              get: ss => ss.vRotationCenter,
              set: (ss, Ms) => {
                ss.vRotationCenter = Ms
              }
            },
            metadata: Ys
          }, ms, sM), (0, Ps.i)(null, null, Ss, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "wRotationCenter" in ss,
              get: ss => ss.wRotationCenter,
              set: (ss, Ms) => {
                ss.wRotationCenter = Ms
              }
            },
            metadata: Ys
          }, MM, qM), (0, Ps.i)(null, null, ps, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: ss => "homogeneousRotationInUVTransform" in ss,
              get: ss => ss.homogeneousRotationInUVTransform,
              set: (ss, Ms) => {
                ss.homogeneousRotationInUVTransform = Ms
              }
            },
            metadata: Ys
          }, PM, aM), Ys && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ys
          })
        })(), ss.SerializeBuffers = !0, ss.ForceSerializeBuffers = !1, ss.OnTextureLoadErrorObservable = new Ys.d, ss._SerializeInternalTextureUniqueId = !1, ss._CubeTextureParser = (ss, Ms, qs) => {
          throw (0, Fs.m)("CubeTexture")
        }, ss._CreateMirror = (ss, Ms, qs, Ps) => {
          throw (0, Fs.m)("MirrorTexture")
        }, ss._CreateRenderTargetTexture = (ss, Ms, qs, Ps, as) => {
          throw (0, Fs.m)("RenderTargetTexture")
        }, ss.NEAREST_SAMPLINGMODE = 1, ss.NEAREST_NEAREST_MIPLINEAR = 8, ss.BILINEAR_SAMPLINGMODE = 2, ss.LINEAR_LINEAR_MIPNEAREST = 11, ss.TRILINEAR_SAMPLINGMODE = 3, ss.LINEAR_LINEAR_MIPLINEAR = 3, ss.NEAREST_NEAREST_MIPNEAREST = 4, ss.NEAREST_LINEAR_MIPNEAREST = 5, ss.NEAREST_LINEAR_MIPLINEAR = 6, ss.NEAREST_LINEAR = 7, ss.NEAREST_NEAREST = 1, ss.LINEAR_NEAREST_MIPNEAREST = 9, ss.LINEAR_NEAREST_MIPLINEAR = 10, ss.LINEAR_LINEAR = 2, ss.LINEAR_NEAREST = 12, ss.EXPLICIT_MODE = 0, ss.SPHERICAL_MODE = 1, ss.PLANAR_MODE = 2, ss.CUBIC_MODE = 3, ss.PROJECTION_MODE = 4, ss.SKYBOX_MODE = 5, ss.INVCUBIC_MODE = 6, ss.EQUIRECTANGULAR_MODE = 7, ss.FIXED_EQUIRECTANGULAR_MODE = 8, ss.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ss.CLAMP_ADDRESSMODE = 0, ss.WRAP_ADDRESSMODE = 1, ss.MIRROR_ADDRESSMODE = 2, ss.UseSerializedUrlIfAny = !1, ss
      })(),
      Zs = !1;

    function Us() {
      Zs || (Zs = !0, (0, vs.e)("BABYLON.Texture", Gs), ts.e._TextureParser = Gs.Parse)
    }
  },
  43544: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    class Ps {
      constructor(ss, Ms) {
        this.width = ss, this.height = Ms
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
      uL(ss) {
        this.width = ss.width, this.height = ss.height
      }
      BPs(ss, Ms) {
        return this.width = ss, this.height = Ms, this
      }
      set(ss, Ms) {
        return this.BPs(ss, Ms)
      }
      multiplyByFloats(ss, Ms) {
        return new Ps(this.width * ss, this.height * Ms)
      }
      clone() {
        return new Ps(this.width, this.height)
      }
      equals(ss) {
        return !!ss && (this.width === ss.width && this.height === ss.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new Ps(0, 0)
      }
      add(ss) {
        return new Ps(this.width + ss.width, this.height + ss.height)
      }
      subtract(ss) {
        return new Ps(this.width - ss.width, this.height - ss.height)
      }
      scale(ss) {
        return new Ps(this.width * ss, this.height * ss)
      }
      static Lerp(ss, Ms, qs) {
        const as = ss.width + (Ms.width - ss.width) * qs,
          Ys = ss.height + (Ms.height - ss.height) * qs;
        return new Ps(as, Ys)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);