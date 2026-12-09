export const id = 330;
export const ids = [330];
export const modules = {
  45274: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    let Lt = !1
  },
  44821: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => rt
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(41258),
      bt = ht(41225),
      Ut = ht(41251),
      Gt = ht(42119),
      et = ht(44845);
    class kt {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(tt) {
        this._wrapU = tt
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(tt) {
        this._wrapV = tt
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(tt) {
        this._texture && (this._texture.isCube = tt)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(tt) {
        this._texture && (this._texture.is3D = tt)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(tt) {
        this._texture && (this._texture.is2DArray = tt)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(tt) {
        return void 0 !== tt?.shareDepth
      }
      constructor(tt) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = et.e.Zero(), this._cachedBaseSize = et.e.Zero(), this._initialSamplingMode = 2, this._texture = kt._IsRenderTargetWrapper(tt) ? tt.texture : tt, this._texture && (this._engine = this._texture.Vr(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(tt, this._texture, this._texture.generateMipMaps && pt)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var mt, Tt = ht(44854),
      Ot = ht(44716);
    let rt = (() => {
      var tt;
      let pt, ht, et, mt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt, st, dt, Wt, ut, Pt = kt,
        gt = [],
        Ft = [],
        nt = [],
        vt = [],
        Zt = [],
        yt = [],
        Nt = [],
        wt = [],
        xt = [],
        Ht = [],
        Vt = [],
        ct = [],
        zt = [],
        Et = [],
        St = [],
        Jt = [],
        tp = [],
        pp = [],
        hp = [],
        Lp = [],
        Rp = [],
        Ap = [],
        bp = [],
        Up = [],
        Gp = [],
        ep = [],
        kp = [],
        mp = [],
        Tp = [],
        Op = [],
        rp = [];
      return tt = class extends Pt {
        set hasAlpha(tt) {
          this._hasAlpha = tt
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(tt) {
          this._getAlphaFromRGB !== tt && (this._getAlphaFromRGB = tt, this._scene && this._scene.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(tt) {
          this._coordinatesIndex !== tt && (this._coordinatesIndex = tt, this._scene && this._scene.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(tt) {
          this._coordinatesMode !== tt && (this._coordinatesMode = tt, this._scene && this._scene.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(tt) {
          this._wrapU = tt
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(tt) {
          this._wrapV = tt
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(tt) {
          this._texture ? this._texture.isCube = tt : this._isCube = tt
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(tt) {
          this._texture && (this._texture.is3D = tt)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(tt) {
          this._texture && (this._texture.is2DArray = tt)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(tt) {
          if (this._texture) {
            if (this._texture._gammaSpace === tt) return;
            this._texture._gammaSpace = tt
          } else {
            if (this._gammaSpace === tt) return;
            this._gammaSpace = tt
          }
          this.bJ()?.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(tt) {
          tt !== this.isRGBD && (this._texture && (this._texture._isRGBD = tt), this.bJ()?.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(tt) {
          this._texture && (this._texture._lodGenerationOffset = tt)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(tt) {
          this._texture && (this._texture._lodGenerationScale = tt)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(tt) {
          this._texture && (this._texture._linearSpecularLOD = tt)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(tt) {
          this._texture && (this._texture._irradianceTexture = tt)
        }
        get uid() {
          return this._uid || (this._uid = (0, Gt.e)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(tt) {
          this._onDisposeObserver && this.iJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.iJ.add(tt)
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
        constructor(pt) {
          let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, Lt.l)(this, gt), (0, Lt.l)(this, Ft, void 0)), this.name = ((0, Lt.l)(this, nt), (0, Lt.l)(this, vt, void 0)), this.displayName = ((0, Lt.l)(this, Zt), (0, Lt.l)(this, yt, void 0)), this.metadata = ((0, Lt.l)(this, Nt), (0, Lt.l)(this, wt, null)), this._internalMetadata = (0, Lt.l)(this, xt), this.reservedDataStore = null, this._hasAlpha = (0, Lt.l)(this, Ht, !1), this._getAlphaFromRGB = ((0, Lt.l)(this, Vt), (0, Lt.l)(this, ct, !1)), this.level = ((0, Lt.l)(this, zt), (0, Lt.l)(this, Et, 1)), this._coordinatesIndex = ((0, Lt.l)(this, St), (0, Lt.l)(this, Jt, 0)), this.optimizeUVAllocation = ((0, Lt.l)(this, tp), (0, Lt.l)(this, pp, !0)), this._coordinatesMode = ((0, Lt.l)(this, hp), (0, Lt.l)(this, Lp, 0)), this.wrapR = ((0, Lt.l)(this, Rp), (0, Lt.l)(this, Ap, 1)), this.anisotropicFilteringLevel = ((0, Lt.l)(this, bp), (0, Lt.l)(this, Up, tt.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, Lt.l)(this, Gp), !1), this._gammaSpace = !0, this.invertZ = (0, Lt.l)(this, ep, !1), this.lodLevelInAlpha = ((0, Lt.l)(this, kp), (0, Lt.l)(this, mp, !1)), this._dominantDirection = ((0, Lt.l)(this, Tp), null), this.isRenderTarget = (0, Lt.l)(this, Op, !1), this._prefiltered = ((0, Lt.l)(this, rp), !1), this._forceSerialize = !1, this.animations = [], this.iJ = new At.c, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, pt ? tt._IsScene(pt) ? this._scene = pt : this._engine = pt : this._scene = Ut.d.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.Vr()), this._texture = ht, this._uid = null
        }
        bJ() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return bt.c.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return bt.c.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(tt) {}
        get canRescale() {
          return !1
        }
        _getFromCache(tt, pt, ht, Lt, Rt, At) {
          const bt = this._getEngine();
          if (!bt) return null;
          const Ut = bt._getUseSRGBBuffer(!!Rt, pt),
            Gt = bt.getLoadedTexturesCache();
          for (let et = 0; et < Gt.length; et++) {
            const bt = Gt[et];
            if ((void 0 === Rt || Ut === bt._useSRGBBuffer) && (void 0 === Lt || Lt === bt.invertY) && bt.url === tt && bt.generateMipMaps === !pt && (!ht || ht === bt.samplingMode) && (void 0 === At || At === bt.isCube)) return bt.incrementReferences(), bt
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
          const tt = this.bJ();
          tt && tt.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            Gt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const et = this._getEngine();
          if (!et) return null;
          const kt = this.getSize();
          let mt = kt.width,
            Tt = kt.height;
          0 !== pt && (mt /= Math.pow(2, pt), Tt /= Math.pow(2, pt), mt = Math.round(mt), Tt = Math.round(Tt)), Ut = Math.min(mt, Ut), Gt = Math.min(Tt, Gt);
          try {
            return this._texture.isCube || this._texture.is2DArray ? et._readTexturePixels(this._texture, Ut, Gt, tt, pt, ht, Lt, Rt, At, bt) : et._readTexturePixels(this._texture, Ut, Gt, -1, pt, ht, Lt, Rt, At, bt)
          } catch (Ot) {
            return null
          }
        }
        _readPixelsSync() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const At = this.getSize();
          let bt = At.width,
            Ut = At.height;
          const Gt = this._getEngine();
          if (!Gt) return null;
          0 != pt && (bt /= Math.pow(2, pt), Ut /= Math.pow(2, pt), bt = Math.round(bt), Ut = Math.round(Ut));
          try {
            return this._texture.isCube ? Gt._readTexturePixelsSync(this._texture, bt, Ut, tt, pt, ht, Lt, Rt) : Gt._readTexturePixelsSync(this._texture, bt, Ut, -1, pt, ht, Lt, Rt)
          } catch (et) {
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
            const tt = this._scene.textures.indexOf(this);
            if (tt >= 0 && this._scene.textures.splice(tt, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const tt = this._parentContainer.textures.indexOf(this);
              tt > -1 && this._parentContainer.textures.splice(tt, 1), this._parentContainer = null
            }
          }
          this.iJ.notifyObservers(this), this.iJ.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !tt) return null;
          const pt = Tt.d.Serialize(this);
          return Tt.d.AppendSerializedAnimations(this, pt), pt
        }
        static WhenAllReady(tt, pt) {
          let ht = tt.length;
          if (0 !== ht)
            for (let Lt = 0; Lt < tt.length; Lt++) {
              const Rt = tt[Lt];
              if (Rt.isReady()) 0 === --ht && pt();
              else {
                const tt = Rt.onLoadObservable;
                tt ? tt.addOnce((() => {
                  0 === --ht && pt()
                })) : 0 === --ht && pt()
              }
            } else pt()
        }
        static _IsScene(tt) {
          return "Scene" === tt.getClassName()
        }
      }, (() => {
        const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(Pt[Symbol.metadata] ?? null) : void 0;
        pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], et = [(0, Rt.I)()], mt = [(0, Rt.I)()], Ot = [(0, Rt.I)("hasAlpha")], rt = [(0, Rt.I)("getAlphaFromRGB")], ft = [(0, Rt.I)()], Kt = [(0, Rt.I)("coordinatesIndex")], it = [(0, Rt.I)()], qt = [(0, Rt.I)("coordinatesMode")], ot = [(0, Rt.I)()], It = [(0, Rt.I)()], Qt = [(0, Rt.I)()], Yt = [(0, Rt.I)()], Bt = [(0, Rt.I)()], Dt = [(0, Rt.I)()], Mt = [(0, Rt.I)()], Ct = [(0, Rt.I)()], jt = [(0, Rt.I)()], lt = [(0, Rt.I)()], Xt = [(0, Rt.I)()], st = [(0, Rt.I)()], dt = [(0, Rt.I)()], Wt = [(0, Rt.A)()], ut = [(0, Rt.I)()], (0, Lt.h)(tt, null, ot, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: tt => "wrapU" in tt,
            get: tt => tt.wrapU
          },
          metadata: At
        }, null, gt), (0, Lt.h)(tt, null, It, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: tt => "wrapV" in tt,
            get: tt => tt.wrapV
          },
          metadata: At
        }, null, gt), (0, Lt.h)(tt, null, Bt, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: tt => "isCube" in tt,
            get: tt => tt.isCube
          },
          metadata: At
        }, null, gt), (0, Lt.h)(tt, null, Dt, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: tt => "is3D" in tt,
            get: tt => tt.is3D
          },
          metadata: At
        }, null, gt), (0, Lt.h)(tt, null, Mt, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: tt => "is2DArray" in tt,
            get: tt => tt.is2DArray
          },
          metadata: At
        }, null, gt), (0, Lt.h)(tt, null, Ct, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: tt => "gammaSpace" in tt,
            get: tt => tt.gammaSpace
          },
          metadata: At
        }, null, gt), (0, Lt.h)(tt, null, Xt, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: tt => "lodGenerationOffset" in tt,
            get: tt => tt.lodGenerationOffset
          },
          metadata: At
        }, null, gt), (0, Lt.h)(tt, null, st, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: tt => "lodGenerationScale" in tt,
            get: tt => tt.lodGenerationScale
          },
          metadata: At
        }, null, gt), (0, Lt.h)(tt, null, dt, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: tt => "linearSpecularLOD" in tt,
            get: tt => tt.linearSpecularLOD
          },
          metadata: At
        }, null, gt), (0, Lt.h)(tt, null, Wt, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "irradianceTexture" in tt,
            get: tt => tt.irradianceTexture
          },
          metadata: At
        }, null, gt), (0, Lt.h)(null, null, pt, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: tt => "uniqueId" in tt,
            get: tt => tt.uniqueId,
            set: (tt, pt) => {
              tt.uniqueId = pt
            }
          },
          metadata: At
        }, Ft, nt), (0, Lt.h)(null, null, ht, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: tt => "name" in tt,
            get: tt => tt.name,
            set: (tt, pt) => {
              tt.name = pt
            }
          },
          metadata: At
        }, vt, Zt), (0, Lt.h)(null, null, et, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: tt => "displayName" in tt,
            get: tt => tt.displayName,
            set: (tt, pt) => {
              tt.displayName = pt
            }
          },
          metadata: At
        }, yt, Nt), (0, Lt.h)(null, null, mt, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: tt => "metadata" in tt,
            get: tt => tt.metadata,
            set: (tt, pt) => {
              tt.metadata = pt
            }
          },
          metadata: At
        }, wt, xt), (0, Lt.h)(null, null, Ot, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "_hasAlpha" in tt,
            get: tt => tt._hasAlpha,
            set: (tt, pt) => {
              tt._hasAlpha = pt
            }
          },
          metadata: At
        }, Ht, Vt), (0, Lt.h)(null, null, rt, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: tt => "_getAlphaFromRGB" in tt,
            get: tt => tt._getAlphaFromRGB,
            set: (tt, pt) => {
              tt._getAlphaFromRGB = pt
            }
          },
          metadata: At
        }, ct, zt), (0, Lt.h)(null, null, ft, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: tt => "level" in tt,
            get: tt => tt.level,
            set: (tt, pt) => {
              tt.level = pt
            }
          },
          metadata: At
        }, Et, St), (0, Lt.h)(null, null, Kt, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: tt => "_coordinatesIndex" in tt,
            get: tt => tt._coordinatesIndex,
            set: (tt, pt) => {
              tt._coordinatesIndex = pt
            }
          },
          metadata: At
        }, Jt, tp), (0, Lt.h)(null, null, it, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: tt => "optimizeUVAllocation" in tt,
            get: tt => tt.optimizeUVAllocation,
            set: (tt, pt) => {
              tt.optimizeUVAllocation = pt
            }
          },
          metadata: At
        }, pp, hp), (0, Lt.h)(null, null, qt, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "_coordinatesMode" in tt,
            get: tt => tt._coordinatesMode,
            set: (tt, pt) => {
              tt._coordinatesMode = pt
            }
          },
          metadata: At
        }, Lp, Rp), (0, Lt.h)(null, null, Qt, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: tt => "wrapR" in tt,
            get: tt => tt.wrapR,
            set: (tt, pt) => {
              tt.wrapR = pt
            }
          },
          metadata: At
        }, Ap, bp), (0, Lt.h)(null, null, Yt, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: tt => "anisotropicFilteringLevel" in tt,
            get: tt => tt.anisotropicFilteringLevel,
            set: (tt, pt) => {
              tt.anisotropicFilteringLevel = pt
            }
          },
          metadata: At
        }, Up, Gp), (0, Lt.h)(null, null, jt, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "invertZ" in tt,
            get: tt => tt.invertZ,
            set: (tt, pt) => {
              tt.invertZ = pt
            }
          },
          metadata: At
        }, ep, kp), (0, Lt.h)(null, null, lt, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "lodLevelInAlpha" in tt,
            get: tt => tt.lodLevelInAlpha,
            set: (tt, pt) => {
              tt.lodLevelInAlpha = pt
            }
          },
          metadata: At
        }, mp, Tp), (0, Lt.h)(null, null, ut, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: tt => "isRenderTarget" in tt,
            get: tt => tt.isRenderTarget,
            set: (tt, pt) => {
              tt.isRenderTarget = pt
            }
          },
          metadata: At
        }, Op, rp), At && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: At
        })
      })(), tt.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, tt
    })();
    (mt = rt.prototype).forceSphericalPolynomialsRecompute ?? (mt.forceSphericalPolynomialsRecompute = (0, Ot.j)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(rt.prototype, "sphericalPolynomial") || Object.defineProperty(rt.prototype, "sphericalPolynomial", (0, Ot.g)("BaseTexture", "sphericalPolynomial"))
  },
  45318: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Qt,
      d: () => ot
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(41258),
      bt = ht(41225),
      Ut = ht(44821),
      Gt = ht(41278),
      et = ht(44716),
      kt = ht(44734),
      mt = ht(44936),
      Tt = ht(41957),
      Ot = ht(44890);

    function rt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Lt = pt.width,
        Rt = pt.height;
      if (tt instanceof Float32Array) {
        let pt = tt.byteLength / tt.BYTES_PER_ELEMENT;
        const ht = new Uint8Array(pt);
        for (; --pt >= 0;) {
          let Lt = tt[pt];
          Lt < 0 ? Lt = 0 : Lt > 1 && (Lt = 1), ht[pt] = 255 * Lt
        }
        tt = ht
      }
      const At = document.createElement("canvas");
      At.width = Lt, At.height = Rt;
      const bt = At.getContext("2d");
      if (!bt) return null;
      const Ut = bt.createImageData(Lt, Rt);
      if (Ut.data.set(tt), bt.putImageData(Ut, 0, 0), ht) {
        const tt = document.createElement("canvas");
        tt.width = Lt, tt.height = Rt;
        const pt = tt.getContext("2d");
        return pt ? (pt.translate(0, Rt), pt.scale(1, -1), pt.drawImage(At, 0, 0), tt.toDataURL("image/png")) : null
      }
      return At.toDataURL("image/png")
    }

    function ft(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Lt = tt.getInternalTexture();
      if (!Lt) return null;
      const Rt = tt._readPixelsSync(pt, ht);
      return Rt ? rt(Rt, tt.getSize(), Lt.invertY) : null
    }
    async function Kt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Lt = tt.getInternalTexture();
      if (!Lt) return null;
      const Rt = await tt.readPixels(pt, ht);
      return Rt ? rt(Rt, tt.getSize(), Lt.invertY) : null
    }
    var it = ht(45274),
      qt = ht(44854);
    let ot = (() => {
        var tt;
        let pt, ht, rt, ot, It, Qt, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt = Ut.c,
          st = [],
          dt = [],
          Wt = [],
          ut = [],
          Pt = [],
          gt = [],
          Ft = [],
          nt = [],
          vt = [],
          Zt = [],
          yt = [],
          Nt = [],
          wt = [],
          xt = [],
          Ht = [],
          Vt = [],
          ct = [],
          zt = [],
          Et = [],
          St = [],
          Jt = [],
          tp = [],
          pp = [],
          hp = [],
          Lp = [];
        return tt = class extends Xt {
          static _CreateVideoTexture(pt, ht, Lt) {
            arguments.length > 5 && void 0 !== arguments[5] || tt.TRILINEAR_SAMPLINGMODE;
            throw (0, et.k)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(tt) {
            this._isBlocking = tt
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(pt, ht, Rt, bt) {
            let Ut, Gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.TRILINEAR_SAMPLINGMODE,
              et = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              mt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Tt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Ot = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              rt = arguments.length > 9 ? arguments[9] : void 0,
              ft = arguments.length > 10 ? arguments[10] : void 0,
              Kt = arguments.length > 11 ? arguments[11] : void 0,
              qt = arguments.length > 12 ? arguments[12] : void 0,
              ot = arguments.length > 13 ? arguments[13] : void 0;
            super(ht), this.url = ((0, Lt.l)(this, st), (0, Lt.l)(this, dt, null)), this.uOffset = ((0, Lt.l)(this, Wt), (0, Lt.l)(this, ut, 0)), this.vOffset = ((0, Lt.l)(this, Pt), (0, Lt.l)(this, gt, 0)), this.uScale = ((0, Lt.l)(this, Ft), (0, Lt.l)(this, nt, 1)), this.vScale = ((0, Lt.l)(this, vt), (0, Lt.l)(this, Zt, 1)), this.uAng = ((0, Lt.l)(this, yt), (0, Lt.l)(this, Nt, 0)), this.vAng = ((0, Lt.l)(this, wt), (0, Lt.l)(this, xt, 0)), this.wAng = ((0, Lt.l)(this, Ht), (0, Lt.l)(this, Vt, 0)), this.uRotationCenter = ((0, Lt.l)(this, ct), (0, Lt.l)(this, zt, .5)), this.vRotationCenter = ((0, Lt.l)(this, Et), (0, Lt.l)(this, St, .5)), this.wRotationCenter = ((0, Lt.l)(this, Jt), (0, Lt.l)(this, tp, .5)), this.homogeneousRotationInUVTransform = ((0, Lt.l)(this, pp), (0, Lt.l)(this, hp, !1)), this.inspectableCustomProperties = ((0, Lt.l)(this, Lp), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new At.c, this._isBlocking = !0, this.name = pt || "", this.url = pt;
            let It = !1,
              Qt = null,
              Yt = !0;
            "object" === typeof Rt && null !== Rt ? (Ut = Rt.noMipmap ?? !1, bt = Rt.invertY ?? !it.d, Gt = Rt.samplingMode ?? tt.TRILINEAR_SAMPLINGMODE, et = Rt.onLoad ?? null, mt = Rt.onError ?? null, Tt = Rt.buffer ?? null, Ot = Rt.deleteBuffer ?? !1, rt = Rt.format, ft = Rt.mimeType, Kt = Rt.loaderOptions, qt = Rt.creationFlags, It = Rt.useSRGBBuffer ?? !1, Qt = Rt.internalTexture ?? null, Yt = Rt.gammaSpace ?? Yt, ot = Rt.forcedExtension ?? ot) : Ut = !!Rt, this._gammaSpace = Yt, this._noMipmap = Ut, this._invertY = void 0 === bt ? !it.d : bt, this._initialSamplingMode = Gt, this._buffer = Tt, this._deleteBuffer = Ot, this._mimeType = ft, this._loaderOptions = Kt, this._creationFlags = qt, this._useSRGBBuffer = It, this._forcedExtension = ot, void 0 !== rt && (this._format = rt);
            const Bt = this.bJ(),
              Dt = this._getEngine();
            if (!Dt) return;
            Dt.onBeforeTextureInitObservable.notifyObservers(this);
            const Mt = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), et && et(), !this.isBlocking && Bt && Bt.resetCachedMaterial()
              },
              Ct = (pt, ht) => {
                this._loadingError = !0, this._errorObject = {
                  message: pt,
                  exception: ht
                }, mt && mt(pt, ht), tt.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !Qt) return this._delayedOnLoad = Mt, void(this._delayedOnError = Ct);
            if (this._texture = Qt ?? this._getFromCache(this.url, Ut, Gt, this._invertY, It, this.isCube), this._texture)
              if (this._texture.isReady) kt.d.SetImmediate((() => Mt()));
              else {
                const tt = this._texture.onLoadedObservable.add(Mt);
                this._texture.onErrorObservable.add((pt => {
                  Ct(pt.message, pt.exception), this._texture?.onLoadedObservable.remove(tt)
                }))
              }
            else if (Bt && Bt.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Mt, this._delayedOnError = Ct;
            else {
              try {
                this._texture = Dt.createTexture(this.url, Ut, this._invertY, Bt, Gt, Mt, Ct, this._buffer, void 0, this._format, this._forcedExtension, ft, Kt, qt, It)
              } catch (jt) {
                throw Ct("error loading", jt), jt
              }
              Ot && (this._buffer = null)
            }
          }
          updateURL(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              ht = arguments.length > 2 ? arguments[2] : void 0,
              Lt = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.bJ().markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = tt), this.url = tt, this._buffer = pt, this._forcedExtension = Lt, this.delayLoadState = 4;
            const Rt = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              Rt ? Rt() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), ht && ht()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const tt = this.bJ();
            if (!tt) return;
            let pt = this.url;
            !pt && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (pt = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(pt, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? kt.d.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = tt.Vr().createTexture(pt, this._noMipmap, this._invertY, tt, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(tt, pt, ht, Lt) {
            tt *= this._cachedUScale, pt *= this._cachedVScale, tt -= this.uRotationCenter * this._cachedUScale, pt -= this.vRotationCenter * this._cachedVScale, ht -= this.wRotationCenter, bt.s.TransformCoordinatesFromFloatsToRef(tt, pt, ht, this._rowGenerationMatrix, Lt), Lt.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, Lt.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, Lt.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * tt === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * tt, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = bt.c.Zero(), this._rowGenerationMatrix = new bt.c, this._t0 = bt.s.Zero(), this._t1 = bt.s.Zero(), this._t2 = bt.s.Zero()), bt.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (bt.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, bt.n.Matrix[0]), bt.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, bt.n.Matrix[1]), bt.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, bt.n.Matrix[2]), bt.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, bt.n.Matrix[3]), bt.n.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(bt.n.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(bt.n.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(bt.n.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.Ikt(this._t0), this._t2.Ikt(this._t0), bt.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const pt = this.bJ();
            if (!pt) return this._cachedTextureMatrix;
            const ht = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && ht !== this._cachedIdentity3x2 && pt.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const pt = this.bJ();
            if (!pt) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== tt.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === pt.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = bt.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = bt.c.Zero());
            const ht = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case tt.PLANAR_MODE:
                bt.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case tt.PROJECTION_MODE: {
                bt.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const tt = pt.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = tt.updateFlag, tt.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                bt.c.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return ht && pt.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const pt = {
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
            return qt.d.Clone((() => new tt(this._texture ? this._texture.url : null, this.bJ(), pt)), this)
          }
          serialize() {
            const pt = this.name;
            tt.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const ht = super.serialize(tt._SerializeInternalTextureUniqueId);
            if (!ht) return null;
            if (tt.SerializeBuffers || tt.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) ht.base64String = this._buffer, ht.name = ht.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const tt = this.mimeType || "image/png";
              ht.base64String = `data:${tt};base64,${(0,Ot.m)(this._buffer)}`
            } else(tt.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (ht.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? ft(this) : Kt(this));
            return ht.invertY = this._invertY, ht.samplingMode = this.samplingMode, ht._creationFlags = this._creationFlags, ht._useSRGBBuffer = this._useSRGBBuffer, tt._SerializeInternalTextureUniqueId && (ht.internalTextureUniqueId = this._texture?.uniqueId), ht.internalTextureLabel = this._texture?.label, ht.noMipmap = this._noMipmap, this.name = pt, ht
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(pt, ht, Lt) {
            if (pt.customType) {
              const tt = mt.b.Instantiate(pt.customType).Parse(pt, ht, Lt);
              return pt.samplingMode && tt.updateSamplingMode && tt._samplingMode && tt._samplingMode !== pt.samplingMode && tt.updateSamplingMode(pt.samplingMode), tt
            }
            if (pt.isCube && !pt.isRenderTarget) return tt._CubeTextureParser(pt, ht, Lt);
            const Rt = void 0 !== pt.internalTextureUniqueId;
            if (!pt.name && !pt.isRenderTarget && !Rt) return null;
            let At;
            if (Rt) {
              const tt = ht.Vr().getLoadedTexturesCache();
              for (const ht of tt)
                if (ht.uniqueId === pt.internalTextureUniqueId) {
                  At = ht;
                  break
                }
            }
            const bt = tt => {
              if (tt && tt._texture && (tt._texture._cachedWrapU = null, tt._texture._cachedWrapV = null, tt._texture._cachedWrapR = null), pt.samplingMode) {
                const ht = pt.samplingMode;
                tt && tt.samplingMode !== ht && tt.updateSamplingMode(ht)
              }
              if (tt && pt.animations)
                for (let ht = 0; ht < pt.animations.length; ht++) {
                  const Lt = pt.animations[ht],
                    Rt = (0, Gt.d)("BABYLON.Animation");
                  Rt && tt.animations.push(Rt.Parse(Lt))
                }
              tt && tt._texture && (Rt && !At && tt._texture._setUniqueId(pt.internalTextureUniqueId), tt._texture.label = pt.internalTextureLabel)
            };
            return qt.d.Parse((() => {
              let Rt = !0;
              if (pt.noMipmap && (Rt = !1), pt.mirrorPlane) {
                const Lt = tt._CreateMirror(pt.name, pt.renderTargetSize, ht, Rt);
                return Lt._waitingRenderList = pt.renderList, Lt.mirrorPlane = Tt.d.FromArray(pt.mirrorPlane), bt(Lt), Lt
              }
              if (pt.isRenderTarget && !pt.base64String) {
                let Lt = null;
                if (pt.isCube) {
                  if (ht.reflectionProbes)
                    for (let tt = 0; tt < ht.reflectionProbes.length; tt++) {
                      const Lt = ht.reflectionProbes[tt];
                      if (Lt.name === pt.name) return Lt.cubeTexture
                    }
                } else Lt = tt._CreateRenderTargetTexture(pt.name, pt.renderTargetSize, ht, Rt, pt._creationFlags ?? 0), Lt._waitingRenderList = pt.renderList;
                return bt(Lt), Lt
              }
              if (pt.isVideo) {
                const At = tt._CreateVideoTexture(Lt + (pt.url || pt.name), Lt + (pt.src || pt.url), ht, Rt, pt.invertY, pt.samplingMode, pt.settings || {});
                return bt(At), At
              } {
                let Ut;
                if ("string" === typeof pt.base64String && pt.base64String && !At) {
                  const Lt = {
                      buffer: pt.base64String,
                      noMipmap: !Rt,
                      invertY: pt.invertY,
                      samplingMode: pt.samplingMode,
                      useSRGBBuffer: pt._useSRGBBuffer ?? !1,
                      creationFlags: pt._creationFlags ?? 0,
                      onLoad: () => {
                        bt(Ut)
                      }
                    },
                    At = pt.base64String,
                    Gt = At.startsWith("data:") ? At.substring(5) : At;
                  Ut = tt.CreateFromBase64String("", Gt, ht, Lt), Ut.name = pt.name
                } else {
                  let Gt;
                  Gt = pt.name && (pt.name.indexOf("://") > 0 || pt.name.startsWith("data:")) ? pt.name : Lt + pt.name, pt.url && (pt.url.startsWith("data:") || tt.UseSerializedUrlIfAny) && (Gt = pt.url);
                  const et = {
                    noMipmap: !Rt,
                    invertY: pt.invertY,
                    samplingMode: pt.samplingMode,
                    useSRGBBuffer: pt._useSRGBBuffer ?? !1,
                    creationFlags: pt._creationFlags ?? 0,
                    onLoad: () => {
                      bt(Ut)
                    },
                    internalTexture: At
                  };
                  Ut = new tt(Gt, ht, et)
                }
                return Ut
              }
            }), pt, ht)
          }
          static CreateFromBase64String(pt, ht, Lt, Rt, At) {
            let bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt.TRILINEAR_SAMPLINGMODE;
            return new tt("data:" + ht, Lt, Rt, At, bt, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, pt, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(pt, ht, Lt) {
            let Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              At = arguments.length > 4 ? arguments[4] : void 0,
              bt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Ut = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : tt.TRILINEAR_SAMPLINGMODE,
              Gt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              et = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              kt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              mt = arguments.length > 10 ? arguments[10] : void 0,
              Tt = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== pt.substring(0, 5) && (pt = "data:" + pt), new tt(pt, Lt, At, bt, Ut, Gt, et, ht, Rt, kt, void 0, void 0, mt, Tt)
          }
        }, (() => {
          const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xt[Symbol.metadata] ?? null) : void 0;
          pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], rt = [(0, Rt.I)()], ot = [(0, Rt.I)()], It = [(0, Rt.I)()], Qt = [(0, Rt.I)()], Yt = [(0, Rt.I)()], Bt = [(0, Rt.I)()], Dt = [(0, Rt.I)()], Mt = [(0, Rt.I)()], Ct = [(0, Rt.I)()], jt = [(0, Rt.I)()], lt = [(0, Rt.I)()], (0, Lt.h)(tt, null, lt, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: tt => "isBlocking" in tt,
              get: tt => tt.isBlocking
            },
            metadata: At
          }, null, st), (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: tt => "url" in tt,
              get: tt => tt.url,
              set: (tt, pt) => {
                tt.url = pt
              }
            },
            metadata: At
          }, dt, Wt), (0, Lt.h)(null, null, ht, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "uOffset" in tt,
              get: tt => tt.uOffset,
              set: (tt, pt) => {
                tt.uOffset = pt
              }
            },
            metadata: At
          }, ut, Pt), (0, Lt.h)(null, null, rt, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "vOffset" in tt,
              get: tt => tt.vOffset,
              set: (tt, pt) => {
                tt.vOffset = pt
              }
            },
            metadata: At
          }, gt, Ft), (0, Lt.h)(null, null, ot, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: tt => "uScale" in tt,
              get: tt => tt.uScale,
              set: (tt, pt) => {
                tt.uScale = pt
              }
            },
            metadata: At
          }, nt, vt), (0, Lt.h)(null, null, It, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: tt => "vScale" in tt,
              get: tt => tt.vScale,
              set: (tt, pt) => {
                tt.vScale = pt
              }
            },
            metadata: At
          }, Zt, yt), (0, Lt.h)(null, null, Qt, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: tt => "uAng" in tt,
              get: tt => tt.uAng,
              set: (tt, pt) => {
                tt.uAng = pt
              }
            },
            metadata: At
          }, Nt, wt), (0, Lt.h)(null, null, Yt, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: tt => "vAng" in tt,
              get: tt => tt.vAng,
              set: (tt, pt) => {
                tt.vAng = pt
              }
            },
            metadata: At
          }, xt, Ht), (0, Lt.h)(null, null, Bt, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: tt => "wAng" in tt,
              get: tt => tt.wAng,
              set: (tt, pt) => {
                tt.wAng = pt
              }
            },
            metadata: At
          }, Vt, ct), (0, Lt.h)(null, null, Dt, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: tt => "uRotationCenter" in tt,
              get: tt => tt.uRotationCenter,
              set: (tt, pt) => {
                tt.uRotationCenter = pt
              }
            },
            metadata: At
          }, zt, Et), (0, Lt.h)(null, null, Mt, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: tt => "vRotationCenter" in tt,
              get: tt => tt.vRotationCenter,
              set: (tt, pt) => {
                tt.vRotationCenter = pt
              }
            },
            metadata: At
          }, St, Jt), (0, Lt.h)(null, null, Ct, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: tt => "wRotationCenter" in tt,
              get: tt => tt.wRotationCenter,
              set: (tt, pt) => {
                tt.wRotationCenter = pt
              }
            },
            metadata: At
          }, tp, pp), (0, Lt.h)(null, null, jt, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: tt => "homogeneousRotationInUVTransform" in tt,
              get: tt => tt.homogeneousRotationInUVTransform,
              set: (tt, pt) => {
                tt.homogeneousRotationInUVTransform = pt
              }
            },
            metadata: At
          }, hp, Lp), At && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: At
          })
        })(), tt.SerializeBuffers = !0, tt.ForceSerializeBuffers = !1, tt.OnTextureLoadErrorObservable = new At.c, tt._SerializeInternalTextureUniqueId = !1, tt._CubeTextureParser = (tt, pt, ht) => {
          throw (0, et.k)("CubeTexture")
        }, tt._CreateMirror = (tt, pt, ht, Lt) => {
          throw (0, et.k)("MirrorTexture")
        }, tt._CreateRenderTargetTexture = (tt, pt, ht, Lt, Rt) => {
          throw (0, et.k)("RenderTargetTexture")
        }, tt.NEAREST_SAMPLINGMODE = 1, tt.NEAREST_NEAREST_MIPLINEAR = 8, tt.BILINEAR_SAMPLINGMODE = 2, tt.LINEAR_LINEAR_MIPNEAREST = 11, tt.TRILINEAR_SAMPLINGMODE = 3, tt.LINEAR_LINEAR_MIPLINEAR = 3, tt.NEAREST_NEAREST_MIPNEAREST = 4, tt.NEAREST_LINEAR_MIPNEAREST = 5, tt.NEAREST_LINEAR_MIPLINEAR = 6, tt.NEAREST_LINEAR = 7, tt.NEAREST_NEAREST = 1, tt.LINEAR_NEAREST_MIPNEAREST = 9, tt.LINEAR_NEAREST_MIPLINEAR = 10, tt.LINEAR_LINEAR = 2, tt.LINEAR_NEAREST = 12, tt.EXPLICIT_MODE = 0, tt.SPHERICAL_MODE = 1, tt.PLANAR_MODE = 2, tt.CUBIC_MODE = 3, tt.PROJECTION_MODE = 4, tt.SKYBOX_MODE = 5, tt.INVCUBIC_MODE = 6, tt.EQUIRECTANGULAR_MODE = 7, tt.FIXED_EQUIRECTANGULAR_MODE = 8, tt.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, tt.CLAMP_ADDRESSMODE = 0, tt.WRAP_ADDRESSMODE = 1, tt.MIRROR_ADDRESSMODE = 2, tt.UseSerializedUrlIfAny = !1, tt
      })(),
      It = !1;

    function Qt() {
      It || (It = !0, (0, Gt.e)("BABYLON.Texture", ot), qt.d._TextureParser = ot.Parse)
    }
  },
  44845: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt
    });
    class Lt {
      constructor(tt, pt) {
        this.width = tt, this.height = pt
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let tt = 0 | this.width;
        return tt = 397 * tt ^ this.height, tt
      }
      Jw(tt) {
        this.width = tt.width, this.height = tt.height
      }
      MLt(tt, pt) {
        return this.width = tt, this.height = pt, this
      }
      set(tt, pt) {
        return this.MLt(tt, pt)
      }
      multiplyByFloats(tt, pt) {
        return new Lt(this.width * tt, this.height * pt)
      }
      clone() {
        return new Lt(this.width, this.height)
      }
      equals(tt) {
        return !!tt && (this.width === tt.width && this.height === tt.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new Lt(0, 0)
      }
      add(tt) {
        return new Lt(this.width + tt.width, this.height + tt.height)
      }
      subtract(tt) {
        return new Lt(this.width - tt.width, this.height - tt.height)
      }
      scale(tt) {
        return new Lt(this.width * tt, this.height * tt)
      }
      static Lerp(tt, pt, ht) {
        const Rt = tt.width + (pt.width - tt.width) * ht,
          At = tt.height + (pt.height - tt.height) * ht;
        return new Lt(Rt, At)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);