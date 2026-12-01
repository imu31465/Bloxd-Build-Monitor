export const id = 305;
export const ids = [305];
export const modules = {
  43212: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    let pr = !1
  },
  42771: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Br
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(39312),
      Cr = tr(39282),
      br = tr(39303),
      kr = tr(40150),
      Sr = tr(42790);
    class Rr {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(rr) {
        this._wrapU = rr
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(rr) {
        this._wrapV = rr
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(rr) {
        this._texture && (this._texture.isCube = rr)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(rr) {
        this._texture && (this._texture.is3D = rr)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(rr) {
        this._texture && (this._texture.is2DArray = rr)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(rr) {
        return void 0 !== rr?.shareDepth
      }
      constructor(rr) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = Sr.b.Zero(), this._cachedBaseSize = Sr.b.Zero(), this._initialSamplingMode = 2, this._texture = Rr._IsRenderTargetWrapper(rr) ? rr.texture : rr, this._texture && (this._engine = this._texture.zB(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(rr, this._texture, this._texture.generateMipMaps && Lr)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var Nr, yr = tr(42797),
      qr = tr(42666);
    let Br = (() => {
      var rr;
      let Lr, tr, Sr, Nr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er, Yr, Fr, ir, nr, Dr, Tr = Rr,
        Jr = [],
        Wr = [],
        Pr = [],
        or = [],
        Or = [],
        Ar = [],
        dr = [],
        Ir = [],
        Xr = [],
        Mr = [],
        hr = [],
        mr = [],
        Gr = [],
        Qr = [],
        Vr = [],
        zr = [],
        Ur = [],
        rL = [],
        LL = [],
        tL = [],
        pL = [],
        sL = [],
        KL = [],
        CL = [],
        bL = [],
        kL = [],
        SL = [],
        RL = [],
        NL = [],
        yL = [],
        qL = [];
      return rr = class extends Tr {
        set hasAlpha(rr) {
          this._hasAlpha = rr
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(rr) {
          this._getAlphaFromRGB !== rr && (this._getAlphaFromRGB = rr, this._scene && this._scene.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(rr) {
          this._coordinatesIndex !== rr && (this._coordinatesIndex = rr, this._scene && this._scene.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(rr) {
          this._coordinatesMode !== rr && (this._coordinatesMode = rr, this._scene && this._scene.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(rr) {
          this._wrapU = rr
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(rr) {
          this._wrapV = rr
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(rr) {
          this._texture ? this._texture.isCube = rr : this._isCube = rr
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(rr) {
          this._texture && (this._texture.is3D = rr)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(rr) {
          this._texture && (this._texture.is2DArray = rr)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(rr) {
          if (this._texture) {
            if (this._texture._gammaSpace === rr) return;
            this._texture._gammaSpace = rr
          } else {
            if (this._gammaSpace === rr) return;
            this._gammaSpace = rr
          }
          this.rM()?.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(rr) {
          rr !== this.isRGBD && (this._texture && (this._texture._isRGBD = rr), this.rM()?.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(rr) {
          this._texture && (this._texture._lodGenerationOffset = rr)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(rr) {
          this._texture && (this._texture._lodGenerationScale = rr)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(rr) {
          this._texture && (this._texture._linearSpecularLOD = rr)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(rr) {
          this._texture && (this._texture._irradianceTexture = rr)
        }
        get uid() {
          return this._uid || (this._uid = (0, kr.d)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(rr) {
          this._onDisposeObserver && this.pM.remove(this._onDisposeObserver), this._onDisposeObserver = this.pM.add(rr)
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
        constructor(Lr) {
          let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, pr.j)(this, Jr), (0, pr.j)(this, Wr, void 0)), this.name = ((0, pr.j)(this, Pr), (0, pr.j)(this, or, void 0)), this.displayName = ((0, pr.j)(this, Or), (0, pr.j)(this, Ar, void 0)), this.metadata = ((0, pr.j)(this, dr), (0, pr.j)(this, Ir, null)), this._internalMetadata = (0, pr.j)(this, Xr), this.reservedDataStore = null, this._hasAlpha = (0, pr.j)(this, Mr, !1), this._getAlphaFromRGB = ((0, pr.j)(this, hr), (0, pr.j)(this, mr, !1)), this.level = ((0, pr.j)(this, Gr), (0, pr.j)(this, Qr, 1)), this._coordinatesIndex = ((0, pr.j)(this, Vr), (0, pr.j)(this, zr, 0)), this.optimizeUVAllocation = ((0, pr.j)(this, Ur), (0, pr.j)(this, rL, !0)), this._coordinatesMode = ((0, pr.j)(this, LL), (0, pr.j)(this, tL, 0)), this.wrapR = ((0, pr.j)(this, pL), (0, pr.j)(this, sL, 1)), this.anisotropicFilteringLevel = ((0, pr.j)(this, KL), (0, pr.j)(this, CL, rr.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, pr.j)(this, bL), !1), this._gammaSpace = !0, this.invertZ = (0, pr.j)(this, kL, !1), this.lodLevelInAlpha = ((0, pr.j)(this, SL), (0, pr.j)(this, RL, !1)), this._dominantDirection = ((0, pr.j)(this, NL), null), this.isRenderTarget = (0, pr.j)(this, yL, !1), this._prefiltered = ((0, pr.j)(this, qL), !1), this._forceSerialize = !1, this.animations = [], this.pM = new Kr.c, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, Lr ? rr._IsScene(Lr) ? this._scene = Lr : this._engine = Lr : this._scene = br.c.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.zB()), this._texture = tr, this._uid = null
        }
        rM() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return Cr.c.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return Cr.c.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(rr) {}
        get canRescale() {
          return !1
        }
        _getFromCache(rr, Lr, tr, pr, sr, Kr) {
          const Cr = this._getEngine();
          if (!Cr) return null;
          const br = Cr._getUseSRGBBuffer(!!sr, Lr),
            kr = Cr.getLoadedTexturesCache();
          for (let Sr = 0; Sr < kr.length; Sr++) {
            const Cr = kr[Sr];
            if ((void 0 === sr || br === Cr._useSRGBBuffer) && (void 0 === pr || pr === Cr.invertY) && Cr.url === rr && Cr.generateMipMaps === !Lr && (!tr || tr === Cr.samplingMode) && (void 0 === Kr || Kr === Cr.isCube)) return Cr.incrementReferences(), Cr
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
          const rr = this.rM();
          rr && rr.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            kr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const Sr = this._getEngine();
          if (!Sr) return null;
          const Rr = this.getSize();
          let Nr = Rr.width,
            yr = Rr.height;
          0 !== Lr && (Nr /= Math.pow(2, Lr), yr /= Math.pow(2, Lr), Nr = Math.round(Nr), yr = Math.round(yr)), br = Math.min(Nr, br), kr = Math.min(yr, kr);
          try {
            return this._texture.isCube || this._texture.is2DArray ? Sr._readTexturePixels(this._texture, br, kr, rr, Lr, tr, pr, sr, Kr, Cr) : Sr._readTexturePixels(this._texture, br, kr, -1, Lr, tr, pr, sr, Kr, Cr)
          } catch (qr) {
            return null
          }
        }
        _readPixelsSync() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const Kr = this.getSize();
          let Cr = Kr.width,
            br = Kr.height;
          const kr = this._getEngine();
          if (!kr) return null;
          0 != Lr && (Cr /= Math.pow(2, Lr), br /= Math.pow(2, Lr), Cr = Math.round(Cr), br = Math.round(br));
          try {
            return this._texture.isCube ? kr._readTexturePixelsSync(this._texture, Cr, br, rr, Lr, tr, pr, sr) : kr._readTexturePixelsSync(this._texture, Cr, br, -1, Lr, tr, pr, sr)
          } catch (Sr) {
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
            const rr = this._scene.textures.indexOf(this);
            if (rr >= 0 && this._scene.textures.splice(rr, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const rr = this._parentContainer.textures.indexOf(this);
              rr > -1 && this._parentContainer.textures.splice(rr, 1), this._parentContainer = null
            }
          }
          this.pM.notifyObservers(this), this.pM.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !rr) return null;
          const Lr = yr.e.Serialize(this);
          return yr.e.AppendSerializedAnimations(this, Lr), Lr
        }
        static WhenAllReady(rr, Lr) {
          let tr = rr.length;
          if (0 !== tr)
            for (let pr = 0; pr < rr.length; pr++) {
              const sr = rr[pr];
              if (sr.isReady()) 0 === --tr && Lr();
              else {
                const rr = sr.onLoadObservable;
                rr ? rr.addOnce((() => {
                  0 === --tr && Lr()
                })) : 0 === --tr && Lr()
              }
            } else Lr()
        }
        static _IsScene(rr) {
          return "Scene" === rr.getClassName()
        }
      }, (() => {
        const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Tr[Symbol.metadata] ?? null) : void 0;
        Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Sr = [(0, sr.T)()], Nr = [(0, sr.T)()], qr = [(0, sr.T)("hasAlpha")], Br = [(0, sr.T)("getAlphaFromRGB")], ar = [(0, sr.T)()], er = [(0, sr.T)("coordinatesIndex")], Zr = [(0, sr.T)()], vr = [(0, sr.T)("coordinatesMode")], wr = [(0, sr.T)()], xr = [(0, sr.T)()], jr = [(0, sr.T)()], gr = [(0, sr.T)()], cr = [(0, sr.T)()], lr = [(0, sr.T)()], fr = [(0, sr.T)()], ur = [(0, sr.T)()], Hr = [(0, sr.T)()], Er = [(0, sr.T)()], Yr = [(0, sr.T)()], Fr = [(0, sr.T)()], ir = [(0, sr.T)()], nr = [(0, sr.H)()], Dr = [(0, sr.T)()], (0, pr.h)(rr, null, wr, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: rr => "wrapU" in rr,
            get: rr => rr.wrapU
          },
          metadata: Kr
        }, null, Jr), (0, pr.h)(rr, null, xr, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: rr => "wrapV" in rr,
            get: rr => rr.wrapV
          },
          metadata: Kr
        }, null, Jr), (0, pr.h)(rr, null, cr, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: rr => "isCube" in rr,
            get: rr => rr.isCube
          },
          metadata: Kr
        }, null, Jr), (0, pr.h)(rr, null, lr, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: rr => "is3D" in rr,
            get: rr => rr.is3D
          },
          metadata: Kr
        }, null, Jr), (0, pr.h)(rr, null, fr, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: rr => "is2DArray" in rr,
            get: rr => rr.is2DArray
          },
          metadata: Kr
        }, null, Jr), (0, pr.h)(rr, null, ur, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: rr => "gammaSpace" in rr,
            get: rr => rr.gammaSpace
          },
          metadata: Kr
        }, null, Jr), (0, pr.h)(rr, null, Yr, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: rr => "lodGenerationOffset" in rr,
            get: rr => rr.lodGenerationOffset
          },
          metadata: Kr
        }, null, Jr), (0, pr.h)(rr, null, Fr, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: rr => "lodGenerationScale" in rr,
            get: rr => rr.lodGenerationScale
          },
          metadata: Kr
        }, null, Jr), (0, pr.h)(rr, null, ir, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: rr => "linearSpecularLOD" in rr,
            get: rr => rr.linearSpecularLOD
          },
          metadata: Kr
        }, null, Jr), (0, pr.h)(rr, null, nr, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "irradianceTexture" in rr,
            get: rr => rr.irradianceTexture
          },
          metadata: Kr
        }, null, Jr), (0, pr.h)(null, null, Lr, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: rr => "uniqueId" in rr,
            get: rr => rr.uniqueId,
            set: (rr, Lr) => {
              rr.uniqueId = Lr
            }
          },
          metadata: Kr
        }, Wr, Pr), (0, pr.h)(null, null, tr, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: rr => "name" in rr,
            get: rr => rr.name,
            set: (rr, Lr) => {
              rr.name = Lr
            }
          },
          metadata: Kr
        }, or, Or), (0, pr.h)(null, null, Sr, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: rr => "displayName" in rr,
            get: rr => rr.displayName,
            set: (rr, Lr) => {
              rr.displayName = Lr
            }
          },
          metadata: Kr
        }, Ar, dr), (0, pr.h)(null, null, Nr, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: rr => "metadata" in rr,
            get: rr => rr.metadata,
            set: (rr, Lr) => {
              rr.metadata = Lr
            }
          },
          metadata: Kr
        }, Ir, Xr), (0, pr.h)(null, null, qr, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: rr => "_hasAlpha" in rr,
            get: rr => rr._hasAlpha,
            set: (rr, Lr) => {
              rr._hasAlpha = Lr
            }
          },
          metadata: Kr
        }, Mr, hr), (0, pr.h)(null, null, Br, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: rr => "_getAlphaFromRGB" in rr,
            get: rr => rr._getAlphaFromRGB,
            set: (rr, Lr) => {
              rr._getAlphaFromRGB = Lr
            }
          },
          metadata: Kr
        }, mr, Gr), (0, pr.h)(null, null, ar, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: rr => "level" in rr,
            get: rr => rr.level,
            set: (rr, Lr) => {
              rr.level = Lr
            }
          },
          metadata: Kr
        }, Qr, Vr), (0, pr.h)(null, null, er, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: rr => "_coordinatesIndex" in rr,
            get: rr => rr._coordinatesIndex,
            set: (rr, Lr) => {
              rr._coordinatesIndex = Lr
            }
          },
          metadata: Kr
        }, zr, Ur), (0, pr.h)(null, null, Zr, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: rr => "optimizeUVAllocation" in rr,
            get: rr => rr.optimizeUVAllocation,
            set: (rr, Lr) => {
              rr.optimizeUVAllocation = Lr
            }
          },
          metadata: Kr
        }, rL, LL), (0, pr.h)(null, null, vr, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: rr => "_coordinatesMode" in rr,
            get: rr => rr._coordinatesMode,
            set: (rr, Lr) => {
              rr._coordinatesMode = Lr
            }
          },
          metadata: Kr
        }, tL, pL), (0, pr.h)(null, null, jr, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: rr => "wrapR" in rr,
            get: rr => rr.wrapR,
            set: (rr, Lr) => {
              rr.wrapR = Lr
            }
          },
          metadata: Kr
        }, sL, KL), (0, pr.h)(null, null, gr, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: rr => "anisotropicFilteringLevel" in rr,
            get: rr => rr.anisotropicFilteringLevel,
            set: (rr, Lr) => {
              rr.anisotropicFilteringLevel = Lr
            }
          },
          metadata: Kr
        }, CL, bL), (0, pr.h)(null, null, Hr, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: rr => "invertZ" in rr,
            get: rr => rr.invertZ,
            set: (rr, Lr) => {
              rr.invertZ = Lr
            }
          },
          metadata: Kr
        }, kL, SL), (0, pr.h)(null, null, Er, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: rr => "lodLevelInAlpha" in rr,
            get: rr => rr.lodLevelInAlpha,
            set: (rr, Lr) => {
              rr.lodLevelInAlpha = Lr
            }
          },
          metadata: Kr
        }, RL, NL), (0, pr.h)(null, null, Dr, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: rr => "isRenderTarget" in rr,
            get: rr => rr.isRenderTarget,
            set: (rr, Lr) => {
              rr.isRenderTarget = Lr
            }
          },
          metadata: Kr
        }, yL, qL), Kr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kr
        })
      })(), rr.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, rr
    })();
    (Nr = Br.prototype).forceSphericalPolynomialsRecompute ?? (Nr.forceSphericalPolynomialsRecompute = (0, qr.h)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Br.prototype, "sphericalPolynomial") || Object.defineProperty(Br.prototype, "sphericalPolynomial", (0, qr.e)("BaseTexture", "sphericalPolynomial"))
  },
  43254: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => jr,
      f: () => wr
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(39312),
      Cr = tr(39282),
      br = tr(42771),
      kr = tr(39332),
      Sr = tr(42666),
      Rr = tr(42678),
      Nr = tr(42875),
      yr = tr(39997),
      qr = tr(42826);

    function Br(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const pr = Lr.width,
        sr = Lr.height;
      if (rr instanceof Float32Array) {
        let Lr = rr.byteLength / rr.BYTES_PER_ELEMENT;
        const tr = new Uint8Array(Lr);
        for (; --Lr >= 0;) {
          let pr = rr[Lr];
          pr < 0 ? pr = 0 : pr > 1 && (pr = 1), tr[Lr] = 255 * pr
        }
        rr = tr
      }
      const Kr = document.createElement("canvas");
      Kr.width = pr, Kr.height = sr;
      const Cr = Kr.getContext("2d");
      if (!Cr) return null;
      const br = Cr.createImageData(pr, sr);
      if (br.data.set(rr), Cr.putImageData(br, 0, 0), tr) {
        const rr = document.createElement("canvas");
        rr.width = pr, rr.height = sr;
        const Lr = rr.getContext("2d");
        return Lr ? (Lr.translate(0, sr), Lr.scale(1, -1), Lr.drawImage(Kr, 0, 0), rr.toDataURL("image/png")) : null
      }
      return Kr.toDataURL("image/png")
    }

    function ar(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const pr = rr.getInternalTexture();
      if (!pr) return null;
      const sr = rr._readPixelsSync(Lr, tr);
      return sr ? Br(sr, rr.getSize(), pr.invertY) : null
    }
    async function er(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const pr = rr.getInternalTexture();
      if (!pr) return null;
      const sr = await rr.readPixels(Lr, tr);
      return sr ? Br(sr, rr.getSize(), pr.invertY) : null
    }
    var Zr = tr(43212),
      vr = tr(42797);
    let wr = (() => {
        var rr;
        let Lr, tr, Br, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er, Yr = br.c,
          Fr = [],
          ir = [],
          nr = [],
          Dr = [],
          Tr = [],
          Jr = [],
          Wr = [],
          Pr = [],
          or = [],
          Or = [],
          Ar = [],
          dr = [],
          Ir = [],
          Xr = [],
          Mr = [],
          hr = [],
          mr = [],
          Gr = [],
          Qr = [],
          Vr = [],
          zr = [],
          Ur = [],
          rL = [],
          LL = [],
          tL = [];
        return rr = class extends Yr {
          static _CreateVideoTexture(Lr, tr, pr) {
            arguments.length > 5 && void 0 !== arguments[5] || rr.TRILINEAR_SAMPLINGMODE;
            throw (0, Sr.k)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(rr) {
            this._isBlocking = rr
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(Lr, tr, sr, Cr) {
            let br, kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rr.TRILINEAR_SAMPLINGMODE,
              Sr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Nr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              yr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              qr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Br = arguments.length > 9 ? arguments[9] : void 0,
              ar = arguments.length > 10 ? arguments[10] : void 0,
              er = arguments.length > 11 ? arguments[11] : void 0,
              vr = arguments.length > 12 ? arguments[12] : void 0,
              wr = arguments.length > 13 ? arguments[13] : void 0;
            super(tr), this.url = ((0, pr.j)(this, Fr), (0, pr.j)(this, ir, null)), this.uOffset = ((0, pr.j)(this, nr), (0, pr.j)(this, Dr, 0)), this.vOffset = ((0, pr.j)(this, Tr), (0, pr.j)(this, Jr, 0)), this.uScale = ((0, pr.j)(this, Wr), (0, pr.j)(this, Pr, 1)), this.vScale = ((0, pr.j)(this, or), (0, pr.j)(this, Or, 1)), this.uAng = ((0, pr.j)(this, Ar), (0, pr.j)(this, dr, 0)), this.vAng = ((0, pr.j)(this, Ir), (0, pr.j)(this, Xr, 0)), this.wAng = ((0, pr.j)(this, Mr), (0, pr.j)(this, hr, 0)), this.uRotationCenter = ((0, pr.j)(this, mr), (0, pr.j)(this, Gr, .5)), this.vRotationCenter = ((0, pr.j)(this, Qr), (0, pr.j)(this, Vr, .5)), this.wRotationCenter = ((0, pr.j)(this, zr), (0, pr.j)(this, Ur, .5)), this.homogeneousRotationInUVTransform = ((0, pr.j)(this, rL), (0, pr.j)(this, LL, !1)), this.inspectableCustomProperties = ((0, pr.j)(this, tL), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Kr.c, this._isBlocking = !0, this.name = Lr || "", this.url = Lr;
            let xr = !1,
              jr = null,
              gr = !0;
            "object" === typeof sr && null !== sr ? (br = sr.noMipmap ?? !1, Cr = sr.invertY ?? !Zr.b, kr = sr.samplingMode ?? rr.TRILINEAR_SAMPLINGMODE, Sr = sr.onLoad ?? null, Nr = sr.onError ?? null, yr = sr.buffer ?? null, qr = sr.deleteBuffer ?? !1, Br = sr.format, ar = sr.mimeType, er = sr.loaderOptions, vr = sr.creationFlags, xr = sr.useSRGBBuffer ?? !1, jr = sr.internalTexture ?? null, gr = sr.gammaSpace ?? gr, wr = sr.forcedExtension ?? wr) : br = !!sr, this._gammaSpace = gr, this._noMipmap = br, this._invertY = void 0 === Cr ? !Zr.b : Cr, this._initialSamplingMode = kr, this._buffer = yr, this._deleteBuffer = qr, this._mimeType = ar, this._loaderOptions = er, this._creationFlags = vr, this._useSRGBBuffer = xr, this._forcedExtension = wr, void 0 !== Br && (this._format = Br);
            const cr = this.rM(),
              lr = this._getEngine();
            if (!lr) return;
            lr.onBeforeTextureInitObservable.notifyObservers(this);
            const fr = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Sr && Sr(), !this.isBlocking && cr && cr.resetCachedMaterial()
              },
              ur = (Lr, tr) => {
                this._loadingError = !0, this._errorObject = {
                  message: Lr,
                  exception: tr
                }, Nr && Nr(Lr, tr), rr.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !jr) return this._delayedOnLoad = fr, void(this._delayedOnError = ur);
            if (this._texture = jr ?? this._getFromCache(this.url, br, kr, this._invertY, xr, this.isCube), this._texture)
              if (this._texture.isReady) Rr.c.SetImmediate((() => fr()));
              else {
                const rr = this._texture.onLoadedObservable.add(fr);
                this._texture.onErrorObservable.add((Lr => {
                  ur(Lr.message, Lr.exception), this._texture?.onLoadedObservable.remove(rr)
                }))
              }
            else if (cr && cr.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = fr, this._delayedOnError = ur;
            else {
              try {
                this._texture = lr.createTexture(this.url, br, this._invertY, cr, kr, fr, ur, this._buffer, void 0, this._format, this._forcedExtension, ar, er, vr, xr)
              } catch (Hr) {
                throw ur("error loading", Hr), Hr
              }
              qr && (this._buffer = null)
            }
          }
          updateURL(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              tr = arguments.length > 2 ? arguments[2] : void 0,
              pr = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.rM().markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = rr), this.url = rr, this._buffer = Lr, this._forcedExtension = pr, this.delayLoadState = 4;
            const sr = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              sr ? sr() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), tr && tr()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const rr = this.rM();
            if (!rr) return;
            let Lr = this.url;
            !Lr && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Lr = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Lr, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Rr.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = rr.zB().createTexture(Lr, this._noMipmap, this._invertY, rr, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(rr, Lr, tr, pr) {
            rr *= this._cachedUScale, Lr *= this._cachedVScale, rr -= this.uRotationCenter * this._cachedUScale, Lr -= this.vRotationCenter * this._cachedVScale, tr -= this.wRotationCenter, Cr.r.TransformCoordinatesFromFloatsToRef(rr, Lr, tr, this._rowGenerationMatrix, pr), pr.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, pr.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, pr.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * rr === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * rr, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Cr.c.Zero(), this._rowGenerationMatrix = new Cr.c, this._t0 = Cr.r.Zero(), this._t1 = Cr.r.Zero(), this._t2 = Cr.r.Zero()), Cr.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Cr.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Cr.k.Matrix[0]), Cr.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Cr.k.Matrix[1]), Cr.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Cr.k.Matrix[2]), Cr.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Cr.k.Matrix[3]), Cr.k.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Cr.k.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Cr.k.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Cr.k.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.rSr(this._t0), this._t2.rSr(this._t0), Cr.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Lr = this.rM();
            if (!Lr) return this._cachedTextureMatrix;
            const tr = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && tr !== this._cachedIdentity3x2 && Lr.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Lr = this.rM();
            if (!Lr) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== rr.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Lr.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Cr.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Cr.c.Zero());
            const tr = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case rr.PLANAR_MODE:
                Cr.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case rr.PROJECTION_MODE: {
                Cr.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const rr = Lr.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = rr.updateFlag, rr.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Cr.c.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return tr && Lr.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Lr = {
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
            return vr.e.Clone((() => new rr(this._texture ? this._texture.url : null, this.rM(), Lr)), this)
          }
          serialize() {
            const Lr = this.name;
            rr.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const tr = super.serialize(rr._SerializeInternalTextureUniqueId);
            if (!tr) return null;
            if (rr.SerializeBuffers || rr.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) tr.base64String = this._buffer, tr.name = tr.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const rr = this.mimeType || "image/png";
              tr.base64String = `data:${rr};base64,${(0,qr.i)(this._buffer)}`
            } else(rr.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (tr.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? ar(this) : er(this));
            return tr.invertY = this._invertY, tr.samplingMode = this.samplingMode, tr._creationFlags = this._creationFlags, tr._useSRGBBuffer = this._useSRGBBuffer, rr._SerializeInternalTextureUniqueId && (tr.internalTextureUniqueId = this._texture?.uniqueId), tr.internalTextureLabel = this._texture?.label, tr.noMipmap = this._noMipmap, this.name = Lr, tr
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Lr, tr, pr) {
            if (Lr.customType) {
              const rr = Nr.d.Instantiate(Lr.customType).Parse(Lr, tr, pr);
              return Lr.samplingMode && rr.updateSamplingMode && rr._samplingMode && rr._samplingMode !== Lr.samplingMode && rr.updateSamplingMode(Lr.samplingMode), rr
            }
            if (Lr.isCube && !Lr.isRenderTarget) return rr._CubeTextureParser(Lr, tr, pr);
            const sr = void 0 !== Lr.internalTextureUniqueId;
            if (!Lr.name && !Lr.isRenderTarget && !sr) return null;
            let Kr;
            if (sr) {
              const rr = tr.zB().getLoadedTexturesCache();
              for (const tr of rr)
                if (tr.uniqueId === Lr.internalTextureUniqueId) {
                  Kr = tr;
                  break
                }
            }
            const Cr = rr => {
              if (rr && rr._texture && (rr._texture._cachedWrapU = null, rr._texture._cachedWrapV = null, rr._texture._cachedWrapR = null), Lr.samplingMode) {
                const tr = Lr.samplingMode;
                rr && rr.samplingMode !== tr && rr.updateSamplingMode(tr)
              }
              if (rr && Lr.animations)
                for (let tr = 0; tr < Lr.animations.length; tr++) {
                  const pr = Lr.animations[tr],
                    sr = (0, kr.d)("BABYLON.Animation");
                  sr && rr.animations.push(sr.Parse(pr))
                }
              rr && rr._texture && (sr && !Kr && rr._texture._setUniqueId(Lr.internalTextureUniqueId), rr._texture.label = Lr.internalTextureLabel)
            };
            return vr.e.Parse((() => {
              let sr = !0;
              if (Lr.noMipmap && (sr = !1), Lr.mirrorPlane) {
                const pr = rr._CreateMirror(Lr.name, Lr.renderTargetSize, tr, sr);
                return pr._waitingRenderList = Lr.renderList, pr.mirrorPlane = yr.e.FromArray(Lr.mirrorPlane), Cr(pr), pr
              }
              if (Lr.isRenderTarget && !Lr.base64String) {
                let pr = null;
                if (Lr.isCube) {
                  if (tr.reflectionProbes)
                    for (let rr = 0; rr < tr.reflectionProbes.length; rr++) {
                      const pr = tr.reflectionProbes[rr];
                      if (pr.name === Lr.name) return pr.cubeTexture
                    }
                } else pr = rr._CreateRenderTargetTexture(Lr.name, Lr.renderTargetSize, tr, sr, Lr._creationFlags ?? 0), pr._waitingRenderList = Lr.renderList;
                return Cr(pr), pr
              }
              if (Lr.isVideo) {
                const Kr = rr._CreateVideoTexture(pr + (Lr.url || Lr.name), pr + (Lr.src || Lr.url), tr, sr, Lr.invertY, Lr.samplingMode, Lr.settings || {});
                return Cr(Kr), Kr
              } {
                let br;
                if ("string" === typeof Lr.base64String && Lr.base64String && !Kr) {
                  const pr = {
                      buffer: Lr.base64String,
                      noMipmap: !sr,
                      invertY: Lr.invertY,
                      samplingMode: Lr.samplingMode,
                      useSRGBBuffer: Lr._useSRGBBuffer ?? !1,
                      creationFlags: Lr._creationFlags ?? 0,
                      onLoad: () => {
                        Cr(br)
                      }
                    },
                    Kr = Lr.base64String,
                    kr = Kr.startsWith("data:") ? Kr.substring(5) : Kr;
                  br = rr.CreateFromBase64String("", kr, tr, pr), br.name = Lr.name
                } else {
                  let kr;
                  kr = Lr.name && (Lr.name.indexOf("://") > 0 || Lr.name.startsWith("data:")) ? Lr.name : pr + Lr.name, Lr.url && (Lr.url.startsWith("data:") || rr.UseSerializedUrlIfAny) && (kr = Lr.url);
                  const Sr = {
                    noMipmap: !sr,
                    invertY: Lr.invertY,
                    samplingMode: Lr.samplingMode,
                    useSRGBBuffer: Lr._useSRGBBuffer ?? !1,
                    creationFlags: Lr._creationFlags ?? 0,
                    onLoad: () => {
                      Cr(br)
                    },
                    internalTexture: Kr
                  };
                  br = new rr(kr, tr, Sr)
                }
                return br
              }
            }), Lr, tr)
          }
          static CreateFromBase64String(Lr, tr, pr, sr, Kr) {
            let Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr.TRILINEAR_SAMPLINGMODE;
            return new rr("data:" + tr, pr, sr, Kr, Cr, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Lr, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Lr, tr, pr) {
            let sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Kr = arguments.length > 4 ? arguments[4] : void 0,
              Cr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : rr.TRILINEAR_SAMPLINGMODE,
              kr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Sr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Rr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              Nr = arguments.length > 10 ? arguments[10] : void 0,
              yr = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Lr.substring(0, 5) && (Lr = "data:" + Lr), new rr(Lr, pr, Kr, Cr, br, kr, Sr, tr, sr, Rr, void 0, void 0, Nr, yr)
          }
        }, (() => {
          const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Yr[Symbol.metadata] ?? null) : void 0;
          Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Br = [(0, sr.T)()], wr = [(0, sr.T)()], xr = [(0, sr.T)()], jr = [(0, sr.T)()], gr = [(0, sr.T)()], cr = [(0, sr.T)()], lr = [(0, sr.T)()], fr = [(0, sr.T)()], ur = [(0, sr.T)()], Hr = [(0, sr.T)()], Er = [(0, sr.T)()], (0, pr.h)(rr, null, Er, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: rr => "isBlocking" in rr,
              get: rr => rr.isBlocking
            },
            metadata: Kr
          }, null, Fr), (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: rr => "url" in rr,
              get: rr => rr.url,
              set: (rr, Lr) => {
                rr.url = Lr
              }
            },
            metadata: Kr
          }, ir, nr), (0, pr.h)(null, null, tr, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "uOffset" in rr,
              get: rr => rr.uOffset,
              set: (rr, Lr) => {
                rr.uOffset = Lr
              }
            },
            metadata: Kr
          }, Dr, Tr), (0, pr.h)(null, null, Br, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "vOffset" in rr,
              get: rr => rr.vOffset,
              set: (rr, Lr) => {
                rr.vOffset = Lr
              }
            },
            metadata: Kr
          }, Jr, Wr), (0, pr.h)(null, null, wr, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: rr => "uScale" in rr,
              get: rr => rr.uScale,
              set: (rr, Lr) => {
                rr.uScale = Lr
              }
            },
            metadata: Kr
          }, Pr, or), (0, pr.h)(null, null, xr, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: rr => "vScale" in rr,
              get: rr => rr.vScale,
              set: (rr, Lr) => {
                rr.vScale = Lr
              }
            },
            metadata: Kr
          }, Or, Ar), (0, pr.h)(null, null, jr, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: rr => "uAng" in rr,
              get: rr => rr.uAng,
              set: (rr, Lr) => {
                rr.uAng = Lr
              }
            },
            metadata: Kr
          }, dr, Ir), (0, pr.h)(null, null, gr, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: rr => "vAng" in rr,
              get: rr => rr.vAng,
              set: (rr, Lr) => {
                rr.vAng = Lr
              }
            },
            metadata: Kr
          }, Xr, Mr), (0, pr.h)(null, null, cr, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: rr => "wAng" in rr,
              get: rr => rr.wAng,
              set: (rr, Lr) => {
                rr.wAng = Lr
              }
            },
            metadata: Kr
          }, hr, mr), (0, pr.h)(null, null, lr, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: rr => "uRotationCenter" in rr,
              get: rr => rr.uRotationCenter,
              set: (rr, Lr) => {
                rr.uRotationCenter = Lr
              }
            },
            metadata: Kr
          }, Gr, Qr), (0, pr.h)(null, null, fr, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: rr => "vRotationCenter" in rr,
              get: rr => rr.vRotationCenter,
              set: (rr, Lr) => {
                rr.vRotationCenter = Lr
              }
            },
            metadata: Kr
          }, Vr, zr), (0, pr.h)(null, null, ur, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: rr => "wRotationCenter" in rr,
              get: rr => rr.wRotationCenter,
              set: (rr, Lr) => {
                rr.wRotationCenter = Lr
              }
            },
            metadata: Kr
          }, Ur, rL), (0, pr.h)(null, null, Hr, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: rr => "homogeneousRotationInUVTransform" in rr,
              get: rr => rr.homogeneousRotationInUVTransform,
              set: (rr, Lr) => {
                rr.homogeneousRotationInUVTransform = Lr
              }
            },
            metadata: Kr
          }, LL, tL), Kr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kr
          })
        })(), rr.SerializeBuffers = !0, rr.ForceSerializeBuffers = !1, rr.OnTextureLoadErrorObservable = new Kr.c, rr._SerializeInternalTextureUniqueId = !1, rr._CubeTextureParser = (rr, Lr, tr) => {
          throw (0, Sr.k)("CubeTexture")
        }, rr._CreateMirror = (rr, Lr, tr, pr) => {
          throw (0, Sr.k)("MirrorTexture")
        }, rr._CreateRenderTargetTexture = (rr, Lr, tr, pr, sr) => {
          throw (0, Sr.k)("RenderTargetTexture")
        }, rr.NEAREST_SAMPLINGMODE = 1, rr.NEAREST_NEAREST_MIPLINEAR = 8, rr.BILINEAR_SAMPLINGMODE = 2, rr.LINEAR_LINEAR_MIPNEAREST = 11, rr.TRILINEAR_SAMPLINGMODE = 3, rr.LINEAR_LINEAR_MIPLINEAR = 3, rr.NEAREST_NEAREST_MIPNEAREST = 4, rr.NEAREST_LINEAR_MIPNEAREST = 5, rr.NEAREST_LINEAR_MIPLINEAR = 6, rr.NEAREST_LINEAR = 7, rr.NEAREST_NEAREST = 1, rr.LINEAR_NEAREST_MIPNEAREST = 9, rr.LINEAR_NEAREST_MIPLINEAR = 10, rr.LINEAR_LINEAR = 2, rr.LINEAR_NEAREST = 12, rr.EXPLICIT_MODE = 0, rr.SPHERICAL_MODE = 1, rr.PLANAR_MODE = 2, rr.CUBIC_MODE = 3, rr.PROJECTION_MODE = 4, rr.SKYBOX_MODE = 5, rr.INVCUBIC_MODE = 6, rr.EQUIRECTANGULAR_MODE = 7, rr.FIXED_EQUIRECTANGULAR_MODE = 8, rr.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, rr.CLAMP_ADDRESSMODE = 0, rr.WRAP_ADDRESSMODE = 1, rr.MIRROR_ADDRESSMODE = 2, rr.UseSerializedUrlIfAny = !1, rr
      })(),
      xr = !1;

    function jr() {
      xr || (xr = !0, (0, kr.h)("BABYLON.Texture", wr), vr.e._TextureParser = wr.Parse)
    }
  },
  42790: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      constructor(rr, Lr) {
        this.width = rr, this.height = Lr
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let rr = 0 | this.width;
        return rr = 397 * rr ^ this.height, rr
      }
      gJ(rr) {
        this.width = rr.width, this.height = rr.height
      }
      jtr(rr, Lr) {
        return this.width = rr, this.height = Lr, this
      }
      set(rr, Lr) {
        return this.jtr(rr, Lr)
      }
      multiplyByFloats(rr, Lr) {
        return new pr(this.width * rr, this.height * Lr)
      }
      clone() {
        return new pr(this.width, this.height)
      }
      equals(rr) {
        return !!rr && (this.width === rr.width && this.height === rr.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new pr(0, 0)
      }
      add(rr) {
        return new pr(this.width + rr.width, this.height + rr.height)
      }
      subtract(rr) {
        return new pr(this.width - rr.width, this.height - rr.height)
      }
      scale(rr) {
        return new pr(this.width * rr, this.height * rr)
      }
      static Lerp(rr, Lr, tr) {
        const sr = rr.width + (Lr.width - rr.width) * tr,
          Kr = rr.height + (Lr.height - rr.height) * tr;
        return new pr(sr, Kr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);