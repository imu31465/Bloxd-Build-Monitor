export const id = 324;
export const ids = [324];
export const modules = {
  44625: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    let Yb = !1
  },
  44180: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Gb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(40655),
      Sb = Qb(40628),
      rb = Qb(40647),
      fb = Qb(41507),
      mb = Qb(44197);
    class Ab {
      get wrapU() {
        return this._wrapU
      }
      set wrapU(bb) {
        this._wrapU = bb
      }
      get wrapV() {
        return this._wrapV
      }
      set wrapV(bb) {
        this._wrapV = bb
      }
      get coordinatesMode() {
        return 0
      }
      get isCube() {
        return !!this._texture && this._texture.isCube
      }
      set isCube(bb) {
        this._texture && (this._texture.isCube = bb)
      }
      get is3D() {
        return !!this._texture && this._texture.is3D
      }
      set is3D(bb) {
        this._texture && (this._texture.is3D = bb)
      }
      get is2DArray() {
        return !!this._texture && this._texture.is2DArray
      }
      set is2DArray(bb) {
        this._texture && (this._texture.is2DArray = bb)
      }
      getClassName() {
        return "ThinTexture"
      }
      static _IsRenderTargetWrapper(bb) {
        return void 0 !== bb?.shareDepth
      }
      constructor(bb) {
        this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = mb.c.Zero(), this._cachedBaseSize = mb.c.Zero(), this._initialSamplingMode = 2, this._texture = Ab._IsRenderTargetWrapper(bb) ? bb.texture : bb, this._texture && (this._engine = this._texture.MG(), this.wrapU = this._texture._cachedWrapU ?? this.wrapU, this.wrapV = this._texture._cachedWrapV ?? this.wrapV, this.wrapR = this._texture._cachedWrapR ?? this.wrapR)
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
      updateSamplingMode(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._texture && this._engine && this._engine.updateTextureSamplingMode(bb, this._texture, this._texture.generateMipMaps && Lb)
      }
      releaseInternalTexture() {
        this._texture && (this._texture.dispose(), this._texture = null)
      }
      dispose() {
        this._texture && (this.releaseInternalTexture(), this._engine = null)
      }
    }
    var Fb, wb = Qb(44202),
      Xb = Qb(44066);
    let Gb = (() => {
      var bb;
      let Lb, Qb, mb, Fb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob, jb, Ib, Eb = Ab,
        Ob = [],
        Bb = [],
        hb = [],
        tb = [],
        Cb = [],
        qb = [],
        ub = [],
        cb = [],
        yb = [],
        Wb = [],
        Db = [],
        Ub = [],
        Zb = [],
        nb = [],
        vb = [],
        Rb = [],
        db = [],
        bL = [],
        LL = [],
        QL = [],
        YL = [],
        VL = [],
        HL = [],
        SL = [],
        rL = [],
        fL = [],
        mL = [],
        AL = [],
        FL = [],
        wL = [],
        XL = [];
      return bb = class extends Eb {
        set hasAlpha(bb) {
          this._hasAlpha = bb
        }
        get hasAlpha() {
          return this._hasAlpha
        }
        set getAlphaFromRGB(bb) {
          this._getAlphaFromRGB !== bb && (this._getAlphaFromRGB = bb, this._scene && this._scene.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this))))
        }
        get getAlphaFromRGB() {
          return this._getAlphaFromRGB
        }
        set coordinatesIndex(bb) {
          this._coordinatesIndex !== bb && (this._coordinatesIndex = bb, this._scene && this._scene.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this))))
        }
        get coordinatesIndex() {
          return this._coordinatesIndex
        }
        set coordinatesMode(bb) {
          this._coordinatesMode !== bb && (this._coordinatesMode = bb, this._scene && this._scene.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this))))
        }
        get coordinatesMode() {
          return this._coordinatesMode
        }
        get wrapU() {
          return this._wrapU
        }
        set wrapU(bb) {
          this._wrapU = bb
        }
        get wrapV() {
          return this._wrapV
        }
        set wrapV(bb) {
          this._wrapV = bb
        }
        get isCube() {
          return this._texture ? this._texture.isCube : this._isCube
        }
        set isCube(bb) {
          this._texture ? this._texture.isCube = bb : this._isCube = bb
        }
        get is3D() {
          return !!this._texture && this._texture.is3D
        }
        set is3D(bb) {
          this._texture && (this._texture.is3D = bb)
        }
        get is2DArray() {
          return !!this._texture && this._texture.is2DArray
        }
        set is2DArray(bb) {
          this._texture && (this._texture.is2DArray = bb)
        }
        get gammaSpace() {
          return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
        }
        set gammaSpace(bb) {
          if (this._texture) {
            if (this._texture._gammaSpace === bb) return;
            this._texture._gammaSpace = bb
          } else {
            if (this._gammaSpace === bb) return;
            this._gammaSpace = bb
          }
          this.N_()?.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this)))
        }
        get isRGBD() {
          return null != this._texture && this._texture._isRGBD
        }
        set isRGBD(bb) {
          bb !== this.isRGBD && (this._texture && (this._texture._isRGBD = bb), this.N_()?.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this))))
        }
        get noMipmap() {
          return !1
        }
        get lodGenerationOffset() {
          return this._texture ? this._texture._lodGenerationOffset : 0
        }
        set lodGenerationOffset(bb) {
          this._texture && (this._texture._lodGenerationOffset = bb)
        }
        get lodGenerationScale() {
          return this._texture ? this._texture._lodGenerationScale : 0
        }
        set lodGenerationScale(bb) {
          this._texture && (this._texture._lodGenerationScale = bb)
        }
        get linearSpecularLOD() {
          return !!this._texture && this._texture._linearSpecularLOD
        }
        set linearSpecularLOD(bb) {
          this._texture && (this._texture._linearSpecularLOD = bb)
        }
        get irradianceTexture() {
          return this._texture ? this._texture._irradianceTexture : null
        }
        set irradianceTexture(bb) {
          this._texture && (this._texture._irradianceTexture = bb)
        }
        get uid() {
          return this._uid || (this._uid = (0, fb.b)()), this._uid
        }
        toString() {
          return this.name
        }
        getClassName() {
          return "BaseTexture"
        }
        set onDispose(bb) {
          this._onDisposeObserver && this.x_.remove(this._onDisposeObserver), this._onDisposeObserver = this.x_.add(bb)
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
        constructor(Lb) {
          let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          super(null), this.uniqueId = ((0, Yb.l)(this, Ob), (0, Yb.l)(this, Bb, void 0)), this.name = ((0, Yb.l)(this, hb), (0, Yb.l)(this, tb, void 0)), this.displayName = ((0, Yb.l)(this, Cb), (0, Yb.l)(this, qb, void 0)), this.metadata = ((0, Yb.l)(this, ub), (0, Yb.l)(this, cb, null)), this._internalMetadata = (0, Yb.l)(this, yb), this.reservedDataStore = null, this._hasAlpha = (0, Yb.l)(this, Wb, !1), this._getAlphaFromRGB = ((0, Yb.l)(this, Db), (0, Yb.l)(this, Ub, !1)), this.level = ((0, Yb.l)(this, Zb), (0, Yb.l)(this, nb, 1)), this._coordinatesIndex = ((0, Yb.l)(this, vb), (0, Yb.l)(this, Rb, 0)), this.optimizeUVAllocation = ((0, Yb.l)(this, db), (0, Yb.l)(this, bL, !0)), this._coordinatesMode = ((0, Yb.l)(this, LL), (0, Yb.l)(this, QL, 0)), this.wrapR = ((0, Yb.l)(this, YL), (0, Yb.l)(this, VL, 1)), this.anisotropicFilteringLevel = ((0, Yb.l)(this, HL), (0, Yb.l)(this, SL, bb.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)), this._isCube = ((0, Yb.l)(this, rL), !1), this._gammaSpace = !0, this.invertZ = (0, Yb.l)(this, fL, !1), this.lodLevelInAlpha = ((0, Yb.l)(this, mL), (0, Yb.l)(this, AL, !1)), this._dominantDirection = ((0, Yb.l)(this, FL), null), this.isRenderTarget = (0, Yb.l)(this, wL, !1), this._prefiltered = ((0, Yb.l)(this, XL), !1), this._forceSerialize = !1, this.animations = [], this.x_ = new Hb.c, this._onDisposeObserver = null, this._scene = null, this._uid = null, this._parentContainer = null, this._loadingError = !1, Lb ? bb._IsScene(Lb) ? this._scene = Lb : this._engine = Lb : this._scene = rb.e.LastCreatedScene, this._scene && (this.uniqueId = this._scene.getUniqueId(), this._scene.addTexture(this), this._engine = this._scene.MG()), this._texture = Qb, this._uid = null
        }
        N_() {
          return this._scene
        }
        _getEngine() {
          return this._engine
        }
        getTextureMatrix() {
          return Sb.c.IdentityReadOnly
        }
        getReflectionTextureMatrix() {
          return Sb.c.IdentityReadOnly
        }
        getRefractionTextureMatrix() {
          return this.getReflectionTextureMatrix()
        }
        isReadyOrNotBlocking() {
          return !this.isBlocking || this.isReady() || this.loadingError
        }
        scale(bb) {}
        get canRescale() {
          return !1
        }
        _getFromCache(bb, Lb, Qb, Yb, Vb, Hb) {
          const Sb = this._getEngine();
          if (!Sb) return null;
          const rb = Sb._getUseSRGBBuffer(!!Vb, Lb),
            fb = Sb.getLoadedTexturesCache();
          for (let mb = 0; mb < fb.length; mb++) {
            const Sb = fb[mb];
            if ((void 0 === Vb || rb === Sb._useSRGBBuffer) && (void 0 === Yb || Yb === Sb.invertY) && Sb.url === bb && Sb.generateMipMaps === !Lb && (!Qb || Qb === Sb.samplingMode) && (void 0 === Hb || Hb === Sb.isCube)) return Sb.incrementReferences(), Sb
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
          const bb = this.N_();
          bb && bb.markAllMaterialsAsDirty(1)
        }
        readPixels() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
            Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
            fb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
          if (!this._texture) return null;
          const mb = this._getEngine();
          if (!mb) return null;
          const Ab = this.getSize();
          let Fb = Ab.width,
            wb = Ab.height;
          0 !== Lb && (Fb /= Math.pow(2, Lb), wb /= Math.pow(2, Lb), Fb = Math.round(Fb), wb = Math.round(wb)), rb = Math.min(Fb, rb), fb = Math.min(wb, fb);
          try {
            return this._texture.isCube || this._texture.is2DArray ? mb._readTexturePixels(this._texture, rb, fb, bb, Lb, Qb, Yb, Vb, Hb, Sb) : mb._readTexturePixels(this._texture, rb, fb, -1, Lb, Qb, Yb, Vb, Hb, Sb)
          } catch (Xb) {
            return null
          }
        }
        _readPixelsSync() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          if (!this._texture) return null;
          const Hb = this.getSize();
          let Sb = Hb.width,
            rb = Hb.height;
          const fb = this._getEngine();
          if (!fb) return null;
          0 != Lb && (Sb /= Math.pow(2, Lb), rb /= Math.pow(2, Lb), Sb = Math.round(Sb), rb = Math.round(rb));
          try {
            return this._texture.isCube ? fb._readTexturePixelsSync(this._texture, Sb, rb, bb, Lb, Qb, Yb, Vb) : fb._readTexturePixelsSync(this._texture, Sb, rb, -1, Lb, Qb, Yb, Vb)
          } catch (mb) {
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
            const bb = this._scene.textures.indexOf(this);
            if (bb >= 0 && this._scene.textures.splice(bb, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
              const bb = this._parentContainer.textures.indexOf(this);
              bb > -1 && this._parentContainer.textures.splice(bb, 1), this._parentContainer = null
            }
          }
          this.x_.notifyObservers(this), this.x_.clear(), this.metadata = null, super.dispose()
        }
        serialize() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (!this.name && !bb) return null;
          const Lb = wb.b.Serialize(this);
          return wb.b.AppendSerializedAnimations(this, Lb), Lb
        }
        static WhenAllReady(bb, Lb) {
          let Qb = bb.length;
          if (0 !== Qb)
            for (let Yb = 0; Yb < bb.length; Yb++) {
              const Vb = bb[Yb];
              if (Vb.isReady()) 0 === --Qb && Lb();
              else {
                const bb = Vb.onLoadObservable;
                bb ? bb.addOnce((() => {
                  0 === --Qb && Lb()
                })) : 0 === --Qb && Lb()
              }
            } else Lb()
        }
        static _IsScene(bb) {
          return "Scene" === bb.getClassName()
        }
      }, (() => {
        const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Eb[Symbol.metadata] ?? null) : void 0;
        Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], mb = [(0, Vb.E)()], Fb = [(0, Vb.E)()], Xb = [(0, Vb.E)("hasAlpha")], Gb = [(0, Vb.E)("getAlphaFromRGB")], Tb = [(0, Vb.E)()], kb = [(0, Vb.E)("coordinatesIndex")], ib = [(0, Vb.E)()], ab = [(0, Vb.E)("coordinatesMode")], lb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], sb = [(0, Vb.E)()], xb = [(0, Vb.E)()], zb = [(0, Vb.E)()], Pb = [(0, Vb.E)()], gb = [(0, Vb.E)()], Jb = [(0, Vb.E)()], eb = [(0, Vb.E)()], Kb = [(0, Vb.E)()], pb = [(0, Vb.E)()], Mb = [(0, Vb.E)()], ob = [(0, Vb.E)()], jb = [(0, Vb.x)()], Ib = [(0, Vb.E)()], (0, Yb.i)(bb, null, lb, {
          kind: "getter",
          name: "wrapU",
          static: !1,
          private: !1,
          access: {
            has: bb => "wrapU" in bb,
            get: bb => bb.wrapU
          },
          metadata: Hb
        }, null, Ob), (0, Yb.i)(bb, null, Nb, {
          kind: "getter",
          name: "wrapV",
          static: !1,
          private: !1,
          access: {
            has: bb => "wrapV" in bb,
            get: bb => bb.wrapV
          },
          metadata: Hb
        }, null, Ob), (0, Yb.i)(bb, null, zb, {
          kind: "getter",
          name: "isCube",
          static: !1,
          private: !1,
          access: {
            has: bb => "isCube" in bb,
            get: bb => bb.isCube
          },
          metadata: Hb
        }, null, Ob), (0, Yb.i)(bb, null, Pb, {
          kind: "getter",
          name: "is3D",
          static: !1,
          private: !1,
          access: {
            has: bb => "is3D" in bb,
            get: bb => bb.is3D
          },
          metadata: Hb
        }, null, Ob), (0, Yb.i)(bb, null, gb, {
          kind: "getter",
          name: "is2DArray",
          static: !1,
          private: !1,
          access: {
            has: bb => "is2DArray" in bb,
            get: bb => bb.is2DArray
          },
          metadata: Hb
        }, null, Ob), (0, Yb.i)(bb, null, Jb, {
          kind: "getter",
          name: "gammaSpace",
          static: !1,
          private: !1,
          access: {
            has: bb => "gammaSpace" in bb,
            get: bb => bb.gammaSpace
          },
          metadata: Hb
        }, null, Ob), (0, Yb.i)(bb, null, pb, {
          kind: "getter",
          name: "lodGenerationOffset",
          static: !1,
          private: !1,
          access: {
            has: bb => "lodGenerationOffset" in bb,
            get: bb => bb.lodGenerationOffset
          },
          metadata: Hb
        }, null, Ob), (0, Yb.i)(bb, null, Mb, {
          kind: "getter",
          name: "lodGenerationScale",
          static: !1,
          private: !1,
          access: {
            has: bb => "lodGenerationScale" in bb,
            get: bb => bb.lodGenerationScale
          },
          metadata: Hb
        }, null, Ob), (0, Yb.i)(bb, null, ob, {
          kind: "getter",
          name: "linearSpecularLOD",
          static: !1,
          private: !1,
          access: {
            has: bb => "linearSpecularLOD" in bb,
            get: bb => bb.linearSpecularLOD
          },
          metadata: Hb
        }, null, Ob), (0, Yb.i)(bb, null, jb, {
          kind: "getter",
          name: "irradianceTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "irradianceTexture" in bb,
            get: bb => bb.irradianceTexture
          },
          metadata: Hb
        }, null, Ob), (0, Yb.i)(null, null, Lb, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: bb => "uniqueId" in bb,
            get: bb => bb.uniqueId,
            set: (bb, Lb) => {
              bb.uniqueId = Lb
            }
          },
          metadata: Hb
        }, Bb, hb), (0, Yb.i)(null, null, Qb, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: bb => "name" in bb,
            get: bb => bb.name,
            set: (bb, Lb) => {
              bb.name = Lb
            }
          },
          metadata: Hb
        }, tb, Cb), (0, Yb.i)(null, null, mb, {
          kind: "field",
          name: "displayName",
          static: !1,
          private: !1,
          access: {
            has: bb => "displayName" in bb,
            get: bb => bb.displayName,
            set: (bb, Lb) => {
              bb.displayName = Lb
            }
          },
          metadata: Hb
        }, qb, ub), (0, Yb.i)(null, null, Fb, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: bb => "metadata" in bb,
            get: bb => bb.metadata,
            set: (bb, Lb) => {
              bb.metadata = Lb
            }
          },
          metadata: Hb
        }, cb, yb), (0, Yb.i)(null, null, Xb, {
          kind: "field",
          name: "_hasAlpha",
          static: !1,
          private: !1,
          access: {
            has: bb => "_hasAlpha" in bb,
            get: bb => bb._hasAlpha,
            set: (bb, Lb) => {
              bb._hasAlpha = Lb
            }
          },
          metadata: Hb
        }, Wb, Db), (0, Yb.i)(null, null, Gb, {
          kind: "field",
          name: "_getAlphaFromRGB",
          static: !1,
          private: !1,
          access: {
            has: bb => "_getAlphaFromRGB" in bb,
            get: bb => bb._getAlphaFromRGB,
            set: (bb, Lb) => {
              bb._getAlphaFromRGB = Lb
            }
          },
          metadata: Hb
        }, Ub, Zb), (0, Yb.i)(null, null, Tb, {
          kind: "field",
          name: "level",
          static: !1,
          private: !1,
          access: {
            has: bb => "level" in bb,
            get: bb => bb.level,
            set: (bb, Lb) => {
              bb.level = Lb
            }
          },
          metadata: Hb
        }, nb, vb), (0, Yb.i)(null, null, kb, {
          kind: "field",
          name: "_coordinatesIndex",
          static: !1,
          private: !1,
          access: {
            has: bb => "_coordinatesIndex" in bb,
            get: bb => bb._coordinatesIndex,
            set: (bb, Lb) => {
              bb._coordinatesIndex = Lb
            }
          },
          metadata: Hb
        }, Rb, db), (0, Yb.i)(null, null, ib, {
          kind: "field",
          name: "optimizeUVAllocation",
          static: !1,
          private: !1,
          access: {
            has: bb => "optimizeUVAllocation" in bb,
            get: bb => bb.optimizeUVAllocation,
            set: (bb, Lb) => {
              bb.optimizeUVAllocation = Lb
            }
          },
          metadata: Hb
        }, bL, LL), (0, Yb.i)(null, null, ab, {
          kind: "field",
          name: "_coordinatesMode",
          static: !1,
          private: !1,
          access: {
            has: bb => "_coordinatesMode" in bb,
            get: bb => bb._coordinatesMode,
            set: (bb, Lb) => {
              bb._coordinatesMode = Lb
            }
          },
          metadata: Hb
        }, QL, YL), (0, Yb.i)(null, null, sb, {
          kind: "field",
          name: "wrapR",
          static: !1,
          private: !1,
          access: {
            has: bb => "wrapR" in bb,
            get: bb => bb.wrapR,
            set: (bb, Lb) => {
              bb.wrapR = Lb
            }
          },
          metadata: Hb
        }, VL, HL), (0, Yb.i)(null, null, xb, {
          kind: "field",
          name: "anisotropicFilteringLevel",
          static: !1,
          private: !1,
          access: {
            has: bb => "anisotropicFilteringLevel" in bb,
            get: bb => bb.anisotropicFilteringLevel,
            set: (bb, Lb) => {
              bb.anisotropicFilteringLevel = Lb
            }
          },
          metadata: Hb
        }, SL, rL), (0, Yb.i)(null, null, eb, {
          kind: "field",
          name: "invertZ",
          static: !1,
          private: !1,
          access: {
            has: bb => "invertZ" in bb,
            get: bb => bb.invertZ,
            set: (bb, Lb) => {
              bb.invertZ = Lb
            }
          },
          metadata: Hb
        }, fL, mL), (0, Yb.i)(null, null, Kb, {
          kind: "field",
          name: "lodLevelInAlpha",
          static: !1,
          private: !1,
          access: {
            has: bb => "lodLevelInAlpha" in bb,
            get: bb => bb.lodLevelInAlpha,
            set: (bb, Lb) => {
              bb.lodLevelInAlpha = Lb
            }
          },
          metadata: Hb
        }, AL, FL), (0, Yb.i)(null, null, Ib, {
          kind: "field",
          name: "isRenderTarget",
          static: !1,
          private: !1,
          access: {
            has: bb => "isRenderTarget" in bb,
            get: bb => bb.isRenderTarget,
            set: (bb, Lb) => {
              bb.isRenderTarget = Lb
            }
          },
          metadata: Hb
        }, wL, XL), Hb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hb
        })
      })(), bb.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, bb
    })();
    (Fb = Gb.prototype).forceSphericalPolynomialsRecompute ?? (Fb.forceSphericalPolynomialsRecompute = (0, Xb.e)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Gb.prototype, "sphericalPolynomial") || Object.defineProperty(Gb.prototype, "sphericalPolynomial", (0, Xb.d)("BaseTexture", "sphericalPolynomial"))
  },
  44671: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => sb,
      f: () => lb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(40655),
      Sb = Qb(40628),
      rb = Qb(44180),
      fb = Qb(40674),
      mb = Qb(44066),
      Ab = Qb(44076),
      Fb = Qb(44297),
      wb = Qb(41349),
      Xb = Qb(44250);

    function Gb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Yb = Lb.width,
        Vb = Lb.height;
      if (bb instanceof Float32Array) {
        let Lb = bb.byteLength / bb.BYTES_PER_ELEMENT;
        const Qb = new Uint8Array(Lb);
        for (; --Lb >= 0;) {
          let Yb = bb[Lb];
          Yb < 0 ? Yb = 0 : Yb > 1 && (Yb = 1), Qb[Lb] = 255 * Yb
        }
        bb = Qb
      }
      const Hb = document.createElement("canvas");
      Hb.width = Yb, Hb.height = Vb;
      const Sb = Hb.getContext("2d");
      if (!Sb) return null;
      const rb = Sb.createImageData(Yb, Vb);
      if (rb.data.set(bb), Sb.putImageData(rb, 0, 0), Qb) {
        const bb = document.createElement("canvas");
        bb.width = Yb, bb.height = Vb;
        const Lb = bb.getContext("2d");
        return Lb ? (Lb.translate(0, Vb), Lb.scale(1, -1), Lb.drawImage(Hb, 0, 0), bb.toDataURL("image/png")) : null
      }
      return Hb.toDataURL("image/png")
    }

    function Tb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Yb = bb.getInternalTexture();
      if (!Yb) return null;
      const Vb = bb._readPixelsSync(Lb, Qb);
      return Vb ? Gb(Vb, bb.getSize(), Yb.invertY) : null
    }
    async function kb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Yb = bb.getInternalTexture();
      if (!Yb) return null;
      const Vb = await bb.readPixels(Lb, Qb);
      return Vb ? Gb(Vb, bb.getSize(), Yb.invertY) : null
    }
    var ib = Qb(44625),
      ab = Qb(44202);
    let lb = (() => {
        var bb;
        let Lb, Qb, Gb, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb = rb.e,
          Mb = [],
          ob = [],
          jb = [],
          Ib = [],
          Eb = [],
          Ob = [],
          Bb = [],
          hb = [],
          tb = [],
          Cb = [],
          qb = [],
          ub = [],
          cb = [],
          yb = [],
          Wb = [],
          Db = [],
          Ub = [],
          Zb = [],
          nb = [],
          vb = [],
          Rb = [],
          db = [],
          bL = [],
          LL = [],
          QL = [];
        return bb = class extends pb {
          static _CreateVideoTexture(Lb, Qb, Yb) {
            arguments.length > 5 && void 0 !== arguments[5] || bb.TRILINEAR_SAMPLINGMODE;
            throw (0, mb.h)("VideoTexture")
          }
          get noMipmap() {
            return this._noMipmap
          }
          get mimeType() {
            return this._mimeType
          }
          set isBlocking(bb) {
            this._isBlocking = bb
          }
          get isBlocking() {
            return this._isBlocking
          }
          get invertY() {
            return this._invertY
          }
          constructor(Lb, Qb, Vb, Sb) {
            let rb, fb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bb.TRILINEAR_SAMPLINGMODE,
              mb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Fb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              wb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Xb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Gb = arguments.length > 9 ? arguments[9] : void 0,
              Tb = arguments.length > 10 ? arguments[10] : void 0,
              kb = arguments.length > 11 ? arguments[11] : void 0,
              ab = arguments.length > 12 ? arguments[12] : void 0,
              lb = arguments.length > 13 ? arguments[13] : void 0;
            super(Qb), this.url = ((0, Yb.l)(this, Mb), (0, Yb.l)(this, ob, null)), this.uOffset = ((0, Yb.l)(this, jb), (0, Yb.l)(this, Ib, 0)), this.vOffset = ((0, Yb.l)(this, Eb), (0, Yb.l)(this, Ob, 0)), this.uScale = ((0, Yb.l)(this, Bb), (0, Yb.l)(this, hb, 1)), this.vScale = ((0, Yb.l)(this, tb), (0, Yb.l)(this, Cb, 1)), this.uAng = ((0, Yb.l)(this, qb), (0, Yb.l)(this, ub, 0)), this.vAng = ((0, Yb.l)(this, cb), (0, Yb.l)(this, yb, 0)), this.wAng = ((0, Yb.l)(this, Wb), (0, Yb.l)(this, Db, 0)), this.uRotationCenter = ((0, Yb.l)(this, Ub), (0, Yb.l)(this, Zb, .5)), this.vRotationCenter = ((0, Yb.l)(this, nb), (0, Yb.l)(this, vb, .5)), this.wRotationCenter = ((0, Yb.l)(this, Rb), (0, Yb.l)(this, db, .5)), this.homogeneousRotationInUVTransform = ((0, Yb.l)(this, bL), (0, Yb.l)(this, LL, !1)), this.inspectableCustomProperties = ((0, Yb.l)(this, QL), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Hb.c, this._isBlocking = !0, this.name = Lb || "", this.url = Lb;
            let Nb = !1,
              sb = null,
              xb = !0;
            "object" === typeof Vb && null !== Vb ? (rb = Vb.noMipmap ?? !1, Sb = Vb.invertY ?? !ib.d, fb = Vb.samplingMode ?? bb.TRILINEAR_SAMPLINGMODE, mb = Vb.onLoad ?? null, Fb = Vb.onError ?? null, wb = Vb.buffer ?? null, Xb = Vb.deleteBuffer ?? !1, Gb = Vb.format, Tb = Vb.mimeType, kb = Vb.loaderOptions, ab = Vb.creationFlags, Nb = Vb.useSRGBBuffer ?? !1, sb = Vb.internalTexture ?? null, xb = Vb.gammaSpace ?? xb, lb = Vb.forcedExtension ?? lb) : rb = !!Vb, this._gammaSpace = xb, this._noMipmap = rb, this._invertY = void 0 === Sb ? !ib.d : Sb, this._initialSamplingMode = fb, this._buffer = wb, this._deleteBuffer = Xb, this._mimeType = Tb, this._loaderOptions = kb, this._creationFlags = ab, this._useSRGBBuffer = Nb, this._forcedExtension = lb, void 0 !== Gb && (this._format = Gb);
            const zb = this.N_(),
              Pb = this._getEngine();
            if (!Pb) return;
            Pb.onBeforeTextureInitObservable.notifyObservers(this);
            const gb = () => {
                this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), mb && mb(), !this.isBlocking && zb && zb.resetCachedMaterial()
              },
              Jb = (Lb, Qb) => {
                this._loadingError = !0, this._errorObject = {
                  message: Lb,
                  exception: Qb
                }, Fb && Fb(Lb, Qb), bb.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            if (!this.url && !sb) return this._delayedOnLoad = gb, void(this._delayedOnError = Jb);
            if (this._texture = sb ?? this._getFromCache(this.url, rb, fb, this._invertY, Nb, this.isCube), this._texture)
              if (this._texture.isReady) Ab.d.SetImmediate((() => gb()));
              else {
                const bb = this._texture.onLoadedObservable.add(gb);
                this._texture.onErrorObservable.add((Lb => {
                  Jb(Lb.message, Lb.exception), this._texture?.onLoadedObservable.remove(bb)
                }))
              }
            else if (zb && zb.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = gb, this._delayedOnError = Jb;
            else {
              try {
                this._texture = Pb.createTexture(this.url, rb, this._invertY, zb, fb, gb, Jb, this._buffer, void 0, this._format, this._forcedExtension, Tb, kb, ab, Nb)
              } catch (eb) {
                throw Jb("error loading", eb), eb
              }
              Xb && (this._buffer = null)
            }
          }
          updateURL(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Qb = arguments.length > 2 ? arguments[2] : void 0,
              Yb = arguments.length > 3 ? arguments[3] : void 0;
            this.url && (this.releaseInternalTexture(), this.N_().markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = bb), this.url = bb, this._buffer = Lb, this._forcedExtension = Yb, this.delayLoadState = 4;
            const Vb = this._delayedOnLoad;
            this._delayedOnLoad = () => {
              Vb ? Vb() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Qb && Qb()
            }, this.delayLoad()
          }
          delayLoad() {
            if (4 !== this.delayLoadState) return;
            const bb = this.N_();
            if (!bb) return;
            let Lb = this.url;
            !Lb && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Lb = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Lb, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Ab.d.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = bb.MG().createTexture(Lb, this._noMipmap, this._invertY, bb, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
          }
          _prepareRowForTextureGeneration(bb, Lb, Qb, Yb) {
            bb *= this._cachedUScale, Lb *= this._cachedVScale, bb -= this.uRotationCenter * this._cachedUScale, Lb -= this.vRotationCenter * this._cachedVScale, Qb -= this.wRotationCenter, Sb.l.TransformCoordinatesFromFloatsToRef(bb, Lb, Qb, this._rowGenerationMatrix, Yb), Yb.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, Yb.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, Yb.z += this.wRotationCenter
          }
          getTextureMatrix() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * bb === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
            this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * bb, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Sb.c.Zero(), this._rowGenerationMatrix = new Sb.c, this._t0 = Sb.l.Zero(), this._t1 = Sb.l.Zero(), this._t2 = Sb.l.Zero()), Sb.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Sb.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Sb.h.Matrix[0]), Sb.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Sb.h.Matrix[1]), Sb.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Sb.h.Matrix[2]), Sb.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Sb.h.Matrix[3]), Sb.h.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Sb.h.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Sb.h.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Sb.h.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.EAb(this._t0), this._t2.EAb(this._t0), Sb.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
            const Lb = this.N_();
            if (!Lb) return this._cachedTextureMatrix;
            const Qb = this._cachedIdentity3x2;
            return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Qb !== this._cachedIdentity3x2 && Lb.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this))), this._cachedTextureMatrix
          }
          getReflectionTextureMatrix() {
            const Lb = this.N_();
            if (!Lb) return this._cachedReflectionTextureMatrix;
            if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
              if (this.coordinatesMode !== bb.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
              if (this._cachedReflectionProjectionMatrixId === Lb.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
            }
            this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Sb.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Sb.c.Zero());
            const Qb = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
            switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
              case bb.PLANAR_MODE:
                Sb.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
                break;
              case bb.PROJECTION_MODE: {
                Sb.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
                const bb = Lb.getProjectionMatrix();
                this._cachedReflectionProjectionMatrixId = bb.updateFlag, bb.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
                break
              }
              default:
                Sb.c.IdentityToRef(this._cachedReflectionTextureMatrix)
            }
            return Qb && Lb.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this))), this._cachedReflectionTextureMatrix
          }
          clone() {
            const Lb = {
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
            return ab.b.Clone((() => new bb(this._texture ? this._texture.url : null, this.N_(), Lb)), this)
          }
          serialize() {
            const Lb = this.name;
            bb.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
            const Qb = super.serialize(bb._SerializeInternalTextureUniqueId);
            if (!Qb) return null;
            if (bb.SerializeBuffers || bb.ForceSerializeBuffers)
              if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Qb.base64String = this._buffer, Qb.name = Qb.name.replace("data:", "");
              else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
              const bb = this.mimeType || "image/png";
              Qb.base64String = `data:${bb};base64,${(0,Xb.i)(this._buffer)}`
            } else(bb.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Qb.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Tb(this) : kb(this));
            return Qb.invertY = this._invertY, Qb.samplingMode = this.samplingMode, Qb._creationFlags = this._creationFlags, Qb._useSRGBBuffer = this._useSRGBBuffer, bb._SerializeInternalTextureUniqueId && (Qb.internalTextureUniqueId = this._texture?.uniqueId), Qb.internalTextureLabel = this._texture?.label, Qb.noMipmap = this._noMipmap, this.name = Lb, Qb
          }
          getClassName() {
            return "Texture"
          }
          dispose() {
            super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
          }
          static Parse(Lb, Qb, Yb) {
            if (Lb.customType) {
              const bb = Fb.b.Instantiate(Lb.customType).Parse(Lb, Qb, Yb);
              return Lb.samplingMode && bb.updateSamplingMode && bb._samplingMode && bb._samplingMode !== Lb.samplingMode && bb.updateSamplingMode(Lb.samplingMode), bb
            }
            if (Lb.isCube && !Lb.isRenderTarget) return bb._CubeTextureParser(Lb, Qb, Yb);
            const Vb = void 0 !== Lb.internalTextureUniqueId;
            if (!Lb.name && !Lb.isRenderTarget && !Vb) return null;
            let Hb;
            if (Vb) {
              const bb = Qb.MG().getLoadedTexturesCache();
              for (const Qb of bb)
                if (Qb.uniqueId === Lb.internalTextureUniqueId) {
                  Hb = Qb;
                  break
                }
            }
            const Sb = bb => {
              if (bb && bb._texture && (bb._texture._cachedWrapU = null, bb._texture._cachedWrapV = null, bb._texture._cachedWrapR = null), Lb.samplingMode) {
                const Qb = Lb.samplingMode;
                bb && bb.samplingMode !== Qb && bb.updateSamplingMode(Qb)
              }
              if (bb && Lb.animations)
                for (let Qb = 0; Qb < Lb.animations.length; Qb++) {
                  const Yb = Lb.animations[Qb],
                    Vb = (0, fb.c)("BABYLON.Animation");
                  Vb && bb.animations.push(Vb.Parse(Yb))
                }
              bb && bb._texture && (Vb && !Hb && bb._texture._setUniqueId(Lb.internalTextureUniqueId), bb._texture.label = Lb.internalTextureLabel)
            };
            return ab.b.Parse((() => {
              let Vb = !0;
              if (Lb.noMipmap && (Vb = !1), Lb.mirrorPlane) {
                const Yb = bb._CreateMirror(Lb.name, Lb.renderTargetSize, Qb, Vb);
                return Yb._waitingRenderList = Lb.renderList, Yb.mirrorPlane = wb.e.FromArray(Lb.mirrorPlane), Sb(Yb), Yb
              }
              if (Lb.isRenderTarget && !Lb.base64String) {
                let Yb = null;
                if (Lb.isCube) {
                  if (Qb.reflectionProbes)
                    for (let bb = 0; bb < Qb.reflectionProbes.length; bb++) {
                      const Yb = Qb.reflectionProbes[bb];
                      if (Yb.name === Lb.name) return Yb.cubeTexture
                    }
                } else Yb = bb._CreateRenderTargetTexture(Lb.name, Lb.renderTargetSize, Qb, Vb, Lb._creationFlags ?? 0), Yb._waitingRenderList = Lb.renderList;
                return Sb(Yb), Yb
              }
              if (Lb.isVideo) {
                const Hb = bb._CreateVideoTexture(Yb + (Lb.url || Lb.name), Yb + (Lb.src || Lb.url), Qb, Vb, Lb.invertY, Lb.samplingMode, Lb.settings || {});
                return Sb(Hb), Hb
              } {
                let rb;
                if ("string" === typeof Lb.base64String && Lb.base64String && !Hb) {
                  const Yb = {
                      buffer: Lb.base64String,
                      noMipmap: !Vb,
                      invertY: Lb.invertY,
                      samplingMode: Lb.samplingMode,
                      useSRGBBuffer: Lb._useSRGBBuffer ?? !1,
                      creationFlags: Lb._creationFlags ?? 0,
                      onLoad: () => {
                        Sb(rb)
                      }
                    },
                    Hb = Lb.base64String,
                    fb = Hb.startsWith("data:") ? Hb.substring(5) : Hb;
                  rb = bb.CreateFromBase64String("", fb, Qb, Yb), rb.name = Lb.name
                } else {
                  let fb;
                  fb = Lb.name && (Lb.name.indexOf("://") > 0 || Lb.name.startsWith("data:")) ? Lb.name : Yb + Lb.name, Lb.url && (Lb.url.startsWith("data:") || bb.UseSerializedUrlIfAny) && (fb = Lb.url);
                  const mb = {
                    noMipmap: !Vb,
                    invertY: Lb.invertY,
                    samplingMode: Lb.samplingMode,
                    useSRGBBuffer: Lb._useSRGBBuffer ?? !1,
                    creationFlags: Lb._creationFlags ?? 0,
                    onLoad: () => {
                      Sb(rb)
                    },
                    internalTexture: Hb
                  };
                  rb = new bb(fb, Qb, mb)
                }
                return rb
              }
            }), Lb, Qb)
          }
          static CreateFromBase64String(Lb, Qb, Yb, Vb, Hb) {
            let Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bb.TRILINEAR_SAMPLINGMODE;
            return new bb("data:" + Qb, Yb, Vb, Hb, Sb, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Lb, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
          }
          static LoadFromDataString(Lb, Qb, Yb) {
            let Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Hb = arguments.length > 4 ? arguments[4] : void 0,
              Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              rb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : bb.TRILINEAR_SAMPLINGMODE,
              fb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              mb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
              Ab = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
              Fb = arguments.length > 10 ? arguments[10] : void 0,
              wb = arguments.length > 11 ? arguments[11] : void 0;
            return "data:" !== Lb.substring(0, 5) && (Lb = "data:" + Lb), new bb(Lb, Yb, Hb, Sb, rb, fb, mb, Qb, Vb, Ab, void 0, void 0, Fb, wb)
          }
        }, (() => {
          const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(pb[Symbol.metadata] ?? null) : void 0;
          Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Gb = [(0, Vb.E)()], lb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], sb = [(0, Vb.E)()], xb = [(0, Vb.E)()], zb = [(0, Vb.E)()], Pb = [(0, Vb.E)()], gb = [(0, Vb.E)()], Jb = [(0, Vb.E)()], eb = [(0, Vb.E)()], Kb = [(0, Vb.E)()], (0, Yb.i)(bb, null, Kb, {
            kind: "getter",
            name: "isBlocking",
            static: !1,
            private: !1,
            access: {
              has: bb => "isBlocking" in bb,
              get: bb => bb.isBlocking
            },
            metadata: Hb
          }, null, Mb), (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: bb => "url" in bb,
              get: bb => bb.url,
              set: (bb, Lb) => {
                bb.url = Lb
              }
            },
            metadata: Hb
          }, ob, jb), (0, Yb.i)(null, null, Qb, {
            kind: "field",
            name: "uOffset",
            static: !1,
            private: !1,
            access: {
              has: bb => "uOffset" in bb,
              get: bb => bb.uOffset,
              set: (bb, Lb) => {
                bb.uOffset = Lb
              }
            },
            metadata: Hb
          }, Ib, Eb), (0, Yb.i)(null, null, Gb, {
            kind: "field",
            name: "vOffset",
            static: !1,
            private: !1,
            access: {
              has: bb => "vOffset" in bb,
              get: bb => bb.vOffset,
              set: (bb, Lb) => {
                bb.vOffset = Lb
              }
            },
            metadata: Hb
          }, Ob, Bb), (0, Yb.i)(null, null, lb, {
            kind: "field",
            name: "uScale",
            static: !1,
            private: !1,
            access: {
              has: bb => "uScale" in bb,
              get: bb => bb.uScale,
              set: (bb, Lb) => {
                bb.uScale = Lb
              }
            },
            metadata: Hb
          }, hb, tb), (0, Yb.i)(null, null, Nb, {
            kind: "field",
            name: "vScale",
            static: !1,
            private: !1,
            access: {
              has: bb => "vScale" in bb,
              get: bb => bb.vScale,
              set: (bb, Lb) => {
                bb.vScale = Lb
              }
            },
            metadata: Hb
          }, Cb, qb), (0, Yb.i)(null, null, sb, {
            kind: "field",
            name: "uAng",
            static: !1,
            private: !1,
            access: {
              has: bb => "uAng" in bb,
              get: bb => bb.uAng,
              set: (bb, Lb) => {
                bb.uAng = Lb
              }
            },
            metadata: Hb
          }, ub, cb), (0, Yb.i)(null, null, xb, {
            kind: "field",
            name: "vAng",
            static: !1,
            private: !1,
            access: {
              has: bb => "vAng" in bb,
              get: bb => bb.vAng,
              set: (bb, Lb) => {
                bb.vAng = Lb
              }
            },
            metadata: Hb
          }, yb, Wb), (0, Yb.i)(null, null, zb, {
            kind: "field",
            name: "wAng",
            static: !1,
            private: !1,
            access: {
              has: bb => "wAng" in bb,
              get: bb => bb.wAng,
              set: (bb, Lb) => {
                bb.wAng = Lb
              }
            },
            metadata: Hb
          }, Db, Ub), (0, Yb.i)(null, null, Pb, {
            kind: "field",
            name: "uRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: bb => "uRotationCenter" in bb,
              get: bb => bb.uRotationCenter,
              set: (bb, Lb) => {
                bb.uRotationCenter = Lb
              }
            },
            metadata: Hb
          }, Zb, nb), (0, Yb.i)(null, null, gb, {
            kind: "field",
            name: "vRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: bb => "vRotationCenter" in bb,
              get: bb => bb.vRotationCenter,
              set: (bb, Lb) => {
                bb.vRotationCenter = Lb
              }
            },
            metadata: Hb
          }, vb, Rb), (0, Yb.i)(null, null, Jb, {
            kind: "field",
            name: "wRotationCenter",
            static: !1,
            private: !1,
            access: {
              has: bb => "wRotationCenter" in bb,
              get: bb => bb.wRotationCenter,
              set: (bb, Lb) => {
                bb.wRotationCenter = Lb
              }
            },
            metadata: Hb
          }, db, bL), (0, Yb.i)(null, null, eb, {
            kind: "field",
            name: "homogeneousRotationInUVTransform",
            static: !1,
            private: !1,
            access: {
              has: bb => "homogeneousRotationInUVTransform" in bb,
              get: bb => bb.homogeneousRotationInUVTransform,
              set: (bb, Lb) => {
                bb.homogeneousRotationInUVTransform = Lb
              }
            },
            metadata: Hb
          }, LL, QL), Hb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hb
          })
        })(), bb.SerializeBuffers = !0, bb.ForceSerializeBuffers = !1, bb.OnTextureLoadErrorObservable = new Hb.c, bb._SerializeInternalTextureUniqueId = !1, bb._CubeTextureParser = (bb, Lb, Qb) => {
          throw (0, mb.h)("CubeTexture")
        }, bb._CreateMirror = (bb, Lb, Qb, Yb) => {
          throw (0, mb.h)("MirrorTexture")
        }, bb._CreateRenderTargetTexture = (bb, Lb, Qb, Yb, Vb) => {
          throw (0, mb.h)("RenderTargetTexture")
        }, bb.NEAREST_SAMPLINGMODE = 1, bb.NEAREST_NEAREST_MIPLINEAR = 8, bb.BILINEAR_SAMPLINGMODE = 2, bb.LINEAR_LINEAR_MIPNEAREST = 11, bb.TRILINEAR_SAMPLINGMODE = 3, bb.LINEAR_LINEAR_MIPLINEAR = 3, bb.NEAREST_NEAREST_MIPNEAREST = 4, bb.NEAREST_LINEAR_MIPNEAREST = 5, bb.NEAREST_LINEAR_MIPLINEAR = 6, bb.NEAREST_LINEAR = 7, bb.NEAREST_NEAREST = 1, bb.LINEAR_NEAREST_MIPNEAREST = 9, bb.LINEAR_NEAREST_MIPLINEAR = 10, bb.LINEAR_LINEAR = 2, bb.LINEAR_NEAREST = 12, bb.EXPLICIT_MODE = 0, bb.SPHERICAL_MODE = 1, bb.PLANAR_MODE = 2, bb.CUBIC_MODE = 3, bb.PROJECTION_MODE = 4, bb.SKYBOX_MODE = 5, bb.INVCUBIC_MODE = 6, bb.EQUIRECTANGULAR_MODE = 7, bb.FIXED_EQUIRECTANGULAR_MODE = 8, bb.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, bb.CLAMP_ADDRESSMODE = 0, bb.WRAP_ADDRESSMODE = 1, bb.MIRROR_ADDRESSMODE = 2, bb.UseSerializedUrlIfAny = !1, bb
      })(),
      Nb = !1;

    function sb() {
      Nb || (Nb = !0, (0, fb.e)("BABYLON.Texture", lb), ab.b._TextureParser = lb.Parse)
    }
  },
  44197: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    class Yb {
      constructor(bb, Lb) {
        this.width = bb, this.height = Lb
      }
      toString() {
        return `{W: ${this.width}, H: ${this.height}}`
      }
      getClassName() {
        return "Size"
      }
      getHashCode() {
        let bb = 0 | this.width;
        return bb = 397 * bb ^ this.height, bb
      }
      qD(bb) {
        this.width = bb.width, this.height = bb.height
      }
      vYb(bb, Lb) {
        return this.width = bb, this.height = Lb, this
      }
      set(bb, Lb) {
        return this.vYb(bb, Lb)
      }
      multiplyByFloats(bb, Lb) {
        return new Yb(this.width * bb, this.height * Lb)
      }
      clone() {
        return new Yb(this.width, this.height)
      }
      equals(bb) {
        return !!bb && (this.width === bb.width && this.height === bb.height)
      }
      get surface() {
        return this.width * this.height
      }
      static Zero() {
        return new Yb(0, 0)
      }
      add(bb) {
        return new Yb(this.width + bb.width, this.height + bb.height)
      }
      subtract(bb) {
        return new Yb(this.width - bb.width, this.height - bb.height)
      }
      scale(bb) {
        return new Yb(this.width * bb, this.height * bb)
      }
      static Lerp(bb, Lb, Qb) {
        const Vb = bb.width + (Lb.width - bb.width) * Qb,
          Hb = bb.height + (Lb.height - bb.height) * Qb;
        return new Yb(Vb, Hb)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);