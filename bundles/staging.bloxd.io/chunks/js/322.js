export const id = 322;
export const ids = [322];
export const modules = {
  43938: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(43535);

    function as(ss) {
      return class extends ss {
        constructor() {
          super(...arguments);
          const ss = new.target;
          if (!ss[Symbol.metadata]) {
            const Ms = Object.getPrototypeOf(ss)?.[Symbol.metadata];
            ss[Symbol.metadata] = Ms ? Object.create(Ms) : {}
          }
          const Ms = (0, Ps.e)(ss[Symbol.metadata]);
          Ms._imageProcessingConfiguration || (Ms._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(ss) {
          this._attachImageProcessingConfiguration(ss), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(ss) {
          ss !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !ss && this.kN ? this._imageProcessingConfiguration = this.kN().imageProcessingConfiguration : ss && (this._imageProcessingConfiguration = ss), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(ss) {
          this.imageProcessingConfiguration.colorCurvesEnabled = ss
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(ss) {
          this.imageProcessingConfiguration.colorGradingEnabled = ss
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(ss) {
          this._imageProcessingConfiguration.toneMappingEnabled = ss
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(ss) {
          this._imageProcessingConfiguration.exposure = ss
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(ss) {
          this._imageProcessingConfiguration.contrast = ss
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(ss) {
          this._imageProcessingConfiguration.colorGradingTexture = ss
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(ss) {
          this._imageProcessingConfiguration.colorCurves = ss
        }
      }
    }
  },
  43813: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      g: () => as
    });
    var Ps = qs(43819);

    function as(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class Ys extends Ps.c {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  43898: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Xs
    });
    var Ps = qs(43529),
      as = qs(43825),
      Ys = qs(43533),
      bs = qs(43884),
      gs = qs(43819),
      vs = qs(43900),
      Fs = qs(43868);
    class zs extends gs.c {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let Xs = (() => {
      var ss, Ms, qs, gs;
      let Xs, ds, os, Bs, Os, is, Ds = vs.e,
        ts = [],
        Gs = [],
        Zs = [],
        Us = [],
        Qs = [],
        Ws = [],
        Es = [],
        cs = [],
        Ss = [],
        ps = [],
        Hs = [],
        Ks = [];
      return ss = class extends Ds {
        get texture() {
          return (0, Ps.d)(this, Ms, "f")
        }
        set texture(ss) {
          (0, Ps.f)(this, Ms, ss, "f")
        }
        get normalBlendMethod() {
          return (0, Ps.d)(this, qs, "f")
        }
        set normalBlendMethod(ss) {
          (0, Ps.f)(this, qs, ss, "f")
        }
        get isEnabled() {
          return (0, Ps.d)(this, gs, "f")
        }
        set isEnabled(ss) {
          (0, Ps.f)(this, gs, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ss) {
          let Ys = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "DetailMap", 140, new zs, Ys), this._texture = null, Ms.set(this, (0, Ps.m)(this, ts, void 0)), this.diffuseBlendLevel = ((0, Ps.m)(this, Gs), (0, Ps.m)(this, Zs, 1)), this.roughnessBlendLevel = ((0, Ps.m)(this, Us), (0, Ps.m)(this, Qs, 1)), this.bumpLevel = ((0, Ps.m)(this, Ws), (0, Ps.m)(this, Es, 1)), this._normalBlendMethod = ((0, Ps.m)(this, cs), as.b.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), qs.set(this, (0, Ps.m)(this, Ss, void 0)), this._isEnabled = ((0, Ps.m)(this, ps), !1), gs.set(this, (0, Ps.m)(this, Hs, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Ps.m)(this, Ks), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, Ms, qs) {
          return !this._isEnabled || !(ss._areTexturesDirty && Ms.texturesEnabled && qs.getCaps().standardDerivatives && this._texture && bs.e.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(ss, Ms) {
          if (this._isEnabled) {
            ss.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const qs = Ms.hB();
            ss._areTexturesDirty && (qs.getCaps().standardDerivatives && this._texture && bs.e.DetailTextureEnabled && this._isEnabled ? ((0, Fs._)(this._texture, ss, "DETAIL"), ss.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : ss.DETAIL = !1)
          } else ss.DETAIL = !1
        }
        bindForSubMesh(ss, Ms) {
          if (!this._isEnabled) return;
          const qs = this._material.isFrozen;
          ss.useUbo && qs && ss.isSync || this._texture && bs.e.DetailTextureEnabled && (ss.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, Fs.v)(this._texture, ss, "detail")), Ms.texturesEnabled && this._texture && bs.e.DetailTextureEnabled && ss.setTexture("detailSampler", this._texture)
        }
        hasTexture(ss) {
          return this._texture === ss
        }
        getActiveTextures(ss) {
          this._texture && ss.push(this._texture)
        }
        getAnimatables(ss) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && ss.push(this._texture)
        }
        dispose(ss) {
          ss && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(ss) {
          ss.push("detailSampler")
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
      }, Ms = new WeakMap, qs = new WeakMap, gs = new WeakMap, (() => {
        const Ms = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ds[Symbol.metadata] ?? null) : void 0;
        Xs = [(0, Ys.G)("detailTexture"), (0, Ys.g)("_markAllSubMeshesAsTexturesDirty")], ds = [(0, Ys.M)()], os = [(0, Ys.M)()], Bs = [(0, Ys.M)()], Os = [(0, Ys.M)(), (0, Ys.g)("_markAllSubMeshesAsTexturesDirty")], is = [(0, Ys.M)(), (0, Ys.g)("_markAllSubMeshesAsTexturesDirty")], (0, Ps.i)(ss, null, Xs, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Ms) => {
              ss.texture = Ms
            }
          },
          metadata: Ms
        }, ts, Gs), (0, Ps.i)(ss, null, Os, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: ss => "normalBlendMethod" in ss,
            get: ss => ss.normalBlendMethod,
            set: (ss, Ms) => {
              ss.normalBlendMethod = Ms
            }
          },
          metadata: Ms
        }, Ss, ps), (0, Ps.i)(ss, null, is, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Ms) => {
              ss.isEnabled = Ms
            }
          },
          metadata: Ms
        }, Hs, Ks), (0, Ps.i)(null, null, ds, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffuseBlendLevel" in ss,
            get: ss => ss.diffuseBlendLevel,
            set: (ss, Ms) => {
              ss.diffuseBlendLevel = Ms
            }
          },
          metadata: Ms
        }, Zs, Us), (0, Ps.i)(null, null, os, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughnessBlendLevel" in ss,
            get: ss => ss.roughnessBlendLevel,
            set: (ss, Ms) => {
              ss.roughnessBlendLevel = Ms
            }
          },
          metadata: Ms
        }, Qs, Ws), (0, Ps.i)(null, null, Bs, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpLevel" in ss,
            get: ss => ss.bumpLevel,
            set: (ss, Ms) => {
              ss.bumpLevel = Ms
            }
          },
          metadata: Ms
        }, Es, cs), Ms && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ms
        })
      })(), ss
    })()
  },
  43819: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    class Ps {
      constructor(ss) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = ss, ss)
          for (const Ms in ss) Object.prototype.hasOwnProperty.call(ss, Ms) && this._setDefaultValue(Ms)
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
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || ss, this._isDirty = !0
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
        for (const ss of Object.keys(this)) "_" !== ss[0] && this._keys.push(ss);
        if (this._externalProperties)
          for (const ss in this._externalProperties) - 1 === this._keys.indexOf(ss) && this._keys.push(ss)
      }
      isEqual(ss) {
        if (this._keys.length !== ss._keys.length) return !1;
        for (let Ms = 0; Ms < this._keys.length; Ms++) {
          const qs = this._keys[Ms];
          if (this[qs] !== ss[qs]) return !1
        }
        return !0
      }
      cloneTo(ss) {
        this._keys.length !== ss._keys.length && (ss._keys = this._keys.slice(0));
        for (let Ms = 0; Ms < this._keys.length; Ms++) {
          const qs = this._keys[Ms];
          ss[qs] = this[qs]
        }
      }
      reset() {
        for (const ss of this._keys) this._setDefaultValue(ss)
      }
      _setDefaultValue(ss) {
        const Ms = this._externalProperties?.[ss]?.type ?? typeof this[ss],
          qs = this._externalProperties?.[ss]?.default;
        switch (Ms) {
          case "number":
            this[ss] = qs ?? 0;
            break;
          case "string":
            this[ss] = qs ?? "";
            break;
          default:
            this[ss] = qs ?? !1
        }
      }
      toString() {
        let ss = "";
        for (let Ms = 0; Ms < this._keys.length; Ms++) {
          const qs = this._keys[Ms],
            Ps = this[qs];
          switch (typeof Ps) {
            case "number":
            case "string":
              ss += "#define " + qs + " " + Ps + "\n";
              break;
            default:
              Ps && (ss += "#define " + qs + "\n")
          }
        }
        return ss
      }
    }
  },
  43921: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      e: () => bs,
      h: () => Ys
    });
    var Ps, as = qs(40067);

    function Ys(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const Ps = Ms(ss);
      if (!Number.isInteger(Ps) || Ps < 0 || Ps > qs) throw new Error(`Invalid geometry object ID ${Ps} for mesh "${ss.name}". Object IDs must be integers between 0 and 0x${qs.toString(16).toUpperCase()}.`);
      return Ps
    }

    function bs(ss, Ms) {
      const qs = Ms(ss);
      if (!Number.isInteger(qs) || qs < 0 || qs > 255 || 0 !== qs && 0 === (63 & qs)) throw new Error(`Invalid geometry mesh-blending tag ${qs} for mesh "${ss.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return qs
    }! function(ss) {
      ss[ss.Zero = 0] = "Zero", ss[ss.One = 1] = "One", ss[ss.MaxViewZ = 2] = "MaxViewZ", ss[ss.NoClear = 3] = "NoClear"
    }(Ps || (Ps = {}));
    class gs {
      static CreateConfiguration(ss) {
        return gs._Configurations[ss] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: as.c.Zero(),
          currentViewProjection: as.c.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, gs._Configurations[ss]
      }
      static DeleteConfiguration(ss) {
        delete gs._Configurations[ss]
      }
      static GetConfiguration(ss) {
        return gs._Configurations[ss]
      }
      static _PrepareConfiguration(ss, Ms, qs) {
        const Ps = gs._Configurations[ss];
        Ps._attachments = Ms, Ps._colorAttachments = qs, Ps._mrtCount = Ms.length;
        let as = "#define PREPASS\n";
        for (const Ys of gs.GeometryTextureDescriptions) {
          const ss = Ps.defines[Ys.defineIndex];
          void 0 !== ss && (as += `#define ${Ys.define}\n#define ${Ys.defineIndex} ${ss}\n`)
        }
        Ps.objectIdIsRedFormat && (as += "#define PREPASS_OBJECT_ID_R8\n"), Ps._defines = as + `#define SCENE_MRT_COUNT ${Ms.length}\n`
      }
      static _PrepareStringDefines(ss, Ms) {
        const qs = gs._Configurations[ss];
        return !!qs?._defines && (Ms.push(qs._defines), !0)
      }
      static _BindAttachmentsForEffect(ss, Ms) {
        const qs = gs._Configurations[ss.currentRenderPassId];
        return !qs?._attachments || (ss.bindAttachments(Ms._multiTarget ? qs._attachments : qs._colorAttachments), Ms._multiTarget || void 0 !== qs.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(ss) {
        const Ms = gs._Configurations[ss.currentRenderPassId];
        Ms?._colorAttachments && ss.bindAttachments(Ms._colorAttachments)
      }
      static _BindColorAttachments(ss) {
        const Ms = gs._Configurations[ss.currentRenderPassId];
        return !Ms?._colorAttachments || (ss.bindAttachments(Ms._colorAttachments), void 0 !== Ms.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(ss) {
        const Ms = gs._Configurations[ss.currentRenderPassId];
        return !Ms?._colorAttachments || void 0 !== Ms.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(ss, Ms) {
        const qs = gs._Configurations[ss.currentRenderPassId];
        if (!qs) return;
        const Ps = ss.getAlphaMode(),
          as = void 0 === qs.defines.PREPASS_COLOR_INDEX || 2 === Ps || 1 === Ps || 17 === Ps;
        Ms.setFloat("geometryZeroAlphaDiscard", as ? 1 : 0)
      }
      static AddUniformsAndSamplers(ss, Ms) {
        ss.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(ss, Ms) {
        for (const qs of Ms)
          if (qs.iH)
            for (const Ms of qs.iH) Ms._removeDrawWrapper(ss)
      }
      static PrepareDefines(ss, Ms, qs) {
        if (!qs._arePrePassDirty) return;
        const Ps = gs._Configurations[ss];
        if (!Ps) return;
        qs.PREPASS = !0;
        let as = 0;
        for (let Ys = 0; Ys < gs.GeometryTextureDescriptions.length; Ys++) {
          const ss = gs.GeometryTextureDescriptions[Ys],
            Ms = ss.define,
            bs = ss.defineIndex,
            vs = Ps.defines[bs];
          void 0 !== vs ? (qs[Ms] = !0, qs[bs] = vs, as++) : (qs[Ms] = !1, delete qs[bs])
        }
        qs.PREPASS_OBJECT_ID_R8 = Ps.objectIdIsRedFormat, qs.SCENE_MRT_COUNT = Ps._mrtCount ?? as, qs.BONES_VELOCITY_ENABLED = Ms.useBones && Ms.computeBonesUsingShaders && Ms.skeleton && !Ms.skeleton.isUsingTextureForMatrices && -1 === Ps.excludedSkinnedMesh.indexOf(Ms)
      }
      static Bind(ss, Ms, qs, Ps, as) {
        const vs = gs._Configurations[ss];
        if (!vs) return;
        const Fs = qs.kN(),
          zs = Fs.hB();
        if (vs.reverseCulling && zs.setStateCullFaceType(Fs._mirroredCameraPosition ? as.cullBackFaces : !as.cullBackFaces), void 0 !== vs.defines.PREPASS_OBJECT_ID_INDEX) {
          const ss = vs.objectIdIsRedFormat ? 255 : 16777215;
          let Ps = qs.uniqueId;
          if (vs.objectIdProvider) Ps = Ys(qs, vs.objectIdProvider, ss);
          else if (Ps > ss) throw new Error(`Invalid geometry object ID ${Ps} for mesh "${qs.name}". Object IDs must be integers between 0 and 0x${ss.toString(16).toUpperCase()}.`);
          Ms.setFloat("objectId", Ps)
        }
        if (void 0 !== vs.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const ss = vs.meshBlendTagProvider ? bs(qs, vs.meshBlendTagProvider) : qs.meshBlendingTag;
          Ms.setInt("meshBlendTag", ss)
        }
        if (void 0 !== vs.defines.PREPASS_VELOCITY_INDEX || void 0 !== vs.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const ss = vs._currentWorldMatrices ?? (vs._currentWorldMatrices = {}),
            as = vs._worldMatrixFrameIds ?? (vs._worldMatrixFrameIds = {});
          if (ss[qs.uniqueId] || (ss[qs.uniqueId] = Ps.clone(), vs.previousWorldMatrices[qs.uniqueId] = Ps.clone()), as[qs.uniqueId] !== zs.frameId && (vs.previousWorldMatrices[qs.uniqueId].uL(ss[qs.uniqueId]), as[qs.uniqueId] = zs.frameId), ss[qs.uniqueId].uL(Ps), -1 === vs.lastUpdateFrameId ? (vs.lastUpdateFrameId = zs.frameId, vs.previousViewProjection.uL(Fs.getTransformMatrix()), vs.currentViewProjection.uL(Fs.getTransformMatrix())) : vs.currentViewProjection.updateFlag !== Fs.getTransformMatrix().updateFlag ? (vs.lastUpdateFrameId = zs.frameId, vs.previousViewProjection.uL(vs.currentViewProjection), vs.currentViewProjection.uL(Fs.getTransformMatrix())) : vs.lastUpdateFrameId !== zs.frameId && (vs.lastUpdateFrameId = zs.frameId, vs.previousViewProjection.uL(vs.currentViewProjection)), Ms.setMatrix("previousWorld", vs.previousWorldMatrices[qs.uniqueId]), Ms.setMatrix("previousViewProjection", vs.previousViewProjection), qs.useBones && qs.computeBonesUsingShaders && qs.skeleton) {
            const ss = qs.skeleton;
            if (!ss.isUsingTextureForMatrices || -1 === Ms.getUniformIndex("boneTextureInfo")) {
              const Ps = ss.getTransformMatrices(qs);
              Ps && (vs.previousBones[qs.uniqueId] || (vs.previousBones[qs.uniqueId] = Ps.slice()), Ms.setMatrices("mPreviousBones", vs.previousBones[qs.uniqueId]), vs.previousBones[qs.uniqueId].set(Ps))
            }
          }
        }
      }
    }
    gs.GeometryTextureDescriptions = [{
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
    }], gs._Configurations = {}
  },
  43900: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds,
      f: () => Bs
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(43413),
      bs = qs(43379);
    const gs = new RegExp("^([gimus]+)!");
    class vs {
      constructor(ss) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = ss, this._scene = ss.kN(), this._engine = this._scene.hB()
      }
      _addPlugin(ss) {
        for (let Ps = 0; Ps < this._plugins.length; ++Ps)
          if (this._plugins[Ps].name === ss.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ss.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ss.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const Ms = ss.getClassName();
        vs._MaterialPluginClassToMainDefine[Ms] || (vs._MaterialPluginClassToMainDefine[Ms] = "MATERIALPLUGIN_" + ++vs._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (ss, Ms) => this._handlePluginEvent(ss, Ms), this._plugins.push(ss), this._plugins.sort(((ss, Ms) => ss.priority - Ms.priority)), this._codeInjectionPoints = {};
        const qs = {};
        qs[vs._MaterialPluginClassToMainDefine[Ms]] = {
          type: "boolean",
          default: !0
        };
        for (const Ps of this._plugins) Ps.collectDefines(qs), this._collectPointNames("vertex", Ps.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", Ps.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = qs, !0
      }
      _activatePlugin(ss) {
        -1 === this._activePlugins.indexOf(ss) && (this._activePlugins.push(ss), this._activePlugins.sort(((ss, Ms) => ss.priority - Ms.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), ss.registerForExtraEvents && (this._activePluginsForExtraEvents.push(ss), this._activePluginsForExtraEvents.sort(((ss, Ms) => ss.priority - Ms.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(ss) {
        for (let Ms = 0; Ms < this._plugins.length; ++Ms)
          if (this._plugins[Ms].name === ss) return this._plugins[Ms];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(ss) {
        let Ms = !0;
        for (const qs of this._activePlugins) Ms = Ms && qs.isReadyForSubMesh(ss.defines, this._scene, this._engine, ss.subMesh);
        ss.isReadyForSubMesh = Ms
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(ss) {
        for (const Ms of this._activePlugins) Ms.prepareDefinesBeforeAttributes(ss.defines, this._scene, ss.mesh)
      }
      _handlePluginEventPrepareDefines(ss) {
        for (const Ms of this._activePlugins) Ms.prepareDefines(ss.defines, this._scene, ss.mesh)
      }
      _handlePluginEventHardBindForSubMesh(ss) {
        for (const Ms of this._activePluginsForExtraEvents) Ms.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ss.subMesh)
      }
      _handlePluginEventBindForSubMesh(ss) {
        for (const Ms of this._activePlugins) Ms.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ss.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(ss) {
        let Ms = !1;
        for (const qs of this._activePluginsForExtraEvents)
          if (Ms = qs.hasRenderTargetTextures(), Ms) break;
        ss.hasRenderTargetTextures = Ms
      }
      _handlePluginEventFillRenderTargetTextures(ss) {
        for (const Ms of this._activePluginsForExtraEvents) Ms.fillRenderTargetTextures(ss.renderTargets)
      }
      _handlePluginEvent(ss, Ms) {
        switch (ss) {
          case 512: {
            const ss = Ms;
            for (const Ms of this._activePlugins) Ms.getActiveTextures(ss.activeTextures);
            break
          }
          case 256: {
            const ss = Ms;
            for (const Ms of this._activePlugins) Ms.getAnimatables(ss.animatables);
            break
          }
          case 1024: {
            const ss = Ms;
            let qs = !1;
            for (const Ms of this._activePlugins)
              if (qs = Ms.hasTexture(ss.texture), qs) break;
            ss.hasTexture = qs;
            break
          }
          case 2: {
            const ss = Ms;
            for (const Ms of this._plugins) Ms.dispose(ss.forceDisposeTextures);
            break
          }
          case 4:
            Ms.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const ss = Ms;
            for (const Ms of this._activePlugins) ss.fallbackRank = Ms.addFallbacks(ss.defines, ss.fallbacks, ss.fallbackRank), Ms.getAttributes(ss.attributes, this._scene, ss.mesh);
            this._uniformList.length > 0 && ss.uniforms.push(...this._uniformList), this._samplerList.length > 0 && ss.samplers.push(...this._samplerList), this._uboList.length > 0 && ss.uniformBuffersNames.push(...this._uboList), ss.customCode = this._injectCustomCode(ss, ss.customCode);
            break
          }
          case 8: {
            const ss = Ms;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const qs = 1 === this._material.shaderLanguage;
            for (const Ms of this._plugins) {
              const Ps = Ms.getUniforms(this._material.shaderLanguage);
              if (Ps) {
                if (Ps.ubo)
                  for (const Ms of Ps.ubo) {
                    if (Ms.size && Ms.type) {
                      const Ps = Ms.arraySize ?? 0;
                      if (ss.ubo.addUniform(Ms.name, Ms.size, Ps), qs) {
                        let ss;
                        switch (Ms.type) {
                          case "mat4":
                            ss = "mat4x4f";
                            break;
                          case "float":
                            ss = "f32";
                            break;
                          default:
                            ss = `${Ms.type}f`
                        }
                        this._uboDeclaration += Ps > 0 ? `uniform ${Ms.name}: array<${ss}, ${Ps}>;\n` : `uniform ${Ms.name}: ${ss};\n`
                      } else this._uboDeclaration += `${Ms.type} ${Ms.name}${Ps>0?`[${Ps}]`:""};\n`
                    }
                    this._uniformList.push(Ms.name)
                  }
                Ps.vertex && (this._vertexDeclaration += Ps.vertex + "\n"), Ps.fragment && (this._fragmentDeclaration += Ps.fragment + "\n"), Ps.externalUniforms && this._uniformList.push(...Ps.externalUniforms)
              }
              Ms.getSamplers(this._samplerList), Ms.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(ss, Ms) {
        if (Ms)
          for (const qs in Ms) this._codeInjectionPoints[ss] || (this._codeInjectionPoints[ss] = {}), this._codeInjectionPoints[ss][qs] = !0
      }
      _injectCustomCode(ss, Ms) {
        return (qs, Ps) => {
          Ms && (Ps = Ms(qs, Ps)), this._uboDeclaration && (Ps = Ps.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (Ps = Ps.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (Ps = Ps.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const as = this._codeInjectionPoints?.[qs];
          if (!as) return Ps;
          let vs = null;
          for (let Ms in as) {
            let as = "";
            for (const Ps of this._activePlugins) {
              const gs = this._material.shaderLanguage;
              let Fs = Ps.getCustomCode(qs, gs)?.[Ms];
              Fs && (Ps.resolveIncludes && (null === vs && (vs = {
                defines: [],
                indexParameters: ss.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: bs.e.GetShadersRepository(gs),
                includesShadersStore: bs.e.GetIncludesShadersStore(gs),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                wbs: this._engine.wbs,
                processCodeAfterIncludes: void 0
              }), vs.isFragment = "fragment" === qs, (0, Ys.i)(Fs, vs, (ss => Fs = ss))), as += Fs + "\n")
            }
            if (as.length > 0)
              if ("!" === Ms.charAt(0)) {
                Ms = Ms.substring(1);
                let ss = "g";
                if ("!" === Ms.charAt(0)) ss = "", Ms = Ms.substring(1);
                else {
                  const qs = gs.exec(Ms);
                  qs && qs.length >= 2 && (ss = qs[1], Ms = Ms.substring(ss.length + 1))
                }
                ss.indexOf("g") < 0 && (ss += "g");
                const qs = new RegExp(Ms, ss);
                let Ys = qs.exec(Ps);
                for (; null !== Ys;) {
                  const {
                    index: ss
                  } = Ys, Ms = Fs(as, Ys);
                  Ps = Ps.substring(0, ss) + Ms + Ps.substring(ss + Ys[0].length), qs.lastIndex = ss + Ms.length, Ys = qs.exec(Ps)
                }
              } else {
                const ss = "#define " + Ms;
                Ps = Ps.replace(ss, "\n" + as + "\n" + ss)
              }
          }
          return Ps
        }
      }
    }
    vs._MaterialPluginClassToMainDefine = {}, vs._MaterialPluginCounter = 0;

    function Fs(ss, Ms) {
      return ss.replace(/\$(\d+)/g, ((ss, qs) => {
        const Ps = Number(qs);
        return Ps < Ms.length ? Ms[Ps] : ""
      }))
    }
    var zs = qs(43552),
      Xs = qs(40115);
    let ds = (() => {
        var ss;
        let Ms, qs, Ys, bs, gs = [],
          Fs = [],
          Xs = [],
          ds = [],
          os = [],
          Bs = [],
          Os = [],
          is = [];
        return ss = class {
          isCompatible(ss) {
            return 0 === ss
          }
          _enable(ss) {
            ss && this._pluginManager._activatePlugin(this)
          }
          constructor(ss, Ms, qs, as) {
            let Ys = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              bs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              zs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, Ps.m)(this, gs, void 0), this.priority = ((0, Ps.m)(this, Fs), (0, Ps.m)(this, Xs, 500)), this.resolveIncludes = ((0, Ps.m)(this, ds), (0, Ps.m)(this, os, !1)), this.registerForExtraEvents = ((0, Ps.m)(this, Bs), (0, Ps.m)(this, Os, !1)), this.doNotSerialize = ((0, Ps.m)(this, is), !1), this._material = ss, this.name = Ms, this.priority = qs, this.resolveIncludes = zs, ss.pluginManager || (ss.pluginManager = new vs(ss), ss.lN.add((() => {
              ss.pluginManager = void 0
            }))), this._pluginDefineNames = as, this._pluginManager = ss.pluginManager, Ys && this._pluginManager._addPlugin(this), bs && this._enable(!0), this.markAllDefinesAsDirty = ss._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(ss, Ms, qs, Ps) {
            return !0
          }
          hardBindForSubMesh(ss, Ms, qs, Ps) {}
          bindForSubMesh(ss, Ms, qs, Ps) {}
          dispose(ss) {}
          getCustomCode(ss) {
            return null
          }
          collectDefines(ss) {
            if (this._pluginDefineNames)
              for (const Ms of Object.keys(this._pluginDefineNames)) {
                if ("_" === Ms[0]) continue;
                const qs = typeof this._pluginDefineNames[Ms];
                ss[Ms] = {
                  type: "number" === qs ? "number" : "string" === qs ? "string" : "boolean" === qs ? "boolean" : "object",
                  default: this._pluginDefineNames[Ms]
                }
              }
          }
          prepareDefinesBeforeAttributes(ss, Ms, qs) {}
          prepareDefines(ss, Ms, qs) {}
          hasTexture(ss) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(ss) {}
          getActiveTextures(ss) {}
          getAnimatables(ss) {}
          addFallbacks(ss, Ms, qs) {
            return qs
          }
          getSamplers(ss) {}
          getAttributes(ss, Ms, qs) {}
          getUniformBuffersNames(ss) {}
          getUniforms() {
            return {}
          }
          copyTo(ss) {
            zs.e.Clone((() => ss), this)
          }
          serialize() {
            return zs.e.Serialize(this)
          }
          parse(ss, Ms, qs) {
            zs.e.Parse((() => this), ss, Ms, qs)
          }
        }, (() => {
          const vs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ms = [(0, as.M)()], qs = [(0, as.M)()], Ys = [(0, as.M)()], bs = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, Ms) => {
                ss.name = Ms
              }
            },
            metadata: vs
          }, gs, Fs), (0, Ps.i)(null, null, qs, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: ss => "priority" in ss,
              get: ss => ss.priority,
              set: (ss, Ms) => {
                ss.priority = Ms
              }
            },
            metadata: vs
          }, Xs, ds), (0, Ps.i)(null, null, Ys, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: ss => "resolveIncludes" in ss,
              get: ss => ss.resolveIncludes,
              set: (ss, Ms) => {
                ss.resolveIncludes = Ms
              }
            },
            metadata: vs
          }, os, Bs), (0, Ps.i)(null, null, bs, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: ss => "registerForExtraEvents" in ss,
              get: ss => ss.registerForExtraEvents,
              set: (ss, Ms) => {
                ss.registerForExtraEvents = Ms
              }
            },
            metadata: vs
          }, Os, is), vs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vs
          })
        })(), ss
      })(),
      os = !1;

    function Bs() {
      os || (os = !0, (0, Xs.e)("BABYLON.MaterialPluginBase", ds))
    }
  },
  43806: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    class Ps {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(ss) {
        ss.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(ss) {}
      bindForSubMesh(ss, Ms, qs, Ps, as) {
        if (Ms.prePassRenderer && Ms.prePassRenderer.enabled && Ms.prePassRenderer.currentRTisSceneRT && (-1 !== Ms.prePassRenderer.getIndex(2) || -1 !== Ms.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[qs.uniqueId] || (this.previousWorldMatrices[qs.uniqueId] = Ps.clone()), this.previousViewProjection || (this.previousViewProjection = Ms.getTransformMatrix().clone(), this.currentViewProjection = Ms.getTransformMatrix().clone());
          const as = Ms.hB();
          this.currentViewProjection.updateFlag !== Ms.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = as.frameId, this.previousViewProjection.uL(this.currentViewProjection), this.currentViewProjection.uL(Ms.getTransformMatrix())) : this._lastUpdateFrameId !== as.frameId && (this._lastUpdateFrameId = as.frameId, this.previousViewProjection.uL(this.currentViewProjection)), ss.setMatrix("previousWorld", this.previousWorldMatrices[qs.uniqueId]), ss.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[qs.uniqueId] = Ps.clone()
        }
      }
    }
  },
  43930: (ss, Ms, qs) => {
    function Ps(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  43793: (ss, Ms, qs) => {
    qs.d(Ms, {
      StandardMaterial: () => Ps.f
    });
    var Ps = qs(43802);
    (0, Ps.b)()
  },
  43802: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ts,
      f: () => xs
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(43646),
      bs = qs(43633),
      gs = qs(40196),
      vs = qs(43680),
      Fs = qs(43806),
      zs = qs(43813),
      Xs = qs(43652),
      ds = qs(43825),
      os = qs(43819),
      Bs = qs(43891),
      Os = qs(43884),
      is = qs(43896),
      Ds = qs(43898),
      ts = qs(43876),
      Gs = qs(43905),
      Zs = qs(43868),
      Us = qs(43552),
      Qs = qs(43914),
      Ws = qs(43921),
      Es = qs(43926),
      cs = qs(43930),
      Ss = qs(43938),
      ps = qs(40115),
      Hs = qs(43408);
    const Ks = {
      effect: null,
      subMesh: null
    };
    class ns extends((0, cs.b)((0, Es.d)(os.c))) {}
    class Is extends((0, zs.g)(ns)) {
      constructor(ss) {
        super(ss), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class ks extends((0, Ss.d)(Bs.e)) {}
    let xs = (() => {
        var ss, Ms, zs, os, Es, cs, Ss, ps, Hs, ns, xs, Ls, Ts, ls, As, fs, Rs, ys, Cs, es, hs, Ns, us, Vs, ws, rs, ms, sM, MM, qM, PM, aM, YM;
        let bM, gM, vM, FM, zM, XM, dM, oM, BM, OM, JM, iM, DM, tM, GM, ZM, UM, QM, WM, EM, cM, SM, pM, HM, KM, nM, IM, kM, xM, LM, TM, lM, AM, fM, RM, yM, CM, eM, hM, NM, uM, VM, wM, rM, jM, mM, sq, Mq, qq, Pq, aq, Yq, bq, gq, vq, Fq, zq, Xq, dq, oq, Bq, Oq, Jq, iq, Dq, tq, Gq, Zq, Uq, Qq, Wq, Eq, cq, Sq = ks,
          pq = [],
          Hq = [],
          Kq = [],
          nq = [],
          Iq = [],
          kq = [],
          xq = [],
          Lq = [],
          Tq = [],
          lq = [],
          Aq = [],
          fq = [],
          Rq = [],
          yq = [],
          Cq = [],
          eq = [],
          hq = [],
          Nq = [],
          uq = [],
          Vq = [],
          wq = [],
          rq = [],
          jq = [],
          mq = [],
          sP = [],
          MP = [],
          qP = [],
          PP = [],
          aP = [],
          YP = [],
          bP = [],
          gP = [],
          vP = [],
          FP = [],
          zP = [],
          XP = [],
          dP = [],
          oP = [],
          BP = [],
          OP = [],
          JP = [],
          iP = [],
          DP = [],
          tP = [],
          GP = [],
          ZP = [],
          UP = [],
          QP = [],
          WP = [],
          EP = [],
          cP = [],
          SP = [],
          pP = [],
          HP = [],
          KP = [],
          nP = [],
          IP = [],
          kP = [],
          xP = [],
          LP = [],
          TP = [],
          lP = [],
          AP = [],
          fP = [],
          RP = [],
          yP = [],
          CP = [],
          eP = [],
          hP = [],
          NP = [],
          uP = [],
          VP = [],
          wP = [],
          rP = [],
          jP = [],
          mP = [],
          sa = [],
          Ma = [],
          qa = [],
          Pa = [],
          aa = [],
          Ya = [],
          ba = [],
          ga = [],
          va = [],
          Fa = [],
          za = [],
          Xa = [],
          da = [],
          oa = [],
          Ba = [],
          Oa = [],
          Ja = [],
          ia = [],
          Da = [],
          ta = [],
          Ga = [],
          Za = [],
          Ua = [],
          Qa = [],
          Wa = [],
          Ea = [],
          ca = [],
          Sa = [],
          pa = [],
          Ha = [],
          Ka = [],
          na = [],
          Ia = [],
          ka = [],
          xa = [],
          La = [],
          Ta = [],
          la = [],
          Aa = [],
          fa = [],
          Ra = [],
          ya = [],
          Ca = [],
          ea = [],
          ha = [],
          Na = [],
          ua = [],
          Va = [],
          wa = [],
          ra = [],
          ja = [],
          ma = [],
          sY = [],
          MY = [],
          qY = [],
          PY = [],
          aY = [],
          YY = [],
          bY = [],
          gY = [],
          vY = [],
          FY = [],
          zY = [],
          XY = [],
          dY = [],
          oY = [],
          BY = [],
          OY = [],
          JY = [],
          iY = [];
        return ss = class extends Sq {
          get diffuseTexture() {
            return (0, Ps.d)(this, Ms, "f")
          }
          set diffuseTexture(ss) {
            (0, Ps.f)(this, Ms, ss, "f")
          }
          get ambientTexture() {
            return (0, Ps.d)(this, zs, "f")
          }
          set ambientTexture(ss) {
            (0, Ps.f)(this, zs, ss, "f")
          }
          get opacityTexture() {
            return (0, Ps.d)(this, os, "f")
          }
          set opacityTexture(ss) {
            (0, Ps.f)(this, os, ss, "f")
          }
          get reflectionTexture() {
            return (0, Ps.d)(this, Es, "f")
          }
          set reflectionTexture(ss) {
            (0, Ps.f)(this, Es, ss, "f")
          }
          get emissiveTexture() {
            return (0, Ps.d)(this, cs, "f")
          }
          set emissiveTexture(ss) {
            (0, Ps.f)(this, cs, ss, "f")
          }
          get specularTexture() {
            return (0, Ps.d)(this, Ss, "f")
          }
          set specularTexture(ss) {
            (0, Ps.f)(this, Ss, ss, "f")
          }
          get bumpTexture() {
            return (0, Ps.d)(this, ps, "f")
          }
          set bumpTexture(ss) {
            (0, Ps.f)(this, ps, ss, "f")
          }
          get lightmapTexture() {
            return (0, Ps.d)(this, Hs, "f")
          }
          set lightmapTexture(ss) {
            (0, Ps.f)(this, Hs, ss, "f")
          }
          get refractionTexture() {
            return (0, Ps.d)(this, ns, "f")
          }
          set refractionTexture(ss) {
            (0, Ps.f)(this, ns, ss, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, Ps.d)(this, xs, "f")
          }
          set useAlphaFromDiffuseTexture(ss) {
            (0, Ps.f)(this, xs, ss, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, Ps.d)(this, Ls, "f")
          }
          set useEmissiveAsIllumination(ss) {
            (0, Ps.f)(this, Ls, ss, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, Ps.d)(this, Ts, "f")
          }
          set linkEmissiveWithDiffuse(ss) {
            (0, Ps.f)(this, Ts, ss, "f")
          }
          get useSpecularOverAlpha() {
            return (0, Ps.d)(this, ls, "f")
          }
          set useSpecularOverAlpha(ss) {
            (0, Ps.f)(this, ls, ss, "f")
          }
          get useReflectionOverAlpha() {
            return (0, Ps.d)(this, As, "f")
          }
          set useReflectionOverAlpha(ss) {
            (0, Ps.f)(this, As, ss, "f")
          }
          get disableLighting() {
            return (0, Ps.d)(this, fs, "f")
          }
          set disableLighting(ss) {
            (0, Ps.f)(this, fs, ss, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, Ps.d)(this, Rs, "f")
          }
          set useObjectSpaceNormalMap(ss) {
            (0, Ps.f)(this, Rs, ss, "f")
          }
          get useParallax() {
            return (0, Ps.d)(this, ys, "f")
          }
          set useParallax(ss) {
            (0, Ps.f)(this, ys, ss, "f")
          }
          get useParallaxOcclusion() {
            return (0, Ps.d)(this, Cs, "f")
          }
          set useParallaxOcclusion(ss) {
            (0, Ps.f)(this, Cs, ss, "f")
          }
          get roughness() {
            return (0, Ps.d)(this, es, "f")
          }
          set roughness(ss) {
            (0, Ps.f)(this, es, ss, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, Ps.d)(this, hs, "f")
          }
          set useLightmapAsShadowmap(ss) {
            (0, Ps.f)(this, hs, ss, "f")
          }
          get diffuseFresnelParameters() {
            return (0, Ps.d)(this, Ns, "f")
          }
          set diffuseFresnelParameters(ss) {
            (0, Ps.f)(this, Ns, ss, "f")
          }
          get opacityFresnelParameters() {
            return (0, Ps.d)(this, us, "f")
          }
          set opacityFresnelParameters(ss) {
            (0, Ps.f)(this, us, ss, "f")
          }
          get reflectionFresnelParameters() {
            return (0, Ps.d)(this, Vs, "f")
          }
          set reflectionFresnelParameters(ss) {
            (0, Ps.f)(this, Vs, ss, "f")
          }
          get refractionFresnelParameters() {
            return (0, Ps.d)(this, ws, "f")
          }
          set refractionFresnelParameters(ss) {
            (0, Ps.f)(this, ws, ss, "f")
          }
          get emissiveFresnelParameters() {
            return (0, Ps.d)(this, rs, "f")
          }
          set emissiveFresnelParameters(ss) {
            (0, Ps.f)(this, rs, ss, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, Ps.d)(this, ms, "f")
          }
          set useReflectionFresnelFromSpecular(ss) {
            (0, Ps.f)(this, ms, ss, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, Ps.d)(this, sM, "f")
          }
          set useGlossinessFromSpecularMapAlpha(ss) {
            (0, Ps.f)(this, sM, ss, "f")
          }
          get maxSimultaneousLights() {
            return (0, Ps.d)(this, MM, "f")
          }
          set maxSimultaneousLights(ss) {
            (0, Ps.f)(this, MM, ss, "f")
          }
          get invertNormalMapX() {
            return (0, Ps.d)(this, qM, "f")
          }
          set invertNormalMapX(ss) {
            (0, Ps.f)(this, qM, ss, "f")
          }
          get invertNormalMapY() {
            return (0, Ps.d)(this, PM, "f")
          }
          set invertNormalMapY(ss) {
            (0, Ps.f)(this, PM, ss, "f")
          }
          get twoSidedLighting() {
            return (0, Ps.d)(this, aM, "f")
          }
          set twoSidedLighting(ss) {
            (0, Ps.f)(this, aM, ss, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, Ps.d)(this, YM, "f")
          }
          set applyDecalMapAfterDetailMap(ss) {
            (0, Ps.f)(this, YM, ss, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(qs, as) {
            super(qs, as, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), this._diffuseTexture = (0, Ps.m)(this, pq, null), Ms.set(this, ((0, Ps.m)(this, Hq), (0, Ps.m)(this, Kq, void 0))), this._ambientTexture = ((0, Ps.m)(this, nq), (0, Ps.m)(this, Iq, null)), zs.set(this, ((0, Ps.m)(this, kq), (0, Ps.m)(this, xq, void 0))), this._opacityTexture = ((0, Ps.m)(this, Lq), (0, Ps.m)(this, Tq, null)), os.set(this, ((0, Ps.m)(this, lq), (0, Ps.m)(this, Aq, void 0))), this._reflectionTexture = ((0, Ps.m)(this, fq), (0, Ps.m)(this, Rq, null)), Es.set(this, ((0, Ps.m)(this, yq), (0, Ps.m)(this, Cq, void 0))), this._emissiveTexture = ((0, Ps.m)(this, eq), (0, Ps.m)(this, hq, null)), cs.set(this, ((0, Ps.m)(this, Nq), (0, Ps.m)(this, uq, void 0))), this._specularTexture = ((0, Ps.m)(this, Vq), (0, Ps.m)(this, wq, null)), Ss.set(this, ((0, Ps.m)(this, rq), (0, Ps.m)(this, jq, void 0))), this._bumpTexture = ((0, Ps.m)(this, mq), (0, Ps.m)(this, sP, null)), ps.set(this, ((0, Ps.m)(this, MP), (0, Ps.m)(this, qP, void 0))), this._lightmapTexture = ((0, Ps.m)(this, PP), (0, Ps.m)(this, aP, null)), Hs.set(this, ((0, Ps.m)(this, YP), (0, Ps.m)(this, bP, void 0))), this._refractionTexture = ((0, Ps.m)(this, gP), (0, Ps.m)(this, vP, null)), ns.set(this, ((0, Ps.m)(this, FP), (0, Ps.m)(this, zP, void 0))), this.ambientColor = ((0, Ps.m)(this, XP), (0, Ps.m)(this, dP, new gs.c(0, 0, 0))), this.diffuseColor = ((0, Ps.m)(this, oP), (0, Ps.m)(this, BP, new gs.c(1, 1, 1))), this.specularColor = ((0, Ps.m)(this, OP), (0, Ps.m)(this, JP, new gs.c(1, 1, 1))), this.emissiveColor = ((0, Ps.m)(this, iP), (0, Ps.m)(this, DP, new gs.c(0, 0, 0))), this.specularPower = ((0, Ps.m)(this, tP), (0, Ps.m)(this, GP, 64)), this._useAlphaFromDiffuseTexture = ((0, Ps.m)(this, ZP), (0, Ps.m)(this, UP, !1)), xs.set(this, ((0, Ps.m)(this, QP), (0, Ps.m)(this, WP, void 0))), this._useEmissiveAsIllumination = ((0, Ps.m)(this, EP), (0, Ps.m)(this, cP, !1)), Ls.set(this, ((0, Ps.m)(this, SP), (0, Ps.m)(this, pP, void 0))), this._linkEmissiveWithDiffuse = ((0, Ps.m)(this, HP), (0, Ps.m)(this, KP, !1)), Ts.set(this, ((0, Ps.m)(this, nP), (0, Ps.m)(this, IP, void 0))), this._useSpecularOverAlpha = ((0, Ps.m)(this, kP), (0, Ps.m)(this, xP, !1)), ls.set(this, ((0, Ps.m)(this, LP), (0, Ps.m)(this, TP, void 0))), this._useReflectionOverAlpha = ((0, Ps.m)(this, lP), (0, Ps.m)(this, AP, !1)), As.set(this, ((0, Ps.m)(this, fP), (0, Ps.m)(this, RP, void 0))), this._disableLighting = ((0, Ps.m)(this, yP), (0, Ps.m)(this, CP, !1)), fs.set(this, ((0, Ps.m)(this, eP), (0, Ps.m)(this, hP, void 0))), this._useObjectSpaceNormalMap = ((0, Ps.m)(this, NP), (0, Ps.m)(this, uP, !1)), Rs.set(this, ((0, Ps.m)(this, VP), (0, Ps.m)(this, wP, void 0))), this._useParallax = ((0, Ps.m)(this, rP), (0, Ps.m)(this, jP, !1)), ys.set(this, ((0, Ps.m)(this, mP), (0, Ps.m)(this, sa, void 0))), this._useParallaxOcclusion = ((0, Ps.m)(this, Ma), (0, Ps.m)(this, qa, !1)), Cs.set(this, ((0, Ps.m)(this, Pa), (0, Ps.m)(this, aa, void 0))), this.parallaxScaleBias = ((0, Ps.m)(this, Ya), (0, Ps.m)(this, ba, .05)), this._roughness = ((0, Ps.m)(this, ga), (0, Ps.m)(this, va, 0)), es.set(this, ((0, Ps.m)(this, Fa), (0, Ps.m)(this, za, void 0))), this.indexOfRefraction = ((0, Ps.m)(this, Xa), (0, Ps.m)(this, da, .98)), this.invertRefractionY = ((0, Ps.m)(this, oa), (0, Ps.m)(this, Ba, !0)), this.alphaCutOff = ((0, Ps.m)(this, Oa), (0, Ps.m)(this, Ja, .4)), this._useLightmapAsShadowmap = ((0, Ps.m)(this, ia), (0, Ps.m)(this, Da, !1)), hs.set(this, ((0, Ps.m)(this, ta), (0, Ps.m)(this, Ga, void 0))), this._diffuseFresnelParameters = ((0, Ps.m)(this, Za), (0, Ps.m)(this, Ua, void 0)), Ns.set(this, ((0, Ps.m)(this, Qa), (0, Ps.m)(this, Wa, void 0))), this._opacityFresnelParameters = ((0, Ps.m)(this, Ea), (0, Ps.m)(this, ca, void 0)), us.set(this, ((0, Ps.m)(this, Sa), (0, Ps.m)(this, pa, void 0))), this._reflectionFresnelParameters = ((0, Ps.m)(this, Ha), (0, Ps.m)(this, Ka, void 0)), Vs.set(this, ((0, Ps.m)(this, na), (0, Ps.m)(this, Ia, void 0))), this._refractionFresnelParameters = ((0, Ps.m)(this, ka), (0, Ps.m)(this, xa, void 0)), ws.set(this, ((0, Ps.m)(this, La), (0, Ps.m)(this, Ta, void 0))), this._emissiveFresnelParameters = ((0, Ps.m)(this, la), (0, Ps.m)(this, Aa, void 0)), rs.set(this, ((0, Ps.m)(this, fa), (0, Ps.m)(this, Ra, void 0))), this._useReflectionFresnelFromSpecular = ((0, Ps.m)(this, ya), (0, Ps.m)(this, Ca, !1)), ms.set(this, ((0, Ps.m)(this, ea), (0, Ps.m)(this, ha, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, Ps.m)(this, Na), (0, Ps.m)(this, ua, !1)), sM.set(this, ((0, Ps.m)(this, Va), (0, Ps.m)(this, wa, void 0))), this._maxSimultaneousLights = ((0, Ps.m)(this, ra), (0, Ps.m)(this, ja, 4)), MM.set(this, ((0, Ps.m)(this, ma), (0, Ps.m)(this, sY, void 0))), this._invertNormalMapX = ((0, Ps.m)(this, MY), (0, Ps.m)(this, qY, !1)), qM.set(this, ((0, Ps.m)(this, PY), (0, Ps.m)(this, aY, void 0))), this._invertNormalMapY = ((0, Ps.m)(this, YY), (0, Ps.m)(this, bY, !1)), PM.set(this, ((0, Ps.m)(this, gY), (0, Ps.m)(this, vY, void 0))), this._twoSidedLighting = ((0, Ps.m)(this, FY), (0, Ps.m)(this, zY, !1)), aM.set(this, ((0, Ps.m)(this, XY), (0, Ps.m)(this, dY, void 0))), this._applyDecalMapAfterDetailMap = ((0, Ps.m)(this, oY), (0, Ps.m)(this, BY, !1)), YM.set(this, ((0, Ps.m)(this, OY), (0, Ps.m)(this, JY, void 0))), this._vertexPullingMetadata = ((0, Ps.m)(this, iY), null), this._renderTargets = new Ys.e(16), this._globalAmbientColor = new gs.c(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new Ds.b(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new Fs.d, this.getRenderTargetTextures = () => (this._renderTargets.reset(), ss.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), ss.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(ss.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(ss.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === ds.b.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== ds.b.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(Ms, qs) {
            let Ps = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const as = qs._drawWrapper;
            if (as.effect && this.isFrozen && as._wasPreviouslyReady && as._wasPreviouslyUsingInstances === Ps) return !0;
            qs.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), qs.materialDefines = new Is(this._eventInfo.defineNames));
            const Ys = this.kN(),
              bs = qs.materialDefines;
            if (this._isReadyForSubMesh(qs)) return !0;
            const gs = Ys.hB();
            if (bs._needNormals = (0, Zs.X)(Ys, Ms, bs, !0, this._maxSimultaneousLights, this._disableLighting), !(0, Zs.c)(Ys, Ms, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, Zs.db)(Ys, bs);
            const zs = this.needAlphaBlendingForMesh(Ms) && this.kN().useOrderIndependentTransparency;
            if ((0, Zs.lb)(Ys, bs, this.canRenderToMRT && !zs), (0, Zs.hb)(Ys, bs, zs), Ws.d.PrepareDefines(gs.currentRenderPassId, Ms, bs), bs._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, bs._needUVs = !1;
              for (let ss = 1; ss <= 6; ++ss) bs["MAINUV" + ss] = !1;
              if (Ys.texturesEnabled) {
                if (bs.DIFFUSEDIRECTUV = 0, bs.BUMPDIRECTUV = 0, bs.AMBIENTDIRECTUV = 0, bs.OPACITYDIRECTUV = 0, bs.EMISSIVEDIRECTUV = 0, bs.SPECULARDIRECTUV = 0, bs.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && ss.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, Zs._)(this._diffuseTexture, bs, "DIFFUSE")
                } else bs.DIFFUSE = !1;
                if (this._ambientTexture && ss.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, Zs._)(this._ambientTexture, bs, "AMBIENT")
                } else bs.AMBIENT = !1;
                if (this._opacityTexture && ss.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, Zs._)(this._opacityTexture, bs, "OPACITY"), bs.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else bs.OPACITY = !1;
                if (this._reflectionTexture && ss.ReflectionTextureEnabled ? (bs.ROUGHNESS = this._roughness > 0, bs.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (bs.ROUGHNESS = !1, bs.REFLECTIONOVERALPHA = !1), !(0, Zs.U)(Ys, this._reflectionTexture, bs)) return !1;
                if (this._emissiveTexture && ss.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, Zs._)(this._emissiveTexture, bs, "EMISSIVE")
                } else bs.EMISSIVE = !1;
                if (this._lightmapTexture && ss.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, Zs._)(this._lightmapTexture, bs, "LIGHTMAP"), bs.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, bs.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else bs.LIGHTMAP = !1;
                if (this._specularTexture && ss.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, Zs._)(this._specularTexture, bs, "SPECULAR"), bs.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else bs.SPECULAR = !1;
                if (Ys.hB().getCaps().standardDerivatives && this._bumpTexture && ss.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, Zs._)(this._bumpTexture, bs, "BUMP"), bs.PARALLAX = this._useParallax, bs.PARALLAX_RHS = Ys.useRightHandedSystem, bs.PARALLAXOCCLUSION = this._useParallaxOcclusion, bs.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else bs.BUMP = !1, bs.PARALLAX = !1, bs.PARALLAX_RHS = !1, bs.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && ss.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  bs._needUVs = !0, bs.REFRACTION = !0, bs.REFRACTIONMAP_3D = this._refractionTexture.isCube, bs.RGBDREFRACTION = this._refractionTexture.isRGBD, bs.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else bs.REFRACTION = !1;
                bs.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else bs.DIFFUSE = !1, bs.AMBIENT = !1, bs.OPACITY = !1, bs.REFLECTION = !1, bs.EMISSIVE = !1, bs.LIGHTMAP = !1, bs.BUMP = !1, bs.REFRACTION = !1;
              bs.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), bs.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, bs.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, bs.SPECULAROVERALPHA = this._useSpecularOverAlpha, bs.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, bs.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, bs.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(Ms), bs.TEXTURE_REPETITION_MODE = gs.version > 1 || gs.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = bs, this._eventInfo.subMesh = qs, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (bs._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(bs), bs.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, bs.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (bs._areFresnelDirty && (ss.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (bs.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, bs.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, bs.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, bs.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, bs.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, bs.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, bs._needNormals = !0, bs.FRESNEL = !0) : bs.FRESNEL = !1), bs.AREALIGHTUSED || bs.CLUSTLIGHT_BATCH)
              for (let ss = 0; ss < Ms.lightSources.length; ss++)
                if (!Ms.lightSources[ss]._isReady()) return !1;
            (0, Zs.cb)(Ms, Ys, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Ms), bs, this._applyDecalMapAfterDetailMap, this._useVertexPulling, qs.getRenderingMesh(), this._isVertexOutputInvariant), (0, Zs.R)(Ys, gs, this, bs, Ps, null, qs.getRenderingMesh().hasThinInstances), this._eventInfo.defines = bs, this._eventInfo.mesh = Ms, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Zs.P)(Ms, bs, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let ds = !1;
            if (bs.isDirty) {
              const Ps = bs._areLightsDisposed;
              bs.markAsProcessed();
              const as = new is.e;
              bs.REFLECTION && as.addFallback(0, "REFLECTION"), bs.SPECULAR && as.addFallback(0, "SPECULAR"), bs.BUMP && as.addFallback(0, "BUMP"), bs.PARALLAX && as.addFallback(1, "PARALLAX"), bs.PARALLAX_RHS && as.addFallback(1, "PARALLAX_RHS"), bs.PARALLAXOCCLUSION && as.addFallback(0, "PARALLAXOCCLUSION"), bs.SPECULAROVERALPHA && as.addFallback(0, "SPECULAROVERALPHA"), bs.FOG && as.addFallback(1, "FOG"), bs.POINTSIZE && as.addFallback(0, "POINTSIZE"), bs.LOGARITHMICDEPTH && as.addFallback(0, "LOGARITHMICDEPTH"), (0, Zs.y)(bs, as, this._maxSimultaneousLights), bs.SPECULARTERM && as.addFallback(0, "SPECULARTERM"), bs.DIFFUSEFRESNEL && as.addFallback(1, "DIFFUSEFRESNEL"), bs.OPACITYFRESNEL && as.addFallback(2, "OPACITYFRESNEL"), bs.REFLECTIONFRESNEL && as.addFallback(3, "REFLECTIONFRESNEL"), bs.EMISSIVEFRESNEL && as.addFallback(4, "EMISSIVEFRESNEL"), bs.FRESNEL && as.addFallback(4, "FRESNEL"), bs.MULTIVIEW && as.addFallback(0, "MULTIVIEW");
              const zs = [vs.g.PositionKind];
              bs.NORMAL && zs.push(vs.g.NormalKind), bs.TANGENT && zs.push(vs.g.TangentKind);
              for (let ss = 1; ss <= 6; ++ss) bs["UV" + ss] && zs.push(`uv${1===ss?"":ss}`);
              bs.VERTEXCOLOR && zs.push(vs.g.ColorKind), (0, Zs.G)(zs, Ms, bs, as), (0, Zs.K)(zs, bs), (0, Zs.M)(zs, Ms, bs), (0, Zs.C)(zs, Ms, bs);
              let os = "default";
              const Bs = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                Os = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, Zs.pb)(Bs, Os, !1);
              const Ds = ["Material", "Scene", "Mesh"],
                Us = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: bs.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = as, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = bs, this._eventInfo.uniforms = Bs, this._eventInfo.attributes = zs, this._eventInfo.samplers = Os, this._eventInfo.uniformBuffersNames = Ds, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Ms, this._eventInfo.indexParameters = Us, this._callbackPluginEventGeneric(128, this._eventInfo), Ws.d.AddUniformsAndSamplers(Bs, Os), Fs.d.AddUniforms(Bs), Fs.d.AddSamplers(Os), Xs.b && (Xs.b.PrepareUniforms(Bs, bs), Xs.b.PrepareSamplers(Os, bs)), (0, Zs.tb)({
                  uniformsNames: Bs,
                  uniformBuffersNames: Ds,
                  samplers: Os,
                  defines: bs,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, ts.c)(Bs), this._useVertexPulling) {
                const ss = qs.getRenderingMesh(),
                  Ms = ss?.geometry;
                Ms && (this._vertexPullingMetadata = (0, Gs.h)(Ms), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, Ms) => {
                  Bs.push(`vp_${Ms}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const Qs = {};
              this.customShaderNameResolve && (os = this.customShaderNameResolve(os, Bs, Ds, Os, bs, zs, Qs));
              const Es = bs.toString(),
                cs = qs.effect,
                Ss = Ys.hB().createEffect(os, {
                  attributes: zs,
                  uniformsNames: Bs,
                  uniformBuffersNames: Ds,
                  samplers: Os,
                  defines: Es,
                  fallbacks: as,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: Us,
                  processFinalCode: Qs.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: bs.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, gs);
              if (this._eventInfo.customCode = void 0, Ss)
                if (this._onEffectCreatedObservable && (Ks.effect = Ss, Ks.subMesh = qs, this._onEffectCreatedObservable.notifyObservers(Ks)), this.allowShaderHotSwapping && cs && !Ss.isReady()) {
                  if (bs.markAsUnprocessed(), ds = this.isFrozen, Ps) return bs._areLightsDisposed = !0, !1
                } else Ys.resetCachedMaterial(), qs.setEffect(Ss, bs, this._materialContext)
            }
            return !(!qs.effect || !qs.effect.isReady()) && (bs._renderId = Ys.getRenderId(), as._wasPreviouslyReady = !ds, as._wasPreviouslyUsingInstances = Ps, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ss = this._uniformBuffer;
            ss.addUniform("diffuseLeftColor", 4), ss.addUniform("diffuseRightColor", 4), ss.addUniform("opacityParts", 4), ss.addUniform("reflectionLeftColor", 4), ss.addUniform("reflectionRightColor", 4), ss.addUniform("refractionLeftColor", 4), ss.addUniform("refractionRightColor", 4), ss.addUniform("emissiveLeftColor", 4), ss.addUniform("emissiveRightColor", 4), ss.addUniform("vDiffuseInfos", 2), ss.addUniform("vAmbientInfos", 2), ss.addUniform("vOpacityInfos", 2), ss.addUniform("vEmissiveInfos", 2), ss.addUniform("vLightmapInfos", 2), ss.addUniform("vSpecularInfos", 2), ss.addUniform("vBumpInfos", 3), ss.addUniform("diffuseMatrix", 16), ss.addUniform("ambientMatrix", 16), ss.addUniform("opacityMatrix", 16), ss.addUniform("emissiveMatrix", 16), ss.addUniform("lightmapMatrix", 16), ss.addUniform("specularMatrix", 16), ss.addUniform("bumpMatrix", 16), ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("pointSize", 1), ss.addUniform("alphaCutOff", 1), ss.addUniform("refractionMatrix", 16), ss.addUniform("vRefractionInfos", 4), ss.addUniform("vRefractionPosition", 3), ss.addUniform("vRefractionSize", 3), ss.addUniform("vSpecularColor", 4), ss.addUniform("vEmissiveColor", 3), ss.addUniform("vDiffuseColor", 4), ss.addUniform("vAmbientColor", 3), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), (0, Zs.ob)(ss, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(Ms, qs, Ps) {
            const as = this.kN(),
              Ys = Ps.materialDefines;
            if (!Ys) return;
            const vs = Ps.effect;
            if (!vs) return;
            this._activeEffect = vs, qs.getMeshUniformBuffer().bindToEffect(vs, "Mesh"), qs.transferToEffect(Ms), this._uniformBuffer.bindToEffect(vs, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, as, qs, Ms, this.isFrozen), Ws.d.Bind(as.hB().currentRenderPassId, this._activeEffect, qs, Ms, this);
            const Fs = as.activeCamera;
            Fs ? this._uniformBuffer.updateFloat4("cameraInfo", Fs.minZ, Fs.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const zs = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", zs[0], zs[1], zs[2], zs[3]), this._eventInfo.subMesh = Ps, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Ys.OBJECTSPACE_NORMALMAP && (Ms.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Xs = this._mustRebind(as, vs, Ps, qs.visibility),
              ds = as.hB()._features.needToAlwaysBindUniformBuffers;
            (0, Zs.g)(qs, vs), this._vertexPullingMetadata && (0, Gs.e)(vs, this._vertexPullingMetadata);
            const os = this._uniformBuffer;
            if (Xs) {
              if (this.bindViewProjection(vs), !os.useUbo || !this.isFrozen || !os.isSync || Ps._drawWrapper._forceRebindOnNextCall) {
                if (ss.FresnelEnabled && Ys.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (os.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), os.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const ss = gs.k.Color3[0];
                    ss.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), os.updateColor4("opacityParts", ss, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (os.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), os.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (os.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), os.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (os.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), os.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (Ys.ALPHATEST && os.updateFloat("alphaCutOff", this.alphaCutOff), as.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && (os.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, Zs.v)(this._diffuseTexture, os, "diffuse")), this._ambientTexture && ss.AmbientTextureEnabled && (os.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, Zs.v)(this._ambientTexture, os, "ambient")), this._opacityTexture && ss.OpacityTextureEnabled && (os.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, Zs.v)(this._opacityTexture, os, "opacity")), (0, Zs.l)(as, Ys, os, gs.c.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && ss.ReflectionTextureEnabled || os.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && ss.EmissiveTextureEnabled && (os.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, Zs.v)(this._emissiveTexture, os, "emissive")), this._lightmapTexture && ss.LightmapTextureEnabled && (os.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, Zs.v)(this._lightmapTexture, os, "lightmap")), this._specularTexture && ss.SpecularTextureEnabled && (os.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, Zs.v)(this._specularTexture, os, "specular")), this._bumpTexture && as.hB().getCaps().standardDerivatives && ss.BumpTextureEnabled && (os.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, Zs.v)(this._bumpTexture, os, "bump"), as._mirroredCameraPosition ? os.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : os.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && ss.RefractionTextureEnabled)) {
                  let ss = 1;
                  if (this._refractionTexture.isCube || (os.jqs("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (ss = this._refractionTexture.depth)), os.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, ss, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const ss = this._refractionTexture;
                    os.updateVector3("vRefractionPosition", ss.boundingBoxPosition), os.updateVector3("vRefractionSize", ss.boundingBoxSize)
                  }
                }
                this.pointsCloud && os.updateFloat("pointSize", this.pointSize), os.updateColor4("vSpecularColor", this.specularColor, this.specularPower), os.updateColor3("vEmissiveColor", ss.EmissiveTextureEnabled ? this.emissiveColor : gs.c.BlackReadOnly), os.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), as.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), os.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              as.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && vs.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ss.AmbientTextureEnabled && vs.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ss.OpacityTextureEnabled && vs.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && ss.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? vs.setTexture("reflectionCubeSampler", this._reflectionTexture) : vs.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && ss.EmissiveTextureEnabled && vs.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && ss.LightmapTextureEnabled && vs.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && ss.SpecularTextureEnabled && vs.setTexture("specularSampler", this._specularTexture), this._bumpTexture && as.hB().getCaps().standardDerivatives && ss.BumpTextureEnabled && vs.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && ss.RefractionTextureEnabled && (this._refractionTexture.isCube ? vs.setTexture("refractionCubeSampler", this._refractionTexture) : vs.setTexture("refraction2DSampler", this._refractionTexture))), this.kN().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(qs) && this.kN().depthPeelingRenderer.bind(vs), this._eventInfo.subMesh = Ps, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, ts.f)(vs, this, as), this.bindEyePosition(vs)
            } else ds && (this._needToBindSceneUbo = !0);
            !Xs && this.isFrozen && !ds || !as.lightsEnabled || this._disableLighting || (0, Zs.n)(as, qs, vs, Ys, this._maxSimultaneousLights), !Xs && this.isFrozen || ((as.fogEnabled && qs.applyFog && as.fogMode !== bs.g.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || qs.receiveShadows || Ys.PREPASS || Ys.CLUSTLIGHT_BATCH) && this.bindView(vs), (0, Zs.k)(as, qs, vs), Ys.NUM_MORPH_INFLUENCERS && (0, Zs.r)(qs, vs), Ys.BAKED_VERTEX_ANIMATION_TEXTURE && qs.bakedVertexAnimationManager?.bind(vs, Ys.INSTANCES), this.useLogarithmicDepth && (0, Zs.o)(Ys, vs, as), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(qs, this._activeEffect, Ps), os.update()
          }
          _canBindRunFollower(Ms, qs, Ps, as, Ys) {
            const bs = Ms.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ss.prototype.isReadyForSubMesh && this.bindForSubMesh === ss.prototype.bindForSubMesh && this._mustRebind === Bs.e.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !qs._features.needToAlwaysBindUniformBuffers && !(bs && bs.enabled && bs.currentRTisSceneRT) && !Ws.d._Configurations[qs.currentRenderPassId] && !as.materialDefines?.OBJECTSPACE_NORMALMAP && !Ps.skeleton && !Ys._bonesComputationForcedToCPU
          }
          _bindRunFollower(ss, Ms, qs, Ps) {
            this._activeEffect = Ps, Ms.getMeshUniformBuffer().bindToEffect(Ps, "Mesh"), Ms.transferToEffect(ss);
            const as = this._uniformBuffer;
            as.bindToEffect(Ps, "Material");
            const Ys = this._scene.activeCamera;
            Ys ? as.updateFloat4("cameraInfo", Ys.minZ, Ys.maxZ, 0, 0) : as.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const bs = this.textureRepetitionHexTilingParams;
            as.updateFloat4("vTextureRepetitionHexTilingParams", bs[0], bs[1], bs[2], bs[3]), this._afterBind(Ms, Ps, qs), as.update()
          }
          getAnimatables() {
            const ss = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && ss.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && ss.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && ss.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && ss.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && ss.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && ss.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && ss.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && ss.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && ss.push(this._refractionTexture), ss
          }
          getActiveTextures() {
            const ss = super.getActiveTextures();
            return this._diffuseTexture && ss.push(this._diffuseTexture), this._ambientTexture && ss.push(this._ambientTexture), this._opacityTexture && ss.push(this._opacityTexture), this._reflectionTexture && ss.push(this._reflectionTexture), this._emissiveTexture && ss.push(this._emissiveTexture), this._specularTexture && ss.push(this._specularTexture), this._bumpTexture && ss.push(this._bumpTexture), this._lightmapTexture && ss.push(this._lightmapTexture), this._refractionTexture && ss.push(this._refractionTexture), ss
          }
          hasTexture(ss) {
            return !!super.hasTexture(ss) || (this._diffuseTexture === ss || (this._ambientTexture === ss || (this._opacityTexture === ss || (this._reflectionTexture === ss || (this._emissiveTexture === ss || (this._specularTexture === ss || (this._bumpTexture === ss || (this._lightmapTexture === ss || this._refractionTexture === ss))))))))
          }
          dispose(ss, Ms) {
            Ms && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, Ms)
          }
          clone(Ms) {
            let qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const as = Us.e.Clone((() => new ss(Ms, this.kN())), this, {
              cloneTexturesOnlyOnce: qs
            });
            return as.name = Ms, as.id = Ms, this.stencil.copyTo(as.stencil), this._clonePlugins(as, Ps), as
          }
          static Parse(Ms, qs, Ps) {
            const as = Us.e.Parse((() => new ss(Ms.name, qs)), Ms, qs, Ps);
            return Ms.stencil && as.stencil.parse(Ms.stencil, qs, Ps), ds.b._ParsePlugins(Ms, as, qs, Ps), as
          }
          static get DiffuseTextureEnabled() {
            return Os.e.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(ss) {
            Os.e.DiffuseTextureEnabled = ss
          }
          static get DetailTextureEnabled() {
            return Os.e.DetailTextureEnabled
          }
          static set DetailTextureEnabled(ss) {
            Os.e.DetailTextureEnabled = ss
          }
          static get AmbientTextureEnabled() {
            return Os.e.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(ss) {
            Os.e.AmbientTextureEnabled = ss
          }
          static get OpacityTextureEnabled() {
            return Os.e.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(ss) {
            Os.e.OpacityTextureEnabled = ss
          }
          static get ReflectionTextureEnabled() {
            return Os.e.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(ss) {
            Os.e.ReflectionTextureEnabled = ss
          }
          static get EmissiveTextureEnabled() {
            return Os.e.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(ss) {
            Os.e.EmissiveTextureEnabled = ss
          }
          static get SpecularTextureEnabled() {
            return Os.e.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(ss) {
            Os.e.SpecularTextureEnabled = ss
          }
          static get BumpTextureEnabled() {
            return Os.e.BumpTextureEnabled
          }
          static set BumpTextureEnabled(ss) {
            Os.e.BumpTextureEnabled = ss
          }
          static get LightmapTextureEnabled() {
            return Os.e.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(ss) {
            Os.e.LightmapTextureEnabled = ss
          }
          static get RefractionTextureEnabled() {
            return Os.e.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(ss) {
            Os.e.RefractionTextureEnabled = ss
          }
          static get ColorGradingTextureEnabled() {
            return Os.e.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(ss) {
            Os.e.ColorGradingTextureEnabled = ss
          }
          static get FresnelEnabled() {
            return Os.e.FresnelEnabled
          }
          static set FresnelEnabled(ss) {
            Os.e.FresnelEnabled = ss
          }
        }, Ms = new WeakMap, zs = new WeakMap, os = new WeakMap, Es = new WeakMap, cs = new WeakMap, Ss = new WeakMap, ps = new WeakMap, Hs = new WeakMap, ns = new WeakMap, xs = new WeakMap, Ls = new WeakMap, Ts = new WeakMap, ls = new WeakMap, As = new WeakMap, fs = new WeakMap, Rs = new WeakMap, ys = new WeakMap, Cs = new WeakMap, es = new WeakMap, hs = new WeakMap, Ns = new WeakMap, us = new WeakMap, Vs = new WeakMap, ws = new WeakMap, rs = new WeakMap, ms = new WeakMap, sM = new WeakMap, MM = new WeakMap, qM = new WeakMap, PM = new WeakMap, aM = new WeakMap, YM = new WeakMap, (() => {
          const Ms = "function" === typeof Symbol && Symbol.metadata ? Object.create(Sq[Symbol.metadata] ?? null) : void 0;
          bM = [(0, as.G)("diffuseTexture")], gM = [(0, as.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], vM = [(0, as.G)("ambientTexture")], FM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], zM = [(0, as.G)("opacityTexture")], XM = [(0, as.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], dM = [(0, as.G)("reflectionTexture")], oM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], BM = [(0, as.G)("emissiveTexture")], OM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], JM = [(0, as.G)("specularTexture")], iM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], DM = [(0, as.G)("bumpTexture")], tM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], GM = [(0, as.G)("lightmapTexture")], ZM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], UM = [(0, as.G)("refractionTexture")], QM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], WM = [(0, as.o)("ambient")], EM = [(0, as.o)("diffuse")], cM = [(0, as.o)("specular")], SM = [(0, as.o)("emissive")], pM = [(0, as.M)()], HM = [(0, as.M)("useAlphaFromDiffuseTexture")], KM = [() => ({
            init(ss) {
              return void 0 === ss && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = ss), ss
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(ss) {
              this._useAlphaFromDiffuseTexture = ss
            }
          })], nM = [(0, as.M)("useEmissiveAsIllumination")], IM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], kM = [(0, as.M)("linkEmissiveWithDiffuse")], xM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], LM = [(0, as.M)("useSpecularOverAlpha")], TM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], lM = [(0, as.M)("useReflectionOverAlpha")], AM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], fM = [(0, as.M)("disableLighting")], RM = [(0, as.g)("_markAllSubMeshesAsLightsDirty")], yM = [(0, as.M)("useObjectSpaceNormalMap")], CM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], eM = [(0, as.M)("useParallax")], hM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], NM = [(0, as.M)("useParallaxOcclusion")], uM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], VM = [(0, as.M)()], wM = [(0, as.M)("roughness")], rM = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], jM = [(0, as.M)()], mM = [(0, as.M)()], sq = [(0, as.M)()], Mq = [(0, as.M)("useLightmapAsShadowmap")], qq = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], Pq = [(0, as.v)("diffuseFresnelParameters")], aq = [(0, as.g)("_markAllSubMeshesAsFresnelDirty")], Yq = [(0, as.v)("opacityFresnelParameters")], bq = [(0, as.g)("_markAllSubMeshesAsFresnelAndMiscDirty")], gq = [(0, as.v)("reflectionFresnelParameters")], vq = [(0, as.g)("_markAllSubMeshesAsFresnelDirty")], Fq = [(0, as.v)("refractionFresnelParameters")], zq = [(0, as.g)("_markAllSubMeshesAsFresnelDirty")], Xq = [(0, as.v)("emissiveFresnelParameters")], dq = [(0, as.g)("_markAllSubMeshesAsFresnelDirty")], oq = [(0, as.M)("useReflectionFresnelFromSpecular")], Bq = [(0, as.g)("_markAllSubMeshesAsFresnelDirty")], Oq = [(0, as.M)("useGlossinessFromSpecularMapAlpha")], Jq = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], iq = [(0, as.M)("maxSimultaneousLights")], Dq = [(0, as.g)("_markAllSubMeshesAsLightsDirty")], tq = [(0, as.M)("invertNormalMapX")], Gq = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], Zq = [(0, as.M)("invertNormalMapY")], Uq = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], Qq = [(0, as.M)("twoSidedLighting")], Wq = [(0, as.g)("_markAllSubMeshesAsTexturesDirty")], Eq = [(0, as.M)("applyDecalMapAfterDetailMap")], cq = [(0, as.g)("_markAllSubMeshesAsMiscDirty")], (0, Ps.i)(ss, null, gM, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseTexture" in ss,
              get: ss => ss.diffuseTexture,
              set: (ss, Ms) => {
                ss.diffuseTexture = Ms
              }
            },
            metadata: Ms
          }, Kq, nq), (0, Ps.i)(ss, null, FM, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientTexture" in ss,
              get: ss => ss.ambientTexture,
              set: (ss, Ms) => {
                ss.ambientTexture = Ms
              }
            },
            metadata: Ms
          }, xq, Lq), (0, Ps.i)(ss, null, XM, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "opacityTexture" in ss,
              get: ss => ss.opacityTexture,
              set: (ss, Ms) => {
                ss.opacityTexture = Ms
              }
            },
            metadata: Ms
          }, Aq, fq), (0, Ps.i)(ss, null, oM, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "reflectionTexture" in ss,
              get: ss => ss.reflectionTexture,
              set: (ss, Ms) => {
                ss.reflectionTexture = Ms
              }
            },
            metadata: Ms
          }, Cq, eq), (0, Ps.i)(ss, null, OM, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveTexture" in ss,
              get: ss => ss.emissiveTexture,
              set: (ss, Ms) => {
                ss.emissiveTexture = Ms
              }
            },
            metadata: Ms
          }, uq, Vq), (0, Ps.i)(ss, null, iM, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularTexture" in ss,
              get: ss => ss.specularTexture,
              set: (ss, Ms) => {
                ss.specularTexture = Ms
              }
            },
            metadata: Ms
          }, jq, mq), (0, Ps.i)(ss, null, tM, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "bumpTexture" in ss,
              get: ss => ss.bumpTexture,
              set: (ss, Ms) => {
                ss.bumpTexture = Ms
              }
            },
            metadata: Ms
          }, qP, PP), (0, Ps.i)(ss, null, ZM, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "lightmapTexture" in ss,
              get: ss => ss.lightmapTexture,
              set: (ss, Ms) => {
                ss.lightmapTexture = Ms
              }
            },
            metadata: Ms
          }, bP, gP), (0, Ps.i)(ss, null, QM, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "refractionTexture" in ss,
              get: ss => ss.refractionTexture,
              set: (ss, Ms) => {
                ss.refractionTexture = Ms
              }
            },
            metadata: Ms
          }, zP, XP), (0, Ps.i)(ss, null, KM, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAlphaFromDiffuseTexture" in ss,
              get: ss => ss.useAlphaFromDiffuseTexture,
              set: (ss, Ms) => {
                ss.useAlphaFromDiffuseTexture = Ms
              }
            },
            metadata: Ms
          }, WP, EP), (0, Ps.i)(ss, null, IM, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ss => "useEmissiveAsIllumination" in ss,
              get: ss => ss.useEmissiveAsIllumination,
              set: (ss, Ms) => {
                ss.useEmissiveAsIllumination = Ms
              }
            },
            metadata: Ms
          }, pP, HP), (0, Ps.i)(ss, null, xM, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ss => "linkEmissiveWithDiffuse" in ss,
              get: ss => ss.linkEmissiveWithDiffuse,
              set: (ss, Ms) => {
                ss.linkEmissiveWithDiffuse = Ms
              }
            },
            metadata: Ms
          }, IP, kP), (0, Ps.i)(ss, null, TM, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useSpecularOverAlpha" in ss,
              get: ss => ss.useSpecularOverAlpha,
              set: (ss, Ms) => {
                ss.useSpecularOverAlpha = Ms
              }
            },
            metadata: Ms
          }, TP, lP), (0, Ps.i)(ss, null, AM, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useReflectionOverAlpha" in ss,
              get: ss => ss.useReflectionOverAlpha,
              set: (ss, Ms) => {
                ss.useReflectionOverAlpha = Ms
              }
            },
            metadata: Ms
          }, RP, yP), (0, Ps.i)(ss, null, RM, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "disableLighting" in ss,
              get: ss => ss.disableLighting,
              set: (ss, Ms) => {
                ss.disableLighting = Ms
              }
            },
            metadata: Ms
          }, hP, NP), (0, Ps.i)(ss, null, CM, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useObjectSpaceNormalMap" in ss,
              get: ss => ss.useObjectSpaceNormalMap,
              set: (ss, Ms) => {
                ss.useObjectSpaceNormalMap = Ms
              }
            },
            metadata: Ms
          }, wP, rP), (0, Ps.i)(ss, null, hM, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallax" in ss,
              get: ss => ss.useParallax,
              set: (ss, Ms) => {
                ss.useParallax = Ms
              }
            },
            metadata: Ms
          }, sa, Ma), (0, Ps.i)(ss, null, uM, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallaxOcclusion" in ss,
              get: ss => ss.useParallaxOcclusion,
              set: (ss, Ms) => {
                ss.useParallaxOcclusion = Ms
              }
            },
            metadata: Ms
          }, aa, Ya), (0, Ps.i)(ss, null, rM, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "roughness" in ss,
              get: ss => ss.roughness,
              set: (ss, Ms) => {
                ss.roughness = Ms
              }
            },
            metadata: Ms
          }, za, Xa), (0, Ps.i)(ss, null, qq, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useLightmapAsShadowmap" in ss,
              get: ss => ss.useLightmapAsShadowmap,
              set: (ss, Ms) => {
                ss.useLightmapAsShadowmap = Ms
              }
            },
            metadata: Ms
          }, Ga, Za), (0, Ps.i)(ss, null, aq, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseFresnelParameters" in ss,
              get: ss => ss.diffuseFresnelParameters,
              set: (ss, Ms) => {
                ss.diffuseFresnelParameters = Ms
              }
            },
            metadata: Ms
          }, Wa, Ea), (0, Ps.i)(ss, null, bq, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "opacityFresnelParameters" in ss,
              get: ss => ss.opacityFresnelParameters,
              set: (ss, Ms) => {
                ss.opacityFresnelParameters = Ms
              }
            },
            metadata: Ms
          }, pa, Ha), (0, Ps.i)(ss, null, vq, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "reflectionFresnelParameters" in ss,
              get: ss => ss.reflectionFresnelParameters,
              set: (ss, Ms) => {
                ss.reflectionFresnelParameters = Ms
              }
            },
            metadata: Ms
          }, Ia, ka), (0, Ps.i)(ss, null, zq, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "refractionFresnelParameters" in ss,
              get: ss => ss.refractionFresnelParameters,
              set: (ss, Ms) => {
                ss.refractionFresnelParameters = Ms
              }
            },
            metadata: Ms
          }, Ta, la), (0, Ps.i)(ss, null, dq, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveFresnelParameters" in ss,
              get: ss => ss.emissiveFresnelParameters,
              set: (ss, Ms) => {
                ss.emissiveFresnelParameters = Ms
              }
            },
            metadata: Ms
          }, Ra, ya), (0, Ps.i)(ss, null, Bq, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ss => "useReflectionFresnelFromSpecular" in ss,
              get: ss => ss.useReflectionFresnelFromSpecular,
              set: (ss, Ms) => {
                ss.useReflectionFresnelFromSpecular = Ms
              }
            },
            metadata: Ms
          }, ha, Na), (0, Ps.i)(ss, null, Jq, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useGlossinessFromSpecularMapAlpha" in ss,
              get: ss => ss.useGlossinessFromSpecularMapAlpha,
              set: (ss, Ms) => {
                ss.useGlossinessFromSpecularMapAlpha = Ms
              }
            },
            metadata: Ms
          }, wa, ra), (0, Ps.i)(ss, null, Dq, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "maxSimultaneousLights" in ss,
              get: ss => ss.maxSimultaneousLights,
              set: (ss, Ms) => {
                ss.maxSimultaneousLights = Ms
              }
            },
            metadata: Ms
          }, sY, MY), (0, Ps.i)(ss, null, Gq, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapX" in ss,
              get: ss => ss.invertNormalMapX,
              set: (ss, Ms) => {
                ss.invertNormalMapX = Ms
              }
            },
            metadata: Ms
          }, aY, YY), (0, Ps.i)(ss, null, Uq, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapY" in ss,
              get: ss => ss.invertNormalMapY,
              set: (ss, Ms) => {
                ss.invertNormalMapY = Ms
              }
            },
            metadata: Ms
          }, vY, FY), (0, Ps.i)(ss, null, Wq, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "twoSidedLighting" in ss,
              get: ss => ss.twoSidedLighting,
              set: (ss, Ms) => {
                ss.twoSidedLighting = Ms
              }
            },
            metadata: Ms
          }, dY, oY), (0, Ps.i)(ss, null, cq, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyDecalMapAfterDetailMap" in ss,
              get: ss => ss.applyDecalMapAfterDetailMap,
              set: (ss, Ms) => {
                ss.applyDecalMapAfterDetailMap = Ms
              }
            },
            metadata: Ms
          }, JY, iY), (0, Ps.i)(null, null, bM, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_diffuseTexture" in ss,
              get: ss => ss._diffuseTexture,
              set: (ss, Ms) => {
                ss._diffuseTexture = Ms
              }
            },
            metadata: Ms
          }, pq, Hq), (0, Ps.i)(null, null, vM, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ambientTexture" in ss,
              get: ss => ss._ambientTexture,
              set: (ss, Ms) => {
                ss._ambientTexture = Ms
              }
            },
            metadata: Ms
          }, Iq, kq), (0, Ps.i)(null, null, zM, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_opacityTexture" in ss,
              get: ss => ss._opacityTexture,
              set: (ss, Ms) => {
                ss._opacityTexture = Ms
              }
            },
            metadata: Ms
          }, Tq, lq), (0, Ps.i)(null, null, dM, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_reflectionTexture" in ss,
              get: ss => ss._reflectionTexture,
              set: (ss, Ms) => {
                ss._reflectionTexture = Ms
              }
            },
            metadata: Ms
          }, Rq, yq), (0, Ps.i)(null, null, BM, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_emissiveTexture" in ss,
              get: ss => ss._emissiveTexture,
              set: (ss, Ms) => {
                ss._emissiveTexture = Ms
              }
            },
            metadata: Ms
          }, hq, Nq), (0, Ps.i)(null, null, JM, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_specularTexture" in ss,
              get: ss => ss._specularTexture,
              set: (ss, Ms) => {
                ss._specularTexture = Ms
              }
            },
            metadata: Ms
          }, wq, rq), (0, Ps.i)(null, null, DM, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_bumpTexture" in ss,
              get: ss => ss._bumpTexture,
              set: (ss, Ms) => {
                ss._bumpTexture = Ms
              }
            },
            metadata: Ms
          }, sP, MP), (0, Ps.i)(null, null, GM, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_lightmapTexture" in ss,
              get: ss => ss._lightmapTexture,
              set: (ss, Ms) => {
                ss._lightmapTexture = Ms
              }
            },
            metadata: Ms
          }, aP, YP), (0, Ps.i)(null, null, UM, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_refractionTexture" in ss,
              get: ss => ss._refractionTexture,
              set: (ss, Ms) => {
                ss._refractionTexture = Ms
              }
            },
            metadata: Ms
          }, vP, FP), (0, Ps.i)(null, null, WM, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientColor" in ss,
              get: ss => ss.ambientColor,
              set: (ss, Ms) => {
                ss.ambientColor = Ms
              }
            },
            metadata: Ms
          }, dP, oP), (0, Ps.i)(null, null, EM, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseColor" in ss,
              get: ss => ss.diffuseColor,
              set: (ss, Ms) => {
                ss.diffuseColor = Ms
              }
            },
            metadata: Ms
          }, BP, OP), (0, Ps.i)(null, null, cM, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColor" in ss,
              get: ss => ss.specularColor,
              set: (ss, Ms) => {
                ss.specularColor = Ms
              }
            },
            metadata: Ms
          }, JP, iP), (0, Ps.i)(null, null, SM, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveColor" in ss,
              get: ss => ss.emissiveColor,
              set: (ss, Ms) => {
                ss.emissiveColor = Ms
              }
            },
            metadata: Ms
          }, DP, tP), (0, Ps.i)(null, null, pM, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularPower" in ss,
              get: ss => ss.specularPower,
              set: (ss, Ms) => {
                ss.specularPower = Ms
              }
            },
            metadata: Ms
          }, GP, ZP), (0, Ps.i)(null, null, HM, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useAlphaFromDiffuseTexture" in ss,
              get: ss => ss._useAlphaFromDiffuseTexture,
              set: (ss, Ms) => {
                ss._useAlphaFromDiffuseTexture = Ms
              }
            },
            metadata: Ms
          }, UP, QP), (0, Ps.i)(null, null, nM, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useEmissiveAsIllumination" in ss,
              get: ss => ss._useEmissiveAsIllumination,
              set: (ss, Ms) => {
                ss._useEmissiveAsIllumination = Ms
              }
            },
            metadata: Ms
          }, cP, SP), (0, Ps.i)(null, null, kM, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ss => "_linkEmissiveWithDiffuse" in ss,
              get: ss => ss._linkEmissiveWithDiffuse,
              set: (ss, Ms) => {
                ss._linkEmissiveWithDiffuse = Ms
              }
            },
            metadata: Ms
          }, KP, nP), (0, Ps.i)(null, null, LM, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useSpecularOverAlpha" in ss,
              get: ss => ss._useSpecularOverAlpha,
              set: (ss, Ms) => {
                ss._useSpecularOverAlpha = Ms
              }
            },
            metadata: Ms
          }, xP, LP), (0, Ps.i)(null, null, lM, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useReflectionOverAlpha" in ss,
              get: ss => ss._useReflectionOverAlpha,
              set: (ss, Ms) => {
                ss._useReflectionOverAlpha = Ms
              }
            },
            metadata: Ms
          }, AP, fP), (0, Ps.i)(null, null, fM, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "_disableLighting" in ss,
              get: ss => ss._disableLighting,
              set: (ss, Ms) => {
                ss._disableLighting = Ms
              }
            },
            metadata: Ms
          }, CP, eP), (0, Ps.i)(null, null, yM, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useObjectSpaceNormalMap" in ss,
              get: ss => ss._useObjectSpaceNormalMap,
              set: (ss, Ms) => {
                ss._useObjectSpaceNormalMap = Ms
              }
            },
            metadata: Ms
          }, uP, VP), (0, Ps.i)(null, null, eM, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useParallax" in ss,
              get: ss => ss._useParallax,
              set: (ss, Ms) => {
                ss._useParallax = Ms
              }
            },
            metadata: Ms
          }, jP, mP), (0, Ps.i)(null, null, NM, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useParallaxOcclusion" in ss,
              get: ss => ss._useParallaxOcclusion,
              set: (ss, Ms) => {
                ss._useParallaxOcclusion = Ms
              }
            },
            metadata: Ms
          }, qa, Pa), (0, Ps.i)(null, null, VM, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ss => "parallaxScaleBias" in ss,
              get: ss => ss.parallaxScaleBias,
              set: (ss, Ms) => {
                ss.parallaxScaleBias = Ms
              }
            },
            metadata: Ms
          }, ba, ga), (0, Ps.i)(null, null, wM, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "_roughness" in ss,
              get: ss => ss._roughness,
              set: (ss, Ms) => {
                ss._roughness = Ms
              }
            },
            metadata: Ms
          }, va, Fa), (0, Ps.i)(null, null, jM, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: ss => "indexOfRefraction" in ss,
              get: ss => ss.indexOfRefraction,
              set: (ss, Ms) => {
                ss.indexOfRefraction = Ms
              }
            },
            metadata: Ms
          }, da, oa), (0, Ps.i)(null, null, mM, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertRefractionY" in ss,
              get: ss => ss.invertRefractionY,
              set: (ss, Ms) => {
                ss.invertRefractionY = Ms
              }
            },
            metadata: Ms
          }, Ba, Oa), (0, Ps.i)(null, null, sq, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaCutOff" in ss,
              get: ss => ss.alphaCutOff,
              set: (ss, Ms) => {
                ss.alphaCutOff = Ms
              }
            },
            metadata: Ms
          }, Ja, ia), (0, Ps.i)(null, null, Mq, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useLightmapAsShadowmap" in ss,
              get: ss => ss._useLightmapAsShadowmap,
              set: (ss, Ms) => {
                ss._useLightmapAsShadowmap = Ms
              }
            },
            metadata: Ms
          }, Da, ta), (0, Ps.i)(null, null, Pq, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_diffuseFresnelParameters" in ss,
              get: ss => ss._diffuseFresnelParameters,
              set: (ss, Ms) => {
                ss._diffuseFresnelParameters = Ms
              }
            },
            metadata: Ms
          }, Ua, Qa), (0, Ps.i)(null, null, Yq, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_opacityFresnelParameters" in ss,
              get: ss => ss._opacityFresnelParameters,
              set: (ss, Ms) => {
                ss._opacityFresnelParameters = Ms
              }
            },
            metadata: Ms
          }, ca, Sa), (0, Ps.i)(null, null, gq, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_reflectionFresnelParameters" in ss,
              get: ss => ss._reflectionFresnelParameters,
              set: (ss, Ms) => {
                ss._reflectionFresnelParameters = Ms
              }
            },
            metadata: Ms
          }, Ka, na), (0, Ps.i)(null, null, Fq, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_refractionFresnelParameters" in ss,
              get: ss => ss._refractionFresnelParameters,
              set: (ss, Ms) => {
                ss._refractionFresnelParameters = Ms
              }
            },
            metadata: Ms
          }, xa, La), (0, Ps.i)(null, null, Xq, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_emissiveFresnelParameters" in ss,
              get: ss => ss._emissiveFresnelParameters,
              set: (ss, Ms) => {
                ss._emissiveFresnelParameters = Ms
              }
            },
            metadata: Ms
          }, Aa, fa), (0, Ps.i)(null, null, oq, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useReflectionFresnelFromSpecular" in ss,
              get: ss => ss._useReflectionFresnelFromSpecular,
              set: (ss, Ms) => {
                ss._useReflectionFresnelFromSpecular = Ms
              }
            },
            metadata: Ms
          }, Ca, ea), (0, Ps.i)(null, null, Oq, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useGlossinessFromSpecularMapAlpha" in ss,
              get: ss => ss._useGlossinessFromSpecularMapAlpha,
              set: (ss, Ms) => {
                ss._useGlossinessFromSpecularMapAlpha = Ms
              }
            },
            metadata: Ms
          }, ua, Va), (0, Ps.i)(null, null, iq, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "_maxSimultaneousLights" in ss,
              get: ss => ss._maxSimultaneousLights,
              set: (ss, Ms) => {
                ss._maxSimultaneousLights = Ms
              }
            },
            metadata: Ms
          }, ja, ma), (0, Ps.i)(null, null, tq, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "_invertNormalMapX" in ss,
              get: ss => ss._invertNormalMapX,
              set: (ss, Ms) => {
                ss._invertNormalMapX = Ms
              }
            },
            metadata: Ms
          }, qY, PY), (0, Ps.i)(null, null, Zq, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "_invertNormalMapY" in ss,
              get: ss => ss._invertNormalMapY,
              set: (ss, Ms) => {
                ss._invertNormalMapY = Ms
              }
            },
            metadata: Ms
          }, bY, gY), (0, Ps.i)(null, null, Qq, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "_twoSidedLighting" in ss,
              get: ss => ss._twoSidedLighting,
              set: (ss, Ms) => {
                ss._twoSidedLighting = Ms
              }
            },
            metadata: Ms
          }, zY, XY), (0, Ps.i)(null, null, Eq, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_applyDecalMapAfterDetailMap" in ss,
              get: ss => ss._applyDecalMapAfterDetailMap,
              set: (ss, Ms) => {
                ss._applyDecalMapAfterDetailMap = Ms
              }
            },
            metadata: Ms
          }, BY, OY), Ms && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ms
          })
        })(), ss.ForceGLSL = !1, ss._ShaderLoader = new Qs.c((() => [Promise.all([qs.e(669), qs.e(668)]).then((() => qs(56798))), Promise.all([qs.e(674), qs.e(670), qs.e(683), qs.e(673)]).then((() => qs(56983)))]), (() => [Promise.all([qs.e(690), qs.e(685)]).then((() => qs(57125))), Promise.all([qs.e(691), qs.e(701), qs.e(687)]).then((() => qs(57280)))])), ss
      })(),
      Ls = !1;

    function Ts() {
      Ls || (Ls = !0, (0, Xs.d)(), (0, ps.e)("BABYLON.StandardMaterial", xs), bs.g.DefaultMaterialFactory = ss => new xs("default material", ss))
    }
    Object.getOwnPropertyDescriptor(xs.prototype, "decalMap") || Object.defineProperty(xs.prototype, "decalMap", (0, Hs.g)("StandardMaterial", "decalMap"))
  },
  43926: (ss, Ms, qs) => {
    function Ps(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    qs.d(Ms, {
      d: () => Ps
    })
  },
  43914: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    class Ps {
      constructor(ss, Ms) {
        this._webGL = {
          load: ss,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: Ms,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(ss) {
        const Ms = 1 === ss ? this._webGPU : this._webGL;
        return Ms.loaded ? void 0 : async () => {
          await this._loadAsync(Ms)
        }
      }
      async _loadAsync(ss) {
        if (ss.loaded) return;
        let Ms = ss.loadPromise;
        const qs = null === Ms;
        qs && (Ms = Promise.all(ss.load()), ss.loadPromise = Ms);
        let Ps = !1;
        try {
          await Ms, Ps = !0
        } finally {
          qs && this._completeLoad(ss, Ps)
        }
      }
      _completeLoad(ss, Ms) {
        ss.loaded = Ms, ss.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);