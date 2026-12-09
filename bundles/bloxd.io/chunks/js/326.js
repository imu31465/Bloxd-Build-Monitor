export const id = 326;
export const ids = [326];
export const modules = {
  44871: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    let le = !1
  },
  44410: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => we
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(40942),
      Re = je(40916),
      ne = je(40933),
      Ye = je(41789),
      re = je(44432);
    class oe {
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
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = re.c.Zero(), this._cachedBaseSize = re.c.Zero(), this._initialSamplingMode = 2, this._texture = oe._IsRenderTargetWrapper(ee) ? ee.texture : ee, this._texture && (this._engine = this._texture.Dw(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(ee, this._texture, this._texture.generateMipMaps && Qe)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var Ke, ie = je(44441),
      Ae = je(44307);
    let we = (() => {
      var ee;
      let Qe, je, re, Ke, Ae, we, fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge, Fe, ge, te, Be, ze, Le, Te, Ue, qe, Je = oe,
        We = [],
        Ce = [],
        ye = [],
        Ie = [],
        He = [],
        se = [],
        be = [],
        de = [],
        ke = [],
        Oe = [],
        Xe = [],
        xe = [],
        Ee = [],
        Ve = [],
        ue = [],
        Ze = [],
        De = [],
        eQ = [],
        QQ = [],
        jQ = [],
        lQ = [],
        MQ = [],
        aQ = [],
        RQ = [],
        nQ = [],
        YQ = [],
        rQ = [],
        oQ = [],
        KQ = [],
        iQ = [],
        AQ = [];
      return ee = class extends Je {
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
          this.yE()?.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(ee) {
          ee !== this.isRGBD && (this._texture && (this._texture._isRGBD = ee), this.yE()?.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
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
          return this._uid || (this._uid = (0, Ye.d)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(ee) {
          this._onDisposeObserver && this.sE.remove(this._onDisposeObserver), this._onDisposeObserver = this.sE.add(ee)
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
        constructor(Qe) {
          let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, le.k)(this, We), (0, le.k)(this, Ce, void 0)), this.name = ((0, le.k)(this, ye), (0, le.k)(this, Ie, void 0)), this.displayName = ((0, le.k)(this, He), (0, le.k)(this, se, void 0)), this.metadata = ((0, le.k)(this, be), (0, le.k)(this, de, null)), this._internalMetadata = (0, le.k)(this, ke), this.reservedDataStore = null, this._hasAlpha = (0, le.k)(this, Oe, !1), this._getAlphaFromRGB = ((0, le.k)(this, Xe), (0, le.k)(this, xe, !1)), this.level = ((0, le.k)(this, Ee), (0, le.k)(this, Ve, 1)), this._coordinatesIndex = ((0, le.k)(this, ue), (0, le.k)(this, Ze, 0)), this.optimizeUVAllocation = ((0, le.k)(this, De), (0, le.k)(this, eQ, !0)), this._coordinatesMode = ((0, le.k)(this, QQ), (0, le.k)(this, jQ, 0)), this.wrapR = ((0, le.k)(this, lQ), (0, le.k)(this, MQ, 1)), this.anisotropicFilteringLevel = ((0, le.k)(this, aQ), (0, le.k)(this, RQ, ee.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, le.k)(this, nQ), !1), this._gammaSpace = !0, this.invertZ = (0, le.k)(this, YQ, !1), this.lodLevelInAlpha = ((0, le.k)(this, rQ), (0, le.k)(this, oQ, !1)), this._dominantDirection = ((0, le.k)(this, KQ), null), this.isRenderTarget = (0, le.k)(this, iQ, !1), this._prefiltered = ((0, le.k)(this, AQ), !1), this._forceSerialize = !1, this.animations = [], this.sE = new ae.e, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, Qe ? ee._IsScene(Qe) ? this._scene = Qe : this._engine = Qe : this._scene = ne.b.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.Dw()), this._texture = je, this._uid = null
        }
        yE() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return Re.b.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return Re.b.IdentityReadOnly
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
        _getFromCache(ee, Qe, je, le, Me, ae) {
          const Re = this._getEngine();
          if (!Re) return null;
          const ne = Re._getUseSRGBBuffer(!!Me, Qe),
            Ye = Re.getLoadedTexturesCache();
          for (let re = 0; re < Ye.length; re++) {
            const Re = Ye[re];
            if ((void 0 === Me || ne === Re._useSRGBBuffer) && (void 0 === le || le === Re.invertY) && Re.url === ee && Re.generateMipMaps === !Qe && (!je || je === Re.samplingMode) && (void 0 === ae || ae === Re.isCube)) return Re.incrementReferences(), Re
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
          const ee = this.yE();
          ee && ee.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            Ye = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const re = this._getEngine();
          if (!re) return null;
          const oe = this.getSize();
          let Ke = oe.width,
            ie = oe.height;
          0 !== Qe && (Ke /= Math.pow(2, Qe), ie /= Math.pow(2, Qe), Ke = Math.round(Ke), ie = Math.round(ie)), ne = Math.min(Ke, ne), Ye = Math.min(ie, Ye);
          try {
            return this._texture.isCube || this._texture.is2DArray ? re._readTexturePixels(this._texture, ne, Ye, ee, Qe, je, le, Me, ae, Re) : re._readTexturePixels(this._texture, ne, Ye, -1, Qe, je, le, Me, ae, Re)
          } catch (Ae) {
            return null
          }
        }
        _readPixelsSync() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const ae = this.getSize();
          let Re = ae.width,
            ne = ae.height;
          const Ye = this._getEngine();
          if (!Ye) return null;
          0 != Qe && (Re /= Math.pow(2, Qe), ne /= Math.pow(2, Qe), Re = Math.round(Re), ne = Math.round(ne));
          try {
            return this._texture.isCube ? Ye._readTexturePixelsSync(this._texture, Re, ne, ee, Qe, je, le, Me) : Ye._readTexturePixelsSync(this._texture, Re, ne, -1, Qe, je, le, Me)
          } catch (re) {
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
          this.sE.notifyObservers(this), this.sE.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !ee) return null;
          const Qe = ie.c.Serialize(this);
          return ie.c.AppendSerializedAnimations(this, Qe), Qe
        }
        static WhenAllReady(ee, Qe) {
          let je = ee.length;
          if (0 !== je)
            for (let le = 0; le < ee.length; le++) {
              const Me = ee[le];
              if (Me.isReady()) 0 === --je && Qe();
              else {
                const ee = Me.onLoadObservable;
                ee ? ee.addOnce((() => {
                  0 === --je && Qe()
                })) : 0 === --je && Qe()
              }
            } else Qe()
        }
        static _IsScene(ee) {
          return "Scene" === ee.getClassName()
        }
      }, (() => {
        const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Je[Symbol.metadata] ?? null) : void 0;
        Qe = [(0, Me.J)()], je = [(0, Me.J)()], re = [(0, Me.J)()], Ke = [(0, Me.J)()], Ae = [(0, Me.J)("hasAlpha")], we = [(0, Me.J)("getAlphaFromRGB")], fe = [(0, Me.J)()], Ne = [(0, Me.J)("coordinatesIndex")], Pe = [(0, Me.J)()], me = [(0, Me.J)("coordinatesMode")], pe = [(0, Me.J)()], ce = [(0, Me.J)()], ve = [(0, Me.J)()], Se = [(0, Me.J)()], he = [(0, Me.J)()], Ge = [(0, Me.J)()], Fe = [(0, Me.J)()], ge = [(0, Me.J)()], te = [(0, Me.J)()], Be = [(0, Me.J)()], ze = [(0, Me.J)()], Le = [(0, Me.J)()], Te = [(0, Me.J)()], Ue = [(0, Me.B)()], qe = [(0, Me.J)()], (0, le.h)(ee, null, pe, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: ee => "wrapU" in ee,
            get: ee => ee.wrapU
          },
          metadata: ae
        }, null, We), (0, le.h)(ee, null, ce, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: ee => "wrapV" in ee,
            get: ee => ee.wrapV
          },
          metadata: ae
        }, null, We), (0, le.h)(ee, null, he, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: ee => "isCube" in ee,
            get: ee => ee.isCube
          },
          metadata: ae
        }, null, We), (0, le.h)(ee, null, Ge, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: ee => "is3D" in ee,
            get: ee => ee.is3D
          },
          metadata: ae
        }, null, We), (0, le.h)(ee, null, Fe, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: ee => "is2DArray" in ee,
            get: ee => ee.is2DArray
          },
          metadata: ae
        }, null, We), (0, le.h)(ee, null, ge, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: ee => "gammaSpace" in ee,
            get: ee => ee.gammaSpace
          },
          metadata: ae
        }, null, We), (0, le.h)(ee, null, ze, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: ee => "lodGenerationOffset" in ee,
            get: ee => ee.lodGenerationOffset
          },
          metadata: ae
        }, null, We), (0, le.h)(ee, null, Le, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: ee => "lodGenerationScale" in ee,
            get: ee => ee.lodGenerationScale
          },
          metadata: ae
        }, null, We), (0, le.h)(ee, null, Te, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: ee => "linearSpecularLOD" in ee,
            get: ee => ee.linearSpecularLOD
          },
          metadata: ae
        }, null, We), (0, le.h)(ee, null, Ue, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "irradianceTexture" in ee,
            get: ee => ee.irradianceTexture
          },
          metadata: ae
        }, null, We), (0, le.h)(null, null, Qe, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ee => "uniqueId" in ee,
            get: ee => ee.uniqueId,
            set: (ee, Qe) => {
              ee.uniqueId = Qe
            }
          },
          metadata: ae
        }, Ce, ye), (0, le.h)(null, null, je, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ee => "name" in ee,
            get: ee => ee.name,
            set: (ee, Qe) => {
              ee.name = Qe
            }
          },
          metadata: ae
        }, Ie, He), (0, le.h)(null, null, re, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: ee => "displayName" in ee,
            get: ee => ee.displayName,
            set: (ee, Qe) => {
              ee.displayName = Qe
            }
          },
          metadata: ae
        }, se, be), (0, le.h)(null, null, Ke, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ee => "metadata" in ee,
            get: ee => ee.metadata,
            set: (ee, Qe) => {
              ee.metadata = Qe
            }
          },
          metadata: ae
        }, de, ke), (0, le.h)(null, null, Ae, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "_hasAlpha" in ee,
            get: ee => ee._hasAlpha,
            set: (ee, Qe) => {
              ee._hasAlpha = Qe
            }
          },
          metadata: ae
        }, Oe, Xe), (0, le.h)(null, null, we, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: ee => "_getAlphaFromRGB" in ee,
            get: ee => ee._getAlphaFromRGB,
            set: (ee, Qe) => {
              ee._getAlphaFromRGB = Qe
            }
          },
          metadata: ae
        }, xe, Ee), (0, le.h)(null, null, fe, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: ee => "level" in ee,
            get: ee => ee.level,
            set: (ee, Qe) => {
              ee.level = Qe
            }
          },
          metadata: ae
        }, Ve, ue), (0, le.h)(null, null, Ne, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: ee => "_coordinatesIndex" in ee,
            get: ee => ee._coordinatesIndex,
            set: (ee, Qe) => {
              ee._coordinatesIndex = Qe
            }
          },
          metadata: ae
        }, Ze, De), (0, le.h)(null, null, Pe, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: ee => "optimizeUVAllocation" in ee,
            get: ee => ee.optimizeUVAllocation,
            set: (ee, Qe) => {
              ee.optimizeUVAllocation = Qe
            }
          },
          metadata: ae
        }, eQ, QQ), (0, le.h)(null, null, me, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "_coordinatesMode" in ee,
            get: ee => ee._coordinatesMode,
            set: (ee, Qe) => {
              ee._coordinatesMode = Qe
            }
          },
          metadata: ae
        }, jQ, lQ), (0, le.h)(null, null, ve, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: ee => "wrapR" in ee,
            get: ee => ee.wrapR,
            set: (ee, Qe) => {
              ee.wrapR = Qe
            }
          },
          metadata: ae
        }, MQ, aQ), (0, le.h)(null, null, Se, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: ee => "anisotropicFilteringLevel" in ee,
            get: ee => ee.anisotropicFilteringLevel,
            set: (ee, Qe) => {
              ee.anisotropicFilteringLevel = Qe
            }
          },
          metadata: ae
        }, RQ, nQ), (0, le.h)(null, null, te, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "invertZ" in ee,
            get: ee => ee.invertZ,
            set: (ee, Qe) => {
              ee.invertZ = Qe
            }
          },
          metadata: ae
        }, YQ, rQ), (0, le.h)(null, null, Be, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "lodLevelInAlpha" in ee,
            get: ee => ee.lodLevelInAlpha,
            set: (ee, Qe) => {
              ee.lodLevelInAlpha = Qe
            }
          },
          metadata: ae
        }, oQ, KQ), (0, le.h)(null, null, qe, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: ee => "isRenderTarget" in ee,
            get: ee => ee.isRenderTarget,
            set: (ee, Qe) => {
              ee.isRenderTarget = Qe
            }
          },
          metadata: ae
        }, iQ, AQ), ae && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ae
        })
      })(), ee.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, ee
    })();
    (Ke = we.prototype).forceSphericalPolynomialsRecompute ?? (Ke.forceSphericalPolynomialsRecompute = (0, Ae.k)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(we.prototype, "sphericalPolynomial") || Object.defineProperty(we.prototype, "sphericalPolynomial", (0, Ae.h)("BaseTexture", "sphericalPolynomial"))
  },
  44912: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ve,
      d: () => pe
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(40942),
      Re = je(40916),
      ne = je(44410),
      Ye = je(40959),
      re = je(44307),
      oe = je(44319),
      Ke = je(44529),
      ie = je(41618),
      Ae = je(44479);

    function we(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const le = Qe.width,
        Me = Qe.height;
      if (ee instanceof Float32Array) {
        let Qe = ee.byteLength / ee.BYTES_PER_ELEMENT;
        const je = new Uint8Array(Qe);
        for (; --Qe >= 0;) {
          let le = ee[Qe];
          le < 0 ? le = 0 : le > 1 && (le = 1), je[Qe] = 255 * le
        }
        ee = je
      }
      const ae = document.createElement("canvas");
      ae.width = le, ae.height = Me;
      const Re = ae.getContext("2d");
      if (!Re) return null;
      const ne = Re.createImageData(le, Me);
      if (ne.data.set(ee), Re.putImageData(ne, 0, 0), je) {
        const ee = document.createElement("canvas");
        ee.width = le, ee.height = Me;
        const Qe = ee.getContext("2d");
        return Qe ? (Qe.translate(0, Me), Qe.scale(1, -1), Qe.drawImage(ae, 0, 0), ee.toDataURL("image/png")) : null
      }
      return ae.toDataURL("image/png")
    }

    function fe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const le = ee.getInternalTexture();
      if (!le) return null;
      const Me = ee._readPixelsSync(Qe, je);
      return Me ? we(Me, ee.getSize(), le.invertY) : null
    }
    async function Ne(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const le = ee.getInternalTexture();
      if (!le) return null;
      const Me = await ee.readPixels(Qe, je);
      return Me ? we(Me, ee.getSize(), le.invertY) : null
    }
    var Pe = je(44871),
      me = je(44441);
    let pe = (() => {
        var ee;
        let Qe, je, we, pe, ce, ve, Se, he, Ge, Fe, ge, te, Be, ze = ne.c,
          Le = [],
          Te = [],
          Ue = [],
          qe = [],
          Je = [],
          We = [],
          Ce = [],
          ye = [],
          Ie = [],
          He = [],
          se = [],
          be = [],
          de = [],
          ke = [],
          Oe = [],
          Xe = [],
          xe = [],
          Ee = [],
          Ve = [],
          ue = [],
          Ze = [],
          De = [],
          eQ = [],
          QQ = [],
          jQ = [];
        return ee = class extends ze {
          static _CreateVideoTexture(Qe, je, le) {
            arguments.length > 5 && void 0 !== arguments[5] || ee.TRILINEAR_SAMPLINGMODE;
            throw (0, re.m)("VideoTexture")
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
          constructor(Qe, je, Me, Re) {
            let ne, Ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.TRILINEAR_SAMPLINGMODE,
              re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ke = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              ie = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Ae = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              we = arguments.length > 9 ? arguments[9] : void 0,
              fe = arguments.length > 10 ? arguments[10] : void 0,
              Ne = arguments.length > 11 ? arguments[11] : void 0,
              me = arguments.length > 12 ? arguments[12] : void 0,
              pe = arguments.length > 13 ? arguments[13] : void 0;
            super(je), this.url = ((0, le.k)(this, Le), (0, le.k)(this, Te, null)), this.uOffset = ((0, le.k)(this, Ue), (0, le.k)(this, qe, 0)), this.vOffset = ((0, le.k)(this, Je), (0, le.k)(this, We, 0)), this.uScale = ((0, le.k)(this, Ce), (0, le.k)(this, ye, 1)), this.vScale = ((0, le.k)(this, Ie), (0, le.k)(this, He, 1)), this.uAng = ((0, le.k)(this, se), (0, le.k)(this, be, 0)), this.vAng = ((0, le.k)(this, de), (0, le.k)(this, ke, 0)), this.wAng = ((0, le.k)(this, Oe), (0, le.k)(this, Xe, 0)), this.uRotationCenter = ((0, le.k)(this, xe), (0, le.k)(this, Ee, .5)), this.vRotationCenter = ((0, le.k)(this, Ve), (0, le.k)(this, ue, .5)), this.wRotationCenter = ((0, le.k)(this, Ze), (0, le.k)(this, De, .5)), this.homogeneousRotationInUVTransform = ((0, le.k)(this, eQ), (0, le.k)(this, QQ, !1)), this.inspectableCustomProperties = ((0, le.k)(this, jQ), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new ae.e, this._isBlocking = !0, this.name = Qe || "", this.url = Qe;
            let ce = !1,
              ve = null,
              Se = !0;
            "object" === typeof Me && null !== Me ? (ne = Me.noMipmap ?? !1, Re = Me.invertY ?? !Pe.e, Ye = Me.samplingMode ?? ee.TRILINEAR_SAMPLINGMODE, re = Me.onLoad ?? null, Ke = Me.onError ?? null, ie = Me.buffer ?? null, Ae = Me.deleteBuffer ?? !1, we = Me.format, fe = Me.mimeType, Ne = Me.loaderOptions, me = Me.creationFlags, ce = Me.useSRGBBuffer ?? !1, ve = Me.internalTexture ?? null, Se = Me.gammaSpace ?? Se, pe = Me.forcedExtension ?? pe) : ne = !!Me, this._gammaSpace = Se, this._noMipmap = ne, this._invertY = void 0 === Re ? !Pe.e : Re, this._initialSamplingMode = Ye, this._buffer = ie, this._deleteBuffer = Ae, this._mimeType = fe, this._loaderOptions = Ne, this._creationFlags = me, this._useSRGBBuffer = ce, this._forcedExtension = pe, void 0 !== we && (this._format = we);
            const he = this.yE(),
              Ge = this._getEngine();
            if (!Ge) return;
            Ge.onBeforeTextureInitObservable.notifyObservers(this);
            const Fe = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), re && re(), !this.isBlocking && he && he.resetCachedMaterial()
              },
              ge = (Qe, je) => {
                this._loadingError = !0, this._errorObject = {
                  message: Qe,
                  exception: je
                }, Ke && Ke(Qe, je), ee.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !ve) return this._delayedOnLoad = Fe, void(this._delayedOnError = ge);
            if (this._texture = ve ?? this._getFromCache(this.url, ne, Ye, this._invertY, ce, this.isCube), this._texture)
              if (this._texture.isReady) oe.e.SetImmediate((() => Fe()));
              else {
                const ee = this._texture.onLoadedObservable.add(Fe);
                this._texture.onErrorObservable.add((Qe => {
                  ge(Qe.message, Qe.exception), this._texture?.onLoadedObservable.remove(ee)
                }))
              }
            else if (he && he.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Fe, this._delayedOnError = ge;
            else {
              try {
                this._texture = Ge.createTexture(this.url, ne, this._invertY, he, Ye, Fe, ge, this._buffer, void 0, this._format, this._forcedExtension, fe, Ne, me, ce)
              } catch (te) {
                throw ge("error loading", te), te
              }
              Ae && (this._buffer = null)
            }
          }
          updateURL(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              je = arguments.length > 2 ? arguments[2] : void 0,
              le = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.yE().markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ee), this.url = ee, this._buffer = Qe, this._forcedExtension = le, this.delayLoadState = 4;
            const Me = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              Me ? Me() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), je && je()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const ee = this.yE();
            if (!ee) return;
            let Qe = this.url;
            !Qe && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Qe = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Qe, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? oe.e.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ee.Dw().createTexture(Qe, this._noMipmap, this._invertY, ee, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(ee, Qe, je, le) {
            ee *= this._cachedUScale, Qe *= this._cachedVScale, ee -= this.uRotationCenter * this._cachedUScale, Qe -= this.vRotationCenter * this._cachedVScale, je -= this.wRotationCenter, Re.q.TransformCoordinatesFromFloatsToRef(ee, Qe, je, this._rowGenerationMatrix, le), le.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, le.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, le.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ee === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ee, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Re.b.Zero(), this._rowGenerationMatrix = new Re.b, this._t0 = Re.q.Zero(), this._t1 = Re.q.Zero(), this._t2 = Re.q.Zero()), Re.b.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Re.b.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Re.m.Matrix[0]), Re.b.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Re.m.Matrix[1]), Re.b.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Re.m.Matrix[2]), Re.b.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Re.m.Matrix[3]), Re.m.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Re.m.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Re.m.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Re.m.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.Zre(this._t0), this._t2.Zre(this._t0), Re.b.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Qe = this.yE();
            if (!Qe) return this._cachedTextureMatrix;
            const je = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && je !== this._cachedIdentity3x2 && Qe.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Qe = this.yE();
            if (!Qe) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== ee.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Qe.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Re.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Re.b.Zero());
            const je = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case ee.PLANAR_MODE:
                Re.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case ee.PROJECTION_MODE: {
                Re.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const ee = Qe.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = ee.updateFlag, ee.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Re.b.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return je && Qe.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Qe = {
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
            return me.c.Clone((() => new ee(this._texture ? this._texture.url : null, this.yE(), Qe)), this)
          }
          serialize() {
            const Qe = this.name;
            ee.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const je = super.serialize(ee._SerializeInternalTextureUniqueId);
            if (!je) return null;
            if (ee.SerializeBuffers || ee.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) je.base64String = this._buffer, je.name = je.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const ee = this.mimeType || "image/png";
              je.base64String = `data:${ee};base64,${(0,Ae.h)(this._buffer)}`
            } else(ee.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (je.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? fe(this) : Ne(this));
            return je.invertY = this._invertY, je.samplingMode = this.samplingMode, je._creationFlags = this._creationFlags, je._useSRGBBuffer = this._useSRGBBuffer, ee._SerializeInternalTextureUniqueId && (je.internalTextureUniqueId = this._texture?.uniqueId), je.internalTextureLabel = this._texture?.label, je.noMipmap = this._noMipmap, this.name = Qe, je
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Qe, je, le) {
            if (Qe.customType) {
              const ee = Ke.b.Instantiate(Qe.customType).Parse(Qe, je, le);
              return Qe.samplingMode && ee.updateSamplingMode && ee._samplingMode && ee._samplingMode !== Qe.samplingMode && ee.updateSamplingMode(Qe.samplingMode), ee
            }
            if (Qe.isCube && !Qe.isRenderTarget) return ee._CubeTextureParser(Qe, je, le);
            const Me = void 0 !== Qe.internalTextureUniqueId;
            if (!Qe.name && !Qe.isRenderTarget && !Me) return null;
            let ae;
            if (Me) {
              const ee = je.Dw().getLoadedTexturesCache();
              for (const je of ee)
                if (je.uniqueId === Qe.internalTextureUniqueId) {
                  ae = je;
                  break
                }
            }
            const Re = ee => {
              if (ee && ee._texture && (ee._texture._cachedWrapU = null, ee._texture._cachedWrapV = null, ee._texture._cachedWrapR = null), Qe.samplingMode) {
                const je = Qe.samplingMode;
                ee && ee.samplingMode !== je && ee.updateSamplingMode(je)
              }
              if (ee && Qe.animations)
                for (let je = 0; je < Qe.animations.length; je++) {
                  const le = Qe.animations[je],
                    Me = (0, Ye.c)("BABYLON.Animation");
                  Me && ee.animations.push(Me.Parse(le))
                }
              ee && ee._texture && (Me && !ae && ee._texture._setUniqueId(Qe.internalTextureUniqueId), ee._texture.label = Qe.internalTextureLabel)
            };
            return me.c.Parse((() => {
              let Me = !0;
              if (Qe.noMipmap && (Me = !1), Qe.mirrorPlane) {
                const le = ee._CreateMirror(Qe.name, Qe.renderTargetSize, je, Me);
                return le._waitingRenderList = Qe.renderList, le.mirrorPlane = ie.c.FromArray(Qe.mirrorPlane), Re(le), le
              }
              if (Qe.isRenderTarget && !Qe.base64String) {
                let le = null;
                if (Qe.isCube) {
                  if (je.reflectionProbes)
                    for (let ee = 0; ee < je.reflectionProbes.length; ee++) {
                      const le = je.reflectionProbes[ee];
                      if (le.name === Qe.name) return le.cubeTexture
                    }
                } else le = ee._CreateRenderTargetTexture(Qe.name, Qe.renderTargetSize, je, Me, Qe._creationFlags ?? 0), le._waitingRenderList = Qe.renderList;
                return Re(le), le
              }
              if (Qe.isVideo) {
                const ae = ee._CreateVideoTexture(le + (Qe.url || Qe.name), le + (Qe.src || Qe.url), je, Me, Qe.invertY, Qe.samplingMode, Qe.settings || {});
                return Re(ae), ae
              } {
                let ne;
                if ("string" === typeof Qe.base64String && Qe.base64String && !ae) {
                  const le = {
                      buffer: Qe.base64String,
                      noMipmap: !Me,
                      invertY: Qe.invertY,
                      samplingMode: Qe.samplingMode,
                      useSRGBBuffer: Qe._useSRGBBuffer ?? !1,
                      creationFlags: Qe._creationFlags ?? 0,
                      onLoad: () => {
                        Re(ne)
                      }
                    },
                    ae = Qe.base64String,
                    Ye = ae.startsWith("data:") ? ae.substring(5) : ae;
                  ne = ee.CreateFromBase64String("", Ye, je, le), ne.name = Qe.name
                } else {
                  let Ye;
                  Ye = Qe.name && (Qe.name.indexOf("://") > 0 || Qe.name.startsWith("data:")) ? Qe.name : le + Qe.name, Qe.url && (Qe.url.startsWith("data:") || ee.UseSerializedUrlIfAny) && (Ye = Qe.url);
                  const re = {
                    noMipmap: !Me,
                    invertY: Qe.invertY,
                    samplingMode: Qe.samplingMode,
                    useSRGBBuffer: Qe._useSRGBBuffer ?? !1,
                    creationFlags: Qe._creationFlags ?? 0,
                    onLoad: () => {
                      Re(ne)
                    },
                    internalTexture: ae
                  };
                  ne = new ee(Ye, je, re)
                }
                return ne
              }
            }), Qe, je)
          }
          static CreateFromBase64String(Qe, je, le, Me, ae) {
            let Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee.TRILINEAR_SAMPLINGMODE;
            return new ee("data:" + je, le, Me, ae, Re, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Qe, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Qe, je, le) {
            let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ae = arguments.length > 4 ? arguments[4] : void 0,
              Re = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ee.TRILINEAR_SAMPLINGMODE,
              Ye = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              re = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              oe = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              Ke = arguments.length > 10 ? arguments[10] : void 0,
              ie = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Qe.substring(0, 5) && (Qe = "data:" + Qe), new ee(Qe, le, ae, Re, ne, Ye, re, je, Me, oe, void 0, void 0, Ke, ie)
          }
        }, (() => {
          const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(ze[Symbol.metadata] ?? null) : void 0;
          Qe = [(0, Me.J)()], je = [(0, Me.J)()], we = [(0, Me.J)()], pe = [(0, Me.J)()], ce = [(0, Me.J)()], ve = [(0, Me.J)()], Se = [(0, Me.J)()], he = [(0, Me.J)()], Ge = [(0, Me.J)()], Fe = [(0, Me.J)()], ge = [(0, Me.J)()], te = [(0, Me.J)()], Be = [(0, Me.J)()], (0, le.h)(ee, null, Be, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: ee => "isBlocking" in ee,
              get: ee => ee.isBlocking
            },
            metadata: ae
          }, null, Le), (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ee => "url" in ee,
              get: ee => ee.url,
              set: (ee, Qe) => {
                ee.url = Qe
              }
            },
            metadata: ae
          }, Te, Ue), (0, le.h)(null, null, je, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "uOffset" in ee,
              get: ee => ee.uOffset,
              set: (ee, Qe) => {
                ee.uOffset = Qe
              }
            },
            metadata: ae
          }, qe, Je), (0, le.h)(null, null, we, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "vOffset" in ee,
              get: ee => ee.vOffset,
              set: (ee, Qe) => {
                ee.vOffset = Qe
              }
            },
            metadata: ae
          }, We, Ce), (0, le.h)(null, null, pe, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "uScale" in ee,
              get: ee => ee.uScale,
              set: (ee, Qe) => {
                ee.uScale = Qe
              }
            },
            metadata: ae
          }, ye, Ie), (0, le.h)(null, null, ce, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "vScale" in ee,
              get: ee => ee.vScale,
              set: (ee, Qe) => {
                ee.vScale = Qe
              }
            },
            metadata: ae
          }, He, se), (0, le.h)(null, null, ve, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: ee => "uAng" in ee,
              get: ee => ee.uAng,
              set: (ee, Qe) => {
                ee.uAng = Qe
              }
            },
            metadata: ae
          }, be, de), (0, le.h)(null, null, Se, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: ee => "vAng" in ee,
              get: ee => ee.vAng,
              set: (ee, Qe) => {
                ee.vAng = Qe
              }
            },
            metadata: ae
          }, ke, Oe), (0, le.h)(null, null, he, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: ee => "wAng" in ee,
              get: ee => ee.wAng,
              set: (ee, Qe) => {
                ee.wAng = Qe
              }
            },
            metadata: ae
          }, Xe, xe), (0, le.h)(null, null, Ge, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ee => "uRotationCenter" in ee,
              get: ee => ee.uRotationCenter,
              set: (ee, Qe) => {
                ee.uRotationCenter = Qe
              }
            },
            metadata: ae
          }, Ee, Ve), (0, le.h)(null, null, Fe, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ee => "vRotationCenter" in ee,
              get: ee => ee.vRotationCenter,
              set: (ee, Qe) => {
                ee.vRotationCenter = Qe
              }
            },
            metadata: ae
          }, ue, Ze), (0, le.h)(null, null, ge, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: ee => "wRotationCenter" in ee,
              get: ee => ee.wRotationCenter,
              set: (ee, Qe) => {
                ee.wRotationCenter = Qe
              }
            },
            metadata: ae
          }, De, eQ), (0, le.h)(null, null, te, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: ee => "homogeneousRotationInUVTransform" in ee,
              get: ee => ee.homogeneousRotationInUVTransform,
              set: (ee, Qe) => {
                ee.homogeneousRotationInUVTransform = Qe
              }
            },
            metadata: ae
          }, QQ, jQ), ae && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ae
          })
        })(), ee.SerializeBuffers = !0, ee.ForceSerializeBuffers = !1, ee.OnTextureLoadErrorObservable = new ae.e, ee._SerializeInternalTextureUniqueId = !1, ee._CubeTextureParser = (ee, Qe, je) => {
          throw (0, re.m)("CubeTexture")
        }, ee._CreateMirror = (ee, Qe, je, le) => {
          throw (0, re.m)("MirrorTexture")
        }, ee._CreateRenderTargetTexture = (ee, Qe, je, le, Me) => {
          throw (0, re.m)("RenderTargetTexture")
        }, ee.NEAREST_SAMPLINGMODE = 1, ee.NEAREST_NEAREST_MIPLINEAR = 8, ee.BILINEAR_SAMPLINGMODE = 2, ee.LINEAR_LINEAR_MIPNEAREST = 11, ee.TRILINEAR_SAMPLINGMODE = 3, ee.LINEAR_LINEAR_MIPLINEAR = 3, ee.NEAREST_NEAREST_MIPNEAREST = 4, ee.NEAREST_LINEAR_MIPNEAREST = 5, ee.NEAREST_LINEAR_MIPLINEAR = 6, ee.NEAREST_LINEAR = 7, ee.NEAREST_NEAREST = 1, ee.LINEAR_NEAREST_MIPNEAREST = 9, ee.LINEAR_NEAREST_MIPLINEAR = 10, ee.LINEAR_LINEAR = 2, ee.LINEAR_NEAREST = 12, ee.EXPLICIT_MODE = 0, ee.SPHERICAL_MODE = 1, ee.PLANAR_MODE = 2, ee.CUBIC_MODE = 3, ee.PROJECTION_MODE = 4, ee.SKYBOX_MODE = 5, ee.INVCUBIC_MODE = 6, ee.EQUIRECTANGULAR_MODE = 7, ee.FIXED_EQUIRECTANGULAR_MODE = 8, ee.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ee.CLAMP_ADDRESSMODE = 0, ee.WRAP_ADDRESSMODE = 1, ee.MIRROR_ADDRESSMODE = 2, ee.UseSerializedUrlIfAny = !1, ee
      })(),
      ce = !1;

    function ve() {
      ce || (ce = !0, (0, Ye.e)("BABYLON.Texture", pe), me.c._TextureParser = pe.Parse)
    }
  },
  44432: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    class le {
      constructor(ee, Qe) {
        this.width = ee, this.height = Qe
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
      fC(ee) {
        this.width = ee.width, this.height = ee.height
      }
      fle(ee, Qe) {
        return this.width = ee, this.height = Qe, this
      }
      set(ee, Qe) {
        return this.fle(ee, Qe)
      }
      multiplyByFloats(ee, Qe) {
        return new le(this.width * ee, this.height * Qe)
      }
      clone() {
        return new le(this.width, this.height)
      }
      equals(ee) {
        return !!ee && (this.width === ee.width && this.height === ee.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new le(0, 0)
      }
      add(ee) {
        return new le(this.width + ee.width, this.height + ee.height)
      }
      subtract(ee) {
        return new le(this.width - ee.width, this.height - ee.height)
      }
      scale(ee) {
        return new le(this.width * ee, this.height * ee)
      }
      static Lerp(ee, Qe, je) {
        const Me = ee.width + (Qe.width - ee.width) * je,
          ae = ee.height + (Qe.height - ee.height) * je;
        return new le(Me, ae)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);