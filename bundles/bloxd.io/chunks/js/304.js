export const id = 304;
export const ids = [304];
export const modules = {
  43442: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    let Be = !1
  },
  43001: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => de
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(39579),
      Ne = Pe(39549),
      Qe = Pe(39574),
      Fe = Pe(40391),
      ge = Pe(43028);
    class Ue {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(ee) {
        this._wrapU = ee
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(ee) {
        this._wrapV = ee
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(ee) {
        this._texture && (this._texture.isCube = ee)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(ee) {
        this._texture && (this._texture.is3D = ee)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(ee) {
        this._texture && (this._texture.is2DArray = ee)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(ee) {
        return void 0 !== ee?.shareDepth
      }
      constructor(ee) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = ge.b.Zero(), this._cachedBaseSize = ge.b.Zero(), this._initialSamplingMode = 2, this._texture = Ue._IsRenderTargetWrapper(ee) ? ee.texture : ee, this._texture && (this._engine = this._texture.xd(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(ee, this._texture, this._texture.generateMipMaps && Me)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var Ke, ke = Pe(43032),
      ie = Pe(42895);
    let de = (() => {
      var ee;
      let Me, Pe, ge, Ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve, ne, Ae, ae, oe, we, Je, Xe, le, Ge = Ue,
        Ve = [],
        ye = [],
        Le = [],
        Ce = [],
        We = [],
        Ye = [],
        Te = [],
        xe = [],
        He = [],
        qe = [],
        ze = [],
        pe = [],
        ce = [],
        je = [],
        se = [],
        he = [],
        te = [],
        eM = [],
        MM = [],
        PM = [],
        BM = [],
        fM = [],
        EM = [],
        NM = [],
        QM = [],
        FM = [],
        gM = [],
        UM = [],
        KM = [],
        kM = [],
        iM = [];
      return ee = class extends Ge {
        set hasAlpha(ee) {
          this._hasAlpha = ee
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(ee) {
          this._getAlphaFromRGB !== ee && (this._getAlphaFromRGB = ee, this._scene && this._scene.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(ee) {
          this._coordinatesIndex !== ee && (this._coordinatesIndex = ee, this._scene && this._scene.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(ee) {
          this._coordinatesMode !== ee && (this._coordinatesMode = ee, this._scene && this._scene.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(ee) {
          this._wrapU = ee
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(ee) {
          this._wrapV = ee
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(ee) {
          this._texture ? this._texture.isCube = ee : this._isCube = ee
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(ee) {
          this._texture && (this._texture.is3D = ee)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(ee) {
          this._texture && (this._texture.is2DArray = ee)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(ee) {
          if (this._texture) {
            if (this._texture._gammaSpace === ee) return;
            this._texture._gammaSpace = ee
          } else {
            if (this._gammaSpace === ee) return;
            this._gammaSpace = ee
          }
          this.oW()?.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(ee) {
          ee !== this.isRGBD && (this._texture && (this._texture._isRGBD = ee), this.oW()?.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(ee) {
          this._texture && (this._texture._lodGenerationOffset = ee)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(ee) {
          this._texture && (this._texture._lodGenerationScale = ee)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(ee) {
          this._texture && (this._texture._linearSpecularLOD = ee)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(ee) {
          this._texture && (this._texture._irradianceTexture = ee)
        }
        get uid() {
          return this._uid || (this._uid = (0, Fe.e)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(ee) {
          this._onDisposeObserver && this.zW.remove(this._onDisposeObserver), this._onDisposeObserver = this.zW.add(ee)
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
        constructor(Me) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, Be.m)(this, Ve), (0, Be.m)(this, ye, void 0)), this.name = ((0, Be.m)(this, Le), (0, Be.m)(this, Ce, void 0)), this.displayName = ((0, Be.m)(this, We), (0, Be.m)(this, Ye, void 0)), this.metadata = ((0, Be.m)(this, Te), (0, Be.m)(this, xe, null)), this._internalMetadata = (0, Be.m)(this, He), this.reservedDataStore = null, this._hasAlpha = (0, Be.m)(this, qe, !1), this._getAlphaFromRGB = ((0, Be.m)(this, ze), (0, Be.m)(this, pe, !1)), this.level = ((0, Be.m)(this, ce), (0, Be.m)(this, je, 1)), this._coordinatesIndex = ((0, Be.m)(this, se), (0, Be.m)(this, he, 0)), this.optimizeUVAllocation = ((0, Be.m)(this, te), (0, Be.m)(this, eM, !0)), this._coordinatesMode = ((0, Be.m)(this, MM), (0, Be.m)(this, PM, 0)), this.wrapR = ((0, Be.m)(this, BM), (0, Be.m)(this, fM, 1)), this.anisotropicFilteringLevel = ((0, Be.m)(this, EM), (0, Be.m)(this, NM, ee.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, Be.m)(this, QM), !1), this._gammaSpace = !0, this.invertZ = (0, Be.m)(this, FM, !1), this.lodLevelInAlpha = ((0, Be.m)(this, gM), (0, Be.m)(this, UM, !1)), this._dominantDirection = ((0, Be.m)(this, KM), null), this.isRenderTarget = (0, Be.m)(this, kM, !1), this._prefiltered = ((0, Be.m)(this, iM), !1), this._forceSerialize = !1, this.animations = [], this.zW = new Ee.d, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, Me ? ee._IsScene(Me) ? this._scene = Me : this._engine = Me : this._scene = Qe.c.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.xd()), this._texture = Pe, this._uid = null
        }
        oW() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return Ne.e.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return Ne.e.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(ee) {}
        get canRescale() {
          return !1
        }
        _getFromCache(ee, Me, Pe, Be, fe, Ee) {
          const Ne = this._getEngine();
          if (!Ne) return null;
          const Qe = Ne._getUseSRGBBuffer(!!fe, Me),
            Fe = Ne.getLoadedTexturesCache();
          for (let ge = 0; ge < Fe.length; ge++) {
            const Ne = Fe[ge];
            if ((void 0 === fe || Qe === Ne._useSRGBBuffer) && (void 0 === Be || Be === Ne.invertY) && Ne.url === ee && Ne.generateMipMaps === !Me && (!Pe || Pe === Ne.samplingMode) && (void 0 === Ee || Ee === Ne.isCube)) return Ne.incrementReferences(), Ne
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
          const ee = this.oW();
          ee && ee.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            Fe = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const ge = this._getEngine();
          if (!ge) return null;
          const Ue = this.getSize();
          let Ke = Ue.width,
            ke = Ue.height;
          0 !== Me && (Ke /= Math.pow(2, Me), ke /= Math.pow(2, Me), Ke = Math.round(Ke), ke = Math.round(ke)), Qe = Math.min(Ke, Qe), Fe = Math.min(ke, Fe);
          try {
            return this._texture.isCube || this._texture.is2DArray ? ge._readTexturePixels(this._texture, Qe, Fe, ee, Me, Pe, Be, fe, Ee, Ne) : ge._readTexturePixels(this._texture, Qe, Fe, -1, Me, Pe, Be, fe, Ee, Ne)
          } catch (ie) {
            return null
          }
        }
        _readPixelsSync() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const Ee = this.getSize();
          let Ne = Ee.width,
            Qe = Ee.height;
          const Fe = this._getEngine();
          if (!Fe) return null;
          0 != Me && (Ne /= Math.pow(2, Me), Qe /= Math.pow(2, Me), Ne = Math.round(Ne), Qe = Math.round(Qe));
          try {
            return this._texture.isCube ? Fe._readTexturePixelsSync(this._texture, Ne, Qe, ee, Me, Pe, Be, fe) : Fe._readTexturePixelsSync(this._texture, Ne, Qe, -1, Me, Pe, Be, fe)
          } catch (ge) {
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
            const ee = this._scene.textures.indexOf(this);
            if (ee >= 0 && this._scene.textures.splice(ee, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const ee = this._parentContainer.textures.indexOf(this);
              ee > -1 && this._parentContainer.textures.splice(ee, 1), this._parentContainer = null
            }
          }
          this.zW.notifyObservers(this), this.zW.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !ee) return null;
          const Me = ke.e.Serialize(this);
          return ke.e.AppendSerializedAnimations(this, Me), Me
        }
        static WhenAllReady(ee, Me) {
          let Pe = ee.length;
          if (0 !== Pe)
            for (let Be = 0; Be < ee.length; Be++) {
              const fe = ee[Be];
              if (fe.isReady()) 0 === --Pe && Me();
              else {
                const ee = fe.onLoadObservable;
                ee ? ee.addOnce((() => {
                  0 === --Pe && Me()
                })) : 0 === --Pe && Me()
              }
            } else Me()
        }
        static _IsScene(ee) {
          return "Scene" === ee.getClassName()
        }
      }, (() => {
        const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ge[Symbol.metadata] ?? null) : void 0;
        Me = [(0, fe.L)()], Pe = [(0, fe.L)()], ge = [(0, fe.L)()], Ke = [(0, fe.L)()], ie = [(0, fe.L)("hasAlpha")], de = [(0, fe.L)("getAlphaFromRGB")], me = [(0, fe.L)()], Oe = [(0, fe.L)("coordinatesIndex")], Re = [(0, fe.L)()], ue = [(0, fe.L)("coordinatesMode")], Ze = [(0, fe.L)()], Se = [(0, fe.L)()], re = [(0, fe.L)()], Ie = [(0, fe.L)()], De = [(0, fe.L)()], be = [(0, fe.L)()], ve = [(0, fe.L)()], ne = [(0, fe.L)()], Ae = [(0, fe.L)()], ae = [(0, fe.L)()], oe = [(0, fe.L)()], we = [(0, fe.L)()], Je = [(0, fe.L)()], Xe = [(0, fe.A)()], le = [(0, fe.L)()], (0, Be.j)(ee, null, Ze, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: ee => "wrapU" in ee,
            get: ee => ee.wrapU
          },
          metadata: Ee
        }, null, Ve), (0, Be.j)(ee, null, Se, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: ee => "wrapV" in ee,
            get: ee => ee.wrapV
          },
          metadata: Ee
        }, null, Ve), (0, Be.j)(ee, null, De, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: ee => "isCube" in ee,
            get: ee => ee.isCube
          },
          metadata: Ee
        }, null, Ve), (0, Be.j)(ee, null, be, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: ee => "is3D" in ee,
            get: ee => ee.is3D
          },
          metadata: Ee
        }, null, Ve), (0, Be.j)(ee, null, ve, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: ee => "is2DArray" in ee,
            get: ee => ee.is2DArray
          },
          metadata: Ee
        }, null, Ve), (0, Be.j)(ee, null, ne, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: ee => "gammaSpace" in ee,
            get: ee => ee.gammaSpace
          },
          metadata: Ee
        }, null, Ve), (0, Be.j)(ee, null, oe, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: ee => "lodGenerationOffset" in ee,
            get: ee => ee.lodGenerationOffset
          },
          metadata: Ee
        }, null, Ve), (0, Be.j)(ee, null, we, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: ee => "lodGenerationScale" in ee,
            get: ee => ee.lodGenerationScale
          },
          metadata: Ee
        }, null, Ve), (0, Be.j)(ee, null, Je, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: ee => "linearSpecularLOD" in ee,
            get: ee => ee.linearSpecularLOD
          },
          metadata: Ee
        }, null, Ve), (0, Be.j)(ee, null, Xe, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "irradianceTexture" in ee,
            get: ee => ee.irradianceTexture
          },
          metadata: Ee
        }, null, Ve), (0, Be.j)(null, null, Me, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ee => "uniqueId" in ee,
            get: ee => ee.uniqueId,
            set: (ee, Me) => {
              ee.uniqueId = Me
            }
          },
          metadata: Ee
        }, ye, Le), (0, Be.j)(null, null, Pe, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ee => "name" in ee,
            get: ee => ee.name,
            set: (ee, Me) => {
              ee.name = Me
            }
          },
          metadata: Ee
        }, Ce, We), (0, Be.j)(null, null, ge, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: ee => "displayName" in ee,
            get: ee => ee.displayName,
            set: (ee, Me) => {
              ee.displayName = Me
            }
          },
          metadata: Ee
        }, Ye, Te), (0, Be.j)(null, null, Ke, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ee => "metadata" in ee,
            get: ee => ee.metadata,
            set: (ee, Me) => {
              ee.metadata = Me
            }
          },
          metadata: Ee
        }, xe, He), (0, Be.j)(null, null, ie, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "_hasAlpha" in ee,
            get: ee => ee._hasAlpha,
            set: (ee, Me) => {
              ee._hasAlpha = Me
            }
          },
          metadata: Ee
        }, qe, ze), (0, Be.j)(null, null, de, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: ee => "_getAlphaFromRGB" in ee,
            get: ee => ee._getAlphaFromRGB,
            set: (ee, Me) => {
              ee._getAlphaFromRGB = Me
            }
          },
          metadata: Ee
        }, pe, ce), (0, Be.j)(null, null, me, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: ee => "level" in ee,
            get: ee => ee.level,
            set: (ee, Me) => {
              ee.level = Me
            }
          },
          metadata: Ee
        }, je, se), (0, Be.j)(null, null, Oe, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: ee => "_coordinatesIndex" in ee,
            get: ee => ee._coordinatesIndex,
            set: (ee, Me) => {
              ee._coordinatesIndex = Me
            }
          },
          metadata: Ee
        }, he, te), (0, Be.j)(null, null, Re, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: ee => "optimizeUVAllocation" in ee,
            get: ee => ee.optimizeUVAllocation,
            set: (ee, Me) => {
              ee.optimizeUVAllocation = Me
            }
          },
          metadata: Ee
        }, eM, MM), (0, Be.j)(null, null, ue, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "_coordinatesMode" in ee,
            get: ee => ee._coordinatesMode,
            set: (ee, Me) => {
              ee._coordinatesMode = Me
            }
          },
          metadata: Ee
        }, PM, BM), (0, Be.j)(null, null, re, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: ee => "wrapR" in ee,
            get: ee => ee.wrapR,
            set: (ee, Me) => {
              ee.wrapR = Me
            }
          },
          metadata: Ee
        }, fM, EM), (0, Be.j)(null, null, Ie, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: ee => "anisotropicFilteringLevel" in ee,
            get: ee => ee.anisotropicFilteringLevel,
            set: (ee, Me) => {
              ee.anisotropicFilteringLevel = Me
            }
          },
          metadata: Ee
        }, NM, QM), (0, Be.j)(null, null, Ae, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "invertZ" in ee,
            get: ee => ee.invertZ,
            set: (ee, Me) => {
              ee.invertZ = Me
            }
          },
          metadata: Ee
        }, FM, gM), (0, Be.j)(null, null, ae, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "lodLevelInAlpha" in ee,
            get: ee => ee.lodLevelInAlpha,
            set: (ee, Me) => {
              ee.lodLevelInAlpha = Me
            }
          },
          metadata: Ee
        }, UM, KM), (0, Be.j)(null, null, le, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: ee => "isRenderTarget" in ee,
            get: ee => ee.isRenderTarget,
            set: (ee, Me) => {
              ee.isRenderTarget = Me
            }
          },
          metadata: Ee
        }, kM, iM), Ee && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ee
        })
      })(), ee.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, ee
    })();
    (Ke = de.prototype).forceSphericalPolynomialsRecompute ?? (Ke.forceSphericalPolynomialsRecompute = (0, ie.g)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(de.prototype, "sphericalPolynomial") || Object.defineProperty(de.prototype, "sphericalPolynomial", (0, ie.f)("BaseTexture", "sphericalPolynomial"))
  },
  43489: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => re,
      d: () => Ze
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(39579),
      Ne = Pe(39549),
      Qe = Pe(43001),
      Fe = Pe(39593),
      ge = Pe(42895),
      Ue = Pe(42909),
      Ke = Pe(43107),
      ke = Pe(40253),
      ie = Pe(43072);

    function de(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Be = Me.width,
        fe = Me.height;
      if (ee instanceof Float32Array) {
        let Me = ee.byteLength / ee.BYTES_PER_ELEMENT;
        const Pe = new Uint8Array(Me);
        for (; --Me >= 0;) {
          let Be = ee[Me];
          Be < 0 ? Be = 0 : Be > 1 && (Be = 1), Pe[Me] = 255 * Be
        }
        ee = Pe
      }
      const Ee = document.createElement("canvas");
      Ee.width = Be, Ee.height = fe;
      const Ne = Ee.getContext("2d");
      if (!Ne) return null;
      const Qe = Ne.createImageData(Be, fe);
      if (Qe.data.set(ee), Ne.putImageData(Qe, 0, 0), Pe) {
        const ee = document.createElement("canvas");
        ee.width = Be, ee.height = fe;
        const Me = ee.getContext("2d");
        return Me ? (Me.translate(0, fe), Me.scale(1, -1), Me.drawImage(Ee, 0, 0), ee.toDataURL("image/png")) : null
      }
      return Ee.toDataURL("image/png")
    }

    function me(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Be = ee.getInternalTexture();
      if (!Be) return null;
      const fe = ee._readPixelsSync(Me, Pe);
      return fe ? de(fe, ee.getSize(), Be.invertY) : null
    }
    async function Oe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Be = ee.getInternalTexture();
      if (!Be) return null;
      const fe = await ee.readPixels(Me, Pe);
      return fe ? de(fe, ee.getSize(), Be.invertY) : null
    }
    var Re = Pe(43442),
      ue = Pe(43032);
    let Ze = (() => {
        var ee;
        let Me, Pe, de, Ze, Se, re, Ie, De, be, ve, ne, Ae, ae, oe = Qe.b,
          we = [],
          Je = [],
          Xe = [],
          le = [],
          Ge = [],
          Ve = [],
          ye = [],
          Le = [],
          Ce = [],
          We = [],
          Ye = [],
          Te = [],
          xe = [],
          He = [],
          qe = [],
          ze = [],
          pe = [],
          ce = [],
          je = [],
          se = [],
          he = [],
          te = [],
          eM = [],
          MM = [],
          PM = [];
        return ee = class extends oe {
          static _CreateVideoTexture(Me, Pe, Be) {
            arguments.length > 5 && void 0 !== arguments[5] || ee.TRILINEAR_SAMPLINGMODE;
            throw (0, ge.j)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(ee) {
            this._isBlocking = ee
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(Me, Pe, fe, Ne) {
            let Qe, Fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.TRILINEAR_SAMPLINGMODE,
              ge = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ke = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              ke = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              ie = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              de = arguments.length > 9 ? arguments[9] : void 0,
              me = arguments.length > 10 ? arguments[10] : void 0,
              Oe = arguments.length > 11 ? arguments[11] : void 0,
              ue = arguments.length > 12 ? arguments[12] : void 0,
              Ze = arguments.length > 13 ? arguments[13] : void 0;
            super(Pe), this.url = ((0, Be.m)(this, we), (0, Be.m)(this, Je, null)), this.uOffset = ((0, Be.m)(this, Xe), (0, Be.m)(this, le, 0)), this.vOffset = ((0, Be.m)(this, Ge), (0, Be.m)(this, Ve, 0)), this.uScale = ((0, Be.m)(this, ye), (0, Be.m)(this, Le, 1)), this.vScale = ((0, Be.m)(this, Ce), (0, Be.m)(this, We, 1)), this.uAng = ((0, Be.m)(this, Ye), (0, Be.m)(this, Te, 0)), this.vAng = ((0, Be.m)(this, xe), (0, Be.m)(this, He, 0)), this.wAng = ((0, Be.m)(this, qe), (0, Be.m)(this, ze, 0)), this.uRotationCenter = ((0, Be.m)(this, pe), (0, Be.m)(this, ce, .5)), this.vRotationCenter = ((0, Be.m)(this, je), (0, Be.m)(this, se, .5)), this.wRotationCenter = ((0, Be.m)(this, he), (0, Be.m)(this, te, .5)), this.homogeneousRotationInUVTransform = ((0, Be.m)(this, eM), (0, Be.m)(this, MM, !1)), this.inspectableCustomProperties = ((0, Be.m)(this, PM), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Ee.d, this._isBlocking = !0, this.name = Me || "", this.url = Me;
            let Se = !1,
              re = null,
              Ie = !0;
            "object" === typeof fe && null !== fe ? (Qe = fe.noMipmap ?? !1, Ne = fe.invertY ?? !Re.e, Fe = fe.samplingMode ?? ee.TRILINEAR_SAMPLINGMODE, ge = fe.onLoad ?? null, Ke = fe.onError ?? null, ke = fe.buffer ?? null, ie = fe.deleteBuffer ?? !1, de = fe.format, me = fe.mimeType, Oe = fe.loaderOptions, ue = fe.creationFlags, Se = fe.useSRGBBuffer ?? !1, re = fe.internalTexture ?? null, Ie = fe.gammaSpace ?? Ie, Ze = fe.forcedExtension ?? Ze) : Qe = !!fe, this._gammaSpace = Ie, this._noMipmap = Qe, this._invertY = void 0 === Ne ? !Re.e : Ne, this._initialSamplingMode = Fe, this._buffer = ke, this._deleteBuffer = ie, this._mimeType = me, this._loaderOptions = Oe, this._creationFlags = ue, this._useSRGBBuffer = Se, this._forcedExtension = Ze, void 0 !== de && (this._format = de);
            const De = this.oW(),
              be = this._getEngine();
            if (!be) return;
            be.onBeforeTextureInitObservable.notifyObservers(this);
            const ve = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), ge && ge(), !this.isBlocking && De && De.resetCachedMaterial()
              },
              ne = (Me, Pe) => {
                this._loadingError = !0, this._errorObject = {
                  message: Me,
                  exception: Pe
                }, Ke && Ke(Me, Pe), ee.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !re) return this._delayedOnLoad = ve, void(this._delayedOnError = ne);
            if (this._texture = re ?? this._getFromCache(this.url, Qe, Fe, this._invertY, Se, this.isCube), this._texture)
              if (this._texture.isReady) Ue.e.SetImmediate((() => ve()));
              else {
                const ee = this._texture.onLoadedObservable.add(ve);
                this._texture.onErrorObservable.add((Me => {
                  ne(Me.message, Me.exception), this._texture?.onLoadedObservable.remove(ee)
                }))
              }
            else if (De && De.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = ve, this._delayedOnError = ne;
            else {
              try {
                this._texture = be.createTexture(this.url, Qe, this._invertY, De, Fe, ve, ne, this._buffer, void 0, this._format, this._forcedExtension, me, Oe, ue, Se)
              } catch (Ae) {
                throw ne("error loading", Ae), Ae
              }
              ie && (this._buffer = null)
            }
          }
          updateURL(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Pe = arguments.length > 2 ? arguments[2] : void 0,
              Be = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.oW().markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ee), this.url = ee, this._buffer = Me, this._forcedExtension = Be, this.delayLoadState = 4;
            const fe = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              fe ? fe() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Pe && Pe()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const ee = this.oW();
            if (!ee) return;
            let Me = this.url;
            !Me && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Me = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Me, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Ue.e.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ee.xd().createTexture(Me, this._noMipmap, this._invertY, ee, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(ee, Me, Pe, Be) {
            ee *= this._cachedUScale, Me *= this._cachedVScale, ee -= this.uRotationCenter * this._cachedUScale, Me -= this.vRotationCenter * this._cachedVScale, Pe -= this.wRotationCenter, Ne.v.TransformCoordinatesFromFloatsToRef(ee, Me, Pe, this._rowGenerationMatrix, Be), Be.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, Be.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, Be.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ee === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ee, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Ne.e.Zero(), this._rowGenerationMatrix = new Ne.e, this._t0 = Ne.v.Zero(), this._t1 = Ne.v.Zero(), this._t2 = Ne.v.Zero()), Ne.e.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Ne.e.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Ne.o.Matrix[0]), Ne.e.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Ne.o.Matrix[1]), Ne.e.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Ne.o.Matrix[2]), Ne.e.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Ne.o.Matrix[3]), Ne.o.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ne.o.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ne.o.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Ne.o.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.wFe(this._t0), this._t2.wFe(this._t0), Ne.e.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Me = this.oW();
            if (!Me) return this._cachedTextureMatrix;
            const Pe = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Pe !== this._cachedIdentity3x2 && Me.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Me = this.oW();
            if (!Me) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== ee.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Me.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Ne.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Ne.e.Zero());
            const Pe = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case ee.PLANAR_MODE:
                Ne.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case ee.PROJECTION_MODE: {
                Ne.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const ee = Me.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = ee.updateFlag, ee.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Ne.e.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return Pe && Me.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Me = {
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
            return ue.e.Clone((() => new ee(this._texture ? this._texture.url : null, this.oW(), Me)), this)
          }
          serialize() {
            const Me = this.name;
            ee.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const Pe = super.serialize(ee._SerializeInternalTextureUniqueId);
            if (!Pe) return null;
            if (ee.SerializeBuffers || ee.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Pe.base64String = this._buffer, Pe.name = Pe.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const ee = this.mimeType || "image/png";
              Pe.base64String = `data:${ee};base64,${(0,ie.k)(this._buffer)}`
            } else(ee.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Pe.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? me(this) : Oe(this));
            return Pe.invertY = this._invertY, Pe.samplingMode = this.samplingMode, Pe._creationFlags = this._creationFlags, Pe._useSRGBBuffer = this._useSRGBBuffer, ee._SerializeInternalTextureUniqueId && (Pe.internalTextureUniqueId = this._texture?.uniqueId), Pe.internalTextureLabel = this._texture?.label, Pe.noMipmap = this._noMipmap, this.name = Me, Pe
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Me, Pe, Be) {
            if (Me.customType) {
              const ee = Ke.c.Instantiate(Me.customType).Parse(Me, Pe, Be);
              return Me.samplingMode && ee.updateSamplingMode && ee._samplingMode && ee._samplingMode !== Me.samplingMode && ee.updateSamplingMode(Me.samplingMode), ee
            }
            if (Me.isCube && !Me.isRenderTarget) return ee._CubeTextureParser(Me, Pe, Be);
            const fe = void 0 !== Me.internalTextureUniqueId;
            if (!Me.name && !Me.isRenderTarget && !fe) return null;
            let Ee;
            if (fe) {
              const ee = Pe.xd().getLoadedTexturesCache();
              for (const Pe of ee)
                if (Pe.uniqueId === Me.internalTextureUniqueId) {
                  Ee = Pe;
                  break
                }
            }
            const Ne = ee => {
              if (ee && ee._texture && (ee._texture._cachedWrapU = null, ee._texture._cachedWrapV = null, ee._texture._cachedWrapR = null), Me.samplingMode) {
                const Pe = Me.samplingMode;
                ee && ee.samplingMode !== Pe && ee.updateSamplingMode(Pe)
              }
              if (ee && Me.animations)
                for (let Pe = 0; Pe < Me.animations.length; Pe++) {
                  const Be = Me.animations[Pe],
                    fe = (0, Fe.e)("BABYLON.Animation");
                  fe && ee.animations.push(fe.Parse(Be))
                }
              ee && ee._texture && (fe && !Ee && ee._texture._setUniqueId(Me.internalTextureUniqueId), ee._texture.label = Me.internalTextureLabel)
            };
            return ue.e.Parse((() => {
              let fe = !0;
              if (Me.noMipmap && (fe = !1), Me.mirrorPlane) {
                const Be = ee._CreateMirror(Me.name, Me.renderTargetSize, Pe, fe);
                return Be._waitingRenderList = Me.renderList, Be.mirrorPlane = ke.d.FromArray(Me.mirrorPlane), Ne(Be), Be
              }
              if (Me.isRenderTarget && !Me.base64String) {
                let Be = null;
                if (Me.isCube) {
                  if (Pe.reflectionProbes)
                    for (let ee = 0; ee < Pe.reflectionProbes.length; ee++) {
                      const Be = Pe.reflectionProbes[ee];
                      if (Be.name === Me.name) return Be.cubeTexture
                    }
                } else Be = ee._CreateRenderTargetTexture(Me.name, Me.renderTargetSize, Pe, fe, Me._creationFlags ?? 0), Be._waitingRenderList = Me.renderList;
                return Ne(Be), Be
              }
              if (Me.isVideo) {
                const Ee = ee._CreateVideoTexture(Be + (Me.url || Me.name), Be + (Me.src || Me.url), Pe, fe, Me.invertY, Me.samplingMode, Me.settings || {});
                return Ne(Ee), Ee
              } {
                let Qe;
                if ("string" === typeof Me.base64String && Me.base64String && !Ee) {
                  const Be = {
                      buffer: Me.base64String,
                      noMipmap: !fe,
                      invertY: Me.invertY,
                      samplingMode: Me.samplingMode,
                      useSRGBBuffer: Me._useSRGBBuffer ?? !1,
                      creationFlags: Me._creationFlags ?? 0,
                      onLoad: () => {
                        Ne(Qe)
                      }
                    },
                    Ee = Me.base64String,
                    Fe = Ee.startsWith("data:") ? Ee.substring(5) : Ee;
                  Qe = ee.CreateFromBase64String("", Fe, Pe, Be), Qe.name = Me.name
                } else {
                  let Fe;
                  Fe = Me.name && (Me.name.indexOf("://") > 0 || Me.name.startsWith("data:")) ? Me.name : Be + Me.name, Me.url && (Me.url.startsWith("data:") || ee.UseSerializedUrlIfAny) && (Fe = Me.url);
                  const ge = {
                    noMipmap: !fe,
                    invertY: Me.invertY,
                    samplingMode: Me.samplingMode,
                    useSRGBBuffer: Me._useSRGBBuffer ?? !1,
                    creationFlags: Me._creationFlags ?? 0,
                    onLoad: () => {
                      Ne(Qe)
                    },
                    internalTexture: Ee
                  };
                  Qe = new ee(Fe, Pe, ge)
                }
                return Qe
              }
            }), Me, Pe)
          }
          static CreateFromBase64String(Me, Pe, Be, fe, Ee) {
            let Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee.TRILINEAR_SAMPLINGMODE;
            return new ee("data:" + Pe, Be, fe, Ee, Ne, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Me, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Me, Pe, Be) {
            let fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Ee = arguments.length > 4 ? arguments[4] : void 0,
              Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Qe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ee.TRILINEAR_SAMPLINGMODE,
              Fe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              ge = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Ue = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              Ke = arguments.length > 10 ? arguments[10] : void 0,
              ke = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Me.substring(0, 5) && (Me = "data:" + Me), new ee(Me, Be, Ee, Ne, Qe, Fe, ge, Pe, fe, Ue, void 0, void 0, Ke, ke)
          }
        }, (() => {
          const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(oe[Symbol.metadata] ?? null) : void 0;
          Me = [(0, fe.L)()], Pe = [(0, fe.L)()], de = [(0, fe.L)()], Ze = [(0, fe.L)()], Se = [(0, fe.L)()], re = [(0, fe.L)()], Ie = [(0, fe.L)()], De = [(0, fe.L)()], be = [(0, fe.L)()], ve = [(0, fe.L)()], ne = [(0, fe.L)()], Ae = [(0, fe.L)()], ae = [(0, fe.L)()], (0, Be.j)(ee, null, ae, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: ee => "isBlocking" in ee,
              get: ee => ee.isBlocking
            },
            metadata: Ee
          }, null, we), (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ee => "url" in ee,
              get: ee => ee.url,
              set: (ee, Me) => {
                ee.url = Me
              }
            },
            metadata: Ee
          }, Je, Xe), (0, Be.j)(null, null, Pe, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "uOffset" in ee,
              get: ee => ee.uOffset,
              set: (ee, Me) => {
                ee.uOffset = Me
              }
            },
            metadata: Ee
          }, le, Ge), (0, Be.j)(null, null, de, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "vOffset" in ee,
              get: ee => ee.vOffset,
              set: (ee, Me) => {
                ee.vOffset = Me
              }
            },
            metadata: Ee
          }, Ve, ye), (0, Be.j)(null, null, Ze, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "uScale" in ee,
              get: ee => ee.uScale,
              set: (ee, Me) => {
                ee.uScale = Me
              }
            },
            metadata: Ee
          }, Le, Ce), (0, Be.j)(null, null, Se, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "vScale" in ee,
              get: ee => ee.vScale,
              set: (ee, Me) => {
                ee.vScale = Me
              }
            },
            metadata: Ee
          }, We, Ye), (0, Be.j)(null, null, re, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: ee => "uAng" in ee,
              get: ee => ee.uAng,
              set: (ee, Me) => {
                ee.uAng = Me
              }
            },
            metadata: Ee
          }, Te, xe), (0, Be.j)(null, null, Ie, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: ee => "vAng" in ee,
              get: ee => ee.vAng,
              set: (ee, Me) => {
                ee.vAng = Me
              }
            },
            metadata: Ee
          }, He, qe), (0, Be.j)(null, null, De, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: ee => "wAng" in ee,
              get: ee => ee.wAng,
              set: (ee, Me) => {
                ee.wAng = Me
              }
            },
            metadata: Ee
          }, ze, pe), (0, Be.j)(null, null, be, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ee => "uRotationCenter" in ee,
              get: ee => ee.uRotationCenter,
              set: (ee, Me) => {
                ee.uRotationCenter = Me
              }
            },
            metadata: Ee
          }, ce, je), (0, Be.j)(null, null, ve, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ee => "vRotationCenter" in ee,
              get: ee => ee.vRotationCenter,
              set: (ee, Me) => {
                ee.vRotationCenter = Me
              }
            },
            metadata: Ee
          }, se, he), (0, Be.j)(null, null, ne, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ee => "wRotationCenter" in ee,
              get: ee => ee.wRotationCenter,
              set: (ee, Me) => {
                ee.wRotationCenter = Me
              }
            },
            metadata: Ee
          }, te, eM), (0, Be.j)(null, null, Ae, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: ee => "homogeneousRotationInUVTransform" in ee,
              get: ee => ee.homogeneousRotationInUVTransform,
              set: (ee, Me) => {
                ee.homogeneousRotationInUVTransform = Me
              }
            },
            metadata: Ee
          }, MM, PM), Ee && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ee
          })
        })(), ee.SerializeBuffers = !0, ee.ForceSerializeBuffers = !1, ee.OnTextureLoadErrorObservable = new Ee.d, ee._SerializeInternalTextureUniqueId = !1, ee._CubeTextureParser = (ee, Me, Pe) => {
          throw (0, ge.j)("CubeTexture")
        }, ee._CreateMirror = (ee, Me, Pe, Be) => {
          throw (0, ge.j)("MirrorTexture")
        }, ee._CreateRenderTargetTexture = (ee, Me, Pe, Be, fe) => {
          throw (0, ge.j)("RenderTargetTexture")
        }, ee.NEAREST_SAMPLINGMODE = 1, ee.NEAREST_NEAREST_MIPLINEAR = 8, ee.BILINEAR_SAMPLINGMODE = 2, ee.LINEAR_LINEAR_MIPNEAREST = 11, ee.TRILINEAR_SAMPLINGMODE = 3, ee.LINEAR_LINEAR_MIPLINEAR = 3, ee.NEAREST_NEAREST_MIPNEAREST = 4, ee.NEAREST_LINEAR_MIPNEAREST = 5, ee.NEAREST_LINEAR_MIPLINEAR = 6, ee.NEAREST_LINEAR = 7, ee.NEAREST_NEAREST = 1, ee.LINEAR_NEAREST_MIPNEAREST = 9, ee.LINEAR_NEAREST_MIPLINEAR = 10, ee.LINEAR_LINEAR = 2, ee.LINEAR_NEAREST = 12, ee.EXPLICIT_MODE = 0, ee.SPHERICAL_MODE = 1, ee.PLANAR_MODE = 2, ee.CUBIC_MODE = 3, ee.PROJECTION_MODE = 4, ee.SKYBOX_MODE = 5, ee.INVCUBIC_MODE = 6, ee.EQUIRECTANGULAR_MODE = 7, ee.FIXED_EQUIRECTANGULAR_MODE = 8, ee.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ee.CLAMP_ADDRESSMODE = 0, ee.WRAP_ADDRESSMODE = 1, ee.MIRROR_ADDRESSMODE = 2, ee.UseSerializedUrlIfAny = !1, ee
      })(),
      Se = !1;

    function re() {
      Se || (Se = !0, (0, Fe.h)("BABYLON.Texture", Ze), ue.e._TextureParser = Ze.Parse)
    }
  },
  43028: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      constructor(ee, Me) {
        this.width = ee, this.height = Me
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let ee = 0 | this.width;
        return ee = 397 * ee ^ this.height, ee
      }
      tV(ee) {
        this.width = ee.width, this.height = ee.height
      }
      FPe(ee, Me) {
        return this.width = ee, this.height = Me, this
      }
      set(ee, Me) {
        return this.FPe(ee, Me)
      }
      multiplyByFloats(ee, Me) {
        return new Be(this.width * ee, this.height * Me)
      }
      clone() {
        return new Be(this.width, this.height)
      }
      equals(ee) {
        return !!ee && (this.width === ee.width && this.height === ee.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new Be(0, 0)
      }
      add(ee) {
        return new Be(this.width + ee.width, this.height + ee.height)
      }
      subtract(ee) {
        return new Be(this.width - ee.width, this.height - ee.height)
      }
      scale(ee) {
        return new Be(this.width * ee, this.height * ee)
      }
      static Lerp(ee, Me, Pe) {
        const fe = ee.width + (Me.width - ee.width) * Pe,
          Ee = ee.height + (Me.height - ee.height) * Pe;
        return new Be(fe, Ee)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);