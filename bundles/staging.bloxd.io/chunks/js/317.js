export const id = 317;
export const ids = [317];
export const modules = {
  43894: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF
    });
    let KF = !1
  },
  43454: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => YF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(40097),
      uF = IF(40071),
      iF = IF(40093),
      bF = IF(40896),
      oF = IF(43478);
    class rF {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(FF) {
        this._wrapU = FF
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(FF) {
        this._wrapV = FF
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(FF) {
        this._texture && (this._texture.isCube = FF)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(FF) {
        this._texture && (this._texture.is3D = FF)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(FF) {
        this._texture && (this._texture.is2DArray = FF)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(FF) {
        return void 0 !== FF?.shareDepth
      }
      constructor(FF) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = oF.b.Zero(), this._cachedBaseSize = oF.b.Zero(), this._initialSamplingMode = 2, this._texture = rF._IsRenderTargetWrapper(FF) ? FF.texture : FF, this._texture && (this._engine = this._texture.gY(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(FF, this._texture, this._texture.generateMipMaps && cF)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var GF, kF = IF(43481),
      QF = IF(43351);
    let YF = (() => {
      var FF;
      let cF, IF, oF, GF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF, aF, qF, PF, TF, dF = rF,
        XF = [],
        yF = [],
        lF = [],
        HF = [],
        OF = [],
        UF = [],
        hF = [],
        mF = [],
        nF = [],
        ZF = [],
        jF = [],
        NF = [],
        wF = [],
        EF = [],
        gF = [],
        WF = [],
        vF = [],
        Fc = [],
        cc = [],
        Ic = [],
        Kc = [],
        sc = [],
        Ac = [],
        uc = [],
        ic = [],
        bc = [],
        oc = [],
        rc = [],
        Gc = [],
        kc = [],
        Qc = [];
      return FF = class extends dF {
        set hasAlpha(FF) {
          this._hasAlpha = FF
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(FF) {
          this._getAlphaFromRGB !== FF && (this._getAlphaFromRGB = FF, this._scene && this._scene.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(FF) {
          this._coordinatesIndex !== FF && (this._coordinatesIndex = FF, this._scene && this._scene.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(FF) {
          this._coordinatesMode !== FF && (this._coordinatesMode = FF, this._scene && this._scene.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(FF) {
          this._wrapU = FF
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(FF) {
          this._wrapV = FF
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(FF) {
          this._texture ? this._texture.isCube = FF : this._isCube = FF
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(FF) {
          this._texture && (this._texture.is3D = FF)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(FF) {
          this._texture && (this._texture.is2DArray = FF)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(FF) {
          if (this._texture) {
            if (this._texture._gammaSpace === FF) return;
            this._texture._gammaSpace = FF
          } else {
            if (this._gammaSpace === FF) return;
            this._gammaSpace = FF
          }
          this.vN()?.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(FF) {
          FF !== this.isRGBD && (this._texture && (this._texture._isRGBD = FF), this.vN()?.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(FF) {
          this._texture && (this._texture._lodGenerationOffset = FF)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(FF) {
          this._texture && (this._texture._lodGenerationScale = FF)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(FF) {
          this._texture && (this._texture._linearSpecularLOD = FF)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(FF) {
          this._texture && (this._texture._irradianceTexture = FF)
        }
        get uid() {
          return this._uid || (this._uid = (0, bF.c)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(FF) {
          this._onDisposeObserver && this.Iw.remove(this._onDisposeObserver), this._onDisposeObserver = this.Iw.add(FF)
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
        constructor(cF) {
          let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, KF.h)(this, XF), (0, KF.h)(this, yF, void 0)), this.name = ((0, KF.h)(this, lF), (0, KF.h)(this, HF, void 0)), this.displayName = ((0, KF.h)(this, OF), (0, KF.h)(this, UF, void 0)), this.metadata = ((0, KF.h)(this, hF), (0, KF.h)(this, mF, null)), this._internalMetadata = (0, KF.h)(this, nF), this.reservedDataStore = null, this._hasAlpha = (0, KF.h)(this, ZF, !1), this._getAlphaFromRGB = ((0, KF.h)(this, jF), (0, KF.h)(this, NF, !1)), this.level = ((0, KF.h)(this, wF), (0, KF.h)(this, EF, 1)), this._coordinatesIndex = ((0, KF.h)(this, gF), (0, KF.h)(this, WF, 0)), this.optimizeUVAllocation = ((0, KF.h)(this, vF), (0, KF.h)(this, Fc, !0)), this._coordinatesMode = ((0, KF.h)(this, cc), (0, KF.h)(this, Ic, 0)), this.wrapR = ((0, KF.h)(this, Kc), (0, KF.h)(this, sc, 1)), this.anisotropicFilteringLevel = ((0, KF.h)(this, Ac), (0, KF.h)(this, uc, FF.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, KF.h)(this, ic), !1), this._gammaSpace = !0, this.invertZ = (0, KF.h)(this, bc, !1), this.lodLevelInAlpha = ((0, KF.h)(this, oc), (0, KF.h)(this, rc, !1)), this._dominantDirection = ((0, KF.h)(this, Gc), null), this.isRenderTarget = (0, KF.h)(this, kc, !1), this._prefiltered = ((0, KF.h)(this, Qc), !1), this._forceSerialize = !1, this.animations = [], this.Iw = new AF.c, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, cF ? FF._IsScene(cF) ? this._scene = cF : this._engine = cF : this._scene = iF.e.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.gY()), this._texture = IF, this._uid = null
        }
        vN() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return uF.e.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return uF.e.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(FF) {}
        get canRescale() {
          return !1
        }
        _getFromCache(FF, cF, IF, KF, sF, AF) {
          const uF = this._getEngine();
          if (!uF) return null;
          const iF = uF._getUseSRGBBuffer(!!sF, cF),
            bF = uF.getLoadedTexturesCache();
          for (let oF = 0; oF < bF.length; oF++) {
            const uF = bF[oF];
            if ((void 0 === sF || iF === uF._useSRGBBuffer) && (void 0 === KF || KF === uF.invertY) && uF.url === FF && uF.generateMipMaps === !cF && (!IF || IF === uF.samplingMode) && (void 0 === AF || AF === uF.isCube)) return uF.incrementReferences(), uF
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
          const FF = this.vN();
          FF && FF.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            bF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const oF = this._getEngine();
          if (!oF) return null;
          const rF = this.getSize();
          let GF = rF.width,
            kF = rF.height;
          0 !== cF && (GF /= Math.pow(2, cF), kF /= Math.pow(2, cF), GF = Math.round(GF), kF = Math.round(kF)), iF = Math.min(GF, iF), bF = Math.min(kF, bF);
          try {
            return this._texture.isCube || this._texture.is2DArray ? oF._readTexturePixels(this._texture, iF, bF, FF, cF, IF, KF, sF, AF, uF) : oF._readTexturePixels(this._texture, iF, bF, -1, cF, IF, KF, sF, AF, uF)
          } catch (QF) {
            return null
          }
        }
        _readPixelsSync() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const AF = this.getSize();
          let uF = AF.width,
            iF = AF.height;
          const bF = this._getEngine();
          if (!bF) return null;
          0 != cF && (uF /= Math.pow(2, cF), iF /= Math.pow(2, cF), uF = Math.round(uF), iF = Math.round(iF));
          try {
            return this._texture.isCube ? bF._readTexturePixelsSync(this._texture, uF, iF, FF, cF, IF, KF, sF) : bF._readTexturePixelsSync(this._texture, uF, iF, -1, cF, IF, KF, sF)
          } catch (oF) {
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
            const FF = this._scene.textures.indexOf(this);
            if (FF >= 0 && this._scene.textures.splice(FF, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const FF = this._parentContainer.textures.indexOf(this);
              FF > -1 && this._parentContainer.textures.splice(FF, 1), this._parentContainer = null
            }
          }
          this.Iw.notifyObservers(this), this.Iw.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !FF) return null;
          const cF = kF.b.Serialize(this);
          return kF.b.AppendSerializedAnimations(this, cF), cF
        }
        static WhenAllReady(FF, cF) {
          let IF = FF.length;
          if (0 !== IF)
            for (let KF = 0; KF < FF.length; KF++) {
              const sF = FF[KF];
              if (sF.isReady()) 0 === --IF && cF();
              else {
                const FF = sF.onLoadObservable;
                FF ? FF.addOnce((() => {
                  0 === --IF && cF()
                })) : 0 === --IF && cF()
              }
            } else cF()
        }
        static _IsScene(FF) {
          return "Scene" === FF.getClassName()
        }
      }, (() => {
        const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(dF[Symbol.metadata] ?? null) : void 0;
        cF = [(0, sF.K)()], IF = [(0, sF.K)()], oF = [(0, sF.K)()], GF = [(0, sF.K)()], QF = [(0, sF.K)("hasAlpha")], YF = [(0, sF.K)("getAlphaFromRGB")], zF = [(0, sF.K)()], BF = [(0, sF.K)("coordinatesIndex")], JF = [(0, sF.K)()], SF = [(0, sF.K)("coordinatesMode")], VF = [(0, sF.K)()], tF = [(0, sF.K)()], RF = [(0, sF.K)()], pF = [(0, sF.K)()], fF = [(0, sF.K)()], MF = [(0, sF.K)()], eF = [(0, sF.K)()], DF = [(0, sF.K)()], LF = [(0, sF.K)()], CF = [(0, sF.K)()], xF = [(0, sF.K)()], aF = [(0, sF.K)()], qF = [(0, sF.K)()], PF = [(0, sF.A)()], TF = [(0, sF.K)()], (0, KF.f)(FF, null, VF, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: FF => "wrapU" in FF,
            get: FF => FF.wrapU
          },
          metadata: AF
        }, null, XF), (0, KF.f)(FF, null, tF, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: FF => "wrapV" in FF,
            get: FF => FF.wrapV
          },
          metadata: AF
        }, null, XF), (0, KF.f)(FF, null, fF, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: FF => "isCube" in FF,
            get: FF => FF.isCube
          },
          metadata: AF
        }, null, XF), (0, KF.f)(FF, null, MF, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: FF => "is3D" in FF,
            get: FF => FF.is3D
          },
          metadata: AF
        }, null, XF), (0, KF.f)(FF, null, eF, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: FF => "is2DArray" in FF,
            get: FF => FF.is2DArray
          },
          metadata: AF
        }, null, XF), (0, KF.f)(FF, null, DF, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: FF => "gammaSpace" in FF,
            get: FF => FF.gammaSpace
          },
          metadata: AF
        }, null, XF), (0, KF.f)(FF, null, xF, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: FF => "lodGenerationOffset" in FF,
            get: FF => FF.lodGenerationOffset
          },
          metadata: AF
        }, null, XF), (0, KF.f)(FF, null, aF, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: FF => "lodGenerationScale" in FF,
            get: FF => FF.lodGenerationScale
          },
          metadata: AF
        }, null, XF), (0, KF.f)(FF, null, qF, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: FF => "linearSpecularLOD" in FF,
            get: FF => FF.linearSpecularLOD
          },
          metadata: AF
        }, null, XF), (0, KF.f)(FF, null, PF, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "irradianceTexture" in FF,
            get: FF => FF.irradianceTexture
          },
          metadata: AF
        }, null, XF), (0, KF.f)(null, null, cF, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: FF => "uniqueId" in FF,
            get: FF => FF.uniqueId,
            set: (FF, cF) => {
              FF.uniqueId = cF
            }
          },
          metadata: AF
        }, yF, lF), (0, KF.f)(null, null, IF, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: FF => "name" in FF,
            get: FF => FF.name,
            set: (FF, cF) => {
              FF.name = cF
            }
          },
          metadata: AF
        }, HF, OF), (0, KF.f)(null, null, oF, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: FF => "displayName" in FF,
            get: FF => FF.displayName,
            set: (FF, cF) => {
              FF.displayName = cF
            }
          },
          metadata: AF
        }, UF, hF), (0, KF.f)(null, null, GF, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: FF => "metadata" in FF,
            get: FF => FF.metadata,
            set: (FF, cF) => {
              FF.metadata = cF
            }
          },
          metadata: AF
        }, mF, nF), (0, KF.f)(null, null, QF, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "_hasAlpha" in FF,
            get: FF => FF._hasAlpha,
            set: (FF, cF) => {
              FF._hasAlpha = cF
            }
          },
          metadata: AF
        }, ZF, jF), (0, KF.f)(null, null, YF, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: FF => "_getAlphaFromRGB" in FF,
            get: FF => FF._getAlphaFromRGB,
            set: (FF, cF) => {
              FF._getAlphaFromRGB = cF
            }
          },
          metadata: AF
        }, NF, wF), (0, KF.f)(null, null, zF, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: FF => "level" in FF,
            get: FF => FF.level,
            set: (FF, cF) => {
              FF.level = cF
            }
          },
          metadata: AF
        }, EF, gF), (0, KF.f)(null, null, BF, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: FF => "_coordinatesIndex" in FF,
            get: FF => FF._coordinatesIndex,
            set: (FF, cF) => {
              FF._coordinatesIndex = cF
            }
          },
          metadata: AF
        }, WF, vF), (0, KF.f)(null, null, JF, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: FF => "optimizeUVAllocation" in FF,
            get: FF => FF.optimizeUVAllocation,
            set: (FF, cF) => {
              FF.optimizeUVAllocation = cF
            }
          },
          metadata: AF
        }, Fc, cc), (0, KF.f)(null, null, SF, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "_coordinatesMode" in FF,
            get: FF => FF._coordinatesMode,
            set: (FF, cF) => {
              FF._coordinatesMode = cF
            }
          },
          metadata: AF
        }, Ic, Kc), (0, KF.f)(null, null, RF, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: FF => "wrapR" in FF,
            get: FF => FF.wrapR,
            set: (FF, cF) => {
              FF.wrapR = cF
            }
          },
          metadata: AF
        }, sc, Ac), (0, KF.f)(null, null, pF, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: FF => "anisotropicFilteringLevel" in FF,
            get: FF => FF.anisotropicFilteringLevel,
            set: (FF, cF) => {
              FF.anisotropicFilteringLevel = cF
            }
          },
          metadata: AF
        }, uc, ic), (0, KF.f)(null, null, LF, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "invertZ" in FF,
            get: FF => FF.invertZ,
            set: (FF, cF) => {
              FF.invertZ = cF
            }
          },
          metadata: AF
        }, bc, oc), (0, KF.f)(null, null, CF, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "lodLevelInAlpha" in FF,
            get: FF => FF.lodLevelInAlpha,
            set: (FF, cF) => {
              FF.lodLevelInAlpha = cF
            }
          },
          metadata: AF
        }, rc, Gc), (0, KF.f)(null, null, TF, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: FF => "isRenderTarget" in FF,
            get: FF => FF.isRenderTarget,
            set: (FF, cF) => {
              FF.isRenderTarget = cF
            }
          },
          metadata: AF
        }, kc, Qc), AF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AF
        })
      })(), FF.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, FF
    })();
    (GF = YF.prototype).forceSphericalPolynomialsRecompute ?? (GF.forceSphericalPolynomialsRecompute = (0, QF.h)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(YF.prototype, "sphericalPolynomial") || Object.defineProperty(YF.prototype, "sphericalPolynomial", (0, QF.e)("BaseTexture", "sphericalPolynomial"))
  },
  43929: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => RF,
      e: () => VF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(40097),
      uF = IF(40071),
      iF = IF(43454),
      bF = IF(40111),
      oF = IF(43351),
      rF = IF(43358),
      GF = IF(43566),
      kF = IF(40762),
      QF = IF(43518);

    function YF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const KF = cF.width,
        sF = cF.height;
      if (FF instanceof Float32Array) {
        let cF = FF.byteLength / FF.BYTES_PER_ELEMENT;
        const IF = new Uint8Array(cF);
        for (; --cF >= 0;) {
          let KF = FF[cF];
          KF < 0 ? KF = 0 : KF > 1 && (KF = 1), IF[cF] = 255 * KF
        }
        FF = IF
      }
      const AF = document.createElement("canvas");
      AF.width = KF, AF.height = sF;
      const uF = AF.getContext("2d");
      if (!uF) return null;
      const iF = uF.createImageData(KF, sF);
      if (iF.data.set(FF), uF.putImageData(iF, 0, 0), IF) {
        const FF = document.createElement("canvas");
        FF.width = KF, FF.height = sF;
        const cF = FF.getContext("2d");
        return cF ? (cF.translate(0, sF), cF.scale(1, -1), cF.drawImage(AF, 0, 0), FF.toDataURL("image/png")) : null
      }
      return AF.toDataURL("image/png")
    }

    function zF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const KF = FF.getInternalTexture();
      if (!KF) return null;
      const sF = FF._readPixelsSync(cF, IF);
      return sF ? YF(sF, FF.getSize(), KF.invertY) : null
    }
    async function BF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const KF = FF.getInternalTexture();
      if (!KF) return null;
      const sF = await FF.readPixels(cF, IF);
      return sF ? YF(sF, FF.getSize(), KF.invertY) : null
    }
    var JF = IF(43894),
      SF = IF(43481);
    let VF = (() => {
        var FF;
        let cF, IF, YF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF = iF.e,
          aF = [],
          qF = [],
          PF = [],
          TF = [],
          dF = [],
          XF = [],
          yF = [],
          lF = [],
          HF = [],
          OF = [],
          UF = [],
          hF = [],
          mF = [],
          nF = [],
          ZF = [],
          jF = [],
          NF = [],
          wF = [],
          EF = [],
          gF = [],
          WF = [],
          vF = [],
          Fc = [],
          cc = [],
          Ic = [];
        return FF = class extends xF {
          static _CreateVideoTexture(cF, IF, KF) {
            arguments.length > 5 && void 0 !== arguments[5] || FF.TRILINEAR_SAMPLINGMODE;
            throw (0, oF.j)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(FF) {
            this._isBlocking = FF
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(cF, IF, sF, uF) {
            let iF, bF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : FF.TRILINEAR_SAMPLINGMODE,
              oF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              GF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              kF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              QF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              YF = arguments.length > 9 ? arguments[9] : void 0,
              zF = arguments.length > 10 ? arguments[10] : void 0,
              BF = arguments.length > 11 ? arguments[11] : void 0,
              SF = arguments.length > 12 ? arguments[12] : void 0,
              VF = arguments.length > 13 ? arguments[13] : void 0;
            super(IF), this.url = ((0, KF.h)(this, aF), (0, KF.h)(this, qF, null)), this.uOffset = ((0, KF.h)(this, PF), (0, KF.h)(this, TF, 0)), this.vOffset = ((0, KF.h)(this, dF), (0, KF.h)(this, XF, 0)), this.uScale = ((0, KF.h)(this, yF), (0, KF.h)(this, lF, 1)), this.vScale = ((0, KF.h)(this, HF), (0, KF.h)(this, OF, 1)), this.uAng = ((0, KF.h)(this, UF), (0, KF.h)(this, hF, 0)), this.vAng = ((0, KF.h)(this, mF), (0, KF.h)(this, nF, 0)), this.wAng = ((0, KF.h)(this, ZF), (0, KF.h)(this, jF, 0)), this.uRotationCenter = ((0, KF.h)(this, NF), (0, KF.h)(this, wF, .5)), this.vRotationCenter = ((0, KF.h)(this, EF), (0, KF.h)(this, gF, .5)), this.wRotationCenter = ((0, KF.h)(this, WF), (0, KF.h)(this, vF, .5)), this.homogeneousRotationInUVTransform = ((0, KF.h)(this, Fc), (0, KF.h)(this, cc, !1)), this.inspectableCustomProperties = ((0, KF.h)(this, Ic), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new AF.c, this._isBlocking = !0, this.name = cF || "", this.url = cF;
            let tF = !1,
              RF = null,
              pF = !0;
            "object" === typeof sF && null !== sF ? (iF = sF.noMipmap ?? !1, uF = sF.invertY ?? !JF.e, bF = sF.samplingMode ?? FF.TRILINEAR_SAMPLINGMODE, oF = sF.onLoad ?? null, GF = sF.onError ?? null, kF = sF.buffer ?? null, QF = sF.deleteBuffer ?? !1, YF = sF.format, zF = sF.mimeType, BF = sF.loaderOptions, SF = sF.creationFlags, tF = sF.useSRGBBuffer ?? !1, RF = sF.internalTexture ?? null, pF = sF.gammaSpace ?? pF, VF = sF.forcedExtension ?? VF) : iF = !!sF, this._gammaSpace = pF, this._noMipmap = iF, this._invertY = void 0 === uF ? !JF.e : uF, this._initialSamplingMode = bF, this._buffer = kF, this._deleteBuffer = QF, this._mimeType = zF, this._loaderOptions = BF, this._creationFlags = SF, this._useSRGBBuffer = tF, this._forcedExtension = VF, void 0 !== YF && (this._format = YF);
            const fF = this.vN(),
              MF = this._getEngine();
            if (!MF) return;
            MF.onBeforeTextureInitObservable.notifyObservers(this);
            const eF = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), oF && oF(), !this.isBlocking && fF && fF.resetCachedMaterial()
              },
              DF = (cF, IF) => {
                this._loadingError = !0, this._errorObject = {
                  message: cF,
                  exception: IF
                }, GF && GF(cF, IF), FF.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !RF) return this._delayedOnLoad = eF, void(this._delayedOnError = DF);
            if (this._texture = RF ?? this._getFromCache(this.url, iF, bF, this._invertY, tF, this.isCube), this._texture)
              if (this._texture.isReady) rF.b.SetImmediate((() => eF()));
              else {
                const FF = this._texture.onLoadedObservable.add(eF);
                this._texture.onErrorObservable.add((cF => {
                  DF(cF.message, cF.exception), this._texture?.onLoadedObservable.remove(FF)
                }))
              }
            else if (fF && fF.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = eF, this._delayedOnError = DF;
            else {
              try {
                this._texture = MF.createTexture(this.url, iF, this._invertY, fF, bF, eF, DF, this._buffer, void 0, this._format, this._forcedExtension, zF, BF, SF, tF)
              } catch (LF) {
                throw DF("error loading", LF), LF
              }
              QF && (this._buffer = null)
            }
          }
          updateURL(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              IF = arguments.length > 2 ? arguments[2] : void 0,
              KF = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.vN().markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = FF), this.url = FF, this._buffer = cF, this._forcedExtension = KF, this.delayLoadState = 4;
            const sF = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              sF ? sF() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), IF && IF()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const FF = this.vN();
            if (!FF) return;
            let cF = this.url;
            !cF && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (cF = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(cF, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? rF.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = FF.gY().createTexture(cF, this._noMipmap, this._invertY, FF, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(FF, cF, IF, KF) {
            FF *= this._cachedUScale, cF *= this._cachedVScale, FF -= this.uRotationCenter * this._cachedUScale, cF -= this.vRotationCenter * this._cachedVScale, IF -= this.wRotationCenter, uF.o.TransformCoordinatesFromFloatsToRef(FF, cF, IF, this._rowGenerationMatrix, KF), KF.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, KF.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, KF.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * FF === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * FF, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = uF.e.Zero(), this._rowGenerationMatrix = new uF.e, this._t0 = uF.o.Zero(), this._t1 = uF.o.Zero(), this._t2 = uF.o.Zero()), uF.e.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (uF.e.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, uF.l.Matrix[0]), uF.e.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, uF.l.Matrix[1]), uF.e.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, uF.l.Matrix[2]), uF.e.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, uF.l.Matrix[3]), uF.l.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(uF.l.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(uF.l.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(uF.l.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.VoF(this._t0), this._t2.VoF(this._t0), uF.e.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const cF = this.vN();
            if (!cF) return this._cachedTextureMatrix;
            const IF = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && IF !== this._cachedIdentity3x2 && cF.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const cF = this.vN();
            if (!cF) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== FF.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === cF.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = uF.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = uF.e.Zero());
            const IF = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case FF.PLANAR_MODE:
                uF.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case FF.PROJECTION_MODE: {
                uF.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const FF = cF.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = FF.updateFlag, FF.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                uF.e.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return IF && cF.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const cF = {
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
            return SF.b.Clone((() => new FF(this._texture ? this._texture.url : null, this.vN(), cF)), this)
          }
          serialize() {
            const cF = this.name;
            FF.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const IF = super.serialize(FF._SerializeInternalTextureUniqueId);
            if (!IF) return null;
            if (FF.SerializeBuffers || FF.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) IF.base64String = this._buffer, IF.name = IF.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const FF = this.mimeType || "image/png";
              IF.base64String = `data:${FF};base64,${(0,QF.k)(this._buffer)}`
            } else(FF.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (IF.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? zF(this) : BF(this));
            return IF.invertY = this._invertY, IF.samplingMode = this.samplingMode, IF._creationFlags = this._creationFlags, IF._useSRGBBuffer = this._useSRGBBuffer, FF._SerializeInternalTextureUniqueId && (IF.internalTextureUniqueId = this._texture?.uniqueId), IF.internalTextureLabel = this._texture?.label, IF.noMipmap = this._noMipmap, this.name = cF, IF
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(cF, IF, KF) {
            if (cF.customType) {
              const FF = GF.b.Instantiate(cF.customType).Parse(cF, IF, KF);
              return cF.samplingMode && FF.updateSamplingMode && FF._samplingMode && FF._samplingMode !== cF.samplingMode && FF.updateSamplingMode(cF.samplingMode), FF
            }
            if (cF.isCube && !cF.isRenderTarget) return FF._CubeTextureParser(cF, IF, KF);
            const sF = void 0 !== cF.internalTextureUniqueId;
            if (!cF.name && !cF.isRenderTarget && !sF) return null;
            let AF;
            if (sF) {
              const FF = IF.gY().getLoadedTexturesCache();
              for (const IF of FF)
                if (IF.uniqueId === cF.internalTextureUniqueId) {
                  AF = IF;
                  break
                }
            }
            const uF = FF => {
              if (FF && FF._texture && (FF._texture._cachedWrapU = null, FF._texture._cachedWrapV = null, FF._texture._cachedWrapR = null), cF.samplingMode) {
                const IF = cF.samplingMode;
                FF && FF.samplingMode !== IF && FF.updateSamplingMode(IF)
              }
              if (FF && cF.animations)
                for (let IF = 0; IF < cF.animations.length; IF++) {
                  const KF = cF.animations[IF],
                    sF = (0, bF.e)("BABYLON.Animation");
                  sF && FF.animations.push(sF.Parse(KF))
                }
              FF && FF._texture && (sF && !AF && FF._texture._setUniqueId(cF.internalTextureUniqueId), FF._texture.label = cF.internalTextureLabel)
            };
            return SF.b.Parse((() => {
              let sF = !0;
              if (cF.noMipmap && (sF = !1), cF.mirrorPlane) {
                const KF = FF._CreateMirror(cF.name, cF.renderTargetSize, IF, sF);
                return KF._waitingRenderList = cF.renderList, KF.mirrorPlane = kF.d.FromArray(cF.mirrorPlane), uF(KF), KF
              }
              if (cF.isRenderTarget && !cF.base64String) {
                let KF = null;
                if (cF.isCube) {
                  if (IF.reflectionProbes)
                    for (let FF = 0; FF < IF.reflectionProbes.length; FF++) {
                      const KF = IF.reflectionProbes[FF];
                      if (KF.name === cF.name) return KF.cubeTexture
                    }
                } else KF = FF._CreateRenderTargetTexture(cF.name, cF.renderTargetSize, IF, sF, cF._creationFlags ?? 0), KF._waitingRenderList = cF.renderList;
                return uF(KF), KF
              }
              if (cF.isVideo) {
                const AF = FF._CreateVideoTexture(KF + (cF.url || cF.name), KF + (cF.src || cF.url), IF, sF, cF.invertY, cF.samplingMode, cF.settings || {});
                return uF(AF), AF
              } {
                let iF;
                if ("string" === typeof cF.base64String && cF.base64String && !AF) {
                  const KF = {
                      buffer: cF.base64String,
                      noMipmap: !sF,
                      invertY: cF.invertY,
                      samplingMode: cF.samplingMode,
                      useSRGBBuffer: cF._useSRGBBuffer ?? !1,
                      creationFlags: cF._creationFlags ?? 0,
                      onLoad: () => {
                        uF(iF)
                      }
                    },
                    AF = cF.base64String,
                    bF = AF.startsWith("data:") ? AF.substring(5) : AF;
                  iF = FF.CreateFromBase64String("", bF, IF, KF), iF.name = cF.name
                } else {
                  let bF;
                  bF = cF.name && (cF.name.indexOf("://") > 0 || cF.name.startsWith("data:")) ? cF.name : KF + cF.name, cF.url && (cF.url.startsWith("data:") || FF.UseSerializedUrlIfAny) && (bF = cF.url);
                  const oF = {
                    noMipmap: !sF,
                    invertY: cF.invertY,
                    samplingMode: cF.samplingMode,
                    useSRGBBuffer: cF._useSRGBBuffer ?? !1,
                    creationFlags: cF._creationFlags ?? 0,
                    onLoad: () => {
                      uF(iF)
                    },
                    internalTexture: AF
                  };
                  iF = new FF(bF, IF, oF)
                }
                return iF
              }
            }), cF, IF)
          }
          static CreateFromBase64String(cF, IF, KF, sF, AF) {
            let uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF.TRILINEAR_SAMPLINGMODE;
            return new FF("data:" + IF, KF, sF, AF, uF, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, cF, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(cF, IF, KF) {
            let sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              AF = arguments.length > 4 ? arguments[4] : void 0,
              uF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              iF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FF.TRILINEAR_SAMPLINGMODE,
              bF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              oF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              rF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              GF = arguments.length > 10 ? arguments[10] : void 0,
              kF = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== cF.substring(0, 5) && (cF = "data:" + cF), new FF(cF, KF, AF, uF, iF, bF, oF, IF, sF, rF, void 0, void 0, GF, kF)
          }
        }, (() => {
          const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(xF[Symbol.metadata] ?? null) : void 0;
          cF = [(0, sF.K)()], IF = [(0, sF.K)()], YF = [(0, sF.K)()], VF = [(0, sF.K)()], tF = [(0, sF.K)()], RF = [(0, sF.K)()], pF = [(0, sF.K)()], fF = [(0, sF.K)()], MF = [(0, sF.K)()], eF = [(0, sF.K)()], DF = [(0, sF.K)()], LF = [(0, sF.K)()], CF = [(0, sF.K)()], (0, KF.f)(FF, null, CF, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: FF => "isBlocking" in FF,
              get: FF => FF.isBlocking
            },
            metadata: AF
          }, null, aF), (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: FF => "url" in FF,
              get: FF => FF.url,
              set: (FF, cF) => {
                FF.url = cF
              }
            },
            metadata: AF
          }, qF, PF), (0, KF.f)(null, null, IF, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "uOffset" in FF,
              get: FF => FF.uOffset,
              set: (FF, cF) => {
                FF.uOffset = cF
              }
            },
            metadata: AF
          }, TF, dF), (0, KF.f)(null, null, YF, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "vOffset" in FF,
              get: FF => FF.vOffset,
              set: (FF, cF) => {
                FF.vOffset = cF
              }
            },
            metadata: AF
          }, XF, yF), (0, KF.f)(null, null, VF, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: FF => "uScale" in FF,
              get: FF => FF.uScale,
              set: (FF, cF) => {
                FF.uScale = cF
              }
            },
            metadata: AF
          }, lF, HF), (0, KF.f)(null, null, tF, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: FF => "vScale" in FF,
              get: FF => FF.vScale,
              set: (FF, cF) => {
                FF.vScale = cF
              }
            },
            metadata: AF
          }, OF, UF), (0, KF.f)(null, null, RF, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: FF => "uAng" in FF,
              get: FF => FF.uAng,
              set: (FF, cF) => {
                FF.uAng = cF
              }
            },
            metadata: AF
          }, hF, mF), (0, KF.f)(null, null, pF, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: FF => "vAng" in FF,
              get: FF => FF.vAng,
              set: (FF, cF) => {
                FF.vAng = cF
              }
            },
            metadata: AF
          }, nF, ZF), (0, KF.f)(null, null, fF, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: FF => "wAng" in FF,
              get: FF => FF.wAng,
              set: (FF, cF) => {
                FF.wAng = cF
              }
            },
            metadata: AF
          }, jF, NF), (0, KF.f)(null, null, MF, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: FF => "uRotationCenter" in FF,
              get: FF => FF.uRotationCenter,
              set: (FF, cF) => {
                FF.uRotationCenter = cF
              }
            },
            metadata: AF
          }, wF, EF), (0, KF.f)(null, null, eF, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: FF => "vRotationCenter" in FF,
              get: FF => FF.vRotationCenter,
              set: (FF, cF) => {
                FF.vRotationCenter = cF
              }
            },
            metadata: AF
          }, gF, WF), (0, KF.f)(null, null, DF, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: FF => "wRotationCenter" in FF,
              get: FF => FF.wRotationCenter,
              set: (FF, cF) => {
                FF.wRotationCenter = cF
              }
            },
            metadata: AF
          }, vF, Fc), (0, KF.f)(null, null, LF, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: FF => "homogeneousRotationInUVTransform" in FF,
              get: FF => FF.homogeneousRotationInUVTransform,
              set: (FF, cF) => {
                FF.homogeneousRotationInUVTransform = cF
              }
            },
            metadata: AF
          }, cc, Ic), AF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AF
          })
        })(), FF.SerializeBuffers = !0, FF.ForceSerializeBuffers = !1, FF.OnTextureLoadErrorObservable = new AF.c, FF._SerializeInternalTextureUniqueId = !1, FF._CubeTextureParser = (FF, cF, IF) => {
          throw (0, oF.j)("CubeTexture")
        }, FF._CreateMirror = (FF, cF, IF, KF) => {
          throw (0, oF.j)("MirrorTexture")
        }, FF._CreateRenderTargetTexture = (FF, cF, IF, KF, sF) => {
          throw (0, oF.j)("RenderTargetTexture")
        }, FF.NEAREST_SAMPLINGMODE = 1, FF.NEAREST_NEAREST_MIPLINEAR = 8, FF.BILINEAR_SAMPLINGMODE = 2, FF.LINEAR_LINEAR_MIPNEAREST = 11, FF.TRILINEAR_SAMPLINGMODE = 3, FF.LINEAR_LINEAR_MIPLINEAR = 3, FF.NEAREST_NEAREST_MIPNEAREST = 4, FF.NEAREST_LINEAR_MIPNEAREST = 5, FF.NEAREST_LINEAR_MIPLINEAR = 6, FF.NEAREST_LINEAR = 7, FF.NEAREST_NEAREST = 1, FF.LINEAR_NEAREST_MIPNEAREST = 9, FF.LINEAR_NEAREST_MIPLINEAR = 10, FF.LINEAR_LINEAR = 2, FF.LINEAR_NEAREST = 12, FF.EXPLICIT_MODE = 0, FF.SPHERICAL_MODE = 1, FF.PLANAR_MODE = 2, FF.CUBIC_MODE = 3, FF.PROJECTION_MODE = 4, FF.SKYBOX_MODE = 5, FF.INVCUBIC_MODE = 6, FF.EQUIRECTANGULAR_MODE = 7, FF.FIXED_EQUIRECTANGULAR_MODE = 8, FF.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, FF.CLAMP_ADDRESSMODE = 0, FF.WRAP_ADDRESSMODE = 1, FF.MIRROR_ADDRESSMODE = 2, FF.UseSerializedUrlIfAny = !1, FF
      })(),
      tF = !1;

    function RF() {
      tF || (tF = !0, (0, bF.i)("BABYLON.Texture", VF), SF.b._TextureParser = VF.Parse)
    }
  },
  43478: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    class KF {
      constructor(FF, cF) {
        this.width = FF, this.height = cF
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let FF = 0 | this.width;
        return FF = 397 * FF ^ this.height, FF
      }
      vy(FF) {
        this.width = FF.width, this.height = FF.height
      }
      gIF(FF, cF) {
        return this.width = FF, this.height = cF, this
      }
      set(FF, cF) {
        return this.gIF(FF, cF)
      }
      multiplyByFloats(FF, cF) {
        return new KF(this.width * FF, this.height * cF)
      }
      clone() {
        return new KF(this.width, this.height)
      }
      equals(FF) {
        return !!FF && (this.width === FF.width && this.height === FF.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new KF(0, 0)
      }
      add(FF) {
        return new KF(this.width + FF.width, this.height + FF.height)
      }
      subtract(FF) {
        return new KF(this.width - FF.width, this.height - FF.height)
      }
      scale(FF) {
        return new KF(this.width * FF, this.height * FF)
      }
      static Lerp(FF, cF, IF) {
        const sF = FF.width + (cF.width - FF.width) * IF,
          AF = FF.height + (cF.height - FF.height) * IF;
        return new KF(sF, AF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);