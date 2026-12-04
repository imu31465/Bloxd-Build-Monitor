export const id = 323;
export const ids = [323];
export const modules = {
  44128: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = xs(43727);

    function Bs(ss) {
      return class extends ss {
        constructor() {
          super(...arguments);
          const ss = new.target;
          if (!ss[Symbol.metadata]) {
            const ds = Object.getPrototypeOf(ss)?.[Symbol.metadata];
            ss[Symbol.metadata] = ds ? Object.create(ds) : {}
          }
          const ds = (0, fs.e)(ss[Symbol.metadata]);
          ds._imageProcessingConfiguration || (ds._imageProcessingConfiguration = {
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
          ss !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !ss && this.x_ ? this._imageProcessingConfiguration = this.x_().imageProcessingConfiguration : ss && (this._imageProcessingConfiguration = ss), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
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
  43998: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs,
      g: () => Bs
    });
    var fs = xs(44005);

    function Bs(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class Gs extends fs.e {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  44089: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ns
    });
    var fs = xs(43720),
      Bs = xs(44014),
      Gs = xs(43723),
      Ys = xs(44075),
      Xs = xs(44005),
      rs = xs(44098),
      Es = xs(44060);
    class qs extends Xs.e {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let Ns = (() => {
      var ss, ds, xs, Xs;
      let Ns, Ks, ws, Ls, Vs, Fs, is = rs.b,
        Os = [],
        ps = [],
        us = [],
        gs = [],
        es = [],
        Rs = [],
        Ss = [],
        bs = [],
        Ws = [],
        cs = [],
        Hs = [],
        vs = [];
      return ss = class extends is {
        get texture() {
          return (0, fs.b)(this, ds, "f")
        }
        set texture(ss) {
          (0, fs.d)(this, ds, ss, "f")
        }
        get normalBlendMethod() {
          return (0, fs.b)(this, xs, "f")
        }
        set normalBlendMethod(ss) {
          (0, fs.d)(this, xs, ss, "f")
        }
        get isEnabled() {
          return (0, fs.b)(this, Xs, "f")
        }
        set isEnabled(ss) {
          (0, fs.d)(this, Xs, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ss) {
          let Gs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "DetailMap", 140, new qs, Gs), this._texture = null, ds.set(this, (0, fs.l)(this, Os, void 0)), this.diffuseBlendLevel = ((0, fs.l)(this, ps), (0, fs.l)(this, us, 1)), this.roughnessBlendLevel = ((0, fs.l)(this, gs), (0, fs.l)(this, es, 1)), this.bumpLevel = ((0, fs.l)(this, Rs), (0, fs.l)(this, Ss, 1)), this._normalBlendMethod = ((0, fs.l)(this, bs), Bs.d.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), xs.set(this, (0, fs.l)(this, Ws, void 0)), this._isEnabled = ((0, fs.l)(this, cs), !1), Xs.set(this, (0, fs.l)(this, Hs, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, fs.l)(this, vs), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, ds, xs) {
          return !this._isEnabled || !(ss._areTexturesDirty && ds.texturesEnabled && xs.getCaps().standardDerivatives && this._texture && Ys.b.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(ss, ds) {
          if (this._isEnabled) {
            ss.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const xs = ds.IK();
            ss._areTexturesDirty && (xs.getCaps().standardDerivatives && this._texture && Ys.b.DetailTextureEnabled && this._isEnabled ? ((0, Es.jb)(this._texture, ss, "DETAIL"), ss.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : ss.DETAIL = !1)
          } else ss.DETAIL = !1
        }
        bindForSubMesh(ss, ds) {
          if (!this._isEnabled) return;
          const xs = this._material.isFrozen;
          ss.useUbo && xs && ss.isSync || this._texture && Ys.b.DetailTextureEnabled && (ss.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, Es.H)(this._texture, ss, "detail")), ds.texturesEnabled && this._texture && Ys.b.DetailTextureEnabled && ss.setTexture("detailSampler", this._texture)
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
      }, ds = new WeakMap, xs = new WeakMap, Xs = new WeakMap, (() => {
        const ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(is[Symbol.metadata] ?? null) : void 0;
        Ns = [(0, Gs.A)("detailTexture"), (0, Gs.e)("_markAllSubMeshesAsTexturesDirty")], Ks = [(0, Gs.I)()], ws = [(0, Gs.I)()], Ls = [(0, Gs.I)()], Vs = [(0, Gs.I)(), (0, Gs.e)("_markAllSubMeshesAsTexturesDirty")], Fs = [(0, Gs.I)(), (0, Gs.e)("_markAllSubMeshesAsTexturesDirty")], (0, fs.h)(ss, null, Ns, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, ds) => {
              ss.texture = ds
            }
          },
          metadata: ds
        }, Os, ps), (0, fs.h)(ss, null, Vs, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: ss => "normalBlendMethod" in ss,
            get: ss => ss.normalBlendMethod,
            set: (ss, ds) => {
              ss.normalBlendMethod = ds
            }
          },
          metadata: ds
        }, Ws, cs), (0, fs.h)(ss, null, Fs, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, ds) => {
              ss.isEnabled = ds
            }
          },
          metadata: ds
        }, Hs, vs), (0, fs.h)(null, null, Ks, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffuseBlendLevel" in ss,
            get: ss => ss.diffuseBlendLevel,
            set: (ss, ds) => {
              ss.diffuseBlendLevel = ds
            }
          },
          metadata: ds
        }, us, gs), (0, fs.h)(null, null, ws, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughnessBlendLevel" in ss,
            get: ss => ss.roughnessBlendLevel,
            set: (ss, ds) => {
              ss.roughnessBlendLevel = ds
            }
          },
          metadata: ds
        }, es, Rs), (0, fs.h)(null, null, Ls, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpLevel" in ss,
            get: ss => ss.bumpLevel,
            set: (ss, ds) => {
              ss.bumpLevel = ds
            }
          },
          metadata: ds
        }, Ss, bs), ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ds
        })
      })(), ss
    })()
  },
  44005: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    class fs {
      constructor(ss) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = ss, ss)
          for (const ds in ss) Object.prototype.hasOwnProperty.call(ss, ds) && this._setDefaultValue(ds)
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
        for (let ds = 0; ds < this._keys.length; ds++) {
          const xs = this._keys[ds];
          if (this[xs] !== ss[xs]) return !1
        }
        return !0
      }
      cloneTo(ss) {
        this._keys.length !== ss._keys.length && (ss._keys = this._keys.slice(0));
        for (let ds = 0; ds < this._keys.length; ds++) {
          const xs = this._keys[ds];
          ss[xs] = this[xs]
        }
      }
      reset() {
        for (const ss of this._keys) this._setDefaultValue(ss)
      }
      _setDefaultValue(ss) {
        const ds = this._externalProperties?.[ss]?.type ?? typeof this[ss],
          xs = this._externalProperties?.[ss]?.default;
        switch (ds) {
          case "number":
            this[ss] = xs ?? 0;
            break;
          case "string":
            this[ss] = xs ?? "";
            break;
          default:
            this[ss] = xs ?? !1
        }
      }
      toString() {
        let ss = "";
        for (let ds = 0; ds < this._keys.length; ds++) {
          const xs = this._keys[ds],
            fs = this[xs];
          switch (typeof fs) {
            case "number":
            case "string":
              ss += "#define " + xs + " " + fs + "\n";
              break;
            default:
              fs && (ss += "#define " + xs + "\n")
          }
        }
        return ss
      }
    }
  },
  44114: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      d: () => Ys,
      e: () => Gs
    });
    var fs, Bs = xs(40273);

    function Gs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const fs = ds(ss);
      if (!Number.isInteger(fs) || fs < 0 || fs > xs) throw new Error(`Invalid geometry object ID ${fs} for mesh "${ss.name}". Object IDs must be integers between 0 and 0x${xs.toString(16).toUpperCase()}.`);
      return fs
    }

    function Ys(ss, ds) {
      const xs = ds(ss);
      if (!Number.isInteger(xs) || xs < 0 || xs > 255 || 0 !== xs && 0 === (63 & xs)) throw new Error(`Invalid geometry mesh-blending tag ${xs} for mesh "${ss.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return xs
    }! function(ss) {
      ss[ss.Zero = 0] = "Zero", ss[ss.One = 1] = "One", ss[ss.MaxViewZ = 2] = "MaxViewZ", ss[ss.NoClear = 3] = "NoClear"
    }(fs || (fs = {}));
    class Xs {
      static CreateConfiguration(ss) {
        return Xs._Configurations[ss] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: Bs.d.Zero(),
          currentViewProjection: Bs.d.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, Xs._Configurations[ss]
      }
      static DeleteConfiguration(ss) {
        delete Xs._Configurations[ss]
      }
      static GetConfiguration(ss) {
        return Xs._Configurations[ss]
      }
      static _PrepareConfiguration(ss, ds, xs) {
        const fs = Xs._Configurations[ss];
        fs._attachments = ds, fs._colorAttachments = xs, fs._mrtCount = ds.length;
        let Bs = "#define PREPASS\n";
        for (const Gs of Xs.GeometryTextureDescriptions) {
          const ss = fs.defines[Gs.defineIndex];
          void 0 !== ss && (Bs += `#define ${Gs.define}\n#define ${Gs.defineIndex} ${ss}\n`)
        }
        fs.objectIdIsRedFormat && (Bs += "#define PREPASS_OBJECT_ID_R8\n"), fs._defines = Bs + `#define SCENE_MRT_COUNT ${ds.length}\n`
      }
      static _PrepareStringDefines(ss, ds) {
        const xs = Xs._Configurations[ss];
        return !!xs?._defines && (ds.push(xs._defines), !0)
      }
      static _BindAttachmentsForEffect(ss, ds) {
        const xs = Xs._Configurations[ss.currentRenderPassId];
        return !xs?._attachments || (ss.bindAttachments(ds._multiTarget ? xs._attachments : xs._colorAttachments), ds._multiTarget || void 0 !== xs.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(ss) {
        const ds = Xs._Configurations[ss.currentRenderPassId];
        ds?._colorAttachments && ss.bindAttachments(ds._colorAttachments)
      }
      static _BindColorAttachments(ss) {
        const ds = Xs._Configurations[ss.currentRenderPassId];
        return !ds?._colorAttachments || (ss.bindAttachments(ds._colorAttachments), void 0 !== ds.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(ss) {
        const ds = Xs._Configurations[ss.currentRenderPassId];
        return !ds?._colorAttachments || void 0 !== ds.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(ss, ds) {
        const xs = Xs._Configurations[ss.currentRenderPassId];
        if (!xs) return;
        const fs = ss.getAlphaMode(),
          Bs = void 0 === xs.defines.PREPASS_COLOR_INDEX || 2 === fs || 1 === fs || 17 === fs;
        ds.setFloat("geometryZeroAlphaDiscard", Bs ? 1 : 0)
      }
      static AddUniformsAndSamplers(ss, ds) {
        ss.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(ss, ds) {
        for (const xs of ds)
          if (xs.KU)
            for (const ds of xs.KU) ds._removeDrawWrapper(ss)
      }
      static PrepareDefines(ss, ds, xs) {
        if (!xs._arePrePassDirty) return;
        const fs = Xs._Configurations[ss];
        if (!fs) return;
        xs.PREPASS = !0;
        let Bs = 0;
        for (let Gs = 0; Gs < Xs.GeometryTextureDescriptions.length; Gs++) {
          const ss = Xs.GeometryTextureDescriptions[Gs],
            ds = ss.define,
            Ys = ss.defineIndex,
            rs = fs.defines[Ys];
          void 0 !== rs ? (xs[ds] = !0, xs[Ys] = rs, Bs++) : (xs[ds] = !1, delete xs[Ys])
        }
        xs.PREPASS_OBJECT_ID_R8 = fs.objectIdIsRedFormat, xs.SCENE_MRT_COUNT = fs._mrtCount ?? Bs, xs.BONES_VELOCITY_ENABLED = ds.useBones && ds.computeBonesUsingShaders && ds.skeleton && !ds.skeleton.isUsingTextureForMatrices && -1 === fs.excludedSkinnedMesh.indexOf(ds)
      }
      static Bind(ss, ds, xs, fs, Bs) {
        const rs = Xs._Configurations[ss];
        if (!rs) return;
        const Es = xs.x_(),
          qs = Es.IK();
        if (rs.reverseCulling && qs.setStateCullFaceType(Es._mirroredCameraPosition ? Bs.cullBackFaces : !Bs.cullBackFaces), void 0 !== rs.defines.PREPASS_OBJECT_ID_INDEX) {
          const ss = rs.objectIdIsRedFormat ? 255 : 16777215;
          let fs = xs.uniqueId;
          if (rs.objectIdProvider) fs = Gs(xs, rs.objectIdProvider, ss);
          else if (fs > ss) throw new Error(`Invalid geometry object ID ${fs} for mesh "${xs.name}". Object IDs must be integers between 0 and 0x${ss.toString(16).toUpperCase()}.`);
          ds.setFloat("objectId", fs)
        }
        if (void 0 !== rs.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const ss = rs.meshBlendTagProvider ? Ys(xs, rs.meshBlendTagProvider) : xs.meshBlendingTag;
          ds.setInt("meshBlendTag", ss)
        }
        if (void 0 !== rs.defines.PREPASS_VELOCITY_INDEX || void 0 !== rs.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const ss = rs._currentWorldMatrices ?? (rs._currentWorldMatrices = {}),
            Bs = rs._worldMatrixFrameIds ?? (rs._worldMatrixFrameIds = {});
          if (ss[xs.uniqueId] || (ss[xs.uniqueId] = fs.clone(), rs.previousWorldMatrices[xs.uniqueId] = fs.clone()), Bs[xs.uniqueId] !== qs.frameId && (rs.previousWorldMatrices[xs.uniqueId].Xk(ss[xs.uniqueId]), Bs[xs.uniqueId] = qs.frameId), ss[xs.uniqueId].Xk(fs), -1 === rs.lastUpdateFrameId ? (rs.lastUpdateFrameId = qs.frameId, rs.previousViewProjection.Xk(Es.getTransformMatrix()), rs.currentViewProjection.Xk(Es.getTransformMatrix())) : rs.currentViewProjection.updateFlag !== Es.getTransformMatrix().updateFlag ? (rs.lastUpdateFrameId = qs.frameId, rs.previousViewProjection.Xk(rs.currentViewProjection), rs.currentViewProjection.Xk(Es.getTransformMatrix())) : rs.lastUpdateFrameId !== qs.frameId && (rs.lastUpdateFrameId = qs.frameId, rs.previousViewProjection.Xk(rs.currentViewProjection)), ds.setMatrix("previousWorld", rs.previousWorldMatrices[xs.uniqueId]), ds.setMatrix("previousViewProjection", rs.previousViewProjection), xs.useBones && xs.computeBonesUsingShaders && xs.skeleton) {
            const ss = xs.skeleton;
            if (!ss.isUsingTextureForMatrices || -1 === ds.getUniformIndex("boneTextureInfo")) {
              const fs = ss.getTransformMatrices(xs);
              fs && (rs.previousBones[xs.uniqueId] || (rs.previousBones[xs.uniqueId] = fs.slice()), ds.setMatrices("mPreviousBones", rs.previousBones[xs.uniqueId]), rs.previousBones[xs.uniqueId].set(fs))
            }
          }
        }
      }
    }
    Xs.GeometryTextureDescriptions = [{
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
    }], Xs._Configurations = {}
  },
  44098: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks,
      e: () => Ls
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(43617),
      Ys = xs(43583);
    const Xs = new RegExp("^([gimus]+)!");
    class rs {
      constructor(ss) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = ss, this._scene = ss.x_(), this._engine = this._scene.IK()
      }
      _addPlugin(ss) {
        for (let fs = 0; fs < this._plugins.length; ++fs)
          if (this._plugins[fs].name === ss.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ss.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ss.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const ds = ss.getClassName();
        rs._MaterialPluginClassToMainDefine[ds] || (rs._MaterialPluginClassToMainDefine[ds] = "MATERIALPLUGIN_" + ++rs._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (ss, ds) => this._handlePluginEvent(ss, ds), this._plugins.push(ss), this._plugins.sort(((ss, ds) => ss.priority - ds.priority)), this._codeInjectionPoints = {};
        const xs = {};
        xs[rs._MaterialPluginClassToMainDefine[ds]] = {
          type: "boolean",
          default: !0
        };
        for (const fs of this._plugins) fs.collectDefines(xs), this._collectPointNames("vertex", fs.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", fs.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = xs, !0
      }
      _activatePlugin(ss) {
        -1 === this._activePlugins.indexOf(ss) && (this._activePlugins.push(ss), this._activePlugins.sort(((ss, ds) => ss.priority - ds.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), ss.registerForExtraEvents && (this._activePluginsForExtraEvents.push(ss), this._activePluginsForExtraEvents.sort(((ss, ds) => ss.priority - ds.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(ss) {
        for (let ds = 0; ds < this._plugins.length; ++ds)
          if (this._plugins[ds].name === ss) return this._plugins[ds];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(ss) {
        let ds = !0;
        for (const xs of this._activePlugins) ds = ds && xs.isReadyForSubMesh(ss.defines, this._scene, this._engine, ss.subMesh);
        ss.isReadyForSubMesh = ds
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(ss) {
        for (const ds of this._activePlugins) ds.prepareDefinesBeforeAttributes(ss.defines, this._scene, ss.mesh)
      }
      _handlePluginEventPrepareDefines(ss) {
        for (const ds of this._activePlugins) ds.prepareDefines(ss.defines, this._scene, ss.mesh)
      }
      _handlePluginEventHardBindForSubMesh(ss) {
        for (const ds of this._activePluginsForExtraEvents) ds.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ss.subMesh)
      }
      _handlePluginEventBindForSubMesh(ss) {
        for (const ds of this._activePlugins) ds.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ss.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(ss) {
        let ds = !1;
        for (const xs of this._activePluginsForExtraEvents)
          if (ds = xs.hasRenderTargetTextures(), ds) break;
        ss.hasRenderTargetTextures = ds
      }
      _handlePluginEventFillRenderTargetTextures(ss) {
        for (const ds of this._activePluginsForExtraEvents) ds.fillRenderTargetTextures(ss.renderTargets)
      }
      _handlePluginEvent(ss, ds) {
        switch (ss) {
          case 512: {
            const ss = ds;
            for (const ds of this._activePlugins) ds.getActiveTextures(ss.activeTextures);
            break
          }
          case 256: {
            const ss = ds;
            for (const ds of this._activePlugins) ds.getAnimatables(ss.animatables);
            break
          }
          case 1024: {
            const ss = ds;
            let xs = !1;
            for (const ds of this._activePlugins)
              if (xs = ds.hasTexture(ss.texture), xs) break;
            ss.hasTexture = xs;
            break
          }
          case 2: {
            const ss = ds;
            for (const ds of this._plugins) ds.dispose(ss.forceDisposeTextures);
            break
          }
          case 4:
            ds.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const ss = ds;
            for (const ds of this._activePlugins) ss.fallbackRank = ds.addFallbacks(ss.defines, ss.fallbacks, ss.fallbackRank), ds.getAttributes(ss.attributes, this._scene, ss.mesh);
            this._uniformList.length > 0 && ss.uniforms.push(...this._uniformList), this._samplerList.length > 0 && ss.samplers.push(...this._samplerList), this._uboList.length > 0 && ss.uniformBuffersNames.push(...this._uboList), ss.customCode = this._injectCustomCode(ss, ss.customCode);
            break
          }
          case 8: {
            const ss = ds;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const xs = 1 === this._material.shaderLanguage;
            for (const ds of this._plugins) {
              const fs = ds.getUniforms(this._material.shaderLanguage);
              if (fs) {
                if (fs.ubo)
                  for (const ds of fs.ubo) {
                    if (ds.size && ds.type) {
                      const fs = ds.arraySize ?? 0;
                      if (ss.ubo.addUniform(ds.name, ds.size, fs), xs) {
                        let ss;
                        switch (ds.type) {
                          case "mat4":
                            ss = "mat4x4f";
                            break;
                          case "float":
                            ss = "f32";
                            break;
                          default:
                            ss = `${ds.type}f`
                        }
                        this._uboDeclaration += fs > 0 ? `uniform ${ds.name}: array<${ss}, ${fs}>;\n` : `uniform ${ds.name}: ${ss};\n`
                      } else this._uboDeclaration += `${ds.type} ${ds.name}${fs>0?`[${fs}]`:""};\n`
                    }
                    this._uniformList.push(ds.name)
                  }
                fs.vertex && (this._vertexDeclaration += fs.vertex + "\n"), fs.fragment && (this._fragmentDeclaration += fs.fragment + "\n"), fs.externalUniforms && this._uniformList.push(...fs.externalUniforms)
              }
              ds.getSamplers(this._samplerList), ds.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(ss, ds) {
        if (ds)
          for (const xs in ds) this._codeInjectionPoints[ss] || (this._codeInjectionPoints[ss] = {}), this._codeInjectionPoints[ss][xs] = !0
      }
      _injectCustomCode(ss, ds) {
        return (xs, fs) => {
          ds && (fs = ds(xs, fs)), this._uboDeclaration && (fs = fs.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (fs = fs.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (fs = fs.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const Bs = this._codeInjectionPoints?.[xs];
          if (!Bs) return fs;
          let rs = null;
          for (let ds in Bs) {
            let Bs = "";
            for (const fs of this._activePlugins) {
              const Xs = this._material.shaderLanguage;
              let Es = fs.getCustomCode(xs, Xs)?.[ds];
              Es && (fs.resolveIncludes && (null === rs && (rs = {
                defines: [],
                indexParameters: ss.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: Ys.d.GetShadersRepository(Xs),
                includesShadersStore: Ys.d.GetIncludesShadersStore(Xs),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                bGs: this._engine.bGs,
                processCodeAfterIncludes: void 0
              }), rs.isFragment = "fragment" === xs, (0, Gs.l)(Es, rs, (ss => Es = ss))), Bs += Es + "\n")
            }
            if (Bs.length > 0)
              if ("!" === ds.charAt(0)) {
                ds = ds.substring(1);
                let ss = "g";
                if ("!" === ds.charAt(0)) ss = "", ds = ds.substring(1);
                else {
                  const xs = Xs.exec(ds);
                  xs && xs.length >= 2 && (ss = xs[1], ds = ds.substring(ss.length + 1))
                }
                ss.indexOf("g") < 0 && (ss += "g");
                const xs = new RegExp(ds, ss);
                let Gs = xs.exec(fs);
                for (; null !== Gs;) {
                  const {
                    index: ss
                  } = Gs, ds = Es(Bs, Gs);
                  fs = fs.substring(0, ss) + ds + fs.substring(ss + Gs[0].length), xs.lastIndex = ss + ds.length, Gs = xs.exec(fs)
                }
              } else {
                const ss = "#define " + ds;
                fs = fs.replace(ss, "\n" + Bs + "\n" + ss)
              }
          }
          return fs
        }
      }
    }
    rs._MaterialPluginClassToMainDefine = {}, rs._MaterialPluginCounter = 0;

    function Es(ss, ds) {
      return ss.replace(/\$(\d+)/g, ((ss, xs) => {
        const fs = Number(xs);
        return fs < ds.length ? ds[fs] : ""
      }))
    }
    var qs = xs(43740),
      Ns = xs(40317);
    let Ks = (() => {
        var ss;
        let ds, xs, Gs, Ys, Xs = [],
          Es = [],
          Ns = [],
          Ks = [],
          ws = [],
          Ls = [],
          Vs = [],
          Fs = [];
        return ss = class {
          isCompatible(ss) {
            return 0 === ss
          }
          _enable(ss) {
            ss && this._pluginManager._activatePlugin(this)
          }
          constructor(ss, ds, xs, Bs) {
            let Gs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              qs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, fs.l)(this, Xs, void 0), this.priority = ((0, fs.l)(this, Es), (0, fs.l)(this, Ns, 500)), this.resolveIncludes = ((0, fs.l)(this, Ks), (0, fs.l)(this, ws, !1)), this.registerForExtraEvents = ((0, fs.l)(this, Ls), (0, fs.l)(this, Vs, !1)), this.doNotSerialize = ((0, fs.l)(this, Fs), !1), this._material = ss, this.name = ds, this.priority = xs, this.resolveIncludes = qs, ss.pluginManager || (ss.pluginManager = new rs(ss), ss.f_.add((() => {
              ss.pluginManager = void 0
            }))), this._pluginDefineNames = Bs, this._pluginManager = ss.pluginManager, Gs && this._pluginManager._addPlugin(this), Ys && this._enable(!0), this.markAllDefinesAsDirty = ss._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(ss, ds, xs, fs) {
            return !0
          }
          hardBindForSubMesh(ss, ds, xs, fs) {}
          bindForSubMesh(ss, ds, xs, fs) {}
          dispose(ss) {}
          getCustomCode(ss) {
            return null
          }
          collectDefines(ss) {
            if (this._pluginDefineNames)
              for (const ds of Object.keys(this._pluginDefineNames)) {
                if ("_" === ds[0]) continue;
                const xs = typeof this._pluginDefineNames[ds];
                ss[ds] = {
                  type: "number" === xs ? "number" : "string" === xs ? "string" : "boolean" === xs ? "boolean" : "object",
                  default: this._pluginDefineNames[ds]
                }
              }
          }
          prepareDefinesBeforeAttributes(ss, ds, xs) {}
          prepareDefines(ss, ds, xs) {}
          hasTexture(ss) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(ss) {}
          getActiveTextures(ss) {}
          getAnimatables(ss) {}
          addFallbacks(ss, ds, xs) {
            return xs
          }
          getSamplers(ss) {}
          getAttributes(ss, ds, xs) {}
          getUniformBuffersNames(ss) {}
          getUniforms() {
            return {}
          }
          copyTo(ss) {
            qs.b.Clone((() => ss), this)
          }
          serialize() {
            return qs.b.Serialize(this)
          }
          parse(ss, ds, xs) {
            qs.b.Parse((() => this), ss, ds, xs)
          }
        }, (() => {
          const rs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], Ys = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, ds) => {
                ss.name = ds
              }
            },
            metadata: rs
          }, Xs, Es), (0, fs.h)(null, null, xs, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: ss => "priority" in ss,
              get: ss => ss.priority,
              set: (ss, ds) => {
                ss.priority = ds
              }
            },
            metadata: rs
          }, Ns, Ks), (0, fs.h)(null, null, Gs, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: ss => "resolveIncludes" in ss,
              get: ss => ss.resolveIncludes,
              set: (ss, ds) => {
                ss.resolveIncludes = ds
              }
            },
            metadata: rs
          }, ws, Ls), (0, fs.h)(null, null, Ys, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: ss => "registerForExtraEvents" in ss,
              get: ss => ss.registerForExtraEvents,
              set: (ss, ds) => {
                ss.registerForExtraEvents = ds
              }
            },
            metadata: rs
          }, Vs, Fs), rs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: rs
          })
        })(), ss
      })(),
      ws = !1;

    function Ls() {
      ws || (ws = !0, (0, Ns.e)("BABYLON.MaterialPluginBase", Ks))
    }
  },
  43992: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(ss) {
        ss.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(ss) {}
      bindForSubMesh(ss, ds, xs, fs, Bs) {
        if (ds.prePassRenderer && ds.prePassRenderer.enabled && ds.prePassRenderer.currentRTisSceneRT && (-1 !== ds.prePassRenderer.getIndex(2) || -1 !== ds.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[xs.uniqueId] || (this.previousWorldMatrices[xs.uniqueId] = fs.clone()), this.previousViewProjection || (this.previousViewProjection = ds.getTransformMatrix().clone(), this.currentViewProjection = ds.getTransformMatrix().clone());
          const Bs = ds.IK();
          this.currentViewProjection.updateFlag !== ds.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = Bs.frameId, this.previousViewProjection.Xk(this.currentViewProjection), this.currentViewProjection.Xk(ds.getTransformMatrix())) : this._lastUpdateFrameId !== Bs.frameId && (this._lastUpdateFrameId = Bs.frameId, this.previousViewProjection.Xk(this.currentViewProjection)), ss.setMatrix("previousWorld", this.previousWorldMatrices[xs.uniqueId]), ss.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[xs.uniqueId] = fs.clone()
        }
      }
    }
  },
  44123: (ss, ds, xs) => {
    function fs(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    xs.d(ds, {
      e: () => fs
    })
  },
  43983: (ss, ds, xs) => {
    xs.d(ds, {
      StandardMaterial: () => fs.g
    });
    var fs = xs(43988);
    (0, fs.c)()
  },
  43988: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => As,
      g: () => Zs
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(43834),
      Ys = xs(43818),
      Xs = xs(40390),
      rs = xs(43867),
      Es = xs(43992),
      qs = xs(43998),
      Ns = xs(43843),
      Ks = xs(44014),
      ws = xs(44005),
      Ls = xs(44082),
      Vs = xs(44075),
      Fs = xs(44086),
      is = xs(44089),
      Os = xs(44066),
      ps = xs(44106),
      us = xs(44060),
      gs = xs(43740),
      es = xs(44108),
      Rs = xs(44114),
      Ss = xs(44120),
      bs = xs(44123),
      Ws = xs(44128),
      cs = xs(40317),
      Hs = xs(43610);
    const vs = {
      effect: null,
      subMesh: null
    };
    class Us extends((0, bs.e)((0, Ss.e)(ws.e))) {}
    class Ts extends((0, qs.g)(Us)) {
      constructor(ss) {
        super(ss), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class ys extends((0, Ws.b)(Ls.d)) {}
    let Zs = (() => {
        var ss, ds, qs, ws, Ss, bs, Ws, cs, Hs, Us, Zs, Cs, As, zs, as, ls, os, ms, Is, Qs, ks, Ps, ns, Ms, ts, hs, Ds, sj, jj, dj, xj, fj, Jj;
        let Bj, Gj, Yj, Xj, rj, Ej, qj, Nj, Kj, wj, Lj, Vj, Fj, ij, Oj, pj, uj, gj, ej, Rj, Sj, bj, Wj, cj, Hj, vj, Uj, Tj, yj, Zj, Cj, Aj, zj, aj, lj, oj, mj, Ij, Qj, kj, Pj, nj, Mj, tj, hj, Dj, sd, jd, dd, xd, fd, Jd, Bd, Gd, Yd, Xd, rd, Ed, qd, Nd, Kd, wd, Ld, Vd, Fd, Od, pd, ud, gd, ed, Rd, Sd, bd, Wd = ys,
          cd = [],
          Hd = [],
          vd = [],
          Ud = [],
          Td = [],
          yd = [],
          Zd = [],
          Cd = [],
          Ad = [],
          zd = [],
          ld = [],
          od = [],
          md = [],
          Id = [],
          Qd = [],
          kd = [],
          Pd = [],
          nd = [],
          Md = [],
          td = [],
          hd = [],
          Dd = [],
          sx = [],
          jx = [],
          dx = [],
          xx = [],
          fx = [],
          Jx = [],
          Bx = [],
          Gx = [],
          Yx = [],
          Xx = [],
          rx = [],
          Ex = [],
          qx = [],
          Nx = [],
          Kx = [],
          wx = [],
          Lx = [],
          Vx = [],
          Fx = [],
          ix = [],
          Ox = [],
          px = [],
          ux = [],
          gx = [],
          ex = [],
          Rx = [],
          Sx = [],
          bx = [],
          Wx = [],
          cx = [],
          Hx = [],
          vx = [],
          Ux = [],
          Tx = [],
          yx = [],
          Zx = [],
          Cx = [],
          Ax = [],
          zx = [],
          ax = [],
          lx = [],
          ox = [],
          mx = [],
          Ix = [],
          Qx = [],
          kx = [],
          Px = [],
          nx = [],
          Mx = [],
          tx = [],
          hx = [],
          Dx = [],
          sf = [],
          jf = [],
          df = [],
          xf = [],
          ff = [],
          Jf = [],
          Bf = [],
          Gf = [],
          Yf = [],
          Xf = [],
          rf = [],
          Ef = [],
          qf = [],
          Nf = [],
          Kf = [],
          wf = [],
          Lf = [],
          Vf = [],
          Ff = [],
          Of = [],
          pf = [],
          uf = [],
          gf = [],
          ef = [],
          Rf = [],
          Sf = [],
          bf = [],
          Wf = [],
          Hf = [],
          vf = [],
          Uf = [],
          Tf = [],
          yf = [],
          Zf = [],
          Cf = [],
          Af = [],
          zf = [],
          af = [],
          lf = [],
          of = [],
          mf = [],
          If = [],
          Qf = [],
          kf = [],
          Pf = [],
          nf = [],
          Mf = [],
          tf = [],
          hf = [],
          Df = [],
          sJ = [],
          jJ = [],
          dJ = [],
          xJ = [],
          fJ = [],
          JJ = [],
          BJ = [],
          GJ = [],
          YJ = [],
          XJ = [],
          rJ = [],
          EJ = [],
          qJ = [],
          NJ = [],
          KJ = [],
          wJ = [],
          LJ = [],
          VJ = [],
          FJ = [],
          iJ = [],
          OJ = [],
          pJ = [];
        return ss = class extends Wd {
          get diffuseTexture() {
            return (0, fs.b)(this, ds, "f")
          }
          set diffuseTexture(ss) {
            (0, fs.d)(this, ds, ss, "f")
          }
          get ambientTexture() {
            return (0, fs.b)(this, qs, "f")
          }
          set ambientTexture(ss) {
            (0, fs.d)(this, qs, ss, "f")
          }
          get opacityTexture() {
            return (0, fs.b)(this, ws, "f")
          }
          set opacityTexture(ss) {
            (0, fs.d)(this, ws, ss, "f")
          }
          get reflectionTexture() {
            return (0, fs.b)(this, Ss, "f")
          }
          set reflectionTexture(ss) {
            (0, fs.d)(this, Ss, ss, "f")
          }
          get emissiveTexture() {
            return (0, fs.b)(this, bs, "f")
          }
          set emissiveTexture(ss) {
            (0, fs.d)(this, bs, ss, "f")
          }
          get specularTexture() {
            return (0, fs.b)(this, Ws, "f")
          }
          set specularTexture(ss) {
            (0, fs.d)(this, Ws, ss, "f")
          }
          get bumpTexture() {
            return (0, fs.b)(this, cs, "f")
          }
          set bumpTexture(ss) {
            (0, fs.d)(this, cs, ss, "f")
          }
          get lightmapTexture() {
            return (0, fs.b)(this, Hs, "f")
          }
          set lightmapTexture(ss) {
            (0, fs.d)(this, Hs, ss, "f")
          }
          get refractionTexture() {
            return (0, fs.b)(this, Us, "f")
          }
          set refractionTexture(ss) {
            (0, fs.d)(this, Us, ss, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, fs.b)(this, Zs, "f")
          }
          set useAlphaFromDiffuseTexture(ss) {
            (0, fs.d)(this, Zs, ss, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, fs.b)(this, Cs, "f")
          }
          set useEmissiveAsIllumination(ss) {
            (0, fs.d)(this, Cs, ss, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, fs.b)(this, As, "f")
          }
          set linkEmissiveWithDiffuse(ss) {
            (0, fs.d)(this, As, ss, "f")
          }
          get useSpecularOverAlpha() {
            return (0, fs.b)(this, zs, "f")
          }
          set useSpecularOverAlpha(ss) {
            (0, fs.d)(this, zs, ss, "f")
          }
          get useReflectionOverAlpha() {
            return (0, fs.b)(this, as, "f")
          }
          set useReflectionOverAlpha(ss) {
            (0, fs.d)(this, as, ss, "f")
          }
          get disableLighting() {
            return (0, fs.b)(this, ls, "f")
          }
          set disableLighting(ss) {
            (0, fs.d)(this, ls, ss, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, fs.b)(this, os, "f")
          }
          set useObjectSpaceNormalMap(ss) {
            (0, fs.d)(this, os, ss, "f")
          }
          get useParallax() {
            return (0, fs.b)(this, ms, "f")
          }
          set useParallax(ss) {
            (0, fs.d)(this, ms, ss, "f")
          }
          get useParallaxOcclusion() {
            return (0, fs.b)(this, Is, "f")
          }
          set useParallaxOcclusion(ss) {
            (0, fs.d)(this, Is, ss, "f")
          }
          get roughness() {
            return (0, fs.b)(this, Qs, "f")
          }
          set roughness(ss) {
            (0, fs.d)(this, Qs, ss, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, fs.b)(this, ks, "f")
          }
          set useLightmapAsShadowmap(ss) {
            (0, fs.d)(this, ks, ss, "f")
          }
          get diffuseFresnelParameters() {
            return (0, fs.b)(this, Ps, "f")
          }
          set diffuseFresnelParameters(ss) {
            (0, fs.d)(this, Ps, ss, "f")
          }
          get opacityFresnelParameters() {
            return (0, fs.b)(this, ns, "f")
          }
          set opacityFresnelParameters(ss) {
            (0, fs.d)(this, ns, ss, "f")
          }
          get reflectionFresnelParameters() {
            return (0, fs.b)(this, Ms, "f")
          }
          set reflectionFresnelParameters(ss) {
            (0, fs.d)(this, Ms, ss, "f")
          }
          get refractionFresnelParameters() {
            return (0, fs.b)(this, ts, "f")
          }
          set refractionFresnelParameters(ss) {
            (0, fs.d)(this, ts, ss, "f")
          }
          get emissiveFresnelParameters() {
            return (0, fs.b)(this, hs, "f")
          }
          set emissiveFresnelParameters(ss) {
            (0, fs.d)(this, hs, ss, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, fs.b)(this, Ds, "f")
          }
          set useReflectionFresnelFromSpecular(ss) {
            (0, fs.d)(this, Ds, ss, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, fs.b)(this, sj, "f")
          }
          set useGlossinessFromSpecularMapAlpha(ss) {
            (0, fs.d)(this, sj, ss, "f")
          }
          get maxSimultaneousLights() {
            return (0, fs.b)(this, jj, "f")
          }
          set maxSimultaneousLights(ss) {
            (0, fs.d)(this, jj, ss, "f")
          }
          get invertNormalMapX() {
            return (0, fs.b)(this, dj, "f")
          }
          set invertNormalMapX(ss) {
            (0, fs.d)(this, dj, ss, "f")
          }
          get invertNormalMapY() {
            return (0, fs.b)(this, xj, "f")
          }
          set invertNormalMapY(ss) {
            (0, fs.d)(this, xj, ss, "f")
          }
          get twoSidedLighting() {
            return (0, fs.b)(this, fj, "f")
          }
          set twoSidedLighting(ss) {
            (0, fs.d)(this, fj, ss, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, fs.b)(this, Jj, "f")
          }
          set applyDecalMapAfterDetailMap(ss) {
            (0, fs.d)(this, Jj, ss, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(xs, Bs) {
            super(xs, Bs, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), this._diffuseTexture = (0, fs.l)(this, cd, null), ds.set(this, ((0, fs.l)(this, Hd), (0, fs.l)(this, vd, void 0))), this._ambientTexture = ((0, fs.l)(this, Ud), (0, fs.l)(this, Td, null)), qs.set(this, ((0, fs.l)(this, yd), (0, fs.l)(this, Zd, void 0))), this._opacityTexture = ((0, fs.l)(this, Cd), (0, fs.l)(this, Ad, null)), ws.set(this, ((0, fs.l)(this, zd), (0, fs.l)(this, ld, void 0))), this._reflectionTexture = ((0, fs.l)(this, od), (0, fs.l)(this, md, null)), Ss.set(this, ((0, fs.l)(this, Id), (0, fs.l)(this, Qd, void 0))), this._emissiveTexture = ((0, fs.l)(this, kd), (0, fs.l)(this, Pd, null)), bs.set(this, ((0, fs.l)(this, nd), (0, fs.l)(this, Md, void 0))), this._specularTexture = ((0, fs.l)(this, td), (0, fs.l)(this, hd, null)), Ws.set(this, ((0, fs.l)(this, Dd), (0, fs.l)(this, sx, void 0))), this._bumpTexture = ((0, fs.l)(this, jx), (0, fs.l)(this, dx, null)), cs.set(this, ((0, fs.l)(this, xx), (0, fs.l)(this, fx, void 0))), this._lightmapTexture = ((0, fs.l)(this, Jx), (0, fs.l)(this, Bx, null)), Hs.set(this, ((0, fs.l)(this, Gx), (0, fs.l)(this, Yx, void 0))), this._refractionTexture = ((0, fs.l)(this, Xx), (0, fs.l)(this, rx, null)), Us.set(this, ((0, fs.l)(this, Ex), (0, fs.l)(this, qx, void 0))), this.ambientColor = ((0, fs.l)(this, Nx), (0, fs.l)(this, Kx, new Xs.c(0, 0, 0))), this.diffuseColor = ((0, fs.l)(this, wx), (0, fs.l)(this, Lx, new Xs.c(1, 1, 1))), this.specularColor = ((0, fs.l)(this, Vx), (0, fs.l)(this, Fx, new Xs.c(1, 1, 1))), this.emissiveColor = ((0, fs.l)(this, ix), (0, fs.l)(this, Ox, new Xs.c(0, 0, 0))), this.specularPower = ((0, fs.l)(this, px), (0, fs.l)(this, ux, 64)), this._useAlphaFromDiffuseTexture = ((0, fs.l)(this, gx), (0, fs.l)(this, ex, !1)), Zs.set(this, ((0, fs.l)(this, Rx), (0, fs.l)(this, Sx, void 0))), this._useEmissiveAsIllumination = ((0, fs.l)(this, bx), (0, fs.l)(this, Wx, !1)), Cs.set(this, ((0, fs.l)(this, cx), (0, fs.l)(this, Hx, void 0))), this._linkEmissiveWithDiffuse = ((0, fs.l)(this, vx), (0, fs.l)(this, Ux, !1)), As.set(this, ((0, fs.l)(this, Tx), (0, fs.l)(this, yx, void 0))), this._useSpecularOverAlpha = ((0, fs.l)(this, Zx), (0, fs.l)(this, Cx, !1)), zs.set(this, ((0, fs.l)(this, Ax), (0, fs.l)(this, zx, void 0))), this._useReflectionOverAlpha = ((0, fs.l)(this, ax), (0, fs.l)(this, lx, !1)), as.set(this, ((0, fs.l)(this, ox), (0, fs.l)(this, mx, void 0))), this._disableLighting = ((0, fs.l)(this, Ix), (0, fs.l)(this, Qx, !1)), ls.set(this, ((0, fs.l)(this, kx), (0, fs.l)(this, Px, void 0))), this._useObjectSpaceNormalMap = ((0, fs.l)(this, nx), (0, fs.l)(this, Mx, !1)), os.set(this, ((0, fs.l)(this, tx), (0, fs.l)(this, hx, void 0))), this._useParallax = ((0, fs.l)(this, Dx), (0, fs.l)(this, sf, !1)), ms.set(this, ((0, fs.l)(this, jf), (0, fs.l)(this, df, void 0))), this._useParallaxOcclusion = ((0, fs.l)(this, xf), (0, fs.l)(this, ff, !1)), Is.set(this, ((0, fs.l)(this, Jf), (0, fs.l)(this, Bf, void 0))), this.parallaxScaleBias = ((0, fs.l)(this, Gf), (0, fs.l)(this, Yf, .05)), this._roughness = ((0, fs.l)(this, Xf), (0, fs.l)(this, rf, 0)), Qs.set(this, ((0, fs.l)(this, Ef), (0, fs.l)(this, qf, void 0))), this.indexOfRefraction = ((0, fs.l)(this, Nf), (0, fs.l)(this, Kf, .98)), this.invertRefractionY = ((0, fs.l)(this, wf), (0, fs.l)(this, Lf, !0)), this.alphaCutOff = ((0, fs.l)(this, Vf), (0, fs.l)(this, Ff, .4)), this._useLightmapAsShadowmap = ((0, fs.l)(this, Of), (0, fs.l)(this, pf, !1)), ks.set(this, ((0, fs.l)(this, uf), (0, fs.l)(this, gf, void 0))), this._diffuseFresnelParameters = ((0, fs.l)(this, ef), (0, fs.l)(this, Rf, void 0)), Ps.set(this, ((0, fs.l)(this, Sf), (0, fs.l)(this, bf, void 0))), this._opacityFresnelParameters = ((0, fs.l)(this, Wf), (0, fs.l)(this, Hf, void 0)), ns.set(this, ((0, fs.l)(this, vf), (0, fs.l)(this, Uf, void 0))), this._reflectionFresnelParameters = ((0, fs.l)(this, Tf), (0, fs.l)(this, yf, void 0)), Ms.set(this, ((0, fs.l)(this, Zf), (0, fs.l)(this, Cf, void 0))), this._refractionFresnelParameters = ((0, fs.l)(this, Af), (0, fs.l)(this, zf, void 0)), ts.set(this, ((0, fs.l)(this, af), (0, fs.l)(this, lf, void 0))), this._emissiveFresnelParameters = ((0, fs.l)(this, of), (0, fs.l)(this, mf, void 0)), hs.set(this, ((0, fs.l)(this, If), (0, fs.l)(this, Qf, void 0))), this._useReflectionFresnelFromSpecular = ((0, fs.l)(this, kf), (0, fs.l)(this, Pf, !1)), Ds.set(this, ((0, fs.l)(this, nf), (0, fs.l)(this, Mf, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, fs.l)(this, tf), (0, fs.l)(this, hf, !1)), sj.set(this, ((0, fs.l)(this, Df), (0, fs.l)(this, sJ, void 0))), this._maxSimultaneousLights = ((0, fs.l)(this, jJ), (0, fs.l)(this, dJ, 4)), jj.set(this, ((0, fs.l)(this, xJ), (0, fs.l)(this, fJ, void 0))), this._invertNormalMapX = ((0, fs.l)(this, JJ), (0, fs.l)(this, BJ, !1)), dj.set(this, ((0, fs.l)(this, GJ), (0, fs.l)(this, YJ, void 0))), this._invertNormalMapY = ((0, fs.l)(this, XJ), (0, fs.l)(this, rJ, !1)), xj.set(this, ((0, fs.l)(this, EJ), (0, fs.l)(this, qJ, void 0))), this._twoSidedLighting = ((0, fs.l)(this, NJ), (0, fs.l)(this, KJ, !1)), fj.set(this, ((0, fs.l)(this, wJ), (0, fs.l)(this, LJ, void 0))), this._applyDecalMapAfterDetailMap = ((0, fs.l)(this, VJ), (0, fs.l)(this, FJ, !1)), Jj.set(this, ((0, fs.l)(this, iJ), (0, fs.l)(this, OJ, void 0))), this._vertexPullingMetadata = ((0, fs.l)(this, pJ), null), this._renderTargets = new Gs.c(16), this._globalAmbientColor = new Xs.c(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new is.c(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new Es.c, this.getRenderTargetTextures = () => (this._renderTargets.reset(), ss.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), ss.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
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
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === Ks.d.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== Ks.d.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(ds, xs) {
            let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const Bs = xs._drawWrapper;
            if (Bs.effect && this.isFrozen && Bs._wasPreviouslyReady && Bs._wasPreviouslyUsingInstances === fs) return !0;
            xs.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), xs.materialDefines = new Ts(this._eventInfo.defineNames));
            const Gs = this.x_(),
              Ys = xs.materialDefines;
            if (this._isReadyForSubMesh(xs)) return !0;
            const Xs = Gs.IK();
            if (Ys._needNormals = (0, us.fb)(Gs, ds, Ys, !0, this._maxSimultaneousLights, this._disableLighting), !(0, us.e)(Gs, ds, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, us.pb)(Gs, Ys);
            const qs = this.needAlphaBlendingForMesh(ds) && this.x_().useOrderIndependentTransparency;
            if ((0, us.sb)(Gs, Ys, this.canRenderToMRT && !qs), (0, us.qb)(Gs, Ys, qs), Rs.b.PrepareDefines(Xs.currentRenderPassId, ds, Ys), Ys._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ys._needUVs = !1;
              for (let ss = 1; ss <= 6; ++ss) Ys["MAINUV" + ss] = !1;
              if (Gs.texturesEnabled) {
                if (Ys.DIFFUSEDIRECTUV = 0, Ys.BUMPDIRECTUV = 0, Ys.AMBIENTDIRECTUV = 0, Ys.OPACITYDIRECTUV = 0, Ys.EMISSIVEDIRECTUV = 0, Ys.SPECULARDIRECTUV = 0, Ys.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && ss.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, us.jb)(this._diffuseTexture, Ys, "DIFFUSE")
                } else Ys.DIFFUSE = !1;
                if (this._ambientTexture && ss.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, us.jb)(this._ambientTexture, Ys, "AMBIENT")
                } else Ys.AMBIENT = !1;
                if (this._opacityTexture && ss.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, us.jb)(this._opacityTexture, Ys, "OPACITY"), Ys.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else Ys.OPACITY = !1;
                if (this._reflectionTexture && ss.ReflectionTextureEnabled ? (Ys.ROUGHNESS = this._roughness > 0, Ys.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (Ys.ROUGHNESS = !1, Ys.REFLECTIONOVERALPHA = !1), !(0, us.db)(Gs, this._reflectionTexture, Ys)) return !1;
                if (this._emissiveTexture && ss.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, us.jb)(this._emissiveTexture, Ys, "EMISSIVE")
                } else Ys.EMISSIVE = !1;
                if (this._lightmapTexture && ss.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, us.jb)(this._lightmapTexture, Ys, "LIGHTMAP"), Ys.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Ys.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else Ys.LIGHTMAP = !1;
                if (this._specularTexture && ss.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, us.jb)(this._specularTexture, Ys, "SPECULAR"), Ys.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else Ys.SPECULAR = !1;
                if (Gs.IK().getCaps().standardDerivatives && this._bumpTexture && ss.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, us.jb)(this._bumpTexture, Ys, "BUMP"), Ys.PARALLAX = this._useParallax, Ys.PARALLAX_RHS = Gs.useRightHandedSystem, Ys.PARALLAXOCCLUSION = this._useParallaxOcclusion, Ys.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else Ys.BUMP = !1, Ys.PARALLAX = !1, Ys.PARALLAX_RHS = !1, Ys.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && ss.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  Ys._needUVs = !0, Ys.REFRACTION = !0, Ys.REFRACTIONMAP_3D = this._refractionTexture.isCube, Ys.RGBDREFRACTION = this._refractionTexture.isRGBD, Ys.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else Ys.REFRACTION = !1;
                Ys.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else Ys.DIFFUSE = !1, Ys.AMBIENT = !1, Ys.OPACITY = !1, Ys.REFLECTION = !1, Ys.EMISSIVE = !1, Ys.LIGHTMAP = !1, Ys.BUMP = !1, Ys.REFRACTION = !1;
              Ys.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), Ys.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, Ys.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, Ys.SPECULAROVERALPHA = this._useSpecularOverAlpha, Ys.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Ys.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, Ys.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(ds), Ys.TEXTURE_REPETITION_MODE = Xs.version > 1 || Xs.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Ys, this._eventInfo.subMesh = xs, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Ys._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(Ys), Ys.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, Ys.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (Ys._areFresnelDirty && (ss.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (Ys.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, Ys.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, Ys.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, Ys.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, Ys.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, Ys.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, Ys._needNormals = !0, Ys.FRESNEL = !0) : Ys.FRESNEL = !1), Ys.AREALIGHTUSED || Ys.CLUSTLIGHT_BATCH)
              for (let ss = 0; ss < ds.lightSources.length; ss++)
                if (!ds.lightSources[ss]._isReady()) return !1;
            (0, us.mb)(ds, Gs, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(ds), Ys, this._applyDecalMapAfterDetailMap, this._useVertexPulling, xs.getRenderingMesh(), this._isVertexOutputInvariant), (0, us.$)(Gs, Xs, this, Ys, fs, null, xs.getRenderingMesh().hasThinInstances), this._eventInfo.defines = Ys, this._eventInfo.mesh = ds, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, us.Z)(ds, Ys, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let Ks = !1;
            if (Ys.isDirty) {
              const fs = Ys._areLightsDisposed;
              Ys.markAsProcessed();
              const Bs = new Fs.c;
              Ys.REFLECTION && Bs.addFallback(0, "REFLECTION"), Ys.SPECULAR && Bs.addFallback(0, "SPECULAR"), Ys.BUMP && Bs.addFallback(0, "BUMP"), Ys.PARALLAX && Bs.addFallback(1, "PARALLAX"), Ys.PARALLAX_RHS && Bs.addFallback(1, "PARALLAX_RHS"), Ys.PARALLAXOCCLUSION && Bs.addFallback(0, "PARALLAXOCCLUSION"), Ys.SPECULAROVERALPHA && Bs.addFallback(0, "SPECULAROVERALPHA"), Ys.FOG && Bs.addFallback(1, "FOG"), Ys.POINTSIZE && Bs.addFallback(0, "POINTSIZE"), Ys.LOGARITHMICDEPTH && Bs.addFallback(0, "LOGARITHMICDEPTH"), (0, us.K)(Ys, Bs, this._maxSimultaneousLights), Ys.SPECULARTERM && Bs.addFallback(0, "SPECULARTERM"), Ys.DIFFUSEFRESNEL && Bs.addFallback(1, "DIFFUSEFRESNEL"), Ys.OPACITYFRESNEL && Bs.addFallback(2, "OPACITYFRESNEL"), Ys.REFLECTIONFRESNEL && Bs.addFallback(3, "REFLECTIONFRESNEL"), Ys.EMISSIVEFRESNEL && Bs.addFallback(4, "EMISSIVEFRESNEL"), Ys.FRESNEL && Bs.addFallback(4, "FRESNEL"), Ys.MULTIVIEW && Bs.addFallback(0, "MULTIVIEW");
              const qs = [rs.l.PositionKind];
              Ys.NORMAL && qs.push(rs.l.NormalKind), Ys.TANGENT && qs.push(rs.l.TangentKind);
              for (let ss = 1; ss <= 6; ++ss) Ys["UV" + ss] && qs.push(`uv${1===ss?"":ss}`);
              Ys.VERTEXCOLOR && qs.push(rs.l.ColorKind), (0, us.Q)(qs, ds, Ys, Bs), (0, us.S)(qs, Ys), (0, us.W)(qs, ds, Ys), (0, us.M)(qs, ds, Ys);
              let ws = "default";
              const Ls = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                Vs = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, us.zb)(Ls, Vs, !1);
              const is = ["Material", "Scene", "Mesh"],
                gs = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: Ys.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = Bs, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = Ys, this._eventInfo.uniforms = Ls, this._eventInfo.attributes = qs, this._eventInfo.samplers = Vs, this._eventInfo.uniformBuffersNames = is, this._eventInfo.customCode = void 0, this._eventInfo.mesh = ds, this._eventInfo.indexParameters = gs, this._callbackPluginEventGeneric(128, this._eventInfo), Rs.b.AddUniformsAndSamplers(Ls, Vs), Es.c.AddUniforms(Ls), Es.c.AddSamplers(Vs), Ns.e && (Ns.e.PrepareUniforms(Ls, Ys), Ns.e.PrepareSamplers(Vs, Ys)), (0, us.Ab)({
                  uniformsNames: Ls,
                  uniformBuffersNames: is,
                  samplers: Vs,
                  defines: Ys,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, Os.e)(Ls), this._useVertexPulling) {
                const ss = xs.getRenderingMesh(),
                  ds = ss?.geometry;
                ds && (this._vertexPullingMetadata = (0, ps.f)(ds), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, ds) => {
                  Ls.push(`vp_${ds}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const es = {};
              this.customShaderNameResolve && (ws = this.customShaderNameResolve(ws, Ls, is, Vs, Ys, qs, es));
              const Ss = Ys.toString(),
                bs = xs.effect,
                Ws = Gs.IK().createEffect(ws, {
                  attributes: qs,
                  uniformsNames: Ls,
                  uniformBuffersNames: is,
                  samplers: Vs,
                  defines: Ss,
                  fallbacks: Bs,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: gs,
                  processFinalCode: es.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: Ys.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, Xs);
              if (this._eventInfo.customCode = void 0, Ws)
                if (this._onEffectCreatedObservable && (vs.effect = Ws, vs.subMesh = xs, this._onEffectCreatedObservable.notifyObservers(vs)), this.allowShaderHotSwapping && bs && !Ws.isReady()) {
                  if (Ys.markAsUnprocessed(), Ks = this.isFrozen, fs) return Ys._areLightsDisposed = !0, !1
                } else Gs.resetCachedMaterial(), xs.setEffect(Ws, Ys, this._materialContext)
            }
            return !(!xs.effect || !xs.effect.isReady()) && (Ys._renderId = Gs.getRenderId(), Bs._wasPreviouslyReady = !Ks, Bs._wasPreviouslyUsingInstances = fs, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ss = this._uniformBuffer;
            ss.addUniform("diffuseLeftColor", 4), ss.addUniform("diffuseRightColor", 4), ss.addUniform("opacityParts", 4), ss.addUniform("reflectionLeftColor", 4), ss.addUniform("reflectionRightColor", 4), ss.addUniform("refractionLeftColor", 4), ss.addUniform("refractionRightColor", 4), ss.addUniform("emissiveLeftColor", 4), ss.addUniform("emissiveRightColor", 4), ss.addUniform("vDiffuseInfos", 2), ss.addUniform("vAmbientInfos", 2), ss.addUniform("vOpacityInfos", 2), ss.addUniform("vEmissiveInfos", 2), ss.addUniform("vLightmapInfos", 2), ss.addUniform("vSpecularInfos", 2), ss.addUniform("vBumpInfos", 3), ss.addUniform("diffuseMatrix", 16), ss.addUniform("ambientMatrix", 16), ss.addUniform("opacityMatrix", 16), ss.addUniform("emissiveMatrix", 16), ss.addUniform("lightmapMatrix", 16), ss.addUniform("specularMatrix", 16), ss.addUniform("bumpMatrix", 16), ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("pointSize", 1), ss.addUniform("alphaCutOff", 1), ss.addUniform("refractionMatrix", 16), ss.addUniform("vRefractionInfos", 4), ss.addUniform("vRefractionPosition", 3), ss.addUniform("vRefractionSize", 3), ss.addUniform("vSpecularColor", 4), ss.addUniform("vEmissiveColor", 3), ss.addUniform("vDiffuseColor", 4), ss.addUniform("vAmbientColor", 3), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), (0, us.vb)(ss, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(ds, xs, fs) {
            const Bs = this.x_(),
              Gs = fs.materialDefines;
            if (!Gs) return;
            const rs = fs.effect;
            if (!rs) return;
            this._activeEffect = rs, xs.getMeshUniformBuffer().bindToEffect(rs, "Mesh"), xs.transferToEffect(ds), this._uniformBuffer.bindToEffect(rs, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Bs, xs, ds, this.isFrozen), Rs.b.Bind(Bs.IK().currentRenderPassId, this._activeEffect, xs, ds, this);
            const Es = Bs.activeCamera;
            Es ? this._uniformBuffer.updateFloat4("cameraInfo", Es.minZ, Es.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const qs = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", qs[0], qs[1], qs[2], qs[3]), this._eventInfo.subMesh = fs, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Gs.OBJECTSPACE_NORMALMAP && (ds.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Ns = this._mustRebind(Bs, rs, fs, xs.visibility),
              Ks = Bs.IK()._features.needToAlwaysBindUniformBuffers;
            (0, us.i)(xs, rs), this._vertexPullingMetadata && (0, ps.b)(rs, this._vertexPullingMetadata);
            const ws = this._uniformBuffer;
            if (Ns) {
              if (this.bindViewProjection(rs), !ws.useUbo || !this.isFrozen || !ws.isSync || fs._drawWrapper._forceRebindOnNextCall) {
                if (ss.FresnelEnabled && Gs.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (ws.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), ws.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const ss = Xs.k.Color3[0];
                    ss.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), ws.updateColor4("opacityParts", ss, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (ws.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), ws.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (ws.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), ws.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (ws.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), ws.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (Gs.ALPHATEST && ws.updateFloat("alphaCutOff", this.alphaCutOff), Bs.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && (ws.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, us.H)(this._diffuseTexture, ws, "diffuse")), this._ambientTexture && ss.AmbientTextureEnabled && (ws.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, us.H)(this._ambientTexture, ws, "ambient")), this._opacityTexture && ss.OpacityTextureEnabled && (ws.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, us.H)(this._opacityTexture, ws, "opacity")), (0, us.p)(Bs, Gs, ws, Xs.c.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && ss.ReflectionTextureEnabled || ws.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && ss.EmissiveTextureEnabled && (ws.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, us.H)(this._emissiveTexture, ws, "emissive")), this._lightmapTexture && ss.LightmapTextureEnabled && (ws.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, us.H)(this._lightmapTexture, ws, "lightmap")), this._specularTexture && ss.SpecularTextureEnabled && (ws.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, us.H)(this._specularTexture, ws, "specular")), this._bumpTexture && Bs.IK().getCaps().standardDerivatives && ss.BumpTextureEnabled && (ws.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, us.H)(this._bumpTexture, ws, "bump"), Bs._mirroredCameraPosition ? ws.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : ws.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && ss.RefractionTextureEnabled)) {
                  let ss = 1;
                  if (this._refractionTexture.isCube || (ws.Qxs("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (ss = this._refractionTexture.depth)), ws.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, ss, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const ss = this._refractionTexture;
                    ws.updateVector3("vRefractionPosition", ss.boundingBoxPosition), ws.updateVector3("vRefractionSize", ss.boundingBoxSize)
                  }
                }
                this.pointsCloud && ws.updateFloat("pointSize", this.pointSize), ws.updateColor4("vSpecularColor", this.specularColor, this.specularPower), ws.updateColor3("vEmissiveColor", ss.EmissiveTextureEnabled ? this.emissiveColor : Xs.c.BlackReadOnly), ws.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), Bs.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), ws.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              Bs.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && rs.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ss.AmbientTextureEnabled && rs.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ss.OpacityTextureEnabled && rs.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && ss.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? rs.setTexture("reflectionCubeSampler", this._reflectionTexture) : rs.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && ss.EmissiveTextureEnabled && rs.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && ss.LightmapTextureEnabled && rs.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && ss.SpecularTextureEnabled && rs.setTexture("specularSampler", this._specularTexture), this._bumpTexture && Bs.IK().getCaps().standardDerivatives && ss.BumpTextureEnabled && rs.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && ss.RefractionTextureEnabled && (this._refractionTexture.isCube ? rs.setTexture("refractionCubeSampler", this._refractionTexture) : rs.setTexture("refraction2DSampler", this._refractionTexture))), this.x_().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(xs) && this.x_().depthPeelingRenderer.bind(rs), this._eventInfo.subMesh = fs, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, Os.f)(rs, this, Bs), this.bindEyePosition(rs)
            } else Ks && (this._needToBindSceneUbo = !0);
            !Ns && this.isFrozen && !Ks || !Bs.lightsEnabled || this._disableLighting || (0, us.v)(Bs, xs, rs, Gs, this._maxSimultaneousLights), !Ns && this.isFrozen || ((Bs.fogEnabled && xs.applyFog && Bs.fogMode !== Ys.h.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || xs.receiveShadows || Gs.PREPASS || Gs.CLUSTLIGHT_BATCH) && this.bindView(rs), (0, us.l)(Bs, xs, rs), Gs.NUM_MORPH_INFLUENCERS && (0, us.A)(xs, rs), Gs.BAKED_VERTEX_ANIMATION_TEXTURE && xs.bakedVertexAnimationManager?.bind(rs, Gs.INSTANCES), this.useLogarithmicDepth && (0, us.z)(Gs, rs, Bs), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(xs, this._activeEffect, fs), ws.update()
          }
          _canBindRunFollower(ds, xs, fs, Bs, Gs) {
            const Ys = ds.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ss.prototype.isReadyForSubMesh && this.bindForSubMesh === ss.prototype.bindForSubMesh && this._mustRebind === Ls.d.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !xs._features.needToAlwaysBindUniformBuffers && !(Ys && Ys.enabled && Ys.currentRTisSceneRT) && !Rs.b._Configurations[xs.currentRenderPassId] && !Bs.materialDefines?.OBJECTSPACE_NORMALMAP && !fs.skeleton && !Gs._bonesComputationForcedToCPU
          }
          _bindRunFollower(ss, ds, xs, fs) {
            this._activeEffect = fs, ds.getMeshUniformBuffer().bindToEffect(fs, "Mesh"), ds.transferToEffect(ss);
            const Bs = this._uniformBuffer;
            Bs.bindToEffect(fs, "Material");
            const Gs = this._scene.activeCamera;
            Gs ? Bs.updateFloat4("cameraInfo", Gs.minZ, Gs.maxZ, 0, 0) : Bs.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Ys = this.textureRepetitionHexTilingParams;
            Bs.updateFloat4("vTextureRepetitionHexTilingParams", Ys[0], Ys[1], Ys[2], Ys[3]), this._afterBind(ds, fs, xs), Bs.update()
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
          dispose(ss, ds) {
            ds && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, ds)
          }
          clone(ds) {
            let xs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const Bs = gs.b.Clone((() => new ss(ds, this.x_())), this, {
              cloneTexturesOnlyOnce: xs
            });
            return Bs.name = ds, Bs.id = ds, this.stencil.copyTo(Bs.stencil), this._clonePlugins(Bs, fs), Bs
          }
          static Parse(ds, xs, fs) {
            const Bs = gs.b.Parse((() => new ss(ds.name, xs)), ds, xs, fs);
            return ds.stencil && Bs.stencil.parse(ds.stencil, xs, fs), Ks.d._ParsePlugins(ds, Bs, xs, fs), Bs
          }
          static get DiffuseTextureEnabled() {
            return Vs.b.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(ss) {
            Vs.b.DiffuseTextureEnabled = ss
          }
          static get DetailTextureEnabled() {
            return Vs.b.DetailTextureEnabled
          }
          static set DetailTextureEnabled(ss) {
            Vs.b.DetailTextureEnabled = ss
          }
          static get AmbientTextureEnabled() {
            return Vs.b.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(ss) {
            Vs.b.AmbientTextureEnabled = ss
          }
          static get OpacityTextureEnabled() {
            return Vs.b.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(ss) {
            Vs.b.OpacityTextureEnabled = ss
          }
          static get ReflectionTextureEnabled() {
            return Vs.b.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(ss) {
            Vs.b.ReflectionTextureEnabled = ss
          }
          static get EmissiveTextureEnabled() {
            return Vs.b.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(ss) {
            Vs.b.EmissiveTextureEnabled = ss
          }
          static get SpecularTextureEnabled() {
            return Vs.b.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(ss) {
            Vs.b.SpecularTextureEnabled = ss
          }
          static get BumpTextureEnabled() {
            return Vs.b.BumpTextureEnabled
          }
          static set BumpTextureEnabled(ss) {
            Vs.b.BumpTextureEnabled = ss
          }
          static get LightmapTextureEnabled() {
            return Vs.b.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(ss) {
            Vs.b.LightmapTextureEnabled = ss
          }
          static get RefractionTextureEnabled() {
            return Vs.b.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(ss) {
            Vs.b.RefractionTextureEnabled = ss
          }
          static get ColorGradingTextureEnabled() {
            return Vs.b.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(ss) {
            Vs.b.ColorGradingTextureEnabled = ss
          }
          static get FresnelEnabled() {
            return Vs.b.FresnelEnabled
          }
          static set FresnelEnabled(ss) {
            Vs.b.FresnelEnabled = ss
          }
        }, ds = new WeakMap, qs = new WeakMap, ws = new WeakMap, Ss = new WeakMap, bs = new WeakMap, Ws = new WeakMap, cs = new WeakMap, Hs = new WeakMap, Us = new WeakMap, Zs = new WeakMap, Cs = new WeakMap, As = new WeakMap, zs = new WeakMap, as = new WeakMap, ls = new WeakMap, os = new WeakMap, ms = new WeakMap, Is = new WeakMap, Qs = new WeakMap, ks = new WeakMap, Ps = new WeakMap, ns = new WeakMap, Ms = new WeakMap, ts = new WeakMap, hs = new WeakMap, Ds = new WeakMap, sj = new WeakMap, jj = new WeakMap, dj = new WeakMap, xj = new WeakMap, fj = new WeakMap, Jj = new WeakMap, (() => {
          const ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Wd[Symbol.metadata] ?? null) : void 0;
          Bj = [(0, Bs.A)("diffuseTexture")], Gj = [(0, Bs.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Yj = [(0, Bs.A)("ambientTexture")], Xj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], rj = [(0, Bs.A)("opacityTexture")], Ej = [(0, Bs.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], qj = [(0, Bs.A)("reflectionTexture")], Nj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], Kj = [(0, Bs.A)("emissiveTexture")], wj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], Lj = [(0, Bs.A)("specularTexture")], Vj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], Fj = [(0, Bs.A)("bumpTexture")], ij = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], Oj = [(0, Bs.A)("lightmapTexture")], pj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], uj = [(0, Bs.A)("refractionTexture")], gj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], ej = [(0, Bs.p)("ambient")], Rj = [(0, Bs.p)("diffuse")], Sj = [(0, Bs.p)("specular")], bj = [(0, Bs.p)("emissive")], Wj = [(0, Bs.I)()], cj = [(0, Bs.I)("useAlphaFromDiffuseTexture")], Hj = [() => ({
            init(ss) {
              return void 0 === ss && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = ss), ss
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(ss) {
              this._useAlphaFromDiffuseTexture = ss
            }
          })], vj = [(0, Bs.I)("useEmissiveAsIllumination")], Uj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], Tj = [(0, Bs.I)("linkEmissiveWithDiffuse")], yj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], Zj = [(0, Bs.I)("useSpecularOverAlpha")], Cj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], Aj = [(0, Bs.I)("useReflectionOverAlpha")], zj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], aj = [(0, Bs.I)("disableLighting")], lj = [(0, Bs.e)("_markAllSubMeshesAsLightsDirty")], oj = [(0, Bs.I)("useObjectSpaceNormalMap")], mj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], Ij = [(0, Bs.I)("useParallax")], Qj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], kj = [(0, Bs.I)("useParallaxOcclusion")], Pj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], nj = [(0, Bs.I)()], Mj = [(0, Bs.I)("roughness")], tj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], hj = [(0, Bs.I)()], Dj = [(0, Bs.I)()], sd = [(0, Bs.I)()], jd = [(0, Bs.I)("useLightmapAsShadowmap")], dd = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], xd = [(0, Bs.s)("diffuseFresnelParameters")], fd = [(0, Bs.e)("_markAllSubMeshesAsFresnelDirty")], Jd = [(0, Bs.s)("opacityFresnelParameters")], Bd = [(0, Bs.e)("_markAllSubMeshesAsFresnelAndMiscDirty")], Gd = [(0, Bs.s)("reflectionFresnelParameters")], Yd = [(0, Bs.e)("_markAllSubMeshesAsFresnelDirty")], Xd = [(0, Bs.s)("refractionFresnelParameters")], rd = [(0, Bs.e)("_markAllSubMeshesAsFresnelDirty")], Ed = [(0, Bs.s)("emissiveFresnelParameters")], qd = [(0, Bs.e)("_markAllSubMeshesAsFresnelDirty")], Nd = [(0, Bs.I)("useReflectionFresnelFromSpecular")], Kd = [(0, Bs.e)("_markAllSubMeshesAsFresnelDirty")], wd = [(0, Bs.I)("useGlossinessFromSpecularMapAlpha")], Ld = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], Vd = [(0, Bs.I)("maxSimultaneousLights")], Fd = [(0, Bs.e)("_markAllSubMeshesAsLightsDirty")], Od = [(0, Bs.I)("invertNormalMapX")], pd = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], ud = [(0, Bs.I)("invertNormalMapY")], gd = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], ed = [(0, Bs.I)("twoSidedLighting")], Rd = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], Sd = [(0, Bs.I)("applyDecalMapAfterDetailMap")], bd = [(0, Bs.e)("_markAllSubMeshesAsMiscDirty")], (0, fs.h)(ss, null, Gj, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseTexture" in ss,
              get: ss => ss.diffuseTexture,
              set: (ss, ds) => {
                ss.diffuseTexture = ds
              }
            },
            metadata: ds
          }, vd, Ud), (0, fs.h)(ss, null, Xj, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientTexture" in ss,
              get: ss => ss.ambientTexture,
              set: (ss, ds) => {
                ss.ambientTexture = ds
              }
            },
            metadata: ds
          }, Zd, Cd), (0, fs.h)(ss, null, Ej, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "opacityTexture" in ss,
              get: ss => ss.opacityTexture,
              set: (ss, ds) => {
                ss.opacityTexture = ds
              }
            },
            metadata: ds
          }, ld, od), (0, fs.h)(ss, null, Nj, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "reflectionTexture" in ss,
              get: ss => ss.reflectionTexture,
              set: (ss, ds) => {
                ss.reflectionTexture = ds
              }
            },
            metadata: ds
          }, Qd, kd), (0, fs.h)(ss, null, wj, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveTexture" in ss,
              get: ss => ss.emissiveTexture,
              set: (ss, ds) => {
                ss.emissiveTexture = ds
              }
            },
            metadata: ds
          }, Md, td), (0, fs.h)(ss, null, Vj, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularTexture" in ss,
              get: ss => ss.specularTexture,
              set: (ss, ds) => {
                ss.specularTexture = ds
              }
            },
            metadata: ds
          }, sx, jx), (0, fs.h)(ss, null, ij, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "bumpTexture" in ss,
              get: ss => ss.bumpTexture,
              set: (ss, ds) => {
                ss.bumpTexture = ds
              }
            },
            metadata: ds
          }, fx, Jx), (0, fs.h)(ss, null, pj, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "lightmapTexture" in ss,
              get: ss => ss.lightmapTexture,
              set: (ss, ds) => {
                ss.lightmapTexture = ds
              }
            },
            metadata: ds
          }, Yx, Xx), (0, fs.h)(ss, null, gj, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "refractionTexture" in ss,
              get: ss => ss.refractionTexture,
              set: (ss, ds) => {
                ss.refractionTexture = ds
              }
            },
            metadata: ds
          }, qx, Nx), (0, fs.h)(ss, null, Hj, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAlphaFromDiffuseTexture" in ss,
              get: ss => ss.useAlphaFromDiffuseTexture,
              set: (ss, ds) => {
                ss.useAlphaFromDiffuseTexture = ds
              }
            },
            metadata: ds
          }, Sx, bx), (0, fs.h)(ss, null, Uj, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ss => "useEmissiveAsIllumination" in ss,
              get: ss => ss.useEmissiveAsIllumination,
              set: (ss, ds) => {
                ss.useEmissiveAsIllumination = ds
              }
            },
            metadata: ds
          }, Hx, vx), (0, fs.h)(ss, null, yj, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ss => "linkEmissiveWithDiffuse" in ss,
              get: ss => ss.linkEmissiveWithDiffuse,
              set: (ss, ds) => {
                ss.linkEmissiveWithDiffuse = ds
              }
            },
            metadata: ds
          }, yx, Zx), (0, fs.h)(ss, null, Cj, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useSpecularOverAlpha" in ss,
              get: ss => ss.useSpecularOverAlpha,
              set: (ss, ds) => {
                ss.useSpecularOverAlpha = ds
              }
            },
            metadata: ds
          }, zx, ax), (0, fs.h)(ss, null, zj, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useReflectionOverAlpha" in ss,
              get: ss => ss.useReflectionOverAlpha,
              set: (ss, ds) => {
                ss.useReflectionOverAlpha = ds
              }
            },
            metadata: ds
          }, mx, Ix), (0, fs.h)(ss, null, lj, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "disableLighting" in ss,
              get: ss => ss.disableLighting,
              set: (ss, ds) => {
                ss.disableLighting = ds
              }
            },
            metadata: ds
          }, Px, nx), (0, fs.h)(ss, null, mj, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useObjectSpaceNormalMap" in ss,
              get: ss => ss.useObjectSpaceNormalMap,
              set: (ss, ds) => {
                ss.useObjectSpaceNormalMap = ds
              }
            },
            metadata: ds
          }, hx, Dx), (0, fs.h)(ss, null, Qj, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallax" in ss,
              get: ss => ss.useParallax,
              set: (ss, ds) => {
                ss.useParallax = ds
              }
            },
            metadata: ds
          }, df, xf), (0, fs.h)(ss, null, Pj, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallaxOcclusion" in ss,
              get: ss => ss.useParallaxOcclusion,
              set: (ss, ds) => {
                ss.useParallaxOcclusion = ds
              }
            },
            metadata: ds
          }, Bf, Gf), (0, fs.h)(ss, null, tj, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "roughness" in ss,
              get: ss => ss.roughness,
              set: (ss, ds) => {
                ss.roughness = ds
              }
            },
            metadata: ds
          }, qf, Nf), (0, fs.h)(ss, null, dd, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useLightmapAsShadowmap" in ss,
              get: ss => ss.useLightmapAsShadowmap,
              set: (ss, ds) => {
                ss.useLightmapAsShadowmap = ds
              }
            },
            metadata: ds
          }, gf, ef), (0, fs.h)(ss, null, fd, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseFresnelParameters" in ss,
              get: ss => ss.diffuseFresnelParameters,
              set: (ss, ds) => {
                ss.diffuseFresnelParameters = ds
              }
            },
            metadata: ds
          }, bf, Wf), (0, fs.h)(ss, null, Bd, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "opacityFresnelParameters" in ss,
              get: ss => ss.opacityFresnelParameters,
              set: (ss, ds) => {
                ss.opacityFresnelParameters = ds
              }
            },
            metadata: ds
          }, Uf, Tf), (0, fs.h)(ss, null, Yd, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "reflectionFresnelParameters" in ss,
              get: ss => ss.reflectionFresnelParameters,
              set: (ss, ds) => {
                ss.reflectionFresnelParameters = ds
              }
            },
            metadata: ds
          }, Cf, Af), (0, fs.h)(ss, null, rd, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "refractionFresnelParameters" in ss,
              get: ss => ss.refractionFresnelParameters,
              set: (ss, ds) => {
                ss.refractionFresnelParameters = ds
              }
            },
            metadata: ds
          }, lf, of), (0, fs.h)(ss, null, qd, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveFresnelParameters" in ss,
              get: ss => ss.emissiveFresnelParameters,
              set: (ss, ds) => {
                ss.emissiveFresnelParameters = ds
              }
            },
            metadata: ds
          }, Qf, kf), (0, fs.h)(ss, null, Kd, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ss => "useReflectionFresnelFromSpecular" in ss,
              get: ss => ss.useReflectionFresnelFromSpecular,
              set: (ss, ds) => {
                ss.useReflectionFresnelFromSpecular = ds
              }
            },
            metadata: ds
          }, Mf, tf), (0, fs.h)(ss, null, Ld, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useGlossinessFromSpecularMapAlpha" in ss,
              get: ss => ss.useGlossinessFromSpecularMapAlpha,
              set: (ss, ds) => {
                ss.useGlossinessFromSpecularMapAlpha = ds
              }
            },
            metadata: ds
          }, sJ, jJ), (0, fs.h)(ss, null, Fd, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "maxSimultaneousLights" in ss,
              get: ss => ss.maxSimultaneousLights,
              set: (ss, ds) => {
                ss.maxSimultaneousLights = ds
              }
            },
            metadata: ds
          }, fJ, JJ), (0, fs.h)(ss, null, pd, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapX" in ss,
              get: ss => ss.invertNormalMapX,
              set: (ss, ds) => {
                ss.invertNormalMapX = ds
              }
            },
            metadata: ds
          }, YJ, XJ), (0, fs.h)(ss, null, gd, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapY" in ss,
              get: ss => ss.invertNormalMapY,
              set: (ss, ds) => {
                ss.invertNormalMapY = ds
              }
            },
            metadata: ds
          }, qJ, NJ), (0, fs.h)(ss, null, Rd, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "twoSidedLighting" in ss,
              get: ss => ss.twoSidedLighting,
              set: (ss, ds) => {
                ss.twoSidedLighting = ds
              }
            },
            metadata: ds
          }, LJ, VJ), (0, fs.h)(ss, null, bd, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyDecalMapAfterDetailMap" in ss,
              get: ss => ss.applyDecalMapAfterDetailMap,
              set: (ss, ds) => {
                ss.applyDecalMapAfterDetailMap = ds
              }
            },
            metadata: ds
          }, OJ, pJ), (0, fs.h)(null, null, Bj, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_diffuseTexture" in ss,
              get: ss => ss._diffuseTexture,
              set: (ss, ds) => {
                ss._diffuseTexture = ds
              }
            },
            metadata: ds
          }, cd, Hd), (0, fs.h)(null, null, Yj, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ambientTexture" in ss,
              get: ss => ss._ambientTexture,
              set: (ss, ds) => {
                ss._ambientTexture = ds
              }
            },
            metadata: ds
          }, Td, yd), (0, fs.h)(null, null, rj, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_opacityTexture" in ss,
              get: ss => ss._opacityTexture,
              set: (ss, ds) => {
                ss._opacityTexture = ds
              }
            },
            metadata: ds
          }, Ad, zd), (0, fs.h)(null, null, qj, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_reflectionTexture" in ss,
              get: ss => ss._reflectionTexture,
              set: (ss, ds) => {
                ss._reflectionTexture = ds
              }
            },
            metadata: ds
          }, md, Id), (0, fs.h)(null, null, Kj, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_emissiveTexture" in ss,
              get: ss => ss._emissiveTexture,
              set: (ss, ds) => {
                ss._emissiveTexture = ds
              }
            },
            metadata: ds
          }, Pd, nd), (0, fs.h)(null, null, Lj, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_specularTexture" in ss,
              get: ss => ss._specularTexture,
              set: (ss, ds) => {
                ss._specularTexture = ds
              }
            },
            metadata: ds
          }, hd, Dd), (0, fs.h)(null, null, Fj, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_bumpTexture" in ss,
              get: ss => ss._bumpTexture,
              set: (ss, ds) => {
                ss._bumpTexture = ds
              }
            },
            metadata: ds
          }, dx, xx), (0, fs.h)(null, null, Oj, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_lightmapTexture" in ss,
              get: ss => ss._lightmapTexture,
              set: (ss, ds) => {
                ss._lightmapTexture = ds
              }
            },
            metadata: ds
          }, Bx, Gx), (0, fs.h)(null, null, uj, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_refractionTexture" in ss,
              get: ss => ss._refractionTexture,
              set: (ss, ds) => {
                ss._refractionTexture = ds
              }
            },
            metadata: ds
          }, rx, Ex), (0, fs.h)(null, null, ej, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientColor" in ss,
              get: ss => ss.ambientColor,
              set: (ss, ds) => {
                ss.ambientColor = ds
              }
            },
            metadata: ds
          }, Kx, wx), (0, fs.h)(null, null, Rj, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseColor" in ss,
              get: ss => ss.diffuseColor,
              set: (ss, ds) => {
                ss.diffuseColor = ds
              }
            },
            metadata: ds
          }, Lx, Vx), (0, fs.h)(null, null, Sj, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColor" in ss,
              get: ss => ss.specularColor,
              set: (ss, ds) => {
                ss.specularColor = ds
              }
            },
            metadata: ds
          }, Fx, ix), (0, fs.h)(null, null, bj, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveColor" in ss,
              get: ss => ss.emissiveColor,
              set: (ss, ds) => {
                ss.emissiveColor = ds
              }
            },
            metadata: ds
          }, Ox, px), (0, fs.h)(null, null, Wj, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularPower" in ss,
              get: ss => ss.specularPower,
              set: (ss, ds) => {
                ss.specularPower = ds
              }
            },
            metadata: ds
          }, ux, gx), (0, fs.h)(null, null, cj, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useAlphaFromDiffuseTexture" in ss,
              get: ss => ss._useAlphaFromDiffuseTexture,
              set: (ss, ds) => {
                ss._useAlphaFromDiffuseTexture = ds
              }
            },
            metadata: ds
          }, ex, Rx), (0, fs.h)(null, null, vj, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useEmissiveAsIllumination" in ss,
              get: ss => ss._useEmissiveAsIllumination,
              set: (ss, ds) => {
                ss._useEmissiveAsIllumination = ds
              }
            },
            metadata: ds
          }, Wx, cx), (0, fs.h)(null, null, Tj, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ss => "_linkEmissiveWithDiffuse" in ss,
              get: ss => ss._linkEmissiveWithDiffuse,
              set: (ss, ds) => {
                ss._linkEmissiveWithDiffuse = ds
              }
            },
            metadata: ds
          }, Ux, Tx), (0, fs.h)(null, null, Zj, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useSpecularOverAlpha" in ss,
              get: ss => ss._useSpecularOverAlpha,
              set: (ss, ds) => {
                ss._useSpecularOverAlpha = ds
              }
            },
            metadata: ds
          }, Cx, Ax), (0, fs.h)(null, null, Aj, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useReflectionOverAlpha" in ss,
              get: ss => ss._useReflectionOverAlpha,
              set: (ss, ds) => {
                ss._useReflectionOverAlpha = ds
              }
            },
            metadata: ds
          }, lx, ox), (0, fs.h)(null, null, aj, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "_disableLighting" in ss,
              get: ss => ss._disableLighting,
              set: (ss, ds) => {
                ss._disableLighting = ds
              }
            },
            metadata: ds
          }, Qx, kx), (0, fs.h)(null, null, oj, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useObjectSpaceNormalMap" in ss,
              get: ss => ss._useObjectSpaceNormalMap,
              set: (ss, ds) => {
                ss._useObjectSpaceNormalMap = ds
              }
            },
            metadata: ds
          }, Mx, tx), (0, fs.h)(null, null, Ij, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useParallax" in ss,
              get: ss => ss._useParallax,
              set: (ss, ds) => {
                ss._useParallax = ds
              }
            },
            metadata: ds
          }, sf, jf), (0, fs.h)(null, null, kj, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useParallaxOcclusion" in ss,
              get: ss => ss._useParallaxOcclusion,
              set: (ss, ds) => {
                ss._useParallaxOcclusion = ds
              }
            },
            metadata: ds
          }, ff, Jf), (0, fs.h)(null, null, nj, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ss => "parallaxScaleBias" in ss,
              get: ss => ss.parallaxScaleBias,
              set: (ss, ds) => {
                ss.parallaxScaleBias = ds
              }
            },
            metadata: ds
          }, Yf, Xf), (0, fs.h)(null, null, Mj, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "_roughness" in ss,
              get: ss => ss._roughness,
              set: (ss, ds) => {
                ss._roughness = ds
              }
            },
            metadata: ds
          }, rf, Ef), (0, fs.h)(null, null, hj, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: ss => "indexOfRefraction" in ss,
              get: ss => ss.indexOfRefraction,
              set: (ss, ds) => {
                ss.indexOfRefraction = ds
              }
            },
            metadata: ds
          }, Kf, wf), (0, fs.h)(null, null, Dj, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertRefractionY" in ss,
              get: ss => ss.invertRefractionY,
              set: (ss, ds) => {
                ss.invertRefractionY = ds
              }
            },
            metadata: ds
          }, Lf, Vf), (0, fs.h)(null, null, sd, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaCutOff" in ss,
              get: ss => ss.alphaCutOff,
              set: (ss, ds) => {
                ss.alphaCutOff = ds
              }
            },
            metadata: ds
          }, Ff, Of), (0, fs.h)(null, null, jd, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useLightmapAsShadowmap" in ss,
              get: ss => ss._useLightmapAsShadowmap,
              set: (ss, ds) => {
                ss._useLightmapAsShadowmap = ds
              }
            },
            metadata: ds
          }, pf, uf), (0, fs.h)(null, null, xd, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_diffuseFresnelParameters" in ss,
              get: ss => ss._diffuseFresnelParameters,
              set: (ss, ds) => {
                ss._diffuseFresnelParameters = ds
              }
            },
            metadata: ds
          }, Rf, Sf), (0, fs.h)(null, null, Jd, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_opacityFresnelParameters" in ss,
              get: ss => ss._opacityFresnelParameters,
              set: (ss, ds) => {
                ss._opacityFresnelParameters = ds
              }
            },
            metadata: ds
          }, Hf, vf), (0, fs.h)(null, null, Gd, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_reflectionFresnelParameters" in ss,
              get: ss => ss._reflectionFresnelParameters,
              set: (ss, ds) => {
                ss._reflectionFresnelParameters = ds
              }
            },
            metadata: ds
          }, yf, Zf), (0, fs.h)(null, null, Xd, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_refractionFresnelParameters" in ss,
              get: ss => ss._refractionFresnelParameters,
              set: (ss, ds) => {
                ss._refractionFresnelParameters = ds
              }
            },
            metadata: ds
          }, zf, af), (0, fs.h)(null, null, Ed, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_emissiveFresnelParameters" in ss,
              get: ss => ss._emissiveFresnelParameters,
              set: (ss, ds) => {
                ss._emissiveFresnelParameters = ds
              }
            },
            metadata: ds
          }, mf, If), (0, fs.h)(null, null, Nd, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useReflectionFresnelFromSpecular" in ss,
              get: ss => ss._useReflectionFresnelFromSpecular,
              set: (ss, ds) => {
                ss._useReflectionFresnelFromSpecular = ds
              }
            },
            metadata: ds
          }, Pf, nf), (0, fs.h)(null, null, wd, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useGlossinessFromSpecularMapAlpha" in ss,
              get: ss => ss._useGlossinessFromSpecularMapAlpha,
              set: (ss, ds) => {
                ss._useGlossinessFromSpecularMapAlpha = ds
              }
            },
            metadata: ds
          }, hf, Df), (0, fs.h)(null, null, Vd, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "_maxSimultaneousLights" in ss,
              get: ss => ss._maxSimultaneousLights,
              set: (ss, ds) => {
                ss._maxSimultaneousLights = ds
              }
            },
            metadata: ds
          }, dJ, xJ), (0, fs.h)(null, null, Od, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "_invertNormalMapX" in ss,
              get: ss => ss._invertNormalMapX,
              set: (ss, ds) => {
                ss._invertNormalMapX = ds
              }
            },
            metadata: ds
          }, BJ, GJ), (0, fs.h)(null, null, ud, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "_invertNormalMapY" in ss,
              get: ss => ss._invertNormalMapY,
              set: (ss, ds) => {
                ss._invertNormalMapY = ds
              }
            },
            metadata: ds
          }, rJ, EJ), (0, fs.h)(null, null, ed, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "_twoSidedLighting" in ss,
              get: ss => ss._twoSidedLighting,
              set: (ss, ds) => {
                ss._twoSidedLighting = ds
              }
            },
            metadata: ds
          }, KJ, wJ), (0, fs.h)(null, null, Sd, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_applyDecalMapAfterDetailMap" in ss,
              get: ss => ss._applyDecalMapAfterDetailMap,
              set: (ss, ds) => {
                ss._applyDecalMapAfterDetailMap = ds
              }
            },
            metadata: ds
          }, FJ, iJ), ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ds
          })
        })(), ss.ForceGLSL = !1, ss._ShaderLoader = new es.c((() => [Promise.all([xs.e(670), xs.e(669)]).then((() => xs(56765))), Promise.all([xs.e(675), xs.e(671), xs.e(684), xs.e(674)]).then((() => xs(56942)))]), (() => [Promise.all([xs.e(691), xs.e(686)]).then((() => xs(57092))), Promise.all([xs.e(692), xs.e(702), xs.e(688)]).then((() => xs(57285)))])), ss
      })(),
      Cs = !1;

    function As() {
      Cs || (Cs = !0, (0, Ns.h)(), (0, cs.e)("BABYLON.StandardMaterial", Zs), Ys.h.DefaultMaterialFactory = ss => new Zs("default material", ss))
    }
    Object.getOwnPropertyDescriptor(Zs.prototype, "decalMap") || Object.defineProperty(Zs.prototype, "decalMap", (0, Hs.f)("StandardMaterial", "decalMap"))
  },
  44120: (ss, ds, xs) => {
    function fs(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    xs.d(ds, {
      e: () => fs
    })
  },
  44108: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor(ss, ds) {
        this._webGL = {
          load: ss,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: ds,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(ss) {
        const ds = 1 === ss ? this._webGPU : this._webGL;
        return ds.loaded ? void 0 : async () => {
          await this._loadAsync(ds)
        }
      }
      async _loadAsync(ss) {
        if (ss.loaded) return;
        let ds = ss.loadPromise;
        const xs = null === ds;
        xs && (ds = Promise.all(ss.load()), ss.loadPromise = ds);
        let fs = !1;
        try {
          await ds, fs = !0
        } finally {
          xs && this._completeLoad(ss, fs)
        }
      }
      _completeLoad(ss, ds) {
        ss.loaded = ds, ss.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);