export const id = 292;
export const ids = [292];
export const modules = {
  42405: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    let fX = !1
  },
  41962: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => GX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(38580),
      AX = CX(38547),
      oX = CX(38574),
      iX = CX(39424),
      LX = CX(41986);
    class cX {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(XX) {
        this._wrapU = XX
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(XX) {
        this._wrapV = XX
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(XX) {
        this._texture && (this._texture.isCube = XX)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(XX) {
        this._texture && (this._texture.is3D = XX)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(XX) {
        this._texture && (this._texture.is2DArray = XX)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(XX) {
        return void 0 !== XX?.shareDepth
      }
      constructor(XX) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = LX.e.Zero(), this._cachedBaseSize = LX.e.Zero(), this._initialSamplingMode = 2, this._texture = cX._IsRenderTargetWrapper(XX) ? XX.texture : XX, this._texture && (this._engine = this._texture.gG(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(XX, this._texture, this._texture.generateMipMaps && RX)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var dX, hX = CX(41994),
      PX = CX(41861);
    let GX = (() => {
      var XX;
      let RX, CX, LX, dX, PX, GX, NX, eX, bX, QX, TX, uX, jX, SX, zX, WX, ZX, JX, pX, BX, VX, MX, UX, FX, xX, yX = cX,
        kX = [],
        mX = [],
        vX = [],
        KX = [],
        qX = [],
        lX = [],
        YX = [],
        DX = [],
        IX = [],
        wX = [],
        HX = [],
        sX = [],
        OX = [],
        gX = [],
        EX = [],
        tX = [],
        rX = [],
        XR = [],
        RR = [],
        CR = [],
        fR = [],
        aR = [],
        nR = [],
        AR = [],
        oR = [],
        iR = [],
        LR = [],
        cR = [],
        dR = [],
        hR = [],
        PR = [];
      return XX = class extends yX {
        set hasAlpha(XX) {
          this._hasAlpha = XX
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(XX) {
          this._getAlphaFromRGB !== XX && (this._getAlphaFromRGB = XX, this._scene && this._scene.markAllMaterialsAsDirty(1, (XX => XX.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(XX) {
          this._coordinatesIndex !== XX && (this._coordinatesIndex = XX, this._scene && this._scene.markAllMaterialsAsDirty(1, (XX => XX.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(XX) {
          this._coordinatesMode !== XX && (this._coordinatesMode = XX, this._scene && this._scene.markAllMaterialsAsDirty(1, (XX => XX.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(XX) {
          this._wrapU = XX
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(XX) {
          this._wrapV = XX
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(XX) {
          this._texture ? this._texture.isCube = XX : this._isCube = XX
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(XX) {
          this._texture && (this._texture.is3D = XX)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(XX) {
          this._texture && (this._texture.is2DArray = XX)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(XX) {
          if (this._texture) {
            if (this._texture._gammaSpace === XX) return;
            this._texture._gammaSpace = XX
          } else {
            if (this._gammaSpace === XX) return;
            this._gammaSpace = XX
          }
          this.Bx()?.markAllMaterialsAsDirty(1, (XX => XX.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(XX) {
          XX !== this.isRGBD && (this._texture && (this._texture._isRGBD = XX), this.Bx()?.markAllMaterialsAsDirty(1, (XX => XX.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(XX) {
          this._texture && (this._texture._lodGenerationOffset = XX)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(XX) {
          this._texture && (this._texture._lodGenerationScale = XX)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(XX) {
          this._texture && (this._texture._linearSpecularLOD = XX)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(XX) {
          this._texture && (this._texture._irradianceTexture = XX)
        }
        get uid() {
          return this._uid || (this._uid = (0, iX.e)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(XX) {
          this._onDisposeObserver && this.vx.remove(this._onDisposeObserver), this._onDisposeObserver = this.vx.add(XX)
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
        constructor(RX) {
          let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, fX.k)(this, kX), (0, fX.k)(this, mX, void 0)), this.name = ((0, fX.k)(this, vX), (0, fX.k)(this, KX, void 0)), this.displayName = ((0, fX.k)(this, qX), (0, fX.k)(this, lX, void 0)), this.metadata = ((0, fX.k)(this, YX), (0, fX.k)(this, DX, null)), this._internalMetadata = (0, fX.k)(this, IX), this.reservedDataStore = null, this._hasAlpha = (0, fX.k)(this, wX, !1), this._getAlphaFromRGB = ((0, fX.k)(this, HX), (0, fX.k)(this, sX, !1)), this.level = ((0, fX.k)(this, OX), (0, fX.k)(this, gX, 1)), this._coordinatesIndex = ((0, fX.k)(this, EX), (0, fX.k)(this, tX, 0)), this.optimizeUVAllocation = ((0, fX.k)(this, rX), (0, fX.k)(this, XR, !0)), this._coordinatesMode = ((0, fX.k)(this, RR), (0, fX.k)(this, CR, 0)), this.wrapR = ((0, fX.k)(this, fR), (0, fX.k)(this, aR, 1)), this.anisotropicFilteringLevel = ((0, fX.k)(this, nR), (0, fX.k)(this, AR, XX.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, fX.k)(this, oR), !1), this._gammaSpace = !0, this.invertZ = (0, fX.k)(this, iR, !1), this.lodLevelInAlpha = ((0, fX.k)(this, LR), (0, fX.k)(this, cR, !1)), this._dominantDirection = ((0, fX.k)(this, dR), null), this.isRenderTarget = (0, fX.k)(this, hR, !1), this._prefiltered = ((0, fX.k)(this, PR), !1), this._forceSerialize = !1, this.animations = [], this.vx = new nX.d, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, RX ? XX._IsScene(RX) ? this._scene = RX : this._engine = RX : this._scene = oX.b.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.gG()), this._texture = CX, this._uid = null
        }
        Bx() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return AX.b.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return AX.b.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(XX) {}
        get canRescale() {
          return !1
        }
        _getFromCache(XX, RX, CX, fX, aX, nX) {
          const AX = this._getEngine();
          if (!AX) return null;
          const oX = AX._getUseSRGBBuffer(!!aX, RX),
            iX = AX.getLoadedTexturesCache();
          for (let LX = 0; LX < iX.length; LX++) {
            const AX = iX[LX];
            if ((void 0 === aX || oX === AX._useSRGBBuffer) && (void 0 === fX || fX === AX.invertY) && AX.url === XX && AX.generateMipMaps === !RX && (!CX || CX === AX.samplingMode) && (void 0 === nX || nX === AX.isCube)) return AX.incrementReferences(), AX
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
          const XX = this.Bx();
          XX && XX.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            iX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const LX = this._getEngine();
          if (!LX) return null;
          const cX = this.getSize();
          let dX = cX.width,
            hX = cX.height;
          0 !== RX && (dX /= Math.pow(2, RX), hX /= Math.pow(2, RX), dX = Math.round(dX), hX = Math.round(hX)), oX = Math.min(dX, oX), iX = Math.min(hX, iX);
          try {
            return this._texture.isCube || this._texture.is2DArray ? LX._readTexturePixels(this._texture, oX, iX, XX, RX, CX, fX, aX, nX, AX) : LX._readTexturePixels(this._texture, oX, iX, -1, RX, CX, fX, aX, nX, AX)
          } catch (PX) {
            return null
          }
        }
        _readPixelsSync() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const nX = this.getSize();
          let AX = nX.width,
            oX = nX.height;
          const iX = this._getEngine();
          if (!iX) return null;
          0 != RX && (AX /= Math.pow(2, RX), oX /= Math.pow(2, RX), AX = Math.round(AX), oX = Math.round(oX));
          try {
            return this._texture.isCube ? iX._readTexturePixelsSync(this._texture, AX, oX, XX, RX, CX, fX, aX) : iX._readTexturePixelsSync(this._texture, AX, oX, -1, RX, CX, fX, aX)
          } catch (LX) {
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
            const XX = this._scene.textures.indexOf(this);
            if (XX >= 0 && this._scene.textures.splice(XX, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const XX = this._parentContainer.textures.indexOf(this);
              XX > -1 && this._parentContainer.textures.splice(XX, 1), this._parentContainer = null
            }
          }
          this.vx.notifyObservers(this), this.vx.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !XX) return null;
          const RX = hX.d.Serialize(this);
          return hX.d.AppendSerializedAnimations(this, RX), RX
        }
        static WhenAllReady(XX, RX) {
          let CX = XX.length;
          if (0 !== CX)
            for (let fX = 0; fX < XX.length; fX++) {
              const aX = XX[fX];
              if (aX.isReady()) 0 === --CX && RX();
              else {
                const XX = aX.onLoadObservable;
                XX ? XX.addOnce((() => {
                  0 === --CX && RX()
                })) : 0 === --CX && RX()
              }
            } else RX()
        }
        static _IsScene(XX) {
          return "Scene" === XX.getClassName()
        }
      }, (() => {
        const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(yX[Symbol.metadata] ?? null) : void 0;
        RX = [(0, aX.H)()], CX = [(0, aX.H)()], LX = [(0, aX.H)()], dX = [(0, aX.H)()], PX = [(0, aX.H)("hasAlpha")], GX = [(0, aX.H)("getAlphaFromRGB")], NX = [(0, aX.H)()], eX = [(0, aX.H)("coordinatesIndex")], bX = [(0, aX.H)()], QX = [(0, aX.H)("coordinatesMode")], TX = [(0, aX.H)()], uX = [(0, aX.H)()], jX = [(0, aX.H)()], SX = [(0, aX.H)()], zX = [(0, aX.H)()], WX = [(0, aX.H)()], ZX = [(0, aX.H)()], JX = [(0, aX.H)()], pX = [(0, aX.H)()], BX = [(0, aX.H)()], VX = [(0, aX.H)()], MX = [(0, aX.H)()], UX = [(0, aX.H)()], FX = [(0, aX.C)()], xX = [(0, aX.H)()], (0, fX.j)(XX, null, TX, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: XX => "wrapU" in XX,
            get: XX => XX.wrapU
          },
          metadata: nX
        }, null, kX), (0, fX.j)(XX, null, uX, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: XX => "wrapV" in XX,
            get: XX => XX.wrapV
          },
          metadata: nX
        }, null, kX), (0, fX.j)(XX, null, zX, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: XX => "isCube" in XX,
            get: XX => XX.isCube
          },
          metadata: nX
        }, null, kX), (0, fX.j)(XX, null, WX, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: XX => "is3D" in XX,
            get: XX => XX.is3D
          },
          metadata: nX
        }, null, kX), (0, fX.j)(XX, null, ZX, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: XX => "is2DArray" in XX,
            get: XX => XX.is2DArray
          },
          metadata: nX
        }, null, kX), (0, fX.j)(XX, null, JX, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: XX => "gammaSpace" in XX,
            get: XX => XX.gammaSpace
          },
          metadata: nX
        }, null, kX), (0, fX.j)(XX, null, VX, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: XX => "lodGenerationOffset" in XX,
            get: XX => XX.lodGenerationOffset
          },
          metadata: nX
        }, null, kX), (0, fX.j)(XX, null, MX, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: XX => "lodGenerationScale" in XX,
            get: XX => XX.lodGenerationScale
          },
          metadata: nX
        }, null, kX), (0, fX.j)(XX, null, UX, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: XX => "linearSpecularLOD" in XX,
            get: XX => XX.linearSpecularLOD
          },
          metadata: nX
        }, null, kX), (0, fX.j)(XX, null, FX, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: XX => "irradianceTexture" in XX,
            get: XX => XX.irradianceTexture
          },
          metadata: nX
        }, null, kX), (0, fX.j)(null, null, RX, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: XX => "uniqueId" in XX,
            get: XX => XX.uniqueId,
            set: (XX, RX) => {
              XX.uniqueId = RX
            }
          },
          metadata: nX
        }, mX, vX), (0, fX.j)(null, null, CX, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: XX => "name" in XX,
            get: XX => XX.name,
            set: (XX, RX) => {
              XX.name = RX
            }
          },
          metadata: nX
        }, KX, qX), (0, fX.j)(null, null, LX, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: XX => "displayName" in XX,
            get: XX => XX.displayName,
            set: (XX, RX) => {
              XX.displayName = RX
            }
          },
          metadata: nX
        }, lX, YX), (0, fX.j)(null, null, dX, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: XX => "metadata" in XX,
            get: XX => XX.metadata,
            set: (XX, RX) => {
              XX.metadata = RX
            }
          },
          metadata: nX
        }, DX, IX), (0, fX.j)(null, null, PX, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: XX => "_hasAlpha" in XX,
            get: XX => XX._hasAlpha,
            set: (XX, RX) => {
              XX._hasAlpha = RX
            }
          },
          metadata: nX
        }, wX, HX), (0, fX.j)(null, null, GX, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: XX => "_getAlphaFromRGB" in XX,
            get: XX => XX._getAlphaFromRGB,
            set: (XX, RX) => {
              XX._getAlphaFromRGB = RX
            }
          },
          metadata: nX
        }, sX, OX), (0, fX.j)(null, null, NX, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: XX => "level" in XX,
            get: XX => XX.level,
            set: (XX, RX) => {
              XX.level = RX
            }
          },
          metadata: nX
        }, gX, EX), (0, fX.j)(null, null, eX, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: XX => "_coordinatesIndex" in XX,
            get: XX => XX._coordinatesIndex,
            set: (XX, RX) => {
              XX._coordinatesIndex = RX
            }
          },
          metadata: nX
        }, tX, rX), (0, fX.j)(null, null, bX, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: XX => "optimizeUVAllocation" in XX,
            get: XX => XX.optimizeUVAllocation,
            set: (XX, RX) => {
              XX.optimizeUVAllocation = RX
            }
          },
          metadata: nX
        }, XR, RR), (0, fX.j)(null, null, QX, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: XX => "_coordinatesMode" in XX,
            get: XX => XX._coordinatesMode,
            set: (XX, RX) => {
              XX._coordinatesMode = RX
            }
          },
          metadata: nX
        }, CR, fR), (0, fX.j)(null, null, jX, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: XX => "wrapR" in XX,
            get: XX => XX.wrapR,
            set: (XX, RX) => {
              XX.wrapR = RX
            }
          },
          metadata: nX
        }, aR, nR), (0, fX.j)(null, null, SX, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: XX => "anisotropicFilteringLevel" in XX,
            get: XX => XX.anisotropicFilteringLevel,
            set: (XX, RX) => {
              XX.anisotropicFilteringLevel = RX
            }
          },
          metadata: nX
        }, AR, oR), (0, fX.j)(null, null, pX, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: XX => "invertZ" in XX,
            get: XX => XX.invertZ,
            set: (XX, RX) => {
              XX.invertZ = RX
            }
          },
          metadata: nX
        }, iR, LR), (0, fX.j)(null, null, BX, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: XX => "lodLevelInAlpha" in XX,
            get: XX => XX.lodLevelInAlpha,
            set: (XX, RX) => {
              XX.lodLevelInAlpha = RX
            }
          },
          metadata: nX
        }, cR, dR), (0, fX.j)(null, null, xX, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: XX => "isRenderTarget" in XX,
            get: XX => XX.isRenderTarget,
            set: (XX, RX) => {
              XX.isRenderTarget = RX
            }
          },
          metadata: nX
        }, hR, PR), nX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nX
        })
      })(), XX.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, XX
    })();
    (dX = GX.prototype).forceSphericalPolynomialsRecompute ?? (dX.forceSphericalPolynomialsRecompute = (0, PX.g)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(GX.prototype, "sphericalPolynomial") || Object.defineProperty(GX.prototype, "sphericalPolynomial", (0, PX.d)("BaseTexture", "sphericalPolynomial"))
  },
  42447: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => jX,
      e: () => TX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(38580),
      AX = CX(38547),
      oX = CX(41962),
      iX = CX(38593),
      LX = CX(41861),
      cX = CX(41873),
      dX = CX(42071),
      hX = CX(39263),
      PX = CX(42040);

    function GX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const fX = RX.width,
        aX = RX.height;
      if (XX instanceof Float32Array) {
        let RX = XX.byteLength / XX.BYTES_PER_ELEMENT;
        const CX = new Uint8Array(RX);
        for (; --RX >= 0;) {
          let fX = XX[RX];
          fX < 0 ? fX = 0 : fX > 1 && (fX = 1), CX[RX] = 255 * fX
        }
        XX = CX
      }
      const nX = document.createElement("canvas");
      nX.width = fX, nX.height = aX;
      const AX = nX.getContext("2d");
      if (!AX) return null;
      const oX = AX.createImageData(fX, aX);
      if (oX.data.set(XX), AX.putImageData(oX, 0, 0), CX) {
        const XX = document.createElement("canvas");
        XX.width = fX, XX.height = aX;
        const RX = XX.getContext("2d");
        return RX ? (RX.translate(0, aX), RX.scale(1, -1), RX.drawImage(nX, 0, 0), XX.toDataURL("image/png")) : null
      }
      return nX.toDataURL("image/png")
    }

    function NX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const fX = XX.getInternalTexture();
      if (!fX) return null;
      const aX = XX._readPixelsSync(RX, CX);
      return aX ? GX(aX, XX.getSize(), fX.invertY) : null
    }
    async function eX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const fX = XX.getInternalTexture();
      if (!fX) return null;
      const aX = await XX.readPixels(RX, CX);
      return aX ? GX(aX, XX.getSize(), fX.invertY) : null
    }
    var bX = CX(42405),
      QX = CX(41994);
    let TX = (() => {
        var XX;
        let RX, CX, GX, TX, uX, jX, SX, zX, WX, ZX, JX, pX, BX, VX = oX.c,
          MX = [],
          UX = [],
          FX = [],
          xX = [],
          yX = [],
          kX = [],
          mX = [],
          vX = [],
          KX = [],
          qX = [],
          lX = [],
          YX = [],
          DX = [],
          IX = [],
          wX = [],
          HX = [],
          sX = [],
          OX = [],
          gX = [],
          EX = [],
          tX = [],
          rX = [],
          XR = [],
          RR = [],
          CR = [];
        return XX = class extends VX {
          static _CreateVideoTexture(RX, CX, fX) {
            arguments.length > 5 && void 0 !== arguments[5] || XX.TRILINEAR_SAMPLINGMODE;
            throw (0, LX.j)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(XX) {
            this._isBlocking = XX
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(RX, CX, aX, AX) {
            let oX, iX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : XX.TRILINEAR_SAMPLINGMODE,
              LX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              dX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              hX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              PX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              GX = arguments.length > 9 ? arguments[9] : void 0,
              NX = arguments.length > 10 ? arguments[10] : void 0,
              eX = arguments.length > 11 ? arguments[11] : void 0,
              QX = arguments.length > 12 ? arguments[12] : void 0,
              TX = arguments.length > 13 ? arguments[13] : void 0;
            super(CX), this.url = ((0, fX.k)(this, MX), (0, fX.k)(this, UX, null)), this.uOffset = ((0, fX.k)(this, FX), (0, fX.k)(this, xX, 0)), this.vOffset = ((0, fX.k)(this, yX), (0, fX.k)(this, kX, 0)), this.uScale = ((0, fX.k)(this, mX), (0, fX.k)(this, vX, 1)), this.vScale = ((0, fX.k)(this, KX), (0, fX.k)(this, qX, 1)), this.uAng = ((0, fX.k)(this, lX), (0, fX.k)(this, YX, 0)), this.vAng = ((0, fX.k)(this, DX), (0, fX.k)(this, IX, 0)), this.wAng = ((0, fX.k)(this, wX), (0, fX.k)(this, HX, 0)), this.uRotationCenter = ((0, fX.k)(this, sX), (0, fX.k)(this, OX, .5)), this.vRotationCenter = ((0, fX.k)(this, gX), (0, fX.k)(this, EX, .5)), this.wRotationCenter = ((0, fX.k)(this, tX), (0, fX.k)(this, rX, .5)), this.homogeneousRotationInUVTransform = ((0, fX.k)(this, XR), (0, fX.k)(this, RR, !1)), this.inspectableCustomProperties = ((0, fX.k)(this, CR), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new nX.d, this._isBlocking = !0, this.name = RX || "", this.url = RX;
            let uX = !1,
              jX = null,
              SX = !0;
            "object" === typeof aX && null !== aX ? (oX = aX.noMipmap ?? !1, AX = aX.invertY ?? !bX.b, iX = aX.samplingMode ?? XX.TRILINEAR_SAMPLINGMODE, LX = aX.onLoad ?? null, dX = aX.onError ?? null, hX = aX.buffer ?? null, PX = aX.deleteBuffer ?? !1, GX = aX.format, NX = aX.mimeType, eX = aX.loaderOptions, QX = aX.creationFlags, uX = aX.useSRGBBuffer ?? !1, jX = aX.internalTexture ?? null, SX = aX.gammaSpace ?? SX, TX = aX.forcedExtension ?? TX) : oX = !!aX, this._gammaSpace = SX, this._noMipmap = oX, this._invertY = void 0 === AX ? !bX.b : AX, this._initialSamplingMode = iX, this._buffer = hX, this._deleteBuffer = PX, this._mimeType = NX, this._loaderOptions = eX, this._creationFlags = QX, this._useSRGBBuffer = uX, this._forcedExtension = TX, void 0 !== GX && (this._format = GX);
            const zX = this.Bx(),
              WX = this._getEngine();
            if (!WX) return;
            WX.onBeforeTextureInitObservable.notifyObservers(this);
            const ZX = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), LX && LX(), !this.isBlocking && zX && zX.resetCachedMaterial()
              },
              JX = (RX, CX) => {
                this._loadingError = !0, this._errorObject = {
                  message: RX,
                  exception: CX
                }, dX && dX(RX, CX), XX.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !jX) return this._delayedOnLoad = ZX, void(this._delayedOnError = JX);
            if (this._texture = jX ?? this._getFromCache(this.url, oX, iX, this._invertY, uX, this.isCube), this._texture)
              if (this._texture.isReady) cX.c.SetImmediate((() => ZX()));
              else {
                const XX = this._texture.onLoadedObservable.add(ZX);
                this._texture.onErrorObservable.add((RX => {
                  JX(RX.message, RX.exception), this._texture?.onLoadedObservable.remove(XX)
                }))
              }
            else if (zX && zX.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = ZX, this._delayedOnError = JX;
            else {
              try {
                this._texture = WX.createTexture(this.url, oX, this._invertY, zX, iX, ZX, JX, this._buffer, void 0, this._format, this._forcedExtension, NX, eX, QX, uX)
              } catch (pX) {
                throw JX("error loading", pX), pX
              }
              PX && (this._buffer = null)
            }
          }
          updateURL(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              CX = arguments.length > 2 ? arguments[2] : void 0,
              fX = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.Bx().markAllMaterialsAsDirty(1, (XX => XX.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = XX), this.url = XX, this._buffer = RX, this._forcedExtension = fX, this.delayLoadState = 4;
            const aX = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              aX ? aX() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), CX && CX()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const XX = this.Bx();
            if (!XX) return;
            let RX = this.url;
            !RX && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (RX = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(RX, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? cX.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = XX.gG().createTexture(RX, this._noMipmap, this._invertY, XX, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(XX, RX, CX, fX) {
            XX *= this._cachedUScale, RX *= this._cachedVScale, XX -= this.uRotationCenter * this._cachedUScale, RX -= this.vRotationCenter * this._cachedVScale, CX -= this.wRotationCenter, AX.r.TransformCoordinatesFromFloatsToRef(XX, RX, CX, this._rowGenerationMatrix, fX), fX.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, fX.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, fX.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * XX === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * XX, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = AX.b.Zero(), this._rowGenerationMatrix = new AX.b, this._t0 = AX.r.Zero(), this._t1 = AX.r.Zero(), this._t2 = AX.r.Zero()), AX.b.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (AX.b.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, AX.m.Matrix[0]), AX.b.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, AX.m.Matrix[1]), AX.b.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, AX.m.Matrix[2]), AX.b.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, AX.m.Matrix[3]), AX.m.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(AX.m.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(AX.m.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(AX.m.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.QaX(this._t0), this._t2.QaX(this._t0), AX.b.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const RX = this.Bx();
            if (!RX) return this._cachedTextureMatrix;
            const CX = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && CX !== this._cachedIdentity3x2 && RX.markAllMaterialsAsDirty(1, (XX => XX.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const RX = this.Bx();
            if (!RX) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== XX.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === RX.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = AX.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = AX.b.Zero());
            const CX = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case XX.PLANAR_MODE:
                AX.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case XX.PROJECTION_MODE: {
                AX.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const XX = RX.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = XX.updateFlag, XX.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                AX.b.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return CX && RX.markAllMaterialsAsDirty(1, (XX => XX.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const RX = {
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
            return QX.d.Clone((() => new XX(this._texture ? this._texture.url : null, this.Bx(), RX)), this)
          }
          serialize() {
            const RX = this.name;
            XX.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const CX = super.serialize(XX._SerializeInternalTextureUniqueId);
            if (!CX) return null;
            if (XX.SerializeBuffers || XX.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) CX.base64String = this._buffer, CX.name = CX.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const XX = this.mimeType || "image/png";
              CX.base64String = `data:${XX};base64,${(0,PX.l)(this._buffer)}`
            } else(XX.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (CX.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? NX(this) : eX(this));
            return CX.invertY = this._invertY, CX.samplingMode = this.samplingMode, CX._creationFlags = this._creationFlags, CX._useSRGBBuffer = this._useSRGBBuffer, XX._SerializeInternalTextureUniqueId && (CX.internalTextureUniqueId = this._texture?.uniqueId), CX.internalTextureLabel = this._texture?.label, CX.noMipmap = this._noMipmap, this.name = RX, CX
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(RX, CX, fX) {
            if (RX.customType) {
              const XX = dX.c.Instantiate(RX.customType).Parse(RX, CX, fX);
              return RX.samplingMode && XX.updateSamplingMode && XX._samplingMode && XX._samplingMode !== RX.samplingMode && XX.updateSamplingMode(RX.samplingMode), XX
            }
            if (RX.isCube && !RX.isRenderTarget) return XX._CubeTextureParser(RX, CX, fX);
            const aX = void 0 !== RX.internalTextureUniqueId;
            if (!RX.name && !RX.isRenderTarget && !aX) return null;
            let nX;
            if (aX) {
              const XX = CX.gG().getLoadedTexturesCache();
              for (const CX of XX)
                if (CX.uniqueId === RX.internalTextureUniqueId) {
                  nX = CX;
                  break
                }
            }
            const AX = XX => {
              if (XX && XX._texture && (XX._texture._cachedWrapU = null, XX._texture._cachedWrapV = null, XX._texture._cachedWrapR = null), RX.samplingMode) {
                const CX = RX.samplingMode;
                XX && XX.samplingMode !== CX && XX.updateSamplingMode(CX)
              }
              if (XX && RX.animations)
                for (let CX = 0; CX < RX.animations.length; CX++) {
                  const fX = RX.animations[CX],
                    aX = (0, iX.e)("BABYLON.Animation");
                  aX && XX.animations.push(aX.Parse(fX))
                }
              XX && XX._texture && (aX && !nX && XX._texture._setUniqueId(RX.internalTextureUniqueId), XX._texture.label = RX.internalTextureLabel)
            };
            return QX.d.Parse((() => {
              let aX = !0;
              if (RX.noMipmap && (aX = !1), RX.mirrorPlane) {
                const fX = XX._CreateMirror(RX.name, RX.renderTargetSize, CX, aX);
                return fX._waitingRenderList = RX.renderList, fX.mirrorPlane = hX.b.FromArray(RX.mirrorPlane), AX(fX), fX
              }
              if (RX.isRenderTarget && !RX.base64String) {
                let fX = null;
                if (RX.isCube) {
                  if (CX.reflectionProbes)
                    for (let XX = 0; XX < CX.reflectionProbes.length; XX++) {
                      const fX = CX.reflectionProbes[XX];
                      if (fX.name === RX.name) return fX.cubeTexture
                    }
                } else fX = XX._CreateRenderTargetTexture(RX.name, RX.renderTargetSize, CX, aX, RX._creationFlags ?? 0), fX._waitingRenderList = RX.renderList;
                return AX(fX), fX
              }
              if (RX.isVideo) {
                const nX = XX._CreateVideoTexture(fX + (RX.url || RX.name), fX + (RX.src || RX.url), CX, aX, RX.invertY, RX.samplingMode, RX.settings || {});
                return AX(nX), nX
              } {
                let oX;
                if ("string" === typeof RX.base64String && RX.base64String && !nX) {
                  const fX = {
                      buffer: RX.base64String,
                      noMipmap: !aX,
                      invertY: RX.invertY,
                      samplingMode: RX.samplingMode,
                      useSRGBBuffer: RX._useSRGBBuffer ?? !1,
                      creationFlags: RX._creationFlags ?? 0,
                      onLoad: () => {
                        AX(oX)
                      }
                    },
                    nX = RX.base64String,
                    iX = nX.startsWith("data:") ? nX.substring(5) : nX;
                  oX = XX.CreateFromBase64String("", iX, CX, fX), oX.name = RX.name
                } else {
                  let iX;
                  iX = RX.name && (RX.name.indexOf("://") > 0 || RX.name.startsWith("data:")) ? RX.name : fX + RX.name, RX.url && (RX.url.startsWith("data:") || XX.UseSerializedUrlIfAny) && (iX = RX.url);
                  const LX = {
                    noMipmap: !aX,
                    invertY: RX.invertY,
                    samplingMode: RX.samplingMode,
                    useSRGBBuffer: RX._useSRGBBuffer ?? !1,
                    creationFlags: RX._creationFlags ?? 0,
                    onLoad: () => {
                      AX(oX)
                    },
                    internalTexture: nX
                  };
                  oX = new XX(iX, CX, LX)
                }
                return oX
              }
            }), RX, CX)
          }
          static CreateFromBase64String(RX, CX, fX, aX, nX) {
            let AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : XX.TRILINEAR_SAMPLINGMODE;
            return new XX("data:" + CX, fX, aX, nX, AX, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, RX, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(RX, CX, fX) {
            let aX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              nX = arguments.length > 4 ? arguments[4] : void 0,
              AX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              oX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : XX.TRILINEAR_SAMPLINGMODE,
              iX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              LX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              cX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              dX = arguments.length > 10 ? arguments[10] : void 0,
              hX = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== RX.substring(0, 5) && (RX = "data:" + RX), new XX(RX, fX, nX, AX, oX, iX, LX, CX, aX, cX, void 0, void 0, dX, hX)
          }
        }, (() => {
          const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(VX[Symbol.metadata] ?? null) : void 0;
          RX = [(0, aX.H)()], CX = [(0, aX.H)()], GX = [(0, aX.H)()], TX = [(0, aX.H)()], uX = [(0, aX.H)()], jX = [(0, aX.H)()], SX = [(0, aX.H)()], zX = [(0, aX.H)()], WX = [(0, aX.H)()], ZX = [(0, aX.H)()], JX = [(0, aX.H)()], pX = [(0, aX.H)()], BX = [(0, aX.H)()], (0, fX.j)(XX, null, BX, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: XX => "isBlocking" in XX,
              get: XX => XX.isBlocking
            },
            metadata: nX
          }, null, MX), (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: XX => "url" in XX,
              get: XX => XX.url,
              set: (XX, RX) => {
                XX.url = RX
              }
            },
            metadata: nX
          }, UX, FX), (0, fX.j)(null, null, CX, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: XX => "uOffset" in XX,
              get: XX => XX.uOffset,
              set: (XX, RX) => {
                XX.uOffset = RX
              }
            },
            metadata: nX
          }, xX, yX), (0, fX.j)(null, null, GX, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: XX => "vOffset" in XX,
              get: XX => XX.vOffset,
              set: (XX, RX) => {
                XX.vOffset = RX
              }
            },
            metadata: nX
          }, kX, mX), (0, fX.j)(null, null, TX, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: XX => "uScale" in XX,
              get: XX => XX.uScale,
              set: (XX, RX) => {
                XX.uScale = RX
              }
            },
            metadata: nX
          }, vX, KX), (0, fX.j)(null, null, uX, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: XX => "vScale" in XX,
              get: XX => XX.vScale,
              set: (XX, RX) => {
                XX.vScale = RX
              }
            },
            metadata: nX
          }, qX, lX), (0, fX.j)(null, null, jX, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: XX => "uAng" in XX,
              get: XX => XX.uAng,
              set: (XX, RX) => {
                XX.uAng = RX
              }
            },
            metadata: nX
          }, YX, DX), (0, fX.j)(null, null, SX, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: XX => "vAng" in XX,
              get: XX => XX.vAng,
              set: (XX, RX) => {
                XX.vAng = RX
              }
            },
            metadata: nX
          }, IX, wX), (0, fX.j)(null, null, zX, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: XX => "wAng" in XX,
              get: XX => XX.wAng,
              set: (XX, RX) => {
                XX.wAng = RX
              }
            },
            metadata: nX
          }, HX, sX), (0, fX.j)(null, null, WX, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: XX => "uRotationCenter" in XX,
              get: XX => XX.uRotationCenter,
              set: (XX, RX) => {
                XX.uRotationCenter = RX
              }
            },
            metadata: nX
          }, OX, gX), (0, fX.j)(null, null, ZX, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: XX => "vRotationCenter" in XX,
              get: XX => XX.vRotationCenter,
              set: (XX, RX) => {
                XX.vRotationCenter = RX
              }
            },
            metadata: nX
          }, EX, tX), (0, fX.j)(null, null, JX, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: XX => "wRotationCenter" in XX,
              get: XX => XX.wRotationCenter,
              set: (XX, RX) => {
                XX.wRotationCenter = RX
              }
            },
            metadata: nX
          }, rX, XR), (0, fX.j)(null, null, pX, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: XX => "homogeneousRotationInUVTransform" in XX,
              get: XX => XX.homogeneousRotationInUVTransform,
              set: (XX, RX) => {
                XX.homogeneousRotationInUVTransform = RX
              }
            },
            metadata: nX
          }, RR, CR), nX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nX
          })
        })(), XX.SerializeBuffers = !0, XX.ForceSerializeBuffers = !1, XX.OnTextureLoadErrorObservable = new nX.d, XX._SerializeInternalTextureUniqueId = !1, XX._CubeTextureParser = (XX, RX, CX) => {
          throw (0, LX.j)("CubeTexture")
        }, XX._CreateMirror = (XX, RX, CX, fX) => {
          throw (0, LX.j)("MirrorTexture")
        }, XX._CreateRenderTargetTexture = (XX, RX, CX, fX, aX) => {
          throw (0, LX.j)("RenderTargetTexture")
        }, XX.NEAREST_SAMPLINGMODE = 1, XX.NEAREST_NEAREST_MIPLINEAR = 8, XX.BILINEAR_SAMPLINGMODE = 2, XX.LINEAR_LINEAR_MIPNEAREST = 11, XX.TRILINEAR_SAMPLINGMODE = 3, XX.LINEAR_LINEAR_MIPLINEAR = 3, XX.NEAREST_NEAREST_MIPNEAREST = 4, XX.NEAREST_LINEAR_MIPNEAREST = 5, XX.NEAREST_LINEAR_MIPLINEAR = 6, XX.NEAREST_LINEAR = 7, XX.NEAREST_NEAREST = 1, XX.LINEAR_NEAREST_MIPNEAREST = 9, XX.LINEAR_NEAREST_MIPLINEAR = 10, XX.LINEAR_LINEAR = 2, XX.LINEAR_NEAREST = 12, XX.EXPLICIT_MODE = 0, XX.SPHERICAL_MODE = 1, XX.PLANAR_MODE = 2, XX.CUBIC_MODE = 3, XX.PROJECTION_MODE = 4, XX.SKYBOX_MODE = 5, XX.INVCUBIC_MODE = 6, XX.EQUIRECTANGULAR_MODE = 7, XX.FIXED_EQUIRECTANGULAR_MODE = 8, XX.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, XX.CLAMP_ADDRESSMODE = 0, XX.WRAP_ADDRESSMODE = 1, XX.MIRROR_ADDRESSMODE = 2, XX.UseSerializedUrlIfAny = !1, XX
      })(),
      uX = !1;

    function jX() {
      uX || (uX = !0, (0, iX.f)("BABYLON.Texture", TX), QX.d._TextureParser = TX.Parse)
    }
  },
  41986: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    class fX {
      constructor(XX, RX) {
        this.width = XX, this.height = RX
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let XX = 0 | this.width;
        return XX = 397 * XX ^ this.height, XX
      }
      YV(XX) {
        this.width = XX.width, this.height = XX.height
      }
      LXX(XX, RX) {
        return this.width = XX, this.height = RX, this
      }
      set(XX, RX) {
        return this.LXX(XX, RX)
      }
      multiplyByFloats(XX, RX) {
        return new fX(this.width * XX, this.height * RX)
      }
      clone() {
        return new fX(this.width, this.height)
      }
      equals(XX) {
        return !!XX && (this.width === XX.width && this.height === XX.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new fX(0, 0)
      }
      add(XX) {
        return new fX(this.width + XX.width, this.height + XX.height)
      }
      subtract(XX) {
        return new fX(this.width - XX.width, this.height - XX.height)
      }
      scale(XX) {
        return new fX(this.width * XX, this.height * XX)
      }
      static Lerp(XX, RX, CX) {
        const aX = XX.width + (RX.width - XX.width) * CX,
          nX = XX.height + (RX.height - XX.height) * CX;
        return new fX(aX, nX)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);