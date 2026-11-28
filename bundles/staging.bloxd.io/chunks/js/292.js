export const id = 292;
export const ids = [292];
export const modules = {
  42397: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    let eJ = !1
  },
  41946: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => CJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(38612),
      WJ = cJ(38579),
      PJ = cJ(38604),
      xJ = cJ(39407),
      FJ = cJ(41963);
    class iJ {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(JJ) {
        this._wrapU = JJ
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(JJ) {
        this._wrapV = JJ
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(JJ) {
        this._texture && (this._texture.isCube = JJ)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(JJ) {
        this._texture && (this._texture.is3D = JJ)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(JJ) {
        this._texture && (this._texture.is2DArray = JJ)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(JJ) {
        return void 0 !== JJ?.shareDepth
      }
      constructor(JJ) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = FJ.e.Zero(), this._cachedBaseSize = FJ.e.Zero(), this._initialSamplingMode = 2, this._texture = iJ._IsRenderTargetWrapper(JJ) ? JJ.texture : JJ, this._texture && (this._engine = this._texture.TC(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(JJ, this._texture, this._texture.generateMipMaps && ZJ)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var hJ, SJ = cJ(41968),
      RJ = cJ(41835);
    let CJ = (() => {
      var JJ;
      let ZJ, cJ, FJ, hJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ, HJ, aJ, vJ, zJ, QJ, VJ, GJ, kJ, dJ = iJ,
        MJ = [],
        YJ = [],
        uJ = [],
        OJ = [],
        KJ = [],
        lJ = [],
        NJ = [],
        yJ = [],
        DJ = [],
        BJ = [],
        rJ = [],
        mJ = [],
        fJ = [],
        XJ = [],
        UJ = [],
        TJ = [],
        oJ = [],
        JZ = [],
        ZZ = [],
        cZ = [],
        eZ = [],
        sZ = [],
        nZ = [],
        WZ = [],
        PZ = [],
        xZ = [],
        FZ = [],
        iZ = [],
        hZ = [],
        SZ = [],
        RZ = [];
      return JJ = class extends dJ {
        set hasAlpha(JJ) {
          this._hasAlpha = JJ
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(JJ) {
          this._getAlphaFromRGB !== JJ && (this._getAlphaFromRGB = JJ, this._scene && this._scene.markAllMaterialsAsDirty(1, (JJ => JJ.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(JJ) {
          this._coordinatesIndex !== JJ && (this._coordinatesIndex = JJ, this._scene && this._scene.markAllMaterialsAsDirty(1, (JJ => JJ.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(JJ) {
          this._coordinatesMode !== JJ && (this._coordinatesMode = JJ, this._scene && this._scene.markAllMaterialsAsDirty(1, (JJ => JJ.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(JJ) {
          this._wrapU = JJ
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(JJ) {
          this._wrapV = JJ
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(JJ) {
          this._texture ? this._texture.isCube = JJ : this._isCube = JJ
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(JJ) {
          this._texture && (this._texture.is3D = JJ)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(JJ) {
          this._texture && (this._texture.is2DArray = JJ)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(JJ) {
          if (this._texture) {
            if (this._texture._gammaSpace === JJ) return;
            this._texture._gammaSpace = JJ
          } else {
            if (this._gammaSpace === JJ) return;
            this._gammaSpace = JJ
          }
          this.rM()?.markAllMaterialsAsDirty(1, (JJ => JJ.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(JJ) {
          JJ !== this.isRGBD && (this._texture && (this._texture._isRGBD = JJ), this.rM()?.markAllMaterialsAsDirty(1, (JJ => JJ.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(JJ) {
          this._texture && (this._texture._lodGenerationOffset = JJ)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(JJ) {
          this._texture && (this._texture._lodGenerationScale = JJ)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(JJ) {
          this._texture && (this._texture._linearSpecularLOD = JJ)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(JJ) {
          this._texture && (this._texture._irradianceTexture = JJ)
        }
        get uid() {
          return this._uid || (this._uid = (0, xJ.c)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(JJ) {
          this._onDisposeObserver && this.XM.remove(this._onDisposeObserver), this._onDisposeObserver = this.XM.add(JJ)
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
        constructor(ZJ) {
          let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, eJ.i)(this, MJ), (0, eJ.i)(this, YJ, void 0)), this.name = ((0, eJ.i)(this, uJ), (0, eJ.i)(this, OJ, void 0)), this.displayName = ((0, eJ.i)(this, KJ), (0, eJ.i)(this, lJ, void 0)), this.metadata = ((0, eJ.i)(this, NJ), (0, eJ.i)(this, yJ, null)), this._internalMetadata = (0, eJ.i)(this, DJ), this.reservedDataStore = null, this._hasAlpha = (0, eJ.i)(this, BJ, !1), this._getAlphaFromRGB = ((0, eJ.i)(this, rJ), (0, eJ.i)(this, mJ, !1)), this.level = ((0, eJ.i)(this, fJ), (0, eJ.i)(this, XJ, 1)), this._coordinatesIndex = ((0, eJ.i)(this, UJ), (0, eJ.i)(this, TJ, 0)), this.optimizeUVAllocation = ((0, eJ.i)(this, oJ), (0, eJ.i)(this, JZ, !0)), this._coordinatesMode = ((0, eJ.i)(this, ZZ), (0, eJ.i)(this, cZ, 0)), this.wrapR = ((0, eJ.i)(this, eZ), (0, eJ.i)(this, sZ, 1)), this.anisotropicFilteringLevel = ((0, eJ.i)(this, nZ), (0, eJ.i)(this, WZ, JJ.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, eJ.i)(this, PZ), !1), this._gammaSpace = !0, this.invertZ = (0, eJ.i)(this, xZ, !1), this.lodLevelInAlpha = ((0, eJ.i)(this, FZ), (0, eJ.i)(this, iZ, !1)), this._dominantDirection = ((0, eJ.i)(this, hZ), null), this.isRenderTarget = (0, eJ.i)(this, SZ, !1), this._prefiltered = ((0, eJ.i)(this, RZ), !1), this._forceSerialize = !1, this.animations = [], this.XM = new nJ.e, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, ZJ ? JJ._IsScene(ZJ) ? this._scene = ZJ : this._engine = ZJ : this._scene = PJ.d.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.TC()), this._texture = cJ, this._uid = null
        }
        rM() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return WJ.e.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return WJ.e.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(JJ) {}
        get canRescale() {
          return !1
        }
        _getFromCache(JJ, ZJ, cJ, eJ, sJ, nJ) {
          const WJ = this._getEngine();
          if (!WJ) return null;
          const PJ = WJ._getUseSRGBBuffer(!!sJ, ZJ),
            xJ = WJ.getLoadedTexturesCache();
          for (let FJ = 0; FJ < xJ.length; FJ++) {
            const WJ = xJ[FJ];
            if ((void 0 === sJ || PJ === WJ._useSRGBBuffer) && (void 0 === eJ || eJ === WJ.invertY) && WJ.url === JJ && WJ.generateMipMaps === !ZJ && (!cJ || cJ === WJ.samplingMode) && (void 0 === nJ || nJ === WJ.isCube)) return WJ.incrementReferences(), WJ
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
          const JJ = this.rM();
          JJ && JJ.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            xJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const FJ = this._getEngine();
          if (!FJ) return null;
          const iJ = this.getSize();
          let hJ = iJ.width,
            SJ = iJ.height;
          0 !== ZJ && (hJ /= Math.pow(2, ZJ), SJ /= Math.pow(2, ZJ), hJ = Math.round(hJ), SJ = Math.round(SJ)), PJ = Math.min(hJ, PJ), xJ = Math.min(SJ, xJ);
          try {
            return this._texture.isCube || this._texture.is2DArray ? FJ._readTexturePixels(this._texture, PJ, xJ, JJ, ZJ, cJ, eJ, sJ, nJ, WJ) : FJ._readTexturePixels(this._texture, PJ, xJ, -1, ZJ, cJ, eJ, sJ, nJ, WJ)
          } catch (RJ) {
            return null
          }
        }
        _readPixelsSync() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const nJ = this.getSize();
          let WJ = nJ.width,
            PJ = nJ.height;
          const xJ = this._getEngine();
          if (!xJ) return null;
          0 != ZJ && (WJ /= Math.pow(2, ZJ), PJ /= Math.pow(2, ZJ), WJ = Math.round(WJ), PJ = Math.round(PJ));
          try {
            return this._texture.isCube ? xJ._readTexturePixelsSync(this._texture, WJ, PJ, JJ, ZJ, cJ, eJ, sJ) : xJ._readTexturePixelsSync(this._texture, WJ, PJ, -1, ZJ, cJ, eJ, sJ)
          } catch (FJ) {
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
            const JJ = this._scene.textures.indexOf(this);
            if (JJ >= 0 && this._scene.textures.splice(JJ, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const JJ = this._parentContainer.textures.indexOf(this);
              JJ > -1 && this._parentContainer.textures.splice(JJ, 1), this._parentContainer = null
            }
          }
          this.XM.notifyObservers(this), this.XM.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !JJ) return null;
          const ZJ = SJ.e.Serialize(this);
          return SJ.e.AppendSerializedAnimations(this, ZJ), ZJ
        }
        static WhenAllReady(JJ, ZJ) {
          let cJ = JJ.length;
          if (0 !== cJ)
            for (let eJ = 0; eJ < JJ.length; eJ++) {
              const sJ = JJ[eJ];
              if (sJ.isReady()) 0 === --cJ && ZJ();
              else {
                const JJ = sJ.onLoadObservable;
                JJ ? JJ.addOnce((() => {
                  0 === --cJ && ZJ()
                })) : 0 === --cJ && ZJ()
              }
            } else ZJ()
        }
        static _IsScene(JJ) {
          return "Scene" === JJ.getClassName()
        }
      }, (() => {
        const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(dJ[Symbol.metadata] ?? null) : void 0;
        ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], FJ = [(0, sJ.I)()], hJ = [(0, sJ.I)()], RJ = [(0, sJ.I)("hasAlpha")], CJ = [(0, sJ.I)("getAlphaFromRGB")], tJ = [(0, sJ.I)()], gJ = [(0, sJ.I)("coordinatesIndex")], pJ = [(0, sJ.I)()], qJ = [(0, sJ.I)("coordinatesMode")], jJ = [(0, sJ.I)()], IJ = [(0, sJ.I)()], wJ = [(0, sJ.I)()], LJ = [(0, sJ.I)()], AJ = [(0, sJ.I)()], bJ = [(0, sJ.I)()], EJ = [(0, sJ.I)()], HJ = [(0, sJ.I)()], aJ = [(0, sJ.I)()], vJ = [(0, sJ.I)()], zJ = [(0, sJ.I)()], QJ = [(0, sJ.I)()], VJ = [(0, sJ.I)()], GJ = [(0, sJ.A)()], kJ = [(0, sJ.I)()], (0, eJ.h)(JJ, null, jJ, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wrapU" in JJ,
            get: JJ => JJ.wrapU
          },
          metadata: nJ
        }, null, MJ), (0, eJ.h)(JJ, null, IJ, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wrapV" in JJ,
            get: JJ => JJ.wrapV
          },
          metadata: nJ
        }, null, MJ), (0, eJ.h)(JJ, null, AJ, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isCube" in JJ,
            get: JJ => JJ.isCube
          },
          metadata: nJ
        }, null, MJ), (0, eJ.h)(JJ, null, bJ, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: JJ => "is3D" in JJ,
            get: JJ => JJ.is3D
          },
          metadata: nJ
        }, null, MJ), (0, eJ.h)(JJ, null, EJ, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: JJ => "is2DArray" in JJ,
            get: JJ => JJ.is2DArray
          },
          metadata: nJ
        }, null, MJ), (0, eJ.h)(JJ, null, HJ, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: JJ => "gammaSpace" in JJ,
            get: JJ => JJ.gammaSpace
          },
          metadata: nJ
        }, null, MJ), (0, eJ.h)(JJ, null, zJ, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: JJ => "lodGenerationOffset" in JJ,
            get: JJ => JJ.lodGenerationOffset
          },
          metadata: nJ
        }, null, MJ), (0, eJ.h)(JJ, null, QJ, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: JJ => "lodGenerationScale" in JJ,
            get: JJ => JJ.lodGenerationScale
          },
          metadata: nJ
        }, null, MJ), (0, eJ.h)(JJ, null, VJ, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: JJ => "linearSpecularLOD" in JJ,
            get: JJ => JJ.linearSpecularLOD
          },
          metadata: nJ
        }, null, MJ), (0, eJ.h)(JJ, null, GJ, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "irradianceTexture" in JJ,
            get: JJ => JJ.irradianceTexture
          },
          metadata: nJ
        }, null, MJ), (0, eJ.h)(null, null, ZJ, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: JJ => "uniqueId" in JJ,
            get: JJ => JJ.uniqueId,
            set: (JJ, ZJ) => {
              JJ.uniqueId = ZJ
            }
          },
          metadata: nJ
        }, YJ, uJ), (0, eJ.h)(null, null, cJ, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: JJ => "name" in JJ,
            get: JJ => JJ.name,
            set: (JJ, ZJ) => {
              JJ.name = ZJ
            }
          },
          metadata: nJ
        }, OJ, KJ), (0, eJ.h)(null, null, FJ, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: JJ => "displayName" in JJ,
            get: JJ => JJ.displayName,
            set: (JJ, ZJ) => {
              JJ.displayName = ZJ
            }
          },
          metadata: nJ
        }, lJ, NJ), (0, eJ.h)(null, null, hJ, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: JJ => "metadata" in JJ,
            get: JJ => JJ.metadata,
            set: (JJ, ZJ) => {
              JJ.metadata = ZJ
            }
          },
          metadata: nJ
        }, yJ, DJ), (0, eJ.h)(null, null, RJ, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_hasAlpha" in JJ,
            get: JJ => JJ._hasAlpha,
            set: (JJ, ZJ) => {
              JJ._hasAlpha = ZJ
            }
          },
          metadata: nJ
        }, BJ, rJ), (0, eJ.h)(null, null, CJ, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_getAlphaFromRGB" in JJ,
            get: JJ => JJ._getAlphaFromRGB,
            set: (JJ, ZJ) => {
              JJ._getAlphaFromRGB = ZJ
            }
          },
          metadata: nJ
        }, mJ, fJ), (0, eJ.h)(null, null, tJ, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: JJ => "level" in JJ,
            get: JJ => JJ.level,
            set: (JJ, ZJ) => {
              JJ.level = ZJ
            }
          },
          metadata: nJ
        }, XJ, UJ), (0, eJ.h)(null, null, gJ, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_coordinatesIndex" in JJ,
            get: JJ => JJ._coordinatesIndex,
            set: (JJ, ZJ) => {
              JJ._coordinatesIndex = ZJ
            }
          },
          metadata: nJ
        }, TJ, oJ), (0, eJ.h)(null, null, pJ, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: JJ => "optimizeUVAllocation" in JJ,
            get: JJ => JJ.optimizeUVAllocation,
            set: (JJ, ZJ) => {
              JJ.optimizeUVAllocation = ZJ
            }
          },
          metadata: nJ
        }, JZ, ZZ), (0, eJ.h)(null, null, qJ, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_coordinatesMode" in JJ,
            get: JJ => JJ._coordinatesMode,
            set: (JJ, ZJ) => {
              JJ._coordinatesMode = ZJ
            }
          },
          metadata: nJ
        }, cZ, eZ), (0, eJ.h)(null, null, wJ, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wrapR" in JJ,
            get: JJ => JJ.wrapR,
            set: (JJ, ZJ) => {
              JJ.wrapR = ZJ
            }
          },
          metadata: nJ
        }, sZ, nZ), (0, eJ.h)(null, null, LJ, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: JJ => "anisotropicFilteringLevel" in JJ,
            get: JJ => JJ.anisotropicFilteringLevel,
            set: (JJ, ZJ) => {
              JJ.anisotropicFilteringLevel = ZJ
            }
          },
          metadata: nJ
        }, WZ, PZ), (0, eJ.h)(null, null, aJ, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: JJ => "invertZ" in JJ,
            get: JJ => JJ.invertZ,
            set: (JJ, ZJ) => {
              JJ.invertZ = ZJ
            }
          },
          metadata: nJ
        }, xZ, FZ), (0, eJ.h)(null, null, vJ, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: JJ => "lodLevelInAlpha" in JJ,
            get: JJ => JJ.lodLevelInAlpha,
            set: (JJ, ZJ) => {
              JJ.lodLevelInAlpha = ZJ
            }
          },
          metadata: nJ
        }, iZ, hZ), (0, eJ.h)(null, null, kJ, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isRenderTarget" in JJ,
            get: JJ => JJ.isRenderTarget,
            set: (JJ, ZJ) => {
              JJ.isRenderTarget = ZJ
            }
          },
          metadata: nJ
        }, SZ, RZ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nJ
        })
      })(), JJ.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, JJ
    })();
    (hJ = CJ.prototype).forceSphericalPolynomialsRecompute ?? (hJ.forceSphericalPolynomialsRecompute = (0, RJ.g)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(CJ.prototype, "sphericalPolynomial") || Object.defineProperty(CJ.prototype, "sphericalPolynomial", (0, RJ.f)("BaseTexture", "sphericalPolynomial"))
  },
  42449: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => wJ,
      f: () => jJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(38612),
      WJ = cJ(38579),
      PJ = cJ(41946),
      xJ = cJ(38627),
      FJ = cJ(41835),
      iJ = cJ(41849),
      hJ = cJ(42051),
      SJ = cJ(39268),
      RJ = cJ(42008);

    function CJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const eJ = ZJ.width,
        sJ = ZJ.height;
      if (JJ instanceof Float32Array) {
        let ZJ = JJ.byteLength / JJ.BYTES_PER_ELEMENT;
        const cJ = new Uint8Array(ZJ);
        for (; --ZJ >= 0;) {
          let eJ = JJ[ZJ];
          eJ < 0 ? eJ = 0 : eJ > 1 && (eJ = 1), cJ[ZJ] = 255 * eJ
        }
        JJ = cJ
      }
      const nJ = document.createElement("canvas");
      nJ.width = eJ, nJ.height = sJ;
      const WJ = nJ.getContext("2d");
      if (!WJ) return null;
      const PJ = WJ.createImageData(eJ, sJ);
      if (PJ.data.set(JJ), WJ.putImageData(PJ, 0, 0), cJ) {
        const JJ = document.createElement("canvas");
        JJ.width = eJ, JJ.height = sJ;
        const ZJ = JJ.getContext("2d");
        return ZJ ? (ZJ.translate(0, sJ), ZJ.scale(1, -1), ZJ.drawImage(nJ, 0, 0), JJ.toDataURL("image/png")) : null
      }
      return nJ.toDataURL("image/png")
    }

    function tJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const eJ = JJ.getInternalTexture();
      if (!eJ) return null;
      const sJ = JJ._readPixelsSync(ZJ, cJ);
      return sJ ? CJ(sJ, JJ.getSize(), eJ.invertY) : null
    }
    async function gJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const eJ = JJ.getInternalTexture();
      if (!eJ) return null;
      const sJ = await JJ.readPixels(ZJ, cJ);
      return sJ ? CJ(sJ, JJ.getSize(), eJ.invertY) : null
    }
    var pJ = cJ(42397),
      qJ = cJ(41968);
    let jJ = (() => {
        var JJ;
        let ZJ, cJ, CJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ, HJ, aJ, vJ, zJ = PJ.c,
          QJ = [],
          VJ = [],
          GJ = [],
          kJ = [],
          dJ = [],
          MJ = [],
          YJ = [],
          uJ = [],
          OJ = [],
          KJ = [],
          lJ = [],
          NJ = [],
          yJ = [],
          DJ = [],
          BJ = [],
          rJ = [],
          mJ = [],
          fJ = [],
          XJ = [],
          UJ = [],
          TJ = [],
          oJ = [],
          JZ = [],
          ZZ = [],
          cZ = [];
        return JJ = class extends zJ {
          static _CreateVideoTexture(ZJ, cJ, eJ) {
            arguments.length > 5 && void 0 !== arguments[5] || JJ.TRILINEAR_SAMPLINGMODE;
            throw (0, FJ.h)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(JJ) {
            this._isBlocking = JJ
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(ZJ, cJ, sJ, WJ) {
            let PJ, xJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : JJ.TRILINEAR_SAMPLINGMODE,
              FJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              hJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              SJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              RJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              CJ = arguments.length > 9 ? arguments[9] : void 0,
              tJ = arguments.length > 10 ? arguments[10] : void 0,
              gJ = arguments.length > 11 ? arguments[11] : void 0,
              qJ = arguments.length > 12 ? arguments[12] : void 0,
              jJ = arguments.length > 13 ? arguments[13] : void 0;
            super(cJ), this.url = ((0, eJ.i)(this, QJ), (0, eJ.i)(this, VJ, null)), this.uOffset = ((0, eJ.i)(this, GJ), (0, eJ.i)(this, kJ, 0)), this.vOffset = ((0, eJ.i)(this, dJ), (0, eJ.i)(this, MJ, 0)), this.uScale = ((0, eJ.i)(this, YJ), (0, eJ.i)(this, uJ, 1)), this.vScale = ((0, eJ.i)(this, OJ), (0, eJ.i)(this, KJ, 1)), this.uAng = ((0, eJ.i)(this, lJ), (0, eJ.i)(this, NJ, 0)), this.vAng = ((0, eJ.i)(this, yJ), (0, eJ.i)(this, DJ, 0)), this.wAng = ((0, eJ.i)(this, BJ), (0, eJ.i)(this, rJ, 0)), this.uRotationCenter = ((0, eJ.i)(this, mJ), (0, eJ.i)(this, fJ, .5)), this.vRotationCenter = ((0, eJ.i)(this, XJ), (0, eJ.i)(this, UJ, .5)), this.wRotationCenter = ((0, eJ.i)(this, TJ), (0, eJ.i)(this, oJ, .5)), this.homogeneousRotationInUVTransform = ((0, eJ.i)(this, JZ), (0, eJ.i)(this, ZZ, !1)), this.inspectableCustomProperties = ((0, eJ.i)(this, cZ), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new nJ.e, this._isBlocking = !0, this.name = ZJ || "", this.url = ZJ;
            let IJ = !1,
              wJ = null,
              LJ = !0;
            "object" === typeof sJ && null !== sJ ? (PJ = sJ.noMipmap ?? !1, WJ = sJ.invertY ?? !pJ.e, xJ = sJ.samplingMode ?? JJ.TRILINEAR_SAMPLINGMODE, FJ = sJ.onLoad ?? null, hJ = sJ.onError ?? null, SJ = sJ.buffer ?? null, RJ = sJ.deleteBuffer ?? !1, CJ = sJ.format, tJ = sJ.mimeType, gJ = sJ.loaderOptions, qJ = sJ.creationFlags, IJ = sJ.useSRGBBuffer ?? !1, wJ = sJ.internalTexture ?? null, LJ = sJ.gammaSpace ?? LJ, jJ = sJ.forcedExtension ?? jJ) : PJ = !!sJ, this._gammaSpace = LJ, this._noMipmap = PJ, this._invertY = void 0 === WJ ? !pJ.e : WJ, this._initialSamplingMode = xJ, this._buffer = SJ, this._deleteBuffer = RJ, this._mimeType = tJ, this._loaderOptions = gJ, this._creationFlags = qJ, this._useSRGBBuffer = IJ, this._forcedExtension = jJ, void 0 !== CJ && (this._format = CJ);
            const AJ = this.rM(),
              bJ = this._getEngine();
            if (!bJ) return;
            bJ.onBeforeTextureInitObservable.notifyObservers(this);
            const EJ = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), FJ && FJ(), !this.isBlocking && AJ && AJ.resetCachedMaterial()
              },
              HJ = (ZJ, cJ) => {
                this._loadingError = !0, this._errorObject = {
                  message: ZJ,
                  exception: cJ
                }, hJ && hJ(ZJ, cJ), JJ.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !wJ) return this._delayedOnLoad = EJ, void(this._delayedOnError = HJ);
            if (this._texture = wJ ?? this._getFromCache(this.url, PJ, xJ, this._invertY, IJ, this.isCube), this._texture)
              if (this._texture.isReady) iJ.c.SetImmediate((() => EJ()));
              else {
                const JJ = this._texture.onLoadedObservable.add(EJ);
                this._texture.onErrorObservable.add((ZJ => {
                  HJ(ZJ.message, ZJ.exception), this._texture?.onLoadedObservable.remove(JJ)
                }))
              }
            else if (AJ && AJ.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = EJ, this._delayedOnError = HJ;
            else {
              try {
                this._texture = bJ.createTexture(this.url, PJ, this._invertY, AJ, xJ, EJ, HJ, this._buffer, void 0, this._format, this._forcedExtension, tJ, gJ, qJ, IJ)
              } catch (aJ) {
                throw HJ("error loading", aJ), aJ
              }
              RJ && (this._buffer = null)
            }
          }
          updateURL(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              cJ = arguments.length > 2 ? arguments[2] : void 0,
              eJ = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.rM().markAllMaterialsAsDirty(1, (JJ => JJ.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = JJ), this.url = JJ, this._buffer = ZJ, this._forcedExtension = eJ, this.delayLoadState = 4;
            const sJ = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              sJ ? sJ() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), cJ && cJ()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const JJ = this.rM();
            if (!JJ) return;
            let ZJ = this.url;
            !ZJ && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (ZJ = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(ZJ, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? iJ.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = JJ.TC().createTexture(ZJ, this._noMipmap, this._invertY, JJ, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(JJ, ZJ, cJ, eJ) {
            JJ *= this._cachedUScale, ZJ *= this._cachedVScale, JJ -= this.uRotationCenter * this._cachedUScale, ZJ -= this.vRotationCenter * this._cachedVScale, cJ -= this.wRotationCenter, WJ.o.TransformCoordinatesFromFloatsToRef(JJ, ZJ, cJ, this._rowGenerationMatrix, eJ), eJ.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, eJ.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, eJ.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * JJ === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * JJ, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = WJ.e.Zero(), this._rowGenerationMatrix = new WJ.e, this._t0 = WJ.o.Zero(), this._t1 = WJ.o.Zero(), this._t2 = WJ.o.Zero()), WJ.e.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (WJ.e.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, WJ.k.Matrix[0]), WJ.e.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, WJ.k.Matrix[1]), WJ.e.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, WJ.k.Matrix[2]), WJ.e.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, WJ.k.Matrix[3]), WJ.k.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(WJ.k.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(WJ.k.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(WJ.k.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.VsJ(this._t0), this._t2.VsJ(this._t0), WJ.e.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const ZJ = this.rM();
            if (!ZJ) return this._cachedTextureMatrix;
            const cJ = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && cJ !== this._cachedIdentity3x2 && ZJ.markAllMaterialsAsDirty(1, (JJ => JJ.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const ZJ = this.rM();
            if (!ZJ) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== JJ.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === ZJ.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = WJ.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = WJ.e.Zero());
            const cJ = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case JJ.PLANAR_MODE:
                WJ.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case JJ.PROJECTION_MODE: {
                WJ.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const JJ = ZJ.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = JJ.updateFlag, JJ.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                WJ.e.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return cJ && ZJ.markAllMaterialsAsDirty(1, (JJ => JJ.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const ZJ = {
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
            return qJ.e.Clone((() => new JJ(this._texture ? this._texture.url : null, this.rM(), ZJ)), this)
          }
          serialize() {
            const ZJ = this.name;
            JJ.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const cJ = super.serialize(JJ._SerializeInternalTextureUniqueId);
            if (!cJ) return null;
            if (JJ.SerializeBuffers || JJ.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) cJ.base64String = this._buffer, cJ.name = cJ.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const JJ = this.mimeType || "image/png";
              cJ.base64String = `data:${JJ};base64,${(0,RJ.k)(this._buffer)}`
            } else(JJ.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (cJ.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? tJ(this) : gJ(this));
            return cJ.invertY = this._invertY, cJ.samplingMode = this.samplingMode, cJ._creationFlags = this._creationFlags, cJ._useSRGBBuffer = this._useSRGBBuffer, JJ._SerializeInternalTextureUniqueId && (cJ.internalTextureUniqueId = this._texture?.uniqueId), cJ.internalTextureLabel = this._texture?.label, cJ.noMipmap = this._noMipmap, this.name = ZJ, cJ
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(ZJ, cJ, eJ) {
            if (ZJ.customType) {
              const JJ = hJ.b.Instantiate(ZJ.customType).Parse(ZJ, cJ, eJ);
              return ZJ.samplingMode && JJ.updateSamplingMode && JJ._samplingMode && JJ._samplingMode !== ZJ.samplingMode && JJ.updateSamplingMode(ZJ.samplingMode), JJ
            }
            if (ZJ.isCube && !ZJ.isRenderTarget) return JJ._CubeTextureParser(ZJ, cJ, eJ);
            const sJ = void 0 !== ZJ.internalTextureUniqueId;
            if (!ZJ.name && !ZJ.isRenderTarget && !sJ) return null;
            let nJ;
            if (sJ) {
              const JJ = cJ.TC().getLoadedTexturesCache();
              for (const cJ of JJ)
                if (cJ.uniqueId === ZJ.internalTextureUniqueId) {
                  nJ = cJ;
                  break
                }
            }
            const WJ = JJ => {
              if (JJ && JJ._texture && (JJ._texture._cachedWrapU = null, JJ._texture._cachedWrapV = null, JJ._texture._cachedWrapR = null), ZJ.samplingMode) {
                const cJ = ZJ.samplingMode;
                JJ && JJ.samplingMode !== cJ && JJ.updateSamplingMode(cJ)
              }
              if (JJ && ZJ.animations)
                for (let cJ = 0; cJ < ZJ.animations.length; cJ++) {
                  const eJ = ZJ.animations[cJ],
                    sJ = (0, xJ.b)("BABYLON.Animation");
                  sJ && JJ.animations.push(sJ.Parse(eJ))
                }
              JJ && JJ._texture && (sJ && !nJ && JJ._texture._setUniqueId(ZJ.internalTextureUniqueId), JJ._texture.label = ZJ.internalTextureLabel)
            };
            return qJ.e.Parse((() => {
              let sJ = !0;
              if (ZJ.noMipmap && (sJ = !1), ZJ.mirrorPlane) {
                const eJ = JJ._CreateMirror(ZJ.name, ZJ.renderTargetSize, cJ, sJ);
                return eJ._waitingRenderList = ZJ.renderList, eJ.mirrorPlane = SJ.c.FromArray(ZJ.mirrorPlane), WJ(eJ), eJ
              }
              if (ZJ.isRenderTarget && !ZJ.base64String) {
                let eJ = null;
                if (ZJ.isCube) {
                  if (cJ.reflectionProbes)
                    for (let JJ = 0; JJ < cJ.reflectionProbes.length; JJ++) {
                      const eJ = cJ.reflectionProbes[JJ];
                      if (eJ.name === ZJ.name) return eJ.cubeTexture
                    }
                } else eJ = JJ._CreateRenderTargetTexture(ZJ.name, ZJ.renderTargetSize, cJ, sJ, ZJ._creationFlags ?? 0), eJ._waitingRenderList = ZJ.renderList;
                return WJ(eJ), eJ
              }
              if (ZJ.isVideo) {
                const nJ = JJ._CreateVideoTexture(eJ + (ZJ.url || ZJ.name), eJ + (ZJ.src || ZJ.url), cJ, sJ, ZJ.invertY, ZJ.samplingMode, ZJ.settings || {});
                return WJ(nJ), nJ
              } {
                let PJ;
                if ("string" === typeof ZJ.base64String && ZJ.base64String && !nJ) {
                  const eJ = {
                      buffer: ZJ.base64String,
                      noMipmap: !sJ,
                      invertY: ZJ.invertY,
                      samplingMode: ZJ.samplingMode,
                      useSRGBBuffer: ZJ._useSRGBBuffer ?? !1,
                      creationFlags: ZJ._creationFlags ?? 0,
                      onLoad: () => {
                        WJ(PJ)
                      }
                    },
                    nJ = ZJ.base64String,
                    xJ = nJ.startsWith("data:") ? nJ.substring(5) : nJ;
                  PJ = JJ.CreateFromBase64String("", xJ, cJ, eJ), PJ.name = ZJ.name
                } else {
                  let xJ;
                  xJ = ZJ.name && (ZJ.name.indexOf("://") > 0 || ZJ.name.startsWith("data:")) ? ZJ.name : eJ + ZJ.name, ZJ.url && (ZJ.url.startsWith("data:") || JJ.UseSerializedUrlIfAny) && (xJ = ZJ.url);
                  const FJ = {
                    noMipmap: !sJ,
                    invertY: ZJ.invertY,
                    samplingMode: ZJ.samplingMode,
                    useSRGBBuffer: ZJ._useSRGBBuffer ?? !1,
                    creationFlags: ZJ._creationFlags ?? 0,
                    onLoad: () => {
                      WJ(PJ)
                    },
                    internalTexture: nJ
                  };
                  PJ = new JJ(xJ, cJ, FJ)
                }
                return PJ
              }
            }), ZJ, cJ)
          }
          static CreateFromBase64String(ZJ, cJ, eJ, sJ, nJ) {
            let WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : JJ.TRILINEAR_SAMPLINGMODE;
            return new JJ("data:" + cJ, eJ, sJ, nJ, WJ, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, ZJ, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(ZJ, cJ, eJ) {
            let sJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              nJ = arguments.length > 4 ? arguments[4] : void 0,
              WJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              PJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : JJ.TRILINEAR_SAMPLINGMODE,
              xJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              FJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              iJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              hJ = arguments.length > 10 ? arguments[10] : void 0,
              SJ = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== ZJ.substring(0, 5) && (ZJ = "data:" + ZJ), new JJ(ZJ, eJ, nJ, WJ, PJ, xJ, FJ, cJ, sJ, iJ, void 0, void 0, hJ, SJ)
          }
        }, (() => {
          const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(zJ[Symbol.metadata] ?? null) : void 0;
          ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], CJ = [(0, sJ.I)()], jJ = [(0, sJ.I)()], IJ = [(0, sJ.I)()], wJ = [(0, sJ.I)()], LJ = [(0, sJ.I)()], AJ = [(0, sJ.I)()], bJ = [(0, sJ.I)()], EJ = [(0, sJ.I)()], HJ = [(0, sJ.I)()], aJ = [(0, sJ.I)()], vJ = [(0, sJ.I)()], (0, eJ.h)(JJ, null, vJ, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: JJ => "isBlocking" in JJ,
              get: JJ => JJ.isBlocking
            },
            metadata: nJ
          }, null, QJ), (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: JJ => "url" in JJ,
              get: JJ => JJ.url,
              set: (JJ, ZJ) => {
                JJ.url = ZJ
              }
            },
            metadata: nJ
          }, VJ, GJ), (0, eJ.h)(null, null, cJ, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: JJ => "uOffset" in JJ,
              get: JJ => JJ.uOffset,
              set: (JJ, ZJ) => {
                JJ.uOffset = ZJ
              }
            },
            metadata: nJ
          }, kJ, dJ), (0, eJ.h)(null, null, CJ, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: JJ => "vOffset" in JJ,
              get: JJ => JJ.vOffset,
              set: (JJ, ZJ) => {
                JJ.vOffset = ZJ
              }
            },
            metadata: nJ
          }, MJ, YJ), (0, eJ.h)(null, null, jJ, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: JJ => "uScale" in JJ,
              get: JJ => JJ.uScale,
              set: (JJ, ZJ) => {
                JJ.uScale = ZJ
              }
            },
            metadata: nJ
          }, uJ, OJ), (0, eJ.h)(null, null, IJ, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: JJ => "vScale" in JJ,
              get: JJ => JJ.vScale,
              set: (JJ, ZJ) => {
                JJ.vScale = ZJ
              }
            },
            metadata: nJ
          }, KJ, lJ), (0, eJ.h)(null, null, wJ, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: JJ => "uAng" in JJ,
              get: JJ => JJ.uAng,
              set: (JJ, ZJ) => {
                JJ.uAng = ZJ
              }
            },
            metadata: nJ
          }, NJ, yJ), (0, eJ.h)(null, null, LJ, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: JJ => "vAng" in JJ,
              get: JJ => JJ.vAng,
              set: (JJ, ZJ) => {
                JJ.vAng = ZJ
              }
            },
            metadata: nJ
          }, DJ, BJ), (0, eJ.h)(null, null, AJ, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: JJ => "wAng" in JJ,
              get: JJ => JJ.wAng,
              set: (JJ, ZJ) => {
                JJ.wAng = ZJ
              }
            },
            metadata: nJ
          }, rJ, mJ), (0, eJ.h)(null, null, bJ, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: JJ => "uRotationCenter" in JJ,
              get: JJ => JJ.uRotationCenter,
              set: (JJ, ZJ) => {
                JJ.uRotationCenter = ZJ
              }
            },
            metadata: nJ
          }, fJ, XJ), (0, eJ.h)(null, null, EJ, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: JJ => "vRotationCenter" in JJ,
              get: JJ => JJ.vRotationCenter,
              set: (JJ, ZJ) => {
                JJ.vRotationCenter = ZJ
              }
            },
            metadata: nJ
          }, UJ, TJ), (0, eJ.h)(null, null, HJ, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: JJ => "wRotationCenter" in JJ,
              get: JJ => JJ.wRotationCenter,
              set: (JJ, ZJ) => {
                JJ.wRotationCenter = ZJ
              }
            },
            metadata: nJ
          }, oJ, JZ), (0, eJ.h)(null, null, aJ, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: JJ => "homogeneousRotationInUVTransform" in JJ,
              get: JJ => JJ.homogeneousRotationInUVTransform,
              set: (JJ, ZJ) => {
                JJ.homogeneousRotationInUVTransform = ZJ
              }
            },
            metadata: nJ
          }, ZZ, cZ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nJ
          })
        })(), JJ.SerializeBuffers = !0, JJ.ForceSerializeBuffers = !1, JJ.OnTextureLoadErrorObservable = new nJ.e, JJ._SerializeInternalTextureUniqueId = !1, JJ._CubeTextureParser = (JJ, ZJ, cJ) => {
          throw (0, FJ.h)("CubeTexture")
        }, JJ._CreateMirror = (JJ, ZJ, cJ, eJ) => {
          throw (0, FJ.h)("MirrorTexture")
        }, JJ._CreateRenderTargetTexture = (JJ, ZJ, cJ, eJ, sJ) => {
          throw (0, FJ.h)("RenderTargetTexture")
        }, JJ.NEAREST_SAMPLINGMODE = 1, JJ.NEAREST_NEAREST_MIPLINEAR = 8, JJ.BILINEAR_SAMPLINGMODE = 2, JJ.LINEAR_LINEAR_MIPNEAREST = 11, JJ.TRILINEAR_SAMPLINGMODE = 3, JJ.LINEAR_LINEAR_MIPLINEAR = 3, JJ.NEAREST_NEAREST_MIPNEAREST = 4, JJ.NEAREST_LINEAR_MIPNEAREST = 5, JJ.NEAREST_LINEAR_MIPLINEAR = 6, JJ.NEAREST_LINEAR = 7, JJ.NEAREST_NEAREST = 1, JJ.LINEAR_NEAREST_MIPNEAREST = 9, JJ.LINEAR_NEAREST_MIPLINEAR = 10, JJ.LINEAR_LINEAR = 2, JJ.LINEAR_NEAREST = 12, JJ.EXPLICIT_MODE = 0, JJ.SPHERICAL_MODE = 1, JJ.PLANAR_MODE = 2, JJ.CUBIC_MODE = 3, JJ.PROJECTION_MODE = 4, JJ.SKYBOX_MODE = 5, JJ.INVCUBIC_MODE = 6, JJ.EQUIRECTANGULAR_MODE = 7, JJ.FIXED_EQUIRECTANGULAR_MODE = 8, JJ.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, JJ.CLAMP_ADDRESSMODE = 0, JJ.WRAP_ADDRESSMODE = 1, JJ.MIRROR_ADDRESSMODE = 2, JJ.UseSerializedUrlIfAny = !1, JJ
      })(),
      IJ = !1;

    function wJ() {
      IJ || (IJ = !0, (0, xJ.f)("BABYLON.Texture", jJ), qJ.e._TextureParser = jJ.Parse)
    }
  },
  41963: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    class eJ {
      constructor(JJ, ZJ) {
        this.width = JJ, this.height = ZJ
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let JJ = 0 | this.width;
        return JJ = 397 * JJ ^ this.height, JJ
      }
      yV(JJ) {
        this.width = JJ.width, this.height = JJ.height
      }
      VJJ(JJ, ZJ) {
        return this.width = JJ, this.height = ZJ, this
      }
      set(JJ, ZJ) {
        return this.VJJ(JJ, ZJ)
      }
      multiplyByFloats(JJ, ZJ) {
        return new eJ(this.width * JJ, this.height * ZJ)
      }
      clone() {
        return new eJ(this.width, this.height)
      }
      equals(JJ) {
        return !!JJ && (this.width === JJ.width && this.height === JJ.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new eJ(0, 0)
      }
      add(JJ) {
        return new eJ(this.width + JJ.width, this.height + JJ.height)
      }
      subtract(JJ) {
        return new eJ(this.width - JJ.width, this.height - JJ.height)
      }
      scale(JJ) {
        return new eJ(this.width * JJ, this.height * JJ)
      }
      static Lerp(JJ, ZJ, cJ) {
        const sJ = JJ.width + (ZJ.width - JJ.width) * cJ,
          nJ = JJ.height + (ZJ.height - JJ.height) * cJ;
        return new eJ(sJ, nJ)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);