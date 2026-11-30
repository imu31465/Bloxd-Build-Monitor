export const id = 298;
export const ids = [298];
export const modules = {
  42819: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts
    });
    let Ts = !1
  },
  42393: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Os
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(39081),
      Ks = fs(39049),
      ls = fs(39074),
      Fs = fs(39913),
      vs = fs(42419);
    class Us {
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
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = vs.d.Zero(), this._cachedBaseSize = vs.d.Zero(), this._initialSamplingMode = 2, this._texture = Us._IsRenderTargetWrapper(ss) ? ss.texture : ss, this._texture && (this._engine = this._texture.tO(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(ss, this._texture, this._texture.generateMipMaps && Qs)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var Hs, as = fs(42422),
      Bs = fs(42282);
    let Os = (() => {
      var ss;
      let Qs, fs, vs, Hs, Bs, Os, As, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks, hs, Zs, Ls, ds, ts, rs, us, Is, ps, xs = Us,
        qs = [],
        ms = [],
        is = [],
        Vs = [],
        Es = [],
        zs = [],
        Ys = [],
        gs = [],
        bs = [],
        Ws = [],
        Xs = [],
        Rs = [],
        Ps = [],
        os = [],
        Ss = [],
        sQ = [],
        QQ = [],
        fQ = [],
        TQ = [],
        wQ = [],
        DQ = [],
        KQ = [],
        lQ = [],
        FQ = [],
        vQ = [],
        UQ = [],
        HQ = [],
        aQ = [],
        BQ = [],
        OQ = [],
        AQ = [];
      return ss = class extends xs {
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
          this.Rm()?.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(ss) {
          ss !== this.isRGBD && (this._texture && (this._texture._isRGBD = ss), this.Rm()?.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))))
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
          return this._uid || (this._uid = (0, Fs.e)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(ss) {
          this._onDisposeObserver && this.sV.remove(this._onDisposeObserver), this._onDisposeObserver = this.sV.add(ss)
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
        constructor(Qs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, Ts.l)(this, qs), (0, Ts.l)(this, ms, void 0)), this.name = ((0, Ts.l)(this, is), (0, Ts.l)(this, Vs, void 0)), this.displayName = ((0, Ts.l)(this, Es), (0, Ts.l)(this, zs, void 0)), this.metadata = ((0, Ts.l)(this, Ys), (0, Ts.l)(this, gs, null)), this._internalMetadata = (0, Ts.l)(this, bs), this.reservedDataStore = null, this._hasAlpha = (0, Ts.l)(this, Ws, !1), this._getAlphaFromRGB = ((0, Ts.l)(this, Xs), (0, Ts.l)(this, Rs, !1)), this.level = ((0, Ts.l)(this, Ps), (0, Ts.l)(this, os, 1)), this._coordinatesIndex = ((0, Ts.l)(this, Ss), (0, Ts.l)(this, sQ, 0)), this.optimizeUVAllocation = ((0, Ts.l)(this, QQ), (0, Ts.l)(this, fQ, !0)), this._coordinatesMode = ((0, Ts.l)(this, TQ), (0, Ts.l)(this, wQ, 0)), this.wrapR = ((0, Ts.l)(this, DQ), (0, Ts.l)(this, KQ, 1)), this.anisotropicFilteringLevel = ((0, Ts.l)(this, lQ), (0, Ts.l)(this, FQ, ss.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, Ts.l)(this, vQ), !1), this._gammaSpace = !0, this.invertZ = (0, Ts.l)(this, UQ, !1), this.lodLevelInAlpha = ((0, Ts.l)(this, HQ), (0, Ts.l)(this, aQ, !1)), this._dominantDirection = ((0, Ts.l)(this, BQ), null), this.isRenderTarget = (0, Ts.l)(this, OQ, !1), this._prefiltered = ((0, Ts.l)(this, AQ), !1), this._forceSerialize = !1, this.animations = [], this.sV = new Ds.e, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, Qs ? ss._IsScene(Qs) ? this._scene = Qs : this._engine = Qs : this._scene = ls.c.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.tO()), this._texture = fs, this._uid = null
        }
        Rm() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return Ks.c.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return Ks.c.IdentityReadOnly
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
        _getFromCache(ss, Qs, fs, Ts, ws, Ds) {
          const Ks = this._getEngine();
          if (!Ks) return null;
          const ls = Ks._getUseSRGBBuffer(!!ws, Qs),
            Fs = Ks.getLoadedTexturesCache();
          for (let vs = 0; vs < Fs.length; vs++) {
            const Ks = Fs[vs];
            if ((void 0 === ws || ls === Ks._useSRGBBuffer) && (void 0 === Ts || Ts === Ks.invertY) && Ks.url === ss && Ks.generateMipMaps === !Qs && (!fs || fs === Ks.samplingMode) && (void 0 === Ds || Ds === Ks.isCube)) return Ks.incrementReferences(), Ks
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
          const ss = this.Rm();
          ss && ss.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            Fs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const vs = this._getEngine();
          if (!vs) return null;
          const Us = this.getSize();
          let Hs = Us.width,
            as = Us.height;
          0 !== Qs && (Hs /= Math.pow(2, Qs), as /= Math.pow(2, Qs), Hs = Math.round(Hs), as = Math.round(as)), ls = Math.min(Hs, ls), Fs = Math.min(as, Fs);
          try {
            return this._texture.isCube || this._texture.is2DArray ? vs._readTexturePixels(this._texture, ls, Fs, ss, Qs, fs, Ts, ws, Ds, Ks) : vs._readTexturePixels(this._texture, ls, Fs, -1, Qs, fs, Ts, ws, Ds, Ks)
          } catch (Bs) {
            return null
          }
        }
        _readPixelsSync() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const Ds = this.getSize();
          let Ks = Ds.width,
            ls = Ds.height;
          const Fs = this._getEngine();
          if (!Fs) return null;
          0 != Qs && (Ks /= Math.pow(2, Qs), ls /= Math.pow(2, Qs), Ks = Math.round(Ks), ls = Math.round(ls));
          try {
            return this._texture.isCube ? Fs._readTexturePixelsSync(this._texture, Ks, ls, ss, Qs, fs, Ts, ws) : Fs._readTexturePixelsSync(this._texture, Ks, ls, -1, Qs, fs, Ts, ws)
          } catch (vs) {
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
          this.sV.notifyObservers(this), this.sV.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !ss) return null;
          const Qs = as.e.Serialize(this);
          return as.e.AppendSerializedAnimations(this, Qs), Qs
        }
        static WhenAllReady(ss, Qs) {
          let fs = ss.length;
          if (0 !== fs)
            for (let Ts = 0; Ts < ss.length; Ts++) {
              const ws = ss[Ts];
              if (ws.isReady()) 0 === --fs && Qs();
              else {
                const ss = ws.onLoadObservable;
                ss ? ss.addOnce((() => {
                  0 === --fs && Qs()
                })) : 0 === --fs && Qs()
              }
            } else Qs()
        }
        static _IsScene(ss) {
          return "Scene" === ss.getClassName()
        }
      }, (() => {
        const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(xs[Symbol.metadata] ?? null) : void 0;
        Qs = [(0, ws.J)()], fs = [(0, ws.J)()], vs = [(0, ws.J)()], Hs = [(0, ws.J)()], Bs = [(0, ws.J)("hasAlpha")], Os = [(0, ws.J)("getAlphaFromRGB")], As = [(0, ws.J)()], Ms = [(0, ws.J)("coordinatesIndex")], ys = [(0, ws.J)()], es = [(0, ws.J)("coordinatesMode")], ns = [(0, ws.J)()], Ns = [(0, ws.J)()], cs = [(0, ws.J)()], Gs = [(0, ws.J)()], Cs = [(0, ws.J)()], ks = [(0, ws.J)()], hs = [(0, ws.J)()], Zs = [(0, ws.J)()], Ls = [(0, ws.J)()], ds = [(0, ws.J)()], ts = [(0, ws.J)()], rs = [(0, ws.J)()], us = [(0, ws.J)()], Is = [(0, ws.B)()], ps = [(0, ws.J)()], (0, Ts.i)(ss, null, ns, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapU" in ss,
            get: ss => ss.wrapU
          },
          metadata: Ds
        }, null, qs), (0, Ts.i)(ss, null, Ns, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapV" in ss,
            get: ss => ss.wrapV
          },
          metadata: Ds
        }, null, qs), (0, Ts.i)(ss, null, Cs, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: ss => "isCube" in ss,
            get: ss => ss.isCube
          },
          metadata: Ds
        }, null, qs), (0, Ts.i)(ss, null, ks, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: ss => "is3D" in ss,
            get: ss => ss.is3D
          },
          metadata: Ds
        }, null, qs), (0, Ts.i)(ss, null, hs, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: ss => "is2DArray" in ss,
            get: ss => ss.is2DArray
          },
          metadata: Ds
        }, null, qs), (0, Ts.i)(ss, null, Zs, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: ss => "gammaSpace" in ss,
            get: ss => ss.gammaSpace
          },
          metadata: Ds
        }, null, qs), (0, Ts.i)(ss, null, ts, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodGenerationOffset" in ss,
            get: ss => ss.lodGenerationOffset
          },
          metadata: Ds
        }, null, qs), (0, Ts.i)(ss, null, rs, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodGenerationScale" in ss,
            get: ss => ss.lodGenerationScale
          },
          metadata: Ds
        }, null, qs), (0, Ts.i)(ss, null, us, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: ss => "linearSpecularLOD" in ss,
            get: ss => ss.linearSpecularLOD
          },
          metadata: Ds
        }, null, qs), (0, Ts.i)(ss, null, Is, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: ss => "irradianceTexture" in ss,
            get: ss => ss.irradianceTexture
          },
          metadata: Ds
        }, null, qs), (0, Ts.i)(null, null, Qs, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, Qs) => {
              ss.uniqueId = Qs
            }
          },
          metadata: Ds
        }, ms, is), (0, Ts.i)(null, null, fs, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, Qs) => {
              ss.name = Qs
            }
          },
          metadata: Ds
        }, Vs, Es), (0, Ts.i)(null, null, vs, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: ss => "displayName" in ss,
            get: ss => ss.displayName,
            set: (ss, Qs) => {
              ss.displayName = Qs
            }
          },
          metadata: Ds
        }, zs, Ys), (0, Ts.i)(null, null, Hs, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, Qs) => {
              ss.metadata = Qs
            }
          },
          metadata: Ds
        }, gs, bs), (0, Ts.i)(null, null, Bs, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "_hasAlpha" in ss,
            get: ss => ss._hasAlpha,
            set: (ss, Qs) => {
              ss._hasAlpha = Qs
            }
          },
          metadata: Ds
        }, Ws, Xs), (0, Ts.i)(null, null, Os, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: ss => "_getAlphaFromRGB" in ss,
            get: ss => ss._getAlphaFromRGB,
            set: (ss, Qs) => {
              ss._getAlphaFromRGB = Qs
            }
          },
          metadata: Ds
        }, Rs, Ps), (0, Ts.i)(null, null, As, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: ss => "level" in ss,
            get: ss => ss.level,
            set: (ss, Qs) => {
              ss.level = Qs
            }
          },
          metadata: Ds
        }, os, Ss), (0, Ts.i)(null, null, Ms, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: ss => "_coordinatesIndex" in ss,
            get: ss => ss._coordinatesIndex,
            set: (ss, Qs) => {
              ss._coordinatesIndex = Qs
            }
          },
          metadata: Ds
        }, sQ, QQ), (0, Ts.i)(null, null, ys, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: ss => "optimizeUVAllocation" in ss,
            get: ss => ss.optimizeUVAllocation,
            set: (ss, Qs) => {
              ss.optimizeUVAllocation = Qs
            }
          },
          metadata: Ds
        }, fQ, TQ), (0, Ts.i)(null, null, es, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_coordinatesMode" in ss,
            get: ss => ss._coordinatesMode,
            set: (ss, Qs) => {
              ss._coordinatesMode = Qs
            }
          },
          metadata: Ds
        }, wQ, DQ), (0, Ts.i)(null, null, cs, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: ss => "wrapR" in ss,
            get: ss => ss.wrapR,
            set: (ss, Qs) => {
              ss.wrapR = Qs
            }
          },
          metadata: Ds
        }, KQ, lQ), (0, Ts.i)(null, null, Gs, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "anisotropicFilteringLevel" in ss,
            get: ss => ss.anisotropicFilteringLevel,
            set: (ss, Qs) => {
              ss.anisotropicFilteringLevel = Qs
            }
          },
          metadata: Ds
        }, FQ, vQ), (0, Ts.i)(null, null, Ls, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "invertZ" in ss,
            get: ss => ss.invertZ,
            set: (ss, Qs) => {
              ss.invertZ = Qs
            }
          },
          metadata: Ds
        }, UQ, HQ), (0, Ts.i)(null, null, ds, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "lodLevelInAlpha" in ss,
            get: ss => ss.lodLevelInAlpha,
            set: (ss, Qs) => {
              ss.lodLevelInAlpha = Qs
            }
          },
          metadata: Ds
        }, aQ, BQ), (0, Ts.i)(null, null, ps, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: ss => "isRenderTarget" in ss,
            get: ss => ss.isRenderTarget,
            set: (ss, Qs) => {
              ss.isRenderTarget = Qs
            }
          },
          metadata: Ds
        }, OQ, AQ), Ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ds
        })
      })(), ss.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, ss
    })();
    (Hs = Os.prototype).forceSphericalPolynomialsRecompute ?? (Hs.forceSphericalPolynomialsRecompute = (0, Bs.h)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Os.prototype, "sphericalPolynomial") || Object.defineProperty(Os.prototype, "sphericalPolynomial", (0, Bs.f)("BaseTexture", "sphericalPolynomial"))
  },
  42862: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => cs,
      f: () => ns
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(39081),
      Ks = fs(39049),
      ls = fs(42393),
      Fs = fs(39095),
      vs = fs(42282),
      Us = fs(42290),
      Hs = fs(42494),
      as = fs(39771),
      Bs = fs(42460);

    function Os(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Ts = Qs.width,
        ws = Qs.height;
      if (ss instanceof Float32Array) {
        let Qs = ss.byteLength / ss.BYTES_PER_ELEMENT;
        const fs = new Uint8Array(Qs);
        for (; --Qs >= 0;) {
          let Ts = ss[Qs];
          Ts < 0 ? Ts = 0 : Ts > 1 && (Ts = 1), fs[Qs] = 255 * Ts
        }
        ss = fs
      }
      const Ds = document.createElement("canvas");
      Ds.width = Ts, Ds.height = ws;
      const Ks = Ds.getContext("2d");
      if (!Ks) return null;
      const ls = Ks.createImageData(Ts, ws);
      if (ls.data.set(ss), Ks.putImageData(ls, 0, 0), fs) {
        const ss = document.createElement("canvas");
        ss.width = Ts, ss.height = ws;
        const Qs = ss.getContext("2d");
        return Qs ? (Qs.translate(0, ws), Qs.scale(1, -1), Qs.drawImage(Ds, 0, 0), ss.toDataURL("image/png")) : null
      }
      return Ds.toDataURL("image/png")
    }

    function As(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Ts = ss.getInternalTexture();
      if (!Ts) return null;
      const ws = ss._readPixelsSync(Qs, fs);
      return ws ? Os(ws, ss.getSize(), Ts.invertY) : null
    }
    async function Ms(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Ts = ss.getInternalTexture();
      if (!Ts) return null;
      const ws = await ss.readPixels(Qs, fs);
      return ws ? Os(ws, ss.getSize(), Ts.invertY) : null
    }
    var ys = fs(42819),
      es = fs(42422);
    let ns = (() => {
        var ss;
        let Qs, fs, Os, ns, Ns, cs, Gs, Cs, ks, hs, Zs, Ls, ds, ts = ls.d,
          rs = [],
          us = [],
          Is = [],
          ps = [],
          xs = [],
          qs = [],
          ms = [],
          is = [],
          Vs = [],
          Es = [],
          zs = [],
          Ys = [],
          gs = [],
          bs = [],
          Ws = [],
          Xs = [],
          Rs = [],
          Ps = [],
          os = [],
          Ss = [],
          sQ = [],
          QQ = [],
          fQ = [],
          TQ = [],
          wQ = [];
        return ss = class extends ts {
          static _CreateVideoTexture(Qs, fs, Ts) {
            arguments.length > 5 && void 0 !== arguments[5] || ss.TRILINEAR_SAMPLINGMODE;
            throw (0, vs.i)("VideoTexture")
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
          constructor(Qs, fs, ws, Ks) {
            let ls, Fs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.TRILINEAR_SAMPLINGMODE,
              vs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Hs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              as = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Bs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Os = arguments.length > 9 ? arguments[9] : void 0,
              As = arguments.length > 10 ? arguments[10] : void 0,
              Ms = arguments.length > 11 ? arguments[11] : void 0,
              es = arguments.length > 12 ? arguments[12] : void 0,
              ns = arguments.length > 13 ? arguments[13] : void 0;
            super(fs), this.url = ((0, Ts.l)(this, rs), (0, Ts.l)(this, us, null)), this.uOffset = ((0, Ts.l)(this, Is), (0, Ts.l)(this, ps, 0)), this.vOffset = ((0, Ts.l)(this, xs), (0, Ts.l)(this, qs, 0)), this.uScale = ((0, Ts.l)(this, ms), (0, Ts.l)(this, is, 1)), this.vScale = ((0, Ts.l)(this, Vs), (0, Ts.l)(this, Es, 1)), this.uAng = ((0, Ts.l)(this, zs), (0, Ts.l)(this, Ys, 0)), this.vAng = ((0, Ts.l)(this, gs), (0, Ts.l)(this, bs, 0)), this.wAng = ((0, Ts.l)(this, Ws), (0, Ts.l)(this, Xs, 0)), this.uRotationCenter = ((0, Ts.l)(this, Rs), (0, Ts.l)(this, Ps, .5)), this.vRotationCenter = ((0, Ts.l)(this, os), (0, Ts.l)(this, Ss, .5)), this.wRotationCenter = ((0, Ts.l)(this, sQ), (0, Ts.l)(this, QQ, .5)), this.homogeneousRotationInUVTransform = ((0, Ts.l)(this, fQ), (0, Ts.l)(this, TQ, !1)), this.inspectableCustomProperties = ((0, Ts.l)(this, wQ), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Ds.e, this._isBlocking = !0, this.name = Qs || "", this.url = Qs;
            let Ns = !1,
              cs = null,
              Gs = !0;
            "object" === typeof ws && null !== ws ? (ls = ws.noMipmap ?? !1, Ks = ws.invertY ?? !ys.b, Fs = ws.samplingMode ?? ss.TRILINEAR_SAMPLINGMODE, vs = ws.onLoad ?? null, Hs = ws.onError ?? null, as = ws.buffer ?? null, Bs = ws.deleteBuffer ?? !1, Os = ws.format, As = ws.mimeType, Ms = ws.loaderOptions, es = ws.creationFlags, Ns = ws.useSRGBBuffer ?? !1, cs = ws.internalTexture ?? null, Gs = ws.gammaSpace ?? Gs, ns = ws.forcedExtension ?? ns) : ls = !!ws, this._gammaSpace = Gs, this._noMipmap = ls, this._invertY = void 0 === Ks ? !ys.b : Ks, this._initialSamplingMode = Fs, this._buffer = as, this._deleteBuffer = Bs, this._mimeType = As, this._loaderOptions = Ms, this._creationFlags = es, this._useSRGBBuffer = Ns, this._forcedExtension = ns, void 0 !== Os && (this._format = Os);
            const Cs = this.Rm(),
              ks = this._getEngine();
            if (!ks) return;
            ks.onBeforeTextureInitObservable.notifyObservers(this);
            const hs = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), vs && vs(), !this.isBlocking && Cs && Cs.resetCachedMaterial()
              },
              Zs = (Qs, fs) => {
                this._loadingError = !0, this._errorObject = {
                  message: Qs,
                  exception: fs
                }, Hs && Hs(Qs, fs), ss.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !cs) return this._delayedOnLoad = hs, void(this._delayedOnError = Zs);
            if (this._texture = cs ?? this._getFromCache(this.url, ls, Fs, this._invertY, Ns, this.isCube), this._texture)
              if (this._texture.isReady) Us.c.SetImmediate((() => hs()));
              else {
                const ss = this._texture.onLoadedObservable.add(hs);
                this._texture.onErrorObservable.add((Qs => {
                  Zs(Qs.message, Qs.exception), this._texture?.onLoadedObservable.remove(ss)
                }))
              }
            else if (Cs && Cs.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = hs, this._delayedOnError = Zs;
            else {
              try {
                this._texture = ks.createTexture(this.url, ls, this._invertY, Cs, Fs, hs, Zs, this._buffer, void 0, this._format, this._forcedExtension, As, Ms, es, Ns)
              } catch (Ls) {
                throw Zs("error loading", Ls), Ls
              }
              Bs && (this._buffer = null)
            }
          }
          updateURL(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              fs = arguments.length > 2 ? arguments[2] : void 0,
              Ts = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.Rm().markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ss), this.url = ss, this._buffer = Qs, this._forcedExtension = Ts, this.delayLoadState = 4;
            const ws = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              ws ? ws() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), fs && fs()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const ss = this.Rm();
            if (!ss) return;
            let Qs = this.url;
            !Qs && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Qs = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Qs, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Us.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ss.tO().createTexture(Qs, this._noMipmap, this._invertY, ss, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(ss, Qs, fs, Ts) {
            ss *= this._cachedUScale, Qs *= this._cachedVScale, ss -= this.uRotationCenter * this._cachedUScale, Qs -= this.vRotationCenter * this._cachedVScale, fs -= this.wRotationCenter, Ks.m.TransformCoordinatesFromFloatsToRef(ss, Qs, fs, this._rowGenerationMatrix, Ts), Ts.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, Ts.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, Ts.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ss === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ss, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Ks.c.Zero(), this._rowGenerationMatrix = new Ks.c, this._t0 = Ks.m.Zero(), this._t1 = Ks.m.Zero(), this._t2 = Ks.m.Zero()), Ks.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Ks.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Ks.i.Matrix[0]), Ks.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Ks.i.Matrix[1]), Ks.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Ks.i.Matrix[2]), Ks.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Ks.i.Matrix[3]), Ks.i.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ks.i.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ks.i.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ks.i.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.MFs(this._t0), this._t2.MFs(this._t0), Ks.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Qs = this.Rm();
            if (!Qs) return this._cachedTextureMatrix;
            const fs = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && fs !== this._cachedIdentity3x2 && Qs.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Qs = this.Rm();
            if (!Qs) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== ss.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Qs.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Ks.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Ks.c.Zero());
            const fs = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case ss.PLANAR_MODE:
                Ks.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case ss.PROJECTION_MODE: {
                Ks.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const ss = Qs.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = ss.updateFlag, ss.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Ks.c.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return fs && Qs.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Qs = {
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
            return es.e.Clone((() => new ss(this._texture ? this._texture.url : null, this.Rm(), Qs)), this)
          }
          serialize() {
            const Qs = this.name;
            ss.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const fs = super.serialize(ss._SerializeInternalTextureUniqueId);
            if (!fs) return null;
            if (ss.SerializeBuffers || ss.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) fs.base64String = this._buffer, fs.name = fs.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const ss = this.mimeType || "image/png";
              fs.base64String = `data:${ss};base64,${(0,Bs.g)(this._buffer)}`
            } else(ss.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (fs.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? As(this) : Ms(this));
            return fs.invertY = this._invertY, fs.samplingMode = this.samplingMode, fs._creationFlags = this._creationFlags, fs._useSRGBBuffer = this._useSRGBBuffer, ss._SerializeInternalTextureUniqueId && (fs.internalTextureUniqueId = this._texture?.uniqueId), fs.internalTextureLabel = this._texture?.label, fs.noMipmap = this._noMipmap, this.name = Qs, fs
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Qs, fs, Ts) {
            if (Qs.customType) {
              const ss = Hs.e.Instantiate(Qs.customType).Parse(Qs, fs, Ts);
              return Qs.samplingMode && ss.updateSamplingMode && ss._samplingMode && ss._samplingMode !== Qs.samplingMode && ss.updateSamplingMode(Qs.samplingMode), ss
            }
            if (Qs.isCube && !Qs.isRenderTarget) return ss._CubeTextureParser(Qs, fs, Ts);
            const ws = void 0 !== Qs.internalTextureUniqueId;
            if (!Qs.name && !Qs.isRenderTarget && !ws) return null;
            let Ds;
            if (ws) {
              const ss = fs.tO().getLoadedTexturesCache();
              for (const fs of ss)
                if (fs.uniqueId === Qs.internalTextureUniqueId) {
                  Ds = fs;
                  break
                }
            }
            const Ks = ss => {
              if (ss && ss._texture && (ss._texture._cachedWrapU = null, ss._texture._cachedWrapV = null, ss._texture._cachedWrapR = null), Qs.samplingMode) {
                const fs = Qs.samplingMode;
                ss && ss.samplingMode !== fs && ss.updateSamplingMode(fs)
              }
              if (ss && Qs.animations)
                for (let fs = 0; fs < Qs.animations.length; fs++) {
                  const Ts = Qs.animations[fs],
                    ws = (0, Fs.d)("BABYLON.Animation");
                  ws && ss.animations.push(ws.Parse(Ts))
                }
              ss && ss._texture && (ws && !Ds && ss._texture._setUniqueId(Qs.internalTextureUniqueId), ss._texture.label = Qs.internalTextureLabel)
            };
            return es.e.Parse((() => {
              let ws = !0;
              if (Qs.noMipmap && (ws = !1), Qs.mirrorPlane) {
                const Ts = ss._CreateMirror(Qs.name, Qs.renderTargetSize, fs, ws);
                return Ts._waitingRenderList = Qs.renderList, Ts.mirrorPlane = as.c.FromArray(Qs.mirrorPlane), Ks(Ts), Ts
              }
              if (Qs.isRenderTarget && !Qs.base64String) {
                let Ts = null;
                if (Qs.isCube) {
                  if (fs.reflectionProbes)
                    for (let ss = 0; ss < fs.reflectionProbes.length; ss++) {
                      const Ts = fs.reflectionProbes[ss];
                      if (Ts.name === Qs.name) return Ts.cubeTexture
                    }
                } else Ts = ss._CreateRenderTargetTexture(Qs.name, Qs.renderTargetSize, fs, ws, Qs._creationFlags ?? 0), Ts._waitingRenderList = Qs.renderList;
                return Ks(Ts), Ts
              }
              if (Qs.isVideo) {
                const Ds = ss._CreateVideoTexture(Ts + (Qs.url || Qs.name), Ts + (Qs.src || Qs.url), fs, ws, Qs.invertY, Qs.samplingMode, Qs.settings || {});
                return Ks(Ds), Ds
              } {
                let ls;
                if ("string" === typeof Qs.base64String && Qs.base64String && !Ds) {
                  const Ts = {
                      buffer: Qs.base64String,
                      noMipmap: !ws,
                      invertY: Qs.invertY,
                      samplingMode: Qs.samplingMode,
                      useSRGBBuffer: Qs._useSRGBBuffer ?? !1,
                      creationFlags: Qs._creationFlags ?? 0,
                      onLoad: () => {
                        Ks(ls)
                      }
                    },
                    Ds = Qs.base64String,
                    Fs = Ds.startsWith("data:") ? Ds.substring(5) : Ds;
                  ls = ss.CreateFromBase64String("", Fs, fs, Ts), ls.name = Qs.name
                } else {
                  let Fs;
                  Fs = Qs.name && (Qs.name.indexOf("://") > 0 || Qs.name.startsWith("data:")) ? Qs.name : Ts + Qs.name, Qs.url && (Qs.url.startsWith("data:") || ss.UseSerializedUrlIfAny) && (Fs = Qs.url);
                  const vs = {
                    noMipmap: !ws,
                    invertY: Qs.invertY,
                    samplingMode: Qs.samplingMode,
                    useSRGBBuffer: Qs._useSRGBBuffer ?? !1,
                    creationFlags: Qs._creationFlags ?? 0,
                    onLoad: () => {
                      Ks(ls)
                    },
                    internalTexture: Ds
                  };
                  ls = new ss(Fs, fs, vs)
                }
                return ls
              }
            }), Qs, fs)
          }
          static CreateFromBase64String(Qs, fs, Ts, ws, Ds) {
            let Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss.TRILINEAR_SAMPLINGMODE;
            return new ss("data:" + fs, Ts, ws, Ds, Ks, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Qs, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Qs, fs, Ts) {
            let ws = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Ds = arguments.length > 4 ? arguments[4] : void 0,
              Ks = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              ls = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ss.TRILINEAR_SAMPLINGMODE,
              Fs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Us = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              Hs = arguments.length > 10 ? arguments[10] : void 0,
              as = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Qs.substring(0, 5) && (Qs = "data:" + Qs), new ss(Qs, Ts, Ds, Ks, ls, Fs, vs, fs, ws, Us, void 0, void 0, Hs, as)
          }
        }, (() => {
          const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(ts[Symbol.metadata] ?? null) : void 0;
          Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Os = [(0, ws.J)()], ns = [(0, ws.J)()], Ns = [(0, ws.J)()], cs = [(0, ws.J)()], Gs = [(0, ws.J)()], Cs = [(0, ws.J)()], ks = [(0, ws.J)()], hs = [(0, ws.J)()], Zs = [(0, ws.J)()], Ls = [(0, ws.J)()], ds = [(0, ws.J)()], (0, Ts.i)(ss, null, ds, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: ss => "isBlocking" in ss,
              get: ss => ss.isBlocking
            },
            metadata: Ds
          }, null, rs), (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ss => "url" in ss,
              get: ss => ss.url,
              set: (ss, Qs) => {
                ss.url = Qs
              }
            },
            metadata: Ds
          }, us, Is), (0, Ts.i)(null, null, fs, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "uOffset" in ss,
              get: ss => ss.uOffset,
              set: (ss, Qs) => {
                ss.uOffset = Qs
              }
            },
            metadata: Ds
          }, ps, xs), (0, Ts.i)(null, null, Os, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "vOffset" in ss,
              get: ss => ss.vOffset,
              set: (ss, Qs) => {
                ss.vOffset = Qs
              }
            },
            metadata: Ds
          }, qs, ms), (0, Ts.i)(null, null, ns, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "uScale" in ss,
              get: ss => ss.uScale,
              set: (ss, Qs) => {
                ss.uScale = Qs
              }
            },
            metadata: Ds
          }, is, Vs), (0, Ts.i)(null, null, Ns, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "vScale" in ss,
              get: ss => ss.vScale,
              set: (ss, Qs) => {
                ss.vScale = Qs
              }
            },
            metadata: Ds
          }, Es, zs), (0, Ts.i)(null, null, cs, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "uAng" in ss,
              get: ss => ss.uAng,
              set: (ss, Qs) => {
                ss.uAng = Qs
              }
            },
            metadata: Ds
          }, Ys, gs), (0, Ts.i)(null, null, Gs, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "vAng" in ss,
              get: ss => ss.vAng,
              set: (ss, Qs) => {
                ss.vAng = Qs
              }
            },
            metadata: Ds
          }, bs, Ws), (0, Ts.i)(null, null, Cs, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: ss => "wAng" in ss,
              get: ss => ss.wAng,
              set: (ss, Qs) => {
                ss.wAng = Qs
              }
            },
            metadata: Ds
          }, Xs, Rs), (0, Ts.i)(null, null, ks, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "uRotationCenter" in ss,
              get: ss => ss.uRotationCenter,
              set: (ss, Qs) => {
                ss.uRotationCenter = Qs
              }
            },
            metadata: Ds
          }, Ps, os), (0, Ts.i)(null, null, hs, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "vRotationCenter" in ss,
              get: ss => ss.vRotationCenter,
              set: (ss, Qs) => {
                ss.vRotationCenter = Qs
              }
            },
            metadata: Ds
          }, Ss, sQ), (0, Ts.i)(null, null, Zs, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ss => "wRotationCenter" in ss,
              get: ss => ss.wRotationCenter,
              set: (ss, Qs) => {
                ss.wRotationCenter = Qs
              }
            },
            metadata: Ds
          }, QQ, fQ), (0, Ts.i)(null, null, Ls, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: ss => "homogeneousRotationInUVTransform" in ss,
              get: ss => ss.homogeneousRotationInUVTransform,
              set: (ss, Qs) => {
                ss.homogeneousRotationInUVTransform = Qs
              }
            },
            metadata: Ds
          }, TQ, wQ), Ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ds
          })
        })(), ss.SerializeBuffers = !0, ss.ForceSerializeBuffers = !1, ss.OnTextureLoadErrorObservable = new Ds.e, ss._SerializeInternalTextureUniqueId = !1, ss._CubeTextureParser = (ss, Qs, fs) => {
          throw (0, vs.i)("CubeTexture")
        }, ss._CreateMirror = (ss, Qs, fs, Ts) => {
          throw (0, vs.i)("MirrorTexture")
        }, ss._CreateRenderTargetTexture = (ss, Qs, fs, Ts, ws) => {
          throw (0, vs.i)("RenderTargetTexture")
        }, ss.NEAREST_SAMPLINGMODE = 1, ss.NEAREST_NEAREST_MIPLINEAR = 8, ss.BILINEAR_SAMPLINGMODE = 2, ss.LINEAR_LINEAR_MIPNEAREST = 11, ss.TRILINEAR_SAMPLINGMODE = 3, ss.LINEAR_LINEAR_MIPLINEAR = 3, ss.NEAREST_NEAREST_MIPNEAREST = 4, ss.NEAREST_LINEAR_MIPNEAREST = 5, ss.NEAREST_LINEAR_MIPLINEAR = 6, ss.NEAREST_LINEAR = 7, ss.NEAREST_NEAREST = 1, ss.LINEAR_NEAREST_MIPNEAREST = 9, ss.LINEAR_NEAREST_MIPLINEAR = 10, ss.LINEAR_LINEAR = 2, ss.LINEAR_NEAREST = 12, ss.EXPLICIT_MODE = 0, ss.SPHERICAL_MODE = 1, ss.PLANAR_MODE = 2, ss.CUBIC_MODE = 3, ss.PROJECTION_MODE = 4, ss.SKYBOX_MODE = 5, ss.INVCUBIC_MODE = 6, ss.EQUIRECTANGULAR_MODE = 7, ss.FIXED_EQUIRECTANGULAR_MODE = 8, ss.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ss.CLAMP_ADDRESSMODE = 0, ss.WRAP_ADDRESSMODE = 1, ss.MIRROR_ADDRESSMODE = 2, ss.UseSerializedUrlIfAny = !1, ss
      })(),
      Ns = !1;

    function cs() {
      Ns || (Ns = !0, (0, Fs.h)("BABYLON.Texture", ns), es.e._TextureParser = ns.Parse)
    }
  },
  42419: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      constructor(ss, Qs) {
        this.width = ss, this.height = Qs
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
      RJ(ss) {
        this.width = ss.width, this.height = ss.height
      }
      WQs(ss, Qs) {
        return this.width = ss, this.height = Qs, this
      }
      set(ss, Qs) {
        return this.WQs(ss, Qs)
      }
      multiplyByFloats(ss, Qs) {
        return new Ts(this.width * ss, this.height * Qs)
      }
      clone() {
        return new Ts(this.width, this.height)
      }
      equals(ss) {
        return !!ss && (this.width === ss.width && this.height === ss.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new Ts(0, 0)
      }
      add(ss) {
        return new Ts(this.width + ss.width, this.height + ss.height)
      }
      subtract(ss) {
        return new Ts(this.width - ss.width, this.height - ss.height)
      }
      scale(ss) {
        return new Ts(this.width * ss, this.height * ss)
      }
      static Lerp(ss, Qs, fs) {
        const ws = ss.width + (Qs.width - ss.width) * fs,
          Ds = ss.height + (Qs.height - ss.height) * fs;
        return new Ts(ws, Ds)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);