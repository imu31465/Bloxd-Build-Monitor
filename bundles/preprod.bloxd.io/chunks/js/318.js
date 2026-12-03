export const id = 318;
export const ids = [318];
export const modules = {
  44076: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI
    });
    let WI = !1
  },
  43621: (II, RI, sI) => {
    sI.d(RI, {
      b: () => JI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(40266),
      eI = sI(40244),
      gI = sI(40261),
      MI = sI(41089),
      OI = sI(43641);
    class lI {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(II) {
        this._wrapU = II
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(II) {
        this._wrapV = II
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(II) {
        this._texture && (this._texture.isCube = II)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(II) {
        this._texture && (this._texture.is3D = II)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(II) {
        this._texture && (this._texture.is2DArray = II)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(II) {
        return void 0 !== II?.shareDepth
      }
      constructor(II) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = OI.b.Zero(), this._cachedBaseSize = OI.b.Zero(), this._initialSamplingMode = 2, this._texture = lI._IsRenderTargetWrapper(II) ? II.texture : II, this._texture && (this._engine = this._texture.iJ(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(II, this._texture, this._texture.generateMipMaps && RI)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var AI, cI = sI(43645),
      zI = sI(43516);
    let JI = (() => {
      var II;
      let RI, sI, OI, AI, zI, JI, qI, XI, wI, EI, kI, bI, xI, SI, HI, pI, vI, KI, rI, dI, jI, nI, ZI, LI, CI, FI = lI,
        iI = [],
        mI = [],
        VI = [],
        DI = [],
        BI = [],
        tI = [],
        fI = [],
        YI = [],
        UI = [],
        GI = [],
        uI = [],
        NI = [],
        aI = [],
        oI = [],
        PI = [],
        yI = [],
        hI = [],
        IR = [],
        RR = [],
        sR = [],
        WR = [],
        QR = [],
        TR = [],
        eR = [],
        gR = [],
        MR = [],
        OR = [],
        lR = [],
        AR = [],
        cR = [],
        zR = [];
      return II = class extends FI {
        set hasAlpha(II) {
          this._hasAlpha = II
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(II) {
          this._getAlphaFromRGB !== II && (this._getAlphaFromRGB = II, this._scene && this._scene.markAllMaterialsAsDirty(1, (II => II.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(II) {
          this._coordinatesIndex !== II && (this._coordinatesIndex = II, this._scene && this._scene.markAllMaterialsAsDirty(1, (II => II.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(II) {
          this._coordinatesMode !== II && (this._coordinatesMode = II, this._scene && this._scene.markAllMaterialsAsDirty(1, (II => II.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(II) {
          this._wrapU = II
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(II) {
          this._wrapV = II
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(II) {
          this._texture ? this._texture.isCube = II : this._isCube = II
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(II) {
          this._texture && (this._texture.is3D = II)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(II) {
          this._texture && (this._texture.is2DArray = II)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(II) {
          if (this._texture) {
            if (this._texture._gammaSpace === II) return;
            this._texture._gammaSpace = II
          } else {
            if (this._gammaSpace === II) return;
            this._gammaSpace = II
          }
          this.rU()?.markAllMaterialsAsDirty(1, (II => II.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(II) {
          II !== this.isRGBD && (this._texture && (this._texture._isRGBD = II), this.rU()?.markAllMaterialsAsDirty(1, (II => II.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(II) {
          this._texture && (this._texture._lodGenerationOffset = II)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(II) {
          this._texture && (this._texture._lodGenerationScale = II)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(II) {
          this._texture && (this._texture._linearSpecularLOD = II)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(II) {
          this._texture && (this._texture._irradianceTexture = II)
        }
        get uid() {
          return this._uid || (this._uid = (0, MI.e)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(II) {
          this._onDisposeObserver && this.aU.remove(this._onDisposeObserver), this._onDisposeObserver = this.aU.add(II)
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
        constructor(RI) {
          let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, WI.l)(this, iI), (0, WI.l)(this, mI, void 0)), this.name = ((0, WI.l)(this, VI), (0, WI.l)(this, DI, void 0)), this.displayName = ((0, WI.l)(this, BI), (0, WI.l)(this, tI, void 0)), this.metadata = ((0, WI.l)(this, fI), (0, WI.l)(this, YI, null)), this._internalMetadata = (0, WI.l)(this, UI), this.reservedDataStore = null, this._hasAlpha = (0, WI.l)(this, GI, !1), this._getAlphaFromRGB = ((0, WI.l)(this, uI), (0, WI.l)(this, NI, !1)), this.level = ((0, WI.l)(this, aI), (0, WI.l)(this, oI, 1)), this._coordinatesIndex = ((0, WI.l)(this, PI), (0, WI.l)(this, yI, 0)), this.optimizeUVAllocation = ((0, WI.l)(this, hI), (0, WI.l)(this, IR, !0)), this._coordinatesMode = ((0, WI.l)(this, RR), (0, WI.l)(this, sR, 0)), this.wrapR = ((0, WI.l)(this, WR), (0, WI.l)(this, QR, 1)), this.anisotropicFilteringLevel = ((0, WI.l)(this, TR), (0, WI.l)(this, eR, II.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, WI.l)(this, gR), !1), this._gammaSpace = !0, this.invertZ = (0, WI.l)(this, MR, !1), this.lodLevelInAlpha = ((0, WI.l)(this, OR), (0, WI.l)(this, lR, !1)), this._dominantDirection = ((0, WI.l)(this, AR), null), this.isRenderTarget = (0, WI.l)(this, cR, !1), this._prefiltered = ((0, WI.l)(this, zR), !1), this._forceSerialize = !1, this.animations = [], this.aU = new TI.d, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, RI ? II._IsScene(RI) ? this._scene = RI : this._engine = RI : this._scene = gI.e.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.iJ()), this._texture = sI, this._uid = null
        }
        rU() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return eI.c.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return eI.c.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(II) {}
        get canRescale() {
          return !1
        }
        _getFromCache(II, RI, sI, WI, QI, TI) {
          const eI = this._getEngine();
          if (!eI) return null;
          const gI = eI._getUseSRGBBuffer(!!QI, RI),
            MI = eI.getLoadedTexturesCache();
          for (let OI = 0; OI < MI.length; OI++) {
            const eI = MI[OI];
            if ((void 0 === QI || gI === eI._useSRGBBuffer) && (void 0 === WI || WI === eI.invertY) && eI.url === II && eI.generateMipMaps === !RI && (!sI || sI === eI.samplingMode) && (void 0 === TI || TI === eI.isCube)) return eI.incrementReferences(), eI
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
          const II = this.rU();
          II && II.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            MI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const OI = this._getEngine();
          if (!OI) return null;
          const lI = this.getSize();
          let AI = lI.width,
            cI = lI.height;
          0 !== RI && (AI /= Math.pow(2, RI), cI /= Math.pow(2, RI), AI = Math.round(AI), cI = Math.round(cI)), gI = Math.min(AI, gI), MI = Math.min(cI, MI);
          try {
            return this._texture.isCube || this._texture.is2DArray ? OI._readTexturePixels(this._texture, gI, MI, II, RI, sI, WI, QI, TI, eI) : OI._readTexturePixels(this._texture, gI, MI, -1, RI, sI, WI, QI, TI, eI)
          } catch (zI) {
            return null
          }
        }
        _readPixelsSync() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const TI = this.getSize();
          let eI = TI.width,
            gI = TI.height;
          const MI = this._getEngine();
          if (!MI) return null;
          0 != RI && (eI /= Math.pow(2, RI), gI /= Math.pow(2, RI), eI = Math.round(eI), gI = Math.round(gI));
          try {
            return this._texture.isCube ? MI._readTexturePixelsSync(this._texture, eI, gI, II, RI, sI, WI, QI) : MI._readTexturePixelsSync(this._texture, eI, gI, -1, RI, sI, WI, QI)
          } catch (OI) {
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
            const II = this._scene.textures.indexOf(this);
            if (II >= 0 && this._scene.textures.splice(II, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const II = this._parentContainer.textures.indexOf(this);
              II > -1 && this._parentContainer.textures.splice(II, 1), this._parentContainer = null
            }
          }
          this.aU.notifyObservers(this), this.aU.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !II) return null;
          const RI = cI.c.Serialize(this);
          return cI.c.AppendSerializedAnimations(this, RI), RI
        }
        static WhenAllReady(II, RI) {
          let sI = II.length;
          if (0 !== sI)
            for (let WI = 0; WI < II.length; WI++) {
              const QI = II[WI];
              if (QI.isReady()) 0 === --sI && RI();
              else {
                const II = QI.onLoadObservable;
                II ? II.addOnce((() => {
                  0 === --sI && RI()
                })) : 0 === --sI && RI()
              }
            } else RI()
        }
        static _IsScene(II) {
          return "Scene" === II.getClassName()
        }
      }, (() => {
        const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(FI[Symbol.metadata] ?? null) : void 0;
        RI = [(0, QI.D)()], sI = [(0, QI.D)()], OI = [(0, QI.D)()], AI = [(0, QI.D)()], zI = [(0, QI.D)("hasAlpha")], JI = [(0, QI.D)("getAlphaFromRGB")], qI = [(0, QI.D)()], XI = [(0, QI.D)("coordinatesIndex")], wI = [(0, QI.D)()], EI = [(0, QI.D)("coordinatesMode")], kI = [(0, QI.D)()], bI = [(0, QI.D)()], xI = [(0, QI.D)()], SI = [(0, QI.D)()], HI = [(0, QI.D)()], pI = [(0, QI.D)()], vI = [(0, QI.D)()], KI = [(0, QI.D)()], rI = [(0, QI.D)()], dI = [(0, QI.D)()], jI = [(0, QI.D)()], nI = [(0, QI.D)()], ZI = [(0, QI.D)()], LI = [(0, QI.s)()], CI = [(0, QI.D)()], (0, WI.k)(II, null, kI, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: II => "wrapU" in II,
            get: II => II.wrapU
          },
          metadata: TI
        }, null, iI), (0, WI.k)(II, null, bI, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: II => "wrapV" in II,
            get: II => II.wrapV
          },
          metadata: TI
        }, null, iI), (0, WI.k)(II, null, HI, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: II => "isCube" in II,
            get: II => II.isCube
          },
          metadata: TI
        }, null, iI), (0, WI.k)(II, null, pI, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: II => "is3D" in II,
            get: II => II.is3D
          },
          metadata: TI
        }, null, iI), (0, WI.k)(II, null, vI, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: II => "is2DArray" in II,
            get: II => II.is2DArray
          },
          metadata: TI
        }, null, iI), (0, WI.k)(II, null, KI, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: II => "gammaSpace" in II,
            get: II => II.gammaSpace
          },
          metadata: TI
        }, null, iI), (0, WI.k)(II, null, jI, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: II => "lodGenerationOffset" in II,
            get: II => II.lodGenerationOffset
          },
          metadata: TI
        }, null, iI), (0, WI.k)(II, null, nI, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: II => "lodGenerationScale" in II,
            get: II => II.lodGenerationScale
          },
          metadata: TI
        }, null, iI), (0, WI.k)(II, null, ZI, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: II => "linearSpecularLOD" in II,
            get: II => II.linearSpecularLOD
          },
          metadata: TI
        }, null, iI), (0, WI.k)(II, null, LI, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "irradianceTexture" in II,
            get: II => II.irradianceTexture
          },
          metadata: TI
        }, null, iI), (0, WI.k)(null, null, RI, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: II => "uniqueId" in II,
            get: II => II.uniqueId,
            set: (II, RI) => {
              II.uniqueId = RI
            }
          },
          metadata: TI
        }, mI, VI), (0, WI.k)(null, null, sI, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: II => "name" in II,
            get: II => II.name,
            set: (II, RI) => {
              II.name = RI
            }
          },
          metadata: TI
        }, DI, BI), (0, WI.k)(null, null, OI, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: II => "displayName" in II,
            get: II => II.displayName,
            set: (II, RI) => {
              II.displayName = RI
            }
          },
          metadata: TI
        }, tI, fI), (0, WI.k)(null, null, AI, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: II => "metadata" in II,
            get: II => II.metadata,
            set: (II, RI) => {
              II.metadata = RI
            }
          },
          metadata: TI
        }, YI, UI), (0, WI.k)(null, null, zI, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: II => "_hasAlpha" in II,
            get: II => II._hasAlpha,
            set: (II, RI) => {
              II._hasAlpha = RI
            }
          },
          metadata: TI
        }, GI, uI), (0, WI.k)(null, null, JI, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: II => "_getAlphaFromRGB" in II,
            get: II => II._getAlphaFromRGB,
            set: (II, RI) => {
              II._getAlphaFromRGB = RI
            }
          },
          metadata: TI
        }, NI, aI), (0, WI.k)(null, null, qI, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: II => "level" in II,
            get: II => II.level,
            set: (II, RI) => {
              II.level = RI
            }
          },
          metadata: TI
        }, oI, PI), (0, WI.k)(null, null, XI, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: II => "_coordinatesIndex" in II,
            get: II => II._coordinatesIndex,
            set: (II, RI) => {
              II._coordinatesIndex = RI
            }
          },
          metadata: TI
        }, yI, hI), (0, WI.k)(null, null, wI, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: II => "optimizeUVAllocation" in II,
            get: II => II.optimizeUVAllocation,
            set: (II, RI) => {
              II.optimizeUVAllocation = RI
            }
          },
          metadata: TI
        }, IR, RR), (0, WI.k)(null, null, EI, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: II => "_coordinatesMode" in II,
            get: II => II._coordinatesMode,
            set: (II, RI) => {
              II._coordinatesMode = RI
            }
          },
          metadata: TI
        }, sR, WR), (0, WI.k)(null, null, xI, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: II => "wrapR" in II,
            get: II => II.wrapR,
            set: (II, RI) => {
              II.wrapR = RI
            }
          },
          metadata: TI
        }, QR, TR), (0, WI.k)(null, null, SI, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: II => "anisotropicFilteringLevel" in II,
            get: II => II.anisotropicFilteringLevel,
            set: (II, RI) => {
              II.anisotropicFilteringLevel = RI
            }
          },
          metadata: TI
        }, eR, gR), (0, WI.k)(null, null, rI, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: II => "invertZ" in II,
            get: II => II.invertZ,
            set: (II, RI) => {
              II.invertZ = RI
            }
          },
          metadata: TI
        }, MR, OR), (0, WI.k)(null, null, dI, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: II => "lodLevelInAlpha" in II,
            get: II => II.lodLevelInAlpha,
            set: (II, RI) => {
              II.lodLevelInAlpha = RI
            }
          },
          metadata: TI
        }, lR, AR), (0, WI.k)(null, null, CI, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: II => "isRenderTarget" in II,
            get: II => II.isRenderTarget,
            set: (II, RI) => {
              II.isRenderTarget = RI
            }
          },
          metadata: TI
        }, cR, zR), TI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: TI
        })
      })(), II.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, II
    })();
    (AI = JI.prototype).forceSphericalPolynomialsRecompute ?? (AI.forceSphericalPolynomialsRecompute = (0, zI.h)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(JI.prototype, "sphericalPolynomial") || Object.defineProperty(JI.prototype, "sphericalPolynomial", (0, zI.g)("BaseTexture", "sphericalPolynomial"))
  },
  44123: (II, RI, sI) => {
    sI.d(RI, {
      c: () => xI,
      d: () => kI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(40266),
      eI = sI(40244),
      gI = sI(43621),
      MI = sI(40277),
      OI = sI(43516),
      lI = sI(43521),
      AI = sI(43730),
      cI = sI(40938),
      zI = sI(43687);

    function JI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const WI = RI.width,
        QI = RI.height;
      if (II instanceof Float32Array) {
        let RI = II.byteLength / II.BYTES_PER_ELEMENT;
        const sI = new Uint8Array(RI);
        for (; --RI >= 0;) {
          let WI = II[RI];
          WI < 0 ? WI = 0 : WI > 1 && (WI = 1), sI[RI] = 255 * WI
        }
        II = sI
      }
      const TI = document.createElement("canvas");
      TI.width = WI, TI.height = QI;
      const eI = TI.getContext("2d");
      if (!eI) return null;
      const gI = eI.createImageData(WI, QI);
      if (gI.data.set(II), eI.putImageData(gI, 0, 0), sI) {
        const II = document.createElement("canvas");
        II.width = WI, II.height = QI;
        const RI = II.getContext("2d");
        return RI ? (RI.translate(0, QI), RI.scale(1, -1), RI.drawImage(TI, 0, 0), II.toDataURL("image/png")) : null
      }
      return TI.toDataURL("image/png")
    }

    function qI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const WI = II.getInternalTexture();
      if (!WI) return null;
      const QI = II._readPixelsSync(RI, sI);
      return QI ? JI(QI, II.getSize(), WI.invertY) : null
    }
    async function XI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const WI = II.getInternalTexture();
      if (!WI) return null;
      const QI = await II.readPixels(RI, sI);
      return QI ? JI(QI, II.getSize(), WI.invertY) : null
    }
    var wI = sI(44076),
      EI = sI(43645);
    let kI = (() => {
        var II;
        let RI, sI, JI, kI, bI, xI, SI, HI, pI, vI, KI, rI, dI, jI = gI.b,
          nI = [],
          ZI = [],
          LI = [],
          CI = [],
          FI = [],
          iI = [],
          mI = [],
          VI = [],
          DI = [],
          BI = [],
          tI = [],
          fI = [],
          YI = [],
          UI = [],
          GI = [],
          uI = [],
          NI = [],
          aI = [],
          oI = [],
          PI = [],
          yI = [],
          hI = [],
          IR = [],
          RR = [],
          sR = [];
        return II = class extends jI {
          static _CreateVideoTexture(RI, sI, WI) {
            arguments.length > 5 && void 0 !== arguments[5] || II.TRILINEAR_SAMPLINGMODE;
            throw (0, OI.l)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(II) {
            this._isBlocking = II
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(RI, sI, QI, eI) {
            let gI, MI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.TRILINEAR_SAMPLINGMODE,
              OI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              AI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              cI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              zI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              JI = arguments.length > 9 ? arguments[9] : void 0,
              qI = arguments.length > 10 ? arguments[10] : void 0,
              XI = arguments.length > 11 ? arguments[11] : void 0,
              EI = arguments.length > 12 ? arguments[12] : void 0,
              kI = arguments.length > 13 ? arguments[13] : void 0;
            super(sI), this.url = ((0, WI.l)(this, nI), (0, WI.l)(this, ZI, null)), this.uOffset = ((0, WI.l)(this, LI), (0, WI.l)(this, CI, 0)), this.vOffset = ((0, WI.l)(this, FI), (0, WI.l)(this, iI, 0)), this.uScale = ((0, WI.l)(this, mI), (0, WI.l)(this, VI, 1)), this.vScale = ((0, WI.l)(this, DI), (0, WI.l)(this, BI, 1)), this.uAng = ((0, WI.l)(this, tI), (0, WI.l)(this, fI, 0)), this.vAng = ((0, WI.l)(this, YI), (0, WI.l)(this, UI, 0)), this.wAng = ((0, WI.l)(this, GI), (0, WI.l)(this, uI, 0)), this.uRotationCenter = ((0, WI.l)(this, NI), (0, WI.l)(this, aI, .5)), this.vRotationCenter = ((0, WI.l)(this, oI), (0, WI.l)(this, PI, .5)), this.wRotationCenter = ((0, WI.l)(this, yI), (0, WI.l)(this, hI, .5)), this.homogeneousRotationInUVTransform = ((0, WI.l)(this, IR), (0, WI.l)(this, RR, !1)), this.inspectableCustomProperties = ((0, WI.l)(this, sR), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new TI.d, this._isBlocking = !0, this.name = RI || "", this.url = RI;
            let bI = !1,
              xI = null,
              SI = !0;
            "object" === typeof QI && null !== QI ? (gI = QI.noMipmap ?? !1, eI = QI.invertY ?? !wI.e, MI = QI.samplingMode ?? II.TRILINEAR_SAMPLINGMODE, OI = QI.onLoad ?? null, AI = QI.onError ?? null, cI = QI.buffer ?? null, zI = QI.deleteBuffer ?? !1, JI = QI.format, qI = QI.mimeType, XI = QI.loaderOptions, EI = QI.creationFlags, bI = QI.useSRGBBuffer ?? !1, xI = QI.internalTexture ?? null, SI = QI.gammaSpace ?? SI, kI = QI.forcedExtension ?? kI) : gI = !!QI, this._gammaSpace = SI, this._noMipmap = gI, this._invertY = void 0 === eI ? !wI.e : eI, this._initialSamplingMode = MI, this._buffer = cI, this._deleteBuffer = zI, this._mimeType = qI, this._loaderOptions = XI, this._creationFlags = EI, this._useSRGBBuffer = bI, this._forcedExtension = kI, void 0 !== JI && (this._format = JI);
            const HI = this.rU(),
              pI = this._getEngine();
            if (!pI) return;
            pI.onBeforeTextureInitObservable.notifyObservers(this);
            const vI = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), OI && OI(), !this.isBlocking && HI && HI.resetCachedMaterial()
              },
              KI = (RI, sI) => {
                this._loadingError = !0, this._errorObject = {
                  message: RI,
                  exception: sI
                }, AI && AI(RI, sI), II.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !xI) return this._delayedOnLoad = vI, void(this._delayedOnError = KI);
            if (this._texture = xI ?? this._getFromCache(this.url, gI, MI, this._invertY, bI, this.isCube), this._texture)
              if (this._texture.isReady) lI.d.SetImmediate((() => vI()));
              else {
                const II = this._texture.onLoadedObservable.add(vI);
                this._texture.onErrorObservable.add((RI => {
                  KI(RI.message, RI.exception), this._texture?.onLoadedObservable.remove(II)
                }))
              }
            else if (HI && HI.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = vI, this._delayedOnError = KI;
            else {
              try {
                this._texture = pI.createTexture(this.url, gI, this._invertY, HI, MI, vI, KI, this._buffer, void 0, this._format, this._forcedExtension, qI, XI, EI, bI)
              } catch (rI) {
                throw KI("error loading", rI), rI
              }
              zI && (this._buffer = null)
            }
          }
          updateURL(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              sI = arguments.length > 2 ? arguments[2] : void 0,
              WI = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.rU().markAllMaterialsAsDirty(1, (II => II.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = II), this.url = II, this._buffer = RI, this._forcedExtension = WI, this.delayLoadState = 4;
            const QI = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              QI ? QI() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), sI && sI()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const II = this.rU();
            if (!II) return;
            let RI = this.url;
            !RI && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (RI = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(RI, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? lI.d.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = II.iJ().createTexture(RI, this._noMipmap, this._invertY, II, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(II, RI, sI, WI) {
            II *= this._cachedUScale, RI *= this._cachedVScale, II -= this.uRotationCenter * this._cachedUScale, RI -= this.vRotationCenter * this._cachedVScale, sI -= this.wRotationCenter, eI.n.TransformCoordinatesFromFloatsToRef(II, RI, sI, this._rowGenerationMatrix, WI), WI.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, WI.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, WI.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * II === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * II, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = eI.c.Zero(), this._rowGenerationMatrix = new eI.c, this._t0 = eI.n.Zero(), this._t1 = eI.n.Zero(), this._t2 = eI.n.Zero()), eI.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (eI.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, eI.i.Matrix[0]), eI.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, eI.i.Matrix[1]), eI.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, eI.i.Matrix[2]), eI.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, eI.i.Matrix[3]), eI.i.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(eI.i.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(eI.i.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(eI.i.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.MOI(this._t0), this._t2.MOI(this._t0), eI.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const RI = this.rU();
            if (!RI) return this._cachedTextureMatrix;
            const sI = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && sI !== this._cachedIdentity3x2 && RI.markAllMaterialsAsDirty(1, (II => II.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const RI = this.rU();
            if (!RI) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== II.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === RI.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = eI.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = eI.c.Zero());
            const sI = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case II.PLANAR_MODE:
                eI.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case II.PROJECTION_MODE: {
                eI.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const II = RI.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = II.updateFlag, II.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                eI.c.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return sI && RI.markAllMaterialsAsDirty(1, (II => II.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const RI = {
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
            return EI.c.Clone((() => new II(this._texture ? this._texture.url : null, this.rU(), RI)), this)
          }
          serialize() {
            const RI = this.name;
            II.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const sI = super.serialize(II._SerializeInternalTextureUniqueId);
            if (!sI) return null;
            if (II.SerializeBuffers || II.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) sI.base64String = this._buffer, sI.name = sI.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const II = this.mimeType || "image/png";
              sI.base64String = `data:${II};base64,${(0,zI.i)(this._buffer)}`
            } else(II.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (sI.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? qI(this) : XI(this));
            return sI.invertY = this._invertY, sI.samplingMode = this.samplingMode, sI._creationFlags = this._creationFlags, sI._useSRGBBuffer = this._useSRGBBuffer, II._SerializeInternalTextureUniqueId && (sI.internalTextureUniqueId = this._texture?.uniqueId), sI.internalTextureLabel = this._texture?.label, sI.noMipmap = this._noMipmap, this.name = RI, sI
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(RI, sI, WI) {
            if (RI.customType) {
              const II = AI.c.Instantiate(RI.customType).Parse(RI, sI, WI);
              return RI.samplingMode && II.updateSamplingMode && II._samplingMode && II._samplingMode !== RI.samplingMode && II.updateSamplingMode(RI.samplingMode), II
            }
            if (RI.isCube && !RI.isRenderTarget) return II._CubeTextureParser(RI, sI, WI);
            const QI = void 0 !== RI.internalTextureUniqueId;
            if (!RI.name && !RI.isRenderTarget && !QI) return null;
            let TI;
            if (QI) {
              const II = sI.iJ().getLoadedTexturesCache();
              for (const sI of II)
                if (sI.uniqueId === RI.internalTextureUniqueId) {
                  TI = sI;
                  break
                }
            }
            const eI = II => {
              if (II && II._texture && (II._texture._cachedWrapU = null, II._texture._cachedWrapV = null, II._texture._cachedWrapR = null), RI.samplingMode) {
                const sI = RI.samplingMode;
                II && II.samplingMode !== sI && II.updateSamplingMode(sI)
              }
              if (II && RI.animations)
                for (let sI = 0; sI < RI.animations.length; sI++) {
                  const WI = RI.animations[sI],
                    QI = (0, MI.c)("BABYLON.Animation");
                  QI && II.animations.push(QI.Parse(WI))
                }
              II && II._texture && (QI && !TI && II._texture._setUniqueId(RI.internalTextureUniqueId), II._texture.label = RI.internalTextureLabel)
            };
            return EI.c.Parse((() => {
              let QI = !0;
              if (RI.noMipmap && (QI = !1), RI.mirrorPlane) {
                const WI = II._CreateMirror(RI.name, RI.renderTargetSize, sI, QI);
                return WI._waitingRenderList = RI.renderList, WI.mirrorPlane = cI.c.FromArray(RI.mirrorPlane), eI(WI), WI
              }
              if (RI.isRenderTarget && !RI.base64String) {
                let WI = null;
                if (RI.isCube) {
                  if (sI.reflectionProbes)
                    for (let II = 0; II < sI.reflectionProbes.length; II++) {
                      const WI = sI.reflectionProbes[II];
                      if (WI.name === RI.name) return WI.cubeTexture
                    }
                } else WI = II._CreateRenderTargetTexture(RI.name, RI.renderTargetSize, sI, QI, RI._creationFlags ?? 0), WI._waitingRenderList = RI.renderList;
                return eI(WI), WI
              }
              if (RI.isVideo) {
                const TI = II._CreateVideoTexture(WI + (RI.url || RI.name), WI + (RI.src || RI.url), sI, QI, RI.invertY, RI.samplingMode, RI.settings || {});
                return eI(TI), TI
              } {
                let gI;
                if ("string" === typeof RI.base64String && RI.base64String && !TI) {
                  const WI = {
                      buffer: RI.base64String,
                      noMipmap: !QI,
                      invertY: RI.invertY,
                      samplingMode: RI.samplingMode,
                      useSRGBBuffer: RI._useSRGBBuffer ?? !1,
                      creationFlags: RI._creationFlags ?? 0,
                      onLoad: () => {
                        eI(gI)
                      }
                    },
                    TI = RI.base64String,
                    MI = TI.startsWith("data:") ? TI.substring(5) : TI;
                  gI = II.CreateFromBase64String("", MI, sI, WI), gI.name = RI.name
                } else {
                  let MI;
                  MI = RI.name && (RI.name.indexOf("://") > 0 || RI.name.startsWith("data:")) ? RI.name : WI + RI.name, RI.url && (RI.url.startsWith("data:") || II.UseSerializedUrlIfAny) && (MI = RI.url);
                  const OI = {
                    noMipmap: !QI,
                    invertY: RI.invertY,
                    samplingMode: RI.samplingMode,
                    useSRGBBuffer: RI._useSRGBBuffer ?? !1,
                    creationFlags: RI._creationFlags ?? 0,
                    onLoad: () => {
                      eI(gI)
                    },
                    internalTexture: TI
                  };
                  gI = new II(MI, sI, OI)
                }
                return gI
              }
            }), RI, sI)
          }
          static CreateFromBase64String(RI, sI, WI, QI, TI) {
            let eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II.TRILINEAR_SAMPLINGMODE;
            return new II("data:" + sI, WI, QI, TI, eI, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, RI, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(RI, sI, WI) {
            let QI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              TI = arguments.length > 4 ? arguments[4] : void 0,
              eI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : II.TRILINEAR_SAMPLINGMODE,
              MI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              OI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              lI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              AI = arguments.length > 10 ? arguments[10] : void 0,
              cI = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== RI.substring(0, 5) && (RI = "data:" + RI), new II(RI, WI, TI, eI, gI, MI, OI, sI, QI, lI, void 0, void 0, AI, cI)
          }
        }, (() => {
          const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(jI[Symbol.metadata] ?? null) : void 0;
          RI = [(0, QI.D)()], sI = [(0, QI.D)()], JI = [(0, QI.D)()], kI = [(0, QI.D)()], bI = [(0, QI.D)()], xI = [(0, QI.D)()], SI = [(0, QI.D)()], HI = [(0, QI.D)()], pI = [(0, QI.D)()], vI = [(0, QI.D)()], KI = [(0, QI.D)()], rI = [(0, QI.D)()], dI = [(0, QI.D)()], (0, WI.k)(II, null, dI, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: II => "isBlocking" in II,
              get: II => II.isBlocking
            },
            metadata: TI
          }, null, nI), (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: II => "url" in II,
              get: II => II.url,
              set: (II, RI) => {
                II.url = RI
              }
            },
            metadata: TI
          }, ZI, LI), (0, WI.k)(null, null, sI, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "uOffset" in II,
              get: II => II.uOffset,
              set: (II, RI) => {
                II.uOffset = RI
              }
            },
            metadata: TI
          }, CI, FI), (0, WI.k)(null, null, JI, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "vOffset" in II,
              get: II => II.vOffset,
              set: (II, RI) => {
                II.vOffset = RI
              }
            },
            metadata: TI
          }, iI, mI), (0, WI.k)(null, null, kI, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: II => "uScale" in II,
              get: II => II.uScale,
              set: (II, RI) => {
                II.uScale = RI
              }
            },
            metadata: TI
          }, VI, DI), (0, WI.k)(null, null, bI, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: II => "vScale" in II,
              get: II => II.vScale,
              set: (II, RI) => {
                II.vScale = RI
              }
            },
            metadata: TI
          }, BI, tI), (0, WI.k)(null, null, xI, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: II => "uAng" in II,
              get: II => II.uAng,
              set: (II, RI) => {
                II.uAng = RI
              }
            },
            metadata: TI
          }, fI, YI), (0, WI.k)(null, null, SI, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: II => "vAng" in II,
              get: II => II.vAng,
              set: (II, RI) => {
                II.vAng = RI
              }
            },
            metadata: TI
          }, UI, GI), (0, WI.k)(null, null, HI, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: II => "wAng" in II,
              get: II => II.wAng,
              set: (II, RI) => {
                II.wAng = RI
              }
            },
            metadata: TI
          }, uI, NI), (0, WI.k)(null, null, pI, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: II => "uRotationCenter" in II,
              get: II => II.uRotationCenter,
              set: (II, RI) => {
                II.uRotationCenter = RI
              }
            },
            metadata: TI
          }, aI, oI), (0, WI.k)(null, null, vI, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: II => "vRotationCenter" in II,
              get: II => II.vRotationCenter,
              set: (II, RI) => {
                II.vRotationCenter = RI
              }
            },
            metadata: TI
          }, PI, yI), (0, WI.k)(null, null, KI, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: II => "wRotationCenter" in II,
              get: II => II.wRotationCenter,
              set: (II, RI) => {
                II.wRotationCenter = RI
              }
            },
            metadata: TI
          }, hI, IR), (0, WI.k)(null, null, rI, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: II => "homogeneousRotationInUVTransform" in II,
              get: II => II.homogeneousRotationInUVTransform,
              set: (II, RI) => {
                II.homogeneousRotationInUVTransform = RI
              }
            },
            metadata: TI
          }, RR, sR), TI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: TI
          })
        })(), II.SerializeBuffers = !0, II.ForceSerializeBuffers = !1, II.OnTextureLoadErrorObservable = new TI.d, II._SerializeInternalTextureUniqueId = !1, II._CubeTextureParser = (II, RI, sI) => {
          throw (0, OI.l)("CubeTexture")
        }, II._CreateMirror = (II, RI, sI, WI) => {
          throw (0, OI.l)("MirrorTexture")
        }, II._CreateRenderTargetTexture = (II, RI, sI, WI, QI) => {
          throw (0, OI.l)("RenderTargetTexture")
        }, II.NEAREST_SAMPLINGMODE = 1, II.NEAREST_NEAREST_MIPLINEAR = 8, II.BILINEAR_SAMPLINGMODE = 2, II.LINEAR_LINEAR_MIPNEAREST = 11, II.TRILINEAR_SAMPLINGMODE = 3, II.LINEAR_LINEAR_MIPLINEAR = 3, II.NEAREST_NEAREST_MIPNEAREST = 4, II.NEAREST_LINEAR_MIPNEAREST = 5, II.NEAREST_LINEAR_MIPLINEAR = 6, II.NEAREST_LINEAR = 7, II.NEAREST_NEAREST = 1, II.LINEAR_NEAREST_MIPNEAREST = 9, II.LINEAR_NEAREST_MIPLINEAR = 10, II.LINEAR_LINEAR = 2, II.LINEAR_NEAREST = 12, II.EXPLICIT_MODE = 0, II.SPHERICAL_MODE = 1, II.PLANAR_MODE = 2, II.CUBIC_MODE = 3, II.PROJECTION_MODE = 4, II.SKYBOX_MODE = 5, II.INVCUBIC_MODE = 6, II.EQUIRECTANGULAR_MODE = 7, II.FIXED_EQUIRECTANGULAR_MODE = 8, II.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, II.CLAMP_ADDRESSMODE = 0, II.WRAP_ADDRESSMODE = 1, II.MIRROR_ADDRESSMODE = 2, II.UseSerializedUrlIfAny = !1, II
      })(),
      bI = !1;

    function xI() {
      bI || (bI = !0, (0, MI.e)("BABYLON.Texture", kI), EI.c._TextureParser = kI.Parse)
    }
  },
  43641: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    class WI {
      constructor(II, RI) {
        this.width = II, this.height = RI
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let II = 0 | this.width;
        return II = 397 * II ^ this.height, II
      }
      VV(II) {
        this.width = II.width, this.height = II.height
      }
      GsI(II, RI) {
        return this.width = II, this.height = RI, this
      }
      set(II, RI) {
        return this.GsI(II, RI)
      }
      multiplyByFloats(II, RI) {
        return new WI(this.width * II, this.height * RI)
      }
      clone() {
        return new WI(this.width, this.height)
      }
      equals(II) {
        return !!II && (this.width === II.width && this.height === II.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new WI(0, 0)
      }
      add(II) {
        return new WI(this.width + II.width, this.height + II.height)
      }
      subtract(II) {
        return new WI(this.width - II.width, this.height - II.height)
      }
      scale(II) {
        return new WI(this.width * II, this.height * II)
      }
      static Lerp(II, RI, sI) {
        const QI = II.width + (RI.width - II.width) * sI,
          TI = II.height + (RI.height - II.height) * sI;
        return new WI(QI, TI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);