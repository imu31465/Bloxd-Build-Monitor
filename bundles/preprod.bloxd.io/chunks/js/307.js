export const id = 307;
export const ids = [307];
export const modules = {
  43751: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    let tV = !1
  },
  43328: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => LV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(39997),
      IV = PV(39969),
      SV = PV(39991),
      gV = PV(40790),
      jV = PV(43355);
    class ZV {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(VV) {
        this._wrapU = VV
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(VV) {
        this._wrapV = VV
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(VV) {
        this._texture && (this._texture.isCube = VV)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(VV) {
        this._texture && (this._texture.is3D = VV)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(VV) {
        this._texture && (this._texture.is2DArray = VV)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(VV) {
        return void 0 !== VV?.shareDepth
      }
      constructor(VV) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = jV.c.Zero(), this._cachedBaseSize = jV.c.Zero(), this._initialSamplingMode = 2, this._texture = ZV._IsRenderTargetWrapper(VV) ? VV.texture : VV, this._texture && (this._engine = this._texture.QL(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(VV, this._texture, this._texture.generateMipMaps && XV)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var cV, bV = PV(43358),
      kV = PV(43221);
    let LV = (() => {
      var VV;
      let XV, PV, jV, cV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV, OV, FV, KV, rV, WV, dV, aV, iV, zV, uV = ZV,
        vV = [],
        DV = [],
        BV = [],
        QV = [],
        oV = [],
        hV = [],
        qV = [],
        GV = [],
        JV = [],
        NV = [],
        RV = [],
        MV = [],
        AV = [],
        yV = [],
        xV = [],
        HV = [],
        mV = [],
        VX = [],
        XX = [],
        PX = [],
        tX = [],
        pX = [],
        fX = [],
        IX = [],
        SX = [],
        gX = [],
        jX = [],
        ZX = [],
        cX = [],
        bX = [],
        kX = [];
      return VV = class extends uV {
        set hasAlpha(VV) {
          this._hasAlpha = VV
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(VV) {
          this._getAlphaFromRGB !== VV && (this._getAlphaFromRGB = VV, this._scene && this._scene.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(VV) {
          this._coordinatesIndex !== VV && (this._coordinatesIndex = VV, this._scene && this._scene.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(VV) {
          this._coordinatesMode !== VV && (this._coordinatesMode = VV, this._scene && this._scene.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(VV) {
          this._wrapU = VV
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(VV) {
          this._wrapV = VV
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(VV) {
          this._texture ? this._texture.isCube = VV : this._isCube = VV
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(VV) {
          this._texture && (this._texture.is3D = VV)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(VV) {
          this._texture && (this._texture.is2DArray = VV)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(VV) {
          if (this._texture) {
            if (this._texture._gammaSpace === VV) return;
            this._texture._gammaSpace = VV
          } else {
            if (this._gammaSpace === VV) return;
            this._gammaSpace = VV
          }
          this.xJ()?.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(VV) {
          VV !== this.isRGBD && (this._texture && (this._texture._isRGBD = VV), this.xJ()?.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(VV) {
          this._texture && (this._texture._lodGenerationOffset = VV)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(VV) {
          this._texture && (this._texture._lodGenerationScale = VV)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(VV) {
          this._texture && (this._texture._linearSpecularLOD = VV)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(VV) {
          this._texture && (this._texture._irradianceTexture = VV)
        }
        get uid() {
          return this._uid || (this._uid = (0, gV.b)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(VV) {
          this._onDisposeObserver && this.HJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.HJ.add(VV)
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
        constructor(XV) {
          let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, tV.k)(this, vV), (0, tV.k)(this, DV, void 0)), this.name = ((0, tV.k)(this, BV), (0, tV.k)(this, QV, void 0)), this.displayName = ((0, tV.k)(this, oV), (0, tV.k)(this, hV, void 0)), this.metadata = ((0, tV.k)(this, qV), (0, tV.k)(this, GV, null)), this._internalMetadata = (0, tV.k)(this, JV), this.reservedDataStore = null, this._hasAlpha = (0, tV.k)(this, NV, !1), this._getAlphaFromRGB = ((0, tV.k)(this, RV), (0, tV.k)(this, MV, !1)), this.level = ((0, tV.k)(this, AV), (0, tV.k)(this, yV, 1)), this._coordinatesIndex = ((0, tV.k)(this, xV), (0, tV.k)(this, HV, 0)), this.optimizeUVAllocation = ((0, tV.k)(this, mV), (0, tV.k)(this, VX, !0)), this._coordinatesMode = ((0, tV.k)(this, XX), (0, tV.k)(this, PX, 0)), this.wrapR = ((0, tV.k)(this, tX), (0, tV.k)(this, pX, 1)), this.anisotropicFilteringLevel = ((0, tV.k)(this, fX), (0, tV.k)(this, IX, VV.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, tV.k)(this, SX), !1), this._gammaSpace = !0, this.invertZ = (0, tV.k)(this, gX, !1), this.lodLevelInAlpha = ((0, tV.k)(this, jX), (0, tV.k)(this, ZX, !1)), this._dominantDirection = ((0, tV.k)(this, cX), null), this.isRenderTarget = (0, tV.k)(this, bX, !1), this._prefiltered = ((0, tV.k)(this, kX), !1), this._forceSerialize = !1, this.animations = [], this.HJ = new fV.b, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, XV ? VV._IsScene(XV) ? this._scene = XV : this._engine = XV : this._scene = SV.c.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.QL()), this._texture = PV, this._uid = null
        }
        xJ() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return IV.b.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return IV.b.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(VV) {}
        get canRescale() {
          return !1
        }
        _getFromCache(VV, XV, PV, tV, pV, fV) {
          const IV = this._getEngine();
          if (!IV) return null;
          const SV = IV._getUseSRGBBuffer(!!pV, XV),
            gV = IV.getLoadedTexturesCache();
          for (let jV = 0; jV < gV.length; jV++) {
            const IV = gV[jV];
            if ((void 0 === pV || SV === IV._useSRGBBuffer) && (void 0 === tV || tV === IV.invertY) && IV.url === VV && IV.generateMipMaps === !XV && (!PV || PV === IV.samplingMode) && (void 0 === fV || fV === IV.isCube)) return IV.incrementReferences(), IV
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
          const VV = this.xJ();
          VV && VV.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            gV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const jV = this._getEngine();
          if (!jV) return null;
          const ZV = this.getSize();
          let cV = ZV.width,
            bV = ZV.height;
          0 !== XV && (cV /= Math.pow(2, XV), bV /= Math.pow(2, XV), cV = Math.round(cV), bV = Math.round(bV)), SV = Math.min(cV, SV), gV = Math.min(bV, gV);
          try {
            return this._texture.isCube || this._texture.is2DArray ? jV._readTexturePixels(this._texture, SV, gV, VV, XV, PV, tV, pV, fV, IV) : jV._readTexturePixels(this._texture, SV, gV, -1, XV, PV, tV, pV, fV, IV)
          } catch (kV) {
            return null
          }
        }
        _readPixelsSync() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const fV = this.getSize();
          let IV = fV.width,
            SV = fV.height;
          const gV = this._getEngine();
          if (!gV) return null;
          0 != XV && (IV /= Math.pow(2, XV), SV /= Math.pow(2, XV), IV = Math.round(IV), SV = Math.round(SV));
          try {
            return this._texture.isCube ? gV._readTexturePixelsSync(this._texture, IV, SV, VV, XV, PV, tV, pV) : gV._readTexturePixelsSync(this._texture, IV, SV, -1, XV, PV, tV, pV)
          } catch (jV) {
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
            const VV = this._scene.textures.indexOf(this);
            if (VV >= 0 && this._scene.textures.splice(VV, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const VV = this._parentContainer.textures.indexOf(this);
              VV > -1 && this._parentContainer.textures.splice(VV, 1), this._parentContainer = null
            }
          }
          this.HJ.notifyObservers(this), this.HJ.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !VV) return null;
          const XV = bV.b.Serialize(this);
          return bV.b.AppendSerializedAnimations(this, XV), XV
        }
        static WhenAllReady(VV, XV) {
          let PV = VV.length;
          if (0 !== PV)
            for (let tV = 0; tV < VV.length; tV++) {
              const pV = VV[tV];
              if (pV.isReady()) 0 === --PV && XV();
              else {
                const VV = pV.onLoadObservable;
                VV ? VV.addOnce((() => {
                  0 === --PV && XV()
                })) : 0 === --PV && XV()
              }
            } else XV()
        }
        static _IsScene(VV) {
          return "Scene" === VV.getClassName()
        }
      }, (() => {
        const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(uV[Symbol.metadata] ?? null) : void 0;
        XV = [(0, pV.K)()], PV = [(0, pV.K)()], jV = [(0, pV.K)()], cV = [(0, pV.K)()], kV = [(0, pV.K)("hasAlpha")], LV = [(0, pV.K)("getAlphaFromRGB")], TV = [(0, pV.K)()], wV = [(0, pV.K)("coordinatesIndex")], nV = [(0, pV.K)()], eV = [(0, pV.K)("coordinatesMode")], sV = [(0, pV.K)()], YV = [(0, pV.K)()], UV = [(0, pV.K)()], CV = [(0, pV.K)()], lV = [(0, pV.K)()], EV = [(0, pV.K)()], OV = [(0, pV.K)()], FV = [(0, pV.K)()], KV = [(0, pV.K)()], rV = [(0, pV.K)()], WV = [(0, pV.K)()], dV = [(0, pV.K)()], aV = [(0, pV.K)()], iV = [(0, pV.C)()], zV = [(0, pV.K)()], (0, tV.j)(VV, null, sV, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: VV => "wrapU" in VV,
            get: VV => VV.wrapU
          },
          metadata: fV
        }, null, vV), (0, tV.j)(VV, null, YV, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: VV => "wrapV" in VV,
            get: VV => VV.wrapV
          },
          metadata: fV
        }, null, vV), (0, tV.j)(VV, null, lV, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: VV => "isCube" in VV,
            get: VV => VV.isCube
          },
          metadata: fV
        }, null, vV), (0, tV.j)(VV, null, EV, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: VV => "is3D" in VV,
            get: VV => VV.is3D
          },
          metadata: fV
        }, null, vV), (0, tV.j)(VV, null, OV, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: VV => "is2DArray" in VV,
            get: VV => VV.is2DArray
          },
          metadata: fV
        }, null, vV), (0, tV.j)(VV, null, FV, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: VV => "gammaSpace" in VV,
            get: VV => VV.gammaSpace
          },
          metadata: fV
        }, null, vV), (0, tV.j)(VV, null, WV, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: VV => "lodGenerationOffset" in VV,
            get: VV => VV.lodGenerationOffset
          },
          metadata: fV
        }, null, vV), (0, tV.j)(VV, null, dV, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: VV => "lodGenerationScale" in VV,
            get: VV => VV.lodGenerationScale
          },
          metadata: fV
        }, null, vV), (0, tV.j)(VV, null, aV, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: VV => "linearSpecularLOD" in VV,
            get: VV => VV.linearSpecularLOD
          },
          metadata: fV
        }, null, vV), (0, tV.j)(VV, null, iV, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "irradianceTexture" in VV,
            get: VV => VV.irradianceTexture
          },
          metadata: fV
        }, null, vV), (0, tV.j)(null, null, XV, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: VV => "uniqueId" in VV,
            get: VV => VV.uniqueId,
            set: (VV, XV) => {
              VV.uniqueId = XV
            }
          },
          metadata: fV
        }, DV, BV), (0, tV.j)(null, null, PV, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: VV => "name" in VV,
            get: VV => VV.name,
            set: (VV, XV) => {
              VV.name = XV
            }
          },
          metadata: fV
        }, QV, oV), (0, tV.j)(null, null, jV, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: VV => "displayName" in VV,
            get: VV => VV.displayName,
            set: (VV, XV) => {
              VV.displayName = XV
            }
          },
          metadata: fV
        }, hV, qV), (0, tV.j)(null, null, cV, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: VV => "metadata" in VV,
            get: VV => VV.metadata,
            set: (VV, XV) => {
              VV.metadata = XV
            }
          },
          metadata: fV
        }, GV, JV), (0, tV.j)(null, null, kV, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: VV => "_hasAlpha" in VV,
            get: VV => VV._hasAlpha,
            set: (VV, XV) => {
              VV._hasAlpha = XV
            }
          },
          metadata: fV
        }, NV, RV), (0, tV.j)(null, null, LV, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: VV => "_getAlphaFromRGB" in VV,
            get: VV => VV._getAlphaFromRGB,
            set: (VV, XV) => {
              VV._getAlphaFromRGB = XV
            }
          },
          metadata: fV
        }, MV, AV), (0, tV.j)(null, null, TV, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: VV => "level" in VV,
            get: VV => VV.level,
            set: (VV, XV) => {
              VV.level = XV
            }
          },
          metadata: fV
        }, yV, xV), (0, tV.j)(null, null, wV, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: VV => "_coordinatesIndex" in VV,
            get: VV => VV._coordinatesIndex,
            set: (VV, XV) => {
              VV._coordinatesIndex = XV
            }
          },
          metadata: fV
        }, HV, mV), (0, tV.j)(null, null, nV, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: VV => "optimizeUVAllocation" in VV,
            get: VV => VV.optimizeUVAllocation,
            set: (VV, XV) => {
              VV.optimizeUVAllocation = XV
            }
          },
          metadata: fV
        }, VX, XX), (0, tV.j)(null, null, eV, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: VV => "_coordinatesMode" in VV,
            get: VV => VV._coordinatesMode,
            set: (VV, XV) => {
              VV._coordinatesMode = XV
            }
          },
          metadata: fV
        }, PX, tX), (0, tV.j)(null, null, UV, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: VV => "wrapR" in VV,
            get: VV => VV.wrapR,
            set: (VV, XV) => {
              VV.wrapR = XV
            }
          },
          metadata: fV
        }, pX, fX), (0, tV.j)(null, null, CV, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: VV => "anisotropicFilteringLevel" in VV,
            get: VV => VV.anisotropicFilteringLevel,
            set: (VV, XV) => {
              VV.anisotropicFilteringLevel = XV
            }
          },
          metadata: fV
        }, IX, SX), (0, tV.j)(null, null, KV, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: VV => "invertZ" in VV,
            get: VV => VV.invertZ,
            set: (VV, XV) => {
              VV.invertZ = XV
            }
          },
          metadata: fV
        }, gX, jX), (0, tV.j)(null, null, rV, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: VV => "lodLevelInAlpha" in VV,
            get: VV => VV.lodLevelInAlpha,
            set: (VV, XV) => {
              VV.lodLevelInAlpha = XV
            }
          },
          metadata: fV
        }, ZX, cX), (0, tV.j)(null, null, zV, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: VV => "isRenderTarget" in VV,
            get: VV => VV.isRenderTarget,
            set: (VV, XV) => {
              VV.isRenderTarget = XV
            }
          },
          metadata: fV
        }, bX, kX), fV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fV
        })
      })(), VV.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, VV
    })();
    (cV = LV.prototype).forceSphericalPolynomialsRecompute ?? (cV.forceSphericalPolynomialsRecompute = (0, kV.j)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(LV.prototype, "sphericalPolynomial") || Object.defineProperty(LV.prototype, "sphericalPolynomial", (0, kV.g)("BaseTexture", "sphericalPolynomial"))
  },
  43789: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => UV,
      g: () => sV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(39997),
      IV = PV(39969),
      SV = PV(43328),
      gV = PV(40011),
      jV = PV(43221),
      ZV = PV(43232),
      cV = PV(43446),
      bV = PV(40651),
      kV = PV(43399);

    function LV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const tV = XV.width,
        pV = XV.height;
      if (VV instanceof Float32Array) {
        let XV = VV.byteLength / VV.BYTES_PER_ELEMENT;
        const PV = new Uint8Array(XV);
        for (; --XV >= 0;) {
          let tV = VV[XV];
          tV < 0 ? tV = 0 : tV > 1 && (tV = 1), PV[XV] = 255 * tV
        }
        VV = PV
      }
      const fV = document.createElement("canvas");
      fV.width = tV, fV.height = pV;
      const IV = fV.getContext("2d");
      if (!IV) return null;
      const SV = IV.createImageData(tV, pV);
      if (SV.data.set(VV), IV.putImageData(SV, 0, 0), PV) {
        const VV = document.createElement("canvas");
        VV.width = tV, VV.height = pV;
        const XV = VV.getContext("2d");
        return XV ? (XV.translate(0, pV), XV.scale(1, -1), XV.drawImage(fV, 0, 0), VV.toDataURL("image/png")) : null
      }
      return fV.toDataURL("image/png")
    }

    function TV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const tV = VV.getInternalTexture();
      if (!tV) return null;
      const pV = VV._readPixelsSync(XV, PV);
      return pV ? LV(pV, VV.getSize(), tV.invertY) : null
    }
    async function wV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const tV = VV.getInternalTexture();
      if (!tV) return null;
      const pV = await VV.readPixels(XV, PV);
      return pV ? LV(pV, VV.getSize(), tV.invertY) : null
    }
    var nV = PV(43751),
      eV = PV(43358);
    let sV = (() => {
        var VV;
        let XV, PV, LV, sV, YV, UV, CV, lV, EV, OV, FV, KV, rV, WV = SV.b,
          dV = [],
          aV = [],
          iV = [],
          zV = [],
          uV = [],
          vV = [],
          DV = [],
          BV = [],
          QV = [],
          oV = [],
          hV = [],
          qV = [],
          GV = [],
          JV = [],
          NV = [],
          RV = [],
          MV = [],
          AV = [],
          yV = [],
          xV = [],
          HV = [],
          mV = [],
          VX = [],
          XX = [],
          PX = [];
        return VV = class extends WV {
          static _CreateVideoTexture(XV, PV, tV) {
            arguments.length > 5 && void 0 !== arguments[5] || VV.TRILINEAR_SAMPLINGMODE;
            throw (0, jV.l)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(VV) {
            this._isBlocking = VV
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(XV, PV, pV, IV) {
            let SV, gV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : VV.TRILINEAR_SAMPLINGMODE,
              jV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              cV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              bV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              kV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              LV = arguments.length > 9 ? arguments[9] : void 0,
              TV = arguments.length > 10 ? arguments[10] : void 0,
              wV = arguments.length > 11 ? arguments[11] : void 0,
              eV = arguments.length > 12 ? arguments[12] : void 0,
              sV = arguments.length > 13 ? arguments[13] : void 0;
            super(PV), this.url = ((0, tV.k)(this, dV), (0, tV.k)(this, aV, null)), this.uOffset = ((0, tV.k)(this, iV), (0, tV.k)(this, zV, 0)), this.vOffset = ((0, tV.k)(this, uV), (0, tV.k)(this, vV, 0)), this.uScale = ((0, tV.k)(this, DV), (0, tV.k)(this, BV, 1)), this.vScale = ((0, tV.k)(this, QV), (0, tV.k)(this, oV, 1)), this.uAng = ((0, tV.k)(this, hV), (0, tV.k)(this, qV, 0)), this.vAng = ((0, tV.k)(this, GV), (0, tV.k)(this, JV, 0)), this.wAng = ((0, tV.k)(this, NV), (0, tV.k)(this, RV, 0)), this.uRotationCenter = ((0, tV.k)(this, MV), (0, tV.k)(this, AV, .5)), this.vRotationCenter = ((0, tV.k)(this, yV), (0, tV.k)(this, xV, .5)), this.wRotationCenter = ((0, tV.k)(this, HV), (0, tV.k)(this, mV, .5)), this.homogeneousRotationInUVTransform = ((0, tV.k)(this, VX), (0, tV.k)(this, XX, !1)), this.inspectableCustomProperties = ((0, tV.k)(this, PX), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new fV.b, this._isBlocking = !0, this.name = XV || "", this.url = XV;
            let YV = !1,
              UV = null,
              CV = !0;
            "object" === typeof pV && null !== pV ? (SV = pV.noMipmap ?? !1, IV = pV.invertY ?? !nV.c, gV = pV.samplingMode ?? VV.TRILINEAR_SAMPLINGMODE, jV = pV.onLoad ?? null, cV = pV.onError ?? null, bV = pV.buffer ?? null, kV = pV.deleteBuffer ?? !1, LV = pV.format, TV = pV.mimeType, wV = pV.loaderOptions, eV = pV.creationFlags, YV = pV.useSRGBBuffer ?? !1, UV = pV.internalTexture ?? null, CV = pV.gammaSpace ?? CV, sV = pV.forcedExtension ?? sV) : SV = !!pV, this._gammaSpace = CV, this._noMipmap = SV, this._invertY = void 0 === IV ? !nV.c : IV, this._initialSamplingMode = gV, this._buffer = bV, this._deleteBuffer = kV, this._mimeType = TV, this._loaderOptions = wV, this._creationFlags = eV, this._useSRGBBuffer = YV, this._forcedExtension = sV, void 0 !== LV && (this._format = LV);
            const lV = this.xJ(),
              EV = this._getEngine();
            if (!EV) return;
            EV.onBeforeTextureInitObservable.notifyObservers(this);
            const OV = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), jV && jV(), !this.isBlocking && lV && lV.resetCachedMaterial()
              },
              FV = (XV, PV) => {
                this._loadingError = !0, this._errorObject = {
                  message: XV,
                  exception: PV
                }, cV && cV(XV, PV), VV.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !UV) return this._delayedOnLoad = OV, void(this._delayedOnError = FV);
            if (this._texture = UV ?? this._getFromCache(this.url, SV, gV, this._invertY, YV, this.isCube), this._texture)
              if (this._texture.isReady) ZV.b.SetImmediate((() => OV()));
              else {
                const VV = this._texture.onLoadedObservable.add(OV);
                this._texture.onErrorObservable.add((XV => {
                  FV(XV.message, XV.exception), this._texture?.onLoadedObservable.remove(VV)
                }))
              }
            else if (lV && lV.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = OV, this._delayedOnError = FV;
            else {
              try {
                this._texture = EV.createTexture(this.url, SV, this._invertY, lV, gV, OV, FV, this._buffer, void 0, this._format, this._forcedExtension, TV, wV, eV, YV)
              } catch (KV) {
                throw FV("error loading", KV), KV
              }
              kV && (this._buffer = null)
            }
          }
          updateURL(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              PV = arguments.length > 2 ? arguments[2] : void 0,
              tV = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.xJ().markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = VV), this.url = VV, this._buffer = XV, this._forcedExtension = tV, this.delayLoadState = 4;
            const pV = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              pV ? pV() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), PV && PV()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const VV = this.xJ();
            if (!VV) return;
            let XV = this.url;
            !XV && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (XV = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(XV, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? ZV.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = VV.QL().createTexture(XV, this._noMipmap, this._invertY, VV, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(VV, XV, PV, tV) {
            VV *= this._cachedUScale, XV *= this._cachedVScale, VV -= this.uRotationCenter * this._cachedUScale, XV -= this.vRotationCenter * this._cachedVScale, PV -= this.wRotationCenter, IV.o.TransformCoordinatesFromFloatsToRef(VV, XV, PV, this._rowGenerationMatrix, tV), tV.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, tV.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, tV.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * VV === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * VV, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = IV.b.Zero(), this._rowGenerationMatrix = new IV.b, this._t0 = IV.o.Zero(), this._t1 = IV.o.Zero(), this._t2 = IV.o.Zero()), IV.b.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (IV.b.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, IV.l.Matrix[0]), IV.b.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, IV.l.Matrix[1]), IV.b.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, IV.l.Matrix[2]), IV.b.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, IV.l.Matrix[3]), IV.l.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(IV.l.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(IV.l.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(IV.l.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.UgV(this._t0), this._t2.UgV(this._t0), IV.b.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const XV = this.xJ();
            if (!XV) return this._cachedTextureMatrix;
            const PV = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && PV !== this._cachedIdentity3x2 && XV.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const XV = this.xJ();
            if (!XV) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== VV.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === XV.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = IV.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = IV.b.Zero());
            const PV = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case VV.PLANAR_MODE:
                IV.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case VV.PROJECTION_MODE: {
                IV.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const VV = XV.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = VV.updateFlag, VV.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                IV.b.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return PV && XV.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const XV = {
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
            return eV.b.Clone((() => new VV(this._texture ? this._texture.url : null, this.xJ(), XV)), this)
          }
          serialize() {
            const XV = this.name;
            VV.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const PV = super.serialize(VV._SerializeInternalTextureUniqueId);
            if (!PV) return null;
            if (VV.SerializeBuffers || VV.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) PV.base64String = this._buffer, PV.name = PV.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const VV = this.mimeType || "image/png";
              PV.base64String = `data:${VV};base64,${(0,kV.g)(this._buffer)}`
            } else(VV.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (PV.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? TV(this) : wV(this));
            return PV.invertY = this._invertY, PV.samplingMode = this.samplingMode, PV._creationFlags = this._creationFlags, PV._useSRGBBuffer = this._useSRGBBuffer, VV._SerializeInternalTextureUniqueId && (PV.internalTextureUniqueId = this._texture?.uniqueId), PV.internalTextureLabel = this._texture?.label, PV.noMipmap = this._noMipmap, this.name = XV, PV
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(XV, PV, tV) {
            if (XV.customType) {
              const VV = cV.e.Instantiate(XV.customType).Parse(XV, PV, tV);
              return XV.samplingMode && VV.updateSamplingMode && VV._samplingMode && VV._samplingMode !== XV.samplingMode && VV.updateSamplingMode(XV.samplingMode), VV
            }
            if (XV.isCube && !XV.isRenderTarget) return VV._CubeTextureParser(XV, PV, tV);
            const pV = void 0 !== XV.internalTextureUniqueId;
            if (!XV.name && !XV.isRenderTarget && !pV) return null;
            let fV;
            if (pV) {
              const VV = PV.QL().getLoadedTexturesCache();
              for (const PV of VV)
                if (PV.uniqueId === XV.internalTextureUniqueId) {
                  fV = PV;
                  break
                }
            }
            const IV = VV => {
              if (VV && VV._texture && (VV._texture._cachedWrapU = null, VV._texture._cachedWrapV = null, VV._texture._cachedWrapR = null), XV.samplingMode) {
                const PV = XV.samplingMode;
                VV && VV.samplingMode !== PV && VV.updateSamplingMode(PV)
              }
              if (VV && XV.animations)
                for (let PV = 0; PV < XV.animations.length; PV++) {
                  const tV = XV.animations[PV],
                    pV = (0, gV.d)("BABYLON.Animation");
                  pV && VV.animations.push(pV.Parse(tV))
                }
              VV && VV._texture && (pV && !fV && VV._texture._setUniqueId(XV.internalTextureUniqueId), VV._texture.label = XV.internalTextureLabel)
            };
            return eV.b.Parse((() => {
              let pV = !0;
              if (XV.noMipmap && (pV = !1), XV.mirrorPlane) {
                const tV = VV._CreateMirror(XV.name, XV.renderTargetSize, PV, pV);
                return tV._waitingRenderList = XV.renderList, tV.mirrorPlane = bV.d.FromArray(XV.mirrorPlane), IV(tV), tV
              }
              if (XV.isRenderTarget && !XV.base64String) {
                let tV = null;
                if (XV.isCube) {
                  if (PV.reflectionProbes)
                    for (let VV = 0; VV < PV.reflectionProbes.length; VV++) {
                      const tV = PV.reflectionProbes[VV];
                      if (tV.name === XV.name) return tV.cubeTexture
                    }
                } else tV = VV._CreateRenderTargetTexture(XV.name, XV.renderTargetSize, PV, pV, XV._creationFlags ?? 0), tV._waitingRenderList = XV.renderList;
                return IV(tV), tV
              }
              if (XV.isVideo) {
                const fV = VV._CreateVideoTexture(tV + (XV.url || XV.name), tV + (XV.src || XV.url), PV, pV, XV.invertY, XV.samplingMode, XV.settings || {});
                return IV(fV), fV
              } {
                let SV;
                if ("string" === typeof XV.base64String && XV.base64String && !fV) {
                  const tV = {
                      buffer: XV.base64String,
                      noMipmap: !pV,
                      invertY: XV.invertY,
                      samplingMode: XV.samplingMode,
                      useSRGBBuffer: XV._useSRGBBuffer ?? !1,
                      creationFlags: XV._creationFlags ?? 0,
                      onLoad: () => {
                        IV(SV)
                      }
                    },
                    fV = XV.base64String,
                    gV = fV.startsWith("data:") ? fV.substring(5) : fV;
                  SV = VV.CreateFromBase64String("", gV, PV, tV), SV.name = XV.name
                } else {
                  let gV;
                  gV = XV.name && (XV.name.indexOf("://") > 0 || XV.name.startsWith("data:")) ? XV.name : tV + XV.name, XV.url && (XV.url.startsWith("data:") || VV.UseSerializedUrlIfAny) && (gV = XV.url);
                  const jV = {
                    noMipmap: !pV,
                    invertY: XV.invertY,
                    samplingMode: XV.samplingMode,
                    useSRGBBuffer: XV._useSRGBBuffer ?? !1,
                    creationFlags: XV._creationFlags ?? 0,
                    onLoad: () => {
                      IV(SV)
                    },
                    internalTexture: fV
                  };
                  SV = new VV(gV, PV, jV)
                }
                return SV
              }
            }), XV, PV)
          }
          static CreateFromBase64String(XV, PV, tV, pV, fV) {
            let IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV.TRILINEAR_SAMPLINGMODE;
            return new VV("data:" + PV, tV, pV, fV, IV, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, XV, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(XV, PV, tV) {
            let pV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              fV = arguments.length > 4 ? arguments[4] : void 0,
              IV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              SV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : VV.TRILINEAR_SAMPLINGMODE,
              gV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              jV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              ZV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              cV = arguments.length > 10 ? arguments[10] : void 0,
              bV = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== XV.substring(0, 5) && (XV = "data:" + XV), new VV(XV, tV, fV, IV, SV, gV, jV, PV, pV, ZV, void 0, void 0, cV, bV)
          }
        }, (() => {
          const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(WV[Symbol.metadata] ?? null) : void 0;
          XV = [(0, pV.K)()], PV = [(0, pV.K)()], LV = [(0, pV.K)()], sV = [(0, pV.K)()], YV = [(0, pV.K)()], UV = [(0, pV.K)()], CV = [(0, pV.K)()], lV = [(0, pV.K)()], EV = [(0, pV.K)()], OV = [(0, pV.K)()], FV = [(0, pV.K)()], KV = [(0, pV.K)()], rV = [(0, pV.K)()], (0, tV.j)(VV, null, rV, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: VV => "isBlocking" in VV,
              get: VV => VV.isBlocking
            },
            metadata: fV
          }, null, dV), (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: VV => "url" in VV,
              get: VV => VV.url,
              set: (VV, XV) => {
                VV.url = XV
              }
            },
            metadata: fV
          }, aV, iV), (0, tV.j)(null, null, PV, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: VV => "uOffset" in VV,
              get: VV => VV.uOffset,
              set: (VV, XV) => {
                VV.uOffset = XV
              }
            },
            metadata: fV
          }, zV, uV), (0, tV.j)(null, null, LV, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: VV => "vOffset" in VV,
              get: VV => VV.vOffset,
              set: (VV, XV) => {
                VV.vOffset = XV
              }
            },
            metadata: fV
          }, vV, DV), (0, tV.j)(null, null, sV, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: VV => "uScale" in VV,
              get: VV => VV.uScale,
              set: (VV, XV) => {
                VV.uScale = XV
              }
            },
            metadata: fV
          }, BV, QV), (0, tV.j)(null, null, YV, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: VV => "vScale" in VV,
              get: VV => VV.vScale,
              set: (VV, XV) => {
                VV.vScale = XV
              }
            },
            metadata: fV
          }, oV, hV), (0, tV.j)(null, null, UV, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: VV => "uAng" in VV,
              get: VV => VV.uAng,
              set: (VV, XV) => {
                VV.uAng = XV
              }
            },
            metadata: fV
          }, qV, GV), (0, tV.j)(null, null, CV, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: VV => "vAng" in VV,
              get: VV => VV.vAng,
              set: (VV, XV) => {
                VV.vAng = XV
              }
            },
            metadata: fV
          }, JV, NV), (0, tV.j)(null, null, lV, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: VV => "wAng" in VV,
              get: VV => VV.wAng,
              set: (VV, XV) => {
                VV.wAng = XV
              }
            },
            metadata: fV
          }, RV, MV), (0, tV.j)(null, null, EV, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: VV => "uRotationCenter" in VV,
              get: VV => VV.uRotationCenter,
              set: (VV, XV) => {
                VV.uRotationCenter = XV
              }
            },
            metadata: fV
          }, AV, yV), (0, tV.j)(null, null, OV, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: VV => "vRotationCenter" in VV,
              get: VV => VV.vRotationCenter,
              set: (VV, XV) => {
                VV.vRotationCenter = XV
              }
            },
            metadata: fV
          }, xV, HV), (0, tV.j)(null, null, FV, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: VV => "wRotationCenter" in VV,
              get: VV => VV.wRotationCenter,
              set: (VV, XV) => {
                VV.wRotationCenter = XV
              }
            },
            metadata: fV
          }, mV, VX), (0, tV.j)(null, null, KV, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: VV => "homogeneousRotationInUVTransform" in VV,
              get: VV => VV.homogeneousRotationInUVTransform,
              set: (VV, XV) => {
                VV.homogeneousRotationInUVTransform = XV
              }
            },
            metadata: fV
          }, XX, PX), fV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fV
          })
        })(), VV.SerializeBuffers = !0, VV.ForceSerializeBuffers = !1, VV.OnTextureLoadErrorObservable = new fV.b, VV._SerializeInternalTextureUniqueId = !1, VV._CubeTextureParser = (VV, XV, PV) => {
          throw (0, jV.l)("CubeTexture")
        }, VV._CreateMirror = (VV, XV, PV, tV) => {
          throw (0, jV.l)("MirrorTexture")
        }, VV._CreateRenderTargetTexture = (VV, XV, PV, tV, pV) => {
          throw (0, jV.l)("RenderTargetTexture")
        }, VV.NEAREST_SAMPLINGMODE = 1, VV.NEAREST_NEAREST_MIPLINEAR = 8, VV.BILINEAR_SAMPLINGMODE = 2, VV.LINEAR_LINEAR_MIPNEAREST = 11, VV.TRILINEAR_SAMPLINGMODE = 3, VV.LINEAR_LINEAR_MIPLINEAR = 3, VV.NEAREST_NEAREST_MIPNEAREST = 4, VV.NEAREST_LINEAR_MIPNEAREST = 5, VV.NEAREST_LINEAR_MIPLINEAR = 6, VV.NEAREST_LINEAR = 7, VV.NEAREST_NEAREST = 1, VV.LINEAR_NEAREST_MIPNEAREST = 9, VV.LINEAR_NEAREST_MIPLINEAR = 10, VV.LINEAR_LINEAR = 2, VV.LINEAR_NEAREST = 12, VV.EXPLICIT_MODE = 0, VV.SPHERICAL_MODE = 1, VV.PLANAR_MODE = 2, VV.CUBIC_MODE = 3, VV.PROJECTION_MODE = 4, VV.SKYBOX_MODE = 5, VV.INVCUBIC_MODE = 6, VV.EQUIRECTANGULAR_MODE = 7, VV.FIXED_EQUIRECTANGULAR_MODE = 8, VV.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, VV.CLAMP_ADDRESSMODE = 0, VV.WRAP_ADDRESSMODE = 1, VV.MIRROR_ADDRESSMODE = 2, VV.UseSerializedUrlIfAny = !1, VV
      })(),
      YV = !1;

    function UV() {
      YV || (YV = !0, (0, gV.g)("BABYLON.Texture", sV), eV.b._TextureParser = sV.Parse)
    }
  },
  43355: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    class tV {
      constructor(VV, XV) {
        this.width = VV, this.height = XV
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let VV = 0 | this.width;
        return VV = 397 * VV ^ this.height, VV
      }
      oB(VV) {
        this.width = VV.width, this.height = VV.height
      }
      IPV(VV, XV) {
        return this.width = VV, this.height = XV, this
      }
      set(VV, XV) {
        return this.IPV(VV, XV)
      }
      multiplyByFloats(VV, XV) {
        return new tV(this.width * VV, this.height * XV)
      }
      clone() {
        return new tV(this.width, this.height)
      }
      equals(VV) {
        return !!VV && (this.width === VV.width && this.height === VV.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new tV(0, 0)
      }
      add(VV) {
        return new tV(this.width + VV.width, this.height + VV.height)
      }
      subtract(VV) {
        return new tV(this.width - VV.width, this.height - VV.height)
      }
      scale(VV) {
        return new tV(this.width * VV, this.height * VV)
      }
      static Lerp(VV, XV, PV) {
        const pV = VV.width + (XV.width - VV.width) * PV,
          fV = VV.height + (XV.height - VV.height) * PV;
        return new tV(pV, fV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);