export const id = 318;
export const ids = [318];
export const modules = {
  44207: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => tU
    });
    let tU = !1
  },
  43761: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => xU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(40427),
      pU = FU(40401),
      nU = FU(40425),
      NU = FU(41232),
      dU = FU(43787);
    class AU {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(UU) {
        this._wrapU = UU
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(UU) {
        this._wrapV = UU
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(UU) {
        this._texture && (this._texture.isCube = UU)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(UU) {
        this._texture && (this._texture.is3D = UU)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(UU) {
        this._texture && (this._texture.is2DArray = UU)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(UU) {
        return void 0 !== UU?.shareDepth
      }
      constructor(UU) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = dU.c.Zero(), this._cachedBaseSize = dU.c.Zero(), this._initialSamplingMode = 2, this._texture = AU._IsRenderTargetWrapper(UU) ? UU.texture : UU, this._texture && (this._engine = this._texture.uL(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(UU, this._texture, this._texture.generateMipMaps && uU)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var oU, WU = FU(43795),
      KU = FU(43658);
    let xU = (() => {
      var UU;
      let uU, FU, dU, oU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, PU, hU, EU, yU, cU, zU, JU, SU, ZU, jU, QU = AU,
        rU = [],
        IU = [],
        kU = [],
        BU = [],
        MU = [],
        XU = [],
        RU = [],
        fU = [],
        lU = [],
        OU = [],
        TU = [],
        HU = [],
        mU = [],
        wU = [],
        YU = [],
        VU = [],
        DU = [],
        Uu = [],
        uu = [],
        Fu = [],
        tu = [],
        au = [],
        gu = [],
        pu = [],
        nu = [],
        Nu = [],
        du = [],
        Au = [],
        ou = [],
        Wu = [],
        Ku = [];
      return UU = class extends QU {
        set hasAlpha(UU) {
          this._hasAlpha = UU
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(UU) {
          this._getAlphaFromRGB !== UU && (this._getAlphaFromRGB = UU, this._scene && this._scene.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(UU) {
          this._coordinatesIndex !== UU && (this._coordinatesIndex = UU, this._scene && this._scene.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(UU) {
          this._coordinatesMode !== UU && (this._coordinatesMode = UU, this._scene && this._scene.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(UU) {
          this._wrapU = UU
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(UU) {
          this._wrapV = UU
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(UU) {
          this._texture ? this._texture.isCube = UU : this._isCube = UU
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(UU) {
          this._texture && (this._texture.is3D = UU)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(UU) {
          this._texture && (this._texture.is2DArray = UU)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(UU) {
          if (this._texture) {
            if (this._texture._gammaSpace === UU) return;
            this._texture._gammaSpace = UU
          } else {
            if (this._gammaSpace === UU) return;
            this._gammaSpace = UU
          }
          this.vY()?.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(UU) {
          UU !== this.isRGBD && (this._texture && (this._texture._isRGBD = UU), this.vY()?.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(UU) {
          this._texture && (this._texture._lodGenerationOffset = UU)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(UU) {
          this._texture && (this._texture._lodGenerationScale = UU)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(UU) {
          this._texture && (this._texture._linearSpecularLOD = UU)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(UU) {
          this._texture && (this._texture._irradianceTexture = UU)
        }
        get uid() {
          return this._uid || (this._uid = (0, NU.d)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(UU) {
          this._onDisposeObserver && this.EY.remove(this._onDisposeObserver), this._onDisposeObserver = this.EY.add(UU)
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
        constructor(uU) {
          let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, tU.l)(this, rU), (0, tU.l)(this, IU, void 0)), this.name = ((0, tU.l)(this, kU), (0, tU.l)(this, BU, void 0)), this.displayName = ((0, tU.l)(this, MU), (0, tU.l)(this, XU, void 0)), this.metadata = ((0, tU.l)(this, RU), (0, tU.l)(this, fU, null)), this._internalMetadata = (0, tU.l)(this, lU), this.reservedDataStore = null, this._hasAlpha = (0, tU.l)(this, OU, !1), this._getAlphaFromRGB = ((0, tU.l)(this, TU), (0, tU.l)(this, HU, !1)), this.level = ((0, tU.l)(this, mU), (0, tU.l)(this, wU, 1)), this._coordinatesIndex = ((0, tU.l)(this, YU), (0, tU.l)(this, VU, 0)), this.optimizeUVAllocation = ((0, tU.l)(this, DU), (0, tU.l)(this, Uu, !0)), this._coordinatesMode = ((0, tU.l)(this, uu), (0, tU.l)(this, Fu, 0)), this.wrapR = ((0, tU.l)(this, tu), (0, tU.l)(this, au, 1)), this.anisotropicFilteringLevel = ((0, tU.l)(this, gu), (0, tU.l)(this, pu, UU.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, tU.l)(this, nu), !1), this._gammaSpace = !0, this.invertZ = (0, tU.l)(this, Nu, !1), this.lodLevelInAlpha = ((0, tU.l)(this, du), (0, tU.l)(this, Au, !1)), this._dominantDirection = ((0, tU.l)(this, ou), null), this.isRenderTarget = (0, tU.l)(this, Wu, !1), this._prefiltered = ((0, tU.l)(this, Ku), !1), this._forceSerialize = !1, this.animations = [], this.EY = new gU.c, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, uU ? UU._IsScene(uU) ? this._scene = uU : this._engine = uU : this._scene = nU.e.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.uL()), this._texture = FU, this._uid = null
        }
        vY() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return pU.e.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return pU.e.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(UU) {}
        get canRescale() {
          return !1
        }
        _getFromCache(UU, uU, FU, tU, aU, gU) {
          const pU = this._getEngine();
          if (!pU) return null;
          const nU = pU._getUseSRGBBuffer(!!aU, uU),
            NU = pU.getLoadedTexturesCache();
          for (let dU = 0; dU < NU.length; dU++) {
            const pU = NU[dU];
            if ((void 0 === aU || nU === pU._useSRGBBuffer) && (void 0 === tU || tU === pU.invertY) && pU.url === UU && pU.generateMipMaps === !uU && (!FU || FU === pU.samplingMode) && (void 0 === gU || gU === pU.isCube)) return pU.incrementReferences(), pU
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
          const UU = this.vY();
          UU && UU.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            NU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const dU = this._getEngine();
          if (!dU) return null;
          const AU = this.getSize();
          let oU = AU.width,
            WU = AU.height;
          0 !== uU && (oU /= Math.pow(2, uU), WU /= Math.pow(2, uU), oU = Math.round(oU), WU = Math.round(WU)), nU = Math.min(oU, nU), NU = Math.min(WU, NU);
          try {
            return this._texture.isCube || this._texture.is2DArray ? dU._readTexturePixels(this._texture, nU, NU, UU, uU, FU, tU, aU, gU, pU) : dU._readTexturePixels(this._texture, nU, NU, -1, uU, FU, tU, aU, gU, pU)
          } catch (KU) {
            return null
          }
        }
        _readPixelsSync() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const gU = this.getSize();
          let pU = gU.width,
            nU = gU.height;
          const NU = this._getEngine();
          if (!NU) return null;
          0 != uU && (pU /= Math.pow(2, uU), nU /= Math.pow(2, uU), pU = Math.round(pU), nU = Math.round(nU));
          try {
            return this._texture.isCube ? NU._readTexturePixelsSync(this._texture, pU, nU, UU, uU, FU, tU, aU) : NU._readTexturePixelsSync(this._texture, pU, nU, -1, uU, FU, tU, aU)
          } catch (dU) {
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
            const UU = this._scene.textures.indexOf(this);
            if (UU >= 0 && this._scene.textures.splice(UU, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const UU = this._parentContainer.textures.indexOf(this);
              UU > -1 && this._parentContainer.textures.splice(UU, 1), this._parentContainer = null
            }
          }
          this.EY.notifyObservers(this), this.EY.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !UU) return null;
          const uU = WU.b.Serialize(this);
          return WU.b.AppendSerializedAnimations(this, uU), uU
        }
        static WhenAllReady(UU, uU) {
          let FU = UU.length;
          if (0 !== FU)
            for (let tU = 0; tU < UU.length; tU++) {
              const aU = UU[tU];
              if (aU.isReady()) 0 === --FU && uU();
              else {
                const UU = aU.onLoadObservable;
                UU ? UU.addOnce((() => {
                  0 === --FU && uU()
                })) : 0 === --FU && uU()
              }
            } else uU()
        }
        static _IsScene(UU) {
          return "Scene" === UU.getClassName()
        }
      }, (() => {
        const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(QU[Symbol.metadata] ?? null) : void 0;
        uU = [(0, aU.K)()], FU = [(0, aU.K)()], dU = [(0, aU.K)()], oU = [(0, aU.K)()], KU = [(0, aU.K)("hasAlpha")], xU = [(0, aU.K)("getAlphaFromRGB")], LU = [(0, aU.K)()], eU = [(0, aU.K)("coordinatesIndex")], bU = [(0, aU.K)()], qU = [(0, aU.K)("coordinatesMode")], CU = [(0, aU.K)()], vU = [(0, aU.K)()], iU = [(0, aU.K)()], sU = [(0, aU.K)()], GU = [(0, aU.K)()], PU = [(0, aU.K)()], hU = [(0, aU.K)()], EU = [(0, aU.K)()], yU = [(0, aU.K)()], cU = [(0, aU.K)()], zU = [(0, aU.K)()], JU = [(0, aU.K)()], SU = [(0, aU.K)()], ZU = [(0, aU.D)()], jU = [(0, aU.K)()], (0, tU.j)(UU, null, CU, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: UU => "wrapU" in UU,
            get: UU => UU.wrapU
          },
          metadata: gU
        }, null, rU), (0, tU.j)(UU, null, vU, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: UU => "wrapV" in UU,
            get: UU => UU.wrapV
          },
          metadata: gU
        }, null, rU), (0, tU.j)(UU, null, GU, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: UU => "isCube" in UU,
            get: UU => UU.isCube
          },
          metadata: gU
        }, null, rU), (0, tU.j)(UU, null, PU, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: UU => "is3D" in UU,
            get: UU => UU.is3D
          },
          metadata: gU
        }, null, rU), (0, tU.j)(UU, null, hU, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: UU => "is2DArray" in UU,
            get: UU => UU.is2DArray
          },
          metadata: gU
        }, null, rU), (0, tU.j)(UU, null, EU, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: UU => "gammaSpace" in UU,
            get: UU => UU.gammaSpace
          },
          metadata: gU
        }, null, rU), (0, tU.j)(UU, null, zU, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: UU => "lodGenerationOffset" in UU,
            get: UU => UU.lodGenerationOffset
          },
          metadata: gU
        }, null, rU), (0, tU.j)(UU, null, JU, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: UU => "lodGenerationScale" in UU,
            get: UU => UU.lodGenerationScale
          },
          metadata: gU
        }, null, rU), (0, tU.j)(UU, null, SU, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: UU => "linearSpecularLOD" in UU,
            get: UU => UU.linearSpecularLOD
          },
          metadata: gU
        }, null, rU), (0, tU.j)(UU, null, ZU, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: UU => "irradianceTexture" in UU,
            get: UU => UU.irradianceTexture
          },
          metadata: gU
        }, null, rU), (0, tU.j)(null, null, uU, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: UU => "uniqueId" in UU,
            get: UU => UU.uniqueId,
            set: (UU, uU) => {
              UU.uniqueId = uU
            }
          },
          metadata: gU
        }, IU, kU), (0, tU.j)(null, null, FU, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: UU => "name" in UU,
            get: UU => UU.name,
            set: (UU, uU) => {
              UU.name = uU
            }
          },
          metadata: gU
        }, BU, MU), (0, tU.j)(null, null, dU, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: UU => "displayName" in UU,
            get: UU => UU.displayName,
            set: (UU, uU) => {
              UU.displayName = uU
            }
          },
          metadata: gU
        }, XU, RU), (0, tU.j)(null, null, oU, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: UU => "metadata" in UU,
            get: UU => UU.metadata,
            set: (UU, uU) => {
              UU.metadata = uU
            }
          },
          metadata: gU
        }, fU, lU), (0, tU.j)(null, null, KU, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: UU => "_hasAlpha" in UU,
            get: UU => UU._hasAlpha,
            set: (UU, uU) => {
              UU._hasAlpha = uU
            }
          },
          metadata: gU
        }, OU, TU), (0, tU.j)(null, null, xU, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: UU => "_getAlphaFromRGB" in UU,
            get: UU => UU._getAlphaFromRGB,
            set: (UU, uU) => {
              UU._getAlphaFromRGB = uU
            }
          },
          metadata: gU
        }, HU, mU), (0, tU.j)(null, null, LU, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: UU => "level" in UU,
            get: UU => UU.level,
            set: (UU, uU) => {
              UU.level = uU
            }
          },
          metadata: gU
        }, wU, YU), (0, tU.j)(null, null, eU, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: UU => "_coordinatesIndex" in UU,
            get: UU => UU._coordinatesIndex,
            set: (UU, uU) => {
              UU._coordinatesIndex = uU
            }
          },
          metadata: gU
        }, VU, DU), (0, tU.j)(null, null, bU, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: UU => "optimizeUVAllocation" in UU,
            get: UU => UU.optimizeUVAllocation,
            set: (UU, uU) => {
              UU.optimizeUVAllocation = uU
            }
          },
          metadata: gU
        }, Uu, uu), (0, tU.j)(null, null, qU, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: UU => "_coordinatesMode" in UU,
            get: UU => UU._coordinatesMode,
            set: (UU, uU) => {
              UU._coordinatesMode = uU
            }
          },
          metadata: gU
        }, Fu, tu), (0, tU.j)(null, null, iU, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: UU => "wrapR" in UU,
            get: UU => UU.wrapR,
            set: (UU, uU) => {
              UU.wrapR = uU
            }
          },
          metadata: gU
        }, au, gu), (0, tU.j)(null, null, sU, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: UU => "anisotropicFilteringLevel" in UU,
            get: UU => UU.anisotropicFilteringLevel,
            set: (UU, uU) => {
              UU.anisotropicFilteringLevel = uU
            }
          },
          metadata: gU
        }, pu, nu), (0, tU.j)(null, null, yU, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: UU => "invertZ" in UU,
            get: UU => UU.invertZ,
            set: (UU, uU) => {
              UU.invertZ = uU
            }
          },
          metadata: gU
        }, Nu, du), (0, tU.j)(null, null, cU, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: UU => "lodLevelInAlpha" in UU,
            get: UU => UU.lodLevelInAlpha,
            set: (UU, uU) => {
              UU.lodLevelInAlpha = uU
            }
          },
          metadata: gU
        }, Au, ou), (0, tU.j)(null, null, jU, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: UU => "isRenderTarget" in UU,
            get: UU => UU.isRenderTarget,
            set: (UU, uU) => {
              UU.isRenderTarget = uU
            }
          },
          metadata: gU
        }, Wu, Ku), gU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gU
        })
      })(), UU.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, UU
    })();
    (oU = xU.prototype).forceSphericalPolynomialsRecompute ?? (oU.forceSphericalPolynomialsRecompute = (0, KU.g)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(xU.prototype, "sphericalPolynomial") || Object.defineProperty(xU.prototype, "sphericalPolynomial", (0, KU.c)("BaseTexture", "sphericalPolynomial"))
  },
  44262: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => iU,
      h: () => CU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(40427),
      pU = FU(40401),
      nU = FU(43761),
      NU = FU(40440),
      dU = FU(43658),
      AU = FU(43664),
      oU = FU(43863),
      WU = FU(41083),
      KU = FU(43823);

    function xU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const tU = uU.width,
        aU = uU.height;
      if (UU instanceof Float32Array) {
        let uU = UU.byteLength / UU.BYTES_PER_ELEMENT;
        const FU = new Uint8Array(uU);
        for (; --uU >= 0;) {
          let tU = UU[uU];
          tU < 0 ? tU = 0 : tU > 1 && (tU = 1), FU[uU] = 255 * tU
        }
        UU = FU
      }
      const gU = document.createElement("canvas");
      gU.width = tU, gU.height = aU;
      const pU = gU.getContext("2d");
      if (!pU) return null;
      const nU = pU.createImageData(tU, aU);
      if (nU.data.set(UU), pU.putImageData(nU, 0, 0), FU) {
        const UU = document.createElement("canvas");
        UU.width = tU, UU.height = aU;
        const uU = UU.getContext("2d");
        return uU ? (uU.translate(0, aU), uU.scale(1, -1), uU.drawImage(gU, 0, 0), UU.toDataURL("image/png")) : null
      }
      return gU.toDataURL("image/png")
    }

    function LU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const tU = UU.getInternalTexture();
      if (!tU) return null;
      const aU = UU._readPixelsSync(uU, FU);
      return aU ? xU(aU, UU.getSize(), tU.invertY) : null
    }
    async function eU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const tU = UU.getInternalTexture();
      if (!tU) return null;
      const aU = await UU.readPixels(uU, FU);
      return aU ? xU(aU, UU.getSize(), tU.invertY) : null
    }
    var bU = FU(44207),
      qU = FU(43795);
    let CU = (() => {
        var UU;
        let uU, FU, xU, CU, vU, iU, sU, GU, PU, hU, EU, yU, cU, zU = nU.e,
          JU = [],
          SU = [],
          ZU = [],
          jU = [],
          QU = [],
          rU = [],
          IU = [],
          kU = [],
          BU = [],
          MU = [],
          XU = [],
          RU = [],
          fU = [],
          lU = [],
          OU = [],
          TU = [],
          HU = [],
          mU = [],
          wU = [],
          YU = [],
          VU = [],
          DU = [],
          Uu = [],
          uu = [],
          Fu = [];
        return UU = class extends zU {
          static _CreateVideoTexture(uU, FU, tU) {
            arguments.length > 5 && void 0 !== arguments[5] || UU.TRILINEAR_SAMPLINGMODE;
            throw (0, dU.i)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(UU) {
            this._isBlocking = UU
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(uU, FU, aU, pU) {
            let nU, NU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UU.TRILINEAR_SAMPLINGMODE,
              dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              oU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              WU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              KU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              xU = arguments.length > 9 ? arguments[9] : void 0,
              LU = arguments.length > 10 ? arguments[10] : void 0,
              eU = arguments.length > 11 ? arguments[11] : void 0,
              qU = arguments.length > 12 ? arguments[12] : void 0,
              CU = arguments.length > 13 ? arguments[13] : void 0;
            super(FU), this.url = ((0, tU.l)(this, JU), (0, tU.l)(this, SU, null)), this.uOffset = ((0, tU.l)(this, ZU), (0, tU.l)(this, jU, 0)), this.vOffset = ((0, tU.l)(this, QU), (0, tU.l)(this, rU, 0)), this.uScale = ((0, tU.l)(this, IU), (0, tU.l)(this, kU, 1)), this.vScale = ((0, tU.l)(this, BU), (0, tU.l)(this, MU, 1)), this.uAng = ((0, tU.l)(this, XU), (0, tU.l)(this, RU, 0)), this.vAng = ((0, tU.l)(this, fU), (0, tU.l)(this, lU, 0)), this.wAng = ((0, tU.l)(this, OU), (0, tU.l)(this, TU, 0)), this.uRotationCenter = ((0, tU.l)(this, HU), (0, tU.l)(this, mU, .5)), this.vRotationCenter = ((0, tU.l)(this, wU), (0, tU.l)(this, YU, .5)), this.wRotationCenter = ((0, tU.l)(this, VU), (0, tU.l)(this, DU, .5)), this.homogeneousRotationInUVTransform = ((0, tU.l)(this, Uu), (0, tU.l)(this, uu, !1)), this.inspectableCustomProperties = ((0, tU.l)(this, Fu), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new gU.c, this._isBlocking = !0, this.name = uU || "", this.url = uU;
            let vU = !1,
              iU = null,
              sU = !0;
            "object" === typeof aU && null !== aU ? (nU = aU.noMipmap ?? !1, pU = aU.invertY ?? !bU.d, NU = aU.samplingMode ?? UU.TRILINEAR_SAMPLINGMODE, dU = aU.onLoad ?? null, oU = aU.onError ?? null, WU = aU.buffer ?? null, KU = aU.deleteBuffer ?? !1, xU = aU.format, LU = aU.mimeType, eU = aU.loaderOptions, qU = aU.creationFlags, vU = aU.useSRGBBuffer ?? !1, iU = aU.internalTexture ?? null, sU = aU.gammaSpace ?? sU, CU = aU.forcedExtension ?? CU) : nU = !!aU, this._gammaSpace = sU, this._noMipmap = nU, this._invertY = void 0 === pU ? !bU.d : pU, this._initialSamplingMode = NU, this._buffer = WU, this._deleteBuffer = KU, this._mimeType = LU, this._loaderOptions = eU, this._creationFlags = qU, this._useSRGBBuffer = vU, this._forcedExtension = CU, void 0 !== xU && (this._format = xU);
            const GU = this.vY(),
              PU = this._getEngine();
            if (!PU) return;
            PU.onBeforeTextureInitObservable.notifyObservers(this);
            const hU = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), dU && dU(), !this.isBlocking && GU && GU.resetCachedMaterial()
              },
              EU = (uU, FU) => {
                this._loadingError = !0, this._errorObject = {
                  message: uU,
                  exception: FU
                }, oU && oU(uU, FU), UU.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !iU) return this._delayedOnLoad = hU, void(this._delayedOnError = EU);
            if (this._texture = iU ?? this._getFromCache(this.url, nU, NU, this._invertY, vU, this.isCube), this._texture)
              if (this._texture.isReady) AU.b.SetImmediate((() => hU()));
              else {
                const UU = this._texture.onLoadedObservable.add(hU);
                this._texture.onErrorObservable.add((uU => {
                  EU(uU.message, uU.exception), this._texture?.onLoadedObservable.remove(UU)
                }))
              }
            else if (GU && GU.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = hU, this._delayedOnError = EU;
            else {
              try {
                this._texture = PU.createTexture(this.url, nU, this._invertY, GU, NU, hU, EU, this._buffer, void 0, this._format, this._forcedExtension, LU, eU, qU, vU)
              } catch (yU) {
                throw EU("error loading", yU), yU
              }
              KU && (this._buffer = null)
            }
          }
          updateURL(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              FU = arguments.length > 2 ? arguments[2] : void 0,
              tU = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.vY().markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = UU), this.url = UU, this._buffer = uU, this._forcedExtension = tU, this.delayLoadState = 4;
            const aU = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              aU ? aU() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), FU && FU()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const UU = this.vY();
            if (!UU) return;
            let uU = this.url;
            !uU && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (uU = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(uU, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? AU.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = UU.uL().createTexture(uU, this._noMipmap, this._invertY, UU, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(UU, uU, FU, tU) {
            UU *= this._cachedUScale, uU *= this._cachedVScale, UU -= this.uRotationCenter * this._cachedUScale, uU -= this.vRotationCenter * this._cachedVScale, FU -= this.wRotationCenter, pU.p.TransformCoordinatesFromFloatsToRef(UU, uU, FU, this._rowGenerationMatrix, tU), tU.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, tU.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, tU.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * UU === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * UU, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = pU.e.Zero(), this._rowGenerationMatrix = new pU.e, this._t0 = pU.p.Zero(), this._t1 = pU.p.Zero(), this._t2 = pU.p.Zero()), pU.e.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (pU.e.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, pU.m.Matrix[0]), pU.e.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, pU.m.Matrix[1]), pU.e.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, pU.m.Matrix[2]), pU.e.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, pU.m.Matrix[3]), pU.m.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(pU.m.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(pU.m.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(pU.m.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.ddU(this._t0), this._t2.ddU(this._t0), pU.e.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const uU = this.vY();
            if (!uU) return this._cachedTextureMatrix;
            const FU = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && FU !== this._cachedIdentity3x2 && uU.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const uU = this.vY();
            if (!uU) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== UU.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === uU.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = pU.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = pU.e.Zero());
            const FU = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case UU.PLANAR_MODE:
                pU.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case UU.PROJECTION_MODE: {
                pU.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const UU = uU.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = UU.updateFlag, UU.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                pU.e.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return FU && uU.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const uU = {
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
            return qU.b.Clone((() => new UU(this._texture ? this._texture.url : null, this.vY(), uU)), this)
          }
          serialize() {
            const uU = this.name;
            UU.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const FU = super.serialize(UU._SerializeInternalTextureUniqueId);
            if (!FU) return null;
            if (UU.SerializeBuffers || UU.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) FU.base64String = this._buffer, FU.name = FU.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const UU = this.mimeType || "image/png";
              FU.base64String = `data:${UU};base64,${(0,KU.m)(this._buffer)}`
            } else(UU.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (FU.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? LU(this) : eU(this));
            return FU.invertY = this._invertY, FU.samplingMode = this.samplingMode, FU._creationFlags = this._creationFlags, FU._useSRGBBuffer = this._useSRGBBuffer, UU._SerializeInternalTextureUniqueId && (FU.internalTextureUniqueId = this._texture?.uniqueId), FU.internalTextureLabel = this._texture?.label, FU.noMipmap = this._noMipmap, this.name = uU, FU
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(uU, FU, tU) {
            if (uU.customType) {
              const UU = oU.b.Instantiate(uU.customType).Parse(uU, FU, tU);
              return uU.samplingMode && UU.updateSamplingMode && UU._samplingMode && UU._samplingMode !== uU.samplingMode && UU.updateSamplingMode(uU.samplingMode), UU
            }
            if (uU.isCube && !uU.isRenderTarget) return UU._CubeTextureParser(uU, FU, tU);
            const aU = void 0 !== uU.internalTextureUniqueId;
            if (!uU.name && !uU.isRenderTarget && !aU) return null;
            let gU;
            if (aU) {
              const UU = FU.uL().getLoadedTexturesCache();
              for (const FU of UU)
                if (FU.uniqueId === uU.internalTextureUniqueId) {
                  gU = FU;
                  break
                }
            }
            const pU = UU => {
              if (UU && UU._texture && (UU._texture._cachedWrapU = null, UU._texture._cachedWrapV = null, UU._texture._cachedWrapR = null), uU.samplingMode) {
                const FU = uU.samplingMode;
                UU && UU.samplingMode !== FU && UU.updateSamplingMode(FU)
              }
              if (UU && uU.animations)
                for (let FU = 0; FU < uU.animations.length; FU++) {
                  const tU = uU.animations[FU],
                    aU = (0, NU.c)("BABYLON.Animation");
                  aU && UU.animations.push(aU.Parse(tU))
                }
              UU && UU._texture && (aU && !gU && UU._texture._setUniqueId(uU.internalTextureUniqueId), UU._texture.label = uU.internalTextureLabel)
            };
            return qU.b.Parse((() => {
              let aU = !0;
              if (uU.noMipmap && (aU = !1), uU.mirrorPlane) {
                const tU = UU._CreateMirror(uU.name, uU.renderTargetSize, FU, aU);
                return tU._waitingRenderList = uU.renderList, tU.mirrorPlane = WU.b.FromArray(uU.mirrorPlane), pU(tU), tU
              }
              if (uU.isRenderTarget && !uU.base64String) {
                let tU = null;
                if (uU.isCube) {
                  if (FU.reflectionProbes)
                    for (let UU = 0; UU < FU.reflectionProbes.length; UU++) {
                      const tU = FU.reflectionProbes[UU];
                      if (tU.name === uU.name) return tU.cubeTexture
                    }
                } else tU = UU._CreateRenderTargetTexture(uU.name, uU.renderTargetSize, FU, aU, uU._creationFlags ?? 0), tU._waitingRenderList = uU.renderList;
                return pU(tU), tU
              }
              if (uU.isVideo) {
                const gU = UU._CreateVideoTexture(tU + (uU.url || uU.name), tU + (uU.src || uU.url), FU, aU, uU.invertY, uU.samplingMode, uU.settings || {});
                return pU(gU), gU
              } {
                let nU;
                if ("string" === typeof uU.base64String && uU.base64String && !gU) {
                  const tU = {
                      buffer: uU.base64String,
                      noMipmap: !aU,
                      invertY: uU.invertY,
                      samplingMode: uU.samplingMode,
                      useSRGBBuffer: uU._useSRGBBuffer ?? !1,
                      creationFlags: uU._creationFlags ?? 0,
                      onLoad: () => {
                        pU(nU)
                      }
                    },
                    gU = uU.base64String,
                    NU = gU.startsWith("data:") ? gU.substring(5) : gU;
                  nU = UU.CreateFromBase64String("", NU, FU, tU), nU.name = uU.name
                } else {
                  let NU;
                  NU = uU.name && (uU.name.indexOf("://") > 0 || uU.name.startsWith("data:")) ? uU.name : tU + uU.name, uU.url && (uU.url.startsWith("data:") || UU.UseSerializedUrlIfAny) && (NU = uU.url);
                  const dU = {
                    noMipmap: !aU,
                    invertY: uU.invertY,
                    samplingMode: uU.samplingMode,
                    useSRGBBuffer: uU._useSRGBBuffer ?? !1,
                    creationFlags: uU._creationFlags ?? 0,
                    onLoad: () => {
                      pU(nU)
                    },
                    internalTexture: gU
                  };
                  nU = new UU(NU, FU, dU)
                }
                return nU
              }
            }), uU, FU)
          }
          static CreateFromBase64String(uU, FU, tU, aU, gU) {
            let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU.TRILINEAR_SAMPLINGMODE;
            return new UU("data:" + FU, tU, aU, gU, pU, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, uU, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(uU, FU, tU) {
            let aU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              gU = arguments.length > 4 ? arguments[4] : void 0,
              pU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              nU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : UU.TRILINEAR_SAMPLINGMODE,
              NU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              dU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              AU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              oU = arguments.length > 10 ? arguments[10] : void 0,
              WU = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== uU.substring(0, 5) && (uU = "data:" + uU), new UU(uU, tU, gU, pU, nU, NU, dU, FU, aU, AU, void 0, void 0, oU, WU)
          }
        }, (() => {
          const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(zU[Symbol.metadata] ?? null) : void 0;
          uU = [(0, aU.K)()], FU = [(0, aU.K)()], xU = [(0, aU.K)()], CU = [(0, aU.K)()], vU = [(0, aU.K)()], iU = [(0, aU.K)()], sU = [(0, aU.K)()], GU = [(0, aU.K)()], PU = [(0, aU.K)()], hU = [(0, aU.K)()], EU = [(0, aU.K)()], yU = [(0, aU.K)()], cU = [(0, aU.K)()], (0, tU.j)(UU, null, cU, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: UU => "isBlocking" in UU,
              get: UU => UU.isBlocking
            },
            metadata: gU
          }, null, JU), (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: UU => "url" in UU,
              get: UU => UU.url,
              set: (UU, uU) => {
                UU.url = uU
              }
            },
            metadata: gU
          }, SU, ZU), (0, tU.j)(null, null, FU, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "uOffset" in UU,
              get: UU => UU.uOffset,
              set: (UU, uU) => {
                UU.uOffset = uU
              }
            },
            metadata: gU
          }, jU, QU), (0, tU.j)(null, null, xU, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "vOffset" in UU,
              get: UU => UU.vOffset,
              set: (UU, uU) => {
                UU.vOffset = uU
              }
            },
            metadata: gU
          }, rU, IU), (0, tU.j)(null, null, CU, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: UU => "uScale" in UU,
              get: UU => UU.uScale,
              set: (UU, uU) => {
                UU.uScale = uU
              }
            },
            metadata: gU
          }, kU, BU), (0, tU.j)(null, null, vU, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: UU => "vScale" in UU,
              get: UU => UU.vScale,
              set: (UU, uU) => {
                UU.vScale = uU
              }
            },
            metadata: gU
          }, MU, XU), (0, tU.j)(null, null, iU, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: UU => "uAng" in UU,
              get: UU => UU.uAng,
              set: (UU, uU) => {
                UU.uAng = uU
              }
            },
            metadata: gU
          }, RU, fU), (0, tU.j)(null, null, sU, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: UU => "vAng" in UU,
              get: UU => UU.vAng,
              set: (UU, uU) => {
                UU.vAng = uU
              }
            },
            metadata: gU
          }, lU, OU), (0, tU.j)(null, null, GU, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: UU => "wAng" in UU,
              get: UU => UU.wAng,
              set: (UU, uU) => {
                UU.wAng = uU
              }
            },
            metadata: gU
          }, TU, HU), (0, tU.j)(null, null, PU, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: UU => "uRotationCenter" in UU,
              get: UU => UU.uRotationCenter,
              set: (UU, uU) => {
                UU.uRotationCenter = uU
              }
            },
            metadata: gU
          }, mU, wU), (0, tU.j)(null, null, hU, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: UU => "vRotationCenter" in UU,
              get: UU => UU.vRotationCenter,
              set: (UU, uU) => {
                UU.vRotationCenter = uU
              }
            },
            metadata: gU
          }, YU, VU), (0, tU.j)(null, null, EU, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: UU => "wRotationCenter" in UU,
              get: UU => UU.wRotationCenter,
              set: (UU, uU) => {
                UU.wRotationCenter = uU
              }
            },
            metadata: gU
          }, DU, Uu), (0, tU.j)(null, null, yU, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: UU => "homogeneousRotationInUVTransform" in UU,
              get: UU => UU.homogeneousRotationInUVTransform,
              set: (UU, uU) => {
                UU.homogeneousRotationInUVTransform = uU
              }
            },
            metadata: gU
          }, uu, Fu), gU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gU
          })
        })(), UU.SerializeBuffers = !0, UU.ForceSerializeBuffers = !1, UU.OnTextureLoadErrorObservable = new gU.c, UU._SerializeInternalTextureUniqueId = !1, UU._CubeTextureParser = (UU, uU, FU) => {
          throw (0, dU.i)("CubeTexture")
        }, UU._CreateMirror = (UU, uU, FU, tU) => {
          throw (0, dU.i)("MirrorTexture")
        }, UU._CreateRenderTargetTexture = (UU, uU, FU, tU, aU) => {
          throw (0, dU.i)("RenderTargetTexture")
        }, UU.NEAREST_SAMPLINGMODE = 1, UU.NEAREST_NEAREST_MIPLINEAR = 8, UU.BILINEAR_SAMPLINGMODE = 2, UU.LINEAR_LINEAR_MIPNEAREST = 11, UU.TRILINEAR_SAMPLINGMODE = 3, UU.LINEAR_LINEAR_MIPLINEAR = 3, UU.NEAREST_NEAREST_MIPNEAREST = 4, UU.NEAREST_LINEAR_MIPNEAREST = 5, UU.NEAREST_LINEAR_MIPLINEAR = 6, UU.NEAREST_LINEAR = 7, UU.NEAREST_NEAREST = 1, UU.LINEAR_NEAREST_MIPNEAREST = 9, UU.LINEAR_NEAREST_MIPLINEAR = 10, UU.LINEAR_LINEAR = 2, UU.LINEAR_NEAREST = 12, UU.EXPLICIT_MODE = 0, UU.SPHERICAL_MODE = 1, UU.PLANAR_MODE = 2, UU.CUBIC_MODE = 3, UU.PROJECTION_MODE = 4, UU.SKYBOX_MODE = 5, UU.INVCUBIC_MODE = 6, UU.EQUIRECTANGULAR_MODE = 7, UU.FIXED_EQUIRECTANGULAR_MODE = 8, UU.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, UU.CLAMP_ADDRESSMODE = 0, UU.WRAP_ADDRESSMODE = 1, UU.MIRROR_ADDRESSMODE = 2, UU.UseSerializedUrlIfAny = !1, UU
      })(),
      vU = !1;

    function iU() {
      vU || (vU = !0, (0, NU.f)("BABYLON.Texture", CU), qU.b._TextureParser = CU.Parse)
    }
  },
  43787: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      constructor(UU, uU) {
        this.width = UU, this.height = uU
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let UU = 0 | this.width;
        return UU = 397 * UU ^ this.height, UU
      }
      XM(UU) {
        this.width = UU.width, this.height = UU.height
      }
      lFU(UU, uU) {
        return this.width = UU, this.height = uU, this
      }
      set(UU, uU) {
        return this.lFU(UU, uU)
      }
      multiplyByFloats(UU, uU) {
        return new tU(this.width * UU, this.height * uU)
      }
      clone() {
        return new tU(this.width, this.height)
      }
      equals(UU) {
        return !!UU && (this.width === UU.width && this.height === UU.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new tU(0, 0)
      }
      add(UU) {
        return new tU(this.width + UU.width, this.height + UU.height)
      }
      subtract(UU) {
        return new tU(this.width - UU.width, this.height - UU.height)
      }
      scale(UU) {
        return new tU(this.width * UU, this.height * UU)
      }
      static Lerp(UU, uU, FU) {
        const aU = UU.width + (uU.width - UU.width) * FU,
          gU = UU.height + (uU.height - UU.height) * FU;
        return new tU(aU, gU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);