export const id = 304;
export const ids = [304];
export const modules = {
  43205: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    let HF = !1
  },
  42807: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => lF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(39429),
      WF = pF(39410),
      tF = pF(39427),
      KF = pF(40227),
      zF = pF(42826);
    class CF {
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
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = zF.b.Zero(), this._cachedBaseSize = zF.b.Zero(), this._initialSamplingMode = 2, this._texture = CF._IsRenderTargetWrapper(FF) ? FF.texture : FF, this._texture && (this._engine = this._texture.Gl(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(FF, this._texture, this._texture.generateMipMaps && jF)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var qF, gF = pF(42835),
      iF = pF(42697);
    let lF = (() => {
      var FF;
      let jF, pF, zF, qF, iF, lF, sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF, XF, QF, mF, IF, MF, TF, LF, xF, fF, aF = CF,
        VF = [],
        EF = [],
        dF = [],
        nF = [],
        BF = [],
        AF = [],
        UF = [],
        eF = [],
        GF = [],
        SF = [],
        wF = [],
        cF = [],
        uF = [],
        rF = [],
        kF = [],
        PF = [],
        NF = [],
        Fj = [],
        jj = [],
        pj = [],
        Hj = [],
        oj = [],
        vj = [],
        Wj = [],
        tj = [],
        Kj = [],
        zj = [],
        Cj = [],
        qj = [],
        gj = [],
        ij = [];
      return FF = class extends aF {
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
          this.TE()?.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(FF) {
          FF !== this.isRGBD && (this._texture && (this._texture._isRGBD = FF), this.TE()?.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))))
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
          return this._uid || (this._uid = (0, KF.b)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(FF) {
          this._onDisposeObserver && this.aE.remove(this._onDisposeObserver), this._onDisposeObserver = this.aE.add(FF)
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
        constructor(jF) {
          let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, HF.k)(this, VF), (0, HF.k)(this, EF, void 0)), this.name = ((0, HF.k)(this, dF), (0, HF.k)(this, nF, void 0)), this.displayName = ((0, HF.k)(this, BF), (0, HF.k)(this, AF, void 0)), this.metadata = ((0, HF.k)(this, UF), (0, HF.k)(this, eF, null)), this._internalMetadata = (0, HF.k)(this, GF), this.reservedDataStore = null, this._hasAlpha = (0, HF.k)(this, SF, !1), this._getAlphaFromRGB = ((0, HF.k)(this, wF), (0, HF.k)(this, cF, !1)), this.level = ((0, HF.k)(this, uF), (0, HF.k)(this, rF, 1)), this._coordinatesIndex = ((0, HF.k)(this, kF), (0, HF.k)(this, PF, 0)), this.optimizeUVAllocation = ((0, HF.k)(this, NF), (0, HF.k)(this, Fj, !0)), this._coordinatesMode = ((0, HF.k)(this, jj), (0, HF.k)(this, pj, 0)), this.wrapR = ((0, HF.k)(this, Hj), (0, HF.k)(this, oj, 1)), this.anisotropicFilteringLevel = ((0, HF.k)(this, vj), (0, HF.k)(this, Wj, FF.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, HF.k)(this, tj), !1), this._gammaSpace = !0, this.invertZ = (0, HF.k)(this, Kj, !1), this.lodLevelInAlpha = ((0, HF.k)(this, zj), (0, HF.k)(this, Cj, !1)), this._dominantDirection = ((0, HF.k)(this, qj), null), this.isRenderTarget = (0, HF.k)(this, gj, !1), this._prefiltered = ((0, HF.k)(this, ij), !1), this._forceSerialize = !1, this.animations = [], this.aE = new vF.d, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, jF ? FF._IsScene(jF) ? this._scene = jF : this._engine = jF : this._scene = tF.e.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.Gl()), this._texture = pF, this._uid = null
        }
        TE() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return WF.e.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return WF.e.IdentityReadOnly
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
        _getFromCache(FF, jF, pF, HF, oF, vF) {
          const WF = this._getEngine();
          if (!WF) return null;
          const tF = WF._getUseSRGBBuffer(!!oF, jF),
            KF = WF.getLoadedTexturesCache();
          for (let zF = 0; zF < KF.length; zF++) {
            const WF = KF[zF];
            if ((void 0 === oF || tF === WF._useSRGBBuffer) && (void 0 === HF || HF === WF.invertY) && WF.url === FF && WF.generateMipMaps === !jF && (!pF || pF === WF.samplingMode) && (void 0 === vF || vF === WF.isCube)) return WF.incrementReferences(), WF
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
          const FF = this.TE();
          FF && FF.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            KF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const zF = this._getEngine();
          if (!zF) return null;
          const CF = this.getSize();
          let qF = CF.width,
            gF = CF.height;
          0 !== jF && (qF /= Math.pow(2, jF), gF /= Math.pow(2, jF), qF = Math.round(qF), gF = Math.round(gF)), tF = Math.min(qF, tF), KF = Math.min(gF, KF);
          try {
            return this._texture.isCube || this._texture.is2DArray ? zF._readTexturePixels(this._texture, tF, KF, FF, jF, pF, HF, oF, vF, WF) : zF._readTexturePixels(this._texture, tF, KF, -1, jF, pF, HF, oF, vF, WF)
          } catch (iF) {
            return null
          }
        }
        _readPixelsSync() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const vF = this.getSize();
          let WF = vF.width,
            tF = vF.height;
          const KF = this._getEngine();
          if (!KF) return null;
          0 != jF && (WF /= Math.pow(2, jF), tF /= Math.pow(2, jF), WF = Math.round(WF), tF = Math.round(tF));
          try {
            return this._texture.isCube ? KF._readTexturePixelsSync(this._texture, WF, tF, FF, jF, pF, HF, oF) : KF._readTexturePixelsSync(this._texture, WF, tF, -1, jF, pF, HF, oF)
          } catch (zF) {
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
          this.aE.notifyObservers(this), this.aE.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !FF) return null;
          const jF = gF.b.Serialize(this);
          return gF.b.AppendSerializedAnimations(this, jF), jF
        }
        static WhenAllReady(FF, jF) {
          let pF = FF.length;
          if (0 !== pF)
            for (let HF = 0; HF < FF.length; HF++) {
              const oF = FF[HF];
              if (oF.isReady()) 0 === --pF && jF();
              else {
                const FF = oF.onLoadObservable;
                FF ? FF.addOnce((() => {
                  0 === --pF && jF()
                })) : 0 === --pF && jF()
              }
            } else jF()
        }
        static _IsScene(FF) {
          return "Scene" === FF.getClassName()
        }
      }, (() => {
        const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(aF[Symbol.metadata] ?? null) : void 0;
        jF = [(0, oF.I)()], pF = [(0, oF.I)()], zF = [(0, oF.I)()], qF = [(0, oF.I)()], iF = [(0, oF.I)("hasAlpha")], lF = [(0, oF.I)("getAlphaFromRGB")], sF = [(0, oF.I)()], ZF = [(0, oF.I)("coordinatesIndex")], yF = [(0, oF.I)()], JF = [(0, oF.I)("coordinatesMode")], RF = [(0, oF.I)()], DF = [(0, oF.I)()], hF = [(0, oF.I)()], bF = [(0, oF.I)()], OF = [(0, oF.I)()], YF = [(0, oF.I)()], XF = [(0, oF.I)()], QF = [(0, oF.I)()], mF = [(0, oF.I)()], IF = [(0, oF.I)()], MF = [(0, oF.I)()], TF = [(0, oF.I)()], LF = [(0, oF.I)()], xF = [(0, oF.C)()], fF = [(0, oF.I)()], (0, HF.i)(FF, null, RF, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: FF => "wrapU" in FF,
            get: FF => FF.wrapU
          },
          metadata: vF
        }, null, VF), (0, HF.i)(FF, null, DF, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: FF => "wrapV" in FF,
            get: FF => FF.wrapV
          },
          metadata: vF
        }, null, VF), (0, HF.i)(FF, null, OF, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: FF => "isCube" in FF,
            get: FF => FF.isCube
          },
          metadata: vF
        }, null, VF), (0, HF.i)(FF, null, YF, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: FF => "is3D" in FF,
            get: FF => FF.is3D
          },
          metadata: vF
        }, null, VF), (0, HF.i)(FF, null, XF, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: FF => "is2DArray" in FF,
            get: FF => FF.is2DArray
          },
          metadata: vF
        }, null, VF), (0, HF.i)(FF, null, QF, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: FF => "gammaSpace" in FF,
            get: FF => FF.gammaSpace
          },
          metadata: vF
        }, null, VF), (0, HF.i)(FF, null, MF, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: FF => "lodGenerationOffset" in FF,
            get: FF => FF.lodGenerationOffset
          },
          metadata: vF
        }, null, VF), (0, HF.i)(FF, null, TF, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: FF => "lodGenerationScale" in FF,
            get: FF => FF.lodGenerationScale
          },
          metadata: vF
        }, null, VF), (0, HF.i)(FF, null, LF, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: FF => "linearSpecularLOD" in FF,
            get: FF => FF.linearSpecularLOD
          },
          metadata: vF
        }, null, VF), (0, HF.i)(FF, null, xF, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "irradianceTexture" in FF,
            get: FF => FF.irradianceTexture
          },
          metadata: vF
        }, null, VF), (0, HF.i)(null, null, jF, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: FF => "uniqueId" in FF,
            get: FF => FF.uniqueId,
            set: (FF, jF) => {
              FF.uniqueId = jF
            }
          },
          metadata: vF
        }, EF, dF), (0, HF.i)(null, null, pF, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: FF => "name" in FF,
            get: FF => FF.name,
            set: (FF, jF) => {
              FF.name = jF
            }
          },
          metadata: vF
        }, nF, BF), (0, HF.i)(null, null, zF, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: FF => "displayName" in FF,
            get: FF => FF.displayName,
            set: (FF, jF) => {
              FF.displayName = jF
            }
          },
          metadata: vF
        }, AF, UF), (0, HF.i)(null, null, qF, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: FF => "metadata" in FF,
            get: FF => FF.metadata,
            set: (FF, jF) => {
              FF.metadata = jF
            }
          },
          metadata: vF
        }, eF, GF), (0, HF.i)(null, null, iF, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "_hasAlpha" in FF,
            get: FF => FF._hasAlpha,
            set: (FF, jF) => {
              FF._hasAlpha = jF
            }
          },
          metadata: vF
        }, SF, wF), (0, HF.i)(null, null, lF, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: FF => "_getAlphaFromRGB" in FF,
            get: FF => FF._getAlphaFromRGB,
            set: (FF, jF) => {
              FF._getAlphaFromRGB = jF
            }
          },
          metadata: vF
        }, cF, uF), (0, HF.i)(null, null, sF, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: FF => "level" in FF,
            get: FF => FF.level,
            set: (FF, jF) => {
              FF.level = jF
            }
          },
          metadata: vF
        }, rF, kF), (0, HF.i)(null, null, ZF, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: FF => "_coordinatesIndex" in FF,
            get: FF => FF._coordinatesIndex,
            set: (FF, jF) => {
              FF._coordinatesIndex = jF
            }
          },
          metadata: vF
        }, PF, NF), (0, HF.i)(null, null, yF, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: FF => "optimizeUVAllocation" in FF,
            get: FF => FF.optimizeUVAllocation,
            set: (FF, jF) => {
              FF.optimizeUVAllocation = jF
            }
          },
          metadata: vF
        }, Fj, jj), (0, HF.i)(null, null, JF, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "_coordinatesMode" in FF,
            get: FF => FF._coordinatesMode,
            set: (FF, jF) => {
              FF._coordinatesMode = jF
            }
          },
          metadata: vF
        }, pj, Hj), (0, HF.i)(null, null, hF, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: FF => "wrapR" in FF,
            get: FF => FF.wrapR,
            set: (FF, jF) => {
              FF.wrapR = jF
            }
          },
          metadata: vF
        }, oj, vj), (0, HF.i)(null, null, bF, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: FF => "anisotropicFilteringLevel" in FF,
            get: FF => FF.anisotropicFilteringLevel,
            set: (FF, jF) => {
              FF.anisotropicFilteringLevel = jF
            }
          },
          metadata: vF
        }, Wj, tj), (0, HF.i)(null, null, mF, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "invertZ" in FF,
            get: FF => FF.invertZ,
            set: (FF, jF) => {
              FF.invertZ = jF
            }
          },
          metadata: vF
        }, Kj, zj), (0, HF.i)(null, null, IF, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "lodLevelInAlpha" in FF,
            get: FF => FF.lodLevelInAlpha,
            set: (FF, jF) => {
              FF.lodLevelInAlpha = jF
            }
          },
          metadata: vF
        }, Cj, qj), (0, HF.i)(null, null, fF, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: FF => "isRenderTarget" in FF,
            get: FF => FF.isRenderTarget,
            set: (FF, jF) => {
              FF.isRenderTarget = jF
            }
          },
          metadata: vF
        }, gj, ij), vF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vF
        })
      })(), FF.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, FF
    })();
    (qF = lF.prototype).forceSphericalPolynomialsRecompute ?? (qF.forceSphericalPolynomialsRecompute = (0, iF.k)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(lF.prototype, "sphericalPolynomial") || Object.defineProperty(lF.prototype, "sphericalPolynomial", (0, iF.h)("BaseTexture", "sphericalPolynomial"))
  },
  43248: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => hF,
      g: () => RF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(39429),
      WF = pF(39410),
      tF = pF(42807),
      KF = pF(39443),
      zF = pF(42697),
      CF = pF(42701),
      qF = pF(42915),
      gF = pF(40074),
      iF = pF(42869);

    function lF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const HF = jF.width,
        oF = jF.height;
      if (FF instanceof Float32Array) {
        let jF = FF.byteLength / FF.BYTES_PER_ELEMENT;
        const pF = new Uint8Array(jF);
        for (; --jF >= 0;) {
          let HF = FF[jF];
          HF < 0 ? HF = 0 : HF > 1 && (HF = 1), pF[jF] = 255 * HF
        }
        FF = pF
      }
      const vF = document.createElement("canvas");
      vF.width = HF, vF.height = oF;
      const WF = vF.getContext("2d");
      if (!WF) return null;
      const tF = WF.createImageData(HF, oF);
      if (tF.data.set(FF), WF.putImageData(tF, 0, 0), pF) {
        const FF = document.createElement("canvas");
        FF.width = HF, FF.height = oF;
        const jF = FF.getContext("2d");
        return jF ? (jF.translate(0, oF), jF.scale(1, -1), jF.drawImage(vF, 0, 0), FF.toDataURL("image/png")) : null
      }
      return vF.toDataURL("image/png")
    }

    function sF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const HF = FF.getInternalTexture();
      if (!HF) return null;
      const oF = FF._readPixelsSync(jF, pF);
      return oF ? lF(oF, FF.getSize(), HF.invertY) : null
    }
    async function ZF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const HF = FF.getInternalTexture();
      if (!HF) return null;
      const oF = await FF.readPixels(jF, pF);
      return oF ? lF(oF, FF.getSize(), HF.invertY) : null
    }
    var yF = pF(43205),
      JF = pF(42835);
    let RF = (() => {
        var FF;
        let jF, pF, lF, RF, DF, hF, bF, OF, YF, XF, QF, mF, IF, MF = tF.b,
          TF = [],
          LF = [],
          xF = [],
          fF = [],
          aF = [],
          VF = [],
          EF = [],
          dF = [],
          nF = [],
          BF = [],
          AF = [],
          UF = [],
          eF = [],
          GF = [],
          SF = [],
          wF = [],
          cF = [],
          uF = [],
          rF = [],
          kF = [],
          PF = [],
          NF = [],
          Fj = [],
          jj = [],
          pj = [];
        return FF = class extends MF {
          static _CreateVideoTexture(jF, pF, HF) {
            arguments.length > 5 && void 0 !== arguments[5] || FF.TRILINEAR_SAMPLINGMODE;
            throw (0, zF.l)("VideoTexture")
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
          constructor(jF, pF, oF, WF) {
            let tF, KF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : FF.TRILINEAR_SAMPLINGMODE,
              zF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              qF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              gF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              iF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              lF = arguments.length > 9 ? arguments[9] : void 0,
              sF = arguments.length > 10 ? arguments[10] : void 0,
              ZF = arguments.length > 11 ? arguments[11] : void 0,
              JF = arguments.length > 12 ? arguments[12] : void 0,
              RF = arguments.length > 13 ? arguments[13] : void 0;
            super(pF), this.url = ((0, HF.k)(this, TF), (0, HF.k)(this, LF, null)), this.uOffset = ((0, HF.k)(this, xF), (0, HF.k)(this, fF, 0)), this.vOffset = ((0, HF.k)(this, aF), (0, HF.k)(this, VF, 0)), this.uScale = ((0, HF.k)(this, EF), (0, HF.k)(this, dF, 1)), this.vScale = ((0, HF.k)(this, nF), (0, HF.k)(this, BF, 1)), this.uAng = ((0, HF.k)(this, AF), (0, HF.k)(this, UF, 0)), this.vAng = ((0, HF.k)(this, eF), (0, HF.k)(this, GF, 0)), this.wAng = ((0, HF.k)(this, SF), (0, HF.k)(this, wF, 0)), this.uRotationCenter = ((0, HF.k)(this, cF), (0, HF.k)(this, uF, .5)), this.vRotationCenter = ((0, HF.k)(this, rF), (0, HF.k)(this, kF, .5)), this.wRotationCenter = ((0, HF.k)(this, PF), (0, HF.k)(this, NF, .5)), this.homogeneousRotationInUVTransform = ((0, HF.k)(this, Fj), (0, HF.k)(this, jj, !1)), this.inspectableCustomProperties = ((0, HF.k)(this, pj), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new vF.d, this._isBlocking = !0, this.name = jF || "", this.url = jF;
            let DF = !1,
              hF = null,
              bF = !0;
            "object" === typeof oF && null !== oF ? (tF = oF.noMipmap ?? !1, WF = oF.invertY ?? !yF.e, KF = oF.samplingMode ?? FF.TRILINEAR_SAMPLINGMODE, zF = oF.onLoad ?? null, qF = oF.onError ?? null, gF = oF.buffer ?? null, iF = oF.deleteBuffer ?? !1, lF = oF.format, sF = oF.mimeType, ZF = oF.loaderOptions, JF = oF.creationFlags, DF = oF.useSRGBBuffer ?? !1, hF = oF.internalTexture ?? null, bF = oF.gammaSpace ?? bF, RF = oF.forcedExtension ?? RF) : tF = !!oF, this._gammaSpace = bF, this._noMipmap = tF, this._invertY = void 0 === WF ? !yF.e : WF, this._initialSamplingMode = KF, this._buffer = gF, this._deleteBuffer = iF, this._mimeType = sF, this._loaderOptions = ZF, this._creationFlags = JF, this._useSRGBBuffer = DF, this._forcedExtension = RF, void 0 !== lF && (this._format = lF);
            const OF = this.TE(),
              YF = this._getEngine();
            if (!YF) return;
            YF.onBeforeTextureInitObservable.notifyObservers(this);
            const XF = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), zF && zF(), !this.isBlocking && OF && OF.resetCachedMaterial()
              },
              QF = (jF, pF) => {
                this._loadingError = !0, this._errorObject = {
                  message: jF,
                  exception: pF
                }, qF && qF(jF, pF), FF.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !hF) return this._delayedOnLoad = XF, void(this._delayedOnError = QF);
            if (this._texture = hF ?? this._getFromCache(this.url, tF, KF, this._invertY, DF, this.isCube), this._texture)
              if (this._texture.isReady) CF.e.SetImmediate((() => XF()));
              else {
                const FF = this._texture.onLoadedObservable.add(XF);
                this._texture.onErrorObservable.add((jF => {
                  QF(jF.message, jF.exception), this._texture?.onLoadedObservable.remove(FF)
                }))
              }
            else if (OF && OF.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = XF, this._delayedOnError = QF;
            else {
              try {
                this._texture = YF.createTexture(this.url, tF, this._invertY, OF, KF, XF, QF, this._buffer, void 0, this._format, this._forcedExtension, sF, ZF, JF, DF)
              } catch (mF) {
                throw QF("error loading", mF), mF
              }
              iF && (this._buffer = null)
            }
          }
          updateURL(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              pF = arguments.length > 2 ? arguments[2] : void 0,
              HF = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.TE().markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = FF), this.url = FF, this._buffer = jF, this._forcedExtension = HF, this.delayLoadState = 4;
            const oF = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              oF ? oF() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), pF && pF()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const FF = this.TE();
            if (!FF) return;
            let jF = this.url;
            !jF && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (jF = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(jF, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? CF.e.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = FF.Gl().createTexture(jF, this._noMipmap, this._invertY, FF, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(FF, jF, pF, HF) {
            FF *= this._cachedUScale, jF *= this._cachedVScale, FF -= this.uRotationCenter * this._cachedUScale, jF -= this.vRotationCenter * this._cachedVScale, pF -= this.wRotationCenter, WF.q.TransformCoordinatesFromFloatsToRef(FF, jF, pF, this._rowGenerationMatrix, HF), HF.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, HF.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, HF.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * FF === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * FF, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = WF.e.Zero(), this._rowGenerationMatrix = new WF.e, this._t0 = WF.q.Zero(), this._t1 = WF.q.Zero(), this._t2 = WF.q.Zero()), WF.e.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (WF.e.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, WF.m.Matrix[0]), WF.e.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, WF.m.Matrix[1]), WF.e.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, WF.m.Matrix[2]), WF.e.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, WF.m.Matrix[3]), WF.m.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(WF.m.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(WF.m.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(WF.m.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.ZKF(this._t0), this._t2.ZKF(this._t0), WF.e.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const jF = this.TE();
            if (!jF) return this._cachedTextureMatrix;
            const pF = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && pF !== this._cachedIdentity3x2 && jF.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const jF = this.TE();
            if (!jF) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== FF.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === jF.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = WF.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = WF.e.Zero());
            const pF = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case FF.PLANAR_MODE:
                WF.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case FF.PROJECTION_MODE: {
                WF.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const FF = jF.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = FF.updateFlag, FF.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                WF.e.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return pF && jF.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const jF = {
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
            return JF.b.Clone((() => new FF(this._texture ? this._texture.url : null, this.TE(), jF)), this)
          }
          serialize() {
            const jF = this.name;
            FF.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const pF = super.serialize(FF._SerializeInternalTextureUniqueId);
            if (!pF) return null;
            if (FF.SerializeBuffers || FF.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) pF.base64String = this._buffer, pF.name = pF.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const FF = this.mimeType || "image/png";
              pF.base64String = `data:${FF};base64,${(0,iF.k)(this._buffer)}`
            } else(FF.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (pF.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? sF(this) : ZF(this));
            return pF.invertY = this._invertY, pF.samplingMode = this.samplingMode, pF._creationFlags = this._creationFlags, pF._useSRGBBuffer = this._useSRGBBuffer, FF._SerializeInternalTextureUniqueId && (pF.internalTextureUniqueId = this._texture?.uniqueId), pF.internalTextureLabel = this._texture?.label, pF.noMipmap = this._noMipmap, this.name = jF, pF
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(jF, pF, HF) {
            if (jF.customType) {
              const FF = qF.e.Instantiate(jF.customType).Parse(jF, pF, HF);
              return jF.samplingMode && FF.updateSamplingMode && FF._samplingMode && FF._samplingMode !== jF.samplingMode && FF.updateSamplingMode(jF.samplingMode), FF
            }
            if (jF.isCube && !jF.isRenderTarget) return FF._CubeTextureParser(jF, pF, HF);
            const oF = void 0 !== jF.internalTextureUniqueId;
            if (!jF.name && !jF.isRenderTarget && !oF) return null;
            let vF;
            if (oF) {
              const FF = pF.Gl().getLoadedTexturesCache();
              for (const pF of FF)
                if (pF.uniqueId === jF.internalTextureUniqueId) {
                  vF = pF;
                  break
                }
            }
            const WF = FF => {
              if (FF && FF._texture && (FF._texture._cachedWrapU = null, FF._texture._cachedWrapV = null, FF._texture._cachedWrapR = null), jF.samplingMode) {
                const pF = jF.samplingMode;
                FF && FF.samplingMode !== pF && FF.updateSamplingMode(pF)
              }
              if (FF && jF.animations)
                for (let pF = 0; pF < jF.animations.length; pF++) {
                  const HF = jF.animations[pF],
                    oF = (0, KF.c)("BABYLON.Animation");
                  oF && FF.animations.push(oF.Parse(HF))
                }
              FF && FF._texture && (oF && !vF && FF._texture._setUniqueId(jF.internalTextureUniqueId), FF._texture.label = jF.internalTextureLabel)
            };
            return JF.b.Parse((() => {
              let oF = !0;
              if (jF.noMipmap && (oF = !1), jF.mirrorPlane) {
                const HF = FF._CreateMirror(jF.name, jF.renderTargetSize, pF, oF);
                return HF._waitingRenderList = jF.renderList, HF.mirrorPlane = gF.d.FromArray(jF.mirrorPlane), WF(HF), HF
              }
              if (jF.isRenderTarget && !jF.base64String) {
                let HF = null;
                if (jF.isCube) {
                  if (pF.reflectionProbes)
                    for (let FF = 0; FF < pF.reflectionProbes.length; FF++) {
                      const HF = pF.reflectionProbes[FF];
                      if (HF.name === jF.name) return HF.cubeTexture
                    }
                } else HF = FF._CreateRenderTargetTexture(jF.name, jF.renderTargetSize, pF, oF, jF._creationFlags ?? 0), HF._waitingRenderList = jF.renderList;
                return WF(HF), HF
              }
              if (jF.isVideo) {
                const vF = FF._CreateVideoTexture(HF + (jF.url || jF.name), HF + (jF.src || jF.url), pF, oF, jF.invertY, jF.samplingMode, jF.settings || {});
                return WF(vF), vF
              } {
                let tF;
                if ("string" === typeof jF.base64String && jF.base64String && !vF) {
                  const HF = {
                      buffer: jF.base64String,
                      noMipmap: !oF,
                      invertY: jF.invertY,
                      samplingMode: jF.samplingMode,
                      useSRGBBuffer: jF._useSRGBBuffer ?? !1,
                      creationFlags: jF._creationFlags ?? 0,
                      onLoad: () => {
                        WF(tF)
                      }
                    },
                    vF = jF.base64String,
                    KF = vF.startsWith("data:") ? vF.substring(5) : vF;
                  tF = FF.CreateFromBase64String("", KF, pF, HF), tF.name = jF.name
                } else {
                  let KF;
                  KF = jF.name && (jF.name.indexOf("://") > 0 || jF.name.startsWith("data:")) ? jF.name : HF + jF.name, jF.url && (jF.url.startsWith("data:") || FF.UseSerializedUrlIfAny) && (KF = jF.url);
                  const zF = {
                    noMipmap: !oF,
                    invertY: jF.invertY,
                    samplingMode: jF.samplingMode,
                    useSRGBBuffer: jF._useSRGBBuffer ?? !1,
                    creationFlags: jF._creationFlags ?? 0,
                    onLoad: () => {
                      WF(tF)
                    },
                    internalTexture: vF
                  };
                  tF = new FF(KF, pF, zF)
                }
                return tF
              }
            }), jF, pF)
          }
          static CreateFromBase64String(jF, pF, HF, oF, vF) {
            let WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF.TRILINEAR_SAMPLINGMODE;
            return new FF("data:" + pF, HF, oF, vF, WF, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, jF, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(jF, pF, HF) {
            let oF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              vF = arguments.length > 4 ? arguments[4] : void 0,
              WF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              tF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FF.TRILINEAR_SAMPLINGMODE,
              KF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              zF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              CF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              qF = arguments.length > 10 ? arguments[10] : void 0,
              gF = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== jF.substring(0, 5) && (jF = "data:" + jF), new FF(jF, HF, vF, WF, tF, KF, zF, pF, oF, CF, void 0, void 0, qF, gF)
          }
        }, (() => {
          const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(MF[Symbol.metadata] ?? null) : void 0;
          jF = [(0, oF.I)()], pF = [(0, oF.I)()], lF = [(0, oF.I)()], RF = [(0, oF.I)()], DF = [(0, oF.I)()], hF = [(0, oF.I)()], bF = [(0, oF.I)()], OF = [(0, oF.I)()], YF = [(0, oF.I)()], XF = [(0, oF.I)()], QF = [(0, oF.I)()], mF = [(0, oF.I)()], IF = [(0, oF.I)()], (0, HF.i)(FF, null, IF, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: FF => "isBlocking" in FF,
              get: FF => FF.isBlocking
            },
            metadata: vF
          }, null, TF), (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: FF => "url" in FF,
              get: FF => FF.url,
              set: (FF, jF) => {
                FF.url = jF
              }
            },
            metadata: vF
          }, LF, xF), (0, HF.i)(null, null, pF, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "uOffset" in FF,
              get: FF => FF.uOffset,
              set: (FF, jF) => {
                FF.uOffset = jF
              }
            },
            metadata: vF
          }, fF, aF), (0, HF.i)(null, null, lF, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "vOffset" in FF,
              get: FF => FF.vOffset,
              set: (FF, jF) => {
                FF.vOffset = jF
              }
            },
            metadata: vF
          }, VF, EF), (0, HF.i)(null, null, RF, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: FF => "uScale" in FF,
              get: FF => FF.uScale,
              set: (FF, jF) => {
                FF.uScale = jF
              }
            },
            metadata: vF
          }, dF, nF), (0, HF.i)(null, null, DF, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: FF => "vScale" in FF,
              get: FF => FF.vScale,
              set: (FF, jF) => {
                FF.vScale = jF
              }
            },
            metadata: vF
          }, BF, AF), (0, HF.i)(null, null, hF, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: FF => "uAng" in FF,
              get: FF => FF.uAng,
              set: (FF, jF) => {
                FF.uAng = jF
              }
            },
            metadata: vF
          }, UF, eF), (0, HF.i)(null, null, bF, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: FF => "vAng" in FF,
              get: FF => FF.vAng,
              set: (FF, jF) => {
                FF.vAng = jF
              }
            },
            metadata: vF
          }, GF, SF), (0, HF.i)(null, null, OF, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: FF => "wAng" in FF,
              get: FF => FF.wAng,
              set: (FF, jF) => {
                FF.wAng = jF
              }
            },
            metadata: vF
          }, wF, cF), (0, HF.i)(null, null, YF, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: FF => "uRotationCenter" in FF,
              get: FF => FF.uRotationCenter,
              set: (FF, jF) => {
                FF.uRotationCenter = jF
              }
            },
            metadata: vF
          }, uF, rF), (0, HF.i)(null, null, XF, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: FF => "vRotationCenter" in FF,
              get: FF => FF.vRotationCenter,
              set: (FF, jF) => {
                FF.vRotationCenter = jF
              }
            },
            metadata: vF
          }, kF, PF), (0, HF.i)(null, null, QF, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: FF => "wRotationCenter" in FF,
              get: FF => FF.wRotationCenter,
              set: (FF, jF) => {
                FF.wRotationCenter = jF
              }
            },
            metadata: vF
          }, NF, Fj), (0, HF.i)(null, null, mF, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: FF => "homogeneousRotationInUVTransform" in FF,
              get: FF => FF.homogeneousRotationInUVTransform,
              set: (FF, jF) => {
                FF.homogeneousRotationInUVTransform = jF
              }
            },
            metadata: vF
          }, jj, pj), vF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vF
          })
        })(), FF.SerializeBuffers = !0, FF.ForceSerializeBuffers = !1, FF.OnTextureLoadErrorObservable = new vF.d, FF._SerializeInternalTextureUniqueId = !1, FF._CubeTextureParser = (FF, jF, pF) => {
          throw (0, zF.l)("CubeTexture")
        }, FF._CreateMirror = (FF, jF, pF, HF) => {
          throw (0, zF.l)("MirrorTexture")
        }, FF._CreateRenderTargetTexture = (FF, jF, pF, HF, oF) => {
          throw (0, zF.l)("RenderTargetTexture")
        }, FF.NEAREST_SAMPLINGMODE = 1, FF.NEAREST_NEAREST_MIPLINEAR = 8, FF.BILINEAR_SAMPLINGMODE = 2, FF.LINEAR_LINEAR_MIPNEAREST = 11, FF.TRILINEAR_SAMPLINGMODE = 3, FF.LINEAR_LINEAR_MIPLINEAR = 3, FF.NEAREST_NEAREST_MIPNEAREST = 4, FF.NEAREST_LINEAR_MIPNEAREST = 5, FF.NEAREST_LINEAR_MIPLINEAR = 6, FF.NEAREST_LINEAR = 7, FF.NEAREST_NEAREST = 1, FF.LINEAR_NEAREST_MIPNEAREST = 9, FF.LINEAR_NEAREST_MIPLINEAR = 10, FF.LINEAR_LINEAR = 2, FF.LINEAR_NEAREST = 12, FF.EXPLICIT_MODE = 0, FF.SPHERICAL_MODE = 1, FF.PLANAR_MODE = 2, FF.CUBIC_MODE = 3, FF.PROJECTION_MODE = 4, FF.SKYBOX_MODE = 5, FF.INVCUBIC_MODE = 6, FF.EQUIRECTANGULAR_MODE = 7, FF.FIXED_EQUIRECTANGULAR_MODE = 8, FF.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, FF.CLAMP_ADDRESSMODE = 0, FF.WRAP_ADDRESSMODE = 1, FF.MIRROR_ADDRESSMODE = 2, FF.UseSerializedUrlIfAny = !1, FF
      })(),
      DF = !1;

    function hF() {
      DF || (DF = !0, (0, KF.d)("BABYLON.Texture", RF), JF.b._TextureParser = RF.Parse)
    }
  },
  42826: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    class HF {
      constructor(FF, jF) {
        this.width = FF, this.height = jF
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
      wT(FF) {
        this.width = FF.width, this.height = FF.height
      }
      FpF(FF, jF) {
        return this.width = FF, this.height = jF, this
      }
      set(FF, jF) {
        return this.FpF(FF, jF)
      }
      multiplyByFloats(FF, jF) {
        return new HF(this.width * FF, this.height * jF)
      }
      clone() {
        return new HF(this.width, this.height)
      }
      equals(FF) {
        return !!FF && (this.width === FF.width && this.height === FF.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new HF(0, 0)
      }
      add(FF) {
        return new HF(this.width + FF.width, this.height + FF.height)
      }
      subtract(FF) {
        return new HF(this.width - FF.width, this.height - FF.height)
      }
      scale(FF) {
        return new HF(this.width * FF, this.height * FF)
      }
      static Lerp(FF, jF, pF) {
        const oF = FF.width + (jF.width - FF.width) * pF,
          vF = FF.height + (jF.height - FF.height) * pF;
        return new HF(oF, vF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);