export const id = 324;
export const ids = [324];
export const modules = {
  44533: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx
    });
    let Zx = !1
  },
  44114: (xx, px, gx) => {
    gx.d(px, {
      d: () => Nx
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(40693),
      bx = gx(40666),
      Fx = gx(40687),
      fx = gx(41539),
      zx = gx(44134);
    class kx {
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
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = zx.e.Zero(), this._cachedBaseSize = zx.e.Zero(), this._initialSamplingMode = 2, this._texture = kx._IsRenderTargetWrapper(xx) ? xx.texture : xx, this._texture && (this._engine = this._texture.uN(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(xx, this._texture, this._texture.generateMipMaps && px)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var sx, ax = gx(44143),
      wx = gx(44002);
    let Nx = (() => {
      var xx;
      let px, gx, zx, sx, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx, ex, Xx, yx, Dx, Jx = kx,
        Qx = [],
        Kx = [],
        Wx = [],
        tx = [],
        Ox = [],
        Vx = [],
        Mx = [],
        Gx = [],
        Sx = [],
        ux = [],
        ix = [],
        rx = [],
        mx = [],
        Ex = [],
        jx = [],
        Rx = [],
        Ax = [],
        xp = [],
        pp = [],
        gp = [],
        Zp = [],
        Pp = [],
        Up = [],
        bp = [],
        Fp = [],
        fp = [],
        zp = [],
        kp = [],
        sp = [],
        ap = [],
        wp = [];
      return xx = class extends Jx {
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
          this.pG()?.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(xx) {
          xx !== this.isRGBD && (this._texture && (this._texture._isRGBD = xx), this.pG()?.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this))))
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
          return this._uid || (this._uid = (0, fx.d)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(xx) {
          this._onDisposeObserver && this.sG.remove(this._onDisposeObserver), this._onDisposeObserver = this.sG.add(xx)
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
        constructor(px) {
          let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, Zx.l)(this, Qx), (0, Zx.l)(this, Kx, void 0)), this.name = ((0, Zx.l)(this, Wx), (0, Zx.l)(this, tx, void 0)), this.displayName = ((0, Zx.l)(this, Ox), (0, Zx.l)(this, Vx, void 0)), this.metadata = ((0, Zx.l)(this, Mx), (0, Zx.l)(this, Gx, null)), this._internalMetadata = (0, Zx.l)(this, Sx), this.reservedDataStore = null, this._hasAlpha = (0, Zx.l)(this, ux, !1), this._getAlphaFromRGB = ((0, Zx.l)(this, ix), (0, Zx.l)(this, rx, !1)), this.level = ((0, Zx.l)(this, mx), (0, Zx.l)(this, Ex, 1)), this._coordinatesIndex = ((0, Zx.l)(this, jx), (0, Zx.l)(this, Rx, 0)), this.optimizeUVAllocation = ((0, Zx.l)(this, Ax), (0, Zx.l)(this, xp, !0)), this._coordinatesMode = ((0, Zx.l)(this, pp), (0, Zx.l)(this, gp, 0)), this.wrapR = ((0, Zx.l)(this, Zp), (0, Zx.l)(this, Pp, 1)), this.anisotropicFilteringLevel = ((0, Zx.l)(this, Up), (0, Zx.l)(this, bp, xx.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, Zx.l)(this, Fp), !1), this._gammaSpace = !0, this.invertZ = (0, Zx.l)(this, fp, !1), this.lodLevelInAlpha = ((0, Zx.l)(this, zp), (0, Zx.l)(this, kp, !1)), this._dominantDirection = ((0, Zx.l)(this, sp), null), this.isRenderTarget = (0, Zx.l)(this, ap, !1), this._prefiltered = ((0, Zx.l)(this, wp), !1), this._forceSerialize = !1, this.animations = [], this.sG = new Ux.d, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, px ? xx._IsScene(px) ? this._scene = px : this._engine = px : this._scene = Fx.b.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.uN()), this._texture = gx, this._uid = null
        }
        pG() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return bx.b.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return bx.b.IdentityReadOnly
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
        _getFromCache(xx, px, gx, Zx, Px, Ux) {
          const bx = this._getEngine();
          if (!bx) return null;
          const Fx = bx._getUseSRGBBuffer(!!Px, px),
            fx = bx.getLoadedTexturesCache();
          for (let zx = 0; zx < fx.length; zx++) {
            const bx = fx[zx];
            if ((void 0 === Px || Fx === bx._useSRGBBuffer) && (void 0 === Zx || Zx === bx.invertY) && bx.url === xx && bx.generateMipMaps === !px && (!gx || gx === bx.samplingMode) && (void 0 === Ux || Ux === bx.isCube)) return bx.incrementReferences(), bx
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
          const xx = this.pG();
          xx && xx.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            fx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const zx = this._getEngine();
          if (!zx) return null;
          const kx = this.getSize();
          let sx = kx.width,
            ax = kx.height;
          0 !== px && (sx /= Math.pow(2, px), ax /= Math.pow(2, px), sx = Math.round(sx), ax = Math.round(ax)), Fx = Math.min(sx, Fx), fx = Math.min(ax, fx);
          try {
            return this._texture.isCube || this._texture.is2DArray ? zx._readTexturePixels(this._texture, Fx, fx, xx, px, gx, Zx, Px, Ux, bx) : zx._readTexturePixels(this._texture, Fx, fx, -1, px, gx, Zx, Px, Ux, bx)
          } catch (wx) {
            return null
          }
        }
        _readPixelsSync() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const Ux = this.getSize();
          let bx = Ux.width,
            Fx = Ux.height;
          const fx = this._getEngine();
          if (!fx) return null;
          0 != px && (bx /= Math.pow(2, px), Fx /= Math.pow(2, px), bx = Math.round(bx), Fx = Math.round(Fx));
          try {
            return this._texture.isCube ? fx._readTexturePixelsSync(this._texture, bx, Fx, xx, px, gx, Zx, Px) : fx._readTexturePixelsSync(this._texture, bx, Fx, -1, px, gx, Zx, Px)
          } catch (zx) {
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
          this.sG.notifyObservers(this), this.sG.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !xx) return null;
          const px = ax.e.Serialize(this);
          return ax.e.AppendSerializedAnimations(this, px), px
        }
        static WhenAllReady(xx, px) {
          let gx = xx.length;
          if (0 !== gx)
            for (let Zx = 0; Zx < xx.length; Zx++) {
              const Px = xx[Zx];
              if (Px.isReady()) 0 === --gx && px();
              else {
                const xx = Px.onLoadObservable;
                xx ? xx.addOnce((() => {
                  0 === --gx && px()
                })) : 0 === --gx && px()
              }
            } else px()
        }
        static _IsScene(xx) {
          return "Scene" === xx.getClassName()
        }
      }, (() => {
        const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(Jx[Symbol.metadata] ?? null) : void 0;
        px = [(0, Px.L)()], gx = [(0, Px.L)()], zx = [(0, Px.L)()], sx = [(0, Px.L)()], wx = [(0, Px.L)("hasAlpha")], Nx = [(0, Px.L)("getAlphaFromRGB")], lx = [(0, Px.L)()], Ix = [(0, Px.L)("coordinatesIndex")], cx = [(0, Px.L)()], vx = [(0, Px.L)("coordinatesMode")], dx = [(0, Px.L)()], Yx = [(0, Px.L)()], qx = [(0, Px.L)()], hx = [(0, Px.L)()], nx = [(0, Px.L)()], ox = [(0, Px.L)()], Lx = [(0, Px.L)()], Tx = [(0, Px.L)()], Cx = [(0, Px.L)()], Hx = [(0, Px.L)()], Bx = [(0, Px.L)()], ex = [(0, Px.L)()], Xx = [(0, Px.L)()], yx = [(0, Px.C)()], Dx = [(0, Px.L)()], (0, Zx.h)(xx, null, dx, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: xx => "wrapU" in xx,
            get: xx => xx.wrapU
          },
          metadata: Ux
        }, null, Qx), (0, Zx.h)(xx, null, Yx, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: xx => "wrapV" in xx,
            get: xx => xx.wrapV
          },
          metadata: Ux
        }, null, Qx), (0, Zx.h)(xx, null, nx, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: xx => "isCube" in xx,
            get: xx => xx.isCube
          },
          metadata: Ux
        }, null, Qx), (0, Zx.h)(xx, null, ox, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: xx => "is3D" in xx,
            get: xx => xx.is3D
          },
          metadata: Ux
        }, null, Qx), (0, Zx.h)(xx, null, Lx, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: xx => "is2DArray" in xx,
            get: xx => xx.is2DArray
          },
          metadata: Ux
        }, null, Qx), (0, Zx.h)(xx, null, Tx, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: xx => "gammaSpace" in xx,
            get: xx => xx.gammaSpace
          },
          metadata: Ux
        }, null, Qx), (0, Zx.h)(xx, null, Bx, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: xx => "lodGenerationOffset" in xx,
            get: xx => xx.lodGenerationOffset
          },
          metadata: Ux
        }, null, Qx), (0, Zx.h)(xx, null, ex, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: xx => "lodGenerationScale" in xx,
            get: xx => xx.lodGenerationScale
          },
          metadata: Ux
        }, null, Qx), (0, Zx.h)(xx, null, Xx, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: xx => "linearSpecularLOD" in xx,
            get: xx => xx.linearSpecularLOD
          },
          metadata: Ux
        }, null, Qx), (0, Zx.h)(xx, null, yx, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: xx => "irradianceTexture" in xx,
            get: xx => xx.irradianceTexture
          },
          metadata: Ux
        }, null, Qx), (0, Zx.h)(null, null, px, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: xx => "uniqueId" in xx,
            get: xx => xx.uniqueId,
            set: (xx, px) => {
              xx.uniqueId = px
            }
          },
          metadata: Ux
        }, Kx, Wx), (0, Zx.h)(null, null, gx, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: xx => "name" in xx,
            get: xx => xx.name,
            set: (xx, px) => {
              xx.name = px
            }
          },
          metadata: Ux
        }, tx, Ox), (0, Zx.h)(null, null, zx, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: xx => "displayName" in xx,
            get: xx => xx.displayName,
            set: (xx, px) => {
              xx.displayName = px
            }
          },
          metadata: Ux
        }, Vx, Mx), (0, Zx.h)(null, null, sx, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: xx => "metadata" in xx,
            get: xx => xx.metadata,
            set: (xx, px) => {
              xx.metadata = px
            }
          },
          metadata: Ux
        }, Gx, Sx), (0, Zx.h)(null, null, wx, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "_hasAlpha" in xx,
            get: xx => xx._hasAlpha,
            set: (xx, px) => {
              xx._hasAlpha = px
            }
          },
          metadata: Ux
        }, ux, ix), (0, Zx.h)(null, null, Nx, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: xx => "_getAlphaFromRGB" in xx,
            get: xx => xx._getAlphaFromRGB,
            set: (xx, px) => {
              xx._getAlphaFromRGB = px
            }
          },
          metadata: Ux
        }, rx, mx), (0, Zx.h)(null, null, lx, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: xx => "level" in xx,
            get: xx => xx.level,
            set: (xx, px) => {
              xx.level = px
            }
          },
          metadata: Ux
        }, Ex, jx), (0, Zx.h)(null, null, Ix, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: xx => "_coordinatesIndex" in xx,
            get: xx => xx._coordinatesIndex,
            set: (xx, px) => {
              xx._coordinatesIndex = px
            }
          },
          metadata: Ux
        }, Rx, Ax), (0, Zx.h)(null, null, cx, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: xx => "optimizeUVAllocation" in xx,
            get: xx => xx.optimizeUVAllocation,
            set: (xx, px) => {
              xx.optimizeUVAllocation = px
            }
          },
          metadata: Ux
        }, xp, pp), (0, Zx.h)(null, null, vx, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "_coordinatesMode" in xx,
            get: xx => xx._coordinatesMode,
            set: (xx, px) => {
              xx._coordinatesMode = px
            }
          },
          metadata: Ux
        }, gp, Zp), (0, Zx.h)(null, null, qx, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: xx => "wrapR" in xx,
            get: xx => xx.wrapR,
            set: (xx, px) => {
              xx.wrapR = px
            }
          },
          metadata: Ux
        }, Pp, Up), (0, Zx.h)(null, null, hx, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: xx => "anisotropicFilteringLevel" in xx,
            get: xx => xx.anisotropicFilteringLevel,
            set: (xx, px) => {
              xx.anisotropicFilteringLevel = px
            }
          },
          metadata: Ux
        }, bp, Fp), (0, Zx.h)(null, null, Cx, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "invertZ" in xx,
            get: xx => xx.invertZ,
            set: (xx, px) => {
              xx.invertZ = px
            }
          },
          metadata: Ux
        }, fp, zp), (0, Zx.h)(null, null, Hx, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "lodLevelInAlpha" in xx,
            get: xx => xx.lodLevelInAlpha,
            set: (xx, px) => {
              xx.lodLevelInAlpha = px
            }
          },
          metadata: Ux
        }, kp, sp), (0, Zx.h)(null, null, Dx, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: xx => "isRenderTarget" in xx,
            get: xx => xx.isRenderTarget,
            set: (xx, px) => {
              xx.isRenderTarget = px
            }
          },
          metadata: Ux
        }, ap, wp), Ux && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ux
        })
      })(), xx.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, xx
    })();
    (sx = Nx.prototype).forceSphericalPolynomialsRecompute ?? (sx.forceSphericalPolynomialsRecompute = (0, wx.l)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Nx.prototype, "sphericalPolynomial") || Object.defineProperty(Nx.prototype, "sphericalPolynomial", (0, wx.h)("BaseTexture", "sphericalPolynomial"))
  },
  44572: (xx, px, gx) => {
    gx.d(px, {
      c: () => qx,
      e: () => dx
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(40693),
      bx = gx(40666),
      Fx = gx(44114),
      fx = gx(40711),
      zx = gx(44002),
      kx = gx(44018),
      sx = gx(44217),
      ax = gx(41376),
      wx = gx(44177);

    function Nx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Zx = px.width,
        Px = px.height;
      if (xx instanceof Float32Array) {
        let px = xx.byteLength / xx.BYTES_PER_ELEMENT;
        const gx = new Uint8Array(px);
        for (; --px >= 0;) {
          let Zx = xx[px];
          Zx < 0 ? Zx = 0 : Zx > 1 && (Zx = 1), gx[px] = 255 * Zx
        }
        xx = gx
      }
      const Ux = document.createElement("canvas");
      Ux.width = Zx, Ux.height = Px;
      const bx = Ux.getContext("2d");
      if (!bx) return null;
      const Fx = bx.createImageData(Zx, Px);
      if (Fx.data.set(xx), bx.putImageData(Fx, 0, 0), gx) {
        const xx = document.createElement("canvas");
        xx.width = Zx, xx.height = Px;
        const px = xx.getContext("2d");
        return px ? (px.translate(0, Px), px.scale(1, -1), px.drawImage(Ux, 0, 0), xx.toDataURL("image/png")) : null
      }
      return Ux.toDataURL("image/png")
    }

    function lx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Zx = xx.getInternalTexture();
      if (!Zx) return null;
      const Px = xx._readPixelsSync(px, gx);
      return Px ? Nx(Px, xx.getSize(), Zx.invertY) : null
    }
    async function Ix(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Zx = xx.getInternalTexture();
      if (!Zx) return null;
      const Px = await xx.readPixels(px, gx);
      return Px ? Nx(Px, xx.getSize(), Zx.invertY) : null
    }
    var cx = gx(44533),
      vx = gx(44143);
    let dx = (() => {
        var xx;
        let px, gx, Nx, dx, Yx, qx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx = Fx.d,
          ex = [],
          Xx = [],
          yx = [],
          Dx = [],
          Jx = [],
          Qx = [],
          Kx = [],
          Wx = [],
          tx = [],
          Ox = [],
          Vx = [],
          Mx = [],
          Gx = [],
          Sx = [],
          ux = [],
          ix = [],
          rx = [],
          mx = [],
          Ex = [],
          jx = [],
          Rx = [],
          Ax = [],
          xp = [],
          pp = [],
          gp = [];
        return xx = class extends Bx {
          static _CreateVideoTexture(px, gx, Zx) {
            arguments.length > 5 && void 0 !== arguments[5] || xx.TRILINEAR_SAMPLINGMODE;
            throw (0, zx.m)("VideoTexture")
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
          constructor(px, gx, Px, bx) {
            let Fx, fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.TRILINEAR_SAMPLINGMODE,
              zx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              sx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              ax = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              wx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Nx = arguments.length > 9 ? arguments[9] : void 0,
              lx = arguments.length > 10 ? arguments[10] : void 0,
              Ix = arguments.length > 11 ? arguments[11] : void 0,
              vx = arguments.length > 12 ? arguments[12] : void 0,
              dx = arguments.length > 13 ? arguments[13] : void 0;
            super(gx), this.url = ((0, Zx.l)(this, ex), (0, Zx.l)(this, Xx, null)), this.uOffset = ((0, Zx.l)(this, yx), (0, Zx.l)(this, Dx, 0)), this.vOffset = ((0, Zx.l)(this, Jx), (0, Zx.l)(this, Qx, 0)), this.uScale = ((0, Zx.l)(this, Kx), (0, Zx.l)(this, Wx, 1)), this.vScale = ((0, Zx.l)(this, tx), (0, Zx.l)(this, Ox, 1)), this.uAng = ((0, Zx.l)(this, Vx), (0, Zx.l)(this, Mx, 0)), this.vAng = ((0, Zx.l)(this, Gx), (0, Zx.l)(this, Sx, 0)), this.wAng = ((0, Zx.l)(this, ux), (0, Zx.l)(this, ix, 0)), this.uRotationCenter = ((0, Zx.l)(this, rx), (0, Zx.l)(this, mx, .5)), this.vRotationCenter = ((0, Zx.l)(this, Ex), (0, Zx.l)(this, jx, .5)), this.wRotationCenter = ((0, Zx.l)(this, Rx), (0, Zx.l)(this, Ax, .5)), this.homogeneousRotationInUVTransform = ((0, Zx.l)(this, xp), (0, Zx.l)(this, pp, !1)), this.inspectableCustomProperties = ((0, Zx.l)(this, gp), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Ux.d, this._isBlocking = !0, this.name = px || "", this.url = px;
            let Yx = !1,
              qx = null,
              hx = !0;
            "object" === typeof Px && null !== Px ? (Fx = Px.noMipmap ?? !1, bx = Px.invertY ?? !cx.e, fx = Px.samplingMode ?? xx.TRILINEAR_SAMPLINGMODE, zx = Px.onLoad ?? null, sx = Px.onError ?? null, ax = Px.buffer ?? null, wx = Px.deleteBuffer ?? !1, Nx = Px.format, lx = Px.mimeType, Ix = Px.loaderOptions, vx = Px.creationFlags, Yx = Px.useSRGBBuffer ?? !1, qx = Px.internalTexture ?? null, hx = Px.gammaSpace ?? hx, dx = Px.forcedExtension ?? dx) : Fx = !!Px, this._gammaSpace = hx, this._noMipmap = Fx, this._invertY = void 0 === bx ? !cx.e : bx, this._initialSamplingMode = fx, this._buffer = ax, this._deleteBuffer = wx, this._mimeType = lx, this._loaderOptions = Ix, this._creationFlags = vx, this._useSRGBBuffer = Yx, this._forcedExtension = dx, void 0 !== Nx && (this._format = Nx);
            const nx = this.pG(),
              ox = this._getEngine();
            if (!ox) return;
            ox.onBeforeTextureInitObservable.notifyObservers(this);
            const Lx = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), zx && zx(), !this.isBlocking && nx && nx.resetCachedMaterial()
              },
              Tx = (px, gx) => {
                this._loadingError = !0, this._errorObject = {
                  message: px,
                  exception: gx
                }, sx && sx(px, gx), xx.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !qx) return this._delayedOnLoad = Lx, void(this._delayedOnError = Tx);
            if (this._texture = qx ?? this._getFromCache(this.url, Fx, fx, this._invertY, Yx, this.isCube), this._texture)
              if (this._texture.isReady) kx.b.SetImmediate((() => Lx()));
              else {
                const xx = this._texture.onLoadedObservable.add(Lx);
                this._texture.onErrorObservable.add((px => {
                  Tx(px.message, px.exception), this._texture?.onLoadedObservable.remove(xx)
                }))
              }
            else if (nx && nx.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Lx, this._delayedOnError = Tx;
            else {
              try {
                this._texture = ox.createTexture(this.url, Fx, this._invertY, nx, fx, Lx, Tx, this._buffer, void 0, this._format, this._forcedExtension, lx, Ix, vx, Yx)
              } catch (Cx) {
                throw Tx("error loading", Cx), Cx
              }
              wx && (this._buffer = null)
            }
          }
          updateURL(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              gx = arguments.length > 2 ? arguments[2] : void 0,
              Zx = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.pG().markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = xx), this.url = xx, this._buffer = px, this._forcedExtension = Zx, this.delayLoadState = 4;
            const Px = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              Px ? Px() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), gx && gx()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const xx = this.pG();
            if (!xx) return;
            let px = this.url;
            !px && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (px = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(px, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? kx.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = xx.uN().createTexture(px, this._noMipmap, this._invertY, xx, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(xx, px, gx, Zx) {
            xx *= this._cachedUScale, px *= this._cachedVScale, xx -= this.uRotationCenter * this._cachedUScale, px -= this.vRotationCenter * this._cachedVScale, gx -= this.wRotationCenter, bx.o.TransformCoordinatesFromFloatsToRef(xx, px, gx, this._rowGenerationMatrix, Zx), Zx.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, Zx.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, Zx.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * xx === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * xx, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = bx.b.Zero(), this._rowGenerationMatrix = new bx.b, this._t0 = bx.o.Zero(), this._t1 = bx.o.Zero(), this._t2 = bx.o.Zero()), bx.b.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (bx.b.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, bx.i.Matrix[0]), bx.b.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, bx.i.Matrix[1]), bx.b.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, bx.i.Matrix[2]), bx.b.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, bx.i.Matrix[3]), bx.i.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(bx.i.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(bx.i.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(bx.i.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.wzx(this._t0), this._t2.wzx(this._t0), bx.b.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const px = this.pG();
            if (!px) return this._cachedTextureMatrix;
            const gx = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && gx !== this._cachedIdentity3x2 && px.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const px = this.pG();
            if (!px) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== xx.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === px.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = bx.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = bx.b.Zero());
            const gx = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case xx.PLANAR_MODE:
                bx.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case xx.PROJECTION_MODE: {
                bx.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const xx = px.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = xx.updateFlag, xx.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                bx.b.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return gx && px.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const px = {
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
            return vx.e.Clone((() => new xx(this._texture ? this._texture.url : null, this.pG(), px)), this)
          }
          serialize() {
            const px = this.name;
            xx.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const gx = super.serialize(xx._SerializeInternalTextureUniqueId);
            if (!gx) return null;
            if (xx.SerializeBuffers || xx.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) gx.base64String = this._buffer, gx.name = gx.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const xx = this.mimeType || "image/png";
              gx.base64String = `data:${xx};base64,${(0,wx.i)(this._buffer)}`
            } else(xx.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (gx.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? lx(this) : Ix(this));
            return gx.invertY = this._invertY, gx.samplingMode = this.samplingMode, gx._creationFlags = this._creationFlags, gx._useSRGBBuffer = this._useSRGBBuffer, xx._SerializeInternalTextureUniqueId && (gx.internalTextureUniqueId = this._texture?.uniqueId), gx.internalTextureLabel = this._texture?.label, gx.noMipmap = this._noMipmap, this.name = px, gx
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(px, gx, Zx) {
            if (px.customType) {
              const xx = sx.b.Instantiate(px.customType).Parse(px, gx, Zx);
              return px.samplingMode && xx.updateSamplingMode && xx._samplingMode && xx._samplingMode !== px.samplingMode && xx.updateSamplingMode(px.samplingMode), xx
            }
            if (px.isCube && !px.isRenderTarget) return xx._CubeTextureParser(px, gx, Zx);
            const Px = void 0 !== px.internalTextureUniqueId;
            if (!px.name && !px.isRenderTarget && !Px) return null;
            let Ux;
            if (Px) {
              const xx = gx.uN().getLoadedTexturesCache();
              for (const gx of xx)
                if (gx.uniqueId === px.internalTextureUniqueId) {
                  Ux = gx;
                  break
                }
            }
            const bx = xx => {
              if (xx && xx._texture && (xx._texture._cachedWrapU = null, xx._texture._cachedWrapV = null, xx._texture._cachedWrapR = null), px.samplingMode) {
                const gx = px.samplingMode;
                xx && xx.samplingMode !== gx && xx.updateSamplingMode(gx)
              }
              if (xx && px.animations)
                for (let gx = 0; gx < px.animations.length; gx++) {
                  const Zx = px.animations[gx],
                    Px = (0, fx.e)("BABYLON.Animation");
                  Px && xx.animations.push(Px.Parse(Zx))
                }
              xx && xx._texture && (Px && !Ux && xx._texture._setUniqueId(px.internalTextureUniqueId), xx._texture.label = px.internalTextureLabel)
            };
            return vx.e.Parse((() => {
              let Px = !0;
              if (px.noMipmap && (Px = !1), px.mirrorPlane) {
                const Zx = xx._CreateMirror(px.name, px.renderTargetSize, gx, Px);
                return Zx._waitingRenderList = px.renderList, Zx.mirrorPlane = ax.d.FromArray(px.mirrorPlane), bx(Zx), Zx
              }
              if (px.isRenderTarget && !px.base64String) {
                let Zx = null;
                if (px.isCube) {
                  if (gx.reflectionProbes)
                    for (let xx = 0; xx < gx.reflectionProbes.length; xx++) {
                      const Zx = gx.reflectionProbes[xx];
                      if (Zx.name === px.name) return Zx.cubeTexture
                    }
                } else Zx = xx._CreateRenderTargetTexture(px.name, px.renderTargetSize, gx, Px, px._creationFlags ?? 0), Zx._waitingRenderList = px.renderList;
                return bx(Zx), Zx
              }
              if (px.isVideo) {
                const Ux = xx._CreateVideoTexture(Zx + (px.url || px.name), Zx + (px.src || px.url), gx, Px, px.invertY, px.samplingMode, px.settings || {});
                return bx(Ux), Ux
              } {
                let Fx;
                if ("string" === typeof px.base64String && px.base64String && !Ux) {
                  const Zx = {
                      buffer: px.base64String,
                      noMipmap: !Px,
                      invertY: px.invertY,
                      samplingMode: px.samplingMode,
                      useSRGBBuffer: px._useSRGBBuffer ?? !1,
                      creationFlags: px._creationFlags ?? 0,
                      onLoad: () => {
                        bx(Fx)
                      }
                    },
                    Ux = px.base64String,
                    fx = Ux.startsWith("data:") ? Ux.substring(5) : Ux;
                  Fx = xx.CreateFromBase64String("", fx, gx, Zx), Fx.name = px.name
                } else {
                  let fx;
                  fx = px.name && (px.name.indexOf("://") > 0 || px.name.startsWith("data:")) ? px.name : Zx + px.name, px.url && (px.url.startsWith("data:") || xx.UseSerializedUrlIfAny) && (fx = px.url);
                  const zx = {
                    noMipmap: !Px,
                    invertY: px.invertY,
                    samplingMode: px.samplingMode,
                    useSRGBBuffer: px._useSRGBBuffer ?? !1,
                    creationFlags: px._creationFlags ?? 0,
                    onLoad: () => {
                      bx(Fx)
                    },
                    internalTexture: Ux
                  };
                  Fx = new xx(fx, gx, zx)
                }
                return Fx
              }
            }), px, gx)
          }
          static CreateFromBase64String(px, gx, Zx, Px, Ux) {
            let bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx.TRILINEAR_SAMPLINGMODE;
            return new xx("data:" + gx, Zx, Px, Ux, bx, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, px, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(px, gx, Zx) {
            let Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Ux = arguments.length > 4 ? arguments[4] : void 0,
              bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Fx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : xx.TRILINEAR_SAMPLINGMODE,
              fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              zx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              kx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              sx = arguments.length > 10 ? arguments[10] : void 0,
              ax = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== px.substring(0, 5) && (px = "data:" + px), new xx(px, Zx, Ux, bx, Fx, fx, zx, gx, Px, kx, void 0, void 0, sx, ax)
          }
        }, (() => {
          const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(Bx[Symbol.metadata] ?? null) : void 0;
          px = [(0, Px.L)()], gx = [(0, Px.L)()], Nx = [(0, Px.L)()], dx = [(0, Px.L)()], Yx = [(0, Px.L)()], qx = [(0, Px.L)()], hx = [(0, Px.L)()], nx = [(0, Px.L)()], ox = [(0, Px.L)()], Lx = [(0, Px.L)()], Tx = [(0, Px.L)()], Cx = [(0, Px.L)()], Hx = [(0, Px.L)()], (0, Zx.h)(xx, null, Hx, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: xx => "isBlocking" in xx,
              get: xx => xx.isBlocking
            },
            metadata: Ux
          }, null, ex), (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: xx => "url" in xx,
              get: xx => xx.url,
              set: (xx, px) => {
                xx.url = px
              }
            },
            metadata: Ux
          }, Xx, yx), (0, Zx.h)(null, null, gx, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "uOffset" in xx,
              get: xx => xx.uOffset,
              set: (xx, px) => {
                xx.uOffset = px
              }
            },
            metadata: Ux
          }, Dx, Jx), (0, Zx.h)(null, null, Nx, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "vOffset" in xx,
              get: xx => xx.vOffset,
              set: (xx, px) => {
                xx.vOffset = px
              }
            },
            metadata: Ux
          }, Qx, Kx), (0, Zx.h)(null, null, dx, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "uScale" in xx,
              get: xx => xx.uScale,
              set: (xx, px) => {
                xx.uScale = px
              }
            },
            metadata: Ux
          }, Wx, tx), (0, Zx.h)(null, null, Yx, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "vScale" in xx,
              get: xx => xx.vScale,
              set: (xx, px) => {
                xx.vScale = px
              }
            },
            metadata: Ux
          }, Ox, Vx), (0, Zx.h)(null, null, qx, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: xx => "uAng" in xx,
              get: xx => xx.uAng,
              set: (xx, px) => {
                xx.uAng = px
              }
            },
            metadata: Ux
          }, Mx, Gx), (0, Zx.h)(null, null, hx, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: xx => "vAng" in xx,
              get: xx => xx.vAng,
              set: (xx, px) => {
                xx.vAng = px
              }
            },
            metadata: Ux
          }, Sx, ux), (0, Zx.h)(null, null, nx, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: xx => "wAng" in xx,
              get: xx => xx.wAng,
              set: (xx, px) => {
                xx.wAng = px
              }
            },
            metadata: Ux
          }, ix, rx), (0, Zx.h)(null, null, ox, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: xx => "uRotationCenter" in xx,
              get: xx => xx.uRotationCenter,
              set: (xx, px) => {
                xx.uRotationCenter = px
              }
            },
            metadata: Ux
          }, mx, Ex), (0, Zx.h)(null, null, Lx, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: xx => "vRotationCenter" in xx,
              get: xx => xx.vRotationCenter,
              set: (xx, px) => {
                xx.vRotationCenter = px
              }
            },
            metadata: Ux
          }, jx, Rx), (0, Zx.h)(null, null, Tx, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: xx => "wRotationCenter" in xx,
              get: xx => xx.wRotationCenter,
              set: (xx, px) => {
                xx.wRotationCenter = px
              }
            },
            metadata: Ux
          }, Ax, xp), (0, Zx.h)(null, null, Cx, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: xx => "homogeneousRotationInUVTransform" in xx,
              get: xx => xx.homogeneousRotationInUVTransform,
              set: (xx, px) => {
                xx.homogeneousRotationInUVTransform = px
              }
            },
            metadata: Ux
          }, pp, gp), Ux && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ux
          })
        })(), xx.SerializeBuffers = !0, xx.ForceSerializeBuffers = !1, xx.OnTextureLoadErrorObservable = new Ux.d, xx._SerializeInternalTextureUniqueId = !1, xx._CubeTextureParser = (xx, px, gx) => {
          throw (0, zx.m)("CubeTexture")
        }, xx._CreateMirror = (xx, px, gx, Zx) => {
          throw (0, zx.m)("MirrorTexture")
        }, xx._CreateRenderTargetTexture = (xx, px, gx, Zx, Px) => {
          throw (0, zx.m)("RenderTargetTexture")
        }, xx.NEAREST_SAMPLINGMODE = 1, xx.NEAREST_NEAREST_MIPLINEAR = 8, xx.BILINEAR_SAMPLINGMODE = 2, xx.LINEAR_LINEAR_MIPNEAREST = 11, xx.TRILINEAR_SAMPLINGMODE = 3, xx.LINEAR_LINEAR_MIPLINEAR = 3, xx.NEAREST_NEAREST_MIPNEAREST = 4, xx.NEAREST_LINEAR_MIPNEAREST = 5, xx.NEAREST_LINEAR_MIPLINEAR = 6, xx.NEAREST_LINEAR = 7, xx.NEAREST_NEAREST = 1, xx.LINEAR_NEAREST_MIPNEAREST = 9, xx.LINEAR_NEAREST_MIPLINEAR = 10, xx.LINEAR_LINEAR = 2, xx.LINEAR_NEAREST = 12, xx.EXPLICIT_MODE = 0, xx.SPHERICAL_MODE = 1, xx.PLANAR_MODE = 2, xx.CUBIC_MODE = 3, xx.PROJECTION_MODE = 4, xx.SKYBOX_MODE = 5, xx.INVCUBIC_MODE = 6, xx.EQUIRECTANGULAR_MODE = 7, xx.FIXED_EQUIRECTANGULAR_MODE = 8, xx.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, xx.CLAMP_ADDRESSMODE = 0, xx.WRAP_ADDRESSMODE = 1, xx.MIRROR_ADDRESSMODE = 2, xx.UseSerializedUrlIfAny = !1, xx
      })(),
      Yx = !1;

    function qx() {
      Yx || (Yx = !0, (0, fx.f)("BABYLON.Texture", dx), vx.e._TextureParser = dx.Parse)
    }
  },
  44134: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx
    });
    class Zx {
      constructor(xx, px) {
        this.width = xx, this.height = px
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
      iJ(xx) {
        this.width = xx.width, this.height = xx.height
      }
      Egx(xx, px) {
        return this.width = xx, this.height = px, this
      }
      set(xx, px) {
        return this.Egx(xx, px)
      }
      multiplyByFloats(xx, px) {
        return new Zx(this.width * xx, this.height * px)
      }
      clone() {
        return new Zx(this.width, this.height)
      }
      equals(xx) {
        return !!xx && (this.width === xx.width && this.height === xx.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new Zx(0, 0)
      }
      add(xx) {
        return new Zx(this.width + xx.width, this.height + xx.height)
      }
      subtract(xx) {
        return new Zx(this.width - xx.width, this.height - xx.height)
      }
      scale(xx) {
        return new Zx(this.width * xx, this.height * xx)
      }
      static Lerp(xx, px, gx) {
        const Px = xx.width + (px.width - xx.width) * gx,
          Ux = xx.height + (px.height - xx.height) * gx;
        return new Zx(Px, Ux)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);