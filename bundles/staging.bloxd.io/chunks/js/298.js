export const id = 298;
export const ids = [298];
export const modules = {
  42964: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    let oC = !1
  },
  42521: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => QC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(39174),
      AC = lC(39144),
      KC = lC(39165),
      LC = lC(40003),
      vC = lC(42552);
    class bC {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(CC) {
        this._wrapU = CC
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(CC) {
        this._wrapV = CC
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(CC) {
        this._texture && (this._texture.isCube = CC)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(CC) {
        this._texture && (this._texture.is3D = CC)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(CC) {
        this._texture && (this._texture.is2DArray = CC)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(CC) {
        return void 0 !== CC?.shareDepth
      }
      constructor(CC) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = vC.b.Zero(), this._cachedBaseSize = vC.b.Zero(), this._initialSamplingMode = 2, this._texture = bC._IsRenderTargetWrapper(CC) ? CC.texture : CC, this._texture && (this._engine = this._texture.eQ(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(CC, this._texture, this._texture.generateMipMaps && DC)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var cC, hC = lC(42557),
      kC = lC(42405);
    let QC = (() => {
      var CC;
      let DC, lC, vC, cC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC, TC, dC, MC, IC = bC,
        eC = [],
        qC = [],
        tC = [],
        FC = [],
        JC = [],
        OC = [],
        VC = [],
        HC = [],
        WC = [],
        mC = [],
        fC = [],
        GC = [],
        gC = [],
        zC = [],
        YC = [],
        NC = [],
        pC = [],
        CD = [],
        DD = [],
        lD = [],
        oD = [],
        aD = [],
        PD = [],
        AD = [],
        KD = [],
        LD = [],
        vD = [],
        bD = [],
        cD = [],
        hD = [],
        kD = [];
      return CC = class extends IC {
        set hasAlpha(CC) {
          this._hasAlpha = CC
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(CC) {
          this._getAlphaFromRGB !== CC && (this._getAlphaFromRGB = CC, this._scene && this._scene.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(CC) {
          this._coordinatesIndex !== CC && (this._coordinatesIndex = CC, this._scene && this._scene.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(CC) {
          this._coordinatesMode !== CC && (this._coordinatesMode = CC, this._scene && this._scene.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(CC) {
          this._wrapU = CC
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(CC) {
          this._wrapV = CC
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(CC) {
          this._texture ? this._texture.isCube = CC : this._isCube = CC
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(CC) {
          this._texture && (this._texture.is3D = CC)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(CC) {
          this._texture && (this._texture.is2DArray = CC)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(CC) {
          if (this._texture) {
            if (this._texture._gammaSpace === CC) return;
            this._texture._gammaSpace = CC
          } else {
            if (this._gammaSpace === CC) return;
            this._gammaSpace = CC
          }
          this.YV()?.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(CC) {
          CC !== this.isRGBD && (this._texture && (this._texture._isRGBD = CC), this.YV()?.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(CC) {
          this._texture && (this._texture._lodGenerationOffset = CC)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(CC) {
          this._texture && (this._texture._lodGenerationScale = CC)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(CC) {
          this._texture && (this._texture._linearSpecularLOD = CC)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(CC) {
          this._texture && (this._texture._irradianceTexture = CC)
        }
        get uid() {
          return this._uid || (this._uid = (0, LC.e)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(CC) {
          this._onDisposeObserver && this.DH.remove(this._onDisposeObserver), this._onDisposeObserver = this.DH.add(CC)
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
        constructor(DC) {
          let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, oC.k)(this, eC), (0, oC.k)(this, qC, void 0)), this.name = ((0, oC.k)(this, tC), (0, oC.k)(this, FC, void 0)), this.displayName = ((0, oC.k)(this, JC), (0, oC.k)(this, OC, void 0)), this.metadata = ((0, oC.k)(this, VC), (0, oC.k)(this, HC, null)), this._internalMetadata = (0, oC.k)(this, WC), this.reservedDataStore = null, this._hasAlpha = (0, oC.k)(this, mC, !1), this._getAlphaFromRGB = ((0, oC.k)(this, fC), (0, oC.k)(this, GC, !1)), this.level = ((0, oC.k)(this, gC), (0, oC.k)(this, zC, 1)), this._coordinatesIndex = ((0, oC.k)(this, YC), (0, oC.k)(this, NC, 0)), this.optimizeUVAllocation = ((0, oC.k)(this, pC), (0, oC.k)(this, CD, !0)), this._coordinatesMode = ((0, oC.k)(this, DD), (0, oC.k)(this, lD, 0)), this.wrapR = ((0, oC.k)(this, oD), (0, oC.k)(this, aD, 1)), this.anisotropicFilteringLevel = ((0, oC.k)(this, PD), (0, oC.k)(this, AD, CC.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, oC.k)(this, KD), !1), this._gammaSpace = !0, this.invertZ = (0, oC.k)(this, LD, !1), this.lodLevelInAlpha = ((0, oC.k)(this, vD), (0, oC.k)(this, bD, !1)), this._dominantDirection = ((0, oC.k)(this, cD), null), this.isRenderTarget = (0, oC.k)(this, hD, !1), this._prefiltered = ((0, oC.k)(this, kD), !1), this._forceSerialize = !1, this.animations = [], this.DH = new PC.c, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, DC ? CC._IsScene(DC) ? this._scene = DC : this._engine = DC : this._scene = KC.b.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.eQ()), this._texture = lC, this._uid = null
        }
        YV() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return AC.d.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return AC.d.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(CC) {}
        get canRescale() {
          return !1
        }
        _getFromCache(CC, DC, lC, oC, aC, PC) {
          const AC = this._getEngine();
          if (!AC) return null;
          const KC = AC._getUseSRGBBuffer(!!aC, DC),
            LC = AC.getLoadedTexturesCache();
          for (let vC = 0; vC < LC.length; vC++) {
            const AC = LC[vC];
            if ((void 0 === aC || KC === AC._useSRGBBuffer) && (void 0 === oC || oC === AC.invertY) && AC.url === CC && AC.generateMipMaps === !DC && (!lC || lC === AC.samplingMode) && (void 0 === PC || PC === AC.isCube)) return AC.incrementReferences(), AC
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
          const CC = this.YV();
          CC && CC.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            LC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const vC = this._getEngine();
          if (!vC) return null;
          const bC = this.getSize();
          let cC = bC.width,
            hC = bC.height;
          0 !== DC && (cC /= Math.pow(2, DC), hC /= Math.pow(2, DC), cC = Math.round(cC), hC = Math.round(hC)), KC = Math.min(cC, KC), LC = Math.min(hC, LC);
          try {
            return this._texture.isCube || this._texture.is2DArray ? vC._readTexturePixels(this._texture, KC, LC, CC, DC, lC, oC, aC, PC, AC) : vC._readTexturePixels(this._texture, KC, LC, -1, DC, lC, oC, aC, PC, AC)
          } catch (kC) {
            return null
          }
        }
        _readPixelsSync() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const PC = this.getSize();
          let AC = PC.width,
            KC = PC.height;
          const LC = this._getEngine();
          if (!LC) return null;
          0 != DC && (AC /= Math.pow(2, DC), KC /= Math.pow(2, DC), AC = Math.round(AC), KC = Math.round(KC));
          try {
            return this._texture.isCube ? LC._readTexturePixelsSync(this._texture, AC, KC, CC, DC, lC, oC, aC) : LC._readTexturePixelsSync(this._texture, AC, KC, -1, DC, lC, oC, aC)
          } catch (vC) {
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
            const CC = this._scene.textures.indexOf(this);
            if (CC >= 0 && this._scene.textures.splice(CC, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const CC = this._parentContainer.textures.indexOf(this);
              CC > -1 && this._parentContainer.textures.splice(CC, 1), this._parentContainer = null
            }
          }
          this.DH.notifyObservers(this), this.DH.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !CC) return null;
          const DC = hC.e.Serialize(this);
          return hC.e.AppendSerializedAnimations(this, DC), DC
        }
        static WhenAllReady(CC, DC) {
          let lC = CC.length;
          if (0 !== lC)
            for (let oC = 0; oC < CC.length; oC++) {
              const aC = CC[oC];
              if (aC.isReady()) 0 === --lC && DC();
              else {
                const CC = aC.onLoadObservable;
                CC ? CC.addOnce((() => {
                  0 === --lC && DC()
                })) : 0 === --lC && DC()
              }
            } else DC()
        }
        static _IsScene(CC) {
          return "Scene" === CC.getClassName()
        }
      }, (() => {
        const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(IC[Symbol.metadata] ?? null) : void 0;
        DC = [(0, aC.J)()], lC = [(0, aC.J)()], vC = [(0, aC.J)()], cC = [(0, aC.J)()], kC = [(0, aC.J)("hasAlpha")], QC = [(0, aC.J)("getAlphaFromRGB")], rC = [(0, aC.J)()], yC = [(0, aC.J)("coordinatesIndex")], iC = [(0, aC.J)()], XC = [(0, aC.J)("coordinatesMode")], RC = [(0, aC.J)()], EC = [(0, aC.J)()], xC = [(0, aC.J)()], nC = [(0, aC.J)()], wC = [(0, aC.J)()], uC = [(0, aC.J)()], jC = [(0, aC.J)()], SC = [(0, aC.J)()], BC = [(0, aC.J)()], sC = [(0, aC.J)()], ZC = [(0, aC.J)()], UC = [(0, aC.J)()], TC = [(0, aC.J)()], dC = [(0, aC.z)()], MC = [(0, aC.J)()], (0, oC.g)(CC, null, RC, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: CC => "wrapU" in CC,
            get: CC => CC.wrapU
          },
          metadata: PC
        }, null, eC), (0, oC.g)(CC, null, EC, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: CC => "wrapV" in CC,
            get: CC => CC.wrapV
          },
          metadata: PC
        }, null, eC), (0, oC.g)(CC, null, wC, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: CC => "isCube" in CC,
            get: CC => CC.isCube
          },
          metadata: PC
        }, null, eC), (0, oC.g)(CC, null, uC, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: CC => "is3D" in CC,
            get: CC => CC.is3D
          },
          metadata: PC
        }, null, eC), (0, oC.g)(CC, null, jC, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: CC => "is2DArray" in CC,
            get: CC => CC.is2DArray
          },
          metadata: PC
        }, null, eC), (0, oC.g)(CC, null, SC, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: CC => "gammaSpace" in CC,
            get: CC => CC.gammaSpace
          },
          metadata: PC
        }, null, eC), (0, oC.g)(CC, null, ZC, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: CC => "lodGenerationOffset" in CC,
            get: CC => CC.lodGenerationOffset
          },
          metadata: PC
        }, null, eC), (0, oC.g)(CC, null, UC, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: CC => "lodGenerationScale" in CC,
            get: CC => CC.lodGenerationScale
          },
          metadata: PC
        }, null, eC), (0, oC.g)(CC, null, TC, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: CC => "linearSpecularLOD" in CC,
            get: CC => CC.linearSpecularLOD
          },
          metadata: PC
        }, null, eC), (0, oC.g)(CC, null, dC, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "irradianceTexture" in CC,
            get: CC => CC.irradianceTexture
          },
          metadata: PC
        }, null, eC), (0, oC.g)(null, null, DC, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: CC => "uniqueId" in CC,
            get: CC => CC.uniqueId,
            set: (CC, DC) => {
              CC.uniqueId = DC
            }
          },
          metadata: PC
        }, qC, tC), (0, oC.g)(null, null, lC, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: CC => "name" in CC,
            get: CC => CC.name,
            set: (CC, DC) => {
              CC.name = DC
            }
          },
          metadata: PC
        }, FC, JC), (0, oC.g)(null, null, vC, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: CC => "displayName" in CC,
            get: CC => CC.displayName,
            set: (CC, DC) => {
              CC.displayName = DC
            }
          },
          metadata: PC
        }, OC, VC), (0, oC.g)(null, null, cC, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: CC => "metadata" in CC,
            get: CC => CC.metadata,
            set: (CC, DC) => {
              CC.metadata = DC
            }
          },
          metadata: PC
        }, HC, WC), (0, oC.g)(null, null, kC, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: CC => "_hasAlpha" in CC,
            get: CC => CC._hasAlpha,
            set: (CC, DC) => {
              CC._hasAlpha = DC
            }
          },
          metadata: PC
        }, mC, fC), (0, oC.g)(null, null, QC, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: CC => "_getAlphaFromRGB" in CC,
            get: CC => CC._getAlphaFromRGB,
            set: (CC, DC) => {
              CC._getAlphaFromRGB = DC
            }
          },
          metadata: PC
        }, GC, gC), (0, oC.g)(null, null, rC, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: CC => "level" in CC,
            get: CC => CC.level,
            set: (CC, DC) => {
              CC.level = DC
            }
          },
          metadata: PC
        }, zC, YC), (0, oC.g)(null, null, yC, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: CC => "_coordinatesIndex" in CC,
            get: CC => CC._coordinatesIndex,
            set: (CC, DC) => {
              CC._coordinatesIndex = DC
            }
          },
          metadata: PC
        }, NC, pC), (0, oC.g)(null, null, iC, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: CC => "optimizeUVAllocation" in CC,
            get: CC => CC.optimizeUVAllocation,
            set: (CC, DC) => {
              CC.optimizeUVAllocation = DC
            }
          },
          metadata: PC
        }, CD, DD), (0, oC.g)(null, null, XC, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: CC => "_coordinatesMode" in CC,
            get: CC => CC._coordinatesMode,
            set: (CC, DC) => {
              CC._coordinatesMode = DC
            }
          },
          metadata: PC
        }, lD, oD), (0, oC.g)(null, null, xC, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: CC => "wrapR" in CC,
            get: CC => CC.wrapR,
            set: (CC, DC) => {
              CC.wrapR = DC
            }
          },
          metadata: PC
        }, aD, PD), (0, oC.g)(null, null, nC, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: CC => "anisotropicFilteringLevel" in CC,
            get: CC => CC.anisotropicFilteringLevel,
            set: (CC, DC) => {
              CC.anisotropicFilteringLevel = DC
            }
          },
          metadata: PC
        }, AD, KD), (0, oC.g)(null, null, BC, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: CC => "invertZ" in CC,
            get: CC => CC.invertZ,
            set: (CC, DC) => {
              CC.invertZ = DC
            }
          },
          metadata: PC
        }, LD, vD), (0, oC.g)(null, null, sC, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: CC => "lodLevelInAlpha" in CC,
            get: CC => CC.lodLevelInAlpha,
            set: (CC, DC) => {
              CC.lodLevelInAlpha = DC
            }
          },
          metadata: PC
        }, bD, cD), (0, oC.g)(null, null, MC, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: CC => "isRenderTarget" in CC,
            get: CC => CC.isRenderTarget,
            set: (CC, DC) => {
              CC.isRenderTarget = DC
            }
          },
          metadata: PC
        }, hD, kD), PC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: PC
        })
      })(), CC.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, CC
    })();
    (cC = QC.prototype).forceSphericalPolynomialsRecompute ?? (cC.forceSphericalPolynomialsRecompute = (0, kC.i)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(QC.prototype, "sphericalPolynomial") || Object.defineProperty(QC.prototype, "sphericalPolynomial", (0, kC.h)("BaseTexture", "sphericalPolynomial"))
  },
  43006: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => xC,
      c: () => RC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(39174),
      AC = lC(39144),
      KC = lC(42521),
      LC = lC(39182),
      vC = lC(42405),
      bC = lC(42417),
      cC = lC(42660),
      hC = lC(39854),
      kC = lC(42605);

    function QC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const oC = DC.width,
        aC = DC.height;
      if (CC instanceof Float32Array) {
        let DC = CC.byteLength / CC.BYTES_PER_ELEMENT;
        const lC = new Uint8Array(DC);
        for (; --DC >= 0;) {
          let oC = CC[DC];
          oC < 0 ? oC = 0 : oC > 1 && (oC = 1), lC[DC] = 255 * oC
        }
        CC = lC
      }
      const PC = document.createElement("canvas");
      PC.width = oC, PC.height = aC;
      const AC = PC.getContext("2d");
      if (!AC) return null;
      const KC = AC.createImageData(oC, aC);
      if (KC.data.set(CC), AC.putImageData(KC, 0, 0), lC) {
        const CC = document.createElement("canvas");
        CC.width = oC, CC.height = aC;
        const DC = CC.getContext("2d");
        return DC ? (DC.translate(0, aC), DC.scale(1, -1), DC.drawImage(PC, 0, 0), CC.toDataURL("image/png")) : null
      }
      return PC.toDataURL("image/png")
    }

    function rC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const oC = CC.getInternalTexture();
      if (!oC) return null;
      const aC = CC._readPixelsSync(DC, lC);
      return aC ? QC(aC, CC.getSize(), oC.invertY) : null
    }
    async function yC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const oC = CC.getInternalTexture();
      if (!oC) return null;
      const aC = await CC.readPixels(DC, lC);
      return aC ? QC(aC, CC.getSize(), oC.invertY) : null
    }
    var iC = lC(42964),
      XC = lC(42557);
    let RC = (() => {
        var CC;
        let DC, lC, QC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC = KC.b,
          UC = [],
          TC = [],
          dC = [],
          MC = [],
          IC = [],
          eC = [],
          qC = [],
          tC = [],
          FC = [],
          JC = [],
          OC = [],
          VC = [],
          HC = [],
          WC = [],
          mC = [],
          fC = [],
          GC = [],
          gC = [],
          zC = [],
          YC = [],
          NC = [],
          pC = [],
          CD = [],
          DD = [],
          lD = [];
        return CC = class extends ZC {
          static _CreateVideoTexture(DC, lC, oC) {
            arguments.length > 5 && void 0 !== arguments[5] || CC.TRILINEAR_SAMPLINGMODE;
            throw (0, vC.l)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(CC) {
            this._isBlocking = CC
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(DC, lC, aC, AC) {
            let KC, LC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CC.TRILINEAR_SAMPLINGMODE,
              vC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              cC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              hC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              kC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              QC = arguments.length > 9 ? arguments[9] : void 0,
              rC = arguments.length > 10 ? arguments[10] : void 0,
              yC = arguments.length > 11 ? arguments[11] : void 0,
              XC = arguments.length > 12 ? arguments[12] : void 0,
              RC = arguments.length > 13 ? arguments[13] : void 0;
            super(lC), this.url = ((0, oC.k)(this, UC), (0, oC.k)(this, TC, null)), this.uOffset = ((0, oC.k)(this, dC), (0, oC.k)(this, MC, 0)), this.vOffset = ((0, oC.k)(this, IC), (0, oC.k)(this, eC, 0)), this.uScale = ((0, oC.k)(this, qC), (0, oC.k)(this, tC, 1)), this.vScale = ((0, oC.k)(this, FC), (0, oC.k)(this, JC, 1)), this.uAng = ((0, oC.k)(this, OC), (0, oC.k)(this, VC, 0)), this.vAng = ((0, oC.k)(this, HC), (0, oC.k)(this, WC, 0)), this.wAng = ((0, oC.k)(this, mC), (0, oC.k)(this, fC, 0)), this.uRotationCenter = ((0, oC.k)(this, GC), (0, oC.k)(this, gC, .5)), this.vRotationCenter = ((0, oC.k)(this, zC), (0, oC.k)(this, YC, .5)), this.wRotationCenter = ((0, oC.k)(this, NC), (0, oC.k)(this, pC, .5)), this.homogeneousRotationInUVTransform = ((0, oC.k)(this, CD), (0, oC.k)(this, DD, !1)), this.inspectableCustomProperties = ((0, oC.k)(this, lD), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new PC.c, this._isBlocking = !0, this.name = DC || "", this.url = DC;
            let EC = !1,
              xC = null,
              nC = !0;
            "object" === typeof aC && null !== aC ? (KC = aC.noMipmap ?? !1, AC = aC.invertY ?? !iC.d, LC = aC.samplingMode ?? CC.TRILINEAR_SAMPLINGMODE, vC = aC.onLoad ?? null, cC = aC.onError ?? null, hC = aC.buffer ?? null, kC = aC.deleteBuffer ?? !1, QC = aC.format, rC = aC.mimeType, yC = aC.loaderOptions, XC = aC.creationFlags, EC = aC.useSRGBBuffer ?? !1, xC = aC.internalTexture ?? null, nC = aC.gammaSpace ?? nC, RC = aC.forcedExtension ?? RC) : KC = !!aC, this._gammaSpace = nC, this._noMipmap = KC, this._invertY = void 0 === AC ? !iC.d : AC, this._initialSamplingMode = LC, this._buffer = hC, this._deleteBuffer = kC, this._mimeType = rC, this._loaderOptions = yC, this._creationFlags = XC, this._useSRGBBuffer = EC, this._forcedExtension = RC, void 0 !== QC && (this._format = QC);
            const wC = this.YV(),
              uC = this._getEngine();
            if (!uC) return;
            uC.onBeforeTextureInitObservable.notifyObservers(this);
            const jC = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), vC && vC(), !this.isBlocking && wC && wC.resetCachedMaterial()
              },
              SC = (DC, lC) => {
                this._loadingError = !0, this._errorObject = {
                  message: DC,
                  exception: lC
                }, cC && cC(DC, lC), CC.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !xC) return this._delayedOnLoad = jC, void(this._delayedOnError = SC);
            if (this._texture = xC ?? this._getFromCache(this.url, KC, LC, this._invertY, EC, this.isCube), this._texture)
              if (this._texture.isReady) bC.d.SetImmediate((() => jC()));
              else {
                const CC = this._texture.onLoadedObservable.add(jC);
                this._texture.onErrorObservable.add((DC => {
                  SC(DC.message, DC.exception), this._texture?.onLoadedObservable.remove(CC)
                }))
              }
            else if (wC && wC.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = jC, this._delayedOnError = SC;
            else {
              try {
                this._texture = uC.createTexture(this.url, KC, this._invertY, wC, LC, jC, SC, this._buffer, void 0, this._format, this._forcedExtension, rC, yC, XC, EC)
              } catch (BC) {
                throw SC("error loading", BC), BC
              }
              kC && (this._buffer = null)
            }
          }
          updateURL(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              lC = arguments.length > 2 ? arguments[2] : void 0,
              oC = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.YV().markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = CC), this.url = CC, this._buffer = DC, this._forcedExtension = oC, this.delayLoadState = 4;
            const aC = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              aC ? aC() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), lC && lC()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const CC = this.YV();
            if (!CC) return;
            let DC = this.url;
            !DC && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (DC = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(DC, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? bC.d.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = CC.eQ().createTexture(DC, this._noMipmap, this._invertY, CC, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(CC, DC, lC, oC) {
            CC *= this._cachedUScale, DC *= this._cachedVScale, CC -= this.uRotationCenter * this._cachedUScale, DC -= this.vRotationCenter * this._cachedVScale, lC -= this.wRotationCenter, AC.k.TransformCoordinatesFromFloatsToRef(CC, DC, lC, this._rowGenerationMatrix, oC), oC.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, oC.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, oC.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * CC === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * CC, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = AC.d.Zero(), this._rowGenerationMatrix = new AC.d, this._t0 = AC.k.Zero(), this._t1 = AC.k.Zero(), this._t2 = AC.k.Zero()), AC.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (AC.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, AC.g.Matrix[0]), AC.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, AC.g.Matrix[1]), AC.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, AC.g.Matrix[2]), AC.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, AC.g.Matrix[3]), AC.g.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(AC.g.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(AC.g.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(AC.g.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.fKC(this._t0), this._t2.fKC(this._t0), AC.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const DC = this.YV();
            if (!DC) return this._cachedTextureMatrix;
            const lC = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && lC !== this._cachedIdentity3x2 && DC.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const DC = this.YV();
            if (!DC) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== CC.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === DC.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = AC.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = AC.d.Zero());
            const lC = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case CC.PLANAR_MODE:
                AC.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case CC.PROJECTION_MODE: {
                AC.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const CC = DC.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = CC.updateFlag, CC.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                AC.d.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return lC && DC.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const DC = {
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
            return XC.e.Clone((() => new CC(this._texture ? this._texture.url : null, this.YV(), DC)), this)
          }
          serialize() {
            const DC = this.name;
            CC.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const lC = super.serialize(CC._SerializeInternalTextureUniqueId);
            if (!lC) return null;
            if (CC.SerializeBuffers || CC.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) lC.base64String = this._buffer, lC.name = lC.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const CC = this.mimeType || "image/png";
              lC.base64String = `data:${CC};base64,${(0,kC.g)(this._buffer)}`
            } else(CC.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (lC.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? rC(this) : yC(this));
            return lC.invertY = this._invertY, lC.samplingMode = this.samplingMode, lC._creationFlags = this._creationFlags, lC._useSRGBBuffer = this._useSRGBBuffer, CC._SerializeInternalTextureUniqueId && (lC.internalTextureUniqueId = this._texture?.uniqueId), lC.internalTextureLabel = this._texture?.label, lC.noMipmap = this._noMipmap, this.name = DC, lC
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(DC, lC, oC) {
            if (DC.customType) {
              const CC = cC.c.Instantiate(DC.customType).Parse(DC, lC, oC);
              return DC.samplingMode && CC.updateSamplingMode && CC._samplingMode && CC._samplingMode !== DC.samplingMode && CC.updateSamplingMode(DC.samplingMode), CC
            }
            if (DC.isCube && !DC.isRenderTarget) return CC._CubeTextureParser(DC, lC, oC);
            const aC = void 0 !== DC.internalTextureUniqueId;
            if (!DC.name && !DC.isRenderTarget && !aC) return null;
            let PC;
            if (aC) {
              const CC = lC.eQ().getLoadedTexturesCache();
              for (const lC of CC)
                if (lC.uniqueId === DC.internalTextureUniqueId) {
                  PC = lC;
                  break
                }
            }
            const AC = CC => {
              if (CC && CC._texture && (CC._texture._cachedWrapU = null, CC._texture._cachedWrapV = null, CC._texture._cachedWrapR = null), DC.samplingMode) {
                const lC = DC.samplingMode;
                CC && CC.samplingMode !== lC && CC.updateSamplingMode(lC)
              }
              if (CC && DC.animations)
                for (let lC = 0; lC < DC.animations.length; lC++) {
                  const oC = DC.animations[lC],
                    aC = (0, LC.e)("BABYLON.Animation");
                  aC && CC.animations.push(aC.Parse(oC))
                }
              CC && CC._texture && (aC && !PC && CC._texture._setUniqueId(DC.internalTextureUniqueId), CC._texture.label = DC.internalTextureLabel)
            };
            return XC.e.Parse((() => {
              let aC = !0;
              if (DC.noMipmap && (aC = !1), DC.mirrorPlane) {
                const oC = CC._CreateMirror(DC.name, DC.renderTargetSize, lC, aC);
                return oC._waitingRenderList = DC.renderList, oC.mirrorPlane = hC.c.FromArray(DC.mirrorPlane), AC(oC), oC
              }
              if (DC.isRenderTarget && !DC.base64String) {
                let oC = null;
                if (DC.isCube) {
                  if (lC.reflectionProbes)
                    for (let CC = 0; CC < lC.reflectionProbes.length; CC++) {
                      const oC = lC.reflectionProbes[CC];
                      if (oC.name === DC.name) return oC.cubeTexture
                    }
                } else oC = CC._CreateRenderTargetTexture(DC.name, DC.renderTargetSize, lC, aC, DC._creationFlags ?? 0), oC._waitingRenderList = DC.renderList;
                return AC(oC), oC
              }
              if (DC.isVideo) {
                const PC = CC._CreateVideoTexture(oC + (DC.url || DC.name), oC + (DC.src || DC.url), lC, aC, DC.invertY, DC.samplingMode, DC.settings || {});
                return AC(PC), PC
              } {
                let KC;
                if ("string" === typeof DC.base64String && DC.base64String && !PC) {
                  const oC = {
                      buffer: DC.base64String,
                      noMipmap: !aC,
                      invertY: DC.invertY,
                      samplingMode: DC.samplingMode,
                      useSRGBBuffer: DC._useSRGBBuffer ?? !1,
                      creationFlags: DC._creationFlags ?? 0,
                      onLoad: () => {
                        AC(KC)
                      }
                    },
                    PC = DC.base64String,
                    LC = PC.startsWith("data:") ? PC.substring(5) : PC;
                  KC = CC.CreateFromBase64String("", LC, lC, oC), KC.name = DC.name
                } else {
                  let LC;
                  LC = DC.name && (DC.name.indexOf("://") > 0 || DC.name.startsWith("data:")) ? DC.name : oC + DC.name, DC.url && (DC.url.startsWith("data:") || CC.UseSerializedUrlIfAny) && (LC = DC.url);
                  const vC = {
                    noMipmap: !aC,
                    invertY: DC.invertY,
                    samplingMode: DC.samplingMode,
                    useSRGBBuffer: DC._useSRGBBuffer ?? !1,
                    creationFlags: DC._creationFlags ?? 0,
                    onLoad: () => {
                      AC(KC)
                    },
                    internalTexture: PC
                  };
                  KC = new CC(LC, lC, vC)
                }
                return KC
              }
            }), DC, lC)
          }
          static CreateFromBase64String(DC, lC, oC, aC, PC) {
            let AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC.TRILINEAR_SAMPLINGMODE;
            return new CC("data:" + lC, oC, aC, PC, AC, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, DC, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(DC, lC, oC) {
            let aC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              PC = arguments.length > 4 ? arguments[4] : void 0,
              AC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : CC.TRILINEAR_SAMPLINGMODE,
              LC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              vC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              bC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              cC = arguments.length > 10 ? arguments[10] : void 0,
              hC = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== DC.substring(0, 5) && (DC = "data:" + DC), new CC(DC, oC, PC, AC, KC, LC, vC, lC, aC, bC, void 0, void 0, cC, hC)
          }
        }, (() => {
          const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZC[Symbol.metadata] ?? null) : void 0;
          DC = [(0, aC.J)()], lC = [(0, aC.J)()], QC = [(0, aC.J)()], RC = [(0, aC.J)()], EC = [(0, aC.J)()], xC = [(0, aC.J)()], nC = [(0, aC.J)()], wC = [(0, aC.J)()], uC = [(0, aC.J)()], jC = [(0, aC.J)()], SC = [(0, aC.J)()], BC = [(0, aC.J)()], sC = [(0, aC.J)()], (0, oC.g)(CC, null, sC, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: CC => "isBlocking" in CC,
              get: CC => CC.isBlocking
            },
            metadata: PC
          }, null, UC), (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: CC => "url" in CC,
              get: CC => CC.url,
              set: (CC, DC) => {
                CC.url = DC
              }
            },
            metadata: PC
          }, TC, dC), (0, oC.g)(null, null, lC, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: CC => "uOffset" in CC,
              get: CC => CC.uOffset,
              set: (CC, DC) => {
                CC.uOffset = DC
              }
            },
            metadata: PC
          }, MC, IC), (0, oC.g)(null, null, QC, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: CC => "vOffset" in CC,
              get: CC => CC.vOffset,
              set: (CC, DC) => {
                CC.vOffset = DC
              }
            },
            metadata: PC
          }, eC, qC), (0, oC.g)(null, null, RC, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: CC => "uScale" in CC,
              get: CC => CC.uScale,
              set: (CC, DC) => {
                CC.uScale = DC
              }
            },
            metadata: PC
          }, tC, FC), (0, oC.g)(null, null, EC, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: CC => "vScale" in CC,
              get: CC => CC.vScale,
              set: (CC, DC) => {
                CC.vScale = DC
              }
            },
            metadata: PC
          }, JC, OC), (0, oC.g)(null, null, xC, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: CC => "uAng" in CC,
              get: CC => CC.uAng,
              set: (CC, DC) => {
                CC.uAng = DC
              }
            },
            metadata: PC
          }, VC, HC), (0, oC.g)(null, null, nC, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: CC => "vAng" in CC,
              get: CC => CC.vAng,
              set: (CC, DC) => {
                CC.vAng = DC
              }
            },
            metadata: PC
          }, WC, mC), (0, oC.g)(null, null, wC, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: CC => "wAng" in CC,
              get: CC => CC.wAng,
              set: (CC, DC) => {
                CC.wAng = DC
              }
            },
            metadata: PC
          }, fC, GC), (0, oC.g)(null, null, uC, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: CC => "uRotationCenter" in CC,
              get: CC => CC.uRotationCenter,
              set: (CC, DC) => {
                CC.uRotationCenter = DC
              }
            },
            metadata: PC
          }, gC, zC), (0, oC.g)(null, null, jC, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: CC => "vRotationCenter" in CC,
              get: CC => CC.vRotationCenter,
              set: (CC, DC) => {
                CC.vRotationCenter = DC
              }
            },
            metadata: PC
          }, YC, NC), (0, oC.g)(null, null, SC, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: CC => "wRotationCenter" in CC,
              get: CC => CC.wRotationCenter,
              set: (CC, DC) => {
                CC.wRotationCenter = DC
              }
            },
            metadata: PC
          }, pC, CD), (0, oC.g)(null, null, BC, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: CC => "homogeneousRotationInUVTransform" in CC,
              get: CC => CC.homogeneousRotationInUVTransform,
              set: (CC, DC) => {
                CC.homogeneousRotationInUVTransform = DC
              }
            },
            metadata: PC
          }, DD, lD), PC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PC
          })
        })(), CC.SerializeBuffers = !0, CC.ForceSerializeBuffers = !1, CC.OnTextureLoadErrorObservable = new PC.c, CC._SerializeInternalTextureUniqueId = !1, CC._CubeTextureParser = (CC, DC, lC) => {
          throw (0, vC.l)("CubeTexture")
        }, CC._CreateMirror = (CC, DC, lC, oC) => {
          throw (0, vC.l)("MirrorTexture")
        }, CC._CreateRenderTargetTexture = (CC, DC, lC, oC, aC) => {
          throw (0, vC.l)("RenderTargetTexture")
        }, CC.NEAREST_SAMPLINGMODE = 1, CC.NEAREST_NEAREST_MIPLINEAR = 8, CC.BILINEAR_SAMPLINGMODE = 2, CC.LINEAR_LINEAR_MIPNEAREST = 11, CC.TRILINEAR_SAMPLINGMODE = 3, CC.LINEAR_LINEAR_MIPLINEAR = 3, CC.NEAREST_NEAREST_MIPNEAREST = 4, CC.NEAREST_LINEAR_MIPNEAREST = 5, CC.NEAREST_LINEAR_MIPLINEAR = 6, CC.NEAREST_LINEAR = 7, CC.NEAREST_NEAREST = 1, CC.LINEAR_NEAREST_MIPNEAREST = 9, CC.LINEAR_NEAREST_MIPLINEAR = 10, CC.LINEAR_LINEAR = 2, CC.LINEAR_NEAREST = 12, CC.EXPLICIT_MODE = 0, CC.SPHERICAL_MODE = 1, CC.PLANAR_MODE = 2, CC.CUBIC_MODE = 3, CC.PROJECTION_MODE = 4, CC.SKYBOX_MODE = 5, CC.INVCUBIC_MODE = 6, CC.EQUIRECTANGULAR_MODE = 7, CC.FIXED_EQUIRECTANGULAR_MODE = 8, CC.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, CC.CLAMP_ADDRESSMODE = 0, CC.WRAP_ADDRESSMODE = 1, CC.MIRROR_ADDRESSMODE = 2, CC.UseSerializedUrlIfAny = !1, CC
      })(),
      EC = !1;

    function xC() {
      EC || (EC = !0, (0, LC.f)("BABYLON.Texture", RC), XC.e._TextureParser = RC.Parse)
    }
  },
  42552: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    class oC {
      constructor(CC, DC) {
        this.width = CC, this.height = DC
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let CC = 0 | this.width;
        return CC = 397 * CC ^ this.height, CC
      }
      mF(CC) {
        this.width = CC.width, this.height = CC.height
      }
      ZDC(CC, DC) {
        return this.width = CC, this.height = DC, this
      }
      set(CC, DC) {
        return this.ZDC(CC, DC)
      }
      multiplyByFloats(CC, DC) {
        return new oC(this.width * CC, this.height * DC)
      }
      clone() {
        return new oC(this.width, this.height)
      }
      equals(CC) {
        return !!CC && (this.width === CC.width && this.height === CC.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new oC(0, 0)
      }
      add(CC) {
        return new oC(this.width + CC.width, this.height + CC.height)
      }
      subtract(CC) {
        return new oC(this.width - CC.width, this.height - CC.height)
      }
      scale(CC) {
        return new oC(this.width * CC, this.height * CC)
      }
      static Lerp(CC, DC, lC) {
        const aC = CC.width + (DC.width - CC.width) * lC,
          PC = CC.height + (DC.height - CC.height) * lC;
        return new oC(aC, PC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);