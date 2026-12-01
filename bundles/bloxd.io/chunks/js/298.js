export const id = 298;
export const ids = [298];
export const modules = {
  43179: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx
    });
    let rx = !1
  },
  42727: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Ix
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(39463),
      cx = Ox(39428),
      Jx = Ox(39456),
      tx = Ox(40270),
      Sx = Ox(42751);
    class Dx {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(xx) {
        this._wrapU = xx
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(xx) {
        this._wrapV = xx
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(xx) {
        this._texture && (this._texture.isCube = xx)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(xx) {
        this._texture && (this._texture.is3D = xx)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(xx) {
        this._texture && (this._texture.is2DArray = xx)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(xx) {
        return void 0 !== xx?.shareDepth
      }
      constructor(xx) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = Sx.d.Zero(), this._cachedBaseSize = Sx.d.Zero(), this._initialSamplingMode = 2, this._texture = Dx._IsRenderTargetWrapper(xx) ? xx.texture : xx, this._texture && (this._engine = this._texture.rj(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(xx, this._texture, this._texture.generateMipMaps && Hx)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var ox, ix = Ox(42758),
      Xx = Ox(42595);
    let Ix = (() => {
      var xx;
      let Hx, Ox, Sx, ox, Xx, Ix, jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx, Mx, Qx, mx, sx, nx = Dx,
        lx = [],
        ex = [],
        px = [],
        Ex = [],
        Rx = [],
        Ux = [],
        qx = [],
        Lx = [],
        Vx = [],
        wx = [],
        Bx = [],
        Zx = [],
        gx = [],
        Cx = [],
        kx = [],
        yx = [],
        vx = [],
        xH = [],
        HH = [],
        OH = [],
        rH = [],
        KH = [],
        hH = [],
        cH = [],
        JH = [],
        tH = [],
        SH = [],
        DH = [],
        oH = [],
        iH = [],
        XH = [];
      return xx = class extends nx {
        set hasAlpha(xx) {
          this._hasAlpha = xx
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(xx) {
          this._getAlphaFromRGB !== xx && (this._getAlphaFromRGB = xx, this._scene && this._scene.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(xx) {
          this._coordinatesIndex !== xx && (this._coordinatesIndex = xx, this._scene && this._scene.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(xx) {
          this._coordinatesMode !== xx && (this._coordinatesMode = xx, this._scene && this._scene.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(xx) {
          this._wrapU = xx
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(xx) {
          this._wrapV = xx
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(xx) {
          this._texture ? this._texture.isCube = xx : this._isCube = xx
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(xx) {
          this._texture && (this._texture.is3D = xx)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(xx) {
          this._texture && (this._texture.is2DArray = xx)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(xx) {
          if (this._texture) {
            if (this._texture._gammaSpace === xx) return;
            this._texture._gammaSpace = xx
          } else {
            if (this._gammaSpace === xx) return;
            this._gammaSpace = xx
          }
          this.qL()?.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(xx) {
          xx !== this.isRGBD && (this._texture && (this._texture._isRGBD = xx), this.qL()?.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(xx) {
          this._texture && (this._texture._lodGenerationOffset = xx)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(xx) {
          this._texture && (this._texture._lodGenerationScale = xx)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(xx) {
          this._texture && (this._texture._linearSpecularLOD = xx)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(xx) {
          this._texture && (this._texture._irradianceTexture = xx)
        }
        get uid() {
          return this._uid || (this._uid = (0, tx.d)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(xx) {
          this._onDisposeObserver && this.gL.remove(this._onDisposeObserver), this._onDisposeObserver = this.gL.add(xx)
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
        constructor(Hx) {
          let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, rx.k)(this, lx), (0, rx.k)(this, ex, void 0)), this.name = ((0, rx.k)(this, px), (0, rx.k)(this, Ex, void 0)), this.displayName = ((0, rx.k)(this, Rx), (0, rx.k)(this, Ux, void 0)), this.metadata = ((0, rx.k)(this, qx), (0, rx.k)(this, Lx, null)), this._internalMetadata = (0, rx.k)(this, Vx), this.reservedDataStore = null, this._hasAlpha = (0, rx.k)(this, wx, !1), this._getAlphaFromRGB = ((0, rx.k)(this, Bx), (0, rx.k)(this, Zx, !1)), this.level = ((0, rx.k)(this, gx), (0, rx.k)(this, Cx, 1)), this._coordinatesIndex = ((0, rx.k)(this, kx), (0, rx.k)(this, yx, 0)), this.optimizeUVAllocation = ((0, rx.k)(this, vx), (0, rx.k)(this, xH, !0)), this._coordinatesMode = ((0, rx.k)(this, HH), (0, rx.k)(this, OH, 0)), this.wrapR = ((0, rx.k)(this, rH), (0, rx.k)(this, KH, 1)), this.anisotropicFilteringLevel = ((0, rx.k)(this, hH), (0, rx.k)(this, cH, xx.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, rx.k)(this, JH), !1), this._gammaSpace = !0, this.invertZ = (0, rx.k)(this, tH, !1), this.lodLevelInAlpha = ((0, rx.k)(this, SH), (0, rx.k)(this, DH, !1)), this._dominantDirection = ((0, rx.k)(this, oH), null), this.isRenderTarget = (0, rx.k)(this, iH, !1), this._prefiltered = ((0, rx.k)(this, XH), !1), this._forceSerialize = !1, this.animations = [], this.gL = new hx.c, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, Hx ? xx._IsScene(Hx) ? this._scene = Hx : this._engine = Hx : this._scene = Jx.c.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.rj()), this._texture = Ox, this._uid = null
        }
        qL() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return cx.b.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return cx.b.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(xx) {}
        get canRescale() {
          return !1
        }
        _getFromCache(xx, Hx, Ox, rx, Kx, hx) {
          const cx = this._getEngine();
          if (!cx) return null;
          const Jx = cx._getUseSRGBBuffer(!!Kx, Hx),
            tx = cx.getLoadedTexturesCache();
          for (let Sx = 0; Sx < tx.length; Sx++) {
            const cx = tx[Sx];
            if ((void 0 === Kx || Jx === cx._useSRGBBuffer) && (void 0 === rx || rx === cx.invertY) && cx.url === xx && cx.generateMipMaps === !Hx && (!Ox || Ox === cx.samplingMode) && (void 0 === hx || hx === cx.isCube)) return cx.incrementReferences(), cx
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
          const xx = this.qL();
          xx && xx.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            tx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const Sx = this._getEngine();
          if (!Sx) return null;
          const Dx = this.getSize();
          let ox = Dx.width,
            ix = Dx.height;
          0 !== Hx && (ox /= Math.pow(2, Hx), ix /= Math.pow(2, Hx), ox = Math.round(ox), ix = Math.round(ix)), Jx = Math.min(ox, Jx), tx = Math.min(ix, tx);
          try {
            return this._texture.isCube || this._texture.is2DArray ? Sx._readTexturePixels(this._texture, Jx, tx, xx, Hx, Ox, rx, Kx, hx, cx) : Sx._readTexturePixels(this._texture, Jx, tx, -1, Hx, Ox, rx, Kx, hx, cx)
          } catch (Xx) {
            return null
          }
        }
        _readPixelsSync() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const hx = this.getSize();
          let cx = hx.width,
            Jx = hx.height;
          const tx = this._getEngine();
          if (!tx) return null;
          0 != Hx && (cx /= Math.pow(2, Hx), Jx /= Math.pow(2, Hx), cx = Math.round(cx), Jx = Math.round(Jx));
          try {
            return this._texture.isCube ? tx._readTexturePixelsSync(this._texture, cx, Jx, xx, Hx, Ox, rx, Kx) : tx._readTexturePixelsSync(this._texture, cx, Jx, -1, Hx, Ox, rx, Kx)
          } catch (Sx) {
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
            const xx = this._scene.textures.indexOf(this);
            if (xx >= 0 && this._scene.textures.splice(xx, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const xx = this._parentContainer.textures.indexOf(this);
              xx > -1 && this._parentContainer.textures.splice(xx, 1), this._parentContainer = null
            }
          }
          this.gL.notifyObservers(this), this.gL.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !xx) return null;
          const Hx = ix.c.Serialize(this);
          return ix.c.AppendSerializedAnimations(this, Hx), Hx
        }
        static WhenAllReady(xx, Hx) {
          let Ox = xx.length;
          if (0 !== Ox)
            for (let rx = 0; rx < xx.length; rx++) {
              const Kx = xx[rx];
              if (Kx.isReady()) 0 === --Ox && Hx();
              else {
                const xx = Kx.onLoadObservable;
                xx ? xx.addOnce((() => {
                  0 === --Ox && Hx()
                })) : 0 === --Ox && Hx()
              }
            } else Hx()
        }
        static _IsScene(xx) {
          return "Scene" === xx.getClassName()
        }
      }, (() => {
        const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(nx[Symbol.metadata] ?? null) : void 0;
        Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], Sx = [(0, Kx.L)()], ox = [(0, Kx.L)()], Xx = [(0, Kx.L)("hasAlpha")], Ix = [(0, Kx.L)("getAlphaFromRGB")], jx = [(0, Kx.L)()], Nx = [(0, Kx.L)("coordinatesIndex")], Ax = [(0, Kx.L)()], fx = [(0, Kx.L)("coordinatesMode")], Tx = [(0, Kx.L)()], ax = [(0, Kx.L)()], Px = [(0, Kx.L)()], zx = [(0, Kx.L)()], Wx = [(0, Kx.L)()], Yx = [(0, Kx.L)()], Fx = [(0, Kx.L)()], ux = [(0, Kx.L)()], dx = [(0, Kx.L)()], Gx = [(0, Kx.L)()], bx = [(0, Kx.L)()], Mx = [(0, Kx.L)()], Qx = [(0, Kx.L)()], mx = [(0, Kx.D)()], sx = [(0, Kx.L)()], (0, rx.h)(xx, null, Tx, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: xx => "wrapU" in xx,
            get: xx => xx.wrapU
          },
          metadata: hx
        }, null, lx), (0, rx.h)(xx, null, ax, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: xx => "wrapV" in xx,
            get: xx => xx.wrapV
          },
          metadata: hx
        }, null, lx), (0, rx.h)(xx, null, Wx, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: xx => "isCube" in xx,
            get: xx => xx.isCube
          },
          metadata: hx
        }, null, lx), (0, rx.h)(xx, null, Yx, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: xx => "is3D" in xx,
            get: xx => xx.is3D
          },
          metadata: hx
        }, null, lx), (0, rx.h)(xx, null, Fx, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: xx => "is2DArray" in xx,
            get: xx => xx.is2DArray
          },
          metadata: hx
        }, null, lx), (0, rx.h)(xx, null, ux, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: xx => "gammaSpace" in xx,
            get: xx => xx.gammaSpace
          },
          metadata: hx
        }, null, lx), (0, rx.h)(xx, null, bx, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: xx => "lodGenerationOffset" in xx,
            get: xx => xx.lodGenerationOffset
          },
          metadata: hx
        }, null, lx), (0, rx.h)(xx, null, Mx, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: xx => "lodGenerationScale" in xx,
            get: xx => xx.lodGenerationScale
          },
          metadata: hx
        }, null, lx), (0, rx.h)(xx, null, Qx, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: xx => "linearSpecularLOD" in xx,
            get: xx => xx.linearSpecularLOD
          },
          metadata: hx
        }, null, lx), (0, rx.h)(xx, null, mx, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "irradianceTexture" in xx,
            get: xx => xx.irradianceTexture
          },
          metadata: hx
        }, null, lx), (0, rx.h)(null, null, Hx, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: xx => "uniqueId" in xx,
            get: xx => xx.uniqueId,
            set: (xx, Hx) => {
              xx.uniqueId = Hx
            }
          },
          metadata: hx
        }, ex, px), (0, rx.h)(null, null, Ox, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: xx => "name" in xx,
            get: xx => xx.name,
            set: (xx, Hx) => {
              xx.name = Hx
            }
          },
          metadata: hx
        }, Ex, Rx), (0, rx.h)(null, null, Sx, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: xx => "displayName" in xx,
            get: xx => xx.displayName,
            set: (xx, Hx) => {
              xx.displayName = Hx
            }
          },
          metadata: hx
        }, Ux, qx), (0, rx.h)(null, null, ox, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: xx => "metadata" in xx,
            get: xx => xx.metadata,
            set: (xx, Hx) => {
              xx.metadata = Hx
            }
          },
          metadata: hx
        }, Lx, Vx), (0, rx.h)(null, null, Xx, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "_hasAlpha" in xx,
            get: xx => xx._hasAlpha,
            set: (xx, Hx) => {
              xx._hasAlpha = Hx
            }
          },
          metadata: hx
        }, wx, Bx), (0, rx.h)(null, null, Ix, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: xx => "_getAlphaFromRGB" in xx,
            get: xx => xx._getAlphaFromRGB,
            set: (xx, Hx) => {
              xx._getAlphaFromRGB = Hx
            }
          },
          metadata: hx
        }, Zx, gx), (0, rx.h)(null, null, jx, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: xx => "level" in xx,
            get: xx => xx.level,
            set: (xx, Hx) => {
              xx.level = Hx
            }
          },
          metadata: hx
        }, Cx, kx), (0, rx.h)(null, null, Nx, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: xx => "_coordinatesIndex" in xx,
            get: xx => xx._coordinatesIndex,
            set: (xx, Hx) => {
              xx._coordinatesIndex = Hx
            }
          },
          metadata: hx
        }, yx, vx), (0, rx.h)(null, null, Ax, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: xx => "optimizeUVAllocation" in xx,
            get: xx => xx.optimizeUVAllocation,
            set: (xx, Hx) => {
              xx.optimizeUVAllocation = Hx
            }
          },
          metadata: hx
        }, xH, HH), (0, rx.h)(null, null, fx, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "_coordinatesMode" in xx,
            get: xx => xx._coordinatesMode,
            set: (xx, Hx) => {
              xx._coordinatesMode = Hx
            }
          },
          metadata: hx
        }, OH, rH), (0, rx.h)(null, null, Px, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: xx => "wrapR" in xx,
            get: xx => xx.wrapR,
            set: (xx, Hx) => {
              xx.wrapR = Hx
            }
          },
          metadata: hx
        }, KH, hH), (0, rx.h)(null, null, zx, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: xx => "anisotropicFilteringLevel" in xx,
            get: xx => xx.anisotropicFilteringLevel,
            set: (xx, Hx) => {
              xx.anisotropicFilteringLevel = Hx
            }
          },
          metadata: hx
        }, cH, JH), (0, rx.h)(null, null, dx, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "invertZ" in xx,
            get: xx => xx.invertZ,
            set: (xx, Hx) => {
              xx.invertZ = Hx
            }
          },
          metadata: hx
        }, tH, SH), (0, rx.h)(null, null, Gx, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "lodLevelInAlpha" in xx,
            get: xx => xx.lodLevelInAlpha,
            set: (xx, Hx) => {
              xx.lodLevelInAlpha = Hx
            }
          },
          metadata: hx
        }, DH, oH), (0, rx.h)(null, null, sx, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: xx => "isRenderTarget" in xx,
            get: xx => xx.isRenderTarget,
            set: (xx, Hx) => {
              xx.isRenderTarget = Hx
            }
          },
          metadata: hx
        }, iH, XH), hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: hx
        })
      })(), xx.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, xx
    })();
    (ox = Ix.prototype).forceSphericalPolynomialsRecompute ?? (ox.forceSphericalPolynomialsRecompute = (0, Xx.j)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Ix.prototype, "sphericalPolynomial") || Object.defineProperty(Ix.prototype, "sphericalPolynomial", (0, Xx.f)("BaseTexture", "sphericalPolynomial"))
  },
  43225: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Px,
      c: () => Tx
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(39463),
      cx = Ox(39428),
      Jx = Ox(42727),
      tx = Ox(39478),
      Sx = Ox(42595),
      Dx = Ox(42610),
      ox = Ox(42861),
      ix = Ox(40114),
      Xx = Ox(42804);

    function Ix(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const rx = Hx.width,
        Kx = Hx.height;
      if (xx instanceof Float32Array) {
        let Hx = xx.byteLength / xx.BYTES_PER_ELEMENT;
        const Ox = new Uint8Array(Hx);
        for (; --Hx >= 0;) {
          let rx = xx[Hx];
          rx < 0 ? rx = 0 : rx > 1 && (rx = 1), Ox[Hx] = 255 * rx
        }
        xx = Ox
      }
      const hx = document.createElement("canvas");
      hx.width = rx, hx.height = Kx;
      const cx = hx.getContext("2d");
      if (!cx) return null;
      const Jx = cx.createImageData(rx, Kx);
      if (Jx.data.set(xx), cx.putImageData(Jx, 0, 0), Ox) {
        const xx = document.createElement("canvas");
        xx.width = rx, xx.height = Kx;
        const Hx = xx.getContext("2d");
        return Hx ? (Hx.translate(0, Kx), Hx.scale(1, -1), Hx.drawImage(hx, 0, 0), xx.toDataURL("image/png")) : null
      }
      return hx.toDataURL("image/png")
    }

    function jx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const rx = xx.getInternalTexture();
      if (!rx) return null;
      const Kx = xx._readPixelsSync(Hx, Ox);
      return Kx ? Ix(Kx, xx.getSize(), rx.invertY) : null
    }
    async function Nx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const rx = xx.getInternalTexture();
      if (!rx) return null;
      const Kx = await xx.readPixels(Hx, Ox);
      return Kx ? Ix(Kx, xx.getSize(), rx.invertY) : null
    }
    var Ax = Ox(43179),
      fx = Ox(42758);
    let Tx = (() => {
        var xx;
        let Hx, Ox, Ix, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx = Jx.d,
          Mx = [],
          Qx = [],
          mx = [],
          sx = [],
          nx = [],
          lx = [],
          ex = [],
          px = [],
          Ex = [],
          Rx = [],
          Ux = [],
          qx = [],
          Lx = [],
          Vx = [],
          wx = [],
          Bx = [],
          Zx = [],
          gx = [],
          Cx = [],
          kx = [],
          yx = [],
          vx = [],
          xH = [],
          HH = [],
          OH = [];
        return xx = class extends bx {
          static _CreateVideoTexture(Hx, Ox, rx) {
            arguments.length > 5 && void 0 !== arguments[5] || xx.TRILINEAR_SAMPLINGMODE;
            throw (0, Sx.k)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(xx) {
            this._isBlocking = xx
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(Hx, Ox, Kx, cx) {
            let Jx, tx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.TRILINEAR_SAMPLINGMODE,
              Sx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              ox = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              ix = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Xx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Ix = arguments.length > 9 ? arguments[9] : void 0,
              jx = arguments.length > 10 ? arguments[10] : void 0,
              Nx = arguments.length > 11 ? arguments[11] : void 0,
              fx = arguments.length > 12 ? arguments[12] : void 0,
              Tx = arguments.length > 13 ? arguments[13] : void 0;
            super(Ox), this.url = ((0, rx.k)(this, Mx), (0, rx.k)(this, Qx, null)), this.uOffset = ((0, rx.k)(this, mx), (0, rx.k)(this, sx, 0)), this.vOffset = ((0, rx.k)(this, nx), (0, rx.k)(this, lx, 0)), this.uScale = ((0, rx.k)(this, ex), (0, rx.k)(this, px, 1)), this.vScale = ((0, rx.k)(this, Ex), (0, rx.k)(this, Rx, 1)), this.uAng = ((0, rx.k)(this, Ux), (0, rx.k)(this, qx, 0)), this.vAng = ((0, rx.k)(this, Lx), (0, rx.k)(this, Vx, 0)), this.wAng = ((0, rx.k)(this, wx), (0, rx.k)(this, Bx, 0)), this.uRotationCenter = ((0, rx.k)(this, Zx), (0, rx.k)(this, gx, .5)), this.vRotationCenter = ((0, rx.k)(this, Cx), (0, rx.k)(this, kx, .5)), this.wRotationCenter = ((0, rx.k)(this, yx), (0, rx.k)(this, vx, .5)), this.homogeneousRotationInUVTransform = ((0, rx.k)(this, xH), (0, rx.k)(this, HH, !1)), this.inspectableCustomProperties = ((0, rx.k)(this, OH), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new hx.c, this._isBlocking = !0, this.name = Hx || "", this.url = Hx;
            let ax = !1,
              Px = null,
              zx = !0;
            "object" === typeof Kx && null !== Kx ? (Jx = Kx.noMipmap ?? !1, cx = Kx.invertY ?? !Ax.c, tx = Kx.samplingMode ?? xx.TRILINEAR_SAMPLINGMODE, Sx = Kx.onLoad ?? null, ox = Kx.onError ?? null, ix = Kx.buffer ?? null, Xx = Kx.deleteBuffer ?? !1, Ix = Kx.format, jx = Kx.mimeType, Nx = Kx.loaderOptions, fx = Kx.creationFlags, ax = Kx.useSRGBBuffer ?? !1, Px = Kx.internalTexture ?? null, zx = Kx.gammaSpace ?? zx, Tx = Kx.forcedExtension ?? Tx) : Jx = !!Kx, this._gammaSpace = zx, this._noMipmap = Jx, this._invertY = void 0 === cx ? !Ax.c : cx, this._initialSamplingMode = tx, this._buffer = ix, this._deleteBuffer = Xx, this._mimeType = jx, this._loaderOptions = Nx, this._creationFlags = fx, this._useSRGBBuffer = ax, this._forcedExtension = Tx, void 0 !== Ix && (this._format = Ix);
            const Wx = this.qL(),
              Yx = this._getEngine();
            if (!Yx) return;
            Yx.onBeforeTextureInitObservable.notifyObservers(this);
            const Fx = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Sx && Sx(), !this.isBlocking && Wx && Wx.resetCachedMaterial()
              },
              ux = (Hx, Ox) => {
                this._loadingError = !0, this._errorObject = {
                  message: Hx,
                  exception: Ox
                }, ox && ox(Hx, Ox), xx.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !Px) return this._delayedOnLoad = Fx, void(this._delayedOnError = ux);
            if (this._texture = Px ?? this._getFromCache(this.url, Jx, tx, this._invertY, ax, this.isCube), this._texture)
              if (this._texture.isReady) Dx.c.SetImmediate((() => Fx()));
              else {
                const xx = this._texture.onLoadedObservable.add(Fx);
                this._texture.onErrorObservable.add((Hx => {
                  ux(Hx.message, Hx.exception), this._texture?.onLoadedObservable.remove(xx)
                }))
              }
            else if (Wx && Wx.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Fx, this._delayedOnError = ux;
            else {
              try {
                this._texture = Yx.createTexture(this.url, Jx, this._invertY, Wx, tx, Fx, ux, this._buffer, void 0, this._format, this._forcedExtension, jx, Nx, fx, ax)
              } catch (dx) {
                throw ux("error loading", dx), dx
              }
              Xx && (this._buffer = null)
            }
          }
          updateURL(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Ox = arguments.length > 2 ? arguments[2] : void 0,
              rx = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.qL().markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = xx), this.url = xx, this._buffer = Hx, this._forcedExtension = rx, this.delayLoadState = 4;
            const Kx = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              Kx ? Kx() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Ox && Ox()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const xx = this.qL();
            if (!xx) return;
            let Hx = this.url;
            !Hx && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Hx = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Hx, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Dx.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = xx.rj().createTexture(Hx, this._noMipmap, this._invertY, xx, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(xx, Hx, Ox, rx) {
            xx *= this._cachedUScale, Hx *= this._cachedVScale, xx -= this.uRotationCenter * this._cachedUScale, Hx -= this.vRotationCenter * this._cachedVScale, Ox -= this.wRotationCenter, cx.n.TransformCoordinatesFromFloatsToRef(xx, Hx, Ox, this._rowGenerationMatrix, rx), rx.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, rx.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, rx.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * xx === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * xx, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = cx.b.Zero(), this._rowGenerationMatrix = new cx.b, this._t0 = cx.n.Zero(), this._t1 = cx.n.Zero(), this._t2 = cx.n.Zero()), cx.b.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (cx.b.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, cx.j.Matrix[0]), cx.b.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, cx.j.Matrix[1]), cx.b.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, cx.j.Matrix[2]), cx.b.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, cx.j.Matrix[3]), cx.j.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(cx.j.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(cx.j.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(cx.j.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.htx(this._t0), this._t2.htx(this._t0), cx.b.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Hx = this.qL();
            if (!Hx) return this._cachedTextureMatrix;
            const Ox = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Ox !== this._cachedIdentity3x2 && Hx.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Hx = this.qL();
            if (!Hx) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== xx.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Hx.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = cx.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = cx.b.Zero());
            const Ox = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case xx.PLANAR_MODE:
                cx.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case xx.PROJECTION_MODE: {
                cx.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const xx = Hx.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = xx.updateFlag, xx.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                cx.b.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return Ox && Hx.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Hx = {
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
            return fx.c.Clone((() => new xx(this._texture ? this._texture.url : null, this.qL(), Hx)), this)
          }
          serialize() {
            const Hx = this.name;
            xx.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const Ox = super.serialize(xx._SerializeInternalTextureUniqueId);
            if (!Ox) return null;
            if (xx.SerializeBuffers || xx.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Ox.base64String = this._buffer, Ox.name = Ox.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const xx = this.mimeType || "image/png";
              Ox.base64String = `data:${xx};base64,${(0,Xx.i)(this._buffer)}`
            } else(xx.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Ox.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? jx(this) : Nx(this));
            return Ox.invertY = this._invertY, Ox.samplingMode = this.samplingMode, Ox._creationFlags = this._creationFlags, Ox._useSRGBBuffer = this._useSRGBBuffer, xx._SerializeInternalTextureUniqueId && (Ox.internalTextureUniqueId = this._texture?.uniqueId), Ox.internalTextureLabel = this._texture?.label, Ox.noMipmap = this._noMipmap, this.name = Hx, Ox
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Hx, Ox, rx) {
            if (Hx.customType) {
              const xx = ox.e.Instantiate(Hx.customType).Parse(Hx, Ox, rx);
              return Hx.samplingMode && xx.updateSamplingMode && xx._samplingMode && xx._samplingMode !== Hx.samplingMode && xx.updateSamplingMode(Hx.samplingMode), xx
            }
            if (Hx.isCube && !Hx.isRenderTarget) return xx._CubeTextureParser(Hx, Ox, rx);
            const Kx = void 0 !== Hx.internalTextureUniqueId;
            if (!Hx.name && !Hx.isRenderTarget && !Kx) return null;
            let hx;
            if (Kx) {
              const xx = Ox.rj().getLoadedTexturesCache();
              for (const Ox of xx)
                if (Ox.uniqueId === Hx.internalTextureUniqueId) {
                  hx = Ox;
                  break
                }
            }
            const cx = xx => {
              if (xx && xx._texture && (xx._texture._cachedWrapU = null, xx._texture._cachedWrapV = null, xx._texture._cachedWrapR = null), Hx.samplingMode) {
                const Ox = Hx.samplingMode;
                xx && xx.samplingMode !== Ox && xx.updateSamplingMode(Ox)
              }
              if (xx && Hx.animations)
                for (let Ox = 0; Ox < Hx.animations.length; Ox++) {
                  const rx = Hx.animations[Ox],
                    Kx = (0, tx.d)("BABYLON.Animation");
                  Kx && xx.animations.push(Kx.Parse(rx))
                }
              xx && xx._texture && (Kx && !hx && xx._texture._setUniqueId(Hx.internalTextureUniqueId), xx._texture.label = Hx.internalTextureLabel)
            };
            return fx.c.Parse((() => {
              let Kx = !0;
              if (Hx.noMipmap && (Kx = !1), Hx.mirrorPlane) {
                const rx = xx._CreateMirror(Hx.name, Hx.renderTargetSize, Ox, Kx);
                return rx._waitingRenderList = Hx.renderList, rx.mirrorPlane = ix.b.FromArray(Hx.mirrorPlane), cx(rx), rx
              }
              if (Hx.isRenderTarget && !Hx.base64String) {
                let rx = null;
                if (Hx.isCube) {
                  if (Ox.reflectionProbes)
                    for (let xx = 0; xx < Ox.reflectionProbes.length; xx++) {
                      const rx = Ox.reflectionProbes[xx];
                      if (rx.name === Hx.name) return rx.cubeTexture
                    }
                } else rx = xx._CreateRenderTargetTexture(Hx.name, Hx.renderTargetSize, Ox, Kx, Hx._creationFlags ?? 0), rx._waitingRenderList = Hx.renderList;
                return cx(rx), rx
              }
              if (Hx.isVideo) {
                const hx = xx._CreateVideoTexture(rx + (Hx.url || Hx.name), rx + (Hx.src || Hx.url), Ox, Kx, Hx.invertY, Hx.samplingMode, Hx.settings || {});
                return cx(hx), hx
              } {
                let Jx;
                if ("string" === typeof Hx.base64String && Hx.base64String && !hx) {
                  const rx = {
                      buffer: Hx.base64String,
                      noMipmap: !Kx,
                      invertY: Hx.invertY,
                      samplingMode: Hx.samplingMode,
                      useSRGBBuffer: Hx._useSRGBBuffer ?? !1,
                      creationFlags: Hx._creationFlags ?? 0,
                      onLoad: () => {
                        cx(Jx)
                      }
                    },
                    hx = Hx.base64String,
                    tx = hx.startsWith("data:") ? hx.substring(5) : hx;
                  Jx = xx.CreateFromBase64String("", tx, Ox, rx), Jx.name = Hx.name
                } else {
                  let tx;
                  tx = Hx.name && (Hx.name.indexOf("://") > 0 || Hx.name.startsWith("data:")) ? Hx.name : rx + Hx.name, Hx.url && (Hx.url.startsWith("data:") || xx.UseSerializedUrlIfAny) && (tx = Hx.url);
                  const Sx = {
                    noMipmap: !Kx,
                    invertY: Hx.invertY,
                    samplingMode: Hx.samplingMode,
                    useSRGBBuffer: Hx._useSRGBBuffer ?? !1,
                    creationFlags: Hx._creationFlags ?? 0,
                    onLoad: () => {
                      cx(Jx)
                    },
                    internalTexture: hx
                  };
                  Jx = new xx(tx, Ox, Sx)
                }
                return Jx
              }
            }), Hx, Ox)
          }
          static CreateFromBase64String(Hx, Ox, rx, Kx, hx) {
            let cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx.TRILINEAR_SAMPLINGMODE;
            return new xx("data:" + Ox, rx, Kx, hx, cx, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Hx, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Hx, Ox, rx) {
            let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              hx = arguments.length > 4 ? arguments[4] : void 0,
              cx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Jx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : xx.TRILINEAR_SAMPLINGMODE,
              tx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Sx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Dx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              ox = arguments.length > 10 ? arguments[10] : void 0,
              ix = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Hx.substring(0, 5) && (Hx = "data:" + Hx), new xx(Hx, rx, hx, cx, Jx, tx, Sx, Ox, Kx, Dx, void 0, void 0, ox, ix)
          }
        }, (() => {
          const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(bx[Symbol.metadata] ?? null) : void 0;
          Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], Ix = [(0, Kx.L)()], Tx = [(0, Kx.L)()], ax = [(0, Kx.L)()], Px = [(0, Kx.L)()], zx = [(0, Kx.L)()], Wx = [(0, Kx.L)()], Yx = [(0, Kx.L)()], Fx = [(0, Kx.L)()], ux = [(0, Kx.L)()], dx = [(0, Kx.L)()], Gx = [(0, Kx.L)()], (0, rx.h)(xx, null, Gx, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: xx => "isBlocking" in xx,
              get: xx => xx.isBlocking
            },
            metadata: hx
          }, null, Mx), (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: xx => "url" in xx,
              get: xx => xx.url,
              set: (xx, Hx) => {
                xx.url = Hx
              }
            },
            metadata: hx
          }, Qx, mx), (0, rx.h)(null, null, Ox, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "uOffset" in xx,
              get: xx => xx.uOffset,
              set: (xx, Hx) => {
                xx.uOffset = Hx
              }
            },
            metadata: hx
          }, sx, nx), (0, rx.h)(null, null, Ix, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "vOffset" in xx,
              get: xx => xx.vOffset,
              set: (xx, Hx) => {
                xx.vOffset = Hx
              }
            },
            metadata: hx
          }, lx, ex), (0, rx.h)(null, null, Tx, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "uScale" in xx,
              get: xx => xx.uScale,
              set: (xx, Hx) => {
                xx.uScale = Hx
              }
            },
            metadata: hx
          }, px, Ex), (0, rx.h)(null, null, ax, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "vScale" in xx,
              get: xx => xx.vScale,
              set: (xx, Hx) => {
                xx.vScale = Hx
              }
            },
            metadata: hx
          }, Rx, Ux), (0, rx.h)(null, null, Px, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: xx => "uAng" in xx,
              get: xx => xx.uAng,
              set: (xx, Hx) => {
                xx.uAng = Hx
              }
            },
            metadata: hx
          }, qx, Lx), (0, rx.h)(null, null, zx, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: xx => "vAng" in xx,
              get: xx => xx.vAng,
              set: (xx, Hx) => {
                xx.vAng = Hx
              }
            },
            metadata: hx
          }, Vx, wx), (0, rx.h)(null, null, Wx, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: xx => "wAng" in xx,
              get: xx => xx.wAng,
              set: (xx, Hx) => {
                xx.wAng = Hx
              }
            },
            metadata: hx
          }, Bx, Zx), (0, rx.h)(null, null, Yx, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: xx => "uRotationCenter" in xx,
              get: xx => xx.uRotationCenter,
              set: (xx, Hx) => {
                xx.uRotationCenter = Hx
              }
            },
            metadata: hx
          }, gx, Cx), (0, rx.h)(null, null, Fx, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: xx => "vRotationCenter" in xx,
              get: xx => xx.vRotationCenter,
              set: (xx, Hx) => {
                xx.vRotationCenter = Hx
              }
            },
            metadata: hx
          }, kx, yx), (0, rx.h)(null, null, ux, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: xx => "wRotationCenter" in xx,
              get: xx => xx.wRotationCenter,
              set: (xx, Hx) => {
                xx.wRotationCenter = Hx
              }
            },
            metadata: hx
          }, vx, xH), (0, rx.h)(null, null, dx, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: xx => "homogeneousRotationInUVTransform" in xx,
              get: xx => xx.homogeneousRotationInUVTransform,
              set: (xx, Hx) => {
                xx.homogeneousRotationInUVTransform = Hx
              }
            },
            metadata: hx
          }, HH, OH), hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: hx
          })
        })(), xx.SerializeBuffers = !0, xx.ForceSerializeBuffers = !1, xx.OnTextureLoadErrorObservable = new hx.c, xx._SerializeInternalTextureUniqueId = !1, xx._CubeTextureParser = (xx, Hx, Ox) => {
          throw (0, Sx.k)("CubeTexture")
        }, xx._CreateMirror = (xx, Hx, Ox, rx) => {
          throw (0, Sx.k)("MirrorTexture")
        }, xx._CreateRenderTargetTexture = (xx, Hx, Ox, rx, Kx) => {
          throw (0, Sx.k)("RenderTargetTexture")
        }, xx.NEAREST_SAMPLINGMODE = 1, xx.NEAREST_NEAREST_MIPLINEAR = 8, xx.BILINEAR_SAMPLINGMODE = 2, xx.LINEAR_LINEAR_MIPNEAREST = 11, xx.TRILINEAR_SAMPLINGMODE = 3, xx.LINEAR_LINEAR_MIPLINEAR = 3, xx.NEAREST_NEAREST_MIPNEAREST = 4, xx.NEAREST_LINEAR_MIPNEAREST = 5, xx.NEAREST_LINEAR_MIPLINEAR = 6, xx.NEAREST_LINEAR = 7, xx.NEAREST_NEAREST = 1, xx.LINEAR_NEAREST_MIPNEAREST = 9, xx.LINEAR_NEAREST_MIPLINEAR = 10, xx.LINEAR_LINEAR = 2, xx.LINEAR_NEAREST = 12, xx.EXPLICIT_MODE = 0, xx.SPHERICAL_MODE = 1, xx.PLANAR_MODE = 2, xx.CUBIC_MODE = 3, xx.PROJECTION_MODE = 4, xx.SKYBOX_MODE = 5, xx.INVCUBIC_MODE = 6, xx.EQUIRECTANGULAR_MODE = 7, xx.FIXED_EQUIRECTANGULAR_MODE = 8, xx.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, xx.CLAMP_ADDRESSMODE = 0, xx.WRAP_ADDRESSMODE = 1, xx.MIRROR_ADDRESSMODE = 2, xx.UseSerializedUrlIfAny = !1, xx
      })(),
      ax = !1;

    function Px() {
      ax || (ax = !0, (0, tx.f)("BABYLON.Texture", Tx), fx.c._TextureParser = Tx.Parse)
    }
  },
  42751: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor(xx, Hx) {
        this.width = xx, this.height = Hx
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let xx = 0 | this.width;
        return xx = 397 * xx ^ this.height, xx
      }
      xR(xx) {
        this.width = xx.width, this.height = xx.height
      }
      BHx(xx, Hx) {
        return this.width = xx, this.height = Hx, this
      }
      set(xx, Hx) {
        return this.BHx(xx, Hx)
      }
      multiplyByFloats(xx, Hx) {
        return new rx(this.width * xx, this.height * Hx)
      }
      clone() {
        return new rx(this.width, this.height)
      }
      equals(xx) {
        return !!xx && (this.width === xx.width && this.height === xx.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new rx(0, 0)
      }
      add(xx) {
        return new rx(this.width + xx.width, this.height + xx.height)
      }
      subtract(xx) {
        return new rx(this.width - xx.width, this.height - xx.height)
      }
      scale(xx) {
        return new rx(this.width * xx, this.height * xx)
      }
      static Lerp(xx, Hx, Ox) {
        const Kx = xx.width + (Hx.width - xx.width) * Ox,
          hx = xx.height + (Hx.height - xx.height) * Ox;
        return new rx(Kx, hx)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);