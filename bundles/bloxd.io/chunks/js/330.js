export const id = 330;
export const ids = [330];
export const modules = {
  45198: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    let tN = !1
  },
  44778: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => BN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(41280),
      uN = eN(41256),
      KN = eN(41274),
      HN = eN(42121),
      FN = eN(44791);
    class fN {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(NN) {
        this._wrapU = NN
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(NN) {
        this._wrapV = NN
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(NN) {
        this._texture && (this._texture.isCube = NN)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(NN) {
        this._texture && (this._texture.is3D = NN)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(NN) {
        this._texture && (this._texture.is2DArray = NN)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(NN) {
        return void 0 !== NN?.shareDepth
      }
      constructor(NN) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = FN.c.Zero(), this._cachedBaseSize = FN.c.Zero(), this._initialSamplingMode = 2, this._texture = fN._IsRenderTargetWrapper(NN) ? NN.texture : NN, this._texture && (this._engine = this._texture.zB(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(NN, this._texture, this._texture.generateMipMaps && nN)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var rN, dN = eN(44795),
      LN = eN(44658);
    let BN = (() => {
      var NN;
      let nN, eN, FN, rN, LN, BN, jN, TN, hN, RN, XN, YN, gN, JN, iN, wN, ZN, bN, GN, sN, cN, oN, yN, CN, MN, DN = fN,
        pN = [],
        vN = [],
        IN = [],
        SN = [],
        kN = [],
        UN = [],
        QN = [],
        lN = [],
        xN = [],
        aN = [],
        PN = [],
        EN = [],
        mN = [],
        WN = [],
        zN = [],
        qN = [],
        AN = [],
        Nn = [],
        nn = [],
        en = [],
        tn = [],
        On = [],
        Vn = [],
        un = [],
        Kn = [],
        Hn = [],
        Fn = [],
        fn = [],
        rn = [],
        dn = [],
        Ln = [];
      return NN = class extends DN {
        set hasAlpha(NN) {
          this._hasAlpha = NN
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(NN) {
          this._getAlphaFromRGB !== NN && (this._getAlphaFromRGB = NN, this._scene && this._scene.markAllMaterialsAsDirty(1, (NN => NN.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(NN) {
          this._coordinatesIndex !== NN && (this._coordinatesIndex = NN, this._scene && this._scene.markAllMaterialsAsDirty(1, (NN => NN.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(NN) {
          this._coordinatesMode !== NN && (this._coordinatesMode = NN, this._scene && this._scene.markAllMaterialsAsDirty(1, (NN => NN.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(NN) {
          this._wrapU = NN
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(NN) {
          this._wrapV = NN
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(NN) {
          this._texture ? this._texture.isCube = NN : this._isCube = NN
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(NN) {
          this._texture && (this._texture.is3D = NN)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(NN) {
          this._texture && (this._texture.is2DArray = NN)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(NN) {
          if (this._texture) {
            if (this._texture._gammaSpace === NN) return;
            this._texture._gammaSpace = NN
          } else {
            if (this._gammaSpace === NN) return;
            this._gammaSpace = NN
          }
          this.UW()?.markAllMaterialsAsDirty(1, (NN => NN.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(NN) {
          NN !== this.isRGBD && (this._texture && (this._texture._isRGBD = NN), this.UW()?.markAllMaterialsAsDirty(1, (NN => NN.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(NN) {
          this._texture && (this._texture._lodGenerationOffset = NN)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(NN) {
          this._texture && (this._texture._lodGenerationScale = NN)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(NN) {
          this._texture && (this._texture._linearSpecularLOD = NN)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(NN) {
          this._texture && (this._texture._irradianceTexture = NN)
        }
        get uid() {
          return this._uid || (this._uid = (0, HN.c)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(NN) {
          this._onDisposeObserver && this.xW.remove(this._onDisposeObserver), this._onDisposeObserver = this.xW.add(NN)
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
        constructor(nN) {
          let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, tN.m)(this, pN), (0, tN.m)(this, vN, void 0)), this.name = ((0, tN.m)(this, IN), (0, tN.m)(this, SN, void 0)), this.displayName = ((0, tN.m)(this, kN), (0, tN.m)(this, UN, void 0)), this.metadata = ((0, tN.m)(this, QN), (0, tN.m)(this, lN, null)), this._internalMetadata = (0, tN.m)(this, xN), this.reservedDataStore = null, this._hasAlpha = (0, tN.m)(this, aN, !1), this._getAlphaFromRGB = ((0, tN.m)(this, PN), (0, tN.m)(this, EN, !1)), this.level = ((0, tN.m)(this, mN), (0, tN.m)(this, WN, 1)), this._coordinatesIndex = ((0, tN.m)(this, zN), (0, tN.m)(this, qN, 0)), this.optimizeUVAllocation = ((0, tN.m)(this, AN), (0, tN.m)(this, Nn, !0)), this._coordinatesMode = ((0, tN.m)(this, nn), (0, tN.m)(this, en, 0)), this.wrapR = ((0, tN.m)(this, tn), (0, tN.m)(this, On, 1)), this.anisotropicFilteringLevel = ((0, tN.m)(this, Vn), (0, tN.m)(this, un, NN.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, tN.m)(this, Kn), !1), this._gammaSpace = !0, this.invertZ = (0, tN.m)(this, Hn, !1), this.lodLevelInAlpha = ((0, tN.m)(this, Fn), (0, tN.m)(this, fn, !1)), this._dominantDirection = ((0, tN.m)(this, rn), null), this.isRenderTarget = (0, tN.m)(this, dn, !1), this._prefiltered = ((0, tN.m)(this, Ln), !1), this._forceSerialize = !1, this.animations = [], this.xW = new VN.c, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, nN ? NN._IsScene(nN) ? this._scene = nN : this._engine = nN : this._scene = KN.e.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.zB()), this._texture = eN, this._uid = null
        }
        UW() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return uN.d.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return uN.d.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(NN) {}
        get canRescale() {
          return !1
        }
        _getFromCache(NN, nN, eN, tN, ON, VN) {
          const uN = this._getEngine();
          if (!uN) return null;
          const KN = uN._getUseSRGBBuffer(!!ON, nN),
            HN = uN.getLoadedTexturesCache();
          for (let FN = 0; FN < HN.length; FN++) {
            const uN = HN[FN];
            if ((void 0 === ON || KN === uN._useSRGBBuffer) && (void 0 === tN || tN === uN.invertY) && uN.url === NN && uN.generateMipMaps === !nN && (!eN || eN === uN.samplingMode) && (void 0 === VN || VN === uN.isCube)) return uN.incrementReferences(), uN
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
          const NN = this.UW();
          NN && NN.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            HN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const FN = this._getEngine();
          if (!FN) return null;
          const fN = this.getSize();
          let rN = fN.width,
            dN = fN.height;
          0 !== nN && (rN /= Math.pow(2, nN), dN /= Math.pow(2, nN), rN = Math.round(rN), dN = Math.round(dN)), KN = Math.min(rN, KN), HN = Math.min(dN, HN);
          try {
            return this._texture.isCube || this._texture.is2DArray ? FN._readTexturePixels(this._texture, KN, HN, NN, nN, eN, tN, ON, VN, uN) : FN._readTexturePixels(this._texture, KN, HN, -1, nN, eN, tN, ON, VN, uN)
          } catch (LN) {
            return null
          }
        }
        _readPixelsSync() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const VN = this.getSize();
          let uN = VN.width,
            KN = VN.height;
          const HN = this._getEngine();
          if (!HN) return null;
          0 != nN && (uN /= Math.pow(2, nN), KN /= Math.pow(2, nN), uN = Math.round(uN), KN = Math.round(KN));
          try {
            return this._texture.isCube ? HN._readTexturePixelsSync(this._texture, uN, KN, NN, nN, eN, tN, ON) : HN._readTexturePixelsSync(this._texture, uN, KN, -1, nN, eN, tN, ON)
          } catch (FN) {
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
            const NN = this._scene.textures.indexOf(this);
            if (NN >= 0 && this._scene.textures.splice(NN, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const NN = this._parentContainer.textures.indexOf(this);
              NN > -1 && this._parentContainer.textures.splice(NN, 1), this._parentContainer = null
            }
          }
          this.xW.notifyObservers(this), this.xW.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !NN) return null;
          const nN = dN.b.Serialize(this);
          return dN.b.AppendSerializedAnimations(this, nN), nN
        }
        static WhenAllReady(NN, nN) {
          let eN = NN.length;
          if (0 !== eN)
            for (let tN = 0; tN < NN.length; tN++) {
              const ON = NN[tN];
              if (ON.isReady()) 0 === --eN && nN();
              else {
                const NN = ON.onLoadObservable;
                NN ? NN.addOnce((() => {
                  0 === --eN && nN()
                })) : 0 === --eN && nN()
              }
            } else nN()
        }
        static _IsScene(NN) {
          return "Scene" === NN.getClassName()
        }
      }, (() => {
        const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(DN[Symbol.metadata] ?? null) : void 0;
        nN = [(0, ON.A)()], eN = [(0, ON.A)()], FN = [(0, ON.A)()], rN = [(0, ON.A)()], LN = [(0, ON.A)("hasAlpha")], BN = [(0, ON.A)("getAlphaFromRGB")], jN = [(0, ON.A)()], TN = [(0, ON.A)("coordinatesIndex")], hN = [(0, ON.A)()], RN = [(0, ON.A)("coordinatesMode")], XN = [(0, ON.A)()], YN = [(0, ON.A)()], gN = [(0, ON.A)()], JN = [(0, ON.A)()], iN = [(0, ON.A)()], wN = [(0, ON.A)()], ZN = [(0, ON.A)()], bN = [(0, ON.A)()], GN = [(0, ON.A)()], sN = [(0, ON.A)()], cN = [(0, ON.A)()], oN = [(0, ON.A)()], yN = [(0, ON.A)()], CN = [(0, ON.u)()], MN = [(0, ON.A)()], (0, tN.i)(NN, null, XN, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: NN => "wrapU" in NN,
            get: NN => NN.wrapU
          },
          metadata: VN
        }, null, pN), (0, tN.i)(NN, null, YN, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: NN => "wrapV" in NN,
            get: NN => NN.wrapV
          },
          metadata: VN
        }, null, pN), (0, tN.i)(NN, null, iN, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: NN => "isCube" in NN,
            get: NN => NN.isCube
          },
          metadata: VN
        }, null, pN), (0, tN.i)(NN, null, wN, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: NN => "is3D" in NN,
            get: NN => NN.is3D
          },
          metadata: VN
        }, null, pN), (0, tN.i)(NN, null, ZN, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: NN => "is2DArray" in NN,
            get: NN => NN.is2DArray
          },
          metadata: VN
        }, null, pN), (0, tN.i)(NN, null, bN, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: NN => "gammaSpace" in NN,
            get: NN => NN.gammaSpace
          },
          metadata: VN
        }, null, pN), (0, tN.i)(NN, null, cN, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: NN => "lodGenerationOffset" in NN,
            get: NN => NN.lodGenerationOffset
          },
          metadata: VN
        }, null, pN), (0, tN.i)(NN, null, oN, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: NN => "lodGenerationScale" in NN,
            get: NN => NN.lodGenerationScale
          },
          metadata: VN
        }, null, pN), (0, tN.i)(NN, null, yN, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: NN => "linearSpecularLOD" in NN,
            get: NN => NN.linearSpecularLOD
          },
          metadata: VN
        }, null, pN), (0, tN.i)(NN, null, CN, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: NN => "irradianceTexture" in NN,
            get: NN => NN.irradianceTexture
          },
          metadata: VN
        }, null, pN), (0, tN.i)(null, null, nN, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: NN => "uniqueId" in NN,
            get: NN => NN.uniqueId,
            set: (NN, nN) => {
              NN.uniqueId = nN
            }
          },
          metadata: VN
        }, vN, IN), (0, tN.i)(null, null, eN, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: NN => "name" in NN,
            get: NN => NN.name,
            set: (NN, nN) => {
              NN.name = nN
            }
          },
          metadata: VN
        }, SN, kN), (0, tN.i)(null, null, FN, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: NN => "displayName" in NN,
            get: NN => NN.displayName,
            set: (NN, nN) => {
              NN.displayName = nN
            }
          },
          metadata: VN
        }, UN, QN), (0, tN.i)(null, null, rN, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: NN => "metadata" in NN,
            get: NN => NN.metadata,
            set: (NN, nN) => {
              NN.metadata = nN
            }
          },
          metadata: VN
        }, lN, xN), (0, tN.i)(null, null, LN, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: NN => "_hasAlpha" in NN,
            get: NN => NN._hasAlpha,
            set: (NN, nN) => {
              NN._hasAlpha = nN
            }
          },
          metadata: VN
        }, aN, PN), (0, tN.i)(null, null, BN, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: NN => "_getAlphaFromRGB" in NN,
            get: NN => NN._getAlphaFromRGB,
            set: (NN, nN) => {
              NN._getAlphaFromRGB = nN
            }
          },
          metadata: VN
        }, EN, mN), (0, tN.i)(null, null, jN, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: NN => "level" in NN,
            get: NN => NN.level,
            set: (NN, nN) => {
              NN.level = nN
            }
          },
          metadata: VN
        }, WN, zN), (0, tN.i)(null, null, TN, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: NN => "_coordinatesIndex" in NN,
            get: NN => NN._coordinatesIndex,
            set: (NN, nN) => {
              NN._coordinatesIndex = nN
            }
          },
          metadata: VN
        }, qN, AN), (0, tN.i)(null, null, hN, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: NN => "optimizeUVAllocation" in NN,
            get: NN => NN.optimizeUVAllocation,
            set: (NN, nN) => {
              NN.optimizeUVAllocation = nN
            }
          },
          metadata: VN
        }, Nn, nn), (0, tN.i)(null, null, RN, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: NN => "_coordinatesMode" in NN,
            get: NN => NN._coordinatesMode,
            set: (NN, nN) => {
              NN._coordinatesMode = nN
            }
          },
          metadata: VN
        }, en, tn), (0, tN.i)(null, null, gN, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: NN => "wrapR" in NN,
            get: NN => NN.wrapR,
            set: (NN, nN) => {
              NN.wrapR = nN
            }
          },
          metadata: VN
        }, On, Vn), (0, tN.i)(null, null, JN, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: NN => "anisotropicFilteringLevel" in NN,
            get: NN => NN.anisotropicFilteringLevel,
            set: (NN, nN) => {
              NN.anisotropicFilteringLevel = nN
            }
          },
          metadata: VN
        }, un, Kn), (0, tN.i)(null, null, GN, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: NN => "invertZ" in NN,
            get: NN => NN.invertZ,
            set: (NN, nN) => {
              NN.invertZ = nN
            }
          },
          metadata: VN
        }, Hn, Fn), (0, tN.i)(null, null, sN, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: NN => "lodLevelInAlpha" in NN,
            get: NN => NN.lodLevelInAlpha,
            set: (NN, nN) => {
              NN.lodLevelInAlpha = nN
            }
          },
          metadata: VN
        }, fn, rn), (0, tN.i)(null, null, MN, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: NN => "isRenderTarget" in NN,
            get: NN => NN.isRenderTarget,
            set: (NN, nN) => {
              NN.isRenderTarget = nN
            }
          },
          metadata: VN
        }, dn, Ln), VN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: VN
        })
      })(), NN.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, NN
    })();
    (rN = BN.prototype).forceSphericalPolynomialsRecompute ?? (rN.forceSphericalPolynomialsRecompute = (0, LN.i)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(BN.prototype, "sphericalPolynomial") || Object.defineProperty(BN.prototype, "sphericalPolynomial", (0, LN.g)("BaseTexture", "sphericalPolynomial"))
  },
  45237: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => gN,
      d: () => XN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(41280),
      uN = eN(41256),
      KN = eN(44778),
      HN = eN(41304),
      FN = eN(44658),
      fN = eN(44668),
      rN = eN(44877),
      dN = eN(41965),
      LN = eN(44831);

    function BN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const tN = nN.width,
        ON = nN.height;
      if (NN instanceof Float32Array) {
        let nN = NN.byteLength / NN.BYTES_PER_ELEMENT;
        const eN = new Uint8Array(nN);
        for (; --nN >= 0;) {
          let tN = NN[nN];
          tN < 0 ? tN = 0 : tN > 1 && (tN = 1), eN[nN] = 255 * tN
        }
        NN = eN
      }
      const VN = document.createElement("canvas");
      VN.width = tN, VN.height = ON;
      const uN = VN.getContext("2d");
      if (!uN) return null;
      const KN = uN.createImageData(tN, ON);
      if (KN.data.set(NN), uN.putImageData(KN, 0, 0), eN) {
        const NN = document.createElement("canvas");
        NN.width = tN, NN.height = ON;
        const nN = NN.getContext("2d");
        return nN ? (nN.translate(0, ON), nN.scale(1, -1), nN.drawImage(VN, 0, 0), NN.toDataURL("image/png")) : null
      }
      return VN.toDataURL("image/png")
    }

    function jN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const tN = NN.getInternalTexture();
      if (!tN) return null;
      const ON = NN._readPixelsSync(nN, eN);
      return ON ? BN(ON, NN.getSize(), tN.invertY) : null
    }
    async function TN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const tN = NN.getInternalTexture();
      if (!tN) return null;
      const ON = await NN.readPixels(nN, eN);
      return ON ? BN(ON, NN.getSize(), tN.invertY) : null
    }
    var hN = eN(45198),
      RN = eN(44795);
    let XN = (() => {
        var NN;
        let nN, eN, BN, XN, YN, gN, JN, iN, wN, ZN, bN, GN, sN, cN = KN.c,
          oN = [],
          yN = [],
          CN = [],
          MN = [],
          DN = [],
          pN = [],
          vN = [],
          IN = [],
          SN = [],
          kN = [],
          UN = [],
          QN = [],
          lN = [],
          xN = [],
          aN = [],
          PN = [],
          EN = [],
          mN = [],
          WN = [],
          zN = [],
          qN = [],
          AN = [],
          Nn = [],
          nn = [],
          en = [];
        return NN = class extends cN {
          static _CreateVideoTexture(nN, eN, tN) {
            arguments.length > 5 && void 0 !== arguments[5] || NN.TRILINEAR_SAMPLINGMODE;
            throw (0, FN.k)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(NN) {
            this._isBlocking = NN
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(nN, eN, ON, uN) {
            let KN, HN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : NN.TRILINEAR_SAMPLINGMODE,
              FN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              rN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              dN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              LN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              BN = arguments.length > 9 ? arguments[9] : void 0,
              jN = arguments.length > 10 ? arguments[10] : void 0,
              TN = arguments.length > 11 ? arguments[11] : void 0,
              RN = arguments.length > 12 ? arguments[12] : void 0,
              XN = arguments.length > 13 ? arguments[13] : void 0;
            super(eN), this.url = ((0, tN.m)(this, oN), (0, tN.m)(this, yN, null)), this.uOffset = ((0, tN.m)(this, CN), (0, tN.m)(this, MN, 0)), this.vOffset = ((0, tN.m)(this, DN), (0, tN.m)(this, pN, 0)), this.uScale = ((0, tN.m)(this, vN), (0, tN.m)(this, IN, 1)), this.vScale = ((0, tN.m)(this, SN), (0, tN.m)(this, kN, 1)), this.uAng = ((0, tN.m)(this, UN), (0, tN.m)(this, QN, 0)), this.vAng = ((0, tN.m)(this, lN), (0, tN.m)(this, xN, 0)), this.wAng = ((0, tN.m)(this, aN), (0, tN.m)(this, PN, 0)), this.uRotationCenter = ((0, tN.m)(this, EN), (0, tN.m)(this, mN, .5)), this.vRotationCenter = ((0, tN.m)(this, WN), (0, tN.m)(this, zN, .5)), this.wRotationCenter = ((0, tN.m)(this, qN), (0, tN.m)(this, AN, .5)), this.homogeneousRotationInUVTransform = ((0, tN.m)(this, Nn), (0, tN.m)(this, nn, !1)), this.inspectableCustomProperties = ((0, tN.m)(this, en), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new VN.c, this._isBlocking = !0, this.name = nN || "", this.url = nN;
            let YN = !1,
              gN = null,
              JN = !0;
            "object" === typeof ON && null !== ON ? (KN = ON.noMipmap ?? !1, uN = ON.invertY ?? !hN.d, HN = ON.samplingMode ?? NN.TRILINEAR_SAMPLINGMODE, FN = ON.onLoad ?? null, rN = ON.onError ?? null, dN = ON.buffer ?? null, LN = ON.deleteBuffer ?? !1, BN = ON.format, jN = ON.mimeType, TN = ON.loaderOptions, RN = ON.creationFlags, YN = ON.useSRGBBuffer ?? !1, gN = ON.internalTexture ?? null, JN = ON.gammaSpace ?? JN, XN = ON.forcedExtension ?? XN) : KN = !!ON, this._gammaSpace = JN, this._noMipmap = KN, this._invertY = void 0 === uN ? !hN.d : uN, this._initialSamplingMode = HN, this._buffer = dN, this._deleteBuffer = LN, this._mimeType = jN, this._loaderOptions = TN, this._creationFlags = RN, this._useSRGBBuffer = YN, this._forcedExtension = XN, void 0 !== BN && (this._format = BN);
            const iN = this.UW(),
              wN = this._getEngine();
            if (!wN) return;
            wN.onBeforeTextureInitObservable.notifyObservers(this);
            const ZN = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), FN && FN(), !this.isBlocking && iN && iN.resetCachedMaterial()
              },
              bN = (nN, eN) => {
                this._loadingError = !0, this._errorObject = {
                  message: nN,
                  exception: eN
                }, rN && rN(nN, eN), NN.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !gN) return this._delayedOnLoad = ZN, void(this._delayedOnError = bN);
            if (this._texture = gN ?? this._getFromCache(this.url, KN, HN, this._invertY, YN, this.isCube), this._texture)
              if (this._texture.isReady) fN.e.SetImmediate((() => ZN()));
              else {
                const NN = this._texture.onLoadedObservable.add(ZN);
                this._texture.onErrorObservable.add((nN => {
                  bN(nN.message, nN.exception), this._texture?.onLoadedObservable.remove(NN)
                }))
              }
            else if (iN && iN.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = ZN, this._delayedOnError = bN;
            else {
              try {
                this._texture = wN.createTexture(this.url, KN, this._invertY, iN, HN, ZN, bN, this._buffer, void 0, this._format, this._forcedExtension, jN, TN, RN, YN)
              } catch (GN) {
                throw bN("error loading", GN), GN
              }
              LN && (this._buffer = null)
            }
          }
          updateURL(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              eN = arguments.length > 2 ? arguments[2] : void 0,
              tN = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.UW().markAllMaterialsAsDirty(1, (NN => NN.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = NN), this.url = NN, this._buffer = nN, this._forcedExtension = tN, this.delayLoadState = 4;
            const ON = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              ON ? ON() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), eN && eN()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const NN = this.UW();
            if (!NN) return;
            let nN = this.url;
            !nN && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (nN = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(nN, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? fN.e.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = NN.zB().createTexture(nN, this._noMipmap, this._invertY, NN, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(NN, nN, eN, tN) {
            NN *= this._cachedUScale, nN *= this._cachedVScale, NN -= this.uRotationCenter * this._cachedUScale, nN -= this.vRotationCenter * this._cachedVScale, eN -= this.wRotationCenter, uN.q.TransformCoordinatesFromFloatsToRef(NN, nN, eN, this._rowGenerationMatrix, tN), tN.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, tN.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, tN.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * NN === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * NN, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = uN.d.Zero(), this._rowGenerationMatrix = new uN.d, this._t0 = uN.q.Zero(), this._t1 = uN.q.Zero(), this._t2 = uN.q.Zero()), uN.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (uN.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, uN.m.Matrix[0]), uN.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, uN.m.Matrix[1]), uN.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, uN.m.Matrix[2]), uN.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, uN.m.Matrix[3]), uN.m.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(uN.m.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(uN.m.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(uN.m.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.IFN(this._t0), this._t2.IFN(this._t0), uN.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const nN = this.UW();
            if (!nN) return this._cachedTextureMatrix;
            const eN = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && eN !== this._cachedIdentity3x2 && nN.markAllMaterialsAsDirty(1, (NN => NN.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const nN = this.UW();
            if (!nN) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== NN.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === nN.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = uN.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = uN.d.Zero());
            const eN = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case NN.PLANAR_MODE:
                uN.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case NN.PROJECTION_MODE: {
                uN.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const NN = nN.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = NN.updateFlag, NN.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                uN.d.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return eN && nN.markAllMaterialsAsDirty(1, (NN => NN.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const nN = {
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
            return RN.b.Clone((() => new NN(this._texture ? this._texture.url : null, this.UW(), nN)), this)
          }
          serialize() {
            const nN = this.name;
            NN.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const eN = super.serialize(NN._SerializeInternalTextureUniqueId);
            if (!eN) return null;
            if (NN.SerializeBuffers || NN.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) eN.base64String = this._buffer, eN.name = eN.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const NN = this.mimeType || "image/png";
              eN.base64String = `data:${NN};base64,${(0,LN.f)(this._buffer)}`
            } else(NN.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (eN.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? jN(this) : TN(this));
            return eN.invertY = this._invertY, eN.samplingMode = this.samplingMode, eN._creationFlags = this._creationFlags, eN._useSRGBBuffer = this._useSRGBBuffer, NN._SerializeInternalTextureUniqueId && (eN.internalTextureUniqueId = this._texture?.uniqueId), eN.internalTextureLabel = this._texture?.label, eN.noMipmap = this._noMipmap, this.name = nN, eN
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(nN, eN, tN) {
            if (nN.customType) {
              const NN = rN.c.Instantiate(nN.customType).Parse(nN, eN, tN);
              return nN.samplingMode && NN.updateSamplingMode && NN._samplingMode && NN._samplingMode !== nN.samplingMode && NN.updateSamplingMode(nN.samplingMode), NN
            }
            if (nN.isCube && !nN.isRenderTarget) return NN._CubeTextureParser(nN, eN, tN);
            const ON = void 0 !== nN.internalTextureUniqueId;
            if (!nN.name && !nN.isRenderTarget && !ON) return null;
            let VN;
            if (ON) {
              const NN = eN.zB().getLoadedTexturesCache();
              for (const eN of NN)
                if (eN.uniqueId === nN.internalTextureUniqueId) {
                  VN = eN;
                  break
                }
            }
            const uN = NN => {
              if (NN && NN._texture && (NN._texture._cachedWrapU = null, NN._texture._cachedWrapV = null, NN._texture._cachedWrapR = null), nN.samplingMode) {
                const eN = nN.samplingMode;
                NN && NN.samplingMode !== eN && NN.updateSamplingMode(eN)
              }
              if (NN && nN.animations)
                for (let eN = 0; eN < nN.animations.length; eN++) {
                  const tN = nN.animations[eN],
                    ON = (0, HN.c)("BABYLON.Animation");
                  ON && NN.animations.push(ON.Parse(tN))
                }
              NN && NN._texture && (ON && !VN && NN._texture._setUniqueId(nN.internalTextureUniqueId), NN._texture.label = nN.internalTextureLabel)
            };
            return RN.b.Parse((() => {
              let ON = !0;
              if (nN.noMipmap && (ON = !1), nN.mirrorPlane) {
                const tN = NN._CreateMirror(nN.name, nN.renderTargetSize, eN, ON);
                return tN._waitingRenderList = nN.renderList, tN.mirrorPlane = dN.e.FromArray(nN.mirrorPlane), uN(tN), tN
              }
              if (nN.isRenderTarget && !nN.base64String) {
                let tN = null;
                if (nN.isCube) {
                  if (eN.reflectionProbes)
                    for (let NN = 0; NN < eN.reflectionProbes.length; NN++) {
                      const tN = eN.reflectionProbes[NN];
                      if (tN.name === nN.name) return tN.cubeTexture
                    }
                } else tN = NN._CreateRenderTargetTexture(nN.name, nN.renderTargetSize, eN, ON, nN._creationFlags ?? 0), tN._waitingRenderList = nN.renderList;
                return uN(tN), tN
              }
              if (nN.isVideo) {
                const VN = NN._CreateVideoTexture(tN + (nN.url || nN.name), tN + (nN.src || nN.url), eN, ON, nN.invertY, nN.samplingMode, nN.settings || {});
                return uN(VN), VN
              } {
                let KN;
                if ("string" === typeof nN.base64String && nN.base64String && !VN) {
                  const tN = {
                      buffer: nN.base64String,
                      noMipmap: !ON,
                      invertY: nN.invertY,
                      samplingMode: nN.samplingMode,
                      useSRGBBuffer: nN._useSRGBBuffer ?? !1,
                      creationFlags: nN._creationFlags ?? 0,
                      onLoad: () => {
                        uN(KN)
                      }
                    },
                    VN = nN.base64String,
                    HN = VN.startsWith("data:") ? VN.substring(5) : VN;
                  KN = NN.CreateFromBase64String("", HN, eN, tN), KN.name = nN.name
                } else {
                  let HN;
                  HN = nN.name && (nN.name.indexOf("://") > 0 || nN.name.startsWith("data:")) ? nN.name : tN + nN.name, nN.url && (nN.url.startsWith("data:") || NN.UseSerializedUrlIfAny) && (HN = nN.url);
                  const FN = {
                    noMipmap: !ON,
                    invertY: nN.invertY,
                    samplingMode: nN.samplingMode,
                    useSRGBBuffer: nN._useSRGBBuffer ?? !1,
                    creationFlags: nN._creationFlags ?? 0,
                    onLoad: () => {
                      uN(KN)
                    },
                    internalTexture: VN
                  };
                  KN = new NN(HN, eN, FN)
                }
                return KN
              }
            }), nN, eN)
          }
          static CreateFromBase64String(nN, eN, tN, ON, VN) {
            let uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : NN.TRILINEAR_SAMPLINGMODE;
            return new NN("data:" + eN, tN, ON, VN, uN, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, nN, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(nN, eN, tN) {
            let ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              VN = arguments.length > 4 ? arguments[4] : void 0,
              uN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              KN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : NN.TRILINEAR_SAMPLINGMODE,
              HN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              FN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              fN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              rN = arguments.length > 10 ? arguments[10] : void 0,
              dN = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== nN.substring(0, 5) && (nN = "data:" + nN), new NN(nN, tN, VN, uN, KN, HN, FN, eN, ON, fN, void 0, void 0, rN, dN)
          }
        }, (() => {
          const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(cN[Symbol.metadata] ?? null) : void 0;
          nN = [(0, ON.A)()], eN = [(0, ON.A)()], BN = [(0, ON.A)()], XN = [(0, ON.A)()], YN = [(0, ON.A)()], gN = [(0, ON.A)()], JN = [(0, ON.A)()], iN = [(0, ON.A)()], wN = [(0, ON.A)()], ZN = [(0, ON.A)()], bN = [(0, ON.A)()], GN = [(0, ON.A)()], sN = [(0, ON.A)()], (0, tN.i)(NN, null, sN, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: NN => "isBlocking" in NN,
              get: NN => NN.isBlocking
            },
            metadata: VN
          }, null, oN), (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: NN => "url" in NN,
              get: NN => NN.url,
              set: (NN, nN) => {
                NN.url = nN
              }
            },
            metadata: VN
          }, yN, CN), (0, tN.i)(null, null, eN, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: NN => "uOffset" in NN,
              get: NN => NN.uOffset,
              set: (NN, nN) => {
                NN.uOffset = nN
              }
            },
            metadata: VN
          }, MN, DN), (0, tN.i)(null, null, BN, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: NN => "vOffset" in NN,
              get: NN => NN.vOffset,
              set: (NN, nN) => {
                NN.vOffset = nN
              }
            },
            metadata: VN
          }, pN, vN), (0, tN.i)(null, null, XN, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: NN => "uScale" in NN,
              get: NN => NN.uScale,
              set: (NN, nN) => {
                NN.uScale = nN
              }
            },
            metadata: VN
          }, IN, SN), (0, tN.i)(null, null, YN, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: NN => "vScale" in NN,
              get: NN => NN.vScale,
              set: (NN, nN) => {
                NN.vScale = nN
              }
            },
            metadata: VN
          }, kN, UN), (0, tN.i)(null, null, gN, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: NN => "uAng" in NN,
              get: NN => NN.uAng,
              set: (NN, nN) => {
                NN.uAng = nN
              }
            },
            metadata: VN
          }, QN, lN), (0, tN.i)(null, null, JN, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: NN => "vAng" in NN,
              get: NN => NN.vAng,
              set: (NN, nN) => {
                NN.vAng = nN
              }
            },
            metadata: VN
          }, xN, aN), (0, tN.i)(null, null, iN, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: NN => "wAng" in NN,
              get: NN => NN.wAng,
              set: (NN, nN) => {
                NN.wAng = nN
              }
            },
            metadata: VN
          }, PN, EN), (0, tN.i)(null, null, wN, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: NN => "uRotationCenter" in NN,
              get: NN => NN.uRotationCenter,
              set: (NN, nN) => {
                NN.uRotationCenter = nN
              }
            },
            metadata: VN
          }, mN, WN), (0, tN.i)(null, null, ZN, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: NN => "vRotationCenter" in NN,
              get: NN => NN.vRotationCenter,
              set: (NN, nN) => {
                NN.vRotationCenter = nN
              }
            },
            metadata: VN
          }, zN, qN), (0, tN.i)(null, null, bN, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: NN => "wRotationCenter" in NN,
              get: NN => NN.wRotationCenter,
              set: (NN, nN) => {
                NN.wRotationCenter = nN
              }
            },
            metadata: VN
          }, AN, Nn), (0, tN.i)(null, null, GN, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: NN => "homogeneousRotationInUVTransform" in NN,
              get: NN => NN.homogeneousRotationInUVTransform,
              set: (NN, nN) => {
                NN.homogeneousRotationInUVTransform = nN
              }
            },
            metadata: VN
          }, nn, en), VN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: VN
          })
        })(), NN.SerializeBuffers = !0, NN.ForceSerializeBuffers = !1, NN.OnTextureLoadErrorObservable = new VN.c, NN._SerializeInternalTextureUniqueId = !1, NN._CubeTextureParser = (NN, nN, eN) => {
          throw (0, FN.k)("CubeTexture")
        }, NN._CreateMirror = (NN, nN, eN, tN) => {
          throw (0, FN.k)("MirrorTexture")
        }, NN._CreateRenderTargetTexture = (NN, nN, eN, tN, ON) => {
          throw (0, FN.k)("RenderTargetTexture")
        }, NN.NEAREST_SAMPLINGMODE = 1, NN.NEAREST_NEAREST_MIPLINEAR = 8, NN.BILINEAR_SAMPLINGMODE = 2, NN.LINEAR_LINEAR_MIPNEAREST = 11, NN.TRILINEAR_SAMPLINGMODE = 3, NN.LINEAR_LINEAR_MIPLINEAR = 3, NN.NEAREST_NEAREST_MIPNEAREST = 4, NN.NEAREST_LINEAR_MIPNEAREST = 5, NN.NEAREST_LINEAR_MIPLINEAR = 6, NN.NEAREST_LINEAR = 7, NN.NEAREST_NEAREST = 1, NN.LINEAR_NEAREST_MIPNEAREST = 9, NN.LINEAR_NEAREST_MIPLINEAR = 10, NN.LINEAR_LINEAR = 2, NN.LINEAR_NEAREST = 12, NN.EXPLICIT_MODE = 0, NN.SPHERICAL_MODE = 1, NN.PLANAR_MODE = 2, NN.CUBIC_MODE = 3, NN.PROJECTION_MODE = 4, NN.SKYBOX_MODE = 5, NN.INVCUBIC_MODE = 6, NN.EQUIRECTANGULAR_MODE = 7, NN.FIXED_EQUIRECTANGULAR_MODE = 8, NN.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, NN.CLAMP_ADDRESSMODE = 0, NN.WRAP_ADDRESSMODE = 1, NN.MIRROR_ADDRESSMODE = 2, NN.UseSerializedUrlIfAny = !1, NN
      })(),
      YN = !1;

    function gN() {
      YN || (YN = !0, (0, HN.e)("BABYLON.Texture", XN), RN.b._TextureParser = XN.Parse)
    }
  },
  44791: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      constructor(NN, nN) {
        this.width = NN, this.height = nN
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let NN = 0 | this.width;
        return NN = 397 * NN ^ this.height, NN
      }
      bS(NN) {
        this.width = NN.width, this.height = NN.height
      }
      RtN(NN, nN) {
        return this.width = NN, this.height = nN, this
      }
      set(NN, nN) {
        return this.RtN(NN, nN)
      }
      multiplyByFloats(NN, nN) {
        return new tN(this.width * NN, this.height * nN)
      }
      clone() {
        return new tN(this.width, this.height)
      }
      equals(NN) {
        return !!NN && (this.width === NN.width && this.height === NN.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new tN(0, 0)
      }
      add(NN) {
        return new tN(this.width + NN.width, this.height + NN.height)
      }
      subtract(NN) {
        return new tN(this.width - NN.width, this.height - NN.height)
      }
      scale(NN) {
        return new tN(this.width * NN, this.height * NN)
      }
      static Lerp(NN, nN, eN) {
        const ON = NN.width + (nN.width - NN.width) * eN,
          VN = NN.height + (nN.height - NN.height) * eN;
        return new tN(ON, VN)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);