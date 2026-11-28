export const id = 292;
export const ids = [292];
export const modules = {
  42256: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt
    });
    let dt = !1
  },
  41796: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Tt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(38578),
      Wt = bt(38548),
      Dt = bt(38570),
      Qt = bt(39409),
      Ct = bt(41814);
    class Jt {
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
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = Ct.d.Zero(), this._cachedBaseSize = Ct.d.Zero(), this._initialSamplingMode = 2, this._texture = Jt._IsRenderTargetWrapper(tt) ? tt.texture : tt, this._texture && (this._engine = this._texture.HI(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(tt, this._texture, this._texture.generateMipMaps && jt)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var Vt, pt = bt(41818),
      It = bt(41707);
    let Tt = (() => {
      var tt;
      let jt, bt, Ct, Vt, It, Tt, nt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt, vt, Ot, St, Mt, Ht, ct, st, mt, et, Ut = Jt,
        Gt = [],
        xt = [],
        ht = [],
        Zt = [],
        Pt = [],
        ut = [],
        gt = [],
        Xt = [],
        Et = [],
        Ft = [],
        yt = [],
        Lt = [],
        kt = [],
        ft = [],
        wt = [],
        At = [],
        tj = [],
        jj = [],
        bj = [],
        dj = [],
        qj = [],
        Kj = [],
        Wj = [],
        Dj = [],
        aj = [],
        Qj = [],
        Cj = [],
        Jj = [],
        Vj = [],
        pj = [],
        Ij = [];
      return tt = class extends Ut {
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
          this.Hx()?.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(tt) {
          tt !== this.isRGBD && (this._texture && (this._texture._isRGBD = tt), this.Hx()?.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))))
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
          return this._uid || (this._uid = (0, Qt.d)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(tt) {
          this._onDisposeObserver && this.Zx.remove(this._onDisposeObserver), this._onDisposeObserver = this.Zx.add(tt)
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
        constructor(jt) {
          let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, dt.l)(this, Gt), (0, dt.l)(this, xt, void 0)), this.name = ((0, dt.l)(this, ht), (0, dt.l)(this, Zt, void 0)), this.displayName = ((0, dt.l)(this, Pt), (0, dt.l)(this, ut, void 0)), this.metadata = ((0, dt.l)(this, gt), (0, dt.l)(this, Xt, null)), this._internalMetadata = (0, dt.l)(this, Et), this.reservedDataStore = null, this._hasAlpha = (0, dt.l)(this, Ft, !1), this._getAlphaFromRGB = ((0, dt.l)(this, yt), (0, dt.l)(this, Lt, !1)), this.level = ((0, dt.l)(this, kt), (0, dt.l)(this, ft, 1)), this._coordinatesIndex = ((0, dt.l)(this, wt), (0, dt.l)(this, At, 0)), this.optimizeUVAllocation = ((0, dt.l)(this, tj), (0, dt.l)(this, jj, !0)), this._coordinatesMode = ((0, dt.l)(this, bj), (0, dt.l)(this, dj, 0)), this.wrapR = ((0, dt.l)(this, qj), (0, dt.l)(this, Kj, 1)), this.anisotropicFilteringLevel = ((0, dt.l)(this, Wj), (0, dt.l)(this, Dj, tt.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, dt.l)(this, aj), !1), this._gammaSpace = !0, this.invertZ = (0, dt.l)(this, Qj, !1), this.lodLevelInAlpha = ((0, dt.l)(this, Cj), (0, dt.l)(this, Jj, !1)), this._dominantDirection = ((0, dt.l)(this, Vj), null), this.isRenderTarget = (0, dt.l)(this, pj, !1), this._prefiltered = ((0, dt.l)(this, Ij), !1), this._forceSerialize = !1, this.animations = [], this.Zx = new Kt.d, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, jt ? tt._IsScene(jt) ? this._scene = jt : this._engine = jt : this._scene = Dt.d.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.HI()), this._texture = bt, this._uid = null
        }
        Hx() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return Wt.c.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return Wt.c.IdentityReadOnly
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
        _getFromCache(tt, jt, bt, dt, qt, Kt) {
          const Wt = this._getEngine();
          if (!Wt) return null;
          const Dt = Wt._getUseSRGBBuffer(!!qt, jt),
            Qt = Wt.getLoadedTexturesCache();
          for (let Ct = 0; Ct < Qt.length; Ct++) {
            const Wt = Qt[Ct];
            if ((void 0 === qt || Dt === Wt._useSRGBBuffer) && (void 0 === dt || dt === Wt.invertY) && Wt.url === tt && Wt.generateMipMaps === !jt && (!bt || bt === Wt.samplingMode) && (void 0 === Kt || Kt === Wt.isCube)) return Wt.incrementReferences(), Wt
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
          const tt = this.Hx();
          tt && tt.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            Qt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const Ct = this._getEngine();
          if (!Ct) return null;
          const Jt = this.getSize();
          let Vt = Jt.width,
            pt = Jt.height;
          0 !== jt && (Vt /= Math.pow(2, jt), pt /= Math.pow(2, jt), Vt = Math.round(Vt), pt = Math.round(pt)), Dt = Math.min(Vt, Dt), Qt = Math.min(pt, Qt);
          try {
            return this._texture.isCube || this._texture.is2DArray ? Ct._readTexturePixels(this._texture, Dt, Qt, tt, jt, bt, dt, qt, Kt, Wt) : Ct._readTexturePixels(this._texture, Dt, Qt, -1, jt, bt, dt, qt, Kt, Wt)
          } catch (It) {
            return null
          }
        }
        _readPixelsSync() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const Kt = this.getSize();
          let Wt = Kt.width,
            Dt = Kt.height;
          const Qt = this._getEngine();
          if (!Qt) return null;
          0 != jt && (Wt /= Math.pow(2, jt), Dt /= Math.pow(2, jt), Wt = Math.round(Wt), Dt = Math.round(Dt));
          try {
            return this._texture.isCube ? Qt._readTexturePixelsSync(this._texture, Wt, Dt, tt, jt, bt, dt, qt) : Qt._readTexturePixelsSync(this._texture, Wt, Dt, -1, jt, bt, dt, qt)
          } catch (Ct) {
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
          this.Zx.notifyObservers(this), this.Zx.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !tt) return null;
          const jt = pt.e.Serialize(this);
          return pt.e.AppendSerializedAnimations(this, jt), jt
        }
        static WhenAllReady(tt, jt) {
          let bt = tt.length;
          if (0 !== bt)
            for (let dt = 0; dt < tt.length; dt++) {
              const qt = tt[dt];
              if (qt.isReady()) 0 === --bt && jt();
              else {
                const tt = qt.onLoadObservable;
                tt ? tt.addOnce((() => {
                  0 === --bt && jt()
                })) : 0 === --bt && jt()
              }
            } else jt()
        }
        static _IsScene(tt) {
          return "Scene" === tt.getClassName()
        }
      }, (() => {
        const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ut[Symbol.metadata] ?? null) : void 0;
        jt = [(0, qt.J)()], bt = [(0, qt.J)()], Ct = [(0, qt.J)()], Vt = [(0, qt.J)()], It = [(0, qt.J)("hasAlpha")], Tt = [(0, qt.J)("getAlphaFromRGB")], nt = [(0, qt.J)()], ot = [(0, qt.J)("coordinatesIndex")], rt = [(0, qt.J)()], it = [(0, qt.J)("coordinatesMode")], Rt = [(0, qt.J)()], zt = [(0, qt.J)()], lt = [(0, qt.J)()], Bt = [(0, qt.J)()], Yt = [(0, qt.J)()], Nt = [(0, qt.J)()], vt = [(0, qt.J)()], Ot = [(0, qt.J)()], St = [(0, qt.J)()], Mt = [(0, qt.J)()], Ht = [(0, qt.J)()], ct = [(0, qt.J)()], st = [(0, qt.J)()], mt = [(0, qt.D)()], et = [(0, qt.J)()], (0, dt.i)(tt, null, Rt, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: tt => "wrapU" in tt,
            get: tt => tt.wrapU
          },
          metadata: Kt
        }, null, Gt), (0, dt.i)(tt, null, zt, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: tt => "wrapV" in tt,
            get: tt => tt.wrapV
          },
          metadata: Kt
        }, null, Gt), (0, dt.i)(tt, null, Yt, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: tt => "isCube" in tt,
            get: tt => tt.isCube
          },
          metadata: Kt
        }, null, Gt), (0, dt.i)(tt, null, Nt, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: tt => "is3D" in tt,
            get: tt => tt.is3D
          },
          metadata: Kt
        }, null, Gt), (0, dt.i)(tt, null, vt, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: tt => "is2DArray" in tt,
            get: tt => tt.is2DArray
          },
          metadata: Kt
        }, null, Gt), (0, dt.i)(tt, null, Ot, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: tt => "gammaSpace" in tt,
            get: tt => tt.gammaSpace
          },
          metadata: Kt
        }, null, Gt), (0, dt.i)(tt, null, Ht, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: tt => "lodGenerationOffset" in tt,
            get: tt => tt.lodGenerationOffset
          },
          metadata: Kt
        }, null, Gt), (0, dt.i)(tt, null, ct, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: tt => "lodGenerationScale" in tt,
            get: tt => tt.lodGenerationScale
          },
          metadata: Kt
        }, null, Gt), (0, dt.i)(tt, null, st, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: tt => "linearSpecularLOD" in tt,
            get: tt => tt.linearSpecularLOD
          },
          metadata: Kt
        }, null, Gt), (0, dt.i)(tt, null, mt, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "irradianceTexture" in tt,
            get: tt => tt.irradianceTexture
          },
          metadata: Kt
        }, null, Gt), (0, dt.i)(null, null, jt, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: tt => "uniqueId" in tt,
            get: tt => tt.uniqueId,
            set: (tt, jt) => {
              tt.uniqueId = jt
            }
          },
          metadata: Kt
        }, xt, ht), (0, dt.i)(null, null, bt, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: tt => "name" in tt,
            get: tt => tt.name,
            set: (tt, jt) => {
              tt.name = jt
            }
          },
          metadata: Kt
        }, Zt, Pt), (0, dt.i)(null, null, Ct, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: tt => "displayName" in tt,
            get: tt => tt.displayName,
            set: (tt, jt) => {
              tt.displayName = jt
            }
          },
          metadata: Kt
        }, ut, gt), (0, dt.i)(null, null, Vt, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: tt => "metadata" in tt,
            get: tt => tt.metadata,
            set: (tt, jt) => {
              tt.metadata = jt
            }
          },
          metadata: Kt
        }, Xt, Et), (0, dt.i)(null, null, It, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "_hasAlpha" in tt,
            get: tt => tt._hasAlpha,
            set: (tt, jt) => {
              tt._hasAlpha = jt
            }
          },
          metadata: Kt
        }, Ft, yt), (0, dt.i)(null, null, Tt, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: tt => "_getAlphaFromRGB" in tt,
            get: tt => tt._getAlphaFromRGB,
            set: (tt, jt) => {
              tt._getAlphaFromRGB = jt
            }
          },
          metadata: Kt
        }, Lt, kt), (0, dt.i)(null, null, nt, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: tt => "level" in tt,
            get: tt => tt.level,
            set: (tt, jt) => {
              tt.level = jt
            }
          },
          metadata: Kt
        }, ft, wt), (0, dt.i)(null, null, ot, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: tt => "_coordinatesIndex" in tt,
            get: tt => tt._coordinatesIndex,
            set: (tt, jt) => {
              tt._coordinatesIndex = jt
            }
          },
          metadata: Kt
        }, At, tj), (0, dt.i)(null, null, rt, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: tt => "optimizeUVAllocation" in tt,
            get: tt => tt.optimizeUVAllocation,
            set: (tt, jt) => {
              tt.optimizeUVAllocation = jt
            }
          },
          metadata: Kt
        }, jj, bj), (0, dt.i)(null, null, it, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "_coordinatesMode" in tt,
            get: tt => tt._coordinatesMode,
            set: (tt, jt) => {
              tt._coordinatesMode = jt
            }
          },
          metadata: Kt
        }, dj, qj), (0, dt.i)(null, null, lt, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: tt => "wrapR" in tt,
            get: tt => tt.wrapR,
            set: (tt, jt) => {
              tt.wrapR = jt
            }
          },
          metadata: Kt
        }, Kj, Wj), (0, dt.i)(null, null, Bt, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: tt => "anisotropicFilteringLevel" in tt,
            get: tt => tt.anisotropicFilteringLevel,
            set: (tt, jt) => {
              tt.anisotropicFilteringLevel = jt
            }
          },
          metadata: Kt
        }, Dj, aj), (0, dt.i)(null, null, St, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "invertZ" in tt,
            get: tt => tt.invertZ,
            set: (tt, jt) => {
              tt.invertZ = jt
            }
          },
          metadata: Kt
        }, Qj, Cj), (0, dt.i)(null, null, Mt, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "lodLevelInAlpha" in tt,
            get: tt => tt.lodLevelInAlpha,
            set: (tt, jt) => {
              tt.lodLevelInAlpha = jt
            }
          },
          metadata: Kt
        }, Jj, Vj), (0, dt.i)(null, null, et, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: tt => "isRenderTarget" in tt,
            get: tt => tt.isRenderTarget,
            set: (tt, jt) => {
              tt.isRenderTarget = jt
            }
          },
          metadata: Kt
        }, pj, Ij), Kt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kt
        })
      })(), tt.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, tt
    })();
    (Vt = Tt.prototype).forceSphericalPolynomialsRecompute ?? (Vt.forceSphericalPolynomialsRecompute = (0, It.j)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Tt.prototype, "sphericalPolynomial") || Object.defineProperty(Tt.prototype, "sphericalPolynomial", (0, It.f)("BaseTexture", "sphericalPolynomial"))
  },
  42298: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => lt,
      g: () => Rt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(38578),
      Wt = bt(38548),
      Dt = bt(41796),
      Qt = bt(38591),
      Ct = bt(41707),
      Jt = bt(41713),
      Vt = bt(41917),
      pt = bt(39243),
      It = bt(41865);

    function Tt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const dt = jt.width,
        qt = jt.height;
      if (tt instanceof Float32Array) {
        let jt = tt.byteLength / tt.BYTES_PER_ELEMENT;
        const bt = new Uint8Array(jt);
        for (; --jt >= 0;) {
          let dt = tt[jt];
          dt < 0 ? dt = 0 : dt > 1 && (dt = 1), bt[jt] = 255 * dt
        }
        tt = bt
      }
      const Kt = document.createElement("canvas");
      Kt.width = dt, Kt.height = qt;
      const Wt = Kt.getContext("2d");
      if (!Wt) return null;
      const Dt = Wt.createImageData(dt, qt);
      if (Dt.data.set(tt), Wt.putImageData(Dt, 0, 0), bt) {
        const tt = document.createElement("canvas");
        tt.width = dt, tt.height = qt;
        const jt = tt.getContext("2d");
        return jt ? (jt.translate(0, qt), jt.scale(1, -1), jt.drawImage(Kt, 0, 0), tt.toDataURL("image/png")) : null
      }
      return Kt.toDataURL("image/png")
    }

    function nt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const dt = tt.getInternalTexture();
      if (!dt) return null;
      const qt = tt._readPixelsSync(jt, bt);
      return qt ? Tt(qt, tt.getSize(), dt.invertY) : null
    }
    async function ot(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const dt = tt.getInternalTexture();
      if (!dt) return null;
      const qt = await tt.readPixels(jt, bt);
      return qt ? Tt(qt, tt.getSize(), dt.invertY) : null
    }
    var rt = bt(42256),
      it = bt(41818);
    let Rt = (() => {
        var tt;
        let jt, bt, Tt, Rt, zt, lt, Bt, Yt, Nt, vt, Ot, St, Mt, Ht = Dt.d,
          ct = [],
          st = [],
          mt = [],
          et = [],
          Ut = [],
          Gt = [],
          xt = [],
          ht = [],
          Zt = [],
          Pt = [],
          ut = [],
          gt = [],
          Xt = [],
          Et = [],
          Ft = [],
          yt = [],
          Lt = [],
          kt = [],
          ft = [],
          wt = [],
          At = [],
          tj = [],
          jj = [],
          bj = [],
          dj = [];
        return tt = class extends Ht {
          static _CreateVideoTexture(jt, bt, dt) {
            arguments.length > 5 && void 0 !== arguments[5] || tt.TRILINEAR_SAMPLINGMODE;
            throw (0, Ct.m)("VideoTexture")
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
          constructor(jt, bt, qt, Wt) {
            let Dt, Qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.TRILINEAR_SAMPLINGMODE,
              Ct = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Vt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              pt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              It = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Tt = arguments.length > 9 ? arguments[9] : void 0,
              nt = arguments.length > 10 ? arguments[10] : void 0,
              ot = arguments.length > 11 ? arguments[11] : void 0,
              it = arguments.length > 12 ? arguments[12] : void 0,
              Rt = arguments.length > 13 ? arguments[13] : void 0;
            super(bt), this.url = ((0, dt.l)(this, ct), (0, dt.l)(this, st, null)), this.uOffset = ((0, dt.l)(this, mt), (0, dt.l)(this, et, 0)), this.vOffset = ((0, dt.l)(this, Ut), (0, dt.l)(this, Gt, 0)), this.uScale = ((0, dt.l)(this, xt), (0, dt.l)(this, ht, 1)), this.vScale = ((0, dt.l)(this, Zt), (0, dt.l)(this, Pt, 1)), this.uAng = ((0, dt.l)(this, ut), (0, dt.l)(this, gt, 0)), this.vAng = ((0, dt.l)(this, Xt), (0, dt.l)(this, Et, 0)), this.wAng = ((0, dt.l)(this, Ft), (0, dt.l)(this, yt, 0)), this.uRotationCenter = ((0, dt.l)(this, Lt), (0, dt.l)(this, kt, .5)), this.vRotationCenter = ((0, dt.l)(this, ft), (0, dt.l)(this, wt, .5)), this.wRotationCenter = ((0, dt.l)(this, At), (0, dt.l)(this, tj, .5)), this.homogeneousRotationInUVTransform = ((0, dt.l)(this, jj), (0, dt.l)(this, bj, !1)), this.inspectableCustomProperties = ((0, dt.l)(this, dj), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Kt.d, this._isBlocking = !0, this.name = jt || "", this.url = jt;
            let zt = !1,
              lt = null,
              Bt = !0;
            "object" === typeof qt && null !== qt ? (Dt = qt.noMipmap ?? !1, Wt = qt.invertY ?? !rt.c, Qt = qt.samplingMode ?? tt.TRILINEAR_SAMPLINGMODE, Ct = qt.onLoad ?? null, Vt = qt.onError ?? null, pt = qt.buffer ?? null, It = qt.deleteBuffer ?? !1, Tt = qt.format, nt = qt.mimeType, ot = qt.loaderOptions, it = qt.creationFlags, zt = qt.useSRGBBuffer ?? !1, lt = qt.internalTexture ?? null, Bt = qt.gammaSpace ?? Bt, Rt = qt.forcedExtension ?? Rt) : Dt = !!qt, this._gammaSpace = Bt, this._noMipmap = Dt, this._invertY = void 0 === Wt ? !rt.c : Wt, this._initialSamplingMode = Qt, this._buffer = pt, this._deleteBuffer = It, this._mimeType = nt, this._loaderOptions = ot, this._creationFlags = it, this._useSRGBBuffer = zt, this._forcedExtension = Rt, void 0 !== Tt && (this._format = Tt);
            const Yt = this.Hx(),
              Nt = this._getEngine();
            if (!Nt) return;
            Nt.onBeforeTextureInitObservable.notifyObservers(this);
            const vt = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Ct && Ct(), !this.isBlocking && Yt && Yt.resetCachedMaterial()
              },
              Ot = (jt, bt) => {
                this._loadingError = !0, this._errorObject = {
                  message: jt,
                  exception: bt
                }, Vt && Vt(jt, bt), tt.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !lt) return this._delayedOnLoad = vt, void(this._delayedOnError = Ot);
            if (this._texture = lt ?? this._getFromCache(this.url, Dt, Qt, this._invertY, zt, this.isCube), this._texture)
              if (this._texture.isReady) Jt.e.SetImmediate((() => vt()));
              else {
                const tt = this._texture.onLoadedObservable.add(vt);
                this._texture.onErrorObservable.add((jt => {
                  Ot(jt.message, jt.exception), this._texture?.onLoadedObservable.remove(tt)
                }))
              }
            else if (Yt && Yt.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = vt, this._delayedOnError = Ot;
            else {
              try {
                this._texture = Nt.createTexture(this.url, Dt, this._invertY, Yt, Qt, vt, Ot, this._buffer, void 0, this._format, this._forcedExtension, nt, ot, it, zt)
              } catch (St) {
                throw Ot("error loading", St), St
              }
              It && (this._buffer = null)
            }
          }
          updateURL(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              bt = arguments.length > 2 ? arguments[2] : void 0,
              dt = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.Hx().markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = tt), this.url = tt, this._buffer = jt, this._forcedExtension = dt, this.delayLoadState = 4;
            const qt = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              qt ? qt() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), bt && bt()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const tt = this.Hx();
            if (!tt) return;
            let jt = this.url;
            !jt && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (jt = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(jt, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Jt.e.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = tt.HI().createTexture(jt, this._noMipmap, this._invertY, tt, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(tt, jt, bt, dt) {
            tt *= this._cachedUScale, jt *= this._cachedVScale, tt -= this.uRotationCenter * this._cachedUScale, jt -= this.vRotationCenter * this._cachedVScale, bt -= this.wRotationCenter, Wt.o.TransformCoordinatesFromFloatsToRef(tt, jt, bt, this._rowGenerationMatrix, dt), dt.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, dt.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, dt.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * tt === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * tt, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Wt.c.Zero(), this._rowGenerationMatrix = new Wt.c, this._t0 = Wt.o.Zero(), this._t1 = Wt.o.Zero(), this._t2 = Wt.o.Zero()), Wt.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Wt.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Wt.j.Matrix[0]), Wt.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Wt.j.Matrix[1]), Wt.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Wt.j.Matrix[2]), Wt.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Wt.j.Matrix[3]), Wt.j.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Wt.j.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Wt.j.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Wt.j.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.GKt(this._t0), this._t2.GKt(this._t0), Wt.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const jt = this.Hx();
            if (!jt) return this._cachedTextureMatrix;
            const bt = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && bt !== this._cachedIdentity3x2 && jt.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const jt = this.Hx();
            if (!jt) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== tt.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === jt.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Wt.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Wt.c.Zero());
            const bt = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case tt.PLANAR_MODE:
                Wt.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case tt.PROJECTION_MODE: {
                Wt.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const tt = jt.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = tt.updateFlag, tt.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Wt.c.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return bt && jt.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const jt = {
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
            return it.e.Clone((() => new tt(this._texture ? this._texture.url : null, this.Hx(), jt)), this)
          }
          serialize() {
            const jt = this.name;
            tt.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const bt = super.serialize(tt._SerializeInternalTextureUniqueId);
            if (!bt) return null;
            if (tt.SerializeBuffers || tt.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) bt.base64String = this._buffer, bt.name = bt.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const tt = this.mimeType || "image/png";
              bt.base64String = `data:${tt};base64,${(0,It.h)(this._buffer)}`
            } else(tt.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (bt.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? nt(this) : ot(this));
            return bt.invertY = this._invertY, bt.samplingMode = this.samplingMode, bt._creationFlags = this._creationFlags, bt._useSRGBBuffer = this._useSRGBBuffer, tt._SerializeInternalTextureUniqueId && (bt.internalTextureUniqueId = this._texture?.uniqueId), bt.internalTextureLabel = this._texture?.label, bt.noMipmap = this._noMipmap, this.name = jt, bt
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(jt, bt, dt) {
            if (jt.customType) {
              const tt = Vt.d.Instantiate(jt.customType).Parse(jt, bt, dt);
              return jt.samplingMode && tt.updateSamplingMode && tt._samplingMode && tt._samplingMode !== jt.samplingMode && tt.updateSamplingMode(jt.samplingMode), tt
            }
            if (jt.isCube && !jt.isRenderTarget) return tt._CubeTextureParser(jt, bt, dt);
            const qt = void 0 !== jt.internalTextureUniqueId;
            if (!jt.name && !jt.isRenderTarget && !qt) return null;
            let Kt;
            if (qt) {
              const tt = bt.HI().getLoadedTexturesCache();
              for (const bt of tt)
                if (bt.uniqueId === jt.internalTextureUniqueId) {
                  Kt = bt;
                  break
                }
            }
            const Wt = tt => {
              if (tt && tt._texture && (tt._texture._cachedWrapU = null, tt._texture._cachedWrapV = null, tt._texture._cachedWrapR = null), jt.samplingMode) {
                const bt = jt.samplingMode;
                tt && tt.samplingMode !== bt && tt.updateSamplingMode(bt)
              }
              if (tt && jt.animations)
                for (let bt = 0; bt < jt.animations.length; bt++) {
                  const dt = jt.animations[bt],
                    qt = (0, Qt.c)("BABYLON.Animation");
                  qt && tt.animations.push(qt.Parse(dt))
                }
              tt && tt._texture && (qt && !Kt && tt._texture._setUniqueId(jt.internalTextureUniqueId), tt._texture.label = jt.internalTextureLabel)
            };
            return it.e.Parse((() => {
              let qt = !0;
              if (jt.noMipmap && (qt = !1), jt.mirrorPlane) {
                const dt = tt._CreateMirror(jt.name, jt.renderTargetSize, bt, qt);
                return dt._waitingRenderList = jt.renderList, dt.mirrorPlane = pt.c.FromArray(jt.mirrorPlane), Wt(dt), dt
              }
              if (jt.isRenderTarget && !jt.base64String) {
                let dt = null;
                if (jt.isCube) {
                  if (bt.reflectionProbes)
                    for (let tt = 0; tt < bt.reflectionProbes.length; tt++) {
                      const dt = bt.reflectionProbes[tt];
                      if (dt.name === jt.name) return dt.cubeTexture
                    }
                } else dt = tt._CreateRenderTargetTexture(jt.name, jt.renderTargetSize, bt, qt, jt._creationFlags ?? 0), dt._waitingRenderList = jt.renderList;
                return Wt(dt), dt
              }
              if (jt.isVideo) {
                const Kt = tt._CreateVideoTexture(dt + (jt.url || jt.name), dt + (jt.src || jt.url), bt, qt, jt.invertY, jt.samplingMode, jt.settings || {});
                return Wt(Kt), Kt
              } {
                let Dt;
                if ("string" === typeof jt.base64String && jt.base64String && !Kt) {
                  const dt = {
                      buffer: jt.base64String,
                      noMipmap: !qt,
                      invertY: jt.invertY,
                      samplingMode: jt.samplingMode,
                      useSRGBBuffer: jt._useSRGBBuffer ?? !1,
                      creationFlags: jt._creationFlags ?? 0,
                      onLoad: () => {
                        Wt(Dt)
                      }
                    },
                    Kt = jt.base64String,
                    Qt = Kt.startsWith("data:") ? Kt.substring(5) : Kt;
                  Dt = tt.CreateFromBase64String("", Qt, bt, dt), Dt.name = jt.name
                } else {
                  let Qt;
                  Qt = jt.name && (jt.name.indexOf("://") > 0 || jt.name.startsWith("data:")) ? jt.name : dt + jt.name, jt.url && (jt.url.startsWith("data:") || tt.UseSerializedUrlIfAny) && (Qt = jt.url);
                  const Ct = {
                    noMipmap: !qt,
                    invertY: jt.invertY,
                    samplingMode: jt.samplingMode,
                    useSRGBBuffer: jt._useSRGBBuffer ?? !1,
                    creationFlags: jt._creationFlags ?? 0,
                    onLoad: () => {
                      Wt(Dt)
                    },
                    internalTexture: Kt
                  };
                  Dt = new tt(Qt, bt, Ct)
                }
                return Dt
              }
            }), jt, bt)
          }
          static CreateFromBase64String(jt, bt, dt, qt, Kt) {
            let Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt.TRILINEAR_SAMPLINGMODE;
            return new tt("data:" + bt, dt, qt, Kt, Wt, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, jt, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(jt, bt, dt) {
            let qt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Kt = arguments.length > 4 ? arguments[4] : void 0,
              Wt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Dt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : tt.TRILINEAR_SAMPLINGMODE,
              Qt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Ct = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Jt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              Vt = arguments.length > 10 ? arguments[10] : void 0,
              pt = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== jt.substring(0, 5) && (jt = "data:" + jt), new tt(jt, dt, Kt, Wt, Dt, Qt, Ct, bt, qt, Jt, void 0, void 0, Vt, pt)
          }
        }, (() => {
          const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ht[Symbol.metadata] ?? null) : void 0;
          jt = [(0, qt.J)()], bt = [(0, qt.J)()], Tt = [(0, qt.J)()], Rt = [(0, qt.J)()], zt = [(0, qt.J)()], lt = [(0, qt.J)()], Bt = [(0, qt.J)()], Yt = [(0, qt.J)()], Nt = [(0, qt.J)()], vt = [(0, qt.J)()], Ot = [(0, qt.J)()], St = [(0, qt.J)()], Mt = [(0, qt.J)()], (0, dt.i)(tt, null, Mt, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: tt => "isBlocking" in tt,
              get: tt => tt.isBlocking
            },
            metadata: Kt
          }, null, ct), (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: tt => "url" in tt,
              get: tt => tt.url,
              set: (tt, jt) => {
                tt.url = jt
              }
            },
            metadata: Kt
          }, st, mt), (0, dt.i)(null, null, bt, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "uOffset" in tt,
              get: tt => tt.uOffset,
              set: (tt, jt) => {
                tt.uOffset = jt
              }
            },
            metadata: Kt
          }, et, Ut), (0, dt.i)(null, null, Tt, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "vOffset" in tt,
              get: tt => tt.vOffset,
              set: (tt, jt) => {
                tt.vOffset = jt
              }
            },
            metadata: Kt
          }, Gt, xt), (0, dt.i)(null, null, Rt, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: tt => "uScale" in tt,
              get: tt => tt.uScale,
              set: (tt, jt) => {
                tt.uScale = jt
              }
            },
            metadata: Kt
          }, ht, Zt), (0, dt.i)(null, null, zt, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: tt => "vScale" in tt,
              get: tt => tt.vScale,
              set: (tt, jt) => {
                tt.vScale = jt
              }
            },
            metadata: Kt
          }, Pt, ut), (0, dt.i)(null, null, lt, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: tt => "uAng" in tt,
              get: tt => tt.uAng,
              set: (tt, jt) => {
                tt.uAng = jt
              }
            },
            metadata: Kt
          }, gt, Xt), (0, dt.i)(null, null, Bt, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: tt => "vAng" in tt,
              get: tt => tt.vAng,
              set: (tt, jt) => {
                tt.vAng = jt
              }
            },
            metadata: Kt
          }, Et, Ft), (0, dt.i)(null, null, Yt, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: tt => "wAng" in tt,
              get: tt => tt.wAng,
              set: (tt, jt) => {
                tt.wAng = jt
              }
            },
            metadata: Kt
          }, yt, Lt), (0, dt.i)(null, null, Nt, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: tt => "uRotationCenter" in tt,
              get: tt => tt.uRotationCenter,
              set: (tt, jt) => {
                tt.uRotationCenter = jt
              }
            },
            metadata: Kt
          }, kt, ft), (0, dt.i)(null, null, vt, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: tt => "vRotationCenter" in tt,
              get: tt => tt.vRotationCenter,
              set: (tt, jt) => {
                tt.vRotationCenter = jt
              }
            },
            metadata: Kt
          }, wt, At), (0, dt.i)(null, null, Ot, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: tt => "wRotationCenter" in tt,
              get: tt => tt.wRotationCenter,
              set: (tt, jt) => {
                tt.wRotationCenter = jt
              }
            },
            metadata: Kt
          }, tj, jj), (0, dt.i)(null, null, St, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: tt => "homogeneousRotationInUVTransform" in tt,
              get: tt => tt.homogeneousRotationInUVTransform,
              set: (tt, jt) => {
                tt.homogeneousRotationInUVTransform = jt
              }
            },
            metadata: Kt
          }, bj, dj), Kt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kt
          })
        })(), tt.SerializeBuffers = !0, tt.ForceSerializeBuffers = !1, tt.OnTextureLoadErrorObservable = new Kt.d, tt._SerializeInternalTextureUniqueId = !1, tt._CubeTextureParser = (tt, jt, bt) => {
          throw (0, Ct.m)("CubeTexture")
        }, tt._CreateMirror = (tt, jt, bt, dt) => {
          throw (0, Ct.m)("MirrorTexture")
        }, tt._CreateRenderTargetTexture = (tt, jt, bt, dt, qt) => {
          throw (0, Ct.m)("RenderTargetTexture")
        }, tt.NEAREST_SAMPLINGMODE = 1, tt.NEAREST_NEAREST_MIPLINEAR = 8, tt.BILINEAR_SAMPLINGMODE = 2, tt.LINEAR_LINEAR_MIPNEAREST = 11, tt.TRILINEAR_SAMPLINGMODE = 3, tt.LINEAR_LINEAR_MIPLINEAR = 3, tt.NEAREST_NEAREST_MIPNEAREST = 4, tt.NEAREST_LINEAR_MIPNEAREST = 5, tt.NEAREST_LINEAR_MIPLINEAR = 6, tt.NEAREST_LINEAR = 7, tt.NEAREST_NEAREST = 1, tt.LINEAR_NEAREST_MIPNEAREST = 9, tt.LINEAR_NEAREST_MIPLINEAR = 10, tt.LINEAR_LINEAR = 2, tt.LINEAR_NEAREST = 12, tt.EXPLICIT_MODE = 0, tt.SPHERICAL_MODE = 1, tt.PLANAR_MODE = 2, tt.CUBIC_MODE = 3, tt.PROJECTION_MODE = 4, tt.SKYBOX_MODE = 5, tt.INVCUBIC_MODE = 6, tt.EQUIRECTANGULAR_MODE = 7, tt.FIXED_EQUIRECTANGULAR_MODE = 8, tt.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, tt.CLAMP_ADDRESSMODE = 0, tt.WRAP_ADDRESSMODE = 1, tt.MIRROR_ADDRESSMODE = 2, tt.UseSerializedUrlIfAny = !1, tt
      })(),
      zt = !1;

    function lt() {
      zt || (zt = !0, (0, Qt.g)("BABYLON.Texture", Rt), it.e._TextureParser = Rt.Parse)
    }
  },
  41814: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      constructor(tt, jt) {
        this.width = tt, this.height = jt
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
      Tm(tt) {
        this.width = tt.width, this.height = tt.height
      }
      ljt(tt, jt) {
        return this.width = tt, this.height = jt, this
      }
      set(tt, jt) {
        return this.ljt(tt, jt)
      }
      multiplyByFloats(tt, jt) {
        return new dt(this.width * tt, this.height * jt)
      }
      clone() {
        return new dt(this.width, this.height)
      }
      equals(tt) {
        return !!tt && (this.width === tt.width && this.height === tt.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new dt(0, 0)
      }
      add(tt) {
        return new dt(this.width + tt.width, this.height + tt.height)
      }
      subtract(tt) {
        return new dt(this.width - tt.width, this.height - tt.height)
      }
      scale(tt) {
        return new dt(this.width * tt, this.height * tt)
      }
      static Lerp(tt, jt, bt) {
        const qt = tt.width + (jt.width - tt.width) * bt,
          Kt = tt.height + (jt.height - tt.height) * bt;
        return new dt(qt, Kt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);