export const id = 326;
export const ids = [326];
export const modules = {
  44984: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    let AP = !1
  },
  44543: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => yP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(40997),
      SP = RP(40968),
      GP = RP(40988),
      lP = RP(41835),
      wP = RP(44570);
    class IP {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(PP) {
        this._wrapU = PP
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(PP) {
        this._wrapV = PP
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(PP) {
        this._texture && (this._texture.isCube = PP)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(PP) {
        this._texture && (this._texture.is3D = PP)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(PP) {
        this._texture && (this._texture.is2DArray = PP)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(PP) {
        return void 0 !== PP?.shareDepth
      }
      constructor(PP) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = wP.c.Zero(), this._cachedBaseSize = wP.c.Zero(), this._initialSamplingMode = 2, this._texture = IP._IsRenderTargetWrapper(PP) ? PP.texture : PP, this._texture && (this._engine = this._texture.Ky(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(PP, this._texture, this._texture.generateMipMaps && JP)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var gP, jP = RP(44574),
      vP = RP(44430);
    let yP = (() => {
      var PP;
      let JP, RP, wP, gP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, aP, YP, iP, WP, mP, OP, rP, XP, oP, NP = IP,
        cP = [],
        FP = [],
        kP = [],
        qP = [],
        eP = [],
        dP = [],
        KP = [],
        BP = [],
        QP = [],
        CP = [],
        MP = [],
        UP = [],
        tP = [],
        bP = [],
        VP = [],
        EP = [],
        uP = [],
        PJ = [],
        JJ = [],
        RJ = [],
        AJ = [],
        fJ = [],
        sJ = [],
        SJ = [],
        GJ = [],
        lJ = [],
        wJ = [],
        IJ = [],
        gJ = [],
        jJ = [],
        vJ = [];
      return PP = class extends NP {
        set hasAlpha(PP) {
          this._hasAlpha = PP
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(PP) {
          this._getAlphaFromRGB !== PP && (this._getAlphaFromRGB = PP, this._scene && this._scene.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(PP) {
          this._coordinatesIndex !== PP && (this._coordinatesIndex = PP, this._scene && this._scene.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(PP) {
          this._coordinatesMode !== PP && (this._coordinatesMode = PP, this._scene && this._scene.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(PP) {
          this._wrapU = PP
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(PP) {
          this._wrapV = PP
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(PP) {
          this._texture ? this._texture.isCube = PP : this._isCube = PP
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(PP) {
          this._texture && (this._texture.is3D = PP)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(PP) {
          this._texture && (this._texture.is2DArray = PP)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(PP) {
          if (this._texture) {
            if (this._texture._gammaSpace === PP) return;
            this._texture._gammaSpace = PP
          } else {
            if (this._gammaSpace === PP) return;
            this._gammaSpace = PP
          }
          this.YM()?.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(PP) {
          PP !== this.isRGBD && (this._texture && (this._texture._isRGBD = PP), this.YM()?.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(PP) {
          this._texture && (this._texture._lodGenerationOffset = PP)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(PP) {
          this._texture && (this._texture._lodGenerationScale = PP)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(PP) {
          this._texture && (this._texture._linearSpecularLOD = PP)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(PP) {
          this._texture && (this._texture._irradianceTexture = PP)
        }
        get uid() {
          return this._uid || (this._uid = (0, lP.e)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(PP) {
          this._onDisposeObserver && this.PU.remove(this._onDisposeObserver), this._onDisposeObserver = this.PU.add(PP)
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
        constructor(JP) {
          let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, AP.l)(this, cP), (0, AP.l)(this, FP, void 0)), this.name = ((0, AP.l)(this, kP), (0, AP.l)(this, qP, void 0)), this.displayName = ((0, AP.l)(this, eP), (0, AP.l)(this, dP, void 0)), this.metadata = ((0, AP.l)(this, KP), (0, AP.l)(this, BP, null)), this._internalMetadata = (0, AP.l)(this, QP), this.reservedDataStore = null, this._hasAlpha = (0, AP.l)(this, CP, !1), this._getAlphaFromRGB = ((0, AP.l)(this, MP), (0, AP.l)(this, UP, !1)), this.level = ((0, AP.l)(this, tP), (0, AP.l)(this, bP, 1)), this._coordinatesIndex = ((0, AP.l)(this, VP), (0, AP.l)(this, EP, 0)), this.optimizeUVAllocation = ((0, AP.l)(this, uP), (0, AP.l)(this, PJ, !0)), this._coordinatesMode = ((0, AP.l)(this, JJ), (0, AP.l)(this, RJ, 0)), this.wrapR = ((0, AP.l)(this, AJ), (0, AP.l)(this, fJ, 1)), this.anisotropicFilteringLevel = ((0, AP.l)(this, sJ), (0, AP.l)(this, SJ, PP.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, AP.l)(this, GJ), !1), this._gammaSpace = !0, this.invertZ = (0, AP.l)(this, lJ, !1), this.lodLevelInAlpha = ((0, AP.l)(this, wJ), (0, AP.l)(this, IJ, !1)), this._dominantDirection = ((0, AP.l)(this, gJ), null), this.isRenderTarget = (0, AP.l)(this, jJ, !1), this._prefiltered = ((0, AP.l)(this, vJ), !1), this._forceSerialize = !1, this.animations = [], this.PU = new sP.b, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, JP ? PP._IsScene(JP) ? this._scene = JP : this._engine = JP : this._scene = GP.b.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.Ky()), this._texture = RP, this._uid = null
        }
        YM() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return SP.d.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return SP.d.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(PP) {}
        get canRescale() {
          return !1
        }
        _getFromCache(PP, JP, RP, AP, fP, sP) {
          const SP = this._getEngine();
          if (!SP) return null;
          const GP = SP._getUseSRGBBuffer(!!fP, JP),
            lP = SP.getLoadedTexturesCache();
          for (let wP = 0; wP < lP.length; wP++) {
            const SP = lP[wP];
            if ((void 0 === fP || GP === SP._useSRGBBuffer) && (void 0 === AP || AP === SP.invertY) && SP.url === PP && SP.generateMipMaps === !JP && (!RP || RP === SP.samplingMode) && (void 0 === sP || sP === SP.isCube)) return SP.incrementReferences(), SP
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
          const PP = this.YM();
          PP && PP.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            lP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const wP = this._getEngine();
          if (!wP) return null;
          const IP = this.getSize();
          let gP = IP.width,
            jP = IP.height;
          0 !== JP && (gP /= Math.pow(2, JP), jP /= Math.pow(2, JP), gP = Math.round(gP), jP = Math.round(jP)), GP = Math.min(gP, GP), lP = Math.min(jP, lP);
          try {
            return this._texture.isCube || this._texture.is2DArray ? wP._readTexturePixels(this._texture, GP, lP, PP, JP, RP, AP, fP, sP, SP) : wP._readTexturePixels(this._texture, GP, lP, -1, JP, RP, AP, fP, sP, SP)
          } catch (vP) {
            return null
          }
        }
        _readPixelsSync() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const sP = this.getSize();
          let SP = sP.width,
            GP = sP.height;
          const lP = this._getEngine();
          if (!lP) return null;
          0 != JP && (SP /= Math.pow(2, JP), GP /= Math.pow(2, JP), SP = Math.round(SP), GP = Math.round(GP));
          try {
            return this._texture.isCube ? lP._readTexturePixelsSync(this._texture, SP, GP, PP, JP, RP, AP, fP) : lP._readTexturePixelsSync(this._texture, SP, GP, -1, JP, RP, AP, fP)
          } catch (wP) {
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
            const PP = this._scene.textures.indexOf(this);
            if (PP >= 0 && this._scene.textures.splice(PP, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const PP = this._parentContainer.textures.indexOf(this);
              PP > -1 && this._parentContainer.textures.splice(PP, 1), this._parentContainer = null
            }
          }
          this.PU.notifyObservers(this), this.PU.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !PP) return null;
          const JP = jP.d.Serialize(this);
          return jP.d.AppendSerializedAnimations(this, JP), JP
        }
        static WhenAllReady(PP, JP) {
          let RP = PP.length;
          if (0 !== RP)
            for (let AP = 0; AP < PP.length; AP++) {
              const fP = PP[AP];
              if (fP.isReady()) 0 === --RP && JP();
              else {
                const PP = fP.onLoadObservable;
                PP ? PP.addOnce((() => {
                  0 === --RP && JP()
                })) : 0 === --RP && JP()
              }
            } else JP()
        }
        static _IsScene(PP) {
          return "Scene" === PP.getClassName()
        }
      }, (() => {
        const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(NP[Symbol.metadata] ?? null) : void 0;
        JP = [(0, fP.F)()], RP = [(0, fP.F)()], wP = [(0, fP.F)()], gP = [(0, fP.F)()], vP = [(0, fP.F)("hasAlpha")], yP = [(0, fP.F)("getAlphaFromRGB")], zP = [(0, fP.F)()], pP = [(0, fP.F)("coordinatesIndex")], xP = [(0, fP.F)()], LP = [(0, fP.F)("coordinatesMode")], HP = [(0, fP.F)()], ZP = [(0, fP.F)()], nP = [(0, fP.F)()], DP = [(0, fP.F)()], TP = [(0, fP.F)()], hP = [(0, fP.F)()], aP = [(0, fP.F)()], YP = [(0, fP.F)()], iP = [(0, fP.F)()], WP = [(0, fP.F)()], mP = [(0, fP.F)()], OP = [(0, fP.F)()], rP = [(0, fP.F)()], XP = [(0, fP.B)()], oP = [(0, fP.F)()], (0, AP.j)(PP, null, HP, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: PP => "wrapU" in PP,
            get: PP => PP.wrapU
          },
          metadata: sP
        }, null, cP), (0, AP.j)(PP, null, ZP, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: PP => "wrapV" in PP,
            get: PP => PP.wrapV
          },
          metadata: sP
        }, null, cP), (0, AP.j)(PP, null, TP, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: PP => "isCube" in PP,
            get: PP => PP.isCube
          },
          metadata: sP
        }, null, cP), (0, AP.j)(PP, null, hP, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: PP => "is3D" in PP,
            get: PP => PP.is3D
          },
          metadata: sP
        }, null, cP), (0, AP.j)(PP, null, aP, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: PP => "is2DArray" in PP,
            get: PP => PP.is2DArray
          },
          metadata: sP
        }, null, cP), (0, AP.j)(PP, null, YP, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: PP => "gammaSpace" in PP,
            get: PP => PP.gammaSpace
          },
          metadata: sP
        }, null, cP), (0, AP.j)(PP, null, mP, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: PP => "lodGenerationOffset" in PP,
            get: PP => PP.lodGenerationOffset
          },
          metadata: sP
        }, null, cP), (0, AP.j)(PP, null, OP, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: PP => "lodGenerationScale" in PP,
            get: PP => PP.lodGenerationScale
          },
          metadata: sP
        }, null, cP), (0, AP.j)(PP, null, rP, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: PP => "linearSpecularLOD" in PP,
            get: PP => PP.linearSpecularLOD
          },
          metadata: sP
        }, null, cP), (0, AP.j)(PP, null, XP, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "irradianceTexture" in PP,
            get: PP => PP.irradianceTexture
          },
          metadata: sP
        }, null, cP), (0, AP.j)(null, null, JP, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: PP => "uniqueId" in PP,
            get: PP => PP.uniqueId,
            set: (PP, JP) => {
              PP.uniqueId = JP
            }
          },
          metadata: sP
        }, FP, kP), (0, AP.j)(null, null, RP, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: PP => "name" in PP,
            get: PP => PP.name,
            set: (PP, JP) => {
              PP.name = JP
            }
          },
          metadata: sP
        }, qP, eP), (0, AP.j)(null, null, wP, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: PP => "displayName" in PP,
            get: PP => PP.displayName,
            set: (PP, JP) => {
              PP.displayName = JP
            }
          },
          metadata: sP
        }, dP, KP), (0, AP.j)(null, null, gP, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: PP => "metadata" in PP,
            get: PP => PP.metadata,
            set: (PP, JP) => {
              PP.metadata = JP
            }
          },
          metadata: sP
        }, BP, QP), (0, AP.j)(null, null, vP, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: PP => "_hasAlpha" in PP,
            get: PP => PP._hasAlpha,
            set: (PP, JP) => {
              PP._hasAlpha = JP
            }
          },
          metadata: sP
        }, CP, MP), (0, AP.j)(null, null, yP, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: PP => "_getAlphaFromRGB" in PP,
            get: PP => PP._getAlphaFromRGB,
            set: (PP, JP) => {
              PP._getAlphaFromRGB = JP
            }
          },
          metadata: sP
        }, UP, tP), (0, AP.j)(null, null, zP, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: PP => "level" in PP,
            get: PP => PP.level,
            set: (PP, JP) => {
              PP.level = JP
            }
          },
          metadata: sP
        }, bP, VP), (0, AP.j)(null, null, pP, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: PP => "_coordinatesIndex" in PP,
            get: PP => PP._coordinatesIndex,
            set: (PP, JP) => {
              PP._coordinatesIndex = JP
            }
          },
          metadata: sP
        }, EP, uP), (0, AP.j)(null, null, xP, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: PP => "optimizeUVAllocation" in PP,
            get: PP => PP.optimizeUVAllocation,
            set: (PP, JP) => {
              PP.optimizeUVAllocation = JP
            }
          },
          metadata: sP
        }, PJ, JJ), (0, AP.j)(null, null, LP, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: PP => "_coordinatesMode" in PP,
            get: PP => PP._coordinatesMode,
            set: (PP, JP) => {
              PP._coordinatesMode = JP
            }
          },
          metadata: sP
        }, RJ, AJ), (0, AP.j)(null, null, nP, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: PP => "wrapR" in PP,
            get: PP => PP.wrapR,
            set: (PP, JP) => {
              PP.wrapR = JP
            }
          },
          metadata: sP
        }, fJ, sJ), (0, AP.j)(null, null, DP, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: PP => "anisotropicFilteringLevel" in PP,
            get: PP => PP.anisotropicFilteringLevel,
            set: (PP, JP) => {
              PP.anisotropicFilteringLevel = JP
            }
          },
          metadata: sP
        }, SJ, GJ), (0, AP.j)(null, null, iP, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: PP => "invertZ" in PP,
            get: PP => PP.invertZ,
            set: (PP, JP) => {
              PP.invertZ = JP
            }
          },
          metadata: sP
        }, lJ, wJ), (0, AP.j)(null, null, WP, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: PP => "lodLevelInAlpha" in PP,
            get: PP => PP.lodLevelInAlpha,
            set: (PP, JP) => {
              PP.lodLevelInAlpha = JP
            }
          },
          metadata: sP
        }, IJ, gJ), (0, AP.j)(null, null, oP, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: PP => "isRenderTarget" in PP,
            get: PP => PP.isRenderTarget,
            set: (PP, JP) => {
              PP.isRenderTarget = JP
            }
          },
          metadata: sP
        }, jJ, vJ), sP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sP
        })
      })(), PP.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, PP
    })();
    (gP = yP.prototype).forceSphericalPolynomialsRecompute ?? (gP.forceSphericalPolynomialsRecompute = (0, vP.j)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(yP.prototype, "sphericalPolynomial") || Object.defineProperty(yP.prototype, "sphericalPolynomial", (0, vP.h)("BaseTexture", "sphericalPolynomial"))
  },
  45023: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => nP,
      h: () => HP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(40997),
      SP = RP(40968),
      GP = RP(44543),
      lP = RP(41014),
      wP = RP(44430),
      IP = RP(44446),
      gP = RP(44654),
      jP = RP(41688),
      vP = RP(44611);

    function yP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const AP = JP.width,
        fP = JP.height;
      if (PP instanceof Float32Array) {
        let JP = PP.byteLength / PP.BYTES_PER_ELEMENT;
        const RP = new Uint8Array(JP);
        for (; --JP >= 0;) {
          let AP = PP[JP];
          AP < 0 ? AP = 0 : AP > 1 && (AP = 1), RP[JP] = 255 * AP
        }
        PP = RP
      }
      const sP = document.createElement("canvas");
      sP.width = AP, sP.height = fP;
      const SP = sP.getContext("2d");
      if (!SP) return null;
      const GP = SP.createImageData(AP, fP);
      if (GP.data.set(PP), SP.putImageData(GP, 0, 0), RP) {
        const PP = document.createElement("canvas");
        PP.width = AP, PP.height = fP;
        const JP = PP.getContext("2d");
        return JP ? (JP.translate(0, fP), JP.scale(1, -1), JP.drawImage(sP, 0, 0), PP.toDataURL("image/png")) : null
      }
      return sP.toDataURL("image/png")
    }

    function zP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const AP = PP.getInternalTexture();
      if (!AP) return null;
      const fP = PP._readPixelsSync(JP, RP);
      return fP ? yP(fP, PP.getSize(), AP.invertY) : null
    }
    async function pP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const AP = PP.getInternalTexture();
      if (!AP) return null;
      const fP = await PP.readPixels(JP, RP);
      return fP ? yP(fP, PP.getSize(), AP.invertY) : null
    }
    var xP = RP(44984),
      LP = RP(44574);
    let HP = (() => {
        var PP;
        let JP, RP, yP, HP, ZP, nP, DP, TP, hP, aP, YP, iP, WP, mP = GP.e,
          OP = [],
          rP = [],
          XP = [],
          oP = [],
          NP = [],
          cP = [],
          FP = [],
          kP = [],
          qP = [],
          eP = [],
          dP = [],
          KP = [],
          BP = [],
          QP = [],
          CP = [],
          MP = [],
          UP = [],
          tP = [],
          bP = [],
          VP = [],
          EP = [],
          uP = [],
          PJ = [],
          JJ = [],
          RJ = [];
        return PP = class extends mP {
          static _CreateVideoTexture(JP, RP, AP) {
            arguments.length > 5 && void 0 !== arguments[5] || PP.TRILINEAR_SAMPLINGMODE;
            throw (0, wP.m)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(PP) {
            this._isBlocking = PP
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(JP, RP, fP, SP) {
            let GP, lP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PP.TRILINEAR_SAMPLINGMODE,
              wP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              gP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              jP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              vP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              yP = arguments.length > 9 ? arguments[9] : void 0,
              zP = arguments.length > 10 ? arguments[10] : void 0,
              pP = arguments.length > 11 ? arguments[11] : void 0,
              LP = arguments.length > 12 ? arguments[12] : void 0,
              HP = arguments.length > 13 ? arguments[13] : void 0;
            super(RP), this.url = ((0, AP.l)(this, OP), (0, AP.l)(this, rP, null)), this.uOffset = ((0, AP.l)(this, XP), (0, AP.l)(this, oP, 0)), this.vOffset = ((0, AP.l)(this, NP), (0, AP.l)(this, cP, 0)), this.uScale = ((0, AP.l)(this, FP), (0, AP.l)(this, kP, 1)), this.vScale = ((0, AP.l)(this, qP), (0, AP.l)(this, eP, 1)), this.uAng = ((0, AP.l)(this, dP), (0, AP.l)(this, KP, 0)), this.vAng = ((0, AP.l)(this, BP), (0, AP.l)(this, QP, 0)), this.wAng = ((0, AP.l)(this, CP), (0, AP.l)(this, MP, 0)), this.uRotationCenter = ((0, AP.l)(this, UP), (0, AP.l)(this, tP, .5)), this.vRotationCenter = ((0, AP.l)(this, bP), (0, AP.l)(this, VP, .5)), this.wRotationCenter = ((0, AP.l)(this, EP), (0, AP.l)(this, uP, .5)), this.homogeneousRotationInUVTransform = ((0, AP.l)(this, PJ), (0, AP.l)(this, JJ, !1)), this.inspectableCustomProperties = ((0, AP.l)(this, RJ), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new sP.b, this._isBlocking = !0, this.name = JP || "", this.url = JP;
            let ZP = !1,
              nP = null,
              DP = !0;
            "object" === typeof fP && null !== fP ? (GP = fP.noMipmap ?? !1, SP = fP.invertY ?? !xP.d, lP = fP.samplingMode ?? PP.TRILINEAR_SAMPLINGMODE, wP = fP.onLoad ?? null, gP = fP.onError ?? null, jP = fP.buffer ?? null, vP = fP.deleteBuffer ?? !1, yP = fP.format, zP = fP.mimeType, pP = fP.loaderOptions, LP = fP.creationFlags, ZP = fP.useSRGBBuffer ?? !1, nP = fP.internalTexture ?? null, DP = fP.gammaSpace ?? DP, HP = fP.forcedExtension ?? HP) : GP = !!fP, this._gammaSpace = DP, this._noMipmap = GP, this._invertY = void 0 === SP ? !xP.d : SP, this._initialSamplingMode = lP, this._buffer = jP, this._deleteBuffer = vP, this._mimeType = zP, this._loaderOptions = pP, this._creationFlags = LP, this._useSRGBBuffer = ZP, this._forcedExtension = HP, void 0 !== yP && (this._format = yP);
            const TP = this.YM(),
              hP = this._getEngine();
            if (!hP) return;
            hP.onBeforeTextureInitObservable.notifyObservers(this);
            const aP = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), wP && wP(), !this.isBlocking && TP && TP.resetCachedMaterial()
              },
              YP = (JP, RP) => {
                this._loadingError = !0, this._errorObject = {
                  message: JP,
                  exception: RP
                }, gP && gP(JP, RP), PP.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !nP) return this._delayedOnLoad = aP, void(this._delayedOnError = YP);
            if (this._texture = nP ?? this._getFromCache(this.url, GP, lP, this._invertY, ZP, this.isCube), this._texture)
              if (this._texture.isReady) IP.b.SetImmediate((() => aP()));
              else {
                const PP = this._texture.onLoadedObservable.add(aP);
                this._texture.onErrorObservable.add((JP => {
                  YP(JP.message, JP.exception), this._texture?.onLoadedObservable.remove(PP)
                }))
              }
            else if (TP && TP.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = aP, this._delayedOnError = YP;
            else {
              try {
                this._texture = hP.createTexture(this.url, GP, this._invertY, TP, lP, aP, YP, this._buffer, void 0, this._format, this._forcedExtension, zP, pP, LP, ZP)
              } catch (iP) {
                throw YP("error loading", iP), iP
              }
              vP && (this._buffer = null)
            }
          }
          updateURL(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              RP = arguments.length > 2 ? arguments[2] : void 0,
              AP = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.YM().markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = PP), this.url = PP, this._buffer = JP, this._forcedExtension = AP, this.delayLoadState = 4;
            const fP = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              fP ? fP() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), RP && RP()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const PP = this.YM();
            if (!PP) return;
            let JP = this.url;
            !JP && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (JP = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(JP, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? IP.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = PP.Ky().createTexture(JP, this._noMipmap, this._invertY, PP, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(PP, JP, RP, AP) {
            PP *= this._cachedUScale, JP *= this._cachedVScale, PP -= this.uRotationCenter * this._cachedUScale, JP -= this.vRotationCenter * this._cachedVScale, RP -= this.wRotationCenter, SP.s.TransformCoordinatesFromFloatsToRef(PP, JP, RP, this._rowGenerationMatrix, AP), AP.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, AP.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, AP.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * PP === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * PP, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = SP.d.Zero(), this._rowGenerationMatrix = new SP.d, this._t0 = SP.s.Zero(), this._t1 = SP.s.Zero(), this._t2 = SP.s.Zero()), SP.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (SP.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, SP.m.Matrix[0]), SP.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, SP.m.Matrix[1]), SP.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, SP.m.Matrix[2]), SP.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, SP.m.Matrix[3]), SP.m.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(SP.m.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(SP.m.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(SP.m.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.DIP(this._t0), this._t2.DIP(this._t0), SP.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const JP = this.YM();
            if (!JP) return this._cachedTextureMatrix;
            const RP = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && RP !== this._cachedIdentity3x2 && JP.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const JP = this.YM();
            if (!JP) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== PP.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === JP.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = SP.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = SP.d.Zero());
            const RP = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case PP.PLANAR_MODE:
                SP.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case PP.PROJECTION_MODE: {
                SP.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const PP = JP.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = PP.updateFlag, PP.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                SP.d.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return RP && JP.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const JP = {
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
            return LP.d.Clone((() => new PP(this._texture ? this._texture.url : null, this.YM(), JP)), this)
          }
          serialize() {
            const JP = this.name;
            PP.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const RP = super.serialize(PP._SerializeInternalTextureUniqueId);
            if (!RP) return null;
            if (PP.SerializeBuffers || PP.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) RP.base64String = this._buffer, RP.name = RP.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const PP = this.mimeType || "image/png";
              RP.base64String = `data:${PP};base64,${(0,vP.i)(this._buffer)}`
            } else(PP.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (RP.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? zP(this) : pP(this));
            return RP.invertY = this._invertY, RP.samplingMode = this.samplingMode, RP._creationFlags = this._creationFlags, RP._useSRGBBuffer = this._useSRGBBuffer, PP._SerializeInternalTextureUniqueId && (RP.internalTextureUniqueId = this._texture?.uniqueId), RP.internalTextureLabel = this._texture?.label, RP.noMipmap = this._noMipmap, this.name = JP, RP
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(JP, RP, AP) {
            if (JP.customType) {
              const PP = gP.d.Instantiate(JP.customType).Parse(JP, RP, AP);
              return JP.samplingMode && PP.updateSamplingMode && PP._samplingMode && PP._samplingMode !== JP.samplingMode && PP.updateSamplingMode(JP.samplingMode), PP
            }
            if (JP.isCube && !JP.isRenderTarget) return PP._CubeTextureParser(JP, RP, AP);
            const fP = void 0 !== JP.internalTextureUniqueId;
            if (!JP.name && !JP.isRenderTarget && !fP) return null;
            let sP;
            if (fP) {
              const PP = RP.Ky().getLoadedTexturesCache();
              for (const RP of PP)
                if (RP.uniqueId === JP.internalTextureUniqueId) {
                  sP = RP;
                  break
                }
            }
            const SP = PP => {
              if (PP && PP._texture && (PP._texture._cachedWrapU = null, PP._texture._cachedWrapV = null, PP._texture._cachedWrapR = null), JP.samplingMode) {
                const RP = JP.samplingMode;
                PP && PP.samplingMode !== RP && PP.updateSamplingMode(RP)
              }
              if (PP && JP.animations)
                for (let RP = 0; RP < JP.animations.length; RP++) {
                  const AP = JP.animations[RP],
                    fP = (0, lP.c)("BABYLON.Animation");
                  fP && PP.animations.push(fP.Parse(AP))
                }
              PP && PP._texture && (fP && !sP && PP._texture._setUniqueId(JP.internalTextureUniqueId), PP._texture.label = JP.internalTextureLabel)
            };
            return LP.d.Parse((() => {
              let fP = !0;
              if (JP.noMipmap && (fP = !1), JP.mirrorPlane) {
                const AP = PP._CreateMirror(JP.name, JP.renderTargetSize, RP, fP);
                return AP._waitingRenderList = JP.renderList, AP.mirrorPlane = jP.b.FromArray(JP.mirrorPlane), SP(AP), AP
              }
              if (JP.isRenderTarget && !JP.base64String) {
                let AP = null;
                if (JP.isCube) {
                  if (RP.reflectionProbes)
                    for (let PP = 0; PP < RP.reflectionProbes.length; PP++) {
                      const AP = RP.reflectionProbes[PP];
                      if (AP.name === JP.name) return AP.cubeTexture
                    }
                } else AP = PP._CreateRenderTargetTexture(JP.name, JP.renderTargetSize, RP, fP, JP._creationFlags ?? 0), AP._waitingRenderList = JP.renderList;
                return SP(AP), AP
              }
              if (JP.isVideo) {
                const sP = PP._CreateVideoTexture(AP + (JP.url || JP.name), AP + (JP.src || JP.url), RP, fP, JP.invertY, JP.samplingMode, JP.settings || {});
                return SP(sP), sP
              } {
                let GP;
                if ("string" === typeof JP.base64String && JP.base64String && !sP) {
                  const AP = {
                      buffer: JP.base64String,
                      noMipmap: !fP,
                      invertY: JP.invertY,
                      samplingMode: JP.samplingMode,
                      useSRGBBuffer: JP._useSRGBBuffer ?? !1,
                      creationFlags: JP._creationFlags ?? 0,
                      onLoad: () => {
                        SP(GP)
                      }
                    },
                    sP = JP.base64String,
                    lP = sP.startsWith("data:") ? sP.substring(5) : sP;
                  GP = PP.CreateFromBase64String("", lP, RP, AP), GP.name = JP.name
                } else {
                  let lP;
                  lP = JP.name && (JP.name.indexOf("://") > 0 || JP.name.startsWith("data:")) ? JP.name : AP + JP.name, JP.url && (JP.url.startsWith("data:") || PP.UseSerializedUrlIfAny) && (lP = JP.url);
                  const wP = {
                    noMipmap: !fP,
                    invertY: JP.invertY,
                    samplingMode: JP.samplingMode,
                    useSRGBBuffer: JP._useSRGBBuffer ?? !1,
                    creationFlags: JP._creationFlags ?? 0,
                    onLoad: () => {
                      SP(GP)
                    },
                    internalTexture: sP
                  };
                  GP = new PP(lP, RP, wP)
                }
                return GP
              }
            }), JP, RP)
          }
          static CreateFromBase64String(JP, RP, AP, fP, sP) {
            let SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : PP.TRILINEAR_SAMPLINGMODE;
            return new PP("data:" + RP, AP, fP, sP, SP, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, JP, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(JP, RP, AP) {
            let fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sP = arguments.length > 4 ? arguments[4] : void 0,
              SP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              GP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : PP.TRILINEAR_SAMPLINGMODE,
              lP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              wP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              IP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              gP = arguments.length > 10 ? arguments[10] : void 0,
              jP = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== JP.substring(0, 5) && (JP = "data:" + JP), new PP(JP, AP, sP, SP, GP, lP, wP, RP, fP, IP, void 0, void 0, gP, jP)
          }
        }, (() => {
          const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(mP[Symbol.metadata] ?? null) : void 0;
          JP = [(0, fP.F)()], RP = [(0, fP.F)()], yP = [(0, fP.F)()], HP = [(0, fP.F)()], ZP = [(0, fP.F)()], nP = [(0, fP.F)()], DP = [(0, fP.F)()], TP = [(0, fP.F)()], hP = [(0, fP.F)()], aP = [(0, fP.F)()], YP = [(0, fP.F)()], iP = [(0, fP.F)()], WP = [(0, fP.F)()], (0, AP.j)(PP, null, WP, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: PP => "isBlocking" in PP,
              get: PP => PP.isBlocking
            },
            metadata: sP
          }, null, OP), (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: PP => "url" in PP,
              get: PP => PP.url,
              set: (PP, JP) => {
                PP.url = JP
              }
            },
            metadata: sP
          }, rP, XP), (0, AP.j)(null, null, RP, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: PP => "uOffset" in PP,
              get: PP => PP.uOffset,
              set: (PP, JP) => {
                PP.uOffset = JP
              }
            },
            metadata: sP
          }, oP, NP), (0, AP.j)(null, null, yP, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: PP => "vOffset" in PP,
              get: PP => PP.vOffset,
              set: (PP, JP) => {
                PP.vOffset = JP
              }
            },
            metadata: sP
          }, cP, FP), (0, AP.j)(null, null, HP, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: PP => "uScale" in PP,
              get: PP => PP.uScale,
              set: (PP, JP) => {
                PP.uScale = JP
              }
            },
            metadata: sP
          }, kP, qP), (0, AP.j)(null, null, ZP, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: PP => "vScale" in PP,
              get: PP => PP.vScale,
              set: (PP, JP) => {
                PP.vScale = JP
              }
            },
            metadata: sP
          }, eP, dP), (0, AP.j)(null, null, nP, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: PP => "uAng" in PP,
              get: PP => PP.uAng,
              set: (PP, JP) => {
                PP.uAng = JP
              }
            },
            metadata: sP
          }, KP, BP), (0, AP.j)(null, null, DP, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: PP => "vAng" in PP,
              get: PP => PP.vAng,
              set: (PP, JP) => {
                PP.vAng = JP
              }
            },
            metadata: sP
          }, QP, CP), (0, AP.j)(null, null, TP, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: PP => "wAng" in PP,
              get: PP => PP.wAng,
              set: (PP, JP) => {
                PP.wAng = JP
              }
            },
            metadata: sP
          }, MP, UP), (0, AP.j)(null, null, hP, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: PP => "uRotationCenter" in PP,
              get: PP => PP.uRotationCenter,
              set: (PP, JP) => {
                PP.uRotationCenter = JP
              }
            },
            metadata: sP
          }, tP, bP), (0, AP.j)(null, null, aP, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: PP => "vRotationCenter" in PP,
              get: PP => PP.vRotationCenter,
              set: (PP, JP) => {
                PP.vRotationCenter = JP
              }
            },
            metadata: sP
          }, VP, EP), (0, AP.j)(null, null, YP, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: PP => "wRotationCenter" in PP,
              get: PP => PP.wRotationCenter,
              set: (PP, JP) => {
                PP.wRotationCenter = JP
              }
            },
            metadata: sP
          }, uP, PJ), (0, AP.j)(null, null, iP, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: PP => "homogeneousRotationInUVTransform" in PP,
              get: PP => PP.homogeneousRotationInUVTransform,
              set: (PP, JP) => {
                PP.homogeneousRotationInUVTransform = JP
              }
            },
            metadata: sP
          }, JJ, RJ), sP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sP
          })
        })(), PP.SerializeBuffers = !0, PP.ForceSerializeBuffers = !1, PP.OnTextureLoadErrorObservable = new sP.b, PP._SerializeInternalTextureUniqueId = !1, PP._CubeTextureParser = (PP, JP, RP) => {
          throw (0, wP.m)("CubeTexture")
        }, PP._CreateMirror = (PP, JP, RP, AP) => {
          throw (0, wP.m)("MirrorTexture")
        }, PP._CreateRenderTargetTexture = (PP, JP, RP, AP, fP) => {
          throw (0, wP.m)("RenderTargetTexture")
        }, PP.NEAREST_SAMPLINGMODE = 1, PP.NEAREST_NEAREST_MIPLINEAR = 8, PP.BILINEAR_SAMPLINGMODE = 2, PP.LINEAR_LINEAR_MIPNEAREST = 11, PP.TRILINEAR_SAMPLINGMODE = 3, PP.LINEAR_LINEAR_MIPLINEAR = 3, PP.NEAREST_NEAREST_MIPNEAREST = 4, PP.NEAREST_LINEAR_MIPNEAREST = 5, PP.NEAREST_LINEAR_MIPLINEAR = 6, PP.NEAREST_LINEAR = 7, PP.NEAREST_NEAREST = 1, PP.LINEAR_NEAREST_MIPNEAREST = 9, PP.LINEAR_NEAREST_MIPLINEAR = 10, PP.LINEAR_LINEAR = 2, PP.LINEAR_NEAREST = 12, PP.EXPLICIT_MODE = 0, PP.SPHERICAL_MODE = 1, PP.PLANAR_MODE = 2, PP.CUBIC_MODE = 3, PP.PROJECTION_MODE = 4, PP.SKYBOX_MODE = 5, PP.INVCUBIC_MODE = 6, PP.EQUIRECTANGULAR_MODE = 7, PP.FIXED_EQUIRECTANGULAR_MODE = 8, PP.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, PP.CLAMP_ADDRESSMODE = 0, PP.WRAP_ADDRESSMODE = 1, PP.MIRROR_ADDRESSMODE = 2, PP.UseSerializedUrlIfAny = !1, PP
      })(),
      ZP = !1;

    function nP() {
      ZP || (ZP = !0, (0, lP.f)("BABYLON.Texture", HP), LP.d._TextureParser = HP.Parse)
    }
  },
  44570: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP
    });
    class AP {
      constructor(PP, JP) {
        this.width = PP, this.height = JP
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let PP = 0 | this.width;
        return PP = 397 * PP ^ this.height, PP
      }
      Wk(PP) {
        this.width = PP.width, this.height = PP.height
      }
      nAP(PP, JP) {
        return this.width = PP, this.height = JP, this
      }
      set(PP, JP) {
        return this.nAP(PP, JP)
      }
      multiplyByFloats(PP, JP) {
        return new AP(this.width * PP, this.height * JP)
      }
      clone() {
        return new AP(this.width, this.height)
      }
      equals(PP) {
        return !!PP && (this.width === PP.width && this.height === PP.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new AP(0, 0)
      }
      add(PP) {
        return new AP(this.width + PP.width, this.height + PP.height)
      }
      subtract(PP) {
        return new AP(this.width - PP.width, this.height - PP.height)
      }
      scale(PP) {
        return new AP(this.width * PP, this.height * PP)
      }
      static Lerp(PP, JP, RP) {
        const fP = PP.width + (JP.width - PP.width) * RP,
          sP = PP.height + (JP.height - PP.height) * RP;
        return new AP(fP, sP)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);