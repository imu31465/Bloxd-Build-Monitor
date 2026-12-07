export const id = 329;
export const ids = [329];
export const modules = {
  44501: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(44126);

    function Px(xx) {
      return class extends xx {
        constructor() {
          super(...arguments);
          const xx = new.target;
          if (!xx[Symbol.metadata]) {
            const px = Object.getPrototypeOf(xx)?.[Symbol.metadata];
            xx[Symbol.metadata] = px ? Object.create(px) : {}
          }
          const px = (0, Zx.c)(xx[Symbol.metadata]);
          px._imageProcessingConfiguration || (px._imageProcessingConfiguration = {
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
          xx !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !xx && this.pG ? this._imageProcessingConfiguration = this.pG().imageProcessingConfiguration : xx && (this._imageProcessingConfiguration = xx), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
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
  44383: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      e: () => Px
    });
    var Zx = gx(44389);

    function Px(xx) {
      return class extends xx {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class Ux extends Zx.c {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  44463: (xx, px, gx) => {
    gx.d(px, {
      e: () => sx
    });
    var Zx = gx(44117),
      Px = gx(44391),
      Ux = gx(44122),
      bx = gx(44442),
      Fx = gx(44389),
      fx = gx(44466),
      zx = gx(44430);
    class kx extends Fx.c {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let sx = (() => {
      var xx, px, gx, Fx;
      let sx, ax, wx, Nx, lx, Ix, cx = fx.d,
        vx = [],
        dx = [],
        Yx = [],
        qx = [],
        hx = [],
        nx = [],
        ox = [],
        Lx = [],
        Tx = [],
        Cx = [],
        Hx = [],
        Bx = [];
      return xx = class extends cx {
        get texture() {
          return (0, Zx.b)(this, px, "f")
        }
        set texture(xx) {
          (0, Zx.d)(this, px, xx, "f")
        }
        get normalBlendMethod() {
          return (0, Zx.b)(this, gx, "f")
        }
        set normalBlendMethod(xx) {
          (0, Zx.d)(this, gx, xx, "f")
        }
        get isEnabled() {
          return (0, Zx.b)(this, Fx, "f")
        }
        set isEnabled(xx) {
          (0, Zx.d)(this, Fx, xx, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(xx) {
          let Ux = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(xx, "DetailMap", 140, new kx, Ux), this._texture = null, px.set(this, (0, Zx.l)(this, vx, void 0)), this.diffuseBlendLevel = ((0, Zx.l)(this, dx), (0, Zx.l)(this, Yx, 1)), this.roughnessBlendLevel = ((0, Zx.l)(this, qx), (0, Zx.l)(this, hx, 1)), this.bumpLevel = ((0, Zx.l)(this, nx), (0, Zx.l)(this, ox, 1)), this._normalBlendMethod = ((0, Zx.l)(this, Lx), Px.b.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), gx.set(this, (0, Zx.l)(this, Tx, void 0)), this._isEnabled = ((0, Zx.l)(this, Cx), !1), Fx.set(this, (0, Zx.l)(this, Hx, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Zx.l)(this, Bx), this._internalMarkAllSubMeshesAsTexturesDirty = xx._dirtyCallbacks[1]
        }
        isReadyForSubMesh(xx, px, gx) {
          return !this._isEnabled || !(xx._areTexturesDirty && px.texturesEnabled && gx.getCaps().standardDerivatives && this._texture && bx.b.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(xx, px) {
          if (this._isEnabled) {
            xx.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const gx = px.uN();
            xx._areTexturesDirty && (gx.getCaps().standardDerivatives && this._texture && bx.b.DetailTextureEnabled && this._isEnabled ? ((0, zx._)(this._texture, xx, "DETAIL"), xx.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : xx.DETAIL = !1)
          } else xx.DETAIL = !1
        }
        bindForSubMesh(xx, px) {
          if (!this._isEnabled) return;
          const gx = this._material.isFrozen;
          xx.useUbo && gx && xx.isSync || this._texture && bx.b.DetailTextureEnabled && (xx.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, zx.A)(this._texture, xx, "detail")), px.texturesEnabled && this._texture && bx.b.DetailTextureEnabled && xx.setTexture("detailSampler", this._texture)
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
      }, px = new WeakMap, gx = new WeakMap, Fx = new WeakMap, (() => {
        const px = "function" === typeof Symbol && Symbol.metadata ? Object.create(cx[Symbol.metadata] ?? null) : void 0;
        sx = [(0, Ux.C)("detailTexture"), (0, Ux.h)("_markAllSubMeshesAsTexturesDirty")], ax = [(0, Ux.L)()], wx = [(0, Ux.L)()], Nx = [(0, Ux.L)()], lx = [(0, Ux.L)(), (0, Ux.h)("_markAllSubMeshesAsTexturesDirty")], Ix = [(0, Ux.L)(), (0, Ux.h)("_markAllSubMeshesAsTexturesDirty")], (0, Zx.h)(xx, null, sx, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: xx => "texture" in xx,
            get: xx => xx.texture,
            set: (xx, px) => {
              xx.texture = px
            }
          },
          metadata: px
        }, vx, dx), (0, Zx.h)(xx, null, lx, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: xx => "normalBlendMethod" in xx,
            get: xx => xx.normalBlendMethod,
            set: (xx, px) => {
              xx.normalBlendMethod = px
            }
          },
          metadata: px
        }, Tx, Cx), (0, Zx.h)(xx, null, Ix, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "isEnabled" in xx,
            get: xx => xx.isEnabled,
            set: (xx, px) => {
              xx.isEnabled = px
            }
          },
          metadata: px
        }, Hx, Bx), (0, Zx.h)(null, null, ax, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: xx => "diffuseBlendLevel" in xx,
            get: xx => xx.diffuseBlendLevel,
            set: (xx, px) => {
              xx.diffuseBlendLevel = px
            }
          },
          metadata: px
        }, Yx, qx), (0, Zx.h)(null, null, wx, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: xx => "roughnessBlendLevel" in xx,
            get: xx => xx.roughnessBlendLevel,
            set: (xx, px) => {
              xx.roughnessBlendLevel = px
            }
          },
          metadata: px
        }, hx, nx), (0, Zx.h)(null, null, Nx, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: xx => "bumpLevel" in xx,
            get: xx => xx.bumpLevel,
            set: (xx, px) => {
              xx.bumpLevel = px
            }
          },
          metadata: px
        }, ox, Lx), px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: px
        })
      })(), xx
    })()
  },
  44389: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    class Zx {
      constructor(xx) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = xx, xx)
          for (const px in xx) Object.prototype.hasOwnProperty.call(xx, px) && this._setDefaultValue(px)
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
        for (let px = 0; px < this._keys.length; px++) {
          const gx = this._keys[px];
          if (this[gx] !== xx[gx]) return !1
        }
        return !0
      }
      cloneTo(xx) {
        this._keys.length !== xx._keys.length && (xx._keys = this._keys.slice(0));
        for (let px = 0; px < this._keys.length; px++) {
          const gx = this._keys[px];
          xx[gx] = this[gx]
        }
      }
      reset() {
        for (const xx of this._keys) this._setDefaultValue(xx)
      }
      _setDefaultValue(xx) {
        const px = this._externalProperties?.[xx]?.type ?? typeof this[xx],
          gx = this._externalProperties?.[xx]?.default;
        switch (px) {
          case "number":
            this[xx] = gx ?? 0;
            break;
          case "string":
            this[xx] = gx ?? "";
            break;
          default:
            this[xx] = gx ?? !1
        }
      }
      toString() {
        let xx = "";
        for (let px = 0; px < this._keys.length; px++) {
          const gx = this._keys[px],
            Zx = this[gx];
          switch (typeof Zx) {
            case "number":
            case "string":
              xx += "#define " + gx + " " + Zx + "\n";
              break;
            default:
              Zx && (xx += "#define " + gx + "\n")
          }
        }
        return xx
      }
    }
  },
  44481: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      h: () => bx,
      k: () => Ux
    });
    var Zx, Px = gx(40666);

    function Ux(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const Zx = px(xx);
      if (!Number.isInteger(Zx) || Zx < 0 || Zx > gx) throw new Error(`Invalid geometry object ID ${Zx} for mesh "${xx.name}". Object IDs must be integers between 0 and 0x${gx.toString(16).toUpperCase()}.`);
      return Zx
    }

    function bx(xx, px) {
      const gx = px(xx);
      if (!Number.isInteger(gx) || gx < 0 || gx > 255 || 0 !== gx && 0 === (63 & gx)) throw new Error(`Invalid geometry mesh-blending tag ${gx} for mesh "${xx.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return gx
    }! function(xx) {
      xx[xx.Zero = 0] = "Zero", xx[xx.One = 1] = "One", xx[xx.MaxViewZ = 2] = "MaxViewZ", xx[xx.NoClear = 3] = "NoClear"
    }(Zx || (Zx = {}));
    class Fx {
      static CreateConfiguration(xx) {
        return Fx._Configurations[xx] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: Px.b.Zero(),
          currentViewProjection: Px.b.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, Fx._Configurations[xx]
      }
      static DeleteConfiguration(xx) {
        delete Fx._Configurations[xx]
      }
      static GetConfiguration(xx) {
        return Fx._Configurations[xx]
      }
      static _PrepareConfiguration(xx, px, gx) {
        const Zx = Fx._Configurations[xx];
        Zx._attachments = px, Zx._colorAttachments = gx, Zx._mrtCount = px.length;
        let Px = "#define PREPASS\n";
        for (const Ux of Fx.GeometryTextureDescriptions) {
          const xx = Zx.defines[Ux.defineIndex];
          void 0 !== xx && (Px += `#define ${Ux.define}\n#define ${Ux.defineIndex} ${xx}\n`)
        }
        Zx.objectIdIsRedFormat && (Px += "#define PREPASS_OBJECT_ID_R8\n"), Zx._defines = Px + `#define SCENE_MRT_COUNT ${px.length}\n`
      }
      static _PrepareStringDefines(xx, px) {
        const gx = Fx._Configurations[xx];
        return !!gx?._defines && (px.push(gx._defines), !0)
      }
      static _BindAttachmentsForEffect(xx, px) {
        const gx = Fx._Configurations[xx.currentRenderPassId];
        return !gx?._attachments || (xx.bindAttachments(px._multiTarget ? gx._attachments : gx._colorAttachments), px._multiTarget || void 0 !== gx.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(xx) {
        const px = Fx._Configurations[xx.currentRenderPassId];
        px?._colorAttachments && xx.bindAttachments(px._colorAttachments)
      }
      static _BindColorAttachments(xx) {
        const px = Fx._Configurations[xx.currentRenderPassId];
        return !px?._colorAttachments || (xx.bindAttachments(px._colorAttachments), void 0 !== px.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(xx) {
        const px = Fx._Configurations[xx.currentRenderPassId];
        return !px?._colorAttachments || void 0 !== px.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(xx, px) {
        const gx = Fx._Configurations[xx.currentRenderPassId];
        if (!gx) return;
        const Zx = xx.getAlphaMode(),
          Px = void 0 === gx.defines.PREPASS_COLOR_INDEX || 2 === Zx || 1 === Zx || 17 === Zx;
        px.setFloat("geometryZeroAlphaDiscard", Px ? 1 : 0)
      }
      static AddUniformsAndSamplers(xx, px) {
        xx.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(xx, px) {
        for (const gx of px)
          if (gx.iH)
            for (const px of gx.iH) px._removeDrawWrapper(xx)
      }
      static PrepareDefines(xx, px, gx) {
        if (!gx._arePrePassDirty) return;
        const Zx = Fx._Configurations[xx];
        if (!Zx) return;
        gx.PREPASS = !0;
        let Px = 0;
        for (let Ux = 0; Ux < Fx.GeometryTextureDescriptions.length; Ux++) {
          const xx = Fx.GeometryTextureDescriptions[Ux],
            px = xx.define,
            bx = xx.defineIndex,
            fx = Zx.defines[bx];
          void 0 !== fx ? (gx[px] = !0, gx[bx] = fx, Px++) : (gx[px] = !1, delete gx[bx])
        }
        gx.PREPASS_OBJECT_ID_R8 = Zx.objectIdIsRedFormat, gx.SCENE_MRT_COUNT = Zx._mrtCount ?? Px, gx.BONES_VELOCITY_ENABLED = px.useBones && px.computeBonesUsingShaders && px.skeleton && !px.skeleton.isUsingTextureForMatrices && -1 === Zx.excludedSkinnedMesh.indexOf(px)
      }
      static Bind(xx, px, gx, Zx, Px) {
        const fx = Fx._Configurations[xx];
        if (!fx) return;
        const zx = gx.pG(),
          kx = zx.uN();
        if (fx.reverseCulling && kx.setStateCullFaceType(zx._mirroredCameraPosition ? Px.cullBackFaces : !Px.cullBackFaces), void 0 !== fx.defines.PREPASS_OBJECT_ID_INDEX) {
          const xx = fx.objectIdIsRedFormat ? 255 : 16777215;
          let Zx = gx.uniqueId;
          if (fx.objectIdProvider) Zx = Ux(gx, fx.objectIdProvider, xx);
          else if (Zx > xx) throw new Error(`Invalid geometry object ID ${Zx} for mesh "${gx.name}". Object IDs must be integers between 0 and 0x${xx.toString(16).toUpperCase()}.`);
          px.setFloat("objectId", Zx)
        }
        if (void 0 !== fx.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const xx = fx.meshBlendTagProvider ? bx(gx, fx.meshBlendTagProvider) : gx.meshBlendingTag;
          px.setInt("meshBlendTag", xx)
        }
        if (void 0 !== fx.defines.PREPASS_VELOCITY_INDEX || void 0 !== fx.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const xx = fx._currentWorldMatrices ?? (fx._currentWorldMatrices = {}),
            Px = fx._worldMatrixFrameIds ?? (fx._worldMatrixFrameIds = {});
          if (xx[gx.uniqueId] || (xx[gx.uniqueId] = Zx.clone(), fx.previousWorldMatrices[gx.uniqueId] = Zx.clone()), Px[gx.uniqueId] !== kx.frameId && (fx.previousWorldMatrices[gx.uniqueId].iJ(xx[gx.uniqueId]), Px[gx.uniqueId] = kx.frameId), xx[gx.uniqueId].iJ(Zx), -1 === fx.lastUpdateFrameId ? (fx.lastUpdateFrameId = kx.frameId, fx.previousViewProjection.iJ(zx.getTransformMatrix()), fx.currentViewProjection.iJ(zx.getTransformMatrix())) : fx.currentViewProjection.updateFlag !== zx.getTransformMatrix().updateFlag ? (fx.lastUpdateFrameId = kx.frameId, fx.previousViewProjection.iJ(fx.currentViewProjection), fx.currentViewProjection.iJ(zx.getTransformMatrix())) : fx.lastUpdateFrameId !== kx.frameId && (fx.lastUpdateFrameId = kx.frameId, fx.previousViewProjection.iJ(fx.currentViewProjection)), px.setMatrix("previousWorld", fx.previousWorldMatrices[gx.uniqueId]), px.setMatrix("previousViewProjection", fx.previousViewProjection), gx.useBones && gx.computeBonesUsingShaders && gx.skeleton) {
            const xx = gx.skeleton;
            if (!xx.isUsingTextureForMatrices || -1 === px.getUniformIndex("boneTextureInfo")) {
              const Zx = xx.getTransformMatrices(gx);
              Zx && (fx.previousBones[gx.uniqueId] || (fx.previousBones[gx.uniqueId] = Zx.slice()), px.setMatrices("mPreviousBones", fx.previousBones[gx.uniqueId]), fx.previousBones[gx.uniqueId].set(Zx))
            }
          }
        }
      }
    }
    Fx.GeometryTextureDescriptions = [{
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
    }], Fx._Configurations = {}
  },
  44466: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      h: () => Nx
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(44010),
      bx = gx(43975);
    const Fx = new RegExp("^([gimus]+)!");
    class fx {
      constructor(xx) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = xx, this._scene = xx.pG(), this._engine = this._scene.uN()
      }
      _addPlugin(xx) {
        for (let Zx = 0; Zx < this._plugins.length; ++Zx)
          if (this._plugins[Zx].name === xx.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !xx.isCompatible(this._material.shaderLanguage)) throw `The plugin "${xx.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const px = xx.getClassName();
        fx._MaterialPluginClassToMainDefine[px] || (fx._MaterialPluginClassToMainDefine[px] = "MATERIALPLUGIN_" + ++fx._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (xx, px) => this._handlePluginEvent(xx, px), this._plugins.push(xx), this._plugins.sort(((xx, px) => xx.priority - px.priority)), this._codeInjectionPoints = {};
        const gx = {};
        gx[fx._MaterialPluginClassToMainDefine[px]] = {
          type: "boolean",
          default: !0
        };
        for (const Zx of this._plugins) Zx.collectDefines(gx), this._collectPointNames("vertex", Zx.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", Zx.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = gx, !0
      }
      _activatePlugin(xx) {
        -1 === this._activePlugins.indexOf(xx) && (this._activePlugins.push(xx), this._activePlugins.sort(((xx, px) => xx.priority - px.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), xx.registerForExtraEvents && (this._activePluginsForExtraEvents.push(xx), this._activePluginsForExtraEvents.sort(((xx, px) => xx.priority - px.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(xx) {
        for (let px = 0; px < this._plugins.length; ++px)
          if (this._plugins[px].name === xx) return this._plugins[px];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(xx) {
        let px = !0;
        for (const gx of this._activePlugins) px = px && gx.isReadyForSubMesh(xx.defines, this._scene, this._engine, xx.subMesh);
        xx.isReadyForSubMesh = px
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(xx) {
        for (const px of this._activePlugins) px.prepareDefinesBeforeAttributes(xx.defines, this._scene, xx.mesh)
      }
      _handlePluginEventPrepareDefines(xx) {
        for (const px of this._activePlugins) px.prepareDefines(xx.defines, this._scene, xx.mesh)
      }
      _handlePluginEventHardBindForSubMesh(xx) {
        for (const px of this._activePluginsForExtraEvents) px.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, xx.subMesh)
      }
      _handlePluginEventBindForSubMesh(xx) {
        for (const px of this._activePlugins) px.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, xx.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(xx) {
        let px = !1;
        for (const gx of this._activePluginsForExtraEvents)
          if (px = gx.hasRenderTargetTextures(), px) break;
        xx.hasRenderTargetTextures = px
      }
      _handlePluginEventFillRenderTargetTextures(xx) {
        for (const px of this._activePluginsForExtraEvents) px.fillRenderTargetTextures(xx.renderTargets)
      }
      _handlePluginEvent(xx, px) {
        switch (xx) {
          case 512: {
            const xx = px;
            for (const px of this._activePlugins) px.getActiveTextures(xx.activeTextures);
            break
          }
          case 256: {
            const xx = px;
            for (const px of this._activePlugins) px.getAnimatables(xx.animatables);
            break
          }
          case 1024: {
            const xx = px;
            let gx = !1;
            for (const px of this._activePlugins)
              if (gx = px.hasTexture(xx.texture), gx) break;
            xx.hasTexture = gx;
            break
          }
          case 2: {
            const xx = px;
            for (const px of this._plugins) px.dispose(xx.forceDisposeTextures);
            break
          }
          case 4:
            px.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const xx = px;
            for (const px of this._activePlugins) xx.fallbackRank = px.addFallbacks(xx.defines, xx.fallbacks, xx.fallbackRank), px.getAttributes(xx.attributes, this._scene, xx.mesh);
            this._uniformList.length > 0 && xx.uniforms.push(...this._uniformList), this._samplerList.length > 0 && xx.samplers.push(...this._samplerList), this._uboList.length > 0 && xx.uniformBuffersNames.push(...this._uboList), xx.customCode = this._injectCustomCode(xx, xx.customCode);
            break
          }
          case 8: {
            const xx = px;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const gx = 1 === this._material.shaderLanguage;
            for (const px of this._plugins) {
              const Zx = px.getUniforms(this._material.shaderLanguage);
              if (Zx) {
                if (Zx.ubo)
                  for (const px of Zx.ubo) {
                    if (px.size && px.type) {
                      const Zx = px.arraySize ?? 0;
                      if (xx.ubo.addUniform(px.name, px.size, Zx), gx) {
                        let xx;
                        switch (px.type) {
                          case "mat4":
                            xx = "mat4x4f";
                            break;
                          case "float":
                            xx = "f32";
                            break;
                          default:
                            xx = `${px.type}f`
                        }
                        this._uboDeclaration += Zx > 0 ? `uniform ${px.name}: array<${xx}, ${Zx}>;\n` : `uniform ${px.name}: ${xx};\n`
                      } else this._uboDeclaration += `${px.type} ${px.name}${Zx>0?`[${Zx}]`:""};\n`
                    }
                    this._uniformList.push(px.name)
                  }
                Zx.vertex && (this._vertexDeclaration += Zx.vertex + "\n"), Zx.fragment && (this._fragmentDeclaration += Zx.fragment + "\n"), Zx.externalUniforms && this._uniformList.push(...Zx.externalUniforms)
              }
              px.getSamplers(this._samplerList), px.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(xx, px) {
        if (px)
          for (const gx in px) this._codeInjectionPoints[xx] || (this._codeInjectionPoints[xx] = {}), this._codeInjectionPoints[xx][gx] = !0
      }
      _injectCustomCode(xx, px) {
        return (gx, Zx) => {
          px && (Zx = px(gx, Zx)), this._uboDeclaration && (Zx = Zx.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (Zx = Zx.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (Zx = Zx.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const Px = this._codeInjectionPoints?.[gx];
          if (!Px) return Zx;
          let fx = null;
          for (let px in Px) {
            let Px = "";
            for (const Zx of this._activePlugins) {
              const Fx = this._material.shaderLanguage;
              let zx = Zx.getCustomCode(gx, Fx)?.[px];
              zx && (Zx.resolveIncludes && (null === fx && (fx = {
                defines: [],
                indexParameters: xx.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: bx.e.GetShadersRepository(Fx),
                includesShadersStore: bx.e.GetIncludesShadersStore(Fx),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                cbx: this._engine.cbx,
                processCodeAfterIncludes: void 0
              }), fx.isFragment = "fragment" === gx, (0, Ux.g)(zx, fx, (xx => zx = xx))), Px += zx + "\n")
            }
            if (Px.length > 0)
              if ("!" === px.charAt(0)) {
                px = px.substring(1);
                let xx = "g";
                if ("!" === px.charAt(0)) xx = "", px = px.substring(1);
                else {
                  const gx = Fx.exec(px);
                  gx && gx.length >= 2 && (xx = gx[1], px = px.substring(xx.length + 1))
                }
                xx.indexOf("g") < 0 && (xx += "g");
                const gx = new RegExp(px, xx);
                let Ux = gx.exec(Zx);
                for (; null !== Ux;) {
                  const {
                    index: xx
                  } = Ux, px = zx(Px, Ux);
                  Zx = Zx.substring(0, xx) + px + Zx.substring(xx + Ux[0].length), gx.lastIndex = xx + px.length, Ux = gx.exec(Zx)
                }
              } else {
                const xx = "#define " + px;
                Zx = Zx.replace(xx, "\n" + Px + "\n" + xx)
              }
          }
          return Zx
        }
      }
    }
    fx._MaterialPluginClassToMainDefine = {}, fx._MaterialPluginCounter = 0;

    function zx(xx, px) {
      return xx.replace(/\$(\d+)/g, ((xx, gx) => {
        const Zx = Number(gx);
        return Zx < px.length ? px[Zx] : ""
      }))
    }
    var kx = gx(44143),
      sx = gx(40711);
    let ax = (() => {
        var xx;
        let px, gx, Ux, bx, Fx = [],
          zx = [],
          sx = [],
          ax = [],
          wx = [],
          Nx = [],
          lx = [],
          Ix = [];
        return xx = class {
          isCompatible(xx) {
            return 0 === xx
          }
          _enable(xx) {
            xx && this._pluginManager._activatePlugin(this)
          }
          constructor(xx, px, gx, Px) {
            let Ux = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              bx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              kx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, Zx.l)(this, Fx, void 0), this.priority = ((0, Zx.l)(this, zx), (0, Zx.l)(this, sx, 500)), this.resolveIncludes = ((0, Zx.l)(this, ax), (0, Zx.l)(this, wx, !1)), this.registerForExtraEvents = ((0, Zx.l)(this, Nx), (0, Zx.l)(this, lx, !1)), this.doNotSerialize = ((0, Zx.l)(this, Ix), !1), this._material = xx, this.name = px, this.priority = gx, this.resolveIncludes = kx, xx.pluginManager || (xx.pluginManager = new fx(xx), xx.sG.add((() => {
              xx.pluginManager = void 0
            }))), this._pluginDefineNames = Px, this._pluginManager = xx.pluginManager, Ux && this._pluginManager._addPlugin(this), bx && this._enable(!0), this.markAllDefinesAsDirty = xx._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(xx, px, gx, Zx) {
            return !0
          }
          hardBindForSubMesh(xx, px, gx, Zx) {}
          bindForSubMesh(xx, px, gx, Zx) {}
          dispose(xx) {}
          getCustomCode(xx) {
            return null
          }
          collectDefines(xx) {
            if (this._pluginDefineNames)
              for (const px of Object.keys(this._pluginDefineNames)) {
                if ("_" === px[0]) continue;
                const gx = typeof this._pluginDefineNames[px];
                xx[px] = {
                  type: "number" === gx ? "number" : "string" === gx ? "string" : "boolean" === gx ? "boolean" : "object",
                  default: this._pluginDefineNames[px]
                }
              }
          }
          prepareDefinesBeforeAttributes(xx, px, gx) {}
          prepareDefines(xx, px, gx) {}
          hasTexture(xx) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(xx) {}
          getActiveTextures(xx) {}
          getAnimatables(xx) {}
          addFallbacks(xx, px, gx) {
            return gx
          }
          getSamplers(xx) {}
          getAttributes(xx, px, gx) {}
          getUniformBuffersNames(xx) {}
          getUniforms() {
            return {}
          }
          copyTo(xx) {
            kx.e.Clone((() => xx), this)
          }
          serialize() {
            return kx.e.Serialize(this)
          }
          parse(xx, px, gx) {
            kx.e.Parse((() => this), xx, px, gx)
          }
        }, (() => {
          const fx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          px = [(0, Px.L)()], gx = [(0, Px.L)()], Ux = [(0, Px.L)()], bx = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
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
            metadata: fx
          }, Fx, zx), (0, Zx.h)(null, null, gx, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: xx => "priority" in xx,
              get: xx => xx.priority,
              set: (xx, px) => {
                xx.priority = px
              }
            },
            metadata: fx
          }, sx, ax), (0, Zx.h)(null, null, Ux, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: xx => "resolveIncludes" in xx,
              get: xx => xx.resolveIncludes,
              set: (xx, px) => {
                xx.resolveIncludes = px
              }
            },
            metadata: fx
          }, wx, Nx), (0, Zx.h)(null, null, bx, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: xx => "registerForExtraEvents" in xx,
              get: xx => xx.registerForExtraEvents,
              set: (xx, px) => {
                xx.registerForExtraEvents = px
              }
            },
            metadata: fx
          }, lx, Ix), fx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fx
          })
        })(), xx
      })(),
      wx = !1;

    function Nx() {
      wx || (wx = !0, (0, sx.f)("BABYLON.MaterialPluginBase", ax))
    }
  },
  44381: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    class Zx {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(xx) {
        xx.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(xx) {}
      bindForSubMesh(xx, px, gx, Zx, Px) {
        if (px.prePassRenderer && px.prePassRenderer.enabled && px.prePassRenderer.currentRTisSceneRT && (-1 !== px.prePassRenderer.getIndex(2) || -1 !== px.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[gx.uniqueId] || (this.previousWorldMatrices[gx.uniqueId] = Zx.clone()), this.previousViewProjection || (this.previousViewProjection = px.getTransformMatrix().clone(), this.currentViewProjection = px.getTransformMatrix().clone());
          const Px = px.uN();
          this.currentViewProjection.updateFlag !== px.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = Px.frameId, this.previousViewProjection.iJ(this.currentViewProjection), this.currentViewProjection.iJ(px.getTransformMatrix())) : this._lastUpdateFrameId !== Px.frameId && (this._lastUpdateFrameId = Px.frameId, this.previousViewProjection.iJ(this.currentViewProjection)), xx.setMatrix("previousWorld", this.previousWorldMatrices[gx.uniqueId]), xx.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[gx.uniqueId] = Zx.clone()
        }
      }
    }
  },
  44495: (xx, px, gx) => {
    function Zx(xx) {
      return class extends xx {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    gx.d(px, {
      c: () => Zx
    })
  },
  44367: (xx, px, gx) => {
    gx.d(px, {
      StandardMaterial: () => Zx.f
    });
    var Zx = gx(44372);
    (0, Zx.e)()
  },
  44372: (xx, px, gx) => {
    gx.d(px, {
      e: () => Qx,
      f: () => Dx
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(44223),
      bx = gx(44208),
      Fx = gx(40779),
      fx = gx(44259),
      zx = gx(44381),
      kx = gx(44383),
      sx = gx(44231),
      ax = gx(44391),
      wx = gx(44389),
      Nx = gx(44447),
      lx = gx(44442),
      Ix = gx(44455),
      cx = gx(44463),
      vx = gx(44437),
      dx = gx(44474),
      Yx = gx(44430),
      qx = gx(44143),
      hx = gx(44478),
      nx = gx(44481),
      ox = gx(44489),
      Lx = gx(44495),
      Tx = gx(44501),
      Cx = gx(40711),
      Hx = gx(44002);
    const Bx = {
      effect: null,
      subMesh: null
    };
    class ex extends((0, Lx.c)((0, ox.b)(wx.c))) {}
    class Xx extends((0, kx.e)(ex)) {
      constructor(xx) {
        super(xx), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class yx extends((0, Tx.d)(Nx.d)) {}
    let Dx = (() => {
        var xx, px, kx, wx, ox, Lx, Tx, Cx, Hx, ex, Dx, Jx, Qx, Kx, Wx, tx, Ox, Vx, Mx, Gx, Sx, ux, ix, rx, mx, Ex, jx, Rx, Ax, xp, pp, gp, Zp;
        let Pp, Up, bp, Fp, fp, zp, kp, sp, ap, wp, Np, lp, Ip, cp, vp, dp, Yp, qp, hp, np, op, Lp, Tp, Cp, Hp, Bp, ep, Xp, yp, Dp, Jp, Qp, Kp, Wp, tp, Op, Vp, Mp, Gp, Sp, ip, rp, mp, Ep, jp, Rp, Ap, xg, pg, gg, Zg, Pg, Ug, bg, Fg, fg, zg, kg, sg, ag, wg, Ng, lg, Ig, cg, vg, dg, Yg, qg, hg, ng, og, Lg, Tg = yx,
          Cg = [],
          Hg = [],
          Bg = [],
          eg = [],
          Xg = [],
          yg = [],
          Dg = [],
          Jg = [],
          Qg = [],
          Kg = [],
          Wg = [],
          tg = [],
          Og = [],
          Vg = [],
          Mg = [],
          Gg = [],
          Sg = [],
          ug = [],
          ig = [],
          rg = [],
          mg = [],
          Eg = [],
          jg = [],
          Rg = [],
          Ag = [],
          xZ = [],
          pZ = [],
          gZ = [],
          ZZ = [],
          PZ = [],
          UZ = [],
          bZ = [],
          FZ = [],
          fZ = [],
          zZ = [],
          kZ = [],
          sZ = [],
          aZ = [],
          wZ = [],
          NZ = [],
          lZ = [],
          IZ = [],
          cZ = [],
          vZ = [],
          dZ = [],
          YZ = [],
          qZ = [],
          hZ = [],
          nZ = [],
          oZ = [],
          LZ = [],
          TZ = [],
          CZ = [],
          HZ = [],
          BZ = [],
          eZ = [],
          XZ = [],
          yZ = [],
          DZ = [],
          JZ = [],
          QZ = [],
          KZ = [],
          WZ = [],
          tZ = [],
          OZ = [],
          VZ = [],
          MZ = [],
          GZ = [],
          SZ = [],
          uZ = [],
          iZ = [],
          rZ = [],
          mZ = [],
          EZ = [],
          jZ = [],
          RZ = [],
          AZ = [],
          xP = [],
          pP = [],
          gP = [],
          ZP = [],
          PP = [],
          UP = [],
          bP = [],
          FP = [],
          fP = [],
          zP = [],
          kP = [],
          sP = [],
          aP = [],
          wP = [],
          NP = [],
          lP = [],
          IP = [],
          cP = [],
          vP = [],
          dP = [],
          YP = [],
          qP = [],
          hP = [],
          nP = [],
          oP = [],
          LP = [],
          TP = [],
          CP = [],
          HP = [],
          BP = [],
          eP = [],
          XP = [],
          yP = [],
          DP = [],
          JP = [],
          QP = [],
          KP = [],
          WP = [],
          tP = [],
          OP = [],
          VP = [],
          MP = [],
          GP = [],
          SP = [],
          uP = [],
          iP = [],
          rP = [],
          mP = [],
          EP = [],
          jP = [],
          RP = [],
          AP = [],
          xU = [],
          pU = [],
          gU = [],
          ZU = [],
          PU = [],
          UU = [],
          bU = [],
          FU = [],
          fU = [],
          zU = [],
          kU = [],
          sU = [],
          aU = [],
          wU = [],
          NU = [],
          lU = [],
          IU = [];
        return xx = class extends Tg {
          get diffuseTexture() {
            return (0, Zx.b)(this, px, "f")
          }
          set diffuseTexture(xx) {
            (0, Zx.d)(this, px, xx, "f")
          }
          get ambientTexture() {
            return (0, Zx.b)(this, kx, "f")
          }
          set ambientTexture(xx) {
            (0, Zx.d)(this, kx, xx, "f")
          }
          get opacityTexture() {
            return (0, Zx.b)(this, wx, "f")
          }
          set opacityTexture(xx) {
            (0, Zx.d)(this, wx, xx, "f")
          }
          get reflectionTexture() {
            return (0, Zx.b)(this, ox, "f")
          }
          set reflectionTexture(xx) {
            (0, Zx.d)(this, ox, xx, "f")
          }
          get emissiveTexture() {
            return (0, Zx.b)(this, Lx, "f")
          }
          set emissiveTexture(xx) {
            (0, Zx.d)(this, Lx, xx, "f")
          }
          get specularTexture() {
            return (0, Zx.b)(this, Tx, "f")
          }
          set specularTexture(xx) {
            (0, Zx.d)(this, Tx, xx, "f")
          }
          get bumpTexture() {
            return (0, Zx.b)(this, Cx, "f")
          }
          set bumpTexture(xx) {
            (0, Zx.d)(this, Cx, xx, "f")
          }
          get lightmapTexture() {
            return (0, Zx.b)(this, Hx, "f")
          }
          set lightmapTexture(xx) {
            (0, Zx.d)(this, Hx, xx, "f")
          }
          get refractionTexture() {
            return (0, Zx.b)(this, ex, "f")
          }
          set refractionTexture(xx) {
            (0, Zx.d)(this, ex, xx, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, Zx.b)(this, Dx, "f")
          }
          set useAlphaFromDiffuseTexture(xx) {
            (0, Zx.d)(this, Dx, xx, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, Zx.b)(this, Jx, "f")
          }
          set useEmissiveAsIllumination(xx) {
            (0, Zx.d)(this, Jx, xx, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, Zx.b)(this, Qx, "f")
          }
          set linkEmissiveWithDiffuse(xx) {
            (0, Zx.d)(this, Qx, xx, "f")
          }
          get useSpecularOverAlpha() {
            return (0, Zx.b)(this, Kx, "f")
          }
          set useSpecularOverAlpha(xx) {
            (0, Zx.d)(this, Kx, xx, "f")
          }
          get useReflectionOverAlpha() {
            return (0, Zx.b)(this, Wx, "f")
          }
          set useReflectionOverAlpha(xx) {
            (0, Zx.d)(this, Wx, xx, "f")
          }
          get disableLighting() {
            return (0, Zx.b)(this, tx, "f")
          }
          set disableLighting(xx) {
            (0, Zx.d)(this, tx, xx, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, Zx.b)(this, Ox, "f")
          }
          set useObjectSpaceNormalMap(xx) {
            (0, Zx.d)(this, Ox, xx, "f")
          }
          get useParallax() {
            return (0, Zx.b)(this, Vx, "f")
          }
          set useParallax(xx) {
            (0, Zx.d)(this, Vx, xx, "f")
          }
          get useParallaxOcclusion() {
            return (0, Zx.b)(this, Mx, "f")
          }
          set useParallaxOcclusion(xx) {
            (0, Zx.d)(this, Mx, xx, "f")
          }
          get roughness() {
            return (0, Zx.b)(this, Gx, "f")
          }
          set roughness(xx) {
            (0, Zx.d)(this, Gx, xx, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, Zx.b)(this, Sx, "f")
          }
          set useLightmapAsShadowmap(xx) {
            (0, Zx.d)(this, Sx, xx, "f")
          }
          get diffuseFresnelParameters() {
            return (0, Zx.b)(this, ux, "f")
          }
          set diffuseFresnelParameters(xx) {
            (0, Zx.d)(this, ux, xx, "f")
          }
          get opacityFresnelParameters() {
            return (0, Zx.b)(this, ix, "f")
          }
          set opacityFresnelParameters(xx) {
            (0, Zx.d)(this, ix, xx, "f")
          }
          get reflectionFresnelParameters() {
            return (0, Zx.b)(this, rx, "f")
          }
          set reflectionFresnelParameters(xx) {
            (0, Zx.d)(this, rx, xx, "f")
          }
          get refractionFresnelParameters() {
            return (0, Zx.b)(this, mx, "f")
          }
          set refractionFresnelParameters(xx) {
            (0, Zx.d)(this, mx, xx, "f")
          }
          get emissiveFresnelParameters() {
            return (0, Zx.b)(this, Ex, "f")
          }
          set emissiveFresnelParameters(xx) {
            (0, Zx.d)(this, Ex, xx, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, Zx.b)(this, jx, "f")
          }
          set useReflectionFresnelFromSpecular(xx) {
            (0, Zx.d)(this, jx, xx, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, Zx.b)(this, Rx, "f")
          }
          set useGlossinessFromSpecularMapAlpha(xx) {
            (0, Zx.d)(this, Rx, xx, "f")
          }
          get maxSimultaneousLights() {
            return (0, Zx.b)(this, Ax, "f")
          }
          set maxSimultaneousLights(xx) {
            (0, Zx.d)(this, Ax, xx, "f")
          }
          get invertNormalMapX() {
            return (0, Zx.b)(this, xp, "f")
          }
          set invertNormalMapX(xx) {
            (0, Zx.d)(this, xp, xx, "f")
          }
          get invertNormalMapY() {
            return (0, Zx.b)(this, pp, "f")
          }
          set invertNormalMapY(xx) {
            (0, Zx.d)(this, pp, xx, "f")
          }
          get twoSidedLighting() {
            return (0, Zx.b)(this, gp, "f")
          }
          set twoSidedLighting(xx) {
            (0, Zx.d)(this, gp, xx, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, Zx.b)(this, Zp, "f")
          }
          set applyDecalMapAfterDetailMap(xx) {
            (0, Zx.d)(this, Zp, xx, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(gx, Px) {
            super(gx, Px, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || xx.ForceGLSL), this._diffuseTexture = (0, Zx.l)(this, Cg, null), px.set(this, ((0, Zx.l)(this, Hg), (0, Zx.l)(this, Bg, void 0))), this._ambientTexture = ((0, Zx.l)(this, eg), (0, Zx.l)(this, Xg, null)), kx.set(this, ((0, Zx.l)(this, yg), (0, Zx.l)(this, Dg, void 0))), this._opacityTexture = ((0, Zx.l)(this, Jg), (0, Zx.l)(this, Qg, null)), wx.set(this, ((0, Zx.l)(this, Kg), (0, Zx.l)(this, Wg, void 0))), this._reflectionTexture = ((0, Zx.l)(this, tg), (0, Zx.l)(this, Og, null)), ox.set(this, ((0, Zx.l)(this, Vg), (0, Zx.l)(this, Mg, void 0))), this._emissiveTexture = ((0, Zx.l)(this, Gg), (0, Zx.l)(this, Sg, null)), Lx.set(this, ((0, Zx.l)(this, ug), (0, Zx.l)(this, ig, void 0))), this._specularTexture = ((0, Zx.l)(this, rg), (0, Zx.l)(this, mg, null)), Tx.set(this, ((0, Zx.l)(this, Eg), (0, Zx.l)(this, jg, void 0))), this._bumpTexture = ((0, Zx.l)(this, Rg), (0, Zx.l)(this, Ag, null)), Cx.set(this, ((0, Zx.l)(this, xZ), (0, Zx.l)(this, pZ, void 0))), this._lightmapTexture = ((0, Zx.l)(this, gZ), (0, Zx.l)(this, ZZ, null)), Hx.set(this, ((0, Zx.l)(this, PZ), (0, Zx.l)(this, UZ, void 0))), this._refractionTexture = ((0, Zx.l)(this, bZ), (0, Zx.l)(this, FZ, null)), ex.set(this, ((0, Zx.l)(this, fZ), (0, Zx.l)(this, zZ, void 0))), this.ambientColor = ((0, Zx.l)(this, kZ), (0, Zx.l)(this, sZ, new Fx.b(0, 0, 0))), this.diffuseColor = ((0, Zx.l)(this, aZ), (0, Zx.l)(this, wZ, new Fx.b(1, 1, 1))), this.specularColor = ((0, Zx.l)(this, NZ), (0, Zx.l)(this, lZ, new Fx.b(1, 1, 1))), this.emissiveColor = ((0, Zx.l)(this, IZ), (0, Zx.l)(this, cZ, new Fx.b(0, 0, 0))), this.specularPower = ((0, Zx.l)(this, vZ), (0, Zx.l)(this, dZ, 64)), this._useAlphaFromDiffuseTexture = ((0, Zx.l)(this, YZ), (0, Zx.l)(this, qZ, !1)), Dx.set(this, ((0, Zx.l)(this, hZ), (0, Zx.l)(this, nZ, void 0))), this._useEmissiveAsIllumination = ((0, Zx.l)(this, oZ), (0, Zx.l)(this, LZ, !1)), Jx.set(this, ((0, Zx.l)(this, TZ), (0, Zx.l)(this, CZ, void 0))), this._linkEmissiveWithDiffuse = ((0, Zx.l)(this, HZ), (0, Zx.l)(this, BZ, !1)), Qx.set(this, ((0, Zx.l)(this, eZ), (0, Zx.l)(this, XZ, void 0))), this._useSpecularOverAlpha = ((0, Zx.l)(this, yZ), (0, Zx.l)(this, DZ, !1)), Kx.set(this, ((0, Zx.l)(this, JZ), (0, Zx.l)(this, QZ, void 0))), this._useReflectionOverAlpha = ((0, Zx.l)(this, KZ), (0, Zx.l)(this, WZ, !1)), Wx.set(this, ((0, Zx.l)(this, tZ), (0, Zx.l)(this, OZ, void 0))), this._disableLighting = ((0, Zx.l)(this, VZ), (0, Zx.l)(this, MZ, !1)), tx.set(this, ((0, Zx.l)(this, GZ), (0, Zx.l)(this, SZ, void 0))), this._useObjectSpaceNormalMap = ((0, Zx.l)(this, uZ), (0, Zx.l)(this, iZ, !1)), Ox.set(this, ((0, Zx.l)(this, rZ), (0, Zx.l)(this, mZ, void 0))), this._useParallax = ((0, Zx.l)(this, EZ), (0, Zx.l)(this, jZ, !1)), Vx.set(this, ((0, Zx.l)(this, RZ), (0, Zx.l)(this, AZ, void 0))), this._useParallaxOcclusion = ((0, Zx.l)(this, xP), (0, Zx.l)(this, pP, !1)), Mx.set(this, ((0, Zx.l)(this, gP), (0, Zx.l)(this, ZP, void 0))), this.parallaxScaleBias = ((0, Zx.l)(this, PP), (0, Zx.l)(this, UP, .05)), this._roughness = ((0, Zx.l)(this, bP), (0, Zx.l)(this, FP, 0)), Gx.set(this, ((0, Zx.l)(this, fP), (0, Zx.l)(this, zP, void 0))), this.indexOfRefraction = ((0, Zx.l)(this, kP), (0, Zx.l)(this, sP, .98)), this.invertRefractionY = ((0, Zx.l)(this, aP), (0, Zx.l)(this, wP, !0)), this.alphaCutOff = ((0, Zx.l)(this, NP), (0, Zx.l)(this, lP, .4)), this._useLightmapAsShadowmap = ((0, Zx.l)(this, IP), (0, Zx.l)(this, cP, !1)), Sx.set(this, ((0, Zx.l)(this, vP), (0, Zx.l)(this, dP, void 0))), this._diffuseFresnelParameters = ((0, Zx.l)(this, YP), (0, Zx.l)(this, qP, void 0)), ux.set(this, ((0, Zx.l)(this, hP), (0, Zx.l)(this, nP, void 0))), this._opacityFresnelParameters = ((0, Zx.l)(this, oP), (0, Zx.l)(this, LP, void 0)), ix.set(this, ((0, Zx.l)(this, TP), (0, Zx.l)(this, CP, void 0))), this._reflectionFresnelParameters = ((0, Zx.l)(this, HP), (0, Zx.l)(this, BP, void 0)), rx.set(this, ((0, Zx.l)(this, eP), (0, Zx.l)(this, XP, void 0))), this._refractionFresnelParameters = ((0, Zx.l)(this, yP), (0, Zx.l)(this, DP, void 0)), mx.set(this, ((0, Zx.l)(this, JP), (0, Zx.l)(this, QP, void 0))), this._emissiveFresnelParameters = ((0, Zx.l)(this, KP), (0, Zx.l)(this, WP, void 0)), Ex.set(this, ((0, Zx.l)(this, tP), (0, Zx.l)(this, OP, void 0))), this._useReflectionFresnelFromSpecular = ((0, Zx.l)(this, VP), (0, Zx.l)(this, MP, !1)), jx.set(this, ((0, Zx.l)(this, GP), (0, Zx.l)(this, SP, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, Zx.l)(this, uP), (0, Zx.l)(this, iP, !1)), Rx.set(this, ((0, Zx.l)(this, rP), (0, Zx.l)(this, mP, void 0))), this._maxSimultaneousLights = ((0, Zx.l)(this, EP), (0, Zx.l)(this, jP, 4)), Ax.set(this, ((0, Zx.l)(this, RP), (0, Zx.l)(this, AP, void 0))), this._invertNormalMapX = ((0, Zx.l)(this, xU), (0, Zx.l)(this, pU, !1)), xp.set(this, ((0, Zx.l)(this, gU), (0, Zx.l)(this, ZU, void 0))), this._invertNormalMapY = ((0, Zx.l)(this, PU), (0, Zx.l)(this, UU, !1)), pp.set(this, ((0, Zx.l)(this, bU), (0, Zx.l)(this, FU, void 0))), this._twoSidedLighting = ((0, Zx.l)(this, fU), (0, Zx.l)(this, zU, !1)), gp.set(this, ((0, Zx.l)(this, kU), (0, Zx.l)(this, sU, void 0))), this._applyDecalMapAfterDetailMap = ((0, Zx.l)(this, aU), (0, Zx.l)(this, wU, !1)), Zp.set(this, ((0, Zx.l)(this, NU), (0, Zx.l)(this, lU, void 0))), this._vertexPullingMetadata = ((0, Zx.l)(this, IU), null), this._renderTargets = new Ux.i(16), this._globalAmbientColor = new Fx.b(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new cx.e(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new zx.c, this.getRenderTargetTextures = () => (this._renderTargets.reset(), xx.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), xx.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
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
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === ax.b.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== ax.b.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(px, gx) {
            let Zx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const Px = gx._drawWrapper;
            if (Px.effect && this.isFrozen && Px._wasPreviouslyReady && Px._wasPreviouslyUsingInstances === Zx) return !0;
            gx.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), gx.materialDefines = new Xx(this._eventInfo.defineNames));
            const Ux = this.pG(),
              bx = gx.materialDefines;
            if (this._isReadyForSubMesh(gx)) return !0;
            const Fx = Ux.uN();
            if (bx._needNormals = (0, Yx.Y)(Ux, px, bx, !0, this._maxSimultaneousLights, this._disableLighting), !(0, Yx.e)(Ux, px, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, Yx.db)(Ux, bx);
            const kx = this.needAlphaBlendingForMesh(px) && this.pG().useOrderIndependentTransparency;
            if ((0, Yx.hb)(Ux, bx, this.canRenderToMRT && !kx), (0, Yx.gb)(Ux, bx, kx), nx.e.PrepareDefines(Fx.currentRenderPassId, px, bx), bx._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, bx._needUVs = !1;
              for (let xx = 1; xx <= 6; ++xx) bx["MAINUV" + xx] = !1;
              if (Ux.texturesEnabled) {
                if (bx.DIFFUSEDIRECTUV = 0, bx.BUMPDIRECTUV = 0, bx.AMBIENTDIRECTUV = 0, bx.OPACITYDIRECTUV = 0, bx.EMISSIVEDIRECTUV = 0, bx.SPECULARDIRECTUV = 0, bx.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && xx.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, Yx._)(this._diffuseTexture, bx, "DIFFUSE")
                } else bx.DIFFUSE = !1;
                if (this._ambientTexture && xx.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, Yx._)(this._ambientTexture, bx, "AMBIENT")
                } else bx.AMBIENT = !1;
                if (this._opacityTexture && xx.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, Yx._)(this._opacityTexture, bx, "OPACITY"), bx.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else bx.OPACITY = !1;
                if (this._reflectionTexture && xx.ReflectionTextureEnabled ? (bx.ROUGHNESS = this._roughness > 0, bx.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (bx.ROUGHNESS = !1, bx.REFLECTIONOVERALPHA = !1), !(0, Yx.W)(Ux, this._reflectionTexture, bx)) return !1;
                if (this._emissiveTexture && xx.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, Yx._)(this._emissiveTexture, bx, "EMISSIVE")
                } else bx.EMISSIVE = !1;
                if (this._lightmapTexture && xx.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, Yx._)(this._lightmapTexture, bx, "LIGHTMAP"), bx.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, bx.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else bx.LIGHTMAP = !1;
                if (this._specularTexture && xx.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, Yx._)(this._specularTexture, bx, "SPECULAR"), bx.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else bx.SPECULAR = !1;
                if (Ux.uN().getCaps().standardDerivatives && this._bumpTexture && xx.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, Yx._)(this._bumpTexture, bx, "BUMP"), bx.PARALLAX = this._useParallax, bx.PARALLAX_RHS = Ux.useRightHandedSystem, bx.PARALLAXOCCLUSION = this._useParallaxOcclusion, bx.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else bx.BUMP = !1, bx.PARALLAX = !1, bx.PARALLAX_RHS = !1, bx.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && xx.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  bx._needUVs = !0, bx.REFRACTION = !0, bx.REFRACTIONMAP_3D = this._refractionTexture.isCube, bx.RGBDREFRACTION = this._refractionTexture.isRGBD, bx.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else bx.REFRACTION = !1;
                bx.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else bx.DIFFUSE = !1, bx.AMBIENT = !1, bx.OPACITY = !1, bx.REFLECTION = !1, bx.EMISSIVE = !1, bx.LIGHTMAP = !1, bx.BUMP = !1, bx.REFRACTION = !1;
              bx.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), bx.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, bx.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, bx.SPECULAROVERALPHA = this._useSpecularOverAlpha, bx.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, bx.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, bx.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(px), bx.TEXTURE_REPETITION_MODE = Fx.version > 1 || Fx.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = bx, this._eventInfo.subMesh = gx, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (bx._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(bx), bx.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, bx.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (bx._areFresnelDirty && (xx.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (bx.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, bx.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, bx.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, bx.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, bx.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, bx.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, bx._needNormals = !0, bx.FRESNEL = !0) : bx.FRESNEL = !1), bx.AREALIGHTUSED || bx.CLUSTLIGHT_BATCH)
              for (let xx = 0; xx < px.lightSources.length; xx++)
                if (!px.lightSources[xx]._isReady()) return !1;
            (0, Yx.bb)(px, Ux, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(px), bx, this._applyDecalMapAfterDetailMap, this._useVertexPulling, gx.getRenderingMesh(), this._isVertexOutputInvariant), (0, Yx.U)(Ux, Fx, this, bx, Zx, null, gx.getRenderingMesh().hasThinInstances), this._eventInfo.defines = bx, this._eventInfo.mesh = px, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Yx.T)(px, bx, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let ax = !1;
            if (bx.isDirty) {
              const Zx = bx._areLightsDisposed;
              bx.markAsProcessed();
              const Px = new Ix.c;
              bx.REFLECTION && Px.addFallback(0, "REFLECTION"), bx.SPECULAR && Px.addFallback(0, "SPECULAR"), bx.BUMP && Px.addFallback(0, "BUMP"), bx.PARALLAX && Px.addFallback(1, "PARALLAX"), bx.PARALLAX_RHS && Px.addFallback(1, "PARALLAX_RHS"), bx.PARALLAXOCCLUSION && Px.addFallback(0, "PARALLAXOCCLUSION"), bx.SPECULAROVERALPHA && Px.addFallback(0, "SPECULAROVERALPHA"), bx.FOG && Px.addFallback(1, "FOG"), bx.POINTSIZE && Px.addFallback(0, "POINTSIZE"), bx.LOGARITHMICDEPTH && Px.addFallback(0, "LOGARITHMICDEPTH"), (0, Yx.E)(bx, Px, this._maxSimultaneousLights), bx.SPECULARTERM && Px.addFallback(0, "SPECULARTERM"), bx.DIFFUSEFRESNEL && Px.addFallback(1, "DIFFUSEFRESNEL"), bx.OPACITYFRESNEL && Px.addFallback(2, "OPACITYFRESNEL"), bx.REFLECTIONFRESNEL && Px.addFallback(3, "REFLECTIONFRESNEL"), bx.EMISSIVEFRESNEL && Px.addFallback(4, "EMISSIVEFRESNEL"), bx.FRESNEL && Px.addFallback(4, "FRESNEL"), bx.MULTIVIEW && Px.addFallback(0, "MULTIVIEW");
              const kx = [fx.h.PositionKind];
              bx.NORMAL && kx.push(fx.h.NormalKind), bx.TANGENT && kx.push(fx.h.TangentKind);
              for (let xx = 1; xx <= 6; ++xx) bx["UV" + xx] && kx.push(`uv${1===xx?"":xx}`);
              bx.VERTEXCOLOR && kx.push(fx.h.ColorKind), (0, Yx.K)(kx, px, bx, Px), (0, Yx.N)(kx, bx), (0, Yx.Q)(kx, px, bx), (0, Yx.G)(kx, px, bx);
              let wx = "default";
              const Nx = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                lx = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, Yx.mb)(Nx, lx, !1);
              const cx = ["Material", "Scene", "Mesh"],
                qx = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: bx.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = Px, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = bx, this._eventInfo.uniforms = Nx, this._eventInfo.attributes = kx, this._eventInfo.samplers = lx, this._eventInfo.uniformBuffersNames = cx, this._eventInfo.customCode = void 0, this._eventInfo.mesh = px, this._eventInfo.indexParameters = qx, this._callbackPluginEventGeneric(128, this._eventInfo), nx.e.AddUniformsAndSamplers(Nx, lx), zx.c.AddUniforms(Nx), zx.c.AddSamplers(lx), sx.d && (sx.d.PrepareUniforms(Nx, bx), sx.d.PrepareSamplers(lx, bx)), (0, Yx.nb)({
                  uniformsNames: Nx,
                  uniformBuffersNames: cx,
                  samplers: lx,
                  defines: bx,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, vx.d)(Nx), this._useVertexPulling) {
                const xx = gx.getRenderingMesh(),
                  px = xx?.geometry;
                px && (this._vertexPullingMetadata = (0, dx.c)(px), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((xx, px) => {
                  Nx.push(`vp_${px}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const hx = {};
              this.customShaderNameResolve && (wx = this.customShaderNameResolve(wx, Nx, cx, lx, bx, kx, hx));
              const ox = bx.toString(),
                Lx = gx.effect,
                Tx = Ux.uN().createEffect(wx, {
                  attributes: kx,
                  uniformsNames: Nx,
                  uniformBuffersNames: cx,
                  samplers: lx,
                  defines: ox,
                  fallbacks: Px,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: qx,
                  processFinalCode: hx.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: bx.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: xx._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, Fx);
              if (this._eventInfo.customCode = void 0, Tx)
                if (this._onEffectCreatedObservable && (Bx.effect = Tx, Bx.subMesh = gx, this._onEffectCreatedObservable.notifyObservers(Bx)), this.allowShaderHotSwapping && Lx && !Tx.isReady()) {
                  if (bx.markAsUnprocessed(), ax = this.isFrozen, Zx) return bx._areLightsDisposed = !0, !1
                } else Ux.resetCachedMaterial(), gx.setEffect(Tx, bx, this._materialContext)
            }
            return !(!gx.effect || !gx.effect.isReady()) && (bx._renderId = Ux.getRenderId(), Px._wasPreviouslyReady = !ax, Px._wasPreviouslyUsingInstances = Zx, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const xx = this._uniformBuffer;
            xx.addUniform("diffuseLeftColor", 4), xx.addUniform("diffuseRightColor", 4), xx.addUniform("opacityParts", 4), xx.addUniform("reflectionLeftColor", 4), xx.addUniform("reflectionRightColor", 4), xx.addUniform("refractionLeftColor", 4), xx.addUniform("refractionRightColor", 4), xx.addUniform("emissiveLeftColor", 4), xx.addUniform("emissiveRightColor", 4), xx.addUniform("vDiffuseInfos", 2), xx.addUniform("vAmbientInfos", 2), xx.addUniform("vOpacityInfos", 2), xx.addUniform("vEmissiveInfos", 2), xx.addUniform("vLightmapInfos", 2), xx.addUniform("vSpecularInfos", 2), xx.addUniform("vBumpInfos", 3), xx.addUniform("diffuseMatrix", 16), xx.addUniform("ambientMatrix", 16), xx.addUniform("opacityMatrix", 16), xx.addUniform("emissiveMatrix", 16), xx.addUniform("lightmapMatrix", 16), xx.addUniform("specularMatrix", 16), xx.addUniform("bumpMatrix", 16), xx.addUniform("vTangentSpaceParams", 2), xx.addUniform("pointSize", 1), xx.addUniform("alphaCutOff", 1), xx.addUniform("refractionMatrix", 16), xx.addUniform("vRefractionInfos", 4), xx.addUniform("vRefractionPosition", 3), xx.addUniform("vRefractionSize", 3), xx.addUniform("vSpecularColor", 4), xx.addUniform("vEmissiveColor", 3), xx.addUniform("vDiffuseColor", 4), xx.addUniform("vAmbientColor", 3), xx.addUniform("cameraInfo", 4), xx.addUniform("vTextureRepetitionHexTilingParams", 4), (0, Yx.jb)(xx, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(px, gx, Zx) {
            const Px = this.pG(),
              Ux = Zx.materialDefines;
            if (!Ux) return;
            const fx = Zx.effect;
            if (!fx) return;
            this._activeEffect = fx, gx.getMeshUniformBuffer().bindToEffect(fx, "Mesh"), gx.transferToEffect(px), this._uniformBuffer.bindToEffect(fx, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Px, gx, px, this.isFrozen), nx.e.Bind(Px.uN().currentRenderPassId, this._activeEffect, gx, px, this);
            const zx = Px.activeCamera;
            zx ? this._uniformBuffer.updateFloat4("cameraInfo", zx.minZ, zx.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const kx = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", kx[0], kx[1], kx[2], kx[3]), this._eventInfo.subMesh = Zx, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Ux.OBJECTSPACE_NORMALMAP && (px.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const sx = this._mustRebind(Px, fx, Zx, gx.visibility),
              ax = Px.uN()._features.needToAlwaysBindUniformBuffers;
            (0, Yx.h)(gx, fx), this._vertexPullingMetadata && (0, dx.b)(fx, this._vertexPullingMetadata);
            const wx = this._uniformBuffer;
            if (sx) {
              if (this.bindViewProjection(fx), !wx.useUbo || !this.isFrozen || !wx.isSync || Zx._drawWrapper._forceRebindOnNextCall) {
                if (xx.FresnelEnabled && Ux.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (wx.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), wx.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const xx = Fx.g.Color3[0];
                    xx.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), wx.updateColor4("opacityParts", xx, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (wx.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), wx.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (wx.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), wx.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (wx.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), wx.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (Ux.ALPHATEST && wx.updateFloat("alphaCutOff", this.alphaCutOff), Px.texturesEnabled && (this._diffuseTexture && xx.DiffuseTextureEnabled && (wx.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, Yx.A)(this._diffuseTexture, wx, "diffuse")), this._ambientTexture && xx.AmbientTextureEnabled && (wx.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, Yx.A)(this._ambientTexture, wx, "ambient")), this._opacityTexture && xx.OpacityTextureEnabled && (wx.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, Yx.A)(this._opacityTexture, wx, "opacity")), (0, Yx.n)(Px, Ux, wx, Fx.b.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && xx.ReflectionTextureEnabled || wx.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && xx.EmissiveTextureEnabled && (wx.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, Yx.A)(this._emissiveTexture, wx, "emissive")), this._lightmapTexture && xx.LightmapTextureEnabled && (wx.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, Yx.A)(this._lightmapTexture, wx, "lightmap")), this._specularTexture && xx.SpecularTextureEnabled && (wx.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, Yx.A)(this._specularTexture, wx, "specular")), this._bumpTexture && Px.uN().getCaps().standardDerivatives && xx.BumpTextureEnabled && (wx.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, Yx.A)(this._bumpTexture, wx, "bump"), Px._mirroredCameraPosition ? wx.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : wx.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && xx.RefractionTextureEnabled)) {
                  let xx = 1;
                  if (this._refractionTexture.isCube || (wx.Dgx("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (xx = this._refractionTexture.depth)), wx.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, xx, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const xx = this._refractionTexture;
                    wx.updateVector3("vRefractionPosition", xx.boundingBoxPosition), wx.updateVector3("vRefractionSize", xx.boundingBoxSize)
                  }
                }
                this.pointsCloud && wx.updateFloat("pointSize", this.pointSize), wx.updateColor4("vSpecularColor", this.specularColor, this.specularPower), wx.updateColor3("vEmissiveColor", xx.EmissiveTextureEnabled ? this.emissiveColor : Fx.b.BlackReadOnly), wx.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), Px.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), wx.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              Px.texturesEnabled && (this._diffuseTexture && xx.DiffuseTextureEnabled && fx.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && xx.AmbientTextureEnabled && fx.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && xx.OpacityTextureEnabled && fx.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && xx.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? fx.setTexture("reflectionCubeSampler", this._reflectionTexture) : fx.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && xx.EmissiveTextureEnabled && fx.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && xx.LightmapTextureEnabled && fx.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && xx.SpecularTextureEnabled && fx.setTexture("specularSampler", this._specularTexture), this._bumpTexture && Px.uN().getCaps().standardDerivatives && xx.BumpTextureEnabled && fx.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && xx.RefractionTextureEnabled && (this._refractionTexture.isCube ? fx.setTexture("refractionCubeSampler", this._refractionTexture) : fx.setTexture("refraction2DSampler", this._refractionTexture))), this.pG().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(gx) && this.pG().depthPeelingRenderer.bind(fx), this._eventInfo.subMesh = Zx, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, vx.f)(fx, this, Px), this.bindEyePosition(fx)
            } else ax && (this._needToBindSceneUbo = !0);
            !sx && this.isFrozen && !ax || !Px.lightsEnabled || this._disableLighting || (0, Yx.r)(Px, gx, fx, Ux, this._maxSimultaneousLights), !sx && this.isFrozen || ((Px.fogEnabled && gx.applyFog && Px.fogMode !== bx.d.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || gx.receiveShadows || Ux.PREPASS || Ux.CLUSTLIGHT_BATCH) && this.bindView(fx), (0, Yx.j)(Px, gx, fx), Ux.NUM_MORPH_INFLUENCERS && (0, Yx.w)(gx, fx), Ux.BAKED_VERTEX_ANIMATION_TEXTURE && gx.bakedVertexAnimationManager?.bind(fx, Ux.INSTANCES), this.useLogarithmicDepth && (0, Yx.u)(Ux, fx, Px), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(gx, this._activeEffect, Zx), wx.update()
          }
          _canBindRunFollower(px, gx, Zx, Px, Ux) {
            const bx = px.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === xx.prototype.isReadyForSubMesh && this.bindForSubMesh === xx.prototype.bindForSubMesh && this._mustRebind === Nx.d.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !gx._features.needToAlwaysBindUniformBuffers && !(bx && bx.enabled && bx.currentRTisSceneRT) && !nx.e._Configurations[gx.currentRenderPassId] && !Px.materialDefines?.OBJECTSPACE_NORMALMAP && !Zx.skeleton && !Ux._bonesComputationForcedToCPU
          }
          _bindRunFollower(xx, px, gx, Zx) {
            this._activeEffect = Zx, px.getMeshUniformBuffer().bindToEffect(Zx, "Mesh"), px.transferToEffect(xx);
            const Px = this._uniformBuffer;
            Px.bindToEffect(Zx, "Material");
            const Ux = this._scene.activeCamera;
            Ux ? Px.updateFloat4("cameraInfo", Ux.minZ, Ux.maxZ, 0, 0) : Px.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const bx = this.textureRepetitionHexTilingParams;
            Px.updateFloat4("vTextureRepetitionHexTilingParams", bx[0], bx[1], bx[2], bx[3]), this._afterBind(px, Zx, gx), Px.update()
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
          dispose(xx, px) {
            px && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(xx, px)
          }
          clone(px) {
            let gx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const Px = qx.e.Clone((() => new xx(px, this.pG())), this, {
              cloneTexturesOnlyOnce: gx
            });
            return Px.name = px, Px.id = px, this.stencil.copyTo(Px.stencil), this._clonePlugins(Px, Zx), Px
          }
          static Parse(px, gx, Zx) {
            const Px = qx.e.Parse((() => new xx(px.name, gx)), px, gx, Zx);
            return px.stencil && Px.stencil.parse(px.stencil, gx, Zx), ax.b._ParsePlugins(px, Px, gx, Zx), Px
          }
          static get DiffuseTextureEnabled() {
            return lx.b.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(xx) {
            lx.b.DiffuseTextureEnabled = xx
          }
          static get DetailTextureEnabled() {
            return lx.b.DetailTextureEnabled
          }
          static set DetailTextureEnabled(xx) {
            lx.b.DetailTextureEnabled = xx
          }
          static get AmbientTextureEnabled() {
            return lx.b.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(xx) {
            lx.b.AmbientTextureEnabled = xx
          }
          static get OpacityTextureEnabled() {
            return lx.b.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(xx) {
            lx.b.OpacityTextureEnabled = xx
          }
          static get ReflectionTextureEnabled() {
            return lx.b.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(xx) {
            lx.b.ReflectionTextureEnabled = xx
          }
          static get EmissiveTextureEnabled() {
            return lx.b.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(xx) {
            lx.b.EmissiveTextureEnabled = xx
          }
          static get SpecularTextureEnabled() {
            return lx.b.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(xx) {
            lx.b.SpecularTextureEnabled = xx
          }
          static get BumpTextureEnabled() {
            return lx.b.BumpTextureEnabled
          }
          static set BumpTextureEnabled(xx) {
            lx.b.BumpTextureEnabled = xx
          }
          static get LightmapTextureEnabled() {
            return lx.b.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(xx) {
            lx.b.LightmapTextureEnabled = xx
          }
          static get RefractionTextureEnabled() {
            return lx.b.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(xx) {
            lx.b.RefractionTextureEnabled = xx
          }
          static get ColorGradingTextureEnabled() {
            return lx.b.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(xx) {
            lx.b.ColorGradingTextureEnabled = xx
          }
          static get FresnelEnabled() {
            return lx.b.FresnelEnabled
          }
          static set FresnelEnabled(xx) {
            lx.b.FresnelEnabled = xx
          }
        }, px = new WeakMap, kx = new WeakMap, wx = new WeakMap, ox = new WeakMap, Lx = new WeakMap, Tx = new WeakMap, Cx = new WeakMap, Hx = new WeakMap, ex = new WeakMap, Dx = new WeakMap, Jx = new WeakMap, Qx = new WeakMap, Kx = new WeakMap, Wx = new WeakMap, tx = new WeakMap, Ox = new WeakMap, Vx = new WeakMap, Mx = new WeakMap, Gx = new WeakMap, Sx = new WeakMap, ux = new WeakMap, ix = new WeakMap, rx = new WeakMap, mx = new WeakMap, Ex = new WeakMap, jx = new WeakMap, Rx = new WeakMap, Ax = new WeakMap, xp = new WeakMap, pp = new WeakMap, gp = new WeakMap, Zp = new WeakMap, (() => {
          const px = "function" === typeof Symbol && Symbol.metadata ? Object.create(Tg[Symbol.metadata] ?? null) : void 0;
          Pp = [(0, Px.C)("diffuseTexture")], Up = [(0, Px.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], bp = [(0, Px.C)("ambientTexture")], Fp = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], fp = [(0, Px.C)("opacityTexture")], zp = [(0, Px.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], kp = [(0, Px.C)("reflectionTexture")], sp = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], ap = [(0, Px.C)("emissiveTexture")], wp = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], Np = [(0, Px.C)("specularTexture")], lp = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], Ip = [(0, Px.C)("bumpTexture")], cp = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], vp = [(0, Px.C)("lightmapTexture")], dp = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], Yp = [(0, Px.C)("refractionTexture")], qp = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], hp = [(0, Px.p)("ambient")], np = [(0, Px.p)("diffuse")], op = [(0, Px.p)("specular")], Lp = [(0, Px.p)("emissive")], Tp = [(0, Px.L)()], Cp = [(0, Px.L)("useAlphaFromDiffuseTexture")], Hp = [() => ({
            init(xx) {
              return void 0 === xx && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = xx), xx
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(xx) {
              this._useAlphaFromDiffuseTexture = xx
            }
          })], Bp = [(0, Px.L)("useEmissiveAsIllumination")], ep = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], Xp = [(0, Px.L)("linkEmissiveWithDiffuse")], yp = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], Dp = [(0, Px.L)("useSpecularOverAlpha")], Jp = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], Qp = [(0, Px.L)("useReflectionOverAlpha")], Kp = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], Wp = [(0, Px.L)("disableLighting")], tp = [(0, Px.h)("_markAllSubMeshesAsLightsDirty")], Op = [(0, Px.L)("useObjectSpaceNormalMap")], Vp = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], Mp = [(0, Px.L)("useParallax")], Gp = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], Sp = [(0, Px.L)("useParallaxOcclusion")], ip = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], rp = [(0, Px.L)()], mp = [(0, Px.L)("roughness")], Ep = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], jp = [(0, Px.L)()], Rp = [(0, Px.L)()], Ap = [(0, Px.L)()], xg = [(0, Px.L)("useLightmapAsShadowmap")], pg = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], gg = [(0, Px.t)("diffuseFresnelParameters")], Zg = [(0, Px.h)("_markAllSubMeshesAsFresnelDirty")], Pg = [(0, Px.t)("opacityFresnelParameters")], Ug = [(0, Px.h)("_markAllSubMeshesAsFresnelAndMiscDirty")], bg = [(0, Px.t)("reflectionFresnelParameters")], Fg = [(0, Px.h)("_markAllSubMeshesAsFresnelDirty")], fg = [(0, Px.t)("refractionFresnelParameters")], zg = [(0, Px.h)("_markAllSubMeshesAsFresnelDirty")], kg = [(0, Px.t)("emissiveFresnelParameters")], sg = [(0, Px.h)("_markAllSubMeshesAsFresnelDirty")], ag = [(0, Px.L)("useReflectionFresnelFromSpecular")], wg = [(0, Px.h)("_markAllSubMeshesAsFresnelDirty")], Ng = [(0, Px.L)("useGlossinessFromSpecularMapAlpha")], lg = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], Ig = [(0, Px.L)("maxSimultaneousLights")], cg = [(0, Px.h)("_markAllSubMeshesAsLightsDirty")], vg = [(0, Px.L)("invertNormalMapX")], dg = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], Yg = [(0, Px.L)("invertNormalMapY")], qg = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], hg = [(0, Px.L)("twoSidedLighting")], ng = [(0, Px.h)("_markAllSubMeshesAsTexturesDirty")], og = [(0, Px.L)("applyDecalMapAfterDetailMap")], Lg = [(0, Px.h)("_markAllSubMeshesAsMiscDirty")], (0, Zx.h)(xx, null, Up, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "diffuseTexture" in xx,
              get: xx => xx.diffuseTexture,
              set: (xx, px) => {
                xx.diffuseTexture = px
              }
            },
            metadata: px
          }, Bg, eg), (0, Zx.h)(xx, null, Fp, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "ambientTexture" in xx,
              get: xx => xx.ambientTexture,
              set: (xx, px) => {
                xx.ambientTexture = px
              }
            },
            metadata: px
          }, Dg, Jg), (0, Zx.h)(xx, null, zp, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "opacityTexture" in xx,
              get: xx => xx.opacityTexture,
              set: (xx, px) => {
                xx.opacityTexture = px
              }
            },
            metadata: px
          }, Wg, tg), (0, Zx.h)(xx, null, sp, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "reflectionTexture" in xx,
              get: xx => xx.reflectionTexture,
              set: (xx, px) => {
                xx.reflectionTexture = px
              }
            },
            metadata: px
          }, Mg, Gg), (0, Zx.h)(xx, null, wp, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "emissiveTexture" in xx,
              get: xx => xx.emissiveTexture,
              set: (xx, px) => {
                xx.emissiveTexture = px
              }
            },
            metadata: px
          }, ig, rg), (0, Zx.h)(xx, null, lp, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularTexture" in xx,
              get: xx => xx.specularTexture,
              set: (xx, px) => {
                xx.specularTexture = px
              }
            },
            metadata: px
          }, jg, Rg), (0, Zx.h)(xx, null, cp, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "bumpTexture" in xx,
              get: xx => xx.bumpTexture,
              set: (xx, px) => {
                xx.bumpTexture = px
              }
            },
            metadata: px
          }, pZ, gZ), (0, Zx.h)(xx, null, dp, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "lightmapTexture" in xx,
              get: xx => xx.lightmapTexture,
              set: (xx, px) => {
                xx.lightmapTexture = px
              }
            },
            metadata: px
          }, UZ, bZ), (0, Zx.h)(xx, null, qp, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "refractionTexture" in xx,
              get: xx => xx.refractionTexture,
              set: (xx, px) => {
                xx.refractionTexture = px
              }
            },
            metadata: px
          }, zZ, kZ), (0, Zx.h)(xx, null, Hp, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "useAlphaFromDiffuseTexture" in xx,
              get: xx => xx.useAlphaFromDiffuseTexture,
              set: (xx, px) => {
                xx.useAlphaFromDiffuseTexture = px
              }
            },
            metadata: px
          }, nZ, oZ), (0, Zx.h)(xx, null, ep, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: xx => "useEmissiveAsIllumination" in xx,
              get: xx => xx.useEmissiveAsIllumination,
              set: (xx, px) => {
                xx.useEmissiveAsIllumination = px
              }
            },
            metadata: px
          }, CZ, HZ), (0, Zx.h)(xx, null, yp, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: xx => "linkEmissiveWithDiffuse" in xx,
              get: xx => xx.linkEmissiveWithDiffuse,
              set: (xx, px) => {
                xx.linkEmissiveWithDiffuse = px
              }
            },
            metadata: px
          }, XZ, yZ), (0, Zx.h)(xx, null, Jp, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "useSpecularOverAlpha" in xx,
              get: xx => xx.useSpecularOverAlpha,
              set: (xx, px) => {
                xx.useSpecularOverAlpha = px
              }
            },
            metadata: px
          }, QZ, KZ), (0, Zx.h)(xx, null, Kp, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "useReflectionOverAlpha" in xx,
              get: xx => xx.useReflectionOverAlpha,
              set: (xx, px) => {
                xx.useReflectionOverAlpha = px
              }
            },
            metadata: px
          }, OZ, VZ), (0, Zx.h)(xx, null, tp, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: xx => "disableLighting" in xx,
              get: xx => xx.disableLighting,
              set: (xx, px) => {
                xx.disableLighting = px
              }
            },
            metadata: px
          }, SZ, uZ), (0, Zx.h)(xx, null, Vp, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: xx => "useObjectSpaceNormalMap" in xx,
              get: xx => xx.useObjectSpaceNormalMap,
              set: (xx, px) => {
                xx.useObjectSpaceNormalMap = px
              }
            },
            metadata: px
          }, mZ, EZ), (0, Zx.h)(xx, null, Gp, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: xx => "useParallax" in xx,
              get: xx => xx.useParallax,
              set: (xx, px) => {
                xx.useParallax = px
              }
            },
            metadata: px
          }, AZ, xP), (0, Zx.h)(xx, null, ip, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: xx => "useParallaxOcclusion" in xx,
              get: xx => xx.useParallaxOcclusion,
              set: (xx, px) => {
                xx.useParallaxOcclusion = px
              }
            },
            metadata: px
          }, ZP, PP), (0, Zx.h)(xx, null, Ep, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: xx => "roughness" in xx,
              get: xx => xx.roughness,
              set: (xx, px) => {
                xx.roughness = px
              }
            },
            metadata: px
          }, zP, kP), (0, Zx.h)(xx, null, pg, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: xx => "useLightmapAsShadowmap" in xx,
              get: xx => xx.useLightmapAsShadowmap,
              set: (xx, px) => {
                xx.useLightmapAsShadowmap = px
              }
            },
            metadata: px
          }, dP, YP), (0, Zx.h)(xx, null, Zg, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "diffuseFresnelParameters" in xx,
              get: xx => xx.diffuseFresnelParameters,
              set: (xx, px) => {
                xx.diffuseFresnelParameters = px
              }
            },
            metadata: px
          }, nP, oP), (0, Zx.h)(xx, null, Ug, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "opacityFresnelParameters" in xx,
              get: xx => xx.opacityFresnelParameters,
              set: (xx, px) => {
                xx.opacityFresnelParameters = px
              }
            },
            metadata: px
          }, CP, HP), (0, Zx.h)(xx, null, Fg, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "reflectionFresnelParameters" in xx,
              get: xx => xx.reflectionFresnelParameters,
              set: (xx, px) => {
                xx.reflectionFresnelParameters = px
              }
            },
            metadata: px
          }, XP, yP), (0, Zx.h)(xx, null, zg, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "refractionFresnelParameters" in xx,
              get: xx => xx.refractionFresnelParameters,
              set: (xx, px) => {
                xx.refractionFresnelParameters = px
              }
            },
            metadata: px
          }, QP, KP), (0, Zx.h)(xx, null, sg, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "emissiveFresnelParameters" in xx,
              get: xx => xx.emissiveFresnelParameters,
              set: (xx, px) => {
                xx.emissiveFresnelParameters = px
              }
            },
            metadata: px
          }, OP, VP), (0, Zx.h)(xx, null, wg, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: xx => "useReflectionFresnelFromSpecular" in xx,
              get: xx => xx.useReflectionFresnelFromSpecular,
              set: (xx, px) => {
                xx.useReflectionFresnelFromSpecular = px
              }
            },
            metadata: px
          }, SP, uP), (0, Zx.h)(xx, null, lg, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "useGlossinessFromSpecularMapAlpha" in xx,
              get: xx => xx.useGlossinessFromSpecularMapAlpha,
              set: (xx, px) => {
                xx.useGlossinessFromSpecularMapAlpha = px
              }
            },
            metadata: px
          }, mP, EP), (0, Zx.h)(xx, null, cg, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: xx => "maxSimultaneousLights" in xx,
              get: xx => xx.maxSimultaneousLights,
              set: (xx, px) => {
                xx.maxSimultaneousLights = px
              }
            },
            metadata: px
          }, AP, xU), (0, Zx.h)(xx, null, dg, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: xx => "invertNormalMapX" in xx,
              get: xx => xx.invertNormalMapX,
              set: (xx, px) => {
                xx.invertNormalMapX = px
              }
            },
            metadata: px
          }, ZU, PU), (0, Zx.h)(xx, null, qg, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: xx => "invertNormalMapY" in xx,
              get: xx => xx.invertNormalMapY,
              set: (xx, px) => {
                xx.invertNormalMapY = px
              }
            },
            metadata: px
          }, FU, fU), (0, Zx.h)(xx, null, ng, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: xx => "twoSidedLighting" in xx,
              get: xx => xx.twoSidedLighting,
              set: (xx, px) => {
                xx.twoSidedLighting = px
              }
            },
            metadata: px
          }, sU, aU), (0, Zx.h)(xx, null, Lg, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: xx => "applyDecalMapAfterDetailMap" in xx,
              get: xx => xx.applyDecalMapAfterDetailMap,
              set: (xx, px) => {
                xx.applyDecalMapAfterDetailMap = px
              }
            },
            metadata: px
          }, lU, IU), (0, Zx.h)(null, null, Pp, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_diffuseTexture" in xx,
              get: xx => xx._diffuseTexture,
              set: (xx, px) => {
                xx._diffuseTexture = px
              }
            },
            metadata: px
          }, Cg, Hg), (0, Zx.h)(null, null, bp, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_ambientTexture" in xx,
              get: xx => xx._ambientTexture,
              set: (xx, px) => {
                xx._ambientTexture = px
              }
            },
            metadata: px
          }, Xg, yg), (0, Zx.h)(null, null, fp, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_opacityTexture" in xx,
              get: xx => xx._opacityTexture,
              set: (xx, px) => {
                xx._opacityTexture = px
              }
            },
            metadata: px
          }, Qg, Kg), (0, Zx.h)(null, null, kp, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_reflectionTexture" in xx,
              get: xx => xx._reflectionTexture,
              set: (xx, px) => {
                xx._reflectionTexture = px
              }
            },
            metadata: px
          }, Og, Vg), (0, Zx.h)(null, null, ap, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_emissiveTexture" in xx,
              get: xx => xx._emissiveTexture,
              set: (xx, px) => {
                xx._emissiveTexture = px
              }
            },
            metadata: px
          }, Sg, ug), (0, Zx.h)(null, null, Np, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_specularTexture" in xx,
              get: xx => xx._specularTexture,
              set: (xx, px) => {
                xx._specularTexture = px
              }
            },
            metadata: px
          }, mg, Eg), (0, Zx.h)(null, null, Ip, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_bumpTexture" in xx,
              get: xx => xx._bumpTexture,
              set: (xx, px) => {
                xx._bumpTexture = px
              }
            },
            metadata: px
          }, Ag, xZ), (0, Zx.h)(null, null, vp, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_lightmapTexture" in xx,
              get: xx => xx._lightmapTexture,
              set: (xx, px) => {
                xx._lightmapTexture = px
              }
            },
            metadata: px
          }, ZZ, PZ), (0, Zx.h)(null, null, Yp, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_refractionTexture" in xx,
              get: xx => xx._refractionTexture,
              set: (xx, px) => {
                xx._refractionTexture = px
              }
            },
            metadata: px
          }, FZ, fZ), (0, Zx.h)(null, null, hp, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "ambientColor" in xx,
              get: xx => xx.ambientColor,
              set: (xx, px) => {
                xx.ambientColor = px
              }
            },
            metadata: px
          }, sZ, aZ), (0, Zx.h)(null, null, np, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "diffuseColor" in xx,
              get: xx => xx.diffuseColor,
              set: (xx, px) => {
                xx.diffuseColor = px
              }
            },
            metadata: px
          }, wZ, NZ), (0, Zx.h)(null, null, op, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularColor" in xx,
              get: xx => xx.specularColor,
              set: (xx, px) => {
                xx.specularColor = px
              }
            },
            metadata: px
          }, lZ, IZ), (0, Zx.h)(null, null, Lp, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "emissiveColor" in xx,
              get: xx => xx.emissiveColor,
              set: (xx, px) => {
                xx.emissiveColor = px
              }
            },
            metadata: px
          }, cZ, vZ), (0, Zx.h)(null, null, Tp, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: xx => "specularPower" in xx,
              get: xx => xx.specularPower,
              set: (xx, px) => {
                xx.specularPower = px
              }
            },
            metadata: px
          }, dZ, YZ), (0, Zx.h)(null, null, Cp, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useAlphaFromDiffuseTexture" in xx,
              get: xx => xx._useAlphaFromDiffuseTexture,
              set: (xx, px) => {
                xx._useAlphaFromDiffuseTexture = px
              }
            },
            metadata: px
          }, qZ, hZ), (0, Zx.h)(null, null, Bp, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useEmissiveAsIllumination" in xx,
              get: xx => xx._useEmissiveAsIllumination,
              set: (xx, px) => {
                xx._useEmissiveAsIllumination = px
              }
            },
            metadata: px
          }, LZ, TZ), (0, Zx.h)(null, null, Xp, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: xx => "_linkEmissiveWithDiffuse" in xx,
              get: xx => xx._linkEmissiveWithDiffuse,
              set: (xx, px) => {
                xx._linkEmissiveWithDiffuse = px
              }
            },
            metadata: px
          }, BZ, eZ), (0, Zx.h)(null, null, Dp, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useSpecularOverAlpha" in xx,
              get: xx => xx._useSpecularOverAlpha,
              set: (xx, px) => {
                xx._useSpecularOverAlpha = px
              }
            },
            metadata: px
          }, DZ, JZ), (0, Zx.h)(null, null, Qp, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useReflectionOverAlpha" in xx,
              get: xx => xx._useReflectionOverAlpha,
              set: (xx, px) => {
                xx._useReflectionOverAlpha = px
              }
            },
            metadata: px
          }, WZ, tZ), (0, Zx.h)(null, null, Wp, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: xx => "_disableLighting" in xx,
              get: xx => xx._disableLighting,
              set: (xx, px) => {
                xx._disableLighting = px
              }
            },
            metadata: px
          }, MZ, GZ), (0, Zx.h)(null, null, Op, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useObjectSpaceNormalMap" in xx,
              get: xx => xx._useObjectSpaceNormalMap,
              set: (xx, px) => {
                xx._useObjectSpaceNormalMap = px
              }
            },
            metadata: px
          }, iZ, rZ), (0, Zx.h)(null, null, Mp, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useParallax" in xx,
              get: xx => xx._useParallax,
              set: (xx, px) => {
                xx._useParallax = px
              }
            },
            metadata: px
          }, jZ, RZ), (0, Zx.h)(null, null, Sp, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useParallaxOcclusion" in xx,
              get: xx => xx._useParallaxOcclusion,
              set: (xx, px) => {
                xx._useParallaxOcclusion = px
              }
            },
            metadata: px
          }, pP, gP), (0, Zx.h)(null, null, rp, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: xx => "parallaxScaleBias" in xx,
              get: xx => xx.parallaxScaleBias,
              set: (xx, px) => {
                xx.parallaxScaleBias = px
              }
            },
            metadata: px
          }, UP, bP), (0, Zx.h)(null, null, mp, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: xx => "_roughness" in xx,
              get: xx => xx._roughness,
              set: (xx, px) => {
                xx._roughness = px
              }
            },
            metadata: px
          }, FP, fP), (0, Zx.h)(null, null, jp, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: xx => "indexOfRefraction" in xx,
              get: xx => xx.indexOfRefraction,
              set: (xx, px) => {
                xx.indexOfRefraction = px
              }
            },
            metadata: px
          }, sP, aP), (0, Zx.h)(null, null, Rp, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: xx => "invertRefractionY" in xx,
              get: xx => xx.invertRefractionY,
              set: (xx, px) => {
                xx.invertRefractionY = px
              }
            },
            metadata: px
          }, wP, NP), (0, Zx.h)(null, null, Ap, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: xx => "alphaCutOff" in xx,
              get: xx => xx.alphaCutOff,
              set: (xx, px) => {
                xx.alphaCutOff = px
              }
            },
            metadata: px
          }, lP, IP), (0, Zx.h)(null, null, xg, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useLightmapAsShadowmap" in xx,
              get: xx => xx._useLightmapAsShadowmap,
              set: (xx, px) => {
                xx._useLightmapAsShadowmap = px
              }
            },
            metadata: px
          }, cP, vP), (0, Zx.h)(null, null, gg, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "_diffuseFresnelParameters" in xx,
              get: xx => xx._diffuseFresnelParameters,
              set: (xx, px) => {
                xx._diffuseFresnelParameters = px
              }
            },
            metadata: px
          }, qP, hP), (0, Zx.h)(null, null, Pg, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "_opacityFresnelParameters" in xx,
              get: xx => xx._opacityFresnelParameters,
              set: (xx, px) => {
                xx._opacityFresnelParameters = px
              }
            },
            metadata: px
          }, LP, TP), (0, Zx.h)(null, null, bg, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "_reflectionFresnelParameters" in xx,
              get: xx => xx._reflectionFresnelParameters,
              set: (xx, px) => {
                xx._reflectionFresnelParameters = px
              }
            },
            metadata: px
          }, BP, eP), (0, Zx.h)(null, null, fg, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "_refractionFresnelParameters" in xx,
              get: xx => xx._refractionFresnelParameters,
              set: (xx, px) => {
                xx._refractionFresnelParameters = px
              }
            },
            metadata: px
          }, DP, JP), (0, Zx.h)(null, null, kg, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: xx => "_emissiveFresnelParameters" in xx,
              get: xx => xx._emissiveFresnelParameters,
              set: (xx, px) => {
                xx._emissiveFresnelParameters = px
              }
            },
            metadata: px
          }, WP, tP), (0, Zx.h)(null, null, ag, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useReflectionFresnelFromSpecular" in xx,
              get: xx => xx._useReflectionFresnelFromSpecular,
              set: (xx, px) => {
                xx._useReflectionFresnelFromSpecular = px
              }
            },
            metadata: px
          }, MP, GP), (0, Zx.h)(null, null, Ng, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "_useGlossinessFromSpecularMapAlpha" in xx,
              get: xx => xx._useGlossinessFromSpecularMapAlpha,
              set: (xx, px) => {
                xx._useGlossinessFromSpecularMapAlpha = px
              }
            },
            metadata: px
          }, iP, rP), (0, Zx.h)(null, null, Ig, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: xx => "_maxSimultaneousLights" in xx,
              get: xx => xx._maxSimultaneousLights,
              set: (xx, px) => {
                xx._maxSimultaneousLights = px
              }
            },
            metadata: px
          }, jP, RP), (0, Zx.h)(null, null, vg, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: xx => "_invertNormalMapX" in xx,
              get: xx => xx._invertNormalMapX,
              set: (xx, px) => {
                xx._invertNormalMapX = px
              }
            },
            metadata: px
          }, pU, gU), (0, Zx.h)(null, null, Yg, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: xx => "_invertNormalMapY" in xx,
              get: xx => xx._invertNormalMapY,
              set: (xx, px) => {
                xx._invertNormalMapY = px
              }
            },
            metadata: px
          }, UU, bU), (0, Zx.h)(null, null, hg, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: xx => "_twoSidedLighting" in xx,
              get: xx => xx._twoSidedLighting,
              set: (xx, px) => {
                xx._twoSidedLighting = px
              }
            },
            metadata: px
          }, zU, kU), (0, Zx.h)(null, null, og, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: xx => "_applyDecalMapAfterDetailMap" in xx,
              get: xx => xx._applyDecalMapAfterDetailMap,
              set: (xx, px) => {
                xx._applyDecalMapAfterDetailMap = px
              }
            },
            metadata: px
          }, wU, NU), px && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: px
          })
        })(), xx.ForceGLSL = !1, xx._ShaderLoader = new hx.c((() => [Promise.all([gx.e(677), gx.e(676)]).then((() => gx(57305))), Promise.all([gx.e(682), gx.e(678), gx.e(691), gx.e(681)]).then((() => gx(57478)))]), (() => [Promise.all([gx.e(698), gx.e(693)]).then((() => gx(57630))), Promise.all([gx.e(699), gx.e(709), gx.e(695)]).then((() => gx(57823)))])), xx
      })(),
      Jx = !1;

    function Qx() {
      Jx || (Jx = !0, (0, sx.g)(), (0, Cx.f)("BABYLON.StandardMaterial", Dx), bx.d.DefaultMaterialFactory = xx => new Dx("default material", xx))
    }
    Object.getOwnPropertyDescriptor(Dx.prototype, "decalMap") || Object.defineProperty(Dx.prototype, "decalMap", (0, Hx.h)("StandardMaterial", "decalMap"))
  },
  44489: (xx, px, gx) => {
    function Zx(xx) {
      return class extends xx {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    gx.d(px, {
      b: () => Zx
    })
  },
  44478: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    class Zx {
      constructor(xx, px) {
        this._webGL = {
          load: xx,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: px,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(xx) {
        const px = 1 === xx ? this._webGPU : this._webGL;
        return px.loaded ? void 0 : async () => {
          await this._loadAsync(px)
        }
      }
      async _loadAsync(xx) {
        if (xx.loaded) return;
        let px = xx.loadPromise;
        const gx = null === px;
        gx && (px = Promise.all(xx.load()), xx.loadPromise = px);
        let Zx = !1;
        try {
          await px, Zx = !0
        } finally {
          gx && this._completeLoad(xx, Zx)
        }
      }
      _completeLoad(xx, px) {
        xx.loaded = px, xx.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);