export const id = 303;
export const ids = [303];
export const modules = {
  43144: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(42742);

    function Kx(xx) {
      return class extends xx {
        constructor() {
          super(...arguments);
          const xx = new.target;
          if (!xx[Symbol.metadata]) {
            const Hx = Object.getPrototypeOf(xx)?.[Symbol.metadata];
            xx[Symbol.metadata] = Hx ? Object.create(Hx) : {}
          }
          const Hx = (0, rx.c)(xx[Symbol.metadata]);
          Hx._imageProcessingConfiguration || (Hx._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(xx) {
          this._attachImageProcessingConfiguration(xx), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(xx) {
          xx !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !xx && this.qL ? this._imageProcessingConfiguration = this.qL().imageProcessingConfiguration : xx && (this._imageProcessingConfiguration = xx), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(xx) {
          this.imageProcessingConfiguration.colorCurvesEnabled = xx
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(xx) {
          this.imageProcessingConfiguration.colorGradingEnabled = xx
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(xx) {
          this._imageProcessingConfiguration.toneMappingEnabled = xx
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(xx) {
          this._imageProcessingConfiguration.exposure = xx
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(xx) {
          this._imageProcessingConfiguration.contrast = xx
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(xx) {
          this._imageProcessingConfiguration.colorGradingTexture = xx
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(xx) {
          this._imageProcessingConfiguration.colorCurves = xx
        }
      }
    }
  },
  43032: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx,
      d: () => Kx
    });
    var rx = Ox(43036);

    function Kx(xx) {
      return class extends xx {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class hx extends rx.b {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  43101: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ox
    });
    var rx = Ox(42735),
      Kx = Ox(43039),
      hx = Ox(42738),
      cx = Ox(43087),
      Jx = Ox(43036),
      tx = Ox(43108),
      Sx = Ox(43083);
    class Dx extends Jx.b {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let ox = (() => {
      var xx, Hx, Ox, Jx;
      let ox, ix, Xx, Ix, jx, Nx, Ax = tx.c,
        fx = [],
        Tx = [],
        ax = [],
        Px = [],
        zx = [],
        Wx = [],
        Yx = [],
        Fx = [],
        ux = [],
        dx = [],
        Gx = [],
        bx = [];
      return xx = class extends Ax {
        get texture() {
          return (0, rx.d)(this, Hx, "f")
        }
        set texture(xx) {
          (0, rx.e)(this, Hx, xx, "f")
        }
        get normalBlendMethod() {
          return (0, rx.d)(this, Ox, "f")
        }
        set normalBlendMethod(xx) {
          (0, rx.e)(this, Ox, xx, "f")
        }
        get isEnabled() {
          return (0, rx.d)(this, Jx, "f")
        }
        set isEnabled(xx) {
          (0, rx.e)(this, Jx, xx, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(xx) {
          let hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(xx, "DetailMap", 140, new Dx, hx), this._texture = null, Hx.set(this, (0, rx.k)(this, fx, void 0)), this.diffuseBlendLevel = ((0, rx.k)(this, Tx), (0, rx.k)(this, ax, 1)), this.roughnessBlendLevel = ((0, rx.k)(this, Px), (0, rx.k)(this, zx, 1)), this.bumpLevel = ((0, rx.k)(this, Wx), (0, rx.k)(this, Yx, 1)), this._normalBlendMethod = ((0, rx.k)(this, Fx), Kx.b.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), Ox.set(this, (0, rx.k)(this, ux, void 0)), this._isEnabled = ((0, rx.k)(this, dx), !1), Jx.set(this, (0, rx.k)(this, Gx, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, rx.k)(this, bx), this._internalMarkAllSubMeshesAsTexturesDirty = xx._dirtyCallbacks[1]
        }
        isReadyForSubMesh(xx, Hx, Ox) {
          return !this._isEnabled || !(xx._areTexturesDirty && Hx.texturesEnabled && Ox.getCaps().standardDerivatives && this._texture && cx.b.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(xx, Hx) {
          if (this._isEnabled) {
            xx.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const Ox = Hx.rj();
            xx._areTexturesDirty && (Ox.getCaps().standardDerivatives && this._texture && cx.b.DetailTextureEnabled && this._isEnabled ? ((0, Sx.db)(this._texture, xx, "DETAIL"), xx.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : xx.DETAIL = !1)
          } else xx.DETAIL = !1
        }
        bindForSubMesh(xx, Hx) {
          if (!this._isEnabled) return;
          const Ox = this._material.isFrozen;
          xx.useUbo && Ox && xx.isSync || this._texture && cx.b.DetailTextureEnabled && (xx.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, Sx.x)(this._texture, xx, "detail")), Hx.texturesEnabled && this._texture && cx.b.DetailTextureEnabled && xx.setTexture("detailSampler", this._texture)
        }
        hasTexture(xx) {
          return this._texture === xx
        }
        getActiveTextures(xx) {
          this._texture && xx.push(this._texture)
        }
        getAnimatables(xx) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && xx.push(this._texture)
        }
        dispose(xx) {
          xx && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(xx) {
          xx.push("detailSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vDetailInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "detailMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, Hx = new WeakMap, Ox = new WeakMap, Jx = new WeakMap, (() => {
        const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ax[Symbol.metadata] ?? null) : void 0;
        ox = [(0, hx.D)("detailTexture"), (0, hx.g)("_markAllSubMeshesAsTexturesDirty")], ix = [(0, hx.L)()], Xx = [(0, hx.L)()], Ix = [(0, hx.L)()], jx = [(0, hx.L)(), (0, hx.g)("_markAllSubMeshesAsTexturesDirty")], Nx = [(0, hx.L)(), (0, hx.g)("_markAllSubMeshesAsTexturesDirty")], (0, rx.h)(xx, null, ox, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: xx => "texture" in xx,
            get: xx => xx.texture,
            set: (xx, Hx) => {
              xx.texture = Hx
            }
          },
          metadata: Hx
        }, fx, Tx), (0, rx.h)(xx, null, jx, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: xx => "normalBlendMethod" in xx,
            get: xx => xx.normalBlendMethod,
            set: (xx, Hx) => {
              xx.normalBlendMethod = Hx
            }
          },
          metadata: Hx
        }, ux, dx), (0, rx.h)(xx, null, Nx, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isEnabled" in xx,
            get: xx => xx.isEnabled,
            set: (xx, Hx) => {
              xx.isEnabled = Hx
            }
          },
          metadata: Hx
        }, Gx, bx), (0, rx.h)(null, null, ix, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: xx => "diffuseBlendLevel" in xx,
            get: xx => xx.diffuseBlendLevel,
            set: (xx, Hx) => {
              xx.diffuseBlendLevel = Hx
            }
          },
          metadata: Hx
        }, ax, Px), (0, rx.h)(null, null, Xx, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: xx => "roughnessBlendLevel" in xx,
            get: xx => xx.roughnessBlendLevel,
            set: (xx, Hx) => {
              xx.roughnessBlendLevel = Hx
            }
          },
          metadata: Hx
        }, zx, Wx), (0, rx.h)(null, null, Ix, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: xx => "bumpLevel" in xx,
            get: xx => xx.bumpLevel,
            set: (xx, Hx) => {
              xx.bumpLevel = Hx
            }
          },
          metadata: Hx
        }, Yx, Fx), Hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hx
        })
      })(), xx
    })()
  },
  43036: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx
    });
    class rx {
      constructor(xx) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = xx, xx)
          for (const Hx in xx) Object.prototype.hasOwnProperty.call(xx, Hx) && this._setDefaultValue(Hx)
      }
      get isDirty() {
        return this._isDirty
      }
      markAsProcessed() {
        this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
      }
      markAsUnprocessed() {
        this._isDirty = !0
      }
      markAllAsDirty() {
        this._areTexturesDirty = !0, this._areAttributesDirty = !0, this._areLightsDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._isDirty = !0
      }
      markAsImageProcessingDirty() {
        this._areImageProcessingDirty = !0, this._isDirty = !0
      }
      markAsLightDirty() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || xx, this._isDirty = !0
      }
      markAsAttributesDirty() {
        this._areAttributesDirty = !0, this._isDirty = !0
      }
      markAsTexturesDirty() {
        this._areTexturesDirty = !0, this._isDirty = !0
      }
      markAsFresnelDirty() {
        this._areFresnelDirty = !0, this._isDirty = !0
      }
      markAsMiscDirty() {
        this._areMiscDirty = !0, this._isDirty = !0
      }
      markAsPrePassDirty() {
        this._arePrePassDirty = !0, this._isDirty = !0
      }
      rebuild() {
        this._keys.length = 0;
        for (const xx of Object.keys(this)) "_" !== xx[0] && this._keys.push(xx);
        if (this._externalProperties)
          for (const xx in this._externalProperties) - 1 === this._keys.indexOf(xx) && this._keys.push(xx)
      }
      isEqual(xx) {
        if (this._keys.length !== xx._keys.length) return !1;
        for (let Hx = 0; Hx < this._keys.length; Hx++) {
          const Ox = this._keys[Hx];
          if (this[Ox] !== xx[Ox]) return !1
        }
        return !0
      }
      cloneTo(xx) {
        this._keys.length !== xx._keys.length && (xx._keys = this._keys.slice(0));
        for (let Hx = 0; Hx < this._keys.length; Hx++) {
          const Ox = this._keys[Hx];
          xx[Ox] = this[Ox]
        }
      }
      reset() {
        for (const xx of this._keys) this._setDefaultValue(xx)
      }
      _setDefaultValue(xx) {
        const Hx = this._externalProperties?.[xx]?.type ?? typeof this[xx],
          Ox = this._externalProperties?.[xx]?.default;
        switch (Hx) {
          case "number":
            this[xx] = Ox ?? 0;
            break;
          case "string":
            this[xx] = Ox ?? "";
            break;
          default:
            this[xx] = Ox ?? !1
        }
      }
      toString() {
        let xx = "";
        for (let Hx = 0; Hx < this._keys.length; Hx++) {
          const Ox = this._keys[Hx],
            rx = this[Ox];
          switch (typeof rx) {
            case "number":
            case "string":
              xx += "#define " + Ox + " " + rx + "\n";
              break;
            default:
              rx && (xx += "#define " + Ox + "\n")
          }
        }
        return xx
      }
    }
  },
  43124: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      e: () => cx,
      h: () => hx
    });
    var rx, Kx = Ox(39428);

    function hx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const rx = Hx(xx);
      if (!Number.isInteger(rx) || rx < 0 || rx > Ox) throw new Error(`Invalid geometry object ID ${rx} for mesh "${xx.name}". Object IDs must be integers between 0 and 0x${Ox.toString(16).toUpperCase()}.`);
      return rx
    }

    function cx(xx, Hx) {
      const Ox = Hx(xx);
      if (!Number.isInteger(Ox) || Ox < 0 || Ox > 255 || 0 !== Ox && 0 === (63 & Ox)) throw new Error(`Invalid geometry mesh-blending tag ${Ox} for mesh "${xx.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return Ox
    }! function(xx) {
      xx[xx.Zero = 0] = "Zero", xx[xx.One = 1] = "One", xx[xx.MaxViewZ = 2] = "MaxViewZ", xx[xx.NoClear = 3] = "NoClear"
    }(rx || (rx = {}));
    class Jx {
      static CreateConfiguration(xx) {
        return Jx._Configurations[xx] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: Kx.b.Zero(),
          currentViewProjection: Kx.b.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, Jx._Configurations[xx]
      }
      static DeleteConfiguration(xx) {
        delete Jx._Configurations[xx]
      }
      static GetConfiguration(xx) {
        return Jx._Configurations[xx]
      }
      static _PrepareConfiguration(xx, Hx, Ox) {
        const rx = Jx._Configurations[xx];
        rx._attachments = Hx, rx._colorAttachments = Ox, rx._mrtCount = Hx.length;
        let Kx = "#define PREPASS\n";
        for (const hx of Jx.GeometryTextureDescriptions) {
          const xx = rx.defines[hx.defineIndex];
          void 0 !== xx && (Kx += `#define ${hx.define}\n#define ${hx.defineIndex} ${xx}\n`)
        }
        rx.objectIdIsRedFormat && (Kx += "#define PREPASS_OBJECT_ID_R8\n"), rx._defines = Kx + `#define SCENE_MRT_COUNT ${Hx.length}\n`
      }
      static _PrepareStringDefines(xx, Hx) {
        const Ox = Jx._Configurations[xx];
        return !!Ox?._defines && (Hx.push(Ox._defines), !0)
      }
      static _BindAttachmentsForEffect(xx, Hx) {
        const Ox = Jx._Configurations[xx.currentRenderPassId];
        return !Ox?._attachments || (xx.bindAttachments(Hx._multiTarget ? Ox._attachments : Ox._colorAttachments), Hx._multiTarget || void 0 !== Ox.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(xx) {
        const Hx = Jx._Configurations[xx.currentRenderPassId];
        Hx?._colorAttachments && xx.bindAttachments(Hx._colorAttachments)
      }
      static _BindColorAttachments(xx) {
        const Hx = Jx._Configurations[xx.currentRenderPassId];
        return !Hx?._colorAttachments || (xx.bindAttachments(Hx._colorAttachments), void 0 !== Hx.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(xx) {
        const Hx = Jx._Configurations[xx.currentRenderPassId];
        return !Hx?._colorAttachments || void 0 !== Hx.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(xx, Hx) {
        const Ox = Jx._Configurations[xx.currentRenderPassId];
        if (!Ox) return;
        const rx = xx.getAlphaMode(),
          Kx = void 0 === Ox.defines.PREPASS_COLOR_INDEX || 2 === rx || 1 === rx || 17 === rx;
        Hx.setFloat("geometryZeroAlphaDiscard", Kx ? 1 : 0)
      }
      static AddUniformsAndSamplers(xx, Hx) {
        xx.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(xx, Hx) {
        for (const Ox of Hx)
          if (Ox.YG)
            for (const Hx of Ox.YG) Hx._removeDrawWrapper(xx)
      }
      static PrepareDefines(xx, Hx, Ox) {
        if (!Ox._arePrePassDirty) return;
        const rx = Jx._Configurations[xx];
        if (!rx) return;
        Ox.PREPASS = !0;
        let Kx = 0;
        for (let hx = 0; hx < Jx.GeometryTextureDescriptions.length; hx++) {
          const xx = Jx.GeometryTextureDescriptions[hx],
            Hx = xx.define,
            cx = xx.defineIndex,
            tx = rx.defines[cx];
          void 0 !== tx ? (Ox[Hx] = !0, Ox[cx] = tx, Kx++) : (Ox[Hx] = !1, delete Ox[cx])
        }
        Ox.PREPASS_OBJECT_ID_R8 = rx.objectIdIsRedFormat, Ox.SCENE_MRT_COUNT = rx._mrtCount ?? Kx, Ox.BONES_VELOCITY_ENABLED = Hx.useBones && Hx.computeBonesUsingShaders && Hx.skeleton && !Hx.skeleton.isUsingTextureForMatrices && -1 === rx.excludedSkinnedMesh.indexOf(Hx)
      }
      static Bind(xx, Hx, Ox, rx, Kx) {
        const tx = Jx._Configurations[xx];
        if (!tx) return;
        const Sx = Ox.qL(),
          Dx = Sx.rj();
        if (tx.reverseCulling && Dx.setStateCullFaceType(Sx._mirroredCameraPosition ? Kx.cullBackFaces : !Kx.cullBackFaces), void 0 !== tx.defines.PREPASS_OBJECT_ID_INDEX) {
          const xx = tx.objectIdIsRedFormat ? 255 : 16777215;
          let rx = Ox.uniqueId;
          if (tx.objectIdProvider) rx = hx(Ox, tx.objectIdProvider, xx);
          else if (rx > xx) throw new Error(`Invalid geometry object ID ${rx} for mesh "${Ox.name}". Object IDs must be integers between 0 and 0x${xx.toString(16).toUpperCase()}.`);
          Hx.setFloat("objectId", rx)
        }
        if (void 0 !== tx.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const xx = tx.meshBlendTagProvider ? cx(Ox, tx.meshBlendTagProvider) : Ox.meshBlendingTag;
          Hx.setInt("meshBlendTag", xx)
        }
        if (void 0 !== tx.defines.PREPASS_VELOCITY_INDEX || void 0 !== tx.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const xx = tx._currentWorldMatrices ?? (tx._currentWorldMatrices = {}),
            Kx = tx._worldMatrixFrameIds ?? (tx._worldMatrixFrameIds = {});
          if (xx[Ox.uniqueId] || (xx[Ox.uniqueId] = rx.clone(), tx.previousWorldMatrices[Ox.uniqueId] = rx.clone()), Kx[Ox.uniqueId] !== Dx.frameId && (tx.previousWorldMatrices[Ox.uniqueId].xR(xx[Ox.uniqueId]), Kx[Ox.uniqueId] = Dx.frameId), xx[Ox.uniqueId].xR(rx), -1 === tx.lastUpdateFrameId ? (tx.lastUpdateFrameId = Dx.frameId, tx.previousViewProjection.xR(Sx.getTransformMatrix()), tx.currentViewProjection.xR(Sx.getTransformMatrix())) : tx.currentViewProjection.updateFlag !== Sx.getTransformMatrix().updateFlag ? (tx.lastUpdateFrameId = Dx.frameId, tx.previousViewProjection.xR(tx.currentViewProjection), tx.currentViewProjection.xR(Sx.getTransformMatrix())) : tx.lastUpdateFrameId !== Dx.frameId && (tx.lastUpdateFrameId = Dx.frameId, tx.previousViewProjection.xR(tx.currentViewProjection)), Hx.setMatrix("previousWorld", tx.previousWorldMatrices[Ox.uniqueId]), Hx.setMatrix("previousViewProjection", tx.previousViewProjection), Ox.useBones && Ox.computeBonesUsingShaders && Ox.skeleton) {
            const xx = Ox.skeleton;
            if (!xx.isUsingTextureForMatrices || -1 === Hx.getUniformIndex("boneTextureInfo")) {
              const rx = xx.getTransformMatrices(Ox);
              rx && (tx.previousBones[Ox.uniqueId] || (tx.previousBones[Ox.uniqueId] = rx.slice()), Hx.setMatrices("mPreviousBones", tx.previousBones[Ox.uniqueId]), tx.previousBones[Ox.uniqueId].set(rx))
            }
          }
        }
      }
    }
    Jx.GeometryTextureDescriptions = [{
      type: 0,
      name: "IrradianceLegacy",
      clearType: 0,
      define: "PREPASS_IRRADIANCE_LEGACY",
      defineIndex: "PREPASS_IRRADIANCE_LEGACY_INDEX"
    }, {
      type: 1,
      name: "WorldPosition",
      clearType: 0,
      define: "PREPASS_POSITION",
      defineIndex: "PREPASS_POSITION_INDEX"
    }, {
      type: 2,
      name: "Velocity",
      clearType: 0,
      define: "PREPASS_VELOCITY",
      defineIndex: "PREPASS_VELOCITY_INDEX"
    }, {
      type: 3,
      name: "Reflectivity",
      clearType: 0,
      define: "PREPASS_REFLECTIVITY",
      defineIndex: "PREPASS_REFLECTIVITY_INDEX"
    }, {
      type: 5,
      name: "ViewDepth",
      clearType: 2,
      define: "PREPASS_DEPTH",
      defineIndex: "PREPASS_DEPTH_INDEX"
    }, {
      type: 6,
      name: "ViewNormal",
      clearType: 0,
      define: "PREPASS_NORMAL",
      defineIndex: "PREPASS_NORMAL_INDEX"
    }, {
      type: 7,
      name: "AlbedoSqrt",
      clearType: 0,
      define: "PREPASS_ALBEDO_SQRT",
      defineIndex: "PREPASS_ALBEDO_SQRT_INDEX"
    }, {
      type: 8,
      name: "WorldNormal",
      clearType: 0,
      define: "PREPASS_WORLD_NORMAL",
      defineIndex: "PREPASS_WORLD_NORMAL_INDEX"
    }, {
      type: 9,
      name: "LocalPosition",
      clearType: 0,
      define: "PREPASS_LOCAL_POSITION",
      defineIndex: "PREPASS_LOCAL_POSITION_INDEX"
    }, {
      type: 10,
      name: "ScreenDepth",
      clearType: 1,
      define: "PREPASS_SCREENSPACE_DEPTH",
      defineIndex: "PREPASS_SCREENSPACE_DEPTH_INDEX"
    }, {
      type: 11,
      name: "LinearVelocity",
      clearType: 0,
      define: "PREPASS_VELOCITY_LINEAR",
      defineIndex: "PREPASS_VELOCITY_LINEAR_INDEX"
    }, {
      type: 12,
      name: "Albedo",
      clearType: 0,
      define: "PREPASS_ALBEDO",
      defineIndex: "PREPASS_ALBEDO_INDEX"
    }, {
      type: 13,
      name: "NormalizedViewDepth",
      clearType: 1,
      define: "PREPASS_NORMALIZED_VIEW_DEPTH",
      defineIndex: "PREPASS_NORMALIZED_VIEW_DEPTH_INDEX"
    }, {
      type: 4,
      name: "Color",
      clearType: 3,
      define: "PREPASS_COLOR",
      defineIndex: "PREPASS_COLOR_INDEX"
    }, {
      type: 14,
      name: "Irradiance",
      clearType: 0,
      define: "PREPASS_IRRADIANCE",
      defineIndex: "PREPASS_IRRADIANCE_INDEX"
    }, {
      type: 15,
      name: "ObjectId",
      clearType: 0,
      define: "PREPASS_OBJECT_ID",
      defineIndex: "PREPASS_OBJECT_ID_INDEX"
    }, {
      type: 16,
      name: "MeshBlendTag",
      clearType: 0,
      define: "PREPASS_MESH_BLEND_TAG",
      defineIndex: "PREPASS_MESH_BLEND_TAG_INDEX"
    }], Jx._Configurations = {}
  },
  43108: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ix,
      g: () => Ix
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(42602),
      cx = Ox(42569);
    const Jx = new RegExp("^([gimus]+)!");
    class tx {
      constructor(xx) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = xx, this._scene = xx.qL(), this._engine = this._scene.rj()
      }
      _addPlugin(xx) {
        for (let rx = 0; rx < this._plugins.length; ++rx)
          if (this._plugins[rx].name === xx.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !xx.isCompatible(this._material.shaderLanguage)) throw `The plugin "${xx.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const Hx = xx.getClassName();
        tx._MaterialPluginClassToMainDefine[Hx] || (tx._MaterialPluginClassToMainDefine[Hx] = "MATERIALPLUGIN_" + ++tx._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (xx, Hx) => this._handlePluginEvent(xx, Hx), this._plugins.push(xx), this._plugins.sort(((xx, Hx) => xx.priority - Hx.priority)), this._codeInjectionPoints = {};
        const Ox = {};
        Ox[tx._MaterialPluginClassToMainDefine[Hx]] = {
          type: "boolean",
          default: !0
        };
        for (const rx of this._plugins) rx.collectDefines(Ox), this._collectPointNames("vertex", rx.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", rx.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = Ox, !0
      }
      _activatePlugin(xx) {
        -1 === this._activePlugins.indexOf(xx) && (this._activePlugins.push(xx), this._activePlugins.sort(((xx, Hx) => xx.priority - Hx.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), xx.registerForExtraEvents && (this._activePluginsForExtraEvents.push(xx), this._activePluginsForExtraEvents.sort(((xx, Hx) => xx.priority - Hx.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(xx) {
        for (let Hx = 0; Hx < this._plugins.length; ++Hx)
          if (this._plugins[Hx].name === xx) return this._plugins[Hx];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(xx) {
        let Hx = !0;
        for (const Ox of this._activePlugins) Hx = Hx && Ox.isReadyForSubMesh(xx.defines, this._scene, this._engine, xx.subMesh);
        xx.isReadyForSubMesh = Hx
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(xx) {
        for (const Hx of this._activePlugins) Hx.prepareDefinesBeforeAttributes(xx.defines, this._scene, xx.mesh)
      }
      _handlePluginEventPrepareDefines(xx) {
        for (const Hx of this._activePlugins) Hx.prepareDefines(xx.defines, this._scene, xx.mesh)
      }
      _handlePluginEventHardBindForSubMesh(xx) {
        for (const Hx of this._activePluginsForExtraEvents) Hx.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, xx.subMesh)
      }
      _handlePluginEventBindForSubMesh(xx) {
        for (const Hx of this._activePlugins) Hx.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, xx.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(xx) {
        let Hx = !1;
        for (const Ox of this._activePluginsForExtraEvents)
          if (Hx = Ox.hasRenderTargetTextures(), Hx) break;
        xx.hasRenderTargetTextures = Hx
      }
      _handlePluginEventFillRenderTargetTextures(xx) {
        for (const Hx of this._activePluginsForExtraEvents) Hx.fillRenderTargetTextures(xx.renderTargets)
      }
      _handlePluginEvent(xx, Hx) {
        switch (xx) {
          case 512: {
            const xx = Hx;
            for (const Hx of this._activePlugins) Hx.getActiveTextures(xx.activeTextures);
            break
          }
          case 256: {
            const xx = Hx;
            for (const Hx of this._activePlugins) Hx.getAnimatables(xx.animatables);
            break
          }
          case 1024: {
            const xx = Hx;
            let Ox = !1;
            for (const Hx of this._activePlugins)
              if (Ox = Hx.hasTexture(xx.texture), Ox) break;
            xx.hasTexture = Ox;
            break
          }
          case 2: {
            const xx = Hx;
            for (const Hx of this._plugins) Hx.dispose(xx.forceDisposeTextures);
            break
          }
          case 4:
            Hx.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const xx = Hx;
            for (const Hx of this._activePlugins) xx.fallbackRank = Hx.addFallbacks(xx.defines, xx.fallbacks, xx.fallbackRank), Hx.getAttributes(xx.attributes, this._scene, xx.mesh);
            this._uniformList.length > 0 && xx.uniforms.push(...this._uniformList), this._samplerList.length > 0 && xx.samplers.push(...this._samplerList), this._uboList.length > 0 && xx.uniformBuffersNames.push(...this._uboList), xx.customCode = this._injectCustomCode(xx, xx.customCode);
            break
          }
          case 8: {
            const xx = Hx;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const Ox = 1 === this._material.shaderLanguage;
            for (const Hx of this._plugins) {
              const rx = Hx.getUniforms(this._material.shaderLanguage);
              if (rx) {
                if (rx.ubo)
                  for (const Hx of rx.ubo) {
                    if (Hx.size && Hx.type) {
                      const rx = Hx.arraySize ?? 0;
                      if (xx.ubo.addUniform(Hx.name, Hx.size, rx), Ox) {
                        let xx;
                        switch (Hx.type) {
                          case "mat4":
                            xx = "mat4x4f";
                            break;
                          case "float":
                            xx = "f32";
                            break;
                          default:
                            xx = `${Hx.type}f`
                        }
                        this._uboDeclaration += rx > 0 ? `uniform ${Hx.name}: array<${xx}, ${rx}>;\n` : `uniform ${Hx.name}: ${xx};\n`
                      } else this._uboDeclaration += `${Hx.type} ${Hx.name}${rx>0?`[${rx}]`:""};\n`
                    }
                    this._uniformList.push(Hx.name)
                  }
                rx.vertex && (this._vertexDeclaration += rx.vertex + "\n"), rx.fragment && (this._fragmentDeclaration += rx.fragment + "\n"), rx.externalUniforms && this._uniformList.push(...rx.externalUniforms)
              }
              Hx.getSamplers(this._samplerList), Hx.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(xx, Hx) {
        if (Hx)
          for (const Ox in Hx) this._codeInjectionPoints[xx] || (this._codeInjectionPoints[xx] = {}), this._codeInjectionPoints[xx][Ox] = !0
      }
      _injectCustomCode(xx, Hx) {
        return (Ox, rx) => {
          Hx && (rx = Hx(Ox, rx)), this._uboDeclaration && (rx = rx.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (rx = rx.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (rx = rx.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const Kx = this._codeInjectionPoints?.[Ox];
          if (!Kx) return rx;
          let tx = null;
          for (let Hx in Kx) {
            let Kx = "";
            for (const rx of this._activePlugins) {
              const Jx = this._material.shaderLanguage;
              let Sx = rx.getCustomCode(Ox, Jx)?.[Hx];
              Sx && (rx.resolveIncludes && (null === tx && (tx = {
                defines: [],
                indexParameters: xx.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: cx.d.GetShadersRepository(Jx),
                includesShadersStore: cx.d.GetIncludesShadersStore(Jx),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                hhx: this._engine.hhx,
                processCodeAfterIncludes: void 0
              }), tx.isFragment = "fragment" === Ox, (0, hx.i)(Sx, tx, (xx => Sx = xx))), Kx += Sx + "\n")
            }
            if (Kx.length > 0)
              if ("!" === Hx.charAt(0)) {
                Hx = Hx.substring(1);
                let xx = "g";
                if ("!" === Hx.charAt(0)) xx = "", Hx = Hx.substring(1);
                else {
                  const Ox = Jx.exec(Hx);
                  Ox && Ox.length >= 2 && (xx = Ox[1], Hx = Hx.substring(xx.length + 1))
                }
                xx.indexOf("g") < 0 && (xx += "g");
                const Ox = new RegExp(Hx, xx);
                let hx = Ox.exec(rx);
                for (; null !== hx;) {
                  const {
                    index: xx
                  } = hx, Hx = Sx(Kx, hx);
                  rx = rx.substring(0, xx) + Hx + rx.substring(xx + hx[0].length), Ox.lastIndex = xx + Hx.length, hx = Ox.exec(rx)
                }
              } else {
                const xx = "#define " + Hx;
                rx = rx.replace(xx, "\n" + Kx + "\n" + xx)
              }
          }
          return rx
        }
      }
    }
    tx._MaterialPluginClassToMainDefine = {}, tx._MaterialPluginCounter = 0;

    function Sx(xx, Hx) {
      return xx.replace(/\$(\d+)/g, ((xx, Ox) => {
        const rx = Number(Ox);
        return rx < Hx.length ? Hx[rx] : ""
      }))
    }
    var Dx = Ox(42758),
      ox = Ox(39478);
    let ix = (() => {
        var xx;
        let Hx, Ox, hx, cx, Jx = [],
          Sx = [],
          ox = [],
          ix = [],
          Xx = [],
          Ix = [],
          jx = [],
          Nx = [];
        return xx = class {
          isCompatible(xx) {
            return 0 === xx
          }
          _enable(xx) {
            xx && this._pluginManager._activatePlugin(this)
          }
          constructor(xx, Hx, Ox, Kx) {
            let hx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              cx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              Dx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, rx.k)(this, Jx, void 0), this.priority = ((0, rx.k)(this, Sx), (0, rx.k)(this, ox, 500)), this.resolveIncludes = ((0, rx.k)(this, ix), (0, rx.k)(this, Xx, !1)), this.registerForExtraEvents = ((0, rx.k)(this, Ix), (0, rx.k)(this, jx, !1)), this.doNotSerialize = ((0, rx.k)(this, Nx), !1), this._material = xx, this.name = Hx, this.priority = Ox, this.resolveIncludes = Dx, xx.pluginManager || (xx.pluginManager = new tx(xx), xx.gL.add((() => {
              xx.pluginManager = void 0
            }))), this._pluginDefineNames = Kx, this._pluginManager = xx.pluginManager, hx && this._pluginManager._addPlugin(this), cx && this._enable(!0), this.markAllDefinesAsDirty = xx._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(xx, Hx, Ox, rx) {
            return !0
          }
          hardBindForSubMesh(xx, Hx, Ox, rx) {}
          bindForSubMesh(xx, Hx, Ox, rx) {}
          dispose(xx) {}
          getCustomCode(xx) {
            return null
          }
          collectDefines(xx) {
            if (this._pluginDefineNames)
              for (const Hx of Object.keys(this._pluginDefineNames)) {
                if ("_" === Hx[0]) continue;
                const Ox = typeof this._pluginDefineNames[Hx];
                xx[Hx] = {
                  type: "number" === Ox ? "number" : "string" === Ox ? "string" : "boolean" === Ox ? "boolean" : "object",
                  default: this._pluginDefineNames[Hx]
                }
              }
          }
          prepareDefinesBeforeAttributes(xx, Hx, Ox) {}
          prepareDefines(xx, Hx, Ox) {}
          hasTexture(xx) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(xx) {}
          getActiveTextures(xx) {}
          getAnimatables(xx) {}
          addFallbacks(xx, Hx, Ox) {
            return Ox
          }
          getSamplers(xx) {}
          getAttributes(xx, Hx, Ox) {}
          getUniformBuffersNames(xx) {}
          getUniforms() {
            return {}
          }
          copyTo(xx) {
            Dx.c.Clone((() => xx), this)
          }
          serialize() {
            return Dx.c.Serialize(this)
          }
          parse(xx, Hx, Ox) {
            Dx.c.Parse((() => this), xx, Hx, Ox)
          }
        }, (() => {
          const tx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], hx = [(0, Kx.L)()], cx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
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
            metadata: tx
          }, Jx, Sx), (0, rx.h)(null, null, Ox, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: xx => "priority" in xx,
              get: xx => xx.priority,
              set: (xx, Hx) => {
                xx.priority = Hx
              }
            },
            metadata: tx
          }, ox, ix), (0, rx.h)(null, null, hx, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: xx => "resolveIncludes" in xx,
              get: xx => xx.resolveIncludes,
              set: (xx, Hx) => {
                xx.resolveIncludes = Hx
              }
            },
            metadata: tx
          }, Xx, Ix), (0, rx.h)(null, null, cx, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: xx => "registerForExtraEvents" in xx,
              get: xx => xx.registerForExtraEvents,
              set: (xx, Hx) => {
                xx.registerForExtraEvents = Hx
              }
            },
            metadata: tx
          }, jx, Nx), tx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: tx
          })
        })(), xx
      })(),
      Xx = !1;

    function Ix() {
      Xx || (Xx = !0, (0, ox.f)("BABYLON.MaterialPluginBase", ix))
    }
  },
  43029: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx
    });
    class rx {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(xx) {
        xx.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(xx) {}
      bindForSubMesh(xx, Hx, Ox, rx, Kx) {
        if (Hx.prePassRenderer && Hx.prePassRenderer.enabled && Hx.prePassRenderer.currentRTisSceneRT && (-1 !== Hx.prePassRenderer.getIndex(2) || -1 !== Hx.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[Ox.uniqueId] || (this.previousWorldMatrices[Ox.uniqueId] = rx.clone()), this.previousViewProjection || (this.previousViewProjection = Hx.getTransformMatrix().clone(), this.currentViewProjection = Hx.getTransformMatrix().clone());
          const Kx = Hx.rj();
          this.currentViewProjection.updateFlag !== Hx.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = Kx.frameId, this.previousViewProjection.xR(this.currentViewProjection), this.currentViewProjection.xR(Hx.getTransformMatrix())) : this._lastUpdateFrameId !== Kx.frameId && (this._lastUpdateFrameId = Kx.frameId, this.previousViewProjection.xR(this.currentViewProjection)), xx.setMatrix("previousWorld", this.previousWorldMatrices[Ox.uniqueId]), xx.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[Ox.uniqueId] = rx.clone()
        }
      }
    }
  },
  43135: (xx, Hx, Ox) => {
    function rx(xx) {
      return class extends xx {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    Ox.d(Hx, {
      c: () => rx
    })
  },
  43021: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      StandardMaterial: () => rx.e
    });
    var rx = Ox(43026);
    (0, rx.d)()
  },
  43026: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => lx,
      e: () => sx
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(42867),
      cx = Ox(42849),
      Jx = Ox(39555),
      tx = Ox(42912),
      Sx = Ox(43029),
      Dx = Ox(43032),
      ox = Ox(42876),
      ix = Ox(43039),
      Xx = Ox(43036),
      Ix = Ox(43093),
      jx = Ox(43087),
      Nx = Ox(43098),
      Ax = Ox(43101),
      fx = Ox(43085),
      Tx = Ox(43113),
      ax = Ox(43083),
      Px = Ox(42758),
      zx = Ox(43117),
      Wx = Ox(43124),
      Yx = Ox(43127),
      Fx = Ox(43135),
      ux = Ox(43144),
      dx = Ox(39478),
      Gx = Ox(42595);
    const bx = {
      effect: null,
      subMesh: null
    };
    class Mx extends((0, Fx.c)((0, Yx.e)(Xx.b))) {}
    class Qx extends((0, Dx.d)(Mx)) {
      constructor(xx) {
        super(xx), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class mx extends((0, ux.b)(Ix.d)) {}
    let sx = (() => {
        var xx, Hx, Dx, Xx, Yx, Fx, ux, dx, Gx, Mx, sx, nx, lx, ex, px, Ex, Rx, Ux, qx, Lx, Vx, wx, Bx, Zx, gx, Cx, kx, yx, vx, xH, HH, OH, rH;
        let KH, hH, cH, JH, tH, SH, DH, oH, iH, XH, IH, jH, NH, AH, fH, TH, aH, PH, zH, WH, YH, FH, uH, dH, GH, bH, MH, QH, mH, sH, nH, lH, eH, pH, EH, RH, UH, qH, LH, VH, wH, BH, ZH, gH, CH, kH, yH, vH, xO, HO, OO, rO, KO, hO, cO, JO, tO, SO, DO, oO, iO, XO, IO, jO, NO, AO, fO, TO, aO, PO, zO, WO, YO, FO = mx,
          uO = [],
          dO = [],
          GO = [],
          bO = [],
          MO = [],
          QO = [],
          mO = [],
          sO = [],
          nO = [],
          lO = [],
          eO = [],
          pO = [],
          EO = [],
          RO = [],
          UO = [],
          qO = [],
          LO = [],
          VO = [],
          wO = [],
          BO = [],
          ZO = [],
          gO = [],
          CO = [],
          kO = [],
          yO = [],
          vO = [],
          xr = [],
          Hr = [],
          Or = [],
          rr = [],
          Kr = [],
          hr = [],
          cr = [],
          Jr = [],
          tr = [],
          Sr = [],
          Dr = [],
          or = [],
          ir = [],
          Xr = [],
          Ir = [],
          jr = [],
          Nr = [],
          Ar = [],
          fr = [],
          Tr = [],
          ar = [],
          Pr = [],
          zr = [],
          Wr = [],
          Yr = [],
          Fr = [],
          ur = [],
          dr = [],
          Gr = [],
          br = [],
          Mr = [],
          Qr = [],
          mr = [],
          sr = [],
          nr = [],
          lr = [],
          er = [],
          pr = [],
          Er = [],
          Rr = [],
          Ur = [],
          qr = [],
          Lr = [],
          Vr = [],
          wr = [],
          Br = [],
          Zr = [],
          gr = [],
          Cr = [],
          kr = [],
          yr = [],
          vr = [],
          xK = [],
          HK = [],
          OK = [],
          rK = [],
          KK = [],
          hK = [],
          cK = [],
          JK = [],
          tK = [],
          SK = [],
          DK = [],
          oK = [],
          iK = [],
          XK = [],
          IK = [],
          jK = [],
          NK = [],
          AK = [],
          fK = [],
          TK = [],
          aK = [],
          PK = [],
          zK = [],
          WK = [],
          YK = [],
          FK = [],
          uK = [],
          dK = [],
          GK = [],
          bK = [],
          MK = [],
          QK = [],
          mK = [],
          sK = [],
          nK = [],
          lK = [],
          eK = [],
          pK = [],
          EK = [],
          RK = [],
          UK = [],
          qK = [],
          LK = [],
          VK = [],
          wK = [],
          BK = [],
          ZK = [],
          gK = [],
          CK = [],
          kK = [],
          yK = [],
          vK = [],
          xh = [],
          Hh = [],
          Oh = [],
          rh = [],
          Kh = [],
          hh = [],
          ch = [],
          Jh = [],
          th = [],
          Sh = [],
          Dh = [],
          oh = [],
          ih = [],
          Xh = [],
          Ih = [],
          jh = [];
        return xx = class extends FO {
          get diffuseTexture() {
            return (0, rx.d)(this, Hx, "f")
          }
          set diffuseTexture(xx) {
            (0, rx.e)(this, Hx, xx, "f")
          }
          get ambientTexture() {
            return (0, rx.d)(this, Dx, "f")
          }
          set ambientTexture(xx) {
            (0, rx.e)(this, Dx, xx, "f")
          }
          get opacityTexture() {
            return (0, rx.d)(this, Xx, "f")
          }
          set opacityTexture(xx) {
            (0, rx.e)(this, Xx, xx, "f")
          }
          get reflectionTexture() {
            return (0, rx.d)(this, Yx, "f")
          }
          set reflectionTexture(xx) {
            (0, rx.e)(this, Yx, xx, "f")
          }
          get emissiveTexture() {
            return (0, rx.d)(this, Fx, "f")
          }
          set emissiveTexture(xx) {
            (0, rx.e)(this, Fx, xx, "f")
          }
          get specularTexture() {
            return (0, rx.d)(this, ux, "f")
          }
          set specularTexture(xx) {
            (0, rx.e)(this, ux, xx, "f")
          }
          get bumpTexture() {
            return (0, rx.d)(this, dx, "f")
          }
          set bumpTexture(xx) {
            (0, rx.e)(this, dx, xx, "f")
          }
          get lightmapTexture() {
            return (0, rx.d)(this, Gx, "f")
          }
          set lightmapTexture(xx) {
            (0, rx.e)(this, Gx, xx, "f")
          }
          get refractionTexture() {
            return (0, rx.d)(this, Mx, "f")
          }
          set refractionTexture(xx) {
            (0, rx.e)(this, Mx, xx, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, rx.d)(this, sx, "f")
          }
          set useAlphaFromDiffuseTexture(xx) {
            (0, rx.e)(this, sx, xx, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, rx.d)(this, nx, "f")
          }
          set useEmissiveAsIllumination(xx) {
            (0, rx.e)(this, nx, xx, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, rx.d)(this, lx, "f")
          }
          set linkEmissiveWithDiffuse(xx) {
            (0, rx.e)(this, lx, xx, "f")
          }
          get useSpecularOverAlpha() {
            return (0, rx.d)(this, ex, "f")
          }
          set useSpecularOverAlpha(xx) {
            (0, rx.e)(this, ex, xx, "f")
          }
          get useReflectionOverAlpha() {
            return (0, rx.d)(this, px, "f")
          }
          set useReflectionOverAlpha(xx) {
            (0, rx.e)(this, px, xx, "f")
          }
          get disableLighting() {
            return (0, rx.d)(this, Ex, "f")
          }
          set disableLighting(xx) {
            (0, rx.e)(this, Ex, xx, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, rx.d)(this, Rx, "f")
          }
          set useObjectSpaceNormalMap(xx) {
            (0, rx.e)(this, Rx, xx, "f")
          }
          get useParallax() {
            return (0, rx.d)(this, Ux, "f")
          }
          set useParallax(xx) {
            (0, rx.e)(this, Ux, xx, "f")
          }
          get useParallaxOcclusion() {
            return (0, rx.d)(this, qx, "f")
          }
          set useParallaxOcclusion(xx) {
            (0, rx.e)(this, qx, xx, "f")
          }
          get roughness() {
            return (0, rx.d)(this, Lx, "f")
          }
          set roughness(xx) {
            (0, rx.e)(this, Lx, xx, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, rx.d)(this, Vx, "f")
          }
          set useLightmapAsShadowmap(xx) {
            (0, rx.e)(this, Vx, xx, "f")
          }
          get diffuseFresnelParameters() {
            return (0, rx.d)(this, wx, "f")
          }
          set diffuseFresnelParameters(xx) {
            (0, rx.e)(this, wx, xx, "f")
          }
          get opacityFresnelParameters() {
            return (0, rx.d)(this, Bx, "f")
          }
          set opacityFresnelParameters(xx) {
            (0, rx.e)(this, Bx, xx, "f")
          }
          get reflectionFresnelParameters() {
            return (0, rx.d)(this, Zx, "f")
          }
          set reflectionFresnelParameters(xx) {
            (0, rx.e)(this, Zx, xx, "f")
          }
          get refractionFresnelParameters() {
            return (0, rx.d)(this, gx, "f")
          }
          set refractionFresnelParameters(xx) {
            (0, rx.e)(this, gx, xx, "f")
          }
          get emissiveFresnelParameters() {
            return (0, rx.d)(this, Cx, "f")
          }
          set emissiveFresnelParameters(xx) {
            (0, rx.e)(this, Cx, xx, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, rx.d)(this, kx, "f")
          }
          set useReflectionFresnelFromSpecular(xx) {
            (0, rx.e)(this, kx, xx, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, rx.d)(this, yx, "f")
          }
          set useGlossinessFromSpecularMapAlpha(xx) {
            (0, rx.e)(this, yx, xx, "f")
          }
          get maxSimultaneousLights() {
            return (0, rx.d)(this, vx, "f")
          }
          set maxSimultaneousLights(xx) {
            (0, rx.e)(this, vx, xx, "f")
          }
          get invertNormalMapX() {
            return (0, rx.d)(this, xH, "f")
          }
          set invertNormalMapX(xx) {
            (0, rx.e)(this, xH, xx, "f")
          }
          get invertNormalMapY() {
            return (0, rx.d)(this, HH, "f")
          }
          set invertNormalMapY(xx) {
            (0, rx.e)(this, HH, xx, "f")
          }
          get twoSidedLighting() {
            return (0, rx.d)(this, OH, "f")
          }
          set twoSidedLighting(xx) {
            (0, rx.e)(this, OH, xx, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, rx.d)(this, rH, "f")
          }
          set applyDecalMapAfterDetailMap(xx) {
            (0, rx.e)(this, rH, xx, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(Ox, Kx) {
            super(Ox, Kx, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || xx.ForceGLSL), this._diffuseTexture = (0, rx.k)(this, uO, null), Hx.set(this, ((0, rx.k)(this, dO), (0, rx.k)(this, GO, void 0))), this._ambientTexture = ((0, rx.k)(this, bO), (0, rx.k)(this, MO, null)), Dx.set(this, ((0, rx.k)(this, QO), (0, rx.k)(this, mO, void 0))), this._opacityTexture = ((0, rx.k)(this, sO), (0, rx.k)(this, nO, null)), Xx.set(this, ((0, rx.k)(this, lO), (0, rx.k)(this, eO, void 0))), this._reflectionTexture = ((0, rx.k)(this, pO), (0, rx.k)(this, EO, null)), Yx.set(this, ((0, rx.k)(this, RO), (0, rx.k)(this, UO, void 0))), this._emissiveTexture = ((0, rx.k)(this, qO), (0, rx.k)(this, LO, null)), Fx.set(this, ((0, rx.k)(this, VO), (0, rx.k)(this, wO, void 0))), this._specularTexture = ((0, rx.k)(this, BO), (0, rx.k)(this, ZO, null)), ux.set(this, ((0, rx.k)(this, gO), (0, rx.k)(this, CO, void 0))), this._bumpTexture = ((0, rx.k)(this, kO), (0, rx.k)(this, yO, null)), dx.set(this, ((0, rx.k)(this, vO), (0, rx.k)(this, xr, void 0))), this._lightmapTexture = ((0, rx.k)(this, Hr), (0, rx.k)(this, Or, null)), Gx.set(this, ((0, rx.k)(this, rr), (0, rx.k)(this, Kr, void 0))), this._refractionTexture = ((0, rx.k)(this, hr), (0, rx.k)(this, cr, null)), Mx.set(this, ((0, rx.k)(this, Jr), (0, rx.k)(this, tr, void 0))), this.ambientColor = ((0, rx.k)(this, Sr), (0, rx.k)(this, Dr, new Jx.e(0, 0, 0))), this.diffuseColor = ((0, rx.k)(this, or), (0, rx.k)(this, ir, new Jx.e(1, 1, 1))), this.specularColor = ((0, rx.k)(this, Xr), (0, rx.k)(this, Ir, new Jx.e(1, 1, 1))), this.emissiveColor = ((0, rx.k)(this, jr), (0, rx.k)(this, Nr, new Jx.e(0, 0, 0))), this.specularPower = ((0, rx.k)(this, Ar), (0, rx.k)(this, fr, 64)), this._useAlphaFromDiffuseTexture = ((0, rx.k)(this, Tr), (0, rx.k)(this, ar, !1)), sx.set(this, ((0, rx.k)(this, Pr), (0, rx.k)(this, zr, void 0))), this._useEmissiveAsIllumination = ((0, rx.k)(this, Wr), (0, rx.k)(this, Yr, !1)), nx.set(this, ((0, rx.k)(this, Fr), (0, rx.k)(this, ur, void 0))), this._linkEmissiveWithDiffuse = ((0, rx.k)(this, dr), (0, rx.k)(this, Gr, !1)), lx.set(this, ((0, rx.k)(this, br), (0, rx.k)(this, Mr, void 0))), this._useSpecularOverAlpha = ((0, rx.k)(this, Qr), (0, rx.k)(this, mr, !1)), ex.set(this, ((0, rx.k)(this, sr), (0, rx.k)(this, nr, void 0))), this._useReflectionOverAlpha = ((0, rx.k)(this, lr), (0, rx.k)(this, er, !1)), px.set(this, ((0, rx.k)(this, pr), (0, rx.k)(this, Er, void 0))), this._disableLighting = ((0, rx.k)(this, Rr), (0, rx.k)(this, Ur, !1)), Ex.set(this, ((0, rx.k)(this, qr), (0, rx.k)(this, Lr, void 0))), this._useObjectSpaceNormalMap = ((0, rx.k)(this, Vr), (0, rx.k)(this, wr, !1)), Rx.set(this, ((0, rx.k)(this, Br), (0, rx.k)(this, Zr, void 0))), this._useParallax = ((0, rx.k)(this, gr), (0, rx.k)(this, Cr, !1)), Ux.set(this, ((0, rx.k)(this, kr), (0, rx.k)(this, yr, void 0))), this._useParallaxOcclusion = ((0, rx.k)(this, vr), (0, rx.k)(this, xK, !1)), qx.set(this, ((0, rx.k)(this, HK), (0, rx.k)(this, OK, void 0))), this.parallaxScaleBias = ((0, rx.k)(this, rK), (0, rx.k)(this, KK, .05)), this._roughness = ((0, rx.k)(this, hK), (0, rx.k)(this, cK, 0)), Lx.set(this, ((0, rx.k)(this, JK), (0, rx.k)(this, tK, void 0))), this.indexOfRefraction = ((0, rx.k)(this, SK), (0, rx.k)(this, DK, .98)), this.invertRefractionY = ((0, rx.k)(this, oK), (0, rx.k)(this, iK, !0)), this.alphaCutOff = ((0, rx.k)(this, XK), (0, rx.k)(this, IK, .4)), this._useLightmapAsShadowmap = ((0, rx.k)(this, jK), (0, rx.k)(this, NK, !1)), Vx.set(this, ((0, rx.k)(this, AK), (0, rx.k)(this, fK, void 0))), this._diffuseFresnelParameters = ((0, rx.k)(this, TK), (0, rx.k)(this, aK, void 0)), wx.set(this, ((0, rx.k)(this, PK), (0, rx.k)(this, zK, void 0))), this._opacityFresnelParameters = ((0, rx.k)(this, WK), (0, rx.k)(this, YK, void 0)), Bx.set(this, ((0, rx.k)(this, FK), (0, rx.k)(this, uK, void 0))), this._reflectionFresnelParameters = ((0, rx.k)(this, dK), (0, rx.k)(this, GK, void 0)), Zx.set(this, ((0, rx.k)(this, bK), (0, rx.k)(this, MK, void 0))), this._refractionFresnelParameters = ((0, rx.k)(this, QK), (0, rx.k)(this, mK, void 0)), gx.set(this, ((0, rx.k)(this, sK), (0, rx.k)(this, nK, void 0))), this._emissiveFresnelParameters = ((0, rx.k)(this, lK), (0, rx.k)(this, eK, void 0)), Cx.set(this, ((0, rx.k)(this, pK), (0, rx.k)(this, EK, void 0))), this._useReflectionFresnelFromSpecular = ((0, rx.k)(this, RK), (0, rx.k)(this, UK, !1)), kx.set(this, ((0, rx.k)(this, qK), (0, rx.k)(this, LK, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, rx.k)(this, VK), (0, rx.k)(this, wK, !1)), yx.set(this, ((0, rx.k)(this, BK), (0, rx.k)(this, ZK, void 0))), this._maxSimultaneousLights = ((0, rx.k)(this, gK), (0, rx.k)(this, CK, 4)), vx.set(this, ((0, rx.k)(this, kK), (0, rx.k)(this, yK, void 0))), this._invertNormalMapX = ((0, rx.k)(this, vK), (0, rx.k)(this, xh, !1)), xH.set(this, ((0, rx.k)(this, Hh), (0, rx.k)(this, Oh, void 0))), this._invertNormalMapY = ((0, rx.k)(this, rh), (0, rx.k)(this, Kh, !1)), HH.set(this, ((0, rx.k)(this, hh), (0, rx.k)(this, ch, void 0))), this._twoSidedLighting = ((0, rx.k)(this, Jh), (0, rx.k)(this, th, !1)), OH.set(this, ((0, rx.k)(this, Sh), (0, rx.k)(this, Dh, void 0))), this._applyDecalMapAfterDetailMap = ((0, rx.k)(this, oh), (0, rx.k)(this, ih, !1)), rH.set(this, ((0, rx.k)(this, Xh), (0, rx.k)(this, Ih, void 0))), this._vertexPullingMetadata = ((0, rx.k)(this, jh), null), this._renderTargets = new hx.i(16), this._globalAmbientColor = new Jx.e(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new Ax.e(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new Sx.c, this.getRenderTargetTextures = () => (this._renderTargets.reset(), xx.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), xx.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(xx.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(xx.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === ix.b.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== ix.b.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(Hx, Ox) {
            let rx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const Kx = Ox._drawWrapper;
            if (Kx.effect && this.isFrozen && Kx._wasPreviouslyReady && Kx._wasPreviouslyUsingInstances === rx) return !0;
            Ox.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Ox.materialDefines = new Qx(this._eventInfo.defineNames));
            const hx = this.qL(),
              cx = Ox.materialDefines;
            if (this._isReadyForSubMesh(Ox)) return !0;
            const Jx = hx.rj();
            if (cx._needNormals = (0, ax.bb)(hx, Hx, cx, !0, this._maxSimultaneousLights, this._disableLighting), !(0, ax.c)(hx, Hx, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, ax.ib)(hx, cx);
            const Dx = this.needAlphaBlendingForMesh(Hx) && this.qL().useOrderIndependentTransparency;
            if ((0, ax.ob)(hx, cx, this.canRenderToMRT && !Dx), (0, ax.lb)(hx, cx, Dx), Wx.c.PrepareDefines(Jx.currentRenderPassId, Hx, cx), cx._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, cx._needUVs = !1;
              for (let xx = 1; xx <= 6; ++xx) cx["MAINUV" + xx] = !1;
              if (hx.texturesEnabled) {
                if (cx.DIFFUSEDIRECTUV = 0, cx.BUMPDIRECTUV = 0, cx.AMBIENTDIRECTUV = 0, cx.OPACITYDIRECTUV = 0, cx.EMISSIVEDIRECTUV = 0, cx.SPECULARDIRECTUV = 0, cx.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && xx.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, ax.db)(this._diffuseTexture, cx, "DIFFUSE")
                } else cx.DIFFUSE = !1;
                if (this._ambientTexture && xx.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, ax.db)(this._ambientTexture, cx, "AMBIENT")
                } else cx.AMBIENT = !1;
                if (this._opacityTexture && xx.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, ax.db)(this._opacityTexture, cx, "OPACITY"), cx.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else cx.OPACITY = !1;
                if (this._reflectionTexture && xx.ReflectionTextureEnabled ? (cx.ROUGHNESS = this._roughness > 0, cx.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (cx.ROUGHNESS = !1, cx.REFLECTIONOVERALPHA = !1), !(0, ax.Z)(hx, this._reflectionTexture, cx)) return !1;
                if (this._emissiveTexture && xx.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, ax.db)(this._emissiveTexture, cx, "EMISSIVE")
                } else cx.EMISSIVE = !1;
                if (this._lightmapTexture && xx.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, ax.db)(this._lightmapTexture, cx, "LIGHTMAP"), cx.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, cx.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else cx.LIGHTMAP = !1;
                if (this._specularTexture && xx.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, ax.db)(this._specularTexture, cx, "SPECULAR"), cx.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else cx.SPECULAR = !1;
                if (hx.rj().getCaps().standardDerivatives && this._bumpTexture && xx.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, ax.db)(this._bumpTexture, cx, "BUMP"), cx.PARALLAX = this._useParallax, cx.PARALLAX_RHS = hx.useRightHandedSystem, cx.PARALLAXOCCLUSION = this._useParallaxOcclusion, cx.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else cx.BUMP = !1, cx.PARALLAX = !1, cx.PARALLAX_RHS = !1, cx.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && xx.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  cx._needUVs = !0, cx.REFRACTION = !0, cx.REFRACTIONMAP_3D = this._refractionTexture.isCube, cx.RGBDREFRACTION = this._refractionTexture.isRGBD, cx.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else cx.REFRACTION = !1;
                cx.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else cx.DIFFUSE = !1, cx.AMBIENT = !1, cx.OPACITY = !1, cx.REFLECTION = !1, cx.EMISSIVE = !1, cx.LIGHTMAP = !1, cx.BUMP = !1, cx.REFRACTION = !1;
              cx.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), cx.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, cx.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, cx.SPECULAROVERALPHA = this._useSpecularOverAlpha, cx.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, cx.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, cx.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(Hx), cx.TEXTURE_REPETITION_MODE = Jx.version > 1 || Jx.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = cx, this._eventInfo.subMesh = Ox, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (cx._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(cx), cx.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, cx.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (cx._areFresnelDirty && (xx.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (cx.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, cx.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, cx.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, cx.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, cx.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, cx.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, cx._needNormals = !0, cx.FRESNEL = !0) : cx.FRESNEL = !1), cx.AREALIGHTUSED || cx.CLUSTLIGHT_BATCH)
              for (let xx = 0; xx < Hx.lightSources.length; xx++)
                if (!Hx.lightSources[xx]._isReady()) return !1;
            (0, ax.eb)(Hx, hx, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Hx), cx, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Ox.getRenderingMesh(), this._isVertexOutputInvariant), (0, ax.W)(hx, Jx, this, cx, rx, null, Ox.getRenderingMesh().hasThinInstances), this._eventInfo.defines = cx, this._eventInfo.mesh = Hx, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, ax.U)(Hx, cx, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let ix = !1;
            if (cx.isDirty) {
              const rx = cx._areLightsDisposed;
              cx.markAsProcessed();
              const Kx = new Nx.b;
              cx.REFLECTION && Kx.addFallback(0, "REFLECTION"), cx.SPECULAR && Kx.addFallback(0, "SPECULAR"), cx.BUMP && Kx.addFallback(0, "BUMP"), cx.PARALLAX && Kx.addFallback(1, "PARALLAX"), cx.PARALLAX_RHS && Kx.addFallback(1, "PARALLAX_RHS"), cx.PARALLAXOCCLUSION && Kx.addFallback(0, "PARALLAXOCCLUSION"), cx.SPECULAROVERALPHA && Kx.addFallback(0, "SPECULAROVERALPHA"), cx.FOG && Kx.addFallback(1, "FOG"), cx.POINTSIZE && Kx.addFallback(0, "POINTSIZE"), cx.LOGARITHMICDEPTH && Kx.addFallback(0, "LOGARITHMICDEPTH"), (0, ax.B)(cx, Kx, this._maxSimultaneousLights), cx.SPECULARTERM && Kx.addFallback(0, "SPECULARTERM"), cx.DIFFUSEFRESNEL && Kx.addFallback(1, "DIFFUSEFRESNEL"), cx.OPACITYFRESNEL && Kx.addFallback(2, "OPACITYFRESNEL"), cx.REFLECTIONFRESNEL && Kx.addFallback(3, "REFLECTIONFRESNEL"), cx.EMISSIVEFRESNEL && Kx.addFallback(4, "EMISSIVEFRESNEL"), cx.FRESNEL && Kx.addFallback(4, "FRESNEL"), cx.MULTIVIEW && Kx.addFallback(0, "MULTIVIEW");
              const Dx = [tx.k.PositionKind];
              cx.NORMAL && Dx.push(tx.k.NormalKind), cx.TANGENT && Dx.push(tx.k.TangentKind);
              for (let xx = 1; xx <= 6; ++xx) cx["UV" + xx] && Dx.push(`uv${1===xx?"":xx}`);
              cx.VERTEXCOLOR && Dx.push(tx.k.ColorKind), (0, ax.I)(Dx, Hx, cx, Kx), (0, ax.J)(Dx, cx), (0, ax.N)(Dx, Hx, cx), (0, ax.F)(Dx, Hx, cx);
              let Xx = "default";
              const Ix = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                jx = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, ax.tb)(Ix, jx, !1);
              const Ax = ["Material", "Scene", "Mesh"],
                Px = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: cx.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = Kx, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = cx, this._eventInfo.uniforms = Ix, this._eventInfo.attributes = Dx, this._eventInfo.samplers = jx, this._eventInfo.uniformBuffersNames = Ax, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Hx, this._eventInfo.indexParameters = Px, this._callbackPluginEventGeneric(128, this._eventInfo), Wx.c.AddUniformsAndSamplers(Ix, jx), Sx.c.AddUniforms(Ix), Sx.c.AddSamplers(jx), ox.c && (ox.c.PrepareUniforms(Ix, cx), ox.c.PrepareSamplers(jx, cx)), (0, ax.wb)({
                  uniformsNames: Ix,
                  uniformBuffersNames: Ax,
                  samplers: jx,
                  defines: cx,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, fx.e)(Ix), this._useVertexPulling) {
                const xx = Ox.getRenderingMesh(),
                  Hx = xx?.geometry;
                Hx && (this._vertexPullingMetadata = (0, Tx.f)(Hx), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((xx, Hx) => {
                  Ix.push(`vp_${Hx}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const zx = {};
              this.customShaderNameResolve && (Xx = this.customShaderNameResolve(Xx, Ix, Ax, jx, cx, Dx, zx));
              const Yx = cx.toString(),
                Fx = Ox.effect,
                ux = hx.rj().createEffect(Xx, {
                  attributes: Dx,
                  uniformsNames: Ix,
                  uniformBuffersNames: Ax,
                  samplers: jx,
                  defines: Yx,
                  fallbacks: Kx,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: Px,
                  processFinalCode: zx.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: cx.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: xx._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, Jx);
              if (this._eventInfo.customCode = void 0, ux)
                if (this._onEffectCreatedObservable && (bx.effect = ux, bx.subMesh = Ox, this._onEffectCreatedObservable.notifyObservers(bx)), this.allowShaderHotSwapping && Fx && !ux.isReady()) {
                  if (cx.markAsUnprocessed(), ix = this.isFrozen, rx) return cx._areLightsDisposed = !0, !1
                } else hx.resetCachedMaterial(), Ox.setEffect(ux, cx, this._materialContext)
            }
            return !(!Ox.effect || !Ox.effect.isReady()) && (cx._renderId = hx.getRenderId(), Kx._wasPreviouslyReady = !ix, Kx._wasPreviouslyUsingInstances = rx, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const xx = this._uniformBuffer;
            xx.addUniform("diffuseLeftColor", 4), xx.addUniform("diffuseRightColor", 4), xx.addUniform("opacityParts", 4), xx.addUniform("reflectionLeftColor", 4), xx.addUniform("reflectionRightColor", 4), xx.addUniform("refractionLeftColor", 4), xx.addUniform("refractionRightColor", 4), xx.addUniform("emissiveLeftColor", 4), xx.addUniform("emissiveRightColor", 4), xx.addUniform("vDiffuseInfos", 2), xx.addUniform("vAmbientInfos", 2), xx.addUniform("vOpacityInfos", 2), xx.addUniform("vEmissiveInfos", 2), xx.addUniform("vLightmapInfos", 2), xx.addUniform("vSpecularInfos", 2), xx.addUniform("vBumpInfos", 3), xx.addUniform("diffuseMatrix", 16), xx.addUniform("ambientMatrix", 16), xx.addUniform("opacityMatrix", 16), xx.addUniform("emissiveMatrix", 16), xx.addUniform("lightmapMatrix", 16), xx.addUniform("specularMatrix", 16), xx.addUniform("bumpMatrix", 16), xx.addUniform("vTangentSpaceParams", 2), xx.addUniform("pointSize", 1), xx.addUniform("alphaCutOff", 1), xx.addUniform("refractionMatrix", 16), xx.addUniform("vRefractionInfos", 4), xx.addUniform("vRefractionPosition", 3), xx.addUniform("vRefractionSize", 3), xx.addUniform("vSpecularColor", 4), xx.addUniform("vEmissiveColor", 3), xx.addUniform("vDiffuseColor", 4), xx.addUniform("vAmbientColor", 3), xx.addUniform("cameraInfo", 4), xx.addUniform("vTextureRepetitionHexTilingParams", 4), (0, ax.qb)(xx, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(Hx, Ox, rx) {
            const Kx = this.qL(),
              hx = rx.materialDefines;
            if (!hx) return;
            const tx = rx.effect;
            if (!tx) return;
            this._activeEffect = tx, Ox.getMeshUniformBuffer().bindToEffect(tx, "Mesh"), Ox.transferToEffect(Hx), this._uniformBuffer.bindToEffect(tx, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Kx, Ox, Hx, this.isFrozen), Wx.c.Bind(Kx.rj().currentRenderPassId, this._activeEffect, Ox, Hx, this);
            const Sx = Kx.activeCamera;
            Sx ? this._uniformBuffer.updateFloat4("cameraInfo", Sx.minZ, Sx.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Dx = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Dx[0], Dx[1], Dx[2], Dx[3]), this._eventInfo.subMesh = rx, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), hx.OBJECTSPACE_NORMALMAP && (Hx.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const ox = this._mustRebind(Kx, tx, rx, Ox.visibility),
              ix = Kx.rj()._features.needToAlwaysBindUniformBuffers;
            (0, ax.f)(Ox, tx), this._vertexPullingMetadata && (0, Tx.c)(tx, this._vertexPullingMetadata);
            const Xx = this._uniformBuffer;
            if (ox) {
              if (this.bindViewProjection(tx), !Xx.useUbo || !this.isFrozen || !Xx.isSync || rx._drawWrapper._forceRebindOnNextCall) {
                if (xx.FresnelEnabled && hx.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (Xx.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), Xx.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const xx = Jx.j.Color3[0];
                    xx.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), Xx.updateColor4("opacityParts", xx, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (Xx.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), Xx.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (Xx.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), Xx.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (Xx.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), Xx.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (hx.ALPHATEST && Xx.updateFloat("alphaCutOff", this.alphaCutOff), Kx.texturesEnabled && (this._diffuseTexture && xx.DiffuseTextureEnabled && (Xx.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, ax.x)(this._diffuseTexture, Xx, "diffuse")), this._ambientTexture && xx.AmbientTextureEnabled && (Xx.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, ax.x)(this._ambientTexture, Xx, "ambient")), this._opacityTexture && xx.OpacityTextureEnabled && (Xx.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, ax.x)(this._opacityTexture, Xx, "opacity")), (0, ax.i)(Kx, hx, Xx, Jx.e.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && xx.ReflectionTextureEnabled || Xx.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && xx.EmissiveTextureEnabled && (Xx.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, ax.x)(this._emissiveTexture, Xx, "emissive")), this._lightmapTexture && xx.LightmapTextureEnabled && (Xx.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, ax.x)(this._lightmapTexture, Xx, "lightmap")), this._specularTexture && xx.SpecularTextureEnabled && (Xx.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, ax.x)(this._specularTexture, Xx, "specular")), this._bumpTexture && Kx.rj().getCaps().standardDerivatives && xx.BumpTextureEnabled && (Xx.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, ax.x)(this._bumpTexture, Xx, "bump"), Kx._mirroredCameraPosition ? Xx.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Xx.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && xx.RefractionTextureEnabled)) {
                  let xx = 1;
                  if (this._refractionTexture.isCube || (Xx.MHx("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (xx = this._refractionTexture.depth)), Xx.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, xx, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const xx = this._refractionTexture;
                    Xx.updateVector3("vRefractionPosition", xx.boundingBoxPosition), Xx.updateVector3("vRefractionSize", xx.boundingBoxSize)
                  }
                }
                this.pointsCloud && Xx.updateFloat("pointSize", this.pointSize), Xx.updateColor4("vSpecularColor", this.specularColor, this.specularPower), Xx.updateColor3("vEmissiveColor", xx.EmissiveTextureEnabled ? this.emissiveColor : Jx.e.BlackReadOnly), Xx.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), Kx.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), Xx.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              Kx.texturesEnabled && (this._diffuseTexture && xx.DiffuseTextureEnabled && tx.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && xx.AmbientTextureEnabled && tx.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && xx.OpacityTextureEnabled && tx.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && xx.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? tx.setTexture("reflectionCubeSampler", this._reflectionTexture) : tx.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && xx.EmissiveTextureEnabled && tx.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && xx.LightmapTextureEnabled && tx.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && xx.SpecularTextureEnabled && tx.setTexture("specularSampler", this._specularTexture), this._bumpTexture && Kx.rj().getCaps().standardDerivatives && xx.BumpTextureEnabled && tx.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && xx.RefractionTextureEnabled && (this._refractionTexture.isCube ? tx.setTexture("refractionCubeSampler", this._refractionTexture) : tx.setTexture("refraction2DSampler", this._refractionTexture))), this.qL().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Ox) && this.qL().depthPeelingRenderer.bind(tx), this._eventInfo.subMesh = rx, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, fx.h)(tx, this, Kx), this.bindEyePosition(tx)
            } else ix && (this._needToBindSceneUbo = !0);
            !ox && this.isFrozen && !ix || !Kx.lightsEnabled || this._disableLighting || (0, ax.k)(Kx, Ox, tx, hx, this._maxSimultaneousLights), !ox && this.isFrozen || ((Kx.fogEnabled && Ox.applyFog && Kx.fogMode !== cx.i.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || Ox.receiveShadows || hx.PREPASS || hx.CLUSTLIGHT_BATCH) && this.bindView(tx), (0, ax.g)(Kx, Ox, tx), hx.NUM_MORPH_INFLUENCERS && (0, ax.q)(Ox, tx), hx.BAKED_VERTEX_ANIMATION_TEXTURE && Ox.bakedVertexAnimationManager?.bind(tx, hx.INSTANCES), this.useLogarithmicDepth && (0, ax.m)(hx, tx, Kx), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(Ox, this._activeEffect, rx), Xx.update()
          }
          _canBindRunFollower(Hx, Ox, rx, Kx, hx) {
            const cx = Hx.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === xx.prototype.isReadyForSubMesh && this.bindForSubMesh === xx.prototype.bindForSubMesh && this._mustRebind === Ix.d.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !Ox._features.needToAlwaysBindUniformBuffers && !(cx && cx.enabled && cx.currentRTisSceneRT) && !Wx.c._Configurations[Ox.currentRenderPassId] && !Kx.materialDefines?.OBJECTSPACE_NORMALMAP && !rx.skeleton && !hx._bonesComputationForcedToCPU
          }
          _bindRunFollower(xx, Hx, Ox, rx) {
            this._activeEffect = rx, Hx.getMeshUniformBuffer().bindToEffect(rx, "Mesh"), Hx.transferToEffect(xx);
            const Kx = this._uniformBuffer;
            Kx.bindToEffect(rx, "Material");
            const hx = this._scene.activeCamera;
            hx ? Kx.updateFloat4("cameraInfo", hx.minZ, hx.maxZ, 0, 0) : Kx.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const cx = this.textureRepetitionHexTilingParams;
            Kx.updateFloat4("vTextureRepetitionHexTilingParams", cx[0], cx[1], cx[2], cx[3]), this._afterBind(Hx, rx, Ox), Kx.update()
          }
          getAnimatables() {
            const xx = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && xx.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && xx.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && xx.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && xx.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && xx.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && xx.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && xx.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && xx.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && xx.push(this._refractionTexture), xx
          }
          getActiveTextures() {
            const xx = super.getActiveTextures();
            return this._diffuseTexture && xx.push(this._diffuseTexture), this._ambientTexture && xx.push(this._ambientTexture), this._opacityTexture && xx.push(this._opacityTexture), this._reflectionTexture && xx.push(this._reflectionTexture), this._emissiveTexture && xx.push(this._emissiveTexture), this._specularTexture && xx.push(this._specularTexture), this._bumpTexture && xx.push(this._bumpTexture), this._lightmapTexture && xx.push(this._lightmapTexture), this._refractionTexture && xx.push(this._refractionTexture), xx
          }
          hasTexture(xx) {
            return !!super.hasTexture(xx) || (this._diffuseTexture === xx || (this._ambientTexture === xx || (this._opacityTexture === xx || (this._reflectionTexture === xx || (this._emissiveTexture === xx || (this._specularTexture === xx || (this._bumpTexture === xx || (this._lightmapTexture === xx || this._refractionTexture === xx))))))))
          }
          dispose(xx, Hx) {
            Hx && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(xx, Hx)
          }
          clone(Hx) {
            let Ox = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const Kx = Px.c.Clone((() => new xx(Hx, this.qL())), this, {
              cloneTexturesOnlyOnce: Ox
            });
            return Kx.name = Hx, Kx.id = Hx, this.stencil.copyTo(Kx.stencil), this._clonePlugins(Kx, rx), Kx
          }
          static Parse(Hx, Ox, rx) {
            const Kx = Px.c.Parse((() => new xx(Hx.name, Ox)), Hx, Ox, rx);
            return Hx.stencil && Kx.stencil.parse(Hx.stencil, Ox, rx), ix.b._ParsePlugins(Hx, Kx, Ox, rx), Kx
          }
          static get DiffuseTextureEnabled() {
            return jx.b.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(xx) {
            jx.b.DiffuseTextureEnabled = xx
          }
          static get DetailTextureEnabled() {
            return jx.b.DetailTextureEnabled
          }
          static set DetailTextureEnabled(xx) {
            jx.b.DetailTextureEnabled = xx
          }
          static get AmbientTextureEnabled() {
            return jx.b.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(xx) {
            jx.b.AmbientTextureEnabled = xx
          }
          static get OpacityTextureEnabled() {
            return jx.b.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(xx) {
            jx.b.OpacityTextureEnabled = xx
          }
          static get ReflectionTextureEnabled() {
            return jx.b.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(xx) {
            jx.b.ReflectionTextureEnabled = xx
          }
          static get EmissiveTextureEnabled() {
            return jx.b.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(xx) {
            jx.b.EmissiveTextureEnabled = xx
          }
          static get SpecularTextureEnabled() {
            return jx.b.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(xx) {
            jx.b.SpecularTextureEnabled = xx
          }
          static get BumpTextureEnabled() {
            return jx.b.BumpTextureEnabled
          }
          static set BumpTextureEnabled(xx) {
            jx.b.BumpTextureEnabled = xx
          }
          static get LightmapTextureEnabled() {
            return jx.b.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(xx) {
            jx.b.LightmapTextureEnabled = xx
          }
          static get RefractionTextureEnabled() {
            return jx.b.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(xx) {
            jx.b.RefractionTextureEnabled = xx
          }
          static get ColorGradingTextureEnabled() {
            return jx.b.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(xx) {
            jx.b.ColorGradingTextureEnabled = xx
          }
          static get FresnelEnabled() {
            return jx.b.FresnelEnabled
          }
          static set FresnelEnabled(xx) {
            jx.b.FresnelEnabled = xx
          }
        }, Hx = new WeakMap, Dx = new WeakMap, Xx = new WeakMap, Yx = new WeakMap, Fx = new WeakMap, ux = new WeakMap, dx = new WeakMap, Gx = new WeakMap, Mx = new WeakMap, sx = new WeakMap, nx = new WeakMap, lx = new WeakMap, ex = new WeakMap, px = new WeakMap, Ex = new WeakMap, Rx = new WeakMap, Ux = new WeakMap, qx = new WeakMap, Lx = new WeakMap, Vx = new WeakMap, wx = new WeakMap, Bx = new WeakMap, Zx = new WeakMap, gx = new WeakMap, Cx = new WeakMap, kx = new WeakMap, yx = new WeakMap, vx = new WeakMap, xH = new WeakMap, HH = new WeakMap, OH = new WeakMap, rH = new WeakMap, (() => {
          const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(FO[Symbol.metadata] ?? null) : void 0;
          KH = [(0, Kx.D)("diffuseTexture")], hH = [(0, Kx.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], cH = [(0, Kx.D)("ambientTexture")], JH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], tH = [(0, Kx.D)("opacityTexture")], SH = [(0, Kx.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], DH = [(0, Kx.D)("reflectionTexture")], oH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], iH = [(0, Kx.D)("emissiveTexture")], XH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], IH = [(0, Kx.D)("specularTexture")], jH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], NH = [(0, Kx.D)("bumpTexture")], AH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], fH = [(0, Kx.D)("lightmapTexture")], TH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], aH = [(0, Kx.D)("refractionTexture")], PH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], zH = [(0, Kx.p)("ambient")], WH = [(0, Kx.p)("diffuse")], YH = [(0, Kx.p)("specular")], FH = [(0, Kx.p)("emissive")], uH = [(0, Kx.L)()], dH = [(0, Kx.L)("useAlphaFromDiffuseTexture")], GH = [() => ({
            init(xx) {
              return void 0 === xx && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = xx), xx
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(xx) {
              this._useAlphaFromDiffuseTexture = xx
            }
          })], bH = [(0, Kx.L)("useEmissiveAsIllumination")], MH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], QH = [(0, Kx.L)("linkEmissiveWithDiffuse")], mH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], sH = [(0, Kx.L)("useSpecularOverAlpha")], nH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], lH = [(0, Kx.L)("useReflectionOverAlpha")], eH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], pH = [(0, Kx.L)("disableLighting")], EH = [(0, Kx.g)("_markAllSubMeshesAsLightsDirty")], RH = [(0, Kx.L)("useObjectSpaceNormalMap")], UH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], qH = [(0, Kx.L)("useParallax")], LH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], VH = [(0, Kx.L)("useParallaxOcclusion")], wH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], BH = [(0, Kx.L)()], ZH = [(0, Kx.L)("roughness")], gH = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], CH = [(0, Kx.L)()], kH = [(0, Kx.L)()], yH = [(0, Kx.L)()], vH = [(0, Kx.L)("useLightmapAsShadowmap")], xO = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], HO = [(0, Kx.u)("diffuseFresnelParameters")], OO = [(0, Kx.g)("_markAllSubMeshesAsFresnelDirty")], rO = [(0, Kx.u)("opacityFresnelParameters")], KO = [(0, Kx.g)("_markAllSubMeshesAsFresnelAndMiscDirty")], hO = [(0, Kx.u)("reflectionFresnelParameters")], cO = [(0, Kx.g)("_markAllSubMeshesAsFresnelDirty")], JO = [(0, Kx.u)("refractionFresnelParameters")], tO = [(0, Kx.g)("_markAllSubMeshesAsFresnelDirty")], SO = [(0, Kx.u)("emissiveFresnelParameters")], DO = [(0, Kx.g)("_markAllSubMeshesAsFresnelDirty")], oO = [(0, Kx.L)("useReflectionFresnelFromSpecular")], iO = [(0, Kx.g)("_markAllSubMeshesAsFresnelDirty")], XO = [(0, Kx.L)("useGlossinessFromSpecularMapAlpha")], IO = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], jO = [(0, Kx.L)("maxSimultaneousLights")], NO = [(0, Kx.g)("_markAllSubMeshesAsLightsDirty")], AO = [(0, Kx.L)("invertNormalMapX")], fO = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], TO = [(0, Kx.L)("invertNormalMapY")], aO = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], PO = [(0, Kx.L)("twoSidedLighting")], zO = [(0, Kx.g)("_markAllSubMeshesAsTexturesDirty")], WO = [(0, Kx.L)("applyDecalMapAfterDetailMap")], YO = [(0, Kx.g)("_markAllSubMeshesAsMiscDirty")], (0, rx.h)(xx, null, hH, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "diffuseTexture" in xx,
              get: xx => xx.diffuseTexture,
              set: (xx, Hx) => {
                xx.diffuseTexture = Hx
              }
            },
            metadata: Hx
          }, GO, bO), (0, rx.h)(xx, null, JH, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "ambientTexture" in xx,
              get: xx => xx.ambientTexture,
              set: (xx, Hx) => {
                xx.ambientTexture = Hx
              }
            },
            metadata: Hx
          }, mO, sO), (0, rx.h)(xx, null, SH, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "opacityTexture" in xx,
              get: xx => xx.opacityTexture,
              set: (xx, Hx) => {
                xx.opacityTexture = Hx
              }
            },
            metadata: Hx
          }, eO, pO), (0, rx.h)(xx, null, oH, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "reflectionTexture" in xx,
              get: xx => xx.reflectionTexture,
              set: (xx, Hx) => {
                xx.reflectionTexture = Hx
              }
            },
            metadata: Hx
          }, UO, qO), (0, rx.h)(xx, null, XH, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "emissiveTexture" in xx,
              get: xx => xx.emissiveTexture,
              set: (xx, Hx) => {
                xx.emissiveTexture = Hx
              }
            },
            metadata: Hx
          }, wO, BO), (0, rx.h)(xx, null, jH, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularTexture" in xx,
              get: xx => xx.specularTexture,
              set: (xx, Hx) => {
                xx.specularTexture = Hx
              }
            },
            metadata: Hx
          }, CO, kO), (0, rx.h)(xx, null, AH, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "bumpTexture" in xx,
              get: xx => xx.bumpTexture,
              set: (xx, Hx) => {
                xx.bumpTexture = Hx
              }
            },
            metadata: Hx
          }, xr, Hr), (0, rx.h)(xx, null, TH, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "lightmapTexture" in xx,
              get: xx => xx.lightmapTexture,
              set: (xx, Hx) => {
                xx.lightmapTexture = Hx
              }
            },
            metadata: Hx
          }, Kr, hr), (0, rx.h)(xx, null, PH, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "refractionTexture" in xx,
              get: xx => xx.refractionTexture,
              set: (xx, Hx) => {
                xx.refractionTexture = Hx
              }
            },
            metadata: Hx
          }, tr, Sr), (0, rx.h)(xx, null, GH, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "useAlphaFromDiffuseTexture" in xx,
              get: xx => xx.useAlphaFromDiffuseTexture,
              set: (xx, Hx) => {
                xx.useAlphaFromDiffuseTexture = Hx
              }
            },
            metadata: Hx
          }, zr, Wr), (0, rx.h)(xx, null, MH, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: xx => "useEmissiveAsIllumination" in xx,
              get: xx => xx.useEmissiveAsIllumination,
              set: (xx, Hx) => {
                xx.useEmissiveAsIllumination = Hx
              }
            },
            metadata: Hx
          }, ur, dr), (0, rx.h)(xx, null, mH, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: xx => "linkEmissiveWithDiffuse" in xx,
              get: xx => xx.linkEmissiveWithDiffuse,
              set: (xx, Hx) => {
                xx.linkEmissiveWithDiffuse = Hx
              }
            },
            metadata: Hx
          }, Mr, Qr), (0, rx.h)(xx, null, nH, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "useSpecularOverAlpha" in xx,
              get: xx => xx.useSpecularOverAlpha,
              set: (xx, Hx) => {
                xx.useSpecularOverAlpha = Hx
              }
            },
            metadata: Hx
          }, nr, lr), (0, rx.h)(xx, null, eH, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "useReflectionOverAlpha" in xx,
              get: xx => xx.useReflectionOverAlpha,
              set: (xx, Hx) => {
                xx.useReflectionOverAlpha = Hx
              }
            },
            metadata: Hx
          }, Er, Rr), (0, rx.h)(xx, null, EH, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: xx => "disableLighting" in xx,
              get: xx => xx.disableLighting,
              set: (xx, Hx) => {
                xx.disableLighting = Hx
              }
            },
            metadata: Hx
          }, Lr, Vr), (0, rx.h)(xx, null, UH, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: xx => "useObjectSpaceNormalMap" in xx,
              get: xx => xx.useObjectSpaceNormalMap,
              set: (xx, Hx) => {
                xx.useObjectSpaceNormalMap = Hx
              }
            },
            metadata: Hx
          }, Zr, gr), (0, rx.h)(xx, null, LH, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: xx => "useParallax" in xx,
              get: xx => xx.useParallax,
              set: (xx, Hx) => {
                xx.useParallax = Hx
              }
            },
            metadata: Hx
          }, yr, vr), (0, rx.h)(xx, null, wH, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: xx => "useParallaxOcclusion" in xx,
              get: xx => xx.useParallaxOcclusion,
              set: (xx, Hx) => {
                xx.useParallaxOcclusion = Hx
              }
            },
            metadata: Hx
          }, OK, rK), (0, rx.h)(xx, null, gH, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: xx => "roughness" in xx,
              get: xx => xx.roughness,
              set: (xx, Hx) => {
                xx.roughness = Hx
              }
            },
            metadata: Hx
          }, tK, SK), (0, rx.h)(xx, null, xO, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: xx => "useLightmapAsShadowmap" in xx,
              get: xx => xx.useLightmapAsShadowmap,
              set: (xx, Hx) => {
                xx.useLightmapAsShadowmap = Hx
              }
            },
            metadata: Hx
          }, fK, TK), (0, rx.h)(xx, null, OO, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "diffuseFresnelParameters" in xx,
              get: xx => xx.diffuseFresnelParameters,
              set: (xx, Hx) => {
                xx.diffuseFresnelParameters = Hx
              }
            },
            metadata: Hx
          }, zK, WK), (0, rx.h)(xx, null, KO, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "opacityFresnelParameters" in xx,
              get: xx => xx.opacityFresnelParameters,
              set: (xx, Hx) => {
                xx.opacityFresnelParameters = Hx
              }
            },
            metadata: Hx
          }, uK, dK), (0, rx.h)(xx, null, cO, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "reflectionFresnelParameters" in xx,
              get: xx => xx.reflectionFresnelParameters,
              set: (xx, Hx) => {
                xx.reflectionFresnelParameters = Hx
              }
            },
            metadata: Hx
          }, MK, QK), (0, rx.h)(xx, null, tO, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "refractionFresnelParameters" in xx,
              get: xx => xx.refractionFresnelParameters,
              set: (xx, Hx) => {
                xx.refractionFresnelParameters = Hx
              }
            },
            metadata: Hx
          }, nK, lK), (0, rx.h)(xx, null, DO, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "emissiveFresnelParameters" in xx,
              get: xx => xx.emissiveFresnelParameters,
              set: (xx, Hx) => {
                xx.emissiveFresnelParameters = Hx
              }
            },
            metadata: Hx
          }, EK, RK), (0, rx.h)(xx, null, iO, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: xx => "useReflectionFresnelFromSpecular" in xx,
              get: xx => xx.useReflectionFresnelFromSpecular,
              set: (xx, Hx) => {
                xx.useReflectionFresnelFromSpecular = Hx
              }
            },
            metadata: Hx
          }, LK, VK), (0, rx.h)(xx, null, IO, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "useGlossinessFromSpecularMapAlpha" in xx,
              get: xx => xx.useGlossinessFromSpecularMapAlpha,
              set: (xx, Hx) => {
                xx.useGlossinessFromSpecularMapAlpha = Hx
              }
            },
            metadata: Hx
          }, ZK, gK), (0, rx.h)(xx, null, NO, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: xx => "maxSimultaneousLights" in xx,
              get: xx => xx.maxSimultaneousLights,
              set: (xx, Hx) => {
                xx.maxSimultaneousLights = Hx
              }
            },
            metadata: Hx
          }, yK, vK), (0, rx.h)(xx, null, fO, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: xx => "invertNormalMapX" in xx,
              get: xx => xx.invertNormalMapX,
              set: (xx, Hx) => {
                xx.invertNormalMapX = Hx
              }
            },
            metadata: Hx
          }, Oh, rh), (0, rx.h)(xx, null, aO, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: xx => "invertNormalMapY" in xx,
              get: xx => xx.invertNormalMapY,
              set: (xx, Hx) => {
                xx.invertNormalMapY = Hx
              }
            },
            metadata: Hx
          }, ch, Jh), (0, rx.h)(xx, null, zO, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: xx => "twoSidedLighting" in xx,
              get: xx => xx.twoSidedLighting,
              set: (xx, Hx) => {
                xx.twoSidedLighting = Hx
              }
            },
            metadata: Hx
          }, Dh, oh), (0, rx.h)(xx, null, YO, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: xx => "applyDecalMapAfterDetailMap" in xx,
              get: xx => xx.applyDecalMapAfterDetailMap,
              set: (xx, Hx) => {
                xx.applyDecalMapAfterDetailMap = Hx
              }
            },
            metadata: Hx
          }, Ih, jh), (0, rx.h)(null, null, KH, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_diffuseTexture" in xx,
              get: xx => xx._diffuseTexture,
              set: (xx, Hx) => {
                xx._diffuseTexture = Hx
              }
            },
            metadata: Hx
          }, uO, dO), (0, rx.h)(null, null, cH, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_ambientTexture" in xx,
              get: xx => xx._ambientTexture,
              set: (xx, Hx) => {
                xx._ambientTexture = Hx
              }
            },
            metadata: Hx
          }, MO, QO), (0, rx.h)(null, null, tH, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_opacityTexture" in xx,
              get: xx => xx._opacityTexture,
              set: (xx, Hx) => {
                xx._opacityTexture = Hx
              }
            },
            metadata: Hx
          }, nO, lO), (0, rx.h)(null, null, DH, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_reflectionTexture" in xx,
              get: xx => xx._reflectionTexture,
              set: (xx, Hx) => {
                xx._reflectionTexture = Hx
              }
            },
            metadata: Hx
          }, EO, RO), (0, rx.h)(null, null, iH, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_emissiveTexture" in xx,
              get: xx => xx._emissiveTexture,
              set: (xx, Hx) => {
                xx._emissiveTexture = Hx
              }
            },
            metadata: Hx
          }, LO, VO), (0, rx.h)(null, null, IH, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_specularTexture" in xx,
              get: xx => xx._specularTexture,
              set: (xx, Hx) => {
                xx._specularTexture = Hx
              }
            },
            metadata: Hx
          }, ZO, gO), (0, rx.h)(null, null, NH, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_bumpTexture" in xx,
              get: xx => xx._bumpTexture,
              set: (xx, Hx) => {
                xx._bumpTexture = Hx
              }
            },
            metadata: Hx
          }, yO, vO), (0, rx.h)(null, null, fH, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_lightmapTexture" in xx,
              get: xx => xx._lightmapTexture,
              set: (xx, Hx) => {
                xx._lightmapTexture = Hx
              }
            },
            metadata: Hx
          }, Or, rr), (0, rx.h)(null, null, aH, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_refractionTexture" in xx,
              get: xx => xx._refractionTexture,
              set: (xx, Hx) => {
                xx._refractionTexture = Hx
              }
            },
            metadata: Hx
          }, cr, Jr), (0, rx.h)(null, null, zH, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "ambientColor" in xx,
              get: xx => xx.ambientColor,
              set: (xx, Hx) => {
                xx.ambientColor = Hx
              }
            },
            metadata: Hx
          }, Dr, or), (0, rx.h)(null, null, WH, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "diffuseColor" in xx,
              get: xx => xx.diffuseColor,
              set: (xx, Hx) => {
                xx.diffuseColor = Hx
              }
            },
            metadata: Hx
          }, ir, Xr), (0, rx.h)(null, null, YH, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularColor" in xx,
              get: xx => xx.specularColor,
              set: (xx, Hx) => {
                xx.specularColor = Hx
              }
            },
            metadata: Hx
          }, Ir, jr), (0, rx.h)(null, null, FH, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "emissiveColor" in xx,
              get: xx => xx.emissiveColor,
              set: (xx, Hx) => {
                xx.emissiveColor = Hx
              }
            },
            metadata: Hx
          }, Nr, Ar), (0, rx.h)(null, null, uH, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularPower" in xx,
              get: xx => xx.specularPower,
              set: (xx, Hx) => {
                xx.specularPower = Hx
              }
            },
            metadata: Hx
          }, fr, Tr), (0, rx.h)(null, null, dH, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useAlphaFromDiffuseTexture" in xx,
              get: xx => xx._useAlphaFromDiffuseTexture,
              set: (xx, Hx) => {
                xx._useAlphaFromDiffuseTexture = Hx
              }
            },
            metadata: Hx
          }, ar, Pr), (0, rx.h)(null, null, bH, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useEmissiveAsIllumination" in xx,
              get: xx => xx._useEmissiveAsIllumination,
              set: (xx, Hx) => {
                xx._useEmissiveAsIllumination = Hx
              }
            },
            metadata: Hx
          }, Yr, Fr), (0, rx.h)(null, null, QH, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: xx => "_linkEmissiveWithDiffuse" in xx,
              get: xx => xx._linkEmissiveWithDiffuse,
              set: (xx, Hx) => {
                xx._linkEmissiveWithDiffuse = Hx
              }
            },
            metadata: Hx
          }, Gr, br), (0, rx.h)(null, null, sH, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useSpecularOverAlpha" in xx,
              get: xx => xx._useSpecularOverAlpha,
              set: (xx, Hx) => {
                xx._useSpecularOverAlpha = Hx
              }
            },
            metadata: Hx
          }, mr, sr), (0, rx.h)(null, null, lH, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useReflectionOverAlpha" in xx,
              get: xx => xx._useReflectionOverAlpha,
              set: (xx, Hx) => {
                xx._useReflectionOverAlpha = Hx
              }
            },
            metadata: Hx
          }, er, pr), (0, rx.h)(null, null, pH, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: xx => "_disableLighting" in xx,
              get: xx => xx._disableLighting,
              set: (xx, Hx) => {
                xx._disableLighting = Hx
              }
            },
            metadata: Hx
          }, Ur, qr), (0, rx.h)(null, null, RH, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useObjectSpaceNormalMap" in xx,
              get: xx => xx._useObjectSpaceNormalMap,
              set: (xx, Hx) => {
                xx._useObjectSpaceNormalMap = Hx
              }
            },
            metadata: Hx
          }, wr, Br), (0, rx.h)(null, null, qH, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useParallax" in xx,
              get: xx => xx._useParallax,
              set: (xx, Hx) => {
                xx._useParallax = Hx
              }
            },
            metadata: Hx
          }, Cr, kr), (0, rx.h)(null, null, VH, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useParallaxOcclusion" in xx,
              get: xx => xx._useParallaxOcclusion,
              set: (xx, Hx) => {
                xx._useParallaxOcclusion = Hx
              }
            },
            metadata: Hx
          }, xK, HK), (0, rx.h)(null, null, BH, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: xx => "parallaxScaleBias" in xx,
              get: xx => xx.parallaxScaleBias,
              set: (xx, Hx) => {
                xx.parallaxScaleBias = Hx
              }
            },
            metadata: Hx
          }, KK, hK), (0, rx.h)(null, null, ZH, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: xx => "_roughness" in xx,
              get: xx => xx._roughness,
              set: (xx, Hx) => {
                xx._roughness = Hx
              }
            },
            metadata: Hx
          }, cK, JK), (0, rx.h)(null, null, CH, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: xx => "indexOfRefraction" in xx,
              get: xx => xx.indexOfRefraction,
              set: (xx, Hx) => {
                xx.indexOfRefraction = Hx
              }
            },
            metadata: Hx
          }, DK, oK), (0, rx.h)(null, null, kH, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: xx => "invertRefractionY" in xx,
              get: xx => xx.invertRefractionY,
              set: (xx, Hx) => {
                xx.invertRefractionY = Hx
              }
            },
            metadata: Hx
          }, iK, XK), (0, rx.h)(null, null, yH, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: xx => "alphaCutOff" in xx,
              get: xx => xx.alphaCutOff,
              set: (xx, Hx) => {
                xx.alphaCutOff = Hx
              }
            },
            metadata: Hx
          }, IK, jK), (0, rx.h)(null, null, vH, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useLightmapAsShadowmap" in xx,
              get: xx => xx._useLightmapAsShadowmap,
              set: (xx, Hx) => {
                xx._useLightmapAsShadowmap = Hx
              }
            },
            metadata: Hx
          }, NK, AK), (0, rx.h)(null, null, HO, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "_diffuseFresnelParameters" in xx,
              get: xx => xx._diffuseFresnelParameters,
              set: (xx, Hx) => {
                xx._diffuseFresnelParameters = Hx
              }
            },
            metadata: Hx
          }, aK, PK), (0, rx.h)(null, null, rO, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "_opacityFresnelParameters" in xx,
              get: xx => xx._opacityFresnelParameters,
              set: (xx, Hx) => {
                xx._opacityFresnelParameters = Hx
              }
            },
            metadata: Hx
          }, YK, FK), (0, rx.h)(null, null, hO, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "_reflectionFresnelParameters" in xx,
              get: xx => xx._reflectionFresnelParameters,
              set: (xx, Hx) => {
                xx._reflectionFresnelParameters = Hx
              }
            },
            metadata: Hx
          }, GK, bK), (0, rx.h)(null, null, JO, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "_refractionFresnelParameters" in xx,
              get: xx => xx._refractionFresnelParameters,
              set: (xx, Hx) => {
                xx._refractionFresnelParameters = Hx
              }
            },
            metadata: Hx
          }, mK, sK), (0, rx.h)(null, null, SO, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "_emissiveFresnelParameters" in xx,
              get: xx => xx._emissiveFresnelParameters,
              set: (xx, Hx) => {
                xx._emissiveFresnelParameters = Hx
              }
            },
            metadata: Hx
          }, eK, pK), (0, rx.h)(null, null, oO, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useReflectionFresnelFromSpecular" in xx,
              get: xx => xx._useReflectionFresnelFromSpecular,
              set: (xx, Hx) => {
                xx._useReflectionFresnelFromSpecular = Hx
              }
            },
            metadata: Hx
          }, UK, qK), (0, rx.h)(null, null, XO, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useGlossinessFromSpecularMapAlpha" in xx,
              get: xx => xx._useGlossinessFromSpecularMapAlpha,
              set: (xx, Hx) => {
                xx._useGlossinessFromSpecularMapAlpha = Hx
              }
            },
            metadata: Hx
          }, wK, BK), (0, rx.h)(null, null, jO, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: xx => "_maxSimultaneousLights" in xx,
              get: xx => xx._maxSimultaneousLights,
              set: (xx, Hx) => {
                xx._maxSimultaneousLights = Hx
              }
            },
            metadata: Hx
          }, CK, kK), (0, rx.h)(null, null, AO, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: xx => "_invertNormalMapX" in xx,
              get: xx => xx._invertNormalMapX,
              set: (xx, Hx) => {
                xx._invertNormalMapX = Hx
              }
            },
            metadata: Hx
          }, xh, Hh), (0, rx.h)(null, null, TO, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: xx => "_invertNormalMapY" in xx,
              get: xx => xx._invertNormalMapY,
              set: (xx, Hx) => {
                xx._invertNormalMapY = Hx
              }
            },
            metadata: Hx
          }, Kh, hh), (0, rx.h)(null, null, PO, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: xx => "_twoSidedLighting" in xx,
              get: xx => xx._twoSidedLighting,
              set: (xx, Hx) => {
                xx._twoSidedLighting = Hx
              }
            },
            metadata: Hx
          }, th, Sh), (0, rx.h)(null, null, WO, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: xx => "_applyDecalMapAfterDetailMap" in xx,
              get: xx => xx._applyDecalMapAfterDetailMap,
              set: (xx, Hx) => {
                xx._applyDecalMapAfterDetailMap = Hx
              }
            },
            metadata: Hx
          }, ih, Xh), Hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hx
          })
        })(), xx.ForceGLSL = !1, xx._ShaderLoader = new zx.b((() => [Promise.all([Ox.e(641), Ox.e(640)]).then((() => Ox(55251))), Promise.all([Ox.e(646), Ox.e(642), Ox.e(655), Ox.e(645)]).then((() => Ox(55451)))]), (() => [Promise.all([Ox.e(662), Ox.e(657)]).then((() => Ox(55599))), Promise.all([Ox.e(663), Ox.e(673), Ox.e(659)]).then((() => Ox(55795)))])), xx
      })(),
      nx = !1;

    function lx() {
      nx || (nx = !0, (0, ox.f)(), (0, dx.f)("BABYLON.StandardMaterial", sx), cx.i.DefaultMaterialFactory = xx => new sx("default material", xx))
    }
    Object.getOwnPropertyDescriptor(sx.prototype, "decalMap") || Object.defineProperty(sx.prototype, "decalMap", (0, Gx.f)("StandardMaterial", "decalMap"))
  },
  43127: (xx, Hx, Ox) => {
    function rx(xx) {
      return class extends xx {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    Ox.d(Hx, {
      e: () => rx
    })
  },
  43117: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx
    });
    class rx {
      constructor(xx, Hx) {
        this._webGL = {
          load: xx,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: Hx,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(xx) {
        const Hx = 1 === xx ? this._webGPU : this._webGL;
        return Hx.loaded ? void 0 : async () => {
          await this._loadAsync(Hx)
        }
      }
      async _loadAsync(xx) {
        if (xx.loaded) return;
        let Hx = xx.loadPromise;
        const Ox = null === Hx;
        Ox && (Hx = Promise.all(xx.load()), xx.loadPromise = Hx);
        let rx = !1;
        try {
          await Hx, rx = !0
        } finally {
          Ox && this._completeLoad(xx, rx)
        }
      }
      _completeLoad(xx, Hx) {
        xx.loaded = Hx, xx.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);