export const id = 335;
export const ids = [335];
export const modules = {
  44899: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    var us = Gs(44520);

    function ns(ss) {
      return class extends ss {
        constructor() {
          super(...arguments);
          const ss = new.target;
          if (!ss[Symbol.metadata]) {
            const ws = Object.getPrototypeOf(ss)?.[Symbol.metadata];
            ss[Symbol.metadata] = ws ? Object.create(ws) : {}
          }
          const ws = (0, us.e)(ss[Symbol.metadata]);
          ws._imageProcessingConfiguration || (ws._imageProcessingConfiguration = {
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
          ss !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !ss && this.RY ? this._imageProcessingConfiguration = this.RY().imageProcessingConfiguration : ss && (this._imageProcessingConfiguration = ss), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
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
  44786: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      h: () => ns
    });
    var us = Gs(44789);

    function ns(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class cs extends us.d {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  44861: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Us
    });
    var us = Gs(44511),
      ns = Gs(44796),
      cs = Gs(44513),
      Es = Gs(44846),
      Ks = Gs(44789),
      bs = Gs(44865),
      os = Gs(44832);
    class Zs extends Ks.d {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let Us = (() => {
      var ss, ws, Gs, Ks;
      let Us, Ps, xs, qs, ks, Qs, Ms = bs.b,
        ls = [],
        Cs = [],
        ms = [],
        gs = [],
        rs = [],
        Ds = [],
        ys = [],
        Fs = [],
        zs = [],
        Os = [],
        Is = [],
        es = [];
      return ss = class extends Ms {
        get texture() {
          return (0, us.b)(this, ws, "f")
        }
        set texture(ss) {
          (0, us.e)(this, ws, ss, "f")
        }
        get normalBlendMethod() {
          return (0, us.b)(this, Gs, "f")
        }
        set normalBlendMethod(ss) {
          (0, us.e)(this, Gs, ss, "f")
        }
        get isEnabled() {
          return (0, us.b)(this, Ks, "f")
        }
        set isEnabled(ss) {
          (0, us.e)(this, Ks, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ss) {
          let cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "DetailMap", 140, new Zs, cs), this._texture = null, ws.set(this, (0, us.g)(this, ls, void 0)), this.diffuseBlendLevel = ((0, us.g)(this, Cs), (0, us.g)(this, ms, 1)), this.roughnessBlendLevel = ((0, us.g)(this, gs), (0, us.g)(this, rs, 1)), this.bumpLevel = ((0, us.g)(this, Ds), (0, us.g)(this, ys, 1)), this._normalBlendMethod = ((0, us.g)(this, Fs), ns.b.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), Gs.set(this, (0, us.g)(this, zs, void 0)), this._isEnabled = ((0, us.g)(this, Os), !1), Ks.set(this, (0, us.g)(this, Is, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, us.g)(this, es), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, ws, Gs) {
          return !this._isEnabled || !(ss._areTexturesDirty && ws.texturesEnabled && Gs.getCaps().standardDerivatives && this._texture && Es.e.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(ss, ws) {
          if (this._isEnabled) {
            ss.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const Gs = ws.NP();
            ss._areTexturesDirty && (Gs.getCaps().standardDerivatives && this._texture && Es.e.DetailTextureEnabled && this._isEnabled ? ((0, os.Q)(this._texture, ss, "DETAIL"), ss.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : ss.DETAIL = !1)
          } else ss.DETAIL = !1
        }
        bindForSubMesh(ss, ws) {
          if (!this._isEnabled) return;
          const Gs = this._material.isFrozen;
          ss.useUbo && Gs && ss.isSync || this._texture && Es.e.DetailTextureEnabled && (ss.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, os.s)(this._texture, ss, "detail")), ws.texturesEnabled && this._texture && Es.e.DetailTextureEnabled && ss.setTexture("detailSampler", this._texture)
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
      }, ws = new WeakMap, Gs = new WeakMap, Ks = new WeakMap, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ms[Symbol.metadata] ?? null) : void 0;
        Us = [(0, cs.E)("detailTexture"), (0, cs.i)("_markAllSubMeshesAsTexturesDirty")], Ps = [(0, cs.P)()], xs = [(0, cs.P)()], qs = [(0, cs.P)()], ks = [(0, cs.P)(), (0, cs.i)("_markAllSubMeshesAsTexturesDirty")], Qs = [(0, cs.P)(), (0, cs.i)("_markAllSubMeshesAsTexturesDirty")], (0, us.f)(ss, null, Us, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, ws) => {
              ss.texture = ws
            }
          },
          metadata: ws
        }, ls, Cs), (0, us.f)(ss, null, ks, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: ss => "normalBlendMethod" in ss,
            get: ss => ss.normalBlendMethod,
            set: (ss, ws) => {
              ss.normalBlendMethod = ws
            }
          },
          metadata: ws
        }, zs, Os), (0, us.f)(ss, null, Qs, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, ws) => {
              ss.isEnabled = ws
            }
          },
          metadata: ws
        }, Is, es), (0, us.f)(null, null, Ps, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffuseBlendLevel" in ss,
            get: ss => ss.diffuseBlendLevel,
            set: (ss, ws) => {
              ss.diffuseBlendLevel = ws
            }
          },
          metadata: ws
        }, ms, gs), (0, us.f)(null, null, xs, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughnessBlendLevel" in ss,
            get: ss => ss.roughnessBlendLevel,
            set: (ss, ws) => {
              ss.roughnessBlendLevel = ws
            }
          },
          metadata: ws
        }, rs, Ds), (0, us.f)(null, null, qs, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpLevel" in ss,
            get: ss => ss.bumpLevel,
            set: (ss, ws) => {
              ss.bumpLevel = ws
            }
          },
          metadata: ws
        }, ys, Fs), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss
    })()
  },
  44789: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    class us {
      constructor(ss) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = ss, ss)
          for (const ws in ss) Object.prototype.hasOwnProperty.call(ss, ws) && this._setDefaultValue(ws)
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
        for (let ws = 0; ws < this._keys.length; ws++) {
          const Gs = this._keys[ws];
          if (this[Gs] !== ss[Gs]) return !1
        }
        return !0
      }
      cloneTo(ss) {
        this._keys.length !== ss._keys.length && (ss._keys = this._keys.slice(0));
        for (let ws = 0; ws < this._keys.length; ws++) {
          const Gs = this._keys[ws];
          ss[Gs] = this[Gs]
        }
      }
      reset() {
        for (const ss of this._keys) this._setDefaultValue(ss)
      }
      _setDefaultValue(ss) {
        const ws = this._externalProperties?.[ss]?.type ?? typeof this[ss],
          Gs = this._externalProperties?.[ss]?.default;
        switch (ws) {
          case "number":
            this[ss] = Gs ?? 0;
            break;
          case "string":
            this[ss] = Gs ?? "";
            break;
          default:
            this[ss] = Gs ?? !1
        }
      }
      toString() {
        let ss = "";
        for (let ws = 0; ws < this._keys.length; ws++) {
          const Gs = this._keys[ws],
            us = this[Gs];
          switch (typeof us) {
            case "number":
            case "string":
              ss += "#define " + Gs + " " + us + "\n";
              break;
            default:
              us && (ss += "#define " + Gs + "\n")
          }
        }
        return ss
      }
    }
  },
  44882: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      f: () => Es,
      j: () => cs
    });
    var us, ns = Gs(41092);

    function cs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const us = ws(ss);
      if (!Number.isInteger(us) || us < 0 || us > Gs) throw new Error(`Invalid geometry object ID ${us} for mesh "${ss.name}". Object IDs must be integers between 0 and 0x${Gs.toString(16).toUpperCase()}.`);
      return us
    }

    function Es(ss, ws) {
      const Gs = ws(ss);
      if (!Number.isInteger(Gs) || Gs < 0 || Gs > 255 || 0 !== Gs && 0 === (63 & Gs)) throw new Error(`Invalid geometry mesh-blending tag ${Gs} for mesh "${ss.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return Gs
    }! function(ss) {
      ss[ss.Zero = 0] = "Zero", ss[ss.One = 1] = "One", ss[ss.MaxViewZ = 2] = "MaxViewZ", ss[ss.NoClear = 3] = "NoClear"
    }(us || (us = {}));
    class Ks {
      static CreateConfiguration(ss) {
        return Ks._Configurations[ss] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: ns.d.Zero(),
          currentViewProjection: ns.d.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, Ks._Configurations[ss]
      }
      static DeleteConfiguration(ss) {
        delete Ks._Configurations[ss]
      }
      static GetConfiguration(ss) {
        return Ks._Configurations[ss]
      }
      static _PrepareConfiguration(ss, ws, Gs) {
        const us = Ks._Configurations[ss];
        us._attachments = ws, us._colorAttachments = Gs, us._mrtCount = ws.length;
        let ns = "#define PREPASS\n";
        for (const cs of Ks.GeometryTextureDescriptions) {
          const ss = us.defines[cs.defineIndex];
          void 0 !== ss && (ns += `#define ${cs.define}\n#define ${cs.defineIndex} ${ss}\n`)
        }
        us.objectIdIsRedFormat && (ns += "#define PREPASS_OBJECT_ID_R8\n"), us._defines = ns + `#define SCENE_MRT_COUNT ${ws.length}\n`
      }
      static _PrepareStringDefines(ss, ws) {
        const Gs = Ks._Configurations[ss];
        return !!Gs?._defines && (ws.push(Gs._defines), !0)
      }
      static _BindAttachmentsForEffect(ss, ws) {
        const Gs = Ks._Configurations[ss.currentRenderPassId];
        return !Gs?._attachments || (ss.bindAttachments(ws._multiTarget ? Gs._attachments : Gs._colorAttachments), ws._multiTarget || void 0 !== Gs.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(ss) {
        const ws = Ks._Configurations[ss.currentRenderPassId];
        ws?._colorAttachments && ss.bindAttachments(ws._colorAttachments)
      }
      static _BindColorAttachments(ss) {
        const ws = Ks._Configurations[ss.currentRenderPassId];
        return !ws?._colorAttachments || (ss.bindAttachments(ws._colorAttachments), void 0 !== ws.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(ss) {
        const ws = Ks._Configurations[ss.currentRenderPassId];
        return !ws?._colorAttachments || void 0 !== ws.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(ss, ws) {
        const Gs = Ks._Configurations[ss.currentRenderPassId];
        if (!Gs) return;
        const us = ss.getAlphaMode(),
          ns = void 0 === Gs.defines.PREPASS_COLOR_INDEX || 2 === us || 1 === us || 17 === us;
        ws.setFloat("geometryZeroAlphaDiscard", ns ? 1 : 0)
      }
      static AddUniformsAndSamplers(ss, ws) {
        ss.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(ss, ws) {
        for (const Gs of ws)
          if (Gs.JI)
            for (const ws of Gs.JI) ws._removeDrawWrapper(ss)
      }
      static PrepareDefines(ss, ws, Gs) {
        if (!Gs._arePrePassDirty) return;
        const us = Ks._Configurations[ss];
        if (!us) return;
        Gs.PREPASS = !0;
        let ns = 0;
        for (let cs = 0; cs < Ks.GeometryTextureDescriptions.length; cs++) {
          const ss = Ks.GeometryTextureDescriptions[cs],
            ws = ss.define,
            Es = ss.defineIndex,
            bs = us.defines[Es];
          void 0 !== bs ? (Gs[ws] = !0, Gs[Es] = bs, ns++) : (Gs[ws] = !1, delete Gs[Es])
        }
        Gs.PREPASS_OBJECT_ID_R8 = us.objectIdIsRedFormat, Gs.SCENE_MRT_COUNT = us._mrtCount ?? ns, Gs.BONES_VELOCITY_ENABLED = ws.useBones && ws.computeBonesUsingShaders && ws.skeleton && !ws.skeleton.isUsingTextureForMatrices && -1 === us.excludedSkinnedMesh.indexOf(ws)
      }
      static Bind(ss, ws, Gs, us, ns) {
        const bs = Ks._Configurations[ss];
        if (!bs) return;
        const os = Gs.RY(),
          Zs = os.NP();
        if (bs.reverseCulling && Zs.setStateCullFaceType(os._mirroredCameraPosition ? ns.cullBackFaces : !ns.cullBackFaces), void 0 !== bs.defines.PREPASS_OBJECT_ID_INDEX) {
          const ss = bs.objectIdIsRedFormat ? 255 : 16777215;
          let us = Gs.uniqueId;
          if (bs.objectIdProvider) us = cs(Gs, bs.objectIdProvider, ss);
          else if (us > ss) throw new Error(`Invalid geometry object ID ${us} for mesh "${Gs.name}". Object IDs must be integers between 0 and 0x${ss.toString(16).toUpperCase()}.`);
          ws.setFloat("objectId", us)
        }
        if (void 0 !== bs.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const ss = bs.meshBlendTagProvider ? Es(Gs, bs.meshBlendTagProvider) : Gs.meshBlendingTag;
          ws.setInt("meshBlendTag", ss)
        }
        if (void 0 !== bs.defines.PREPASS_VELOCITY_INDEX || void 0 !== bs.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const ss = bs._currentWorldMatrices ?? (bs._currentWorldMatrices = {}),
            ns = bs._worldMatrixFrameIds ?? (bs._worldMatrixFrameIds = {});
          if (ss[Gs.uniqueId] || (ss[Gs.uniqueId] = us.clone(), bs.previousWorldMatrices[Gs.uniqueId] = us.clone()), ns[Gs.uniqueId] !== Zs.frameId && (bs.previousWorldMatrices[Gs.uniqueId].iW(ss[Gs.uniqueId]), ns[Gs.uniqueId] = Zs.frameId), ss[Gs.uniqueId].iW(us), -1 === bs.lastUpdateFrameId ? (bs.lastUpdateFrameId = Zs.frameId, bs.previousViewProjection.iW(os.getTransformMatrix()), bs.currentViewProjection.iW(os.getTransformMatrix())) : bs.currentViewProjection.updateFlag !== os.getTransformMatrix().updateFlag ? (bs.lastUpdateFrameId = Zs.frameId, bs.previousViewProjection.iW(bs.currentViewProjection), bs.currentViewProjection.iW(os.getTransformMatrix())) : bs.lastUpdateFrameId !== Zs.frameId && (bs.lastUpdateFrameId = Zs.frameId, bs.previousViewProjection.iW(bs.currentViewProjection)), ws.setMatrix("previousWorld", bs.previousWorldMatrices[Gs.uniqueId]), ws.setMatrix("previousViewProjection", bs.previousViewProjection), Gs.useBones && Gs.computeBonesUsingShaders && Gs.skeleton) {
            const ss = Gs.skeleton;
            if (!ss.isUsingTextureForMatrices || -1 === ws.getUniformIndex("boneTextureInfo")) {
              const us = ss.getTransformMatrices(Gs);
              us && (bs.previousBones[Gs.uniqueId] || (bs.previousBones[Gs.uniqueId] = us.slice()), ws.setMatrices("mPreviousBones", bs.previousBones[Gs.uniqueId]), bs.previousBones[Gs.uniqueId].set(us))
            }
          }
        }
      }
    }
    Ks.GeometryTextureDescriptions = [{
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
    }], Ks._Configurations = {}
  },
  44865: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ps,
      f: () => qs
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(44394),
      Es = Gs(44377);
    const Ks = new RegExp("^([gimus]+)!");
    class bs {
      constructor(ss) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = ss, this._scene = ss.RY(), this._engine = this._scene.NP()
      }
      _addPlugin(ss) {
        for (let us = 0; us < this._plugins.length; ++us)
          if (this._plugins[us].name === ss.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ss.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ss.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const ws = ss.getClassName();
        bs._MaterialPluginClassToMainDefine[ws] || (bs._MaterialPluginClassToMainDefine[ws] = "MATERIALPLUGIN_" + ++bs._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (ss, ws) => this._handlePluginEvent(ss, ws), this._plugins.push(ss), this._plugins.sort(((ss, ws) => ss.priority - ws.priority)), this._codeInjectionPoints = {};
        const Gs = {};
        Gs[bs._MaterialPluginClassToMainDefine[ws]] = {
          type: "boolean",
          default: !0
        };
        for (const us of this._plugins) us.collectDefines(Gs), this._collectPointNames("vertex", us.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", us.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = Gs, !0
      }
      _activatePlugin(ss) {
        -1 === this._activePlugins.indexOf(ss) && (this._activePlugins.push(ss), this._activePlugins.sort(((ss, ws) => ss.priority - ws.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), ss.registerForExtraEvents && (this._activePluginsForExtraEvents.push(ss), this._activePluginsForExtraEvents.sort(((ss, ws) => ss.priority - ws.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(ss) {
        for (let ws = 0; ws < this._plugins.length; ++ws)
          if (this._plugins[ws].name === ss) return this._plugins[ws];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(ss) {
        let ws = !0;
        for (const Gs of this._activePlugins) ws = ws && Gs.isReadyForSubMesh(ss.defines, this._scene, this._engine, ss.subMesh);
        ss.isReadyForSubMesh = ws
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(ss) {
        for (const ws of this._activePlugins) ws.prepareDefinesBeforeAttributes(ss.defines, this._scene, ss.mesh)
      }
      _handlePluginEventPrepareDefines(ss) {
        for (const ws of this._activePlugins) ws.prepareDefines(ss.defines, this._scene, ss.mesh)
      }
      _handlePluginEventHardBindForSubMesh(ss) {
        for (const ws of this._activePluginsForExtraEvents) ws.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ss.subMesh)
      }
      _handlePluginEventBindForSubMesh(ss) {
        for (const ws of this._activePlugins) ws.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ss.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(ss) {
        let ws = !1;
        for (const Gs of this._activePluginsForExtraEvents)
          if (ws = Gs.hasRenderTargetTextures(), ws) break;
        ss.hasRenderTargetTextures = ws
      }
      _handlePluginEventFillRenderTargetTextures(ss) {
        for (const ws of this._activePluginsForExtraEvents) ws.fillRenderTargetTextures(ss.renderTargets)
      }
      _handlePluginEvent(ss, ws) {
        switch (ss) {
          case 512: {
            const ss = ws;
            for (const ws of this._activePlugins) ws.getActiveTextures(ss.activeTextures);
            break
          }
          case 256: {
            const ss = ws;
            for (const ws of this._activePlugins) ws.getAnimatables(ss.animatables);
            break
          }
          case 1024: {
            const ss = ws;
            let Gs = !1;
            for (const ws of this._activePlugins)
              if (Gs = ws.hasTexture(ss.texture), Gs) break;
            ss.hasTexture = Gs;
            break
          }
          case 2: {
            const ss = ws;
            for (const ws of this._plugins) ws.dispose(ss.forceDisposeTextures);
            break
          }
          case 4:
            ws.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const ss = ws;
            for (const ws of this._activePlugins) ss.fallbackRank = ws.addFallbacks(ss.defines, ss.fallbacks, ss.fallbackRank), ws.getAttributes(ss.attributes, this._scene, ss.mesh);
            this._uniformList.length > 0 && ss.uniforms.push(...this._uniformList), this._samplerList.length > 0 && ss.samplers.push(...this._samplerList), this._uboList.length > 0 && ss.uniformBuffersNames.push(...this._uboList), ss.customCode = this._injectCustomCode(ss, ss.customCode);
            break
          }
          case 8: {
            const ss = ws;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const Gs = 1 === this._material.shaderLanguage;
            for (const ws of this._plugins) {
              const us = ws.getUniforms(this._material.shaderLanguage);
              if (us) {
                if (us.ubo)
                  for (const ws of us.ubo) {
                    if (ws.size && ws.type) {
                      const us = ws.arraySize ?? 0;
                      if (ss.ubo.addUniform(ws.name, ws.size, us), Gs) {
                        let ss;
                        switch (ws.type) {
                          case "mat4":
                            ss = "mat4x4f";
                            break;
                          case "float":
                            ss = "f32";
                            break;
                          default:
                            ss = `${ws.type}f`
                        }
                        this._uboDeclaration += us > 0 ? `uniform ${ws.name}: array<${ss}, ${us}>;\n` : `uniform ${ws.name}: ${ss};\n`
                      } else this._uboDeclaration += `${ws.type} ${ws.name}${us>0?`[${us}]`:""};\n`
                    }
                    this._uniformList.push(ws.name)
                  }
                us.vertex && (this._vertexDeclaration += us.vertex + "\n"), us.fragment && (this._fragmentDeclaration += us.fragment + "\n"), us.externalUniforms && this._uniformList.push(...us.externalUniforms)
              }
              ws.getSamplers(this._samplerList), ws.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(ss, ws) {
        if (ws)
          for (const Gs in ws) this._codeInjectionPoints[ss] || (this._codeInjectionPoints[ss] = {}), this._codeInjectionPoints[ss][Gs] = !0
      }
      _injectCustomCode(ss, ws) {
        return (Gs, us) => {
          ws && (us = ws(Gs, us)), this._uboDeclaration && (us = us.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (us = us.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (us = us.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const ns = this._codeInjectionPoints?.[Gs];
          if (!ns) return us;
          let bs = null;
          for (let ws in ns) {
            let ns = "";
            for (const us of this._activePlugins) {
              const Ks = this._material.shaderLanguage;
              let os = us.getCustomCode(Gs, Ks)?.[ws];
              os && (us.resolveIncludes && (null === bs && (bs = {
                defines: [],
                indexParameters: ss.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: Es.e.GetShadersRepository(Ks),
                includesShadersStore: Es.e.GetIncludesShadersStore(Ks),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                qJs: this._engine.qJs,
                processCodeAfterIncludes: void 0
              }), bs.isFragment = "fragment" === Gs, (0, cs.h)(os, bs, (ss => os = ss))), ns += os + "\n")
            }
            if (ns.length > 0)
              if ("!" === ws.charAt(0)) {
                ws = ws.substring(1);
                let ss = "g";
                if ("!" === ws.charAt(0)) ss = "", ws = ws.substring(1);
                else {
                  const Gs = Ks.exec(ws);
                  Gs && Gs.length >= 2 && (ss = Gs[1], ws = ws.substring(ss.length + 1))
                }
                ss.indexOf("g") < 0 && (ss += "g");
                const Gs = new RegExp(ws, ss);
                let cs = Gs.exec(us);
                for (; null !== cs;) {
                  const {
                    index: ss
                  } = cs, ws = os(ns, cs);
                  us = us.substring(0, ss) + ws + us.substring(ss + cs[0].length), Gs.lastIndex = ss + ws.length, cs = Gs.exec(us)
                }
              } else {
                const ss = "#define " + ws;
                us = us.replace(ss, "\n" + ns + "\n" + ss)
              }
          }
          return us
        }
      }
    }
    bs._MaterialPluginClassToMainDefine = {}, bs._MaterialPluginCounter = 0;

    function os(ss, ws) {
      return ss.replace(/\$(\d+)/g, ((ss, Gs) => {
        const us = Number(Gs);
        return us < ws.length ? ws[us] : ""
      }))
    }
    var Zs = Gs(44535),
      Us = Gs(41135);
    let Ps = (() => {
        var ss;
        let ws, Gs, cs, Es, Ks = [],
          os = [],
          Us = [],
          Ps = [],
          xs = [],
          qs = [],
          ks = [],
          Qs = [];
        return ss = class {
          isCompatible(ss) {
            return 0 === ss
          }
          _enable(ss) {
            ss && this._pluginManager._activatePlugin(this)
          }
          constructor(ss, ws, Gs, ns) {
            let cs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              Zs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, us.g)(this, Ks, void 0), this.priority = ((0, us.g)(this, os), (0, us.g)(this, Us, 500)), this.resolveIncludes = ((0, us.g)(this, Ps), (0, us.g)(this, xs, !1)), this.registerForExtraEvents = ((0, us.g)(this, qs), (0, us.g)(this, ks, !1)), this.doNotSerialize = ((0, us.g)(this, Qs), !1), this._material = ss, this.name = ws, this.priority = Gs, this.resolveIncludes = Zs, ss.pluginManager || (ss.pluginManager = new bs(ss), ss.VY.add((() => {
              ss.pluginManager = void 0
            }))), this._pluginDefineNames = ns, this._pluginManager = ss.pluginManager, cs && this._pluginManager._addPlugin(this), Es && this._enable(!0), this.markAllDefinesAsDirty = ss._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(ss, ws, Gs, us) {
            return !0
          }
          hardBindForSubMesh(ss, ws, Gs, us) {}
          bindForSubMesh(ss, ws, Gs, us) {}
          dispose(ss) {}
          getCustomCode(ss) {
            return null
          }
          collectDefines(ss) {
            if (this._pluginDefineNames)
              for (const ws of Object.keys(this._pluginDefineNames)) {
                if ("_" === ws[0]) continue;
                const Gs = typeof this._pluginDefineNames[ws];
                ss[ws] = {
                  type: "number" === Gs ? "number" : "string" === Gs ? "string" : "boolean" === Gs ? "boolean" : "object",
                  default: this._pluginDefineNames[ws]
                }
              }
          }
          prepareDefinesBeforeAttributes(ss, ws, Gs) {}
          prepareDefines(ss, ws, Gs) {}
          hasTexture(ss) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(ss) {}
          getActiveTextures(ss) {}
          getAnimatables(ss) {}
          addFallbacks(ss, ws, Gs) {
            return Gs
          }
          getSamplers(ss) {}
          getAttributes(ss, ws, Gs) {}
          getUniformBuffersNames(ss) {}
          getUniforms() {
            return {}
          }
          copyTo(ss) {
            Zs.b.Clone((() => ss), this)
          }
          serialize() {
            return Zs.b.Serialize(this)
          }
          parse(ss, ws, Gs) {
            Zs.b.Parse((() => this), ss, ws, Gs)
          }
        }, (() => {
          const bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ws = [(0, ns.P)()], Gs = [(0, ns.P)()], cs = [(0, ns.P)()], Es = [(0, ns.P)()], (0, us.f)(null, null, ws, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, ws) => {
                ss.name = ws
              }
            },
            metadata: bs
          }, Ks, os), (0, us.f)(null, null, Gs, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: ss => "priority" in ss,
              get: ss => ss.priority,
              set: (ss, ws) => {
                ss.priority = ws
              }
            },
            metadata: bs
          }, Us, Ps), (0, us.f)(null, null, cs, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: ss => "resolveIncludes" in ss,
              get: ss => ss.resolveIncludes,
              set: (ss, ws) => {
                ss.resolveIncludes = ws
              }
            },
            metadata: bs
          }, xs, qs), (0, us.f)(null, null, Es, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: ss => "registerForExtraEvents" in ss,
              get: ss => ss.registerForExtraEvents,
              set: (ss, ws) => {
                ss.registerForExtraEvents = ws
              }
            },
            metadata: bs
          }, ks, Qs), bs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bs
          })
        })(), ss
      })(),
      xs = !1;

    function qs() {
      xs || (xs = !0, (0, Us.c)("BABYLON.MaterialPluginBase", Ps))
    }
  },
  44780: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    class us {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(ss) {
        ss.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(ss) {}
      bindForSubMesh(ss, ws, Gs, us, ns) {
        if (ws.prePassRenderer && ws.prePassRenderer.enabled && ws.prePassRenderer.currentRTisSceneRT && (-1 !== ws.prePassRenderer.getIndex(2) || -1 !== ws.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[Gs.uniqueId] || (this.previousWorldMatrices[Gs.uniqueId] = us.clone()), this.previousViewProjection || (this.previousViewProjection = ws.getTransformMatrix().clone(), this.currentViewProjection = ws.getTransformMatrix().clone());
          const ns = ws.NP();
          this.currentViewProjection.updateFlag !== ws.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = ns.frameId, this.previousViewProjection.iW(this.currentViewProjection), this.currentViewProjection.iW(ws.getTransformMatrix())) : this._lastUpdateFrameId !== ns.frameId && (this._lastUpdateFrameId = ns.frameId, this.previousViewProjection.iW(this.currentViewProjection)), ss.setMatrix("previousWorld", this.previousWorldMatrices[Gs.uniqueId]), ss.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[Gs.uniqueId] = us.clone()
        }
      }
    }
  },
  44890: (ss, ws, Gs) => {
    function us(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    Gs.d(ws, {
      e: () => us
    })
  },
  44775: (ss, ws, Gs) => {
    Gs.d(ws, {
      StandardMaterial: () => us.h
    });
    var us = Gs(44777);
    (0, us.e)()
  },
  44777: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ts,
      h: () => hs
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(44614),
      Es = Gs(44595),
      Ks = Gs(41193),
      bs = Gs(44657),
      os = Gs(44780),
      Zs = Gs(44786),
      Us = Gs(44620),
      Ps = Gs(44796),
      xs = Gs(44789),
      qs = Gs(44852),
      ks = Gs(44846),
      Qs = Gs(44854),
      Ms = Gs(44861),
      ls = Gs(44839),
      Cs = Gs(44874),
      ms = Gs(44832),
      gs = Gs(44535),
      rs = Gs(44880),
      Ds = Gs(44882),
      ys = Gs(44888),
      Fs = Gs(44890),
      zs = Gs(44899),
      Os = Gs(41135),
      Is = Gs(44391);
    const es = {
      effect: null,
      subMesh: null
    };
    class Bs extends((0, Fs.e)((0, ys.d)(xs.d))) {}
    class Hs extends((0, Zs.h)(Bs)) {
      constructor(ss) {
        super(ss), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class Ts extends((0, zs.c)(qs.d)) {}
    let hs = (() => {
        var ss, ws, Zs, xs, ys, Fs, zs, Os, Is, Bs, hs, Ss, ts, Rs, Ws, Vs, Ls, ps, vs, Ys, as, fs, Ns, Xs, As, ds, is, sw, ww, Gw, uw, nw, Ew;
        let Jw, Kw, jw, bw, ow, Zw, Uw, Pw, xw, qw, kw, Qw, Mw, lw, Cw, mw, gw, rw, Dw, yw, Fw, zw, Ow, Iw, ew, Bw, Hw, Tw, hw, Sw, tw, Rw, Ww, Vw, Lw, pw, vw, Yw, aw, fw, Nw, Xw, Aw, dw, iw, sG, wG, GG, uG, nG, cG, EG, JG, KG, jG, bG, oG, ZG, UG, PG, xG, qG, kG, QG, MG, lG, CG, mG, gG, rG, DG, yG, FG, zG = Ts,
          OG = [],
          IG = [],
          eG = [],
          BG = [],
          HG = [],
          TG = [],
          hG = [],
          SG = [],
          tG = [],
          RG = [],
          WG = [],
          VG = [],
          LG = [],
          pG = [],
          vG = [],
          YG = [],
          aG = [],
          fG = [],
          NG = [],
          XG = [],
          AG = [],
          dG = [],
          iG = [],
          su = [],
          wu = [],
          Gu = [],
          uu = [],
          nu = [],
          cu = [],
          Eu = [],
          Ju = [],
          Ku = [],
          ju = [],
          bu = [],
          ou = [],
          Zu = [],
          Uu = [],
          Pu = [],
          xu = [],
          qu = [],
          ku = [],
          Qu = [],
          Mu = [],
          lu = [],
          Cu = [],
          mu = [],
          gu = [],
          ru = [],
          Du = [],
          yu = [],
          Fu = [],
          zu = [],
          Ou = [],
          Iu = [],
          eu = [],
          Bu = [],
          Hu = [],
          Tu = [],
          hu = [],
          Su = [],
          tu = [],
          Ru = [],
          Wu = [],
          Vu = [],
          Lu = [],
          pu = [],
          vu = [],
          Yu = [],
          au = [],
          fu = [],
          Nu = [],
          Xu = [],
          Au = [],
          du = [],
          iu = [],
          sn = [],
          wn = [],
          Gn = [],
          un = [],
          nn = [],
          cn = [],
          En = [],
          Jn = [],
          Kn = [],
          jn = [],
          bn = [],
          Zn = [],
          Un = [],
          Pn = [],
          xn = [],
          qn = [],
          kn = [],
          Qn = [],
          Mn = [],
          Cn = [],
          mn = [],
          gn = [],
          rn = [],
          Dn = [],
          yn = [],
          Fn = [],
          zn = [],
          On = [],
          In = [],
          en = [],
          Bn = [],
          Hn = [],
          Tn = [],
          hn = [],
          Sn = [],
          tn = [],
          Rn = [],
          Wn = [],
          Vn = [],
          Ln = [],
          pn = [],
          vn = [],
          Yn = [],
          an = [],
          fn = [],
          Nn = [],
          Xn = [],
          An = [],
          dn = [],
          sc = [],
          wc = [],
          Gc = [],
          uc = [],
          nc = [],
          cc = [],
          Ec = [],
          Jc = [],
          Kc = [],
          jc = [],
          bc = [],
          oc = [],
          Zc = [],
          Uc = [],
          Pc = [],
          xc = [],
          qc = [],
          kc = [],
          Qc = [],
          Mc = [],
          lc = [],
          Cc = [];
        return ss = class extends zG {
          get diffuseTexture() {
            return (0, us.b)(this, ws, "f")
          }
          set diffuseTexture(ss) {
            (0, us.e)(this, ws, ss, "f")
          }
          get ambientTexture() {
            return (0, us.b)(this, Zs, "f")
          }
          set ambientTexture(ss) {
            (0, us.e)(this, Zs, ss, "f")
          }
          get opacityTexture() {
            return (0, us.b)(this, xs, "f")
          }
          set opacityTexture(ss) {
            (0, us.e)(this, xs, ss, "f")
          }
          get reflectionTexture() {
            return (0, us.b)(this, ys, "f")
          }
          set reflectionTexture(ss) {
            (0, us.e)(this, ys, ss, "f")
          }
          get emissiveTexture() {
            return (0, us.b)(this, Fs, "f")
          }
          set emissiveTexture(ss) {
            (0, us.e)(this, Fs, ss, "f")
          }
          get specularTexture() {
            return (0, us.b)(this, zs, "f")
          }
          set specularTexture(ss) {
            (0, us.e)(this, zs, ss, "f")
          }
          get bumpTexture() {
            return (0, us.b)(this, Os, "f")
          }
          set bumpTexture(ss) {
            (0, us.e)(this, Os, ss, "f")
          }
          get lightmapTexture() {
            return (0, us.b)(this, Is, "f")
          }
          set lightmapTexture(ss) {
            (0, us.e)(this, Is, ss, "f")
          }
          get refractionTexture() {
            return (0, us.b)(this, Bs, "f")
          }
          set refractionTexture(ss) {
            (0, us.e)(this, Bs, ss, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, us.b)(this, hs, "f")
          }
          set useAlphaFromDiffuseTexture(ss) {
            (0, us.e)(this, hs, ss, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, us.b)(this, Ss, "f")
          }
          set useEmissiveAsIllumination(ss) {
            (0, us.e)(this, Ss, ss, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, us.b)(this, ts, "f")
          }
          set linkEmissiveWithDiffuse(ss) {
            (0, us.e)(this, ts, ss, "f")
          }
          get useSpecularOverAlpha() {
            return (0, us.b)(this, Rs, "f")
          }
          set useSpecularOverAlpha(ss) {
            (0, us.e)(this, Rs, ss, "f")
          }
          get useReflectionOverAlpha() {
            return (0, us.b)(this, Ws, "f")
          }
          set useReflectionOverAlpha(ss) {
            (0, us.e)(this, Ws, ss, "f")
          }
          get disableLighting() {
            return (0, us.b)(this, Vs, "f")
          }
          set disableLighting(ss) {
            (0, us.e)(this, Vs, ss, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, us.b)(this, Ls, "f")
          }
          set useObjectSpaceNormalMap(ss) {
            (0, us.e)(this, Ls, ss, "f")
          }
          get useParallax() {
            return (0, us.b)(this, ps, "f")
          }
          set useParallax(ss) {
            (0, us.e)(this, ps, ss, "f")
          }
          get useParallaxOcclusion() {
            return (0, us.b)(this, vs, "f")
          }
          set useParallaxOcclusion(ss) {
            (0, us.e)(this, vs, ss, "f")
          }
          get roughness() {
            return (0, us.b)(this, Ys, "f")
          }
          set roughness(ss) {
            (0, us.e)(this, Ys, ss, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, us.b)(this, as, "f")
          }
          set useLightmapAsShadowmap(ss) {
            (0, us.e)(this, as, ss, "f")
          }
          get diffuseFresnelParameters() {
            return (0, us.b)(this, fs, "f")
          }
          set diffuseFresnelParameters(ss) {
            (0, us.e)(this, fs, ss, "f")
          }
          get opacityFresnelParameters() {
            return (0, us.b)(this, Ns, "f")
          }
          set opacityFresnelParameters(ss) {
            (0, us.e)(this, Ns, ss, "f")
          }
          get reflectionFresnelParameters() {
            return (0, us.b)(this, Xs, "f")
          }
          set reflectionFresnelParameters(ss) {
            (0, us.e)(this, Xs, ss, "f")
          }
          get refractionFresnelParameters() {
            return (0, us.b)(this, As, "f")
          }
          set refractionFresnelParameters(ss) {
            (0, us.e)(this, As, ss, "f")
          }
          get emissiveFresnelParameters() {
            return (0, us.b)(this, ds, "f")
          }
          set emissiveFresnelParameters(ss) {
            (0, us.e)(this, ds, ss, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, us.b)(this, is, "f")
          }
          set useReflectionFresnelFromSpecular(ss) {
            (0, us.e)(this, is, ss, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, us.b)(this, sw, "f")
          }
          set useGlossinessFromSpecularMapAlpha(ss) {
            (0, us.e)(this, sw, ss, "f")
          }
          get maxSimultaneousLights() {
            return (0, us.b)(this, ww, "f")
          }
          set maxSimultaneousLights(ss) {
            (0, us.e)(this, ww, ss, "f")
          }
          get invertNormalMapX() {
            return (0, us.b)(this, Gw, "f")
          }
          set invertNormalMapX(ss) {
            (0, us.e)(this, Gw, ss, "f")
          }
          get invertNormalMapY() {
            return (0, us.b)(this, uw, "f")
          }
          set invertNormalMapY(ss) {
            (0, us.e)(this, uw, ss, "f")
          }
          get twoSidedLighting() {
            return (0, us.b)(this, nw, "f")
          }
          set twoSidedLighting(ss) {
            (0, us.e)(this, nw, ss, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, us.b)(this, Ew, "f")
          }
          set applyDecalMapAfterDetailMap(ss) {
            (0, us.e)(this, Ew, ss, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(Gs, ns) {
            super(Gs, ns, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), this._diffuseTexture = (0, us.g)(this, OG, null), ws.set(this, ((0, us.g)(this, IG), (0, us.g)(this, eG, void 0))), this._ambientTexture = ((0, us.g)(this, BG), (0, us.g)(this, HG, null)), Zs.set(this, ((0, us.g)(this, TG), (0, us.g)(this, hG, void 0))), this._opacityTexture = ((0, us.g)(this, SG), (0, us.g)(this, tG, null)), xs.set(this, ((0, us.g)(this, RG), (0, us.g)(this, WG, void 0))), this._reflectionTexture = ((0, us.g)(this, VG), (0, us.g)(this, LG, null)), ys.set(this, ((0, us.g)(this, pG), (0, us.g)(this, vG, void 0))), this._emissiveTexture = ((0, us.g)(this, YG), (0, us.g)(this, aG, null)), Fs.set(this, ((0, us.g)(this, fG), (0, us.g)(this, NG, void 0))), this._specularTexture = ((0, us.g)(this, XG), (0, us.g)(this, AG, null)), zs.set(this, ((0, us.g)(this, dG), (0, us.g)(this, iG, void 0))), this._bumpTexture = ((0, us.g)(this, su), (0, us.g)(this, wu, null)), Os.set(this, ((0, us.g)(this, Gu), (0, us.g)(this, uu, void 0))), this._lightmapTexture = ((0, us.g)(this, nu), (0, us.g)(this, cu, null)), Is.set(this, ((0, us.g)(this, Eu), (0, us.g)(this, Ju, void 0))), this._refractionTexture = ((0, us.g)(this, Ku), (0, us.g)(this, ju, null)), Bs.set(this, ((0, us.g)(this, bu), (0, us.g)(this, ou, void 0))), this.ambientColor = ((0, us.g)(this, Zu), (0, us.g)(this, Uu, new Ks.d(0, 0, 0))), this.diffuseColor = ((0, us.g)(this, Pu), (0, us.g)(this, xu, new Ks.d(1, 1, 1))), this.specularColor = ((0, us.g)(this, qu), (0, us.g)(this, ku, new Ks.d(1, 1, 1))), this.emissiveColor = ((0, us.g)(this, Qu), (0, us.g)(this, Mu, new Ks.d(0, 0, 0))), this.specularPower = ((0, us.g)(this, lu), (0, us.g)(this, Cu, 64)), this._useAlphaFromDiffuseTexture = ((0, us.g)(this, mu), (0, us.g)(this, gu, !1)), hs.set(this, ((0, us.g)(this, ru), (0, us.g)(this, Du, void 0))), this._useEmissiveAsIllumination = ((0, us.g)(this, yu), (0, us.g)(this, Fu, !1)), Ss.set(this, ((0, us.g)(this, zu), (0, us.g)(this, Ou, void 0))), this._linkEmissiveWithDiffuse = ((0, us.g)(this, Iu), (0, us.g)(this, eu, !1)), ts.set(this, ((0, us.g)(this, Bu), (0, us.g)(this, Hu, void 0))), this._useSpecularOverAlpha = ((0, us.g)(this, Tu), (0, us.g)(this, hu, !1)), Rs.set(this, ((0, us.g)(this, Su), (0, us.g)(this, tu, void 0))), this._useReflectionOverAlpha = ((0, us.g)(this, Ru), (0, us.g)(this, Wu, !1)), Ws.set(this, ((0, us.g)(this, Vu), (0, us.g)(this, Lu, void 0))), this._disableLighting = ((0, us.g)(this, pu), (0, us.g)(this, vu, !1)), Vs.set(this, ((0, us.g)(this, Yu), (0, us.g)(this, au, void 0))), this._useObjectSpaceNormalMap = ((0, us.g)(this, fu), (0, us.g)(this, Nu, !1)), Ls.set(this, ((0, us.g)(this, Xu), (0, us.g)(this, Au, void 0))), this._useParallax = ((0, us.g)(this, du), (0, us.g)(this, iu, !1)), ps.set(this, ((0, us.g)(this, sn), (0, us.g)(this, wn, void 0))), this._useParallaxOcclusion = ((0, us.g)(this, Gn), (0, us.g)(this, un, !1)), vs.set(this, ((0, us.g)(this, nn), (0, us.g)(this, cn, void 0))), this.parallaxScaleBias = ((0, us.g)(this, En), (0, us.g)(this, Jn, .05)), this._roughness = ((0, us.g)(this, Kn), (0, us.g)(this, jn, 0)), Ys.set(this, ((0, us.g)(this, bn), (0, us.g)(this, Zn, void 0))), this.indexOfRefraction = ((0, us.g)(this, Un), (0, us.g)(this, Pn, .98)), this.invertRefractionY = ((0, us.g)(this, xn), (0, us.g)(this, qn, !0)), this.alphaCutOff = ((0, us.g)(this, kn), (0, us.g)(this, Qn, .4)), this._useLightmapAsShadowmap = ((0, us.g)(this, Mn), (0, us.g)(this, Cn, !1)), as.set(this, ((0, us.g)(this, mn), (0, us.g)(this, gn, void 0))), this._diffuseFresnelParameters = ((0, us.g)(this, rn), (0, us.g)(this, Dn, void 0)), fs.set(this, ((0, us.g)(this, yn), (0, us.g)(this, Fn, void 0))), this._opacityFresnelParameters = ((0, us.g)(this, zn), (0, us.g)(this, On, void 0)), Ns.set(this, ((0, us.g)(this, In), (0, us.g)(this, en, void 0))), this._reflectionFresnelParameters = ((0, us.g)(this, Bn), (0, us.g)(this, Hn, void 0)), Xs.set(this, ((0, us.g)(this, Tn), (0, us.g)(this, hn, void 0))), this._refractionFresnelParameters = ((0, us.g)(this, Sn), (0, us.g)(this, tn, void 0)), As.set(this, ((0, us.g)(this, Rn), (0, us.g)(this, Wn, void 0))), this._emissiveFresnelParameters = ((0, us.g)(this, Vn), (0, us.g)(this, Ln, void 0)), ds.set(this, ((0, us.g)(this, pn), (0, us.g)(this, vn, void 0))), this._useReflectionFresnelFromSpecular = ((0, us.g)(this, Yn), (0, us.g)(this, an, !1)), is.set(this, ((0, us.g)(this, fn), (0, us.g)(this, Nn, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, us.g)(this, Xn), (0, us.g)(this, An, !1)), sw.set(this, ((0, us.g)(this, dn), (0, us.g)(this, sc, void 0))), this._maxSimultaneousLights = ((0, us.g)(this, wc), (0, us.g)(this, Gc, 4)), ww.set(this, ((0, us.g)(this, uc), (0, us.g)(this, nc, void 0))), this._invertNormalMapX = ((0, us.g)(this, cc), (0, us.g)(this, Ec, !1)), Gw.set(this, ((0, us.g)(this, Jc), (0, us.g)(this, Kc, void 0))), this._invertNormalMapY = ((0, us.g)(this, jc), (0, us.g)(this, bc, !1)), uw.set(this, ((0, us.g)(this, oc), (0, us.g)(this, Zc, void 0))), this._twoSidedLighting = ((0, us.g)(this, Uc), (0, us.g)(this, Pc, !1)), nw.set(this, ((0, us.g)(this, xc), (0, us.g)(this, qc, void 0))), this._applyDecalMapAfterDetailMap = ((0, us.g)(this, kc), (0, us.g)(this, Qc, !1)), Ew.set(this, ((0, us.g)(this, Mc), (0, us.g)(this, lc, void 0))), this._vertexPullingMetadata = ((0, us.g)(this, Cc), null), this._renderTargets = new cs.e(16), this._globalAmbientColor = new Ks.d(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new Ms.b(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new os.c, this.getRenderTargetTextures = () => (this._renderTargets.reset(), ss.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), ss.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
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
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === Ps.b.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== Ps.b.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(ws, Gs) {
            let us = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const ns = Gs._drawWrapper;
            if (ns.effect && this.isFrozen && ns._wasPreviouslyReady && ns._wasPreviouslyUsingInstances === us) return !0;
            Gs.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Gs.materialDefines = new Hs(this._eventInfo.defineNames));
            const cs = this.RY(),
              Es = Gs.materialDefines;
            if (this._isReadyForSubMesh(Gs)) return !0;
            const Ks = cs.NP();
            if (Es._needNormals = (0, ms.M)(cs, ws, Es, !0, this._maxSimultaneousLights, this._disableLighting), !(0, ms.c)(cs, ws, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, ms.V)(cs, Es);
            const Zs = this.needAlphaBlendingForMesh(ws) && this.RY().useOrderIndependentTransparency;
            if ((0, ms._)(cs, Es, this.canRenderToMRT && !Zs), (0, ms.Y)(cs, Es, Zs), Ds.b.PrepareDefines(Ks.currentRenderPassId, ws, Es), Es._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Es._needUVs = !1;
              for (let ss = 1; ss <= 6; ++ss) Es["MAINUV" + ss] = !1;
              if (cs.texturesEnabled) {
                if (Es.DIFFUSEDIRECTUV = 0, Es.BUMPDIRECTUV = 0, Es.AMBIENTDIRECTUV = 0, Es.OPACITYDIRECTUV = 0, Es.EMISSIVEDIRECTUV = 0, Es.SPECULARDIRECTUV = 0, Es.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && ss.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, ms.Q)(this._diffuseTexture, Es, "DIFFUSE")
                } else Es.DIFFUSE = !1;
                if (this._ambientTexture && ss.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, ms.Q)(this._ambientTexture, Es, "AMBIENT")
                } else Es.AMBIENT = !1;
                if (this._opacityTexture && ss.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, ms.Q)(this._opacityTexture, Es, "OPACITY"), Es.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else Es.OPACITY = !1;
                if (this._reflectionTexture && ss.ReflectionTextureEnabled ? (Es.ROUGHNESS = this._roughness > 0, Es.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (Es.ROUGHNESS = !1, Es.REFLECTIONOVERALPHA = !1), !(0, ms.K)(cs, this._reflectionTexture, Es)) return !1;
                if (this._emissiveTexture && ss.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, ms.Q)(this._emissiveTexture, Es, "EMISSIVE")
                } else Es.EMISSIVE = !1;
                if (this._lightmapTexture && ss.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, ms.Q)(this._lightmapTexture, Es, "LIGHTMAP"), Es.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Es.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else Es.LIGHTMAP = !1;
                if (this._specularTexture && ss.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, ms.Q)(this._specularTexture, Es, "SPECULAR"), Es.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else Es.SPECULAR = !1;
                if (cs.NP().getCaps().standardDerivatives && this._bumpTexture && ss.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, ms.Q)(this._bumpTexture, Es, "BUMP"), Es.PARALLAX = this._useParallax, Es.PARALLAX_RHS = cs.useRightHandedSystem, Es.PARALLAXOCCLUSION = this._useParallaxOcclusion, Es.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else Es.BUMP = !1, Es.PARALLAX = !1, Es.PARALLAX_RHS = !1, Es.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && ss.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  Es._needUVs = !0, Es.REFRACTION = !0, Es.REFRACTIONMAP_3D = this._refractionTexture.isCube, Es.RGBDREFRACTION = this._refractionTexture.isRGBD, Es.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else Es.REFRACTION = !1;
                Es.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else Es.DIFFUSE = !1, Es.AMBIENT = !1, Es.OPACITY = !1, Es.REFLECTION = !1, Es.EMISSIVE = !1, Es.LIGHTMAP = !1, Es.BUMP = !1, Es.REFRACTION = !1;
              Es.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), Es.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, Es.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, Es.SPECULAROVERALPHA = this._useSpecularOverAlpha, Es.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Es.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, Es.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(ws), Es.TEXTURE_REPETITION_MODE = Ks.version > 1 || Ks.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Es, this._eventInfo.subMesh = Gs, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Es._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(Es), Es.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, Es.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (Es._areFresnelDirty && (ss.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (Es.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, Es.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, Es.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, Es.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, Es.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, Es.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, Es._needNormals = !0, Es.FRESNEL = !0) : Es.FRESNEL = !1), Es.AREALIGHTUSED || Es.CLUSTLIGHT_BATCH)
              for (let ss = 0; ss < ws.lightSources.length; ss++)
                if (!ws.lightSources[ss]._isReady()) return !1;
            (0, ms.U)(ws, cs, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(ws), Es, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Gs.getRenderingMesh(), this._isVertexOutputInvariant), (0, ms.J)(cs, Ks, this, Es, us, null, Gs.getRenderingMesh().hasThinInstances), this._eventInfo.defines = Es, this._eventInfo.mesh = ws, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, ms.I)(ws, Es, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let Ps = !1;
            if (Es.isDirty) {
              const us = Es._areLightsDisposed;
              Es.markAsProcessed();
              const ns = new Qs.b;
              Es.REFLECTION && ns.addFallback(0, "REFLECTION"), Es.SPECULAR && ns.addFallback(0, "SPECULAR"), Es.BUMP && ns.addFallback(0, "BUMP"), Es.PARALLAX && ns.addFallback(1, "PARALLAX"), Es.PARALLAX_RHS && ns.addFallback(1, "PARALLAX_RHS"), Es.PARALLAXOCCLUSION && ns.addFallback(0, "PARALLAXOCCLUSION"), Es.SPECULAROVERALPHA && ns.addFallback(0, "SPECULAROVERALPHA"), Es.FOG && ns.addFallback(1, "FOG"), Es.POINTSIZE && ns.addFallback(0, "POINTSIZE"), Es.LOGARITHMICDEPTH && ns.addFallback(0, "LOGARITHMICDEPTH"), (0, ms.v)(Es, ns, this._maxSimultaneousLights), Es.SPECULARTERM && ns.addFallback(0, "SPECULARTERM"), Es.DIFFUSEFRESNEL && ns.addFallback(1, "DIFFUSEFRESNEL"), Es.OPACITYFRESNEL && ns.addFallback(2, "OPACITYFRESNEL"), Es.REFLECTIONFRESNEL && ns.addFallback(3, "REFLECTIONFRESNEL"), Es.EMISSIVEFRESNEL && ns.addFallback(4, "EMISSIVEFRESNEL"), Es.FRESNEL && ns.addFallback(4, "FRESNEL"), Es.MULTIVIEW && ns.addFallback(0, "MULTIVIEW");
              const Zs = [bs.h.PositionKind];
              Es.NORMAL && Zs.push(bs.h.NormalKind), Es.TANGENT && Zs.push(bs.h.TangentKind);
              for (let ss = 1; ss <= 6; ++ss) Es["UV" + ss] && Zs.push(`uv${1===ss?"":ss}`);
              Es.VERTEXCOLOR && Zs.push(bs.h.ColorKind), (0, ms.z)(Zs, ws, Es, ns), (0, ms.D)(Zs, Es), (0, ms.F)(Zs, ws, Es), (0, ms.y)(Zs, ws, Es);
              let xs = "default";
              const qs = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                ks = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, ms.cb)(qs, ks, !1);
              const Ms = ["Material", "Scene", "Mesh"],
                gs = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: Es.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = ns, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = Es, this._eventInfo.uniforms = qs, this._eventInfo.attributes = Zs, this._eventInfo.samplers = ks, this._eventInfo.uniformBuffersNames = Ms, this._eventInfo.customCode = void 0, this._eventInfo.mesh = ws, this._eventInfo.indexParameters = gs, this._callbackPluginEventGeneric(128, this._eventInfo), Ds.b.AddUniformsAndSamplers(qs, ks), os.c.AddUniforms(qs), os.c.AddSamplers(ks), Us.c && (Us.c.PrepareUniforms(qs, Es), Us.c.PrepareSamplers(ks, Es)), (0, ms.fb)({
                  uniformsNames: qs,
                  uniformBuffersNames: Ms,
                  samplers: ks,
                  defines: Es,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, ls.d)(qs), this._useVertexPulling) {
                const ss = Gs.getRenderingMesh(),
                  ws = ss?.geometry;
                ws && (this._vertexPullingMetadata = (0, Cs.g)(ws), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, ws) => {
                  qs.push(`vp_${ws}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const rs = {};
              this.customShaderNameResolve && (xs = this.customShaderNameResolve(xs, qs, Ms, ks, Es, Zs, rs));
              const ys = Es.toString(),
                Fs = Gs.effect,
                zs = cs.NP().createEffect(xs, {
                  attributes: Zs,
                  uniformsNames: qs,
                  uniformBuffersNames: Ms,
                  samplers: ks,
                  defines: ys,
                  fallbacks: ns,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: gs,
                  processFinalCode: rs.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: Es.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, Ks);
              if (this._eventInfo.customCode = void 0, zs)
                if (this._onEffectCreatedObservable && (es.effect = zs, es.subMesh = Gs, this._onEffectCreatedObservable.notifyObservers(es)), this.allowShaderHotSwapping && Fs && !zs.isReady()) {
                  if (Es.markAsUnprocessed(), Ps = this.isFrozen, us) return Es._areLightsDisposed = !0, !1
                } else cs.resetCachedMaterial(), Gs.setEffect(zs, Es, this._materialContext)
            }
            return !(!Gs.effect || !Gs.effect.isReady()) && (Es._renderId = cs.getRenderId(), ns._wasPreviouslyReady = !Ps, ns._wasPreviouslyUsingInstances = us, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ss = this._uniformBuffer;
            ss.addUniform("diffuseLeftColor", 4), ss.addUniform("diffuseRightColor", 4), ss.addUniform("opacityParts", 4), ss.addUniform("reflectionLeftColor", 4), ss.addUniform("reflectionRightColor", 4), ss.addUniform("refractionLeftColor", 4), ss.addUniform("refractionRightColor", 4), ss.addUniform("emissiveLeftColor", 4), ss.addUniform("emissiveRightColor", 4), ss.addUniform("vDiffuseInfos", 2), ss.addUniform("vAmbientInfos", 2), ss.addUniform("vOpacityInfos", 2), ss.addUniform("vEmissiveInfos", 2), ss.addUniform("vLightmapInfos", 2), ss.addUniform("vSpecularInfos", 2), ss.addUniform("vBumpInfos", 3), ss.addUniform("diffuseMatrix", 16), ss.addUniform("ambientMatrix", 16), ss.addUniform("opacityMatrix", 16), ss.addUniform("emissiveMatrix", 16), ss.addUniform("lightmapMatrix", 16), ss.addUniform("specularMatrix", 16), ss.addUniform("bumpMatrix", 16), ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("pointSize", 1), ss.addUniform("alphaCutOff", 1), ss.addUniform("refractionMatrix", 16), ss.addUniform("vRefractionInfos", 4), ss.addUniform("vRefractionPosition", 3), ss.addUniform("vRefractionSize", 3), ss.addUniform("vSpecularColor", 4), ss.addUniform("vEmissiveColor", 3), ss.addUniform("vDiffuseColor", 4), ss.addUniform("vAmbientColor", 3), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), (0, ms.bb)(ss, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(ws, Gs, us) {
            const ns = this.RY(),
              cs = us.materialDefines;
            if (!cs) return;
            const bs = us.effect;
            if (!bs) return;
            this._activeEffect = bs, Gs.getMeshUniformBuffer().bindToEffect(bs, "Mesh"), Gs.transferToEffect(ws), this._uniformBuffer.bindToEffect(bs, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, ns, Gs, ws, this.isFrozen), Ds.b.Bind(ns.NP().currentRenderPassId, this._activeEffect, Gs, ws, this);
            const os = ns.activeCamera;
            os ? this._uniformBuffer.updateFloat4("cameraInfo", os.minZ, os.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Zs = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Zs[0], Zs[1], Zs[2], Zs[3]), this._eventInfo.subMesh = us, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), cs.OBJECTSPACE_NORMALMAP && (ws.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Us = this._mustRebind(ns, bs, us, Gs.visibility),
              Ps = ns.NP()._features.needToAlwaysBindUniformBuffers;
            (0, ms.g)(Gs, bs), this._vertexPullingMetadata && (0, Cs.c)(bs, this._vertexPullingMetadata);
            const xs = this._uniformBuffer;
            if (Us) {
              if (this.bindViewProjection(bs), !xs.useUbo || !this.isFrozen || !xs.isSync || us._drawWrapper._forceRebindOnNextCall) {
                if (ss.FresnelEnabled && cs.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (xs.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), xs.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const ss = Ks.m.Color3[0];
                    ss.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), xs.updateColor4("opacityParts", ss, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (xs.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), xs.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (xs.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), xs.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (xs.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), xs.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (cs.ALPHATEST && xs.updateFloat("alphaCutOff", this.alphaCutOff), ns.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && (xs.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, ms.s)(this._diffuseTexture, xs, "diffuse")), this._ambientTexture && ss.AmbientTextureEnabled && (xs.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, ms.s)(this._ambientTexture, xs, "ambient")), this._opacityTexture && ss.OpacityTextureEnabled && (xs.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, ms.s)(this._opacityTexture, xs, "opacity")), (0, ms.i)(ns, cs, xs, Ks.d.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && ss.ReflectionTextureEnabled || xs.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && ss.EmissiveTextureEnabled && (xs.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, ms.s)(this._emissiveTexture, xs, "emissive")), this._lightmapTexture && ss.LightmapTextureEnabled && (xs.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, ms.s)(this._lightmapTexture, xs, "lightmap")), this._specularTexture && ss.SpecularTextureEnabled && (xs.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, ms.s)(this._specularTexture, xs, "specular")), this._bumpTexture && ns.NP().getCaps().standardDerivatives && ss.BumpTextureEnabled && (xs.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, ms.s)(this._bumpTexture, xs, "bump"), ns._mirroredCameraPosition ? xs.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : xs.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && ss.RefractionTextureEnabled)) {
                  let ss = 1;
                  if (this._refractionTexture.isCube || (xs.kus("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (ss = this._refractionTexture.depth)), xs.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, ss, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const ss = this._refractionTexture;
                    xs.updateVector3("vRefractionPosition", ss.boundingBoxPosition), xs.updateVector3("vRefractionSize", ss.boundingBoxSize)
                  }
                }
                this.pointsCloud && xs.updateFloat("pointSize", this.pointSize), xs.updateColor4("vSpecularColor", this.specularColor, this.specularPower), xs.updateColor3("vEmissiveColor", ss.EmissiveTextureEnabled ? this.emissiveColor : Ks.d.BlackReadOnly), xs.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), ns.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), xs.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              ns.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && bs.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ss.AmbientTextureEnabled && bs.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ss.OpacityTextureEnabled && bs.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && ss.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? bs.setTexture("reflectionCubeSampler", this._reflectionTexture) : bs.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && ss.EmissiveTextureEnabled && bs.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && ss.LightmapTextureEnabled && bs.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && ss.SpecularTextureEnabled && bs.setTexture("specularSampler", this._specularTexture), this._bumpTexture && ns.NP().getCaps().standardDerivatives && ss.BumpTextureEnabled && bs.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && ss.RefractionTextureEnabled && (this._refractionTexture.isCube ? bs.setTexture("refractionCubeSampler", this._refractionTexture) : bs.setTexture("refraction2DSampler", this._refractionTexture))), this.RY().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Gs) && this.RY().depthPeelingRenderer.bind(bs), this._eventInfo.subMesh = us, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, ls.h)(bs, this, ns), this.bindEyePosition(bs)
            } else Ps && (this._needToBindSceneUbo = !0);
            !Us && this.isFrozen && !Ps || !ns.lightsEnabled || this._disableLighting || (0, ms.n)(ns, Gs, bs, cs, this._maxSimultaneousLights), !Us && this.isFrozen || ((ns.fogEnabled && Gs.applyFog && ns.fogMode !== Es.c.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || Gs.receiveShadows || cs.PREPASS || cs.CLUSTLIGHT_BATCH) && this.bindView(bs), (0, ms.h)(ns, Gs, bs), cs.NUM_MORPH_INFLUENCERS && (0, ms.p)(Gs, bs), cs.BAKED_VERTEX_ANIMATION_TEXTURE && Gs.bakedVertexAnimationManager?.bind(bs, cs.INSTANCES), this.useLogarithmicDepth && (0, ms.o)(cs, bs, ns), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(Gs, this._activeEffect, us), xs.update()
          }
          _canBindRunFollower(ws, Gs, us, ns, cs) {
            const Es = ws.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ss.prototype.isReadyForSubMesh && this.bindForSubMesh === ss.prototype.bindForSubMesh && this._mustRebind === qs.d.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !Gs._features.needToAlwaysBindUniformBuffers && !(Es && Es.enabled && Es.currentRTisSceneRT) && !Ds.b._Configurations[Gs.currentRenderPassId] && !ns.materialDefines?.OBJECTSPACE_NORMALMAP && !us.skeleton && !cs._bonesComputationForcedToCPU
          }
          _bindRunFollower(ss, ws, Gs, us) {
            this._activeEffect = us, ws.getMeshUniformBuffer().bindToEffect(us, "Mesh"), ws.transferToEffect(ss);
            const ns = this._uniformBuffer;
            ns.bindToEffect(us, "Material");
            const cs = this._scene.activeCamera;
            cs ? ns.updateFloat4("cameraInfo", cs.minZ, cs.maxZ, 0, 0) : ns.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Es = this.textureRepetitionHexTilingParams;
            ns.updateFloat4("vTextureRepetitionHexTilingParams", Es[0], Es[1], Es[2], Es[3]), this._afterBind(ws, us, Gs), ns.update()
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
          dispose(ss, ws) {
            ws && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, ws)
          }
          clone(ws) {
            let Gs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const ns = gs.b.Clone((() => new ss(ws, this.RY())), this, {
              cloneTexturesOnlyOnce: Gs
            });
            return ns.name = ws, ns.id = ws, this.stencil.copyTo(ns.stencil), this._clonePlugins(ns, us), ns
          }
          static Parse(ws, Gs, us) {
            const ns = gs.b.Parse((() => new ss(ws.name, Gs)), ws, Gs, us);
            return ws.stencil && ns.stencil.parse(ws.stencil, Gs, us), Ps.b._ParsePlugins(ws, ns, Gs, us), ns
          }
          static get DiffuseTextureEnabled() {
            return ks.e.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(ss) {
            ks.e.DiffuseTextureEnabled = ss
          }
          static get DetailTextureEnabled() {
            return ks.e.DetailTextureEnabled
          }
          static set DetailTextureEnabled(ss) {
            ks.e.DetailTextureEnabled = ss
          }
          static get AmbientTextureEnabled() {
            return ks.e.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(ss) {
            ks.e.AmbientTextureEnabled = ss
          }
          static get OpacityTextureEnabled() {
            return ks.e.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(ss) {
            ks.e.OpacityTextureEnabled = ss
          }
          static get ReflectionTextureEnabled() {
            return ks.e.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(ss) {
            ks.e.ReflectionTextureEnabled = ss
          }
          static get EmissiveTextureEnabled() {
            return ks.e.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(ss) {
            ks.e.EmissiveTextureEnabled = ss
          }
          static get SpecularTextureEnabled() {
            return ks.e.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(ss) {
            ks.e.SpecularTextureEnabled = ss
          }
          static get BumpTextureEnabled() {
            return ks.e.BumpTextureEnabled
          }
          static set BumpTextureEnabled(ss) {
            ks.e.BumpTextureEnabled = ss
          }
          static get LightmapTextureEnabled() {
            return ks.e.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(ss) {
            ks.e.LightmapTextureEnabled = ss
          }
          static get RefractionTextureEnabled() {
            return ks.e.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(ss) {
            ks.e.RefractionTextureEnabled = ss
          }
          static get ColorGradingTextureEnabled() {
            return ks.e.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(ss) {
            ks.e.ColorGradingTextureEnabled = ss
          }
          static get FresnelEnabled() {
            return ks.e.FresnelEnabled
          }
          static set FresnelEnabled(ss) {
            ks.e.FresnelEnabled = ss
          }
        }, ws = new WeakMap, Zs = new WeakMap, xs = new WeakMap, ys = new WeakMap, Fs = new WeakMap, zs = new WeakMap, Os = new WeakMap, Is = new WeakMap, Bs = new WeakMap, hs = new WeakMap, Ss = new WeakMap, ts = new WeakMap, Rs = new WeakMap, Ws = new WeakMap, Vs = new WeakMap, Ls = new WeakMap, ps = new WeakMap, vs = new WeakMap, Ys = new WeakMap, as = new WeakMap, fs = new WeakMap, Ns = new WeakMap, Xs = new WeakMap, As = new WeakMap, ds = new WeakMap, is = new WeakMap, sw = new WeakMap, ww = new WeakMap, Gw = new WeakMap, uw = new WeakMap, nw = new WeakMap, Ew = new WeakMap, (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(zG[Symbol.metadata] ?? null) : void 0;
          Jw = [(0, ns.E)("diffuseTexture")], Kw = [(0, ns.i)("_markAllSubMeshesAsTexturesAndMiscDirty")], jw = [(0, ns.E)("ambientTexture")], bw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], ow = [(0, ns.E)("opacityTexture")], Zw = [(0, ns.i)("_markAllSubMeshesAsTexturesAndMiscDirty")], Uw = [(0, ns.E)("reflectionTexture")], Pw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], xw = [(0, ns.E)("emissiveTexture")], qw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], kw = [(0, ns.E)("specularTexture")], Qw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], Mw = [(0, ns.E)("bumpTexture")], lw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], Cw = [(0, ns.E)("lightmapTexture")], mw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], gw = [(0, ns.E)("refractionTexture")], rw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], Dw = [(0, ns.s)("ambient")], yw = [(0, ns.s)("diffuse")], Fw = [(0, ns.s)("specular")], zw = [(0, ns.s)("emissive")], Ow = [(0, ns.P)()], Iw = [(0, ns.P)("useAlphaFromDiffuseTexture")], ew = [() => ({
            init(ss) {
              return void 0 === ss && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = ss), ss
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(ss) {
              this._useAlphaFromDiffuseTexture = ss
            }
          })], Bw = [(0, ns.P)("useEmissiveAsIllumination")], Hw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], Tw = [(0, ns.P)("linkEmissiveWithDiffuse")], hw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], Sw = [(0, ns.P)("useSpecularOverAlpha")], tw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], Rw = [(0, ns.P)("useReflectionOverAlpha")], Ww = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], Vw = [(0, ns.P)("disableLighting")], Lw = [(0, ns.i)("_markAllSubMeshesAsLightsDirty")], pw = [(0, ns.P)("useObjectSpaceNormalMap")], vw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], Yw = [(0, ns.P)("useParallax")], aw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], fw = [(0, ns.P)("useParallaxOcclusion")], Nw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], Xw = [(0, ns.P)()], Aw = [(0, ns.P)("roughness")], dw = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], iw = [(0, ns.P)()], sG = [(0, ns.P)()], wG = [(0, ns.P)()], GG = [(0, ns.P)("useLightmapAsShadowmap")], uG = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], nG = [(0, ns.u)("diffuseFresnelParameters")], cG = [(0, ns.i)("_markAllSubMeshesAsFresnelDirty")], EG = [(0, ns.u)("opacityFresnelParameters")], JG = [(0, ns.i)("_markAllSubMeshesAsFresnelAndMiscDirty")], KG = [(0, ns.u)("reflectionFresnelParameters")], jG = [(0, ns.i)("_markAllSubMeshesAsFresnelDirty")], bG = [(0, ns.u)("refractionFresnelParameters")], oG = [(0, ns.i)("_markAllSubMeshesAsFresnelDirty")], ZG = [(0, ns.u)("emissiveFresnelParameters")], UG = [(0, ns.i)("_markAllSubMeshesAsFresnelDirty")], PG = [(0, ns.P)("useReflectionFresnelFromSpecular")], xG = [(0, ns.i)("_markAllSubMeshesAsFresnelDirty")], qG = [(0, ns.P)("useGlossinessFromSpecularMapAlpha")], kG = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], QG = [(0, ns.P)("maxSimultaneousLights")], MG = [(0, ns.i)("_markAllSubMeshesAsLightsDirty")], lG = [(0, ns.P)("invertNormalMapX")], CG = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], mG = [(0, ns.P)("invertNormalMapY")], gG = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], rG = [(0, ns.P)("twoSidedLighting")], DG = [(0, ns.i)("_markAllSubMeshesAsTexturesDirty")], yG = [(0, ns.P)("applyDecalMapAfterDetailMap")], FG = [(0, ns.i)("_markAllSubMeshesAsMiscDirty")], (0, us.f)(ss, null, Kw, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseTexture" in ss,
              get: ss => ss.diffuseTexture,
              set: (ss, ws) => {
                ss.diffuseTexture = ws
              }
            },
            metadata: ws
          }, eG, BG), (0, us.f)(ss, null, bw, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientTexture" in ss,
              get: ss => ss.ambientTexture,
              set: (ss, ws) => {
                ss.ambientTexture = ws
              }
            },
            metadata: ws
          }, hG, SG), (0, us.f)(ss, null, Zw, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "opacityTexture" in ss,
              get: ss => ss.opacityTexture,
              set: (ss, ws) => {
                ss.opacityTexture = ws
              }
            },
            metadata: ws
          }, WG, VG), (0, us.f)(ss, null, Pw, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "reflectionTexture" in ss,
              get: ss => ss.reflectionTexture,
              set: (ss, ws) => {
                ss.reflectionTexture = ws
              }
            },
            metadata: ws
          }, vG, YG), (0, us.f)(ss, null, qw, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveTexture" in ss,
              get: ss => ss.emissiveTexture,
              set: (ss, ws) => {
                ss.emissiveTexture = ws
              }
            },
            metadata: ws
          }, NG, XG), (0, us.f)(ss, null, Qw, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularTexture" in ss,
              get: ss => ss.specularTexture,
              set: (ss, ws) => {
                ss.specularTexture = ws
              }
            },
            metadata: ws
          }, iG, su), (0, us.f)(ss, null, lw, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "bumpTexture" in ss,
              get: ss => ss.bumpTexture,
              set: (ss, ws) => {
                ss.bumpTexture = ws
              }
            },
            metadata: ws
          }, uu, nu), (0, us.f)(ss, null, mw, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "lightmapTexture" in ss,
              get: ss => ss.lightmapTexture,
              set: (ss, ws) => {
                ss.lightmapTexture = ws
              }
            },
            metadata: ws
          }, Ju, Ku), (0, us.f)(ss, null, rw, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "refractionTexture" in ss,
              get: ss => ss.refractionTexture,
              set: (ss, ws) => {
                ss.refractionTexture = ws
              }
            },
            metadata: ws
          }, ou, Zu), (0, us.f)(ss, null, ew, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAlphaFromDiffuseTexture" in ss,
              get: ss => ss.useAlphaFromDiffuseTexture,
              set: (ss, ws) => {
                ss.useAlphaFromDiffuseTexture = ws
              }
            },
            metadata: ws
          }, Du, yu), (0, us.f)(ss, null, Hw, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ss => "useEmissiveAsIllumination" in ss,
              get: ss => ss.useEmissiveAsIllumination,
              set: (ss, ws) => {
                ss.useEmissiveAsIllumination = ws
              }
            },
            metadata: ws
          }, Ou, Iu), (0, us.f)(ss, null, hw, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ss => "linkEmissiveWithDiffuse" in ss,
              get: ss => ss.linkEmissiveWithDiffuse,
              set: (ss, ws) => {
                ss.linkEmissiveWithDiffuse = ws
              }
            },
            metadata: ws
          }, Hu, Tu), (0, us.f)(ss, null, tw, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useSpecularOverAlpha" in ss,
              get: ss => ss.useSpecularOverAlpha,
              set: (ss, ws) => {
                ss.useSpecularOverAlpha = ws
              }
            },
            metadata: ws
          }, tu, Ru), (0, us.f)(ss, null, Ww, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useReflectionOverAlpha" in ss,
              get: ss => ss.useReflectionOverAlpha,
              set: (ss, ws) => {
                ss.useReflectionOverAlpha = ws
              }
            },
            metadata: ws
          }, Lu, pu), (0, us.f)(ss, null, Lw, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "disableLighting" in ss,
              get: ss => ss.disableLighting,
              set: (ss, ws) => {
                ss.disableLighting = ws
              }
            },
            metadata: ws
          }, au, fu), (0, us.f)(ss, null, vw, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useObjectSpaceNormalMap" in ss,
              get: ss => ss.useObjectSpaceNormalMap,
              set: (ss, ws) => {
                ss.useObjectSpaceNormalMap = ws
              }
            },
            metadata: ws
          }, Au, du), (0, us.f)(ss, null, aw, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallax" in ss,
              get: ss => ss.useParallax,
              set: (ss, ws) => {
                ss.useParallax = ws
              }
            },
            metadata: ws
          }, wn, Gn), (0, us.f)(ss, null, Nw, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallaxOcclusion" in ss,
              get: ss => ss.useParallaxOcclusion,
              set: (ss, ws) => {
                ss.useParallaxOcclusion = ws
              }
            },
            metadata: ws
          }, cn, En), (0, us.f)(ss, null, dw, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "roughness" in ss,
              get: ss => ss.roughness,
              set: (ss, ws) => {
                ss.roughness = ws
              }
            },
            metadata: ws
          }, Zn, Un), (0, us.f)(ss, null, uG, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useLightmapAsShadowmap" in ss,
              get: ss => ss.useLightmapAsShadowmap,
              set: (ss, ws) => {
                ss.useLightmapAsShadowmap = ws
              }
            },
            metadata: ws
          }, gn, rn), (0, us.f)(ss, null, cG, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseFresnelParameters" in ss,
              get: ss => ss.diffuseFresnelParameters,
              set: (ss, ws) => {
                ss.diffuseFresnelParameters = ws
              }
            },
            metadata: ws
          }, Fn, zn), (0, us.f)(ss, null, JG, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "opacityFresnelParameters" in ss,
              get: ss => ss.opacityFresnelParameters,
              set: (ss, ws) => {
                ss.opacityFresnelParameters = ws
              }
            },
            metadata: ws
          }, en, Bn), (0, us.f)(ss, null, jG, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "reflectionFresnelParameters" in ss,
              get: ss => ss.reflectionFresnelParameters,
              set: (ss, ws) => {
                ss.reflectionFresnelParameters = ws
              }
            },
            metadata: ws
          }, hn, Sn), (0, us.f)(ss, null, oG, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "refractionFresnelParameters" in ss,
              get: ss => ss.refractionFresnelParameters,
              set: (ss, ws) => {
                ss.refractionFresnelParameters = ws
              }
            },
            metadata: ws
          }, Wn, Vn), (0, us.f)(ss, null, UG, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveFresnelParameters" in ss,
              get: ss => ss.emissiveFresnelParameters,
              set: (ss, ws) => {
                ss.emissiveFresnelParameters = ws
              }
            },
            metadata: ws
          }, vn, Yn), (0, us.f)(ss, null, xG, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ss => "useReflectionFresnelFromSpecular" in ss,
              get: ss => ss.useReflectionFresnelFromSpecular,
              set: (ss, ws) => {
                ss.useReflectionFresnelFromSpecular = ws
              }
            },
            metadata: ws
          }, Nn, Xn), (0, us.f)(ss, null, kG, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useGlossinessFromSpecularMapAlpha" in ss,
              get: ss => ss.useGlossinessFromSpecularMapAlpha,
              set: (ss, ws) => {
                ss.useGlossinessFromSpecularMapAlpha = ws
              }
            },
            metadata: ws
          }, sc, wc), (0, us.f)(ss, null, MG, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "maxSimultaneousLights" in ss,
              get: ss => ss.maxSimultaneousLights,
              set: (ss, ws) => {
                ss.maxSimultaneousLights = ws
              }
            },
            metadata: ws
          }, nc, cc), (0, us.f)(ss, null, CG, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapX" in ss,
              get: ss => ss.invertNormalMapX,
              set: (ss, ws) => {
                ss.invertNormalMapX = ws
              }
            },
            metadata: ws
          }, Kc, jc), (0, us.f)(ss, null, gG, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapY" in ss,
              get: ss => ss.invertNormalMapY,
              set: (ss, ws) => {
                ss.invertNormalMapY = ws
              }
            },
            metadata: ws
          }, Zc, Uc), (0, us.f)(ss, null, DG, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "twoSidedLighting" in ss,
              get: ss => ss.twoSidedLighting,
              set: (ss, ws) => {
                ss.twoSidedLighting = ws
              }
            },
            metadata: ws
          }, qc, kc), (0, us.f)(ss, null, FG, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyDecalMapAfterDetailMap" in ss,
              get: ss => ss.applyDecalMapAfterDetailMap,
              set: (ss, ws) => {
                ss.applyDecalMapAfterDetailMap = ws
              }
            },
            metadata: ws
          }, lc, Cc), (0, us.f)(null, null, Jw, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_diffuseTexture" in ss,
              get: ss => ss._diffuseTexture,
              set: (ss, ws) => {
                ss._diffuseTexture = ws
              }
            },
            metadata: ws
          }, OG, IG), (0, us.f)(null, null, jw, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ambientTexture" in ss,
              get: ss => ss._ambientTexture,
              set: (ss, ws) => {
                ss._ambientTexture = ws
              }
            },
            metadata: ws
          }, HG, TG), (0, us.f)(null, null, ow, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_opacityTexture" in ss,
              get: ss => ss._opacityTexture,
              set: (ss, ws) => {
                ss._opacityTexture = ws
              }
            },
            metadata: ws
          }, tG, RG), (0, us.f)(null, null, Uw, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_reflectionTexture" in ss,
              get: ss => ss._reflectionTexture,
              set: (ss, ws) => {
                ss._reflectionTexture = ws
              }
            },
            metadata: ws
          }, LG, pG), (0, us.f)(null, null, xw, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_emissiveTexture" in ss,
              get: ss => ss._emissiveTexture,
              set: (ss, ws) => {
                ss._emissiveTexture = ws
              }
            },
            metadata: ws
          }, aG, fG), (0, us.f)(null, null, kw, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_specularTexture" in ss,
              get: ss => ss._specularTexture,
              set: (ss, ws) => {
                ss._specularTexture = ws
              }
            },
            metadata: ws
          }, AG, dG), (0, us.f)(null, null, Mw, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_bumpTexture" in ss,
              get: ss => ss._bumpTexture,
              set: (ss, ws) => {
                ss._bumpTexture = ws
              }
            },
            metadata: ws
          }, wu, Gu), (0, us.f)(null, null, Cw, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_lightmapTexture" in ss,
              get: ss => ss._lightmapTexture,
              set: (ss, ws) => {
                ss._lightmapTexture = ws
              }
            },
            metadata: ws
          }, cu, Eu), (0, us.f)(null, null, gw, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_refractionTexture" in ss,
              get: ss => ss._refractionTexture,
              set: (ss, ws) => {
                ss._refractionTexture = ws
              }
            },
            metadata: ws
          }, ju, bu), (0, us.f)(null, null, Dw, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientColor" in ss,
              get: ss => ss.ambientColor,
              set: (ss, ws) => {
                ss.ambientColor = ws
              }
            },
            metadata: ws
          }, Uu, Pu), (0, us.f)(null, null, yw, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseColor" in ss,
              get: ss => ss.diffuseColor,
              set: (ss, ws) => {
                ss.diffuseColor = ws
              }
            },
            metadata: ws
          }, xu, qu), (0, us.f)(null, null, Fw, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColor" in ss,
              get: ss => ss.specularColor,
              set: (ss, ws) => {
                ss.specularColor = ws
              }
            },
            metadata: ws
          }, ku, Qu), (0, us.f)(null, null, zw, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveColor" in ss,
              get: ss => ss.emissiveColor,
              set: (ss, ws) => {
                ss.emissiveColor = ws
              }
            },
            metadata: ws
          }, Mu, lu), (0, us.f)(null, null, Ow, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularPower" in ss,
              get: ss => ss.specularPower,
              set: (ss, ws) => {
                ss.specularPower = ws
              }
            },
            metadata: ws
          }, Cu, mu), (0, us.f)(null, null, Iw, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useAlphaFromDiffuseTexture" in ss,
              get: ss => ss._useAlphaFromDiffuseTexture,
              set: (ss, ws) => {
                ss._useAlphaFromDiffuseTexture = ws
              }
            },
            metadata: ws
          }, gu, ru), (0, us.f)(null, null, Bw, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useEmissiveAsIllumination" in ss,
              get: ss => ss._useEmissiveAsIllumination,
              set: (ss, ws) => {
                ss._useEmissiveAsIllumination = ws
              }
            },
            metadata: ws
          }, Fu, zu), (0, us.f)(null, null, Tw, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ss => "_linkEmissiveWithDiffuse" in ss,
              get: ss => ss._linkEmissiveWithDiffuse,
              set: (ss, ws) => {
                ss._linkEmissiveWithDiffuse = ws
              }
            },
            metadata: ws
          }, eu, Bu), (0, us.f)(null, null, Sw, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useSpecularOverAlpha" in ss,
              get: ss => ss._useSpecularOverAlpha,
              set: (ss, ws) => {
                ss._useSpecularOverAlpha = ws
              }
            },
            metadata: ws
          }, hu, Su), (0, us.f)(null, null, Rw, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useReflectionOverAlpha" in ss,
              get: ss => ss._useReflectionOverAlpha,
              set: (ss, ws) => {
                ss._useReflectionOverAlpha = ws
              }
            },
            metadata: ws
          }, Wu, Vu), (0, us.f)(null, null, Vw, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "_disableLighting" in ss,
              get: ss => ss._disableLighting,
              set: (ss, ws) => {
                ss._disableLighting = ws
              }
            },
            metadata: ws
          }, vu, Yu), (0, us.f)(null, null, pw, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useObjectSpaceNormalMap" in ss,
              get: ss => ss._useObjectSpaceNormalMap,
              set: (ss, ws) => {
                ss._useObjectSpaceNormalMap = ws
              }
            },
            metadata: ws
          }, Nu, Xu), (0, us.f)(null, null, Yw, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useParallax" in ss,
              get: ss => ss._useParallax,
              set: (ss, ws) => {
                ss._useParallax = ws
              }
            },
            metadata: ws
          }, iu, sn), (0, us.f)(null, null, fw, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useParallaxOcclusion" in ss,
              get: ss => ss._useParallaxOcclusion,
              set: (ss, ws) => {
                ss._useParallaxOcclusion = ws
              }
            },
            metadata: ws
          }, un, nn), (0, us.f)(null, null, Xw, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ss => "parallaxScaleBias" in ss,
              get: ss => ss.parallaxScaleBias,
              set: (ss, ws) => {
                ss.parallaxScaleBias = ws
              }
            },
            metadata: ws
          }, Jn, Kn), (0, us.f)(null, null, Aw, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "_roughness" in ss,
              get: ss => ss._roughness,
              set: (ss, ws) => {
                ss._roughness = ws
              }
            },
            metadata: ws
          }, jn, bn), (0, us.f)(null, null, iw, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: ss => "indexOfRefraction" in ss,
              get: ss => ss.indexOfRefraction,
              set: (ss, ws) => {
                ss.indexOfRefraction = ws
              }
            },
            metadata: ws
          }, Pn, xn), (0, us.f)(null, null, sG, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertRefractionY" in ss,
              get: ss => ss.invertRefractionY,
              set: (ss, ws) => {
                ss.invertRefractionY = ws
              }
            },
            metadata: ws
          }, qn, kn), (0, us.f)(null, null, wG, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaCutOff" in ss,
              get: ss => ss.alphaCutOff,
              set: (ss, ws) => {
                ss.alphaCutOff = ws
              }
            },
            metadata: ws
          }, Qn, Mn), (0, us.f)(null, null, GG, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useLightmapAsShadowmap" in ss,
              get: ss => ss._useLightmapAsShadowmap,
              set: (ss, ws) => {
                ss._useLightmapAsShadowmap = ws
              }
            },
            metadata: ws
          }, Cn, mn), (0, us.f)(null, null, nG, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_diffuseFresnelParameters" in ss,
              get: ss => ss._diffuseFresnelParameters,
              set: (ss, ws) => {
                ss._diffuseFresnelParameters = ws
              }
            },
            metadata: ws
          }, Dn, yn), (0, us.f)(null, null, EG, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_opacityFresnelParameters" in ss,
              get: ss => ss._opacityFresnelParameters,
              set: (ss, ws) => {
                ss._opacityFresnelParameters = ws
              }
            },
            metadata: ws
          }, On, In), (0, us.f)(null, null, KG, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_reflectionFresnelParameters" in ss,
              get: ss => ss._reflectionFresnelParameters,
              set: (ss, ws) => {
                ss._reflectionFresnelParameters = ws
              }
            },
            metadata: ws
          }, Hn, Tn), (0, us.f)(null, null, bG, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_refractionFresnelParameters" in ss,
              get: ss => ss._refractionFresnelParameters,
              set: (ss, ws) => {
                ss._refractionFresnelParameters = ws
              }
            },
            metadata: ws
          }, tn, Rn), (0, us.f)(null, null, ZG, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_emissiveFresnelParameters" in ss,
              get: ss => ss._emissiveFresnelParameters,
              set: (ss, ws) => {
                ss._emissiveFresnelParameters = ws
              }
            },
            metadata: ws
          }, Ln, pn), (0, us.f)(null, null, PG, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useReflectionFresnelFromSpecular" in ss,
              get: ss => ss._useReflectionFresnelFromSpecular,
              set: (ss, ws) => {
                ss._useReflectionFresnelFromSpecular = ws
              }
            },
            metadata: ws
          }, an, fn), (0, us.f)(null, null, qG, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useGlossinessFromSpecularMapAlpha" in ss,
              get: ss => ss._useGlossinessFromSpecularMapAlpha,
              set: (ss, ws) => {
                ss._useGlossinessFromSpecularMapAlpha = ws
              }
            },
            metadata: ws
          }, An, dn), (0, us.f)(null, null, QG, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "_maxSimultaneousLights" in ss,
              get: ss => ss._maxSimultaneousLights,
              set: (ss, ws) => {
                ss._maxSimultaneousLights = ws
              }
            },
            metadata: ws
          }, Gc, uc), (0, us.f)(null, null, lG, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "_invertNormalMapX" in ss,
              get: ss => ss._invertNormalMapX,
              set: (ss, ws) => {
                ss._invertNormalMapX = ws
              }
            },
            metadata: ws
          }, Ec, Jc), (0, us.f)(null, null, mG, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "_invertNormalMapY" in ss,
              get: ss => ss._invertNormalMapY,
              set: (ss, ws) => {
                ss._invertNormalMapY = ws
              }
            },
            metadata: ws
          }, bc, oc), (0, us.f)(null, null, rG, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "_twoSidedLighting" in ss,
              get: ss => ss._twoSidedLighting,
              set: (ss, ws) => {
                ss._twoSidedLighting = ws
              }
            },
            metadata: ws
          }, Pc, xc), (0, us.f)(null, null, yG, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_applyDecalMapAfterDetailMap" in ss,
              get: ss => ss._applyDecalMapAfterDetailMap,
              set: (ss, ws) => {
                ss._applyDecalMapAfterDetailMap = ws
              }
            },
            metadata: ws
          }, Qc, Mc), ws && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          })
        })(), ss.ForceGLSL = !1, ss._ShaderLoader = new rs.e((() => [Promise.all([Gs.e(683), Gs.e(682)]).then((() => Gs(57759))), Promise.all([Gs.e(688), Gs.e(684), Gs.e(697), Gs.e(687)]).then((() => Gs(57960)))]), (() => [Promise.all([Gs.e(704), Gs.e(699)]).then((() => Gs(58098))), Promise.all([Gs.e(705), Gs.e(715), Gs.e(701)]).then((() => Gs(58284)))])), ss
      })(),
      Ss = !1;

    function ts() {
      Ss || (Ss = !0, (0, Us.e)(), (0, Os.c)("BABYLON.StandardMaterial", hs), Es.c.DefaultMaterialFactory = ss => new hs("default material", ss))
    }
    Object.getOwnPropertyDescriptor(hs.prototype, "decalMap") || Object.defineProperty(hs.prototype, "decalMap", (0, Is.f)("StandardMaterial", "decalMap"))
  },
  44888: (ss, ws, Gs) => {
    function us(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    Gs.d(ws, {
      d: () => us
    })
  },
  44880: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      constructor(ss, ws) {
        this._webGL = {
          load: ss,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: ws,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(ss) {
        const ws = 1 === ss ? this._webGPU : this._webGL;
        return ws.loaded ? void 0 : async () => {
          await this._loadAsync(ws)
        }
      }
      async _loadAsync(ss) {
        if (ss.loaded) return;
        let ws = ss.loadPromise;
        const Gs = null === ws;
        Gs && (ws = Promise.all(ss.load()), ss.loadPromise = ws);
        let us = !1;
        try {
          await ws, us = !0
        } finally {
          Gs && this._completeLoad(ss, us)
        }
      }
      _completeLoad(ss, ws) {
        ss.loaded = ws, ss.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);