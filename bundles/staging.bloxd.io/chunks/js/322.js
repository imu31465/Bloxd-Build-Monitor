export const id = 322;
export const ids = [322];
export const modules = {
  43940: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(43596);

    function os(ss) {
      return class extends ss {
        constructor() {
          super(...arguments);
          const ss = new.target;
          if (!ss[Symbol.metadata]) {
            const Cs = Object.getPrototypeOf(ss)?.[Symbol.metadata];
            ss[Symbol.metadata] = Cs ? Object.create(Cs) : {}
          }
          const Cs = (0, ks.c)(ss[Symbol.metadata]);
          Cs._imageProcessingConfiguration || (Cs._imageProcessingConfiguration = {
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
          ss !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !ss && this.JY ? this._imageProcessingConfiguration = this.JY().imageProcessingConfiguration : ss && (this._imageProcessingConfiguration = ss), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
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
  43834: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      d: () => os
    });
    var ks = ts(43838);

    function os(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class Es extends ks.e {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  43905: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => xs
    });
    var ks = ts(43585),
      os = ts(43845),
      Es = ts(43588),
      Ps = ts(43886),
      Os = ts(43838),
      zs = ts(43908),
      hs = ts(43881);
    class ps extends Os.e {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let xs = (() => {
      var ss, Cs, ts, Os;
      let xs, Ds, qs, fs, Hs, Ts, Ms = zs.b,
        ws = [],
        Xs = [],
        As = [],
        Ss = [],
        us = [],
        ns = [],
        vs = [],
        ls = [],
        Vs = [],
        Gs = [],
        as = [],
        Fs = [];
      return ss = class extends Ms {
        get texture() {
          return (0, ks.d)(this, Cs, "f")
        }
        set texture(ss) {
          (0, ks.e)(this, Cs, ss, "f")
        }
        get normalBlendMethod() {
          return (0, ks.d)(this, ts, "f")
        }
        set normalBlendMethod(ss) {
          (0, ks.e)(this, ts, ss, "f")
        }
        get isEnabled() {
          return (0, ks.d)(this, Os, "f")
        }
        set isEnabled(ss) {
          (0, ks.e)(this, Os, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ss) {
          let Es = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "DetailMap", 140, new ps, Es), this._texture = null, Cs.set(this, (0, ks.k)(this, ws, void 0)), this.diffuseBlendLevel = ((0, ks.k)(this, Xs), (0, ks.k)(this, As, 1)), this.roughnessBlendLevel = ((0, ks.k)(this, Ss), (0, ks.k)(this, us, 1)), this.bumpLevel = ((0, ks.k)(this, ns), (0, ks.k)(this, vs, 1)), this._normalBlendMethod = ((0, ks.k)(this, ls), os.e.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), ts.set(this, (0, ks.k)(this, Vs, void 0)), this._isEnabled = ((0, ks.k)(this, Gs), !1), Os.set(this, (0, ks.k)(this, as, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ks.k)(this, Fs), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, Cs, ts) {
          return !this._isEnabled || !(ss._areTexturesDirty && Cs.texturesEnabled && ts.getCaps().standardDerivatives && this._texture && Ps.e.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(ss, Cs) {
          if (this._isEnabled) {
            ss.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const ts = Cs.zH();
            ss._areTexturesDirty && (ts.getCaps().standardDerivatives && this._texture && Ps.e.DetailTextureEnabled && this._isEnabled ? ((0, hs.T)(this._texture, ss, "DETAIL"), ss.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : ss.DETAIL = !1)
          } else ss.DETAIL = !1
        }
        bindForSubMesh(ss, Cs) {
          if (!this._isEnabled) return;
          const ts = this._material.isFrozen;
          ss.useUbo && ts && ss.isSync || this._texture && Ps.e.DetailTextureEnabled && (ss.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, hs.s)(this._texture, ss, "detail")), Cs.texturesEnabled && this._texture && Ps.e.DetailTextureEnabled && ss.setTexture("detailSampler", this._texture)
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
      }, Cs = new WeakMap, ts = new WeakMap, Os = new WeakMap, (() => {
        const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ms[Symbol.metadata] ?? null) : void 0;
        xs = [(0, Es.t)("detailTexture"), (0, Es.c)("_markAllSubMeshesAsTexturesDirty")], Ds = [(0, Es.C)()], qs = [(0, Es.C)()], fs = [(0, Es.C)()], Hs = [(0, Es.C)(), (0, Es.c)("_markAllSubMeshesAsTexturesDirty")], Ts = [(0, Es.C)(), (0, Es.c)("_markAllSubMeshesAsTexturesDirty")], (0, ks.h)(ss, null, xs, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Cs) => {
              ss.texture = Cs
            }
          },
          metadata: Cs
        }, ws, Xs), (0, ks.h)(ss, null, Hs, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: ss => "normalBlendMethod" in ss,
            get: ss => ss.normalBlendMethod,
            set: (ss, Cs) => {
              ss.normalBlendMethod = Cs
            }
          },
          metadata: Cs
        }, Vs, Gs), (0, ks.h)(ss, null, Ts, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Cs) => {
              ss.isEnabled = Cs
            }
          },
          metadata: Cs
        }, as, Fs), (0, ks.h)(null, null, Ds, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffuseBlendLevel" in ss,
            get: ss => ss.diffuseBlendLevel,
            set: (ss, Cs) => {
              ss.diffuseBlendLevel = Cs
            }
          },
          metadata: Cs
        }, As, Ss), (0, ks.h)(null, null, qs, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughnessBlendLevel" in ss,
            get: ss => ss.roughnessBlendLevel,
            set: (ss, Cs) => {
              ss.roughnessBlendLevel = Cs
            }
          },
          metadata: Cs
        }, us, ns), (0, ks.h)(null, null, fs, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpLevel" in ss,
            get: ss => ss.bumpLevel,
            set: (ss, Cs) => {
              ss.bumpLevel = Cs
            }
          },
          metadata: Cs
        }, vs, ls), Cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cs
        })
      })(), ss
    })()
  },
  43838: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      constructor(ss) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = ss, ss)
          for (const Cs in ss) Object.prototype.hasOwnProperty.call(ss, Cs) && this._setDefaultValue(Cs)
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
        for (let Cs = 0; Cs < this._keys.length; Cs++) {
          const ts = this._keys[Cs];
          if (this[ts] !== ss[ts]) return !1
        }
        return !0
      }
      cloneTo(ss) {
        this._keys.length !== ss._keys.length && (ss._keys = this._keys.slice(0));
        for (let Cs = 0; Cs < this._keys.length; Cs++) {
          const ts = this._keys[Cs];
          ss[ts] = this[ts]
        }
      }
      reset() {
        for (const ss of this._keys) this._setDefaultValue(ss)
      }
      _setDefaultValue(ss) {
        const Cs = this._externalProperties?.[ss]?.type ?? typeof this[ss],
          ts = this._externalProperties?.[ss]?.default;
        switch (Cs) {
          case "number":
            this[ss] = ts ?? 0;
            break;
          case "string":
            this[ss] = ts ?? "";
            break;
          default:
            this[ss] = ts ?? !1
        }
      }
      toString() {
        let ss = "";
        for (let Cs = 0; Cs < this._keys.length; Cs++) {
          const ts = this._keys[Cs],
            ks = this[ts];
          switch (typeof ks) {
            case "number":
            case "string":
              ss += "#define " + ts + " " + ks + "\n";
              break;
            default:
              ks && (ss += "#define " + ts + "\n")
          }
        }
        return ss
      }
    }
  },
  43929: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os,
      h: () => Ps,
      l: () => Es
    });
    var ks, os = ts(40170);

    function Es(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const ks = Cs(ss);
      if (!Number.isInteger(ks) || ks < 0 || ks > ts) throw new Error(`Invalid geometry object ID ${ks} for mesh "${ss.name}". Object IDs must be integers between 0 and 0x${ts.toString(16).toUpperCase()}.`);
      return ks
    }

    function Ps(ss, Cs) {
      const ts = Cs(ss);
      if (!Number.isInteger(ts) || ts < 0 || ts > 255 || 0 !== ts && 0 === (63 & ts)) throw new Error(`Invalid geometry mesh-blending tag ${ts} for mesh "${ss.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return ts
    }! function(ss) {
      ss[ss.Zero = 0] = "Zero", ss[ss.One = 1] = "One", ss[ss.MaxViewZ = 2] = "MaxViewZ", ss[ss.NoClear = 3] = "NoClear"
    }(ks || (ks = {}));
    class Os {
      static CreateConfiguration(ss) {
        return Os._Configurations[ss] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: os.b.Zero(),
          currentViewProjection: os.b.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, Os._Configurations[ss]
      }
      static DeleteConfiguration(ss) {
        delete Os._Configurations[ss]
      }
      static GetConfiguration(ss) {
        return Os._Configurations[ss]
      }
      static _PrepareConfiguration(ss, Cs, ts) {
        const ks = Os._Configurations[ss];
        ks._attachments = Cs, ks._colorAttachments = ts, ks._mrtCount = Cs.length;
        let os = "#define PREPASS\n";
        for (const Es of Os.GeometryTextureDescriptions) {
          const ss = ks.defines[Es.defineIndex];
          void 0 !== ss && (os += `#define ${Es.define}\n#define ${Es.defineIndex} ${ss}\n`)
        }
        ks.objectIdIsRedFormat && (os += "#define PREPASS_OBJECT_ID_R8\n"), ks._defines = os + `#define SCENE_MRT_COUNT ${Cs.length}\n`
      }
      static _PrepareStringDefines(ss, Cs) {
        const ts = Os._Configurations[ss];
        return !!ts?._defines && (Cs.push(ts._defines), !0)
      }
      static _BindAttachmentsForEffect(ss, Cs) {
        const ts = Os._Configurations[ss.currentRenderPassId];
        return !ts?._attachments || (ss.bindAttachments(Cs._multiTarget ? ts._attachments : ts._colorAttachments), Cs._multiTarget || void 0 !== ts.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(ss) {
        const Cs = Os._Configurations[ss.currentRenderPassId];
        Cs?._colorAttachments && ss.bindAttachments(Cs._colorAttachments)
      }
      static _BindColorAttachments(ss) {
        const Cs = Os._Configurations[ss.currentRenderPassId];
        return !Cs?._colorAttachments || (ss.bindAttachments(Cs._colorAttachments), void 0 !== Cs.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(ss) {
        const Cs = Os._Configurations[ss.currentRenderPassId];
        return !Cs?._colorAttachments || void 0 !== Cs.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(ss, Cs) {
        const ts = Os._Configurations[ss.currentRenderPassId];
        if (!ts) return;
        const ks = ss.getAlphaMode(),
          os = void 0 === ts.defines.PREPASS_COLOR_INDEX || 2 === ks || 1 === ks || 17 === ks;
        Cs.setFloat("geometryZeroAlphaDiscard", os ? 1 : 0)
      }
      static AddUniformsAndSamplers(ss, Cs) {
        ss.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(ss, Cs) {
        for (const ts of Cs)
          if (ts.sK)
            for (const Cs of ts.sK) Cs._removeDrawWrapper(ss)
      }
      static PrepareDefines(ss, Cs, ts) {
        if (!ts._arePrePassDirty) return;
        const ks = Os._Configurations[ss];
        if (!ks) return;
        ts.PREPASS = !0;
        let os = 0;
        for (let Es = 0; Es < Os.GeometryTextureDescriptions.length; Es++) {
          const ss = Os.GeometryTextureDescriptions[Es],
            Cs = ss.define,
            Ps = ss.defineIndex,
            zs = ks.defines[Ps];
          void 0 !== zs ? (ts[Cs] = !0, ts[Ps] = zs, os++) : (ts[Cs] = !1, delete ts[Ps])
        }
        ts.PREPASS_OBJECT_ID_R8 = ks.objectIdIsRedFormat, ts.SCENE_MRT_COUNT = ks._mrtCount ?? os, ts.BONES_VELOCITY_ENABLED = Cs.useBones && Cs.computeBonesUsingShaders && Cs.skeleton && !Cs.skeleton.isUsingTextureForMatrices && -1 === ks.excludedSkinnedMesh.indexOf(Cs)
      }
      static Bind(ss, Cs, ts, ks, os) {
        const zs = Os._Configurations[ss];
        if (!zs) return;
        const hs = ts.JY(),
          ps = hs.zH();
        if (zs.reverseCulling && ps.setStateCullFaceType(hs._mirroredCameraPosition ? os.cullBackFaces : !os.cullBackFaces), void 0 !== zs.defines.PREPASS_OBJECT_ID_INDEX) {
          const ss = zs.objectIdIsRedFormat ? 255 : 16777215;
          let ks = ts.uniqueId;
          if (zs.objectIdProvider) ks = Es(ts, zs.objectIdProvider, ss);
          else if (ks > ss) throw new Error(`Invalid geometry object ID ${ks} for mesh "${ts.name}". Object IDs must be integers between 0 and 0x${ss.toString(16).toUpperCase()}.`);
          Cs.setFloat("objectId", ks)
        }
        if (void 0 !== zs.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const ss = zs.meshBlendTagProvider ? Ps(ts, zs.meshBlendTagProvider) : ts.meshBlendingTag;
          Cs.setInt("meshBlendTag", ss)
        }
        if (void 0 !== zs.defines.PREPASS_VELOCITY_INDEX || void 0 !== zs.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const ss = zs._currentWorldMatrices ?? (zs._currentWorldMatrices = {}),
            os = zs._worldMatrixFrameIds ?? (zs._worldMatrixFrameIds = {});
          if (ss[ts.uniqueId] || (ss[ts.uniqueId] = ks.clone(), zs.previousWorldMatrices[ts.uniqueId] = ks.clone()), os[ts.uniqueId] !== ps.frameId && (zs.previousWorldMatrices[ts.uniqueId].UW(ss[ts.uniqueId]), os[ts.uniqueId] = ps.frameId), ss[ts.uniqueId].UW(ks), -1 === zs.lastUpdateFrameId ? (zs.lastUpdateFrameId = ps.frameId, zs.previousViewProjection.UW(hs.getTransformMatrix()), zs.currentViewProjection.UW(hs.getTransformMatrix())) : zs.currentViewProjection.updateFlag !== hs.getTransformMatrix().updateFlag ? (zs.lastUpdateFrameId = ps.frameId, zs.previousViewProjection.UW(zs.currentViewProjection), zs.currentViewProjection.UW(hs.getTransformMatrix())) : zs.lastUpdateFrameId !== ps.frameId && (zs.lastUpdateFrameId = ps.frameId, zs.previousViewProjection.UW(zs.currentViewProjection)), Cs.setMatrix("previousWorld", zs.previousWorldMatrices[ts.uniqueId]), Cs.setMatrix("previousViewProjection", zs.previousViewProjection), ts.useBones && ts.computeBonesUsingShaders && ts.skeleton) {
            const ss = ts.skeleton;
            if (!ss.isUsingTextureForMatrices || -1 === Cs.getUniformIndex("boneTextureInfo")) {
              const ks = ss.getTransformMatrices(ts);
              ks && (zs.previousBones[ts.uniqueId] || (zs.previousBones[ts.uniqueId] = ks.slice()), Cs.setMatrices("mPreviousBones", zs.previousBones[ts.uniqueId]), zs.previousBones[ts.uniqueId].set(ks))
            }
          }
        }
      }
    }
    Os.GeometryTextureDescriptions = [{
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
    }], Os._Configurations = {}
  },
  43908: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ds,
      c: () => fs
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(43476),
      Ps = ts(43442);
    const Os = new RegExp("^([gimus]+)!");
    class zs {
      constructor(ss) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = ss, this._scene = ss.JY(), this._engine = this._scene.zH()
      }
      _addPlugin(ss) {
        for (let ks = 0; ks < this._plugins.length; ++ks)
          if (this._plugins[ks].name === ss.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ss.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ss.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const Cs = ss.getClassName();
        zs._MaterialPluginClassToMainDefine[Cs] || (zs._MaterialPluginClassToMainDefine[Cs] = "MATERIALPLUGIN_" + ++zs._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (ss, Cs) => this._handlePluginEvent(ss, Cs), this._plugins.push(ss), this._plugins.sort(((ss, Cs) => ss.priority - Cs.priority)), this._codeInjectionPoints = {};
        const ts = {};
        ts[zs._MaterialPluginClassToMainDefine[Cs]] = {
          type: "boolean",
          default: !0
        };
        for (const ks of this._plugins) ks.collectDefines(ts), this._collectPointNames("vertex", ks.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", ks.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = ts, !0
      }
      _activatePlugin(ss) {
        -1 === this._activePlugins.indexOf(ss) && (this._activePlugins.push(ss), this._activePlugins.sort(((ss, Cs) => ss.priority - Cs.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), ss.registerForExtraEvents && (this._activePluginsForExtraEvents.push(ss), this._activePluginsForExtraEvents.sort(((ss, Cs) => ss.priority - Cs.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(ss) {
        for (let Cs = 0; Cs < this._plugins.length; ++Cs)
          if (this._plugins[Cs].name === ss) return this._plugins[Cs];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(ss) {
        let Cs = !0;
        for (const ts of this._activePlugins) Cs = Cs && ts.isReadyForSubMesh(ss.defines, this._scene, this._engine, ss.subMesh);
        ss.isReadyForSubMesh = Cs
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(ss) {
        for (const Cs of this._activePlugins) Cs.prepareDefinesBeforeAttributes(ss.defines, this._scene, ss.mesh)
      }
      _handlePluginEventPrepareDefines(ss) {
        for (const Cs of this._activePlugins) Cs.prepareDefines(ss.defines, this._scene, ss.mesh)
      }
      _handlePluginEventHardBindForSubMesh(ss) {
        for (const Cs of this._activePluginsForExtraEvents) Cs.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ss.subMesh)
      }
      _handlePluginEventBindForSubMesh(ss) {
        for (const Cs of this._activePlugins) Cs.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ss.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(ss) {
        let Cs = !1;
        for (const ts of this._activePluginsForExtraEvents)
          if (Cs = ts.hasRenderTargetTextures(), Cs) break;
        ss.hasRenderTargetTextures = Cs
      }
      _handlePluginEventFillRenderTargetTextures(ss) {
        for (const Cs of this._activePluginsForExtraEvents) Cs.fillRenderTargetTextures(ss.renderTargets)
      }
      _handlePluginEvent(ss, Cs) {
        switch (ss) {
          case 512: {
            const ss = Cs;
            for (const Cs of this._activePlugins) Cs.getActiveTextures(ss.activeTextures);
            break
          }
          case 256: {
            const ss = Cs;
            for (const Cs of this._activePlugins) Cs.getAnimatables(ss.animatables);
            break
          }
          case 1024: {
            const ss = Cs;
            let ts = !1;
            for (const Cs of this._activePlugins)
              if (ts = Cs.hasTexture(ss.texture), ts) break;
            ss.hasTexture = ts;
            break
          }
          case 2: {
            const ss = Cs;
            for (const Cs of this._plugins) Cs.dispose(ss.forceDisposeTextures);
            break
          }
          case 4:
            Cs.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const ss = Cs;
            for (const Cs of this._activePlugins) ss.fallbackRank = Cs.addFallbacks(ss.defines, ss.fallbacks, ss.fallbackRank), Cs.getAttributes(ss.attributes, this._scene, ss.mesh);
            this._uniformList.length > 0 && ss.uniforms.push(...this._uniformList), this._samplerList.length > 0 && ss.samplers.push(...this._samplerList), this._uboList.length > 0 && ss.uniformBuffersNames.push(...this._uboList), ss.customCode = this._injectCustomCode(ss, ss.customCode);
            break
          }
          case 8: {
            const ss = Cs;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const ts = 1 === this._material.shaderLanguage;
            for (const Cs of this._plugins) {
              const ks = Cs.getUniforms(this._material.shaderLanguage);
              if (ks) {
                if (ks.ubo)
                  for (const Cs of ks.ubo) {
                    if (Cs.size && Cs.type) {
                      const ks = Cs.arraySize ?? 0;
                      if (ss.ubo.addUniform(Cs.name, Cs.size, ks), ts) {
                        let ss;
                        switch (Cs.type) {
                          case "mat4":
                            ss = "mat4x4f";
                            break;
                          case "float":
                            ss = "f32";
                            break;
                          default:
                            ss = `${Cs.type}f`
                        }
                        this._uboDeclaration += ks > 0 ? `uniform ${Cs.name}: array<${ss}, ${ks}>;\n` : `uniform ${Cs.name}: ${ss};\n`
                      } else this._uboDeclaration += `${Cs.type} ${Cs.name}${ks>0?`[${ks}]`:""};\n`
                    }
                    this._uniformList.push(Cs.name)
                  }
                ks.vertex && (this._vertexDeclaration += ks.vertex + "\n"), ks.fragment && (this._fragmentDeclaration += ks.fragment + "\n"), ks.externalUniforms && this._uniformList.push(...ks.externalUniforms)
              }
              Cs.getSamplers(this._samplerList), Cs.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(ss, Cs) {
        if (Cs)
          for (const ts in Cs) this._codeInjectionPoints[ss] || (this._codeInjectionPoints[ss] = {}), this._codeInjectionPoints[ss][ts] = !0
      }
      _injectCustomCode(ss, Cs) {
        return (ts, ks) => {
          Cs && (ks = Cs(ts, ks)), this._uboDeclaration && (ks = ks.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (ks = ks.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (ks = ks.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const os = this._codeInjectionPoints?.[ts];
          if (!os) return ks;
          let zs = null;
          for (let Cs in os) {
            let os = "";
            for (const ks of this._activePlugins) {
              const Os = this._material.shaderLanguage;
              let hs = ks.getCustomCode(ts, Os)?.[Cs];
              hs && (ks.resolveIncludes && (null === zs && (zs = {
                defines: [],
                indexParameters: ss.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: Ps.e.GetShadersRepository(Os),
                includesShadersStore: Ps.e.GetIncludesShadersStore(Os),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                hOs: this._engine.hOs,
                processCodeAfterIncludes: void 0
              }), zs.isFragment = "fragment" === ts, (0, Es.j)(hs, zs, (ss => hs = ss))), os += hs + "\n")
            }
            if (os.length > 0)
              if ("!" === Cs.charAt(0)) {
                Cs = Cs.substring(1);
                let ss = "g";
                if ("!" === Cs.charAt(0)) ss = "", Cs = Cs.substring(1);
                else {
                  const ts = Os.exec(Cs);
                  ts && ts.length >= 2 && (ss = ts[1], Cs = Cs.substring(ss.length + 1))
                }
                ss.indexOf("g") < 0 && (ss += "g");
                const ts = new RegExp(Cs, ss);
                let Es = ts.exec(ks);
                for (; null !== Es;) {
                  const {
                    index: ss
                  } = Es, Cs = hs(os, Es);
                  ks = ks.substring(0, ss) + Cs + ks.substring(ss + Es[0].length), ts.lastIndex = ss + Cs.length, Es = ts.exec(ks)
                }
              } else {
                const ss = "#define " + Cs;
                ks = ks.replace(ss, "\n" + os + "\n" + ss)
              }
          }
          return ks
        }
      }
    }
    zs._MaterialPluginClassToMainDefine = {}, zs._MaterialPluginCounter = 0;

    function hs(ss, Cs) {
      return ss.replace(/\$(\d+)/g, ((ss, ts) => {
        const ks = Number(ts);
        return ks < Cs.length ? Cs[ks] : ""
      }))
    }
    var ps = ts(43608),
      xs = ts(40220);
    let Ds = (() => {
        var ss;
        let Cs, ts, Es, Ps, Os = [],
          hs = [],
          xs = [],
          Ds = [],
          qs = [],
          fs = [],
          Hs = [],
          Ts = [];
        return ss = class {
          isCompatible(ss) {
            return 0 === ss
          }
          _enable(ss) {
            ss && this._pluginManager._activatePlugin(this)
          }
          constructor(ss, Cs, ts, os) {
            let Es = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              Ps = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, ks.k)(this, Os, void 0), this.priority = ((0, ks.k)(this, hs), (0, ks.k)(this, xs, 500)), this.resolveIncludes = ((0, ks.k)(this, Ds), (0, ks.k)(this, qs, !1)), this.registerForExtraEvents = ((0, ks.k)(this, fs), (0, ks.k)(this, Hs, !1)), this.doNotSerialize = ((0, ks.k)(this, Ts), !1), this._material = ss, this.name = Cs, this.priority = ts, this.resolveIncludes = ps, ss.pluginManager || (ss.pluginManager = new zs(ss), ss.mY.add((() => {
              ss.pluginManager = void 0
            }))), this._pluginDefineNames = os, this._pluginManager = ss.pluginManager, Es && this._pluginManager._addPlugin(this), Ps && this._enable(!0), this.markAllDefinesAsDirty = ss._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(ss, Cs, ts, ks) {
            return !0
          }
          hardBindForSubMesh(ss, Cs, ts, ks) {}
          bindForSubMesh(ss, Cs, ts, ks) {}
          dispose(ss) {}
          getCustomCode(ss) {
            return null
          }
          collectDefines(ss) {
            if (this._pluginDefineNames)
              for (const Cs of Object.keys(this._pluginDefineNames)) {
                if ("_" === Cs[0]) continue;
                const ts = typeof this._pluginDefineNames[Cs];
                ss[Cs] = {
                  type: "number" === ts ? "number" : "string" === ts ? "string" : "boolean" === ts ? "boolean" : "object",
                  default: this._pluginDefineNames[Cs]
                }
              }
          }
          prepareDefinesBeforeAttributes(ss, Cs, ts) {}
          prepareDefines(ss, Cs, ts) {}
          hasTexture(ss) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(ss) {}
          getActiveTextures(ss) {}
          getAnimatables(ss) {}
          addFallbacks(ss, Cs, ts) {
            return ts
          }
          getSamplers(ss) {}
          getAttributes(ss, Cs, ts) {}
          getUniformBuffersNames(ss) {}
          getUniforms() {
            return {}
          }
          copyTo(ss) {
            ps.c.Clone((() => ss), this)
          }
          serialize() {
            return ps.c.Serialize(this)
          }
          parse(ss, Cs, ts) {
            ps.c.Parse((() => this), ss, Cs, ts)
          }
        }, (() => {
          const zs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Cs = [(0, os.C)()], ts = [(0, os.C)()], Es = [(0, os.C)()], Ps = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, Cs) => {
                ss.name = Cs
              }
            },
            metadata: zs
          }, Os, hs), (0, ks.h)(null, null, ts, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: ss => "priority" in ss,
              get: ss => ss.priority,
              set: (ss, Cs) => {
                ss.priority = Cs
              }
            },
            metadata: zs
          }, xs, Ds), (0, ks.h)(null, null, Es, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: ss => "resolveIncludes" in ss,
              get: ss => ss.resolveIncludes,
              set: (ss, Cs) => {
                ss.resolveIncludes = Cs
              }
            },
            metadata: zs
          }, qs, fs), (0, ks.h)(null, null, Ps, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: ss => "registerForExtraEvents" in ss,
              get: ss => ss.registerForExtraEvents,
              set: (ss, Cs) => {
                ss.registerForExtraEvents = Cs
              }
            },
            metadata: zs
          }, Hs, Ts), zs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zs
          })
        })(), ss
      })(),
      qs = !1;

    function fs() {
      qs || (qs = !0, (0, xs.g)("BABYLON.MaterialPluginBase", Ds))
    }
  },
  43830: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks
    });
    class ks {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(ss) {
        ss.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(ss) {}
      bindForSubMesh(ss, Cs, ts, ks, os) {
        if (Cs.prePassRenderer && Cs.prePassRenderer.enabled && Cs.prePassRenderer.currentRTisSceneRT && (-1 !== Cs.prePassRenderer.getIndex(2) || -1 !== Cs.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[ts.uniqueId] || (this.previousWorldMatrices[ts.uniqueId] = ks.clone()), this.previousViewProjection || (this.previousViewProjection = Cs.getTransformMatrix().clone(), this.currentViewProjection = Cs.getTransformMatrix().clone());
          const os = Cs.zH();
          this.currentViewProjection.updateFlag !== Cs.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = os.frameId, this.previousViewProjection.UW(this.currentViewProjection), this.currentViewProjection.UW(Cs.getTransformMatrix())) : this._lastUpdateFrameId !== os.frameId && (this._lastUpdateFrameId = os.frameId, this.previousViewProjection.UW(this.currentViewProjection)), ss.setMatrix("previousWorld", this.previousWorldMatrices[ts.uniqueId]), ss.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[ts.uniqueId] = ks.clone()
        }
      }
    }
  },
  43938: (ss, Cs, ts) => {
    function ks(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    ts.d(Cs, {
      d: () => ks
    })
  },
  43819: (ss, Cs, ts) => {
    ts.d(Cs, {
      StandardMaterial: () => ks.g
    });
    var ks = ts(43826);
    (0, ks.e)()
  },
  43826: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ls,
      g: () => Ks
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(43692),
      Ps = ts(43680),
      Os = ts(40282),
      zs = ts(43716),
      hs = ts(43830),
      ps = ts(43834),
      xs = ts(43697),
      Ds = ts(43845),
      qs = ts(43838),
      fs = ts(43895),
      Hs = ts(43886),
      Ts = ts(43900),
      Ms = ts(43905),
      ws = ts(43883),
      Xs = ts(43913),
      As = ts(43881),
      Ss = ts(43608),
      us = ts(43921),
      ns = ts(43929),
      vs = ts(43934),
      ls = ts(43938),
      Vs = ts(43940),
      Gs = ts(40220),
      as = ts(43468);
    const Fs = {
      effect: null,
      subMesh: null
    };
    class Bs extends((0, ls.d)((0, vs.b)(qs.e))) {}
    class bs extends((0, ps.d)(Bs)) {
      constructor(ss) {
        super(ss), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class cs extends((0, Vs.c)(fs.b)) {}
    let Ks = (() => {
        var ss, Cs, ps, qs, vs, ls, Vs, Gs, as, Bs, Ks, Rs, Ls, gs, Us, ys, Ws, is, rs, Zs, Qs, Is, Ys, ds, es, Ns, ms, sC, CC, tC, kC, oC, EC;
        let PC, OC, zC, hC, pC, xC, DC, qC, fC, HC, TC, MC, wC, XC, AC, SC, uC, nC, vC, lC, VC, GC, aC, FC, BC, bC, cC, KC, RC, LC, gC, UC, yC, WC, iC, rC, ZC, QC, JC, IC, YC, dC, eC, NC, mC, jC, st, Ct, tt, kt, ot, Et, Pt, Ot, zt, ht, pt, xt, Dt, qt, ft, Ht, Tt, Mt, wt, Xt, At, St, ut, nt, vt, lt, Vt, Gt = cs,
          Ft = [],
          Bt = [],
          bt = [],
          ct = [],
          Kt = [],
          Rt = [],
          Lt = [],
          gt = [],
          Ut = [],
          yt = [],
          Wt = [],
          it = [],
          rt = [],
          Zt = [],
          Qt = [],
          Jt = [],
          It = [],
          Yt = [],
          dt = [],
          et = [],
          Nt = [],
          mt = [],
          jt = [],
          sk = [],
          Ck = [],
          tk = [],
          kk = [],
          Ek = [],
          Pk = [],
          Ok = [],
          zk = [],
          hk = [],
          pk = [],
          xk = [],
          Dk = [],
          qk = [],
          fk = [],
          Hk = [],
          Tk = [],
          Mk = [],
          wk = [],
          Xk = [],
          Ak = [],
          Sk = [],
          uk = [],
          nk = [],
          vk = [],
          lk = [],
          Vk = [],
          Gk = [],
          ak = [],
          Fk = [],
          Bk = [],
          bk = [],
          ck = [],
          Kk = [],
          Rk = [],
          Lk = [],
          gk = [],
          Uk = [],
          yk = [],
          Wk = [],
          ik = [],
          rk = [],
          Zk = [],
          Qk = [],
          Jk = [],
          Ik = [],
          Yk = [],
          dk = [],
          ek = [],
          Nk = [],
          mk = [],
          jk = [],
          so = [],
          Co = [],
          to = [],
          ko = [],
          oo = [],
          Eo = [],
          Po = [],
          Oo = [],
          zo = [],
          ho = [],
          po = [],
          xo = [],
          Do = [],
          qo = [],
          fo = [],
          Ho = [],
          To = [],
          Mo = [],
          wo = [],
          Xo = [],
          Ao = [],
          So = [],
          uo = [],
          no = [],
          vo = [],
          Vo = [],
          Go = [],
          ao = [],
          Fo = [],
          Bo = [],
          bo = [],
          co = [],
          Ko = [],
          Ro = [],
          Lo = [],
          go = [],
          Uo = [],
          yo = [],
          Wo = [],
          io = [],
          ro = [],
          Zo = [],
          Qo = [],
          Jo = [],
          Io = [],
          Yo = [],
          eo = [],
          No = [],
          mo = [],
          jo = [],
          sE = [],
          CE = [],
          tE = [],
          kE = [],
          oE = [],
          EE = [],
          PE = [],
          OE = [],
          zE = [],
          hE = [],
          pE = [],
          xE = [],
          DE = [],
          qE = [],
          fE = [],
          HE = [],
          TE = [],
          ME = [],
          wE = [],
          XE = [],
          AE = [],
          SE = [];
        return ss = class extends Gt {
          get diffuseTexture() {
            return (0, ks.d)(this, Cs, "f")
          }
          set diffuseTexture(ss) {
            (0, ks.e)(this, Cs, ss, "f")
          }
          get ambientTexture() {
            return (0, ks.d)(this, ps, "f")
          }
          set ambientTexture(ss) {
            (0, ks.e)(this, ps, ss, "f")
          }
          get opacityTexture() {
            return (0, ks.d)(this, qs, "f")
          }
          set opacityTexture(ss) {
            (0, ks.e)(this, qs, ss, "f")
          }
          get reflectionTexture() {
            return (0, ks.d)(this, vs, "f")
          }
          set reflectionTexture(ss) {
            (0, ks.e)(this, vs, ss, "f")
          }
          get emissiveTexture() {
            return (0, ks.d)(this, ls, "f")
          }
          set emissiveTexture(ss) {
            (0, ks.e)(this, ls, ss, "f")
          }
          get specularTexture() {
            return (0, ks.d)(this, Vs, "f")
          }
          set specularTexture(ss) {
            (0, ks.e)(this, Vs, ss, "f")
          }
          get bumpTexture() {
            return (0, ks.d)(this, Gs, "f")
          }
          set bumpTexture(ss) {
            (0, ks.e)(this, Gs, ss, "f")
          }
          get lightmapTexture() {
            return (0, ks.d)(this, as, "f")
          }
          set lightmapTexture(ss) {
            (0, ks.e)(this, as, ss, "f")
          }
          get refractionTexture() {
            return (0, ks.d)(this, Bs, "f")
          }
          set refractionTexture(ss) {
            (0, ks.e)(this, Bs, ss, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, ks.d)(this, Ks, "f")
          }
          set useAlphaFromDiffuseTexture(ss) {
            (0, ks.e)(this, Ks, ss, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, ks.d)(this, Rs, "f")
          }
          set useEmissiveAsIllumination(ss) {
            (0, ks.e)(this, Rs, ss, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, ks.d)(this, Ls, "f")
          }
          set linkEmissiveWithDiffuse(ss) {
            (0, ks.e)(this, Ls, ss, "f")
          }
          get useSpecularOverAlpha() {
            return (0, ks.d)(this, gs, "f")
          }
          set useSpecularOverAlpha(ss) {
            (0, ks.e)(this, gs, ss, "f")
          }
          get useReflectionOverAlpha() {
            return (0, ks.d)(this, Us, "f")
          }
          set useReflectionOverAlpha(ss) {
            (0, ks.e)(this, Us, ss, "f")
          }
          get disableLighting() {
            return (0, ks.d)(this, ys, "f")
          }
          set disableLighting(ss) {
            (0, ks.e)(this, ys, ss, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, ks.d)(this, Ws, "f")
          }
          set useObjectSpaceNormalMap(ss) {
            (0, ks.e)(this, Ws, ss, "f")
          }
          get useParallax() {
            return (0, ks.d)(this, is, "f")
          }
          set useParallax(ss) {
            (0, ks.e)(this, is, ss, "f")
          }
          get useParallaxOcclusion() {
            return (0, ks.d)(this, rs, "f")
          }
          set useParallaxOcclusion(ss) {
            (0, ks.e)(this, rs, ss, "f")
          }
          get roughness() {
            return (0, ks.d)(this, Zs, "f")
          }
          set roughness(ss) {
            (0, ks.e)(this, Zs, ss, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, ks.d)(this, Qs, "f")
          }
          set useLightmapAsShadowmap(ss) {
            (0, ks.e)(this, Qs, ss, "f")
          }
          get diffuseFresnelParameters() {
            return (0, ks.d)(this, Is, "f")
          }
          set diffuseFresnelParameters(ss) {
            (0, ks.e)(this, Is, ss, "f")
          }
          get opacityFresnelParameters() {
            return (0, ks.d)(this, Ys, "f")
          }
          set opacityFresnelParameters(ss) {
            (0, ks.e)(this, Ys, ss, "f")
          }
          get reflectionFresnelParameters() {
            return (0, ks.d)(this, ds, "f")
          }
          set reflectionFresnelParameters(ss) {
            (0, ks.e)(this, ds, ss, "f")
          }
          get refractionFresnelParameters() {
            return (0, ks.d)(this, es, "f")
          }
          set refractionFresnelParameters(ss) {
            (0, ks.e)(this, es, ss, "f")
          }
          get emissiveFresnelParameters() {
            return (0, ks.d)(this, Ns, "f")
          }
          set emissiveFresnelParameters(ss) {
            (0, ks.e)(this, Ns, ss, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, ks.d)(this, ms, "f")
          }
          set useReflectionFresnelFromSpecular(ss) {
            (0, ks.e)(this, ms, ss, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, ks.d)(this, sC, "f")
          }
          set useGlossinessFromSpecularMapAlpha(ss) {
            (0, ks.e)(this, sC, ss, "f")
          }
          get maxSimultaneousLights() {
            return (0, ks.d)(this, CC, "f")
          }
          set maxSimultaneousLights(ss) {
            (0, ks.e)(this, CC, ss, "f")
          }
          get invertNormalMapX() {
            return (0, ks.d)(this, tC, "f")
          }
          set invertNormalMapX(ss) {
            (0, ks.e)(this, tC, ss, "f")
          }
          get invertNormalMapY() {
            return (0, ks.d)(this, kC, "f")
          }
          set invertNormalMapY(ss) {
            (0, ks.e)(this, kC, ss, "f")
          }
          get twoSidedLighting() {
            return (0, ks.d)(this, oC, "f")
          }
          set twoSidedLighting(ss) {
            (0, ks.e)(this, oC, ss, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, ks.d)(this, EC, "f")
          }
          set applyDecalMapAfterDetailMap(ss) {
            (0, ks.e)(this, EC, ss, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(ts, os) {
            super(ts, os, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), this._diffuseTexture = (0, ks.k)(this, Ft, null), Cs.set(this, ((0, ks.k)(this, Bt), (0, ks.k)(this, bt, void 0))), this._ambientTexture = ((0, ks.k)(this, ct), (0, ks.k)(this, Kt, null)), ps.set(this, ((0, ks.k)(this, Rt), (0, ks.k)(this, Lt, void 0))), this._opacityTexture = ((0, ks.k)(this, gt), (0, ks.k)(this, Ut, null)), qs.set(this, ((0, ks.k)(this, yt), (0, ks.k)(this, Wt, void 0))), this._reflectionTexture = ((0, ks.k)(this, it), (0, ks.k)(this, rt, null)), vs.set(this, ((0, ks.k)(this, Zt), (0, ks.k)(this, Qt, void 0))), this._emissiveTexture = ((0, ks.k)(this, Jt), (0, ks.k)(this, It, null)), ls.set(this, ((0, ks.k)(this, Yt), (0, ks.k)(this, dt, void 0))), this._specularTexture = ((0, ks.k)(this, et), (0, ks.k)(this, Nt, null)), Vs.set(this, ((0, ks.k)(this, mt), (0, ks.k)(this, jt, void 0))), this._bumpTexture = ((0, ks.k)(this, sk), (0, ks.k)(this, Ck, null)), Gs.set(this, ((0, ks.k)(this, tk), (0, ks.k)(this, kk, void 0))), this._lightmapTexture = ((0, ks.k)(this, Ek), (0, ks.k)(this, Pk, null)), as.set(this, ((0, ks.k)(this, Ok), (0, ks.k)(this, zk, void 0))), this._refractionTexture = ((0, ks.k)(this, hk), (0, ks.k)(this, pk, null)), Bs.set(this, ((0, ks.k)(this, xk), (0, ks.k)(this, Dk, void 0))), this.ambientColor = ((0, ks.k)(this, qk), (0, ks.k)(this, fk, new Os.c(0, 0, 0))), this.diffuseColor = ((0, ks.k)(this, Hk), (0, ks.k)(this, Tk, new Os.c(1, 1, 1))), this.specularColor = ((0, ks.k)(this, Mk), (0, ks.k)(this, wk, new Os.c(1, 1, 1))), this.emissiveColor = ((0, ks.k)(this, Xk), (0, ks.k)(this, Ak, new Os.c(0, 0, 0))), this.specularPower = ((0, ks.k)(this, Sk), (0, ks.k)(this, uk, 64)), this._useAlphaFromDiffuseTexture = ((0, ks.k)(this, nk), (0, ks.k)(this, vk, !1)), Ks.set(this, ((0, ks.k)(this, lk), (0, ks.k)(this, Vk, void 0))), this._useEmissiveAsIllumination = ((0, ks.k)(this, Gk), (0, ks.k)(this, ak, !1)), Rs.set(this, ((0, ks.k)(this, Fk), (0, ks.k)(this, Bk, void 0))), this._linkEmissiveWithDiffuse = ((0, ks.k)(this, bk), (0, ks.k)(this, ck, !1)), Ls.set(this, ((0, ks.k)(this, Kk), (0, ks.k)(this, Rk, void 0))), this._useSpecularOverAlpha = ((0, ks.k)(this, Lk), (0, ks.k)(this, gk, !1)), gs.set(this, ((0, ks.k)(this, Uk), (0, ks.k)(this, yk, void 0))), this._useReflectionOverAlpha = ((0, ks.k)(this, Wk), (0, ks.k)(this, ik, !1)), Us.set(this, ((0, ks.k)(this, rk), (0, ks.k)(this, Zk, void 0))), this._disableLighting = ((0, ks.k)(this, Qk), (0, ks.k)(this, Jk, !1)), ys.set(this, ((0, ks.k)(this, Ik), (0, ks.k)(this, Yk, void 0))), this._useObjectSpaceNormalMap = ((0, ks.k)(this, dk), (0, ks.k)(this, ek, !1)), Ws.set(this, ((0, ks.k)(this, Nk), (0, ks.k)(this, mk, void 0))), this._useParallax = ((0, ks.k)(this, jk), (0, ks.k)(this, so, !1)), is.set(this, ((0, ks.k)(this, Co), (0, ks.k)(this, to, void 0))), this._useParallaxOcclusion = ((0, ks.k)(this, ko), (0, ks.k)(this, oo, !1)), rs.set(this, ((0, ks.k)(this, Eo), (0, ks.k)(this, Po, void 0))), this.parallaxScaleBias = ((0, ks.k)(this, Oo), (0, ks.k)(this, zo, .05)), this._roughness = ((0, ks.k)(this, ho), (0, ks.k)(this, po, 0)), Zs.set(this, ((0, ks.k)(this, xo), (0, ks.k)(this, Do, void 0))), this.indexOfRefraction = ((0, ks.k)(this, qo), (0, ks.k)(this, fo, .98)), this.invertRefractionY = ((0, ks.k)(this, Ho), (0, ks.k)(this, To, !0)), this.alphaCutOff = ((0, ks.k)(this, Mo), (0, ks.k)(this, wo, .4)), this._useLightmapAsShadowmap = ((0, ks.k)(this, Xo), (0, ks.k)(this, Ao, !1)), Qs.set(this, ((0, ks.k)(this, So), (0, ks.k)(this, uo, void 0))), this._diffuseFresnelParameters = ((0, ks.k)(this, no), (0, ks.k)(this, vo, void 0)), Is.set(this, ((0, ks.k)(this, Vo), (0, ks.k)(this, Go, void 0))), this._opacityFresnelParameters = ((0, ks.k)(this, ao), (0, ks.k)(this, Fo, void 0)), Ys.set(this, ((0, ks.k)(this, Bo), (0, ks.k)(this, bo, void 0))), this._reflectionFresnelParameters = ((0, ks.k)(this, co), (0, ks.k)(this, Ko, void 0)), ds.set(this, ((0, ks.k)(this, Ro), (0, ks.k)(this, Lo, void 0))), this._refractionFresnelParameters = ((0, ks.k)(this, go), (0, ks.k)(this, Uo, void 0)), es.set(this, ((0, ks.k)(this, yo), (0, ks.k)(this, Wo, void 0))), this._emissiveFresnelParameters = ((0, ks.k)(this, io), (0, ks.k)(this, ro, void 0)), Ns.set(this, ((0, ks.k)(this, Zo), (0, ks.k)(this, Qo, void 0))), this._useReflectionFresnelFromSpecular = ((0, ks.k)(this, Jo), (0, ks.k)(this, Io, !1)), ms.set(this, ((0, ks.k)(this, Yo), (0, ks.k)(this, eo, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, ks.k)(this, No), (0, ks.k)(this, mo, !1)), sC.set(this, ((0, ks.k)(this, jo), (0, ks.k)(this, sE, void 0))), this._maxSimultaneousLights = ((0, ks.k)(this, CE), (0, ks.k)(this, tE, 4)), CC.set(this, ((0, ks.k)(this, kE), (0, ks.k)(this, oE, void 0))), this._invertNormalMapX = ((0, ks.k)(this, EE), (0, ks.k)(this, PE, !1)), tC.set(this, ((0, ks.k)(this, OE), (0, ks.k)(this, zE, void 0))), this._invertNormalMapY = ((0, ks.k)(this, hE), (0, ks.k)(this, pE, !1)), kC.set(this, ((0, ks.k)(this, xE), (0, ks.k)(this, DE, void 0))), this._twoSidedLighting = ((0, ks.k)(this, qE), (0, ks.k)(this, fE, !1)), oC.set(this, ((0, ks.k)(this, HE), (0, ks.k)(this, TE, void 0))), this._applyDecalMapAfterDetailMap = ((0, ks.k)(this, ME), (0, ks.k)(this, wE, !1)), EC.set(this, ((0, ks.k)(this, XE), (0, ks.k)(this, AE, void 0))), this._vertexPullingMetadata = ((0, ks.k)(this, SE), null), this._renderTargets = new Es.d(16), this._globalAmbientColor = new Os.c(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new Ms.b(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new hs.b, this.getRenderTargetTextures = () => (this._renderTargets.reset(), ss.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), ss.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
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
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === Ds.e.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== Ds.e.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(Cs, ts) {
            let ks = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const os = ts._drawWrapper;
            if (os.effect && this.isFrozen && os._wasPreviouslyReady && os._wasPreviouslyUsingInstances === ks) return !0;
            ts.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), ts.materialDefines = new bs(this._eventInfo.defineNames));
            const Es = this.JY(),
              Ps = ts.materialDefines;
            if (this._isReadyForSubMesh(ts)) return !0;
            const Os = Es.zH();
            if (Ps._needNormals = (0, As.R)(Es, Cs, Ps, !0, this._maxSimultaneousLights, this._disableLighting), !(0, As.c)(Es, Cs, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, As._)(Es, Ps);
            const ps = this.needAlphaBlendingForMesh(Cs) && this.JY().useOrderIndependentTransparency;
            if ((0, As.cb)(Es, Ps, this.canRenderToMRT && !ps), (0, As.$)(Es, Ps, ps), ns.e.PrepareDefines(Os.currentRenderPassId, Cs, Ps), Ps._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ps._needUVs = !1;
              for (let ss = 1; ss <= 6; ++ss) Ps["MAINUV" + ss] = !1;
              if (Es.texturesEnabled) {
                if (Ps.DIFFUSEDIRECTUV = 0, Ps.BUMPDIRECTUV = 0, Ps.AMBIENTDIRECTUV = 0, Ps.OPACITYDIRECTUV = 0, Ps.EMISSIVEDIRECTUV = 0, Ps.SPECULARDIRECTUV = 0, Ps.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && ss.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, As.T)(this._diffuseTexture, Ps, "DIFFUSE")
                } else Ps.DIFFUSE = !1;
                if (this._ambientTexture && ss.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, As.T)(this._ambientTexture, Ps, "AMBIENT")
                } else Ps.AMBIENT = !1;
                if (this._opacityTexture && ss.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, As.T)(this._opacityTexture, Ps, "OPACITY"), Ps.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else Ps.OPACITY = !1;
                if (this._reflectionTexture && ss.ReflectionTextureEnabled ? (Ps.ROUGHNESS = this._roughness > 0, Ps.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (Ps.ROUGHNESS = !1, Ps.REFLECTIONOVERALPHA = !1), !(0, As.O)(Es, this._reflectionTexture, Ps)) return !1;
                if (this._emissiveTexture && ss.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, As.T)(this._emissiveTexture, Ps, "EMISSIVE")
                } else Ps.EMISSIVE = !1;
                if (this._lightmapTexture && ss.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, As.T)(this._lightmapTexture, Ps, "LIGHTMAP"), Ps.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Ps.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else Ps.LIGHTMAP = !1;
                if (this._specularTexture && ss.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, As.T)(this._specularTexture, Ps, "SPECULAR"), Ps.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else Ps.SPECULAR = !1;
                if (Es.zH().getCaps().standardDerivatives && this._bumpTexture && ss.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, As.T)(this._bumpTexture, Ps, "BUMP"), Ps.PARALLAX = this._useParallax, Ps.PARALLAX_RHS = Es.useRightHandedSystem, Ps.PARALLAXOCCLUSION = this._useParallaxOcclusion, Ps.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else Ps.BUMP = !1, Ps.PARALLAX = !1, Ps.PARALLAX_RHS = !1, Ps.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && ss.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  Ps._needUVs = !0, Ps.REFRACTION = !0, Ps.REFRACTIONMAP_3D = this._refractionTexture.isCube, Ps.RGBDREFRACTION = this._refractionTexture.isRGBD, Ps.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else Ps.REFRACTION = !1;
                Ps.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else Ps.DIFFUSE = !1, Ps.AMBIENT = !1, Ps.OPACITY = !1, Ps.REFLECTION = !1, Ps.EMISSIVE = !1, Ps.LIGHTMAP = !1, Ps.BUMP = !1, Ps.REFRACTION = !1;
              Ps.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), Ps.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, Ps.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, Ps.SPECULAROVERALPHA = this._useSpecularOverAlpha, Ps.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Ps.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, Ps.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(Cs), Ps.TEXTURE_REPETITION_MODE = Os.version > 1 || Os.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Ps, this._eventInfo.subMesh = ts, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Ps._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(Ps), Ps.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, Ps.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (Ps._areFresnelDirty && (ss.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (Ps.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, Ps.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, Ps.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, Ps.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, Ps.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, Ps.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, Ps._needNormals = !0, Ps.FRESNEL = !0) : Ps.FRESNEL = !1), Ps.AREALIGHTUSED || Ps.CLUSTLIGHT_BATCH)
              for (let ss = 0; ss < Cs.lightSources.length; ss++)
                if (!Cs.lightSources[ss]._isReady()) return !1;
            (0, As.W)(Cs, Es, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Cs), Ps, this._applyDecalMapAfterDetailMap, this._useVertexPulling, ts.getRenderingMesh(), this._isVertexOutputInvariant), (0, As.M)(Es, Os, this, Ps, ks, null, ts.getRenderingMesh().hasThinInstances), this._eventInfo.defines = Ps, this._eventInfo.mesh = Cs, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, As.J)(Cs, Ps, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let Ds = !1;
            if (Ps.isDirty) {
              const ks = Ps._areLightsDisposed;
              Ps.markAsProcessed();
              const os = new Ts.b;
              Ps.REFLECTION && os.addFallback(0, "REFLECTION"), Ps.SPECULAR && os.addFallback(0, "SPECULAR"), Ps.BUMP && os.addFallback(0, "BUMP"), Ps.PARALLAX && os.addFallback(1, "PARALLAX"), Ps.PARALLAX_RHS && os.addFallback(1, "PARALLAX_RHS"), Ps.PARALLAXOCCLUSION && os.addFallback(0, "PARALLAXOCCLUSION"), Ps.SPECULAROVERALPHA && os.addFallback(0, "SPECULAROVERALPHA"), Ps.FOG && os.addFallback(1, "FOG"), Ps.POINTSIZE && os.addFallback(0, "POINTSIZE"), Ps.LOGARITHMICDEPTH && os.addFallback(0, "LOGARITHMICDEPTH"), (0, As.t)(Ps, os, this._maxSimultaneousLights), Ps.SPECULARTERM && os.addFallback(0, "SPECULARTERM"), Ps.DIFFUSEFRESNEL && os.addFallback(1, "DIFFUSEFRESNEL"), Ps.OPACITYFRESNEL && os.addFallback(2, "OPACITYFRESNEL"), Ps.REFLECTIONFRESNEL && os.addFallback(3, "REFLECTIONFRESNEL"), Ps.EMISSIVEFRESNEL && os.addFallback(4, "EMISSIVEFRESNEL"), Ps.FRESNEL && os.addFallback(4, "FRESNEL"), Ps.MULTIVIEW && os.addFallback(0, "MULTIVIEW");
              const ps = [zs.m.PositionKind];
              Ps.NORMAL && ps.push(zs.m.NormalKind), Ps.TANGENT && ps.push(zs.m.TangentKind);
              for (let ss = 1; ss <= 6; ++ss) Ps["UV" + ss] && ps.push(`uv${1===ss?"":ss}`);
              Ps.VERTEXCOLOR && ps.push(zs.m.ColorKind), (0, As.z)(ps, Cs, Ps, os), (0, As.B)(ps, Ps), (0, As.E)(ps, Cs, Ps), (0, As.v)(ps, Cs, Ps);
              let qs = "default";
              const fs = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                Hs = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, As.hb)(fs, Hs, !1);
              const Ms = ["Material", "Scene", "Mesh"],
                Ss = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: Ps.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = os, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = Ps, this._eventInfo.uniforms = fs, this._eventInfo.attributes = ps, this._eventInfo.samplers = Hs, this._eventInfo.uniformBuffersNames = Ms, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Cs, this._eventInfo.indexParameters = Ss, this._callbackPluginEventGeneric(128, this._eventInfo), ns.e.AddUniformsAndSamplers(fs, Hs), hs.b.AddUniforms(fs), hs.b.AddSamplers(Hs), xs.e && (xs.e.PrepareUniforms(fs, Ps), xs.e.PrepareSamplers(Hs, Ps)), (0, As.ib)({
                  uniformsNames: fs,
                  uniformBuffersNames: Ms,
                  samplers: Hs,
                  defines: Ps,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, ws.d)(fs), this._useVertexPulling) {
                const ss = ts.getRenderingMesh(),
                  Cs = ss?.geometry;
                Cs && (this._vertexPullingMetadata = (0, Xs.g)(Cs), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, Cs) => {
                  fs.push(`vp_${Cs}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const us = {};
              this.customShaderNameResolve && (qs = this.customShaderNameResolve(qs, fs, Ms, Hs, Ps, ps, us));
              const vs = Ps.toString(),
                ls = ts.effect,
                Vs = Es.zH().createEffect(qs, {
                  attributes: ps,
                  uniformsNames: fs,
                  uniformBuffersNames: Ms,
                  samplers: Hs,
                  defines: vs,
                  fallbacks: os,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: Ss,
                  processFinalCode: us.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: Ps.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, Os);
              if (this._eventInfo.customCode = void 0, Vs)
                if (this._onEffectCreatedObservable && (Fs.effect = Vs, Fs.subMesh = ts, this._onEffectCreatedObservable.notifyObservers(Fs)), this.allowShaderHotSwapping && ls && !Vs.isReady()) {
                  if (Ps.markAsUnprocessed(), Ds = this.isFrozen, ks) return Ps._areLightsDisposed = !0, !1
                } else Es.resetCachedMaterial(), ts.setEffect(Vs, Ps, this._materialContext)
            }
            return !(!ts.effect || !ts.effect.isReady()) && (Ps._renderId = Es.getRenderId(), os._wasPreviouslyReady = !Ds, os._wasPreviouslyUsingInstances = ks, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ss = this._uniformBuffer;
            ss.addUniform("diffuseLeftColor", 4), ss.addUniform("diffuseRightColor", 4), ss.addUniform("opacityParts", 4), ss.addUniform("reflectionLeftColor", 4), ss.addUniform("reflectionRightColor", 4), ss.addUniform("refractionLeftColor", 4), ss.addUniform("refractionRightColor", 4), ss.addUniform("emissiveLeftColor", 4), ss.addUniform("emissiveRightColor", 4), ss.addUniform("vDiffuseInfos", 2), ss.addUniform("vAmbientInfos", 2), ss.addUniform("vOpacityInfos", 2), ss.addUniform("vEmissiveInfos", 2), ss.addUniform("vLightmapInfos", 2), ss.addUniform("vSpecularInfos", 2), ss.addUniform("vBumpInfos", 3), ss.addUniform("diffuseMatrix", 16), ss.addUniform("ambientMatrix", 16), ss.addUniform("opacityMatrix", 16), ss.addUniform("emissiveMatrix", 16), ss.addUniform("lightmapMatrix", 16), ss.addUniform("specularMatrix", 16), ss.addUniform("bumpMatrix", 16), ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("pointSize", 1), ss.addUniform("alphaCutOff", 1), ss.addUniform("refractionMatrix", 16), ss.addUniform("vRefractionInfos", 4), ss.addUniform("vRefractionPosition", 3), ss.addUniform("vRefractionSize", 3), ss.addUniform("vSpecularColor", 4), ss.addUniform("vEmissiveColor", 3), ss.addUniform("vDiffuseColor", 4), ss.addUniform("vAmbientColor", 3), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), (0, As.fb)(ss, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(Cs, ts, ks) {
            const os = this.JY(),
              Es = ks.materialDefines;
            if (!Es) return;
            const zs = ks.effect;
            if (!zs) return;
            this._activeEffect = zs, ts.getMeshUniformBuffer().bindToEffect(zs, "Mesh"), ts.transferToEffect(Cs), this._uniformBuffer.bindToEffect(zs, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, os, ts, Cs, this.isFrozen), ns.e.Bind(os.zH().currentRenderPassId, this._activeEffect, ts, Cs, this);
            const hs = os.activeCamera;
            hs ? this._uniformBuffer.updateFloat4("cameraInfo", hs.minZ, hs.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const ps = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", ps[0], ps[1], ps[2], ps[3]), this._eventInfo.subMesh = ks, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Es.OBJECTSPACE_NORMALMAP && (Cs.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const xs = this._mustRebind(os, zs, ks, ts.visibility),
              Ds = os.zH()._features.needToAlwaysBindUniformBuffers;
            (0, As.d)(ts, zs), this._vertexPullingMetadata && (0, Xs.d)(zs, this._vertexPullingMetadata);
            const qs = this._uniformBuffer;
            if (xs) {
              if (this.bindViewProjection(zs), !qs.useUbo || !this.isFrozen || !qs.isSync || ks._drawWrapper._forceRebindOnNextCall) {
                if (ss.FresnelEnabled && Es.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (qs.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), qs.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const ss = Os.h.Color3[0];
                    ss.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), qs.updateColor4("opacityParts", ss, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (qs.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), qs.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (qs.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), qs.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (qs.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), qs.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (Es.ALPHATEST && qs.updateFloat("alphaCutOff", this.alphaCutOff), os.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && (qs.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, As.s)(this._diffuseTexture, qs, "diffuse")), this._ambientTexture && ss.AmbientTextureEnabled && (qs.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, As.s)(this._ambientTexture, qs, "ambient")), this._opacityTexture && ss.OpacityTextureEnabled && (qs.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, As.s)(this._opacityTexture, qs, "opacity")), (0, As.h)(os, Es, qs, Os.c.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && ss.ReflectionTextureEnabled || qs.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && ss.EmissiveTextureEnabled && (qs.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, As.s)(this._emissiveTexture, qs, "emissive")), this._lightmapTexture && ss.LightmapTextureEnabled && (qs.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, As.s)(this._lightmapTexture, qs, "lightmap")), this._specularTexture && ss.SpecularTextureEnabled && (qs.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, As.s)(this._specularTexture, qs, "specular")), this._bumpTexture && os.zH().getCaps().standardDerivatives && ss.BumpTextureEnabled && (qs.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, As.s)(this._bumpTexture, qs, "bump"), os._mirroredCameraPosition ? qs.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : qs.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && ss.RefractionTextureEnabled)) {
                  let ss = 1;
                  if (this._refractionTexture.isCube || (qs.Hks("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (ss = this._refractionTexture.depth)), qs.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, ss, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const ss = this._refractionTexture;
                    qs.updateVector3("vRefractionPosition", ss.boundingBoxPosition), qs.updateVector3("vRefractionSize", ss.boundingBoxSize)
                  }
                }
                this.pointsCloud && qs.updateFloat("pointSize", this.pointSize), qs.updateColor4("vSpecularColor", this.specularColor, this.specularPower), qs.updateColor3("vEmissiveColor", ss.EmissiveTextureEnabled ? this.emissiveColor : Os.c.BlackReadOnly), qs.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), os.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), qs.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              os.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && zs.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ss.AmbientTextureEnabled && zs.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ss.OpacityTextureEnabled && zs.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && ss.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? zs.setTexture("reflectionCubeSampler", this._reflectionTexture) : zs.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && ss.EmissiveTextureEnabled && zs.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && ss.LightmapTextureEnabled && zs.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && ss.SpecularTextureEnabled && zs.setTexture("specularSampler", this._specularTexture), this._bumpTexture && os.zH().getCaps().standardDerivatives && ss.BumpTextureEnabled && zs.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && ss.RefractionTextureEnabled && (this._refractionTexture.isCube ? zs.setTexture("refractionCubeSampler", this._refractionTexture) : zs.setTexture("refraction2DSampler", this._refractionTexture))), this.JY().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(ts) && this.JY().depthPeelingRenderer.bind(zs), this._eventInfo.subMesh = ks, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, ws.e)(zs, this, os), this.bindEyePosition(zs)
            } else Ds && (this._needToBindSceneUbo = !0);
            !xs && this.isFrozen && !Ds || !os.lightsEnabled || this._disableLighting || (0, As.m)(os, ts, zs, Es, this._maxSimultaneousLights), !xs && this.isFrozen || ((os.fogEnabled && ts.applyFog && os.fogMode !== Ps.h.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || ts.receiveShadows || Es.PREPASS || Es.CLUSTLIGHT_BATCH) && this.bindView(zs), (0, As.e)(os, ts, zs), Es.NUM_MORPH_INFLUENCERS && (0, As.p)(ts, zs), Es.BAKED_VERTEX_ANIMATION_TEXTURE && ts.bakedVertexAnimationManager?.bind(zs, Es.INSTANCES), this.useLogarithmicDepth && (0, As.n)(Es, zs, os), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(ts, this._activeEffect, ks), qs.update()
          }
          _canBindRunFollower(Cs, ts, ks, os, Es) {
            const Ps = Cs.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ss.prototype.isReadyForSubMesh && this.bindForSubMesh === ss.prototype.bindForSubMesh && this._mustRebind === fs.b.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !ts._features.needToAlwaysBindUniformBuffers && !(Ps && Ps.enabled && Ps.currentRTisSceneRT) && !ns.e._Configurations[ts.currentRenderPassId] && !os.materialDefines?.OBJECTSPACE_NORMALMAP && !ks.skeleton && !Es._bonesComputationForcedToCPU
          }
          _bindRunFollower(ss, Cs, ts, ks) {
            this._activeEffect = ks, Cs.getMeshUniformBuffer().bindToEffect(ks, "Mesh"), Cs.transferToEffect(ss);
            const os = this._uniformBuffer;
            os.bindToEffect(ks, "Material");
            const Es = this._scene.activeCamera;
            Es ? os.updateFloat4("cameraInfo", Es.minZ, Es.maxZ, 0, 0) : os.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Ps = this.textureRepetitionHexTilingParams;
            os.updateFloat4("vTextureRepetitionHexTilingParams", Ps[0], Ps[1], Ps[2], Ps[3]), this._afterBind(Cs, ks, ts), os.update()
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
          dispose(ss, Cs) {
            Cs && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, Cs)
          }
          clone(Cs) {
            let ts = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const os = Ss.c.Clone((() => new ss(Cs, this.JY())), this, {
              cloneTexturesOnlyOnce: ts
            });
            return os.name = Cs, os.id = Cs, this.stencil.copyTo(os.stencil), this._clonePlugins(os, ks), os
          }
          static Parse(Cs, ts, ks) {
            const os = Ss.c.Parse((() => new ss(Cs.name, ts)), Cs, ts, ks);
            return Cs.stencil && os.stencil.parse(Cs.stencil, ts, ks), Ds.e._ParsePlugins(Cs, os, ts, ks), os
          }
          static get DiffuseTextureEnabled() {
            return Hs.e.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(ss) {
            Hs.e.DiffuseTextureEnabled = ss
          }
          static get DetailTextureEnabled() {
            return Hs.e.DetailTextureEnabled
          }
          static set DetailTextureEnabled(ss) {
            Hs.e.DetailTextureEnabled = ss
          }
          static get AmbientTextureEnabled() {
            return Hs.e.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(ss) {
            Hs.e.AmbientTextureEnabled = ss
          }
          static get OpacityTextureEnabled() {
            return Hs.e.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(ss) {
            Hs.e.OpacityTextureEnabled = ss
          }
          static get ReflectionTextureEnabled() {
            return Hs.e.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(ss) {
            Hs.e.ReflectionTextureEnabled = ss
          }
          static get EmissiveTextureEnabled() {
            return Hs.e.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(ss) {
            Hs.e.EmissiveTextureEnabled = ss
          }
          static get SpecularTextureEnabled() {
            return Hs.e.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(ss) {
            Hs.e.SpecularTextureEnabled = ss
          }
          static get BumpTextureEnabled() {
            return Hs.e.BumpTextureEnabled
          }
          static set BumpTextureEnabled(ss) {
            Hs.e.BumpTextureEnabled = ss
          }
          static get LightmapTextureEnabled() {
            return Hs.e.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(ss) {
            Hs.e.LightmapTextureEnabled = ss
          }
          static get RefractionTextureEnabled() {
            return Hs.e.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(ss) {
            Hs.e.RefractionTextureEnabled = ss
          }
          static get ColorGradingTextureEnabled() {
            return Hs.e.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(ss) {
            Hs.e.ColorGradingTextureEnabled = ss
          }
          static get FresnelEnabled() {
            return Hs.e.FresnelEnabled
          }
          static set FresnelEnabled(ss) {
            Hs.e.FresnelEnabled = ss
          }
        }, Cs = new WeakMap, ps = new WeakMap, qs = new WeakMap, vs = new WeakMap, ls = new WeakMap, Vs = new WeakMap, Gs = new WeakMap, as = new WeakMap, Bs = new WeakMap, Ks = new WeakMap, Rs = new WeakMap, Ls = new WeakMap, gs = new WeakMap, Us = new WeakMap, ys = new WeakMap, Ws = new WeakMap, is = new WeakMap, rs = new WeakMap, Zs = new WeakMap, Qs = new WeakMap, Is = new WeakMap, Ys = new WeakMap, ds = new WeakMap, es = new WeakMap, Ns = new WeakMap, ms = new WeakMap, sC = new WeakMap, CC = new WeakMap, tC = new WeakMap, kC = new WeakMap, oC = new WeakMap, EC = new WeakMap, (() => {
          const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Gt[Symbol.metadata] ?? null) : void 0;
          PC = [(0, os.t)("diffuseTexture")], OC = [(0, os.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], zC = [(0, os.t)("ambientTexture")], hC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], pC = [(0, os.t)("opacityTexture")], xC = [(0, os.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], DC = [(0, os.t)("reflectionTexture")], qC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], fC = [(0, os.t)("emissiveTexture")], HC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], TC = [(0, os.t)("specularTexture")], MC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], wC = [(0, os.t)("bumpTexture")], XC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], AC = [(0, os.t)("lightmapTexture")], SC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], uC = [(0, os.t)("refractionTexture")], nC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], vC = [(0, os.f)("ambient")], lC = [(0, os.f)("diffuse")], VC = [(0, os.f)("specular")], GC = [(0, os.f)("emissive")], aC = [(0, os.C)()], FC = [(0, os.C)("useAlphaFromDiffuseTexture")], BC = [() => ({
            init(ss) {
              return void 0 === ss && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = ss), ss
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(ss) {
              this._useAlphaFromDiffuseTexture = ss
            }
          })], bC = [(0, os.C)("useEmissiveAsIllumination")], cC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], KC = [(0, os.C)("linkEmissiveWithDiffuse")], RC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], LC = [(0, os.C)("useSpecularOverAlpha")], gC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], UC = [(0, os.C)("useReflectionOverAlpha")], yC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], WC = [(0, os.C)("disableLighting")], iC = [(0, os.c)("_markAllSubMeshesAsLightsDirty")], rC = [(0, os.C)("useObjectSpaceNormalMap")], ZC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], QC = [(0, os.C)("useParallax")], JC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], IC = [(0, os.C)("useParallaxOcclusion")], YC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], dC = [(0, os.C)()], eC = [(0, os.C)("roughness")], NC = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], mC = [(0, os.C)()], jC = [(0, os.C)()], st = [(0, os.C)()], Ct = [(0, os.C)("useLightmapAsShadowmap")], tt = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], kt = [(0, os.h)("diffuseFresnelParameters")], ot = [(0, os.c)("_markAllSubMeshesAsFresnelDirty")], Et = [(0, os.h)("opacityFresnelParameters")], Pt = [(0, os.c)("_markAllSubMeshesAsFresnelAndMiscDirty")], Ot = [(0, os.h)("reflectionFresnelParameters")], zt = [(0, os.c)("_markAllSubMeshesAsFresnelDirty")], ht = [(0, os.h)("refractionFresnelParameters")], pt = [(0, os.c)("_markAllSubMeshesAsFresnelDirty")], xt = [(0, os.h)("emissiveFresnelParameters")], Dt = [(0, os.c)("_markAllSubMeshesAsFresnelDirty")], qt = [(0, os.C)("useReflectionFresnelFromSpecular")], ft = [(0, os.c)("_markAllSubMeshesAsFresnelDirty")], Ht = [(0, os.C)("useGlossinessFromSpecularMapAlpha")], Tt = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], Mt = [(0, os.C)("maxSimultaneousLights")], wt = [(0, os.c)("_markAllSubMeshesAsLightsDirty")], Xt = [(0, os.C)("invertNormalMapX")], At = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], St = [(0, os.C)("invertNormalMapY")], ut = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], nt = [(0, os.C)("twoSidedLighting")], vt = [(0, os.c)("_markAllSubMeshesAsTexturesDirty")], lt = [(0, os.C)("applyDecalMapAfterDetailMap")], Vt = [(0, os.c)("_markAllSubMeshesAsMiscDirty")], (0, ks.h)(ss, null, OC, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseTexture" in ss,
              get: ss => ss.diffuseTexture,
              set: (ss, Cs) => {
                ss.diffuseTexture = Cs
              }
            },
            metadata: Cs
          }, bt, ct), (0, ks.h)(ss, null, hC, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientTexture" in ss,
              get: ss => ss.ambientTexture,
              set: (ss, Cs) => {
                ss.ambientTexture = Cs
              }
            },
            metadata: Cs
          }, Lt, gt), (0, ks.h)(ss, null, xC, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "opacityTexture" in ss,
              get: ss => ss.opacityTexture,
              set: (ss, Cs) => {
                ss.opacityTexture = Cs
              }
            },
            metadata: Cs
          }, Wt, it), (0, ks.h)(ss, null, qC, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "reflectionTexture" in ss,
              get: ss => ss.reflectionTexture,
              set: (ss, Cs) => {
                ss.reflectionTexture = Cs
              }
            },
            metadata: Cs
          }, Qt, Jt), (0, ks.h)(ss, null, HC, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveTexture" in ss,
              get: ss => ss.emissiveTexture,
              set: (ss, Cs) => {
                ss.emissiveTexture = Cs
              }
            },
            metadata: Cs
          }, dt, et), (0, ks.h)(ss, null, MC, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularTexture" in ss,
              get: ss => ss.specularTexture,
              set: (ss, Cs) => {
                ss.specularTexture = Cs
              }
            },
            metadata: Cs
          }, jt, sk), (0, ks.h)(ss, null, XC, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "bumpTexture" in ss,
              get: ss => ss.bumpTexture,
              set: (ss, Cs) => {
                ss.bumpTexture = Cs
              }
            },
            metadata: Cs
          }, kk, Ek), (0, ks.h)(ss, null, SC, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "lightmapTexture" in ss,
              get: ss => ss.lightmapTexture,
              set: (ss, Cs) => {
                ss.lightmapTexture = Cs
              }
            },
            metadata: Cs
          }, zk, hk), (0, ks.h)(ss, null, nC, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "refractionTexture" in ss,
              get: ss => ss.refractionTexture,
              set: (ss, Cs) => {
                ss.refractionTexture = Cs
              }
            },
            metadata: Cs
          }, Dk, qk), (0, ks.h)(ss, null, BC, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAlphaFromDiffuseTexture" in ss,
              get: ss => ss.useAlphaFromDiffuseTexture,
              set: (ss, Cs) => {
                ss.useAlphaFromDiffuseTexture = Cs
              }
            },
            metadata: Cs
          }, Vk, Gk), (0, ks.h)(ss, null, cC, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ss => "useEmissiveAsIllumination" in ss,
              get: ss => ss.useEmissiveAsIllumination,
              set: (ss, Cs) => {
                ss.useEmissiveAsIllumination = Cs
              }
            },
            metadata: Cs
          }, Bk, bk), (0, ks.h)(ss, null, RC, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ss => "linkEmissiveWithDiffuse" in ss,
              get: ss => ss.linkEmissiveWithDiffuse,
              set: (ss, Cs) => {
                ss.linkEmissiveWithDiffuse = Cs
              }
            },
            metadata: Cs
          }, Rk, Lk), (0, ks.h)(ss, null, gC, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useSpecularOverAlpha" in ss,
              get: ss => ss.useSpecularOverAlpha,
              set: (ss, Cs) => {
                ss.useSpecularOverAlpha = Cs
              }
            },
            metadata: Cs
          }, yk, Wk), (0, ks.h)(ss, null, yC, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useReflectionOverAlpha" in ss,
              get: ss => ss.useReflectionOverAlpha,
              set: (ss, Cs) => {
                ss.useReflectionOverAlpha = Cs
              }
            },
            metadata: Cs
          }, Zk, Qk), (0, ks.h)(ss, null, iC, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "disableLighting" in ss,
              get: ss => ss.disableLighting,
              set: (ss, Cs) => {
                ss.disableLighting = Cs
              }
            },
            metadata: Cs
          }, Yk, dk), (0, ks.h)(ss, null, ZC, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useObjectSpaceNormalMap" in ss,
              get: ss => ss.useObjectSpaceNormalMap,
              set: (ss, Cs) => {
                ss.useObjectSpaceNormalMap = Cs
              }
            },
            metadata: Cs
          }, mk, jk), (0, ks.h)(ss, null, JC, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallax" in ss,
              get: ss => ss.useParallax,
              set: (ss, Cs) => {
                ss.useParallax = Cs
              }
            },
            metadata: Cs
          }, to, ko), (0, ks.h)(ss, null, YC, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallaxOcclusion" in ss,
              get: ss => ss.useParallaxOcclusion,
              set: (ss, Cs) => {
                ss.useParallaxOcclusion = Cs
              }
            },
            metadata: Cs
          }, Po, Oo), (0, ks.h)(ss, null, NC, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "roughness" in ss,
              get: ss => ss.roughness,
              set: (ss, Cs) => {
                ss.roughness = Cs
              }
            },
            metadata: Cs
          }, Do, qo), (0, ks.h)(ss, null, tt, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useLightmapAsShadowmap" in ss,
              get: ss => ss.useLightmapAsShadowmap,
              set: (ss, Cs) => {
                ss.useLightmapAsShadowmap = Cs
              }
            },
            metadata: Cs
          }, uo, no), (0, ks.h)(ss, null, ot, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseFresnelParameters" in ss,
              get: ss => ss.diffuseFresnelParameters,
              set: (ss, Cs) => {
                ss.diffuseFresnelParameters = Cs
              }
            },
            metadata: Cs
          }, Go, ao), (0, ks.h)(ss, null, Pt, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "opacityFresnelParameters" in ss,
              get: ss => ss.opacityFresnelParameters,
              set: (ss, Cs) => {
                ss.opacityFresnelParameters = Cs
              }
            },
            metadata: Cs
          }, bo, co), (0, ks.h)(ss, null, zt, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "reflectionFresnelParameters" in ss,
              get: ss => ss.reflectionFresnelParameters,
              set: (ss, Cs) => {
                ss.reflectionFresnelParameters = Cs
              }
            },
            metadata: Cs
          }, Lo, go), (0, ks.h)(ss, null, pt, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "refractionFresnelParameters" in ss,
              get: ss => ss.refractionFresnelParameters,
              set: (ss, Cs) => {
                ss.refractionFresnelParameters = Cs
              }
            },
            metadata: Cs
          }, Wo, io), (0, ks.h)(ss, null, Dt, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveFresnelParameters" in ss,
              get: ss => ss.emissiveFresnelParameters,
              set: (ss, Cs) => {
                ss.emissiveFresnelParameters = Cs
              }
            },
            metadata: Cs
          }, Qo, Jo), (0, ks.h)(ss, null, ft, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ss => "useReflectionFresnelFromSpecular" in ss,
              get: ss => ss.useReflectionFresnelFromSpecular,
              set: (ss, Cs) => {
                ss.useReflectionFresnelFromSpecular = Cs
              }
            },
            metadata: Cs
          }, eo, No), (0, ks.h)(ss, null, Tt, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useGlossinessFromSpecularMapAlpha" in ss,
              get: ss => ss.useGlossinessFromSpecularMapAlpha,
              set: (ss, Cs) => {
                ss.useGlossinessFromSpecularMapAlpha = Cs
              }
            },
            metadata: Cs
          }, sE, CE), (0, ks.h)(ss, null, wt, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "maxSimultaneousLights" in ss,
              get: ss => ss.maxSimultaneousLights,
              set: (ss, Cs) => {
                ss.maxSimultaneousLights = Cs
              }
            },
            metadata: Cs
          }, oE, EE), (0, ks.h)(ss, null, At, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapX" in ss,
              get: ss => ss.invertNormalMapX,
              set: (ss, Cs) => {
                ss.invertNormalMapX = Cs
              }
            },
            metadata: Cs
          }, zE, hE), (0, ks.h)(ss, null, ut, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapY" in ss,
              get: ss => ss.invertNormalMapY,
              set: (ss, Cs) => {
                ss.invertNormalMapY = Cs
              }
            },
            metadata: Cs
          }, DE, qE), (0, ks.h)(ss, null, vt, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "twoSidedLighting" in ss,
              get: ss => ss.twoSidedLighting,
              set: (ss, Cs) => {
                ss.twoSidedLighting = Cs
              }
            },
            metadata: Cs
          }, TE, ME), (0, ks.h)(ss, null, Vt, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyDecalMapAfterDetailMap" in ss,
              get: ss => ss.applyDecalMapAfterDetailMap,
              set: (ss, Cs) => {
                ss.applyDecalMapAfterDetailMap = Cs
              }
            },
            metadata: Cs
          }, AE, SE), (0, ks.h)(null, null, PC, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_diffuseTexture" in ss,
              get: ss => ss._diffuseTexture,
              set: (ss, Cs) => {
                ss._diffuseTexture = Cs
              }
            },
            metadata: Cs
          }, Ft, Bt), (0, ks.h)(null, null, zC, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ambientTexture" in ss,
              get: ss => ss._ambientTexture,
              set: (ss, Cs) => {
                ss._ambientTexture = Cs
              }
            },
            metadata: Cs
          }, Kt, Rt), (0, ks.h)(null, null, pC, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_opacityTexture" in ss,
              get: ss => ss._opacityTexture,
              set: (ss, Cs) => {
                ss._opacityTexture = Cs
              }
            },
            metadata: Cs
          }, Ut, yt), (0, ks.h)(null, null, DC, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_reflectionTexture" in ss,
              get: ss => ss._reflectionTexture,
              set: (ss, Cs) => {
                ss._reflectionTexture = Cs
              }
            },
            metadata: Cs
          }, rt, Zt), (0, ks.h)(null, null, fC, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_emissiveTexture" in ss,
              get: ss => ss._emissiveTexture,
              set: (ss, Cs) => {
                ss._emissiveTexture = Cs
              }
            },
            metadata: Cs
          }, It, Yt), (0, ks.h)(null, null, TC, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_specularTexture" in ss,
              get: ss => ss._specularTexture,
              set: (ss, Cs) => {
                ss._specularTexture = Cs
              }
            },
            metadata: Cs
          }, Nt, mt), (0, ks.h)(null, null, wC, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_bumpTexture" in ss,
              get: ss => ss._bumpTexture,
              set: (ss, Cs) => {
                ss._bumpTexture = Cs
              }
            },
            metadata: Cs
          }, Ck, tk), (0, ks.h)(null, null, AC, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_lightmapTexture" in ss,
              get: ss => ss._lightmapTexture,
              set: (ss, Cs) => {
                ss._lightmapTexture = Cs
              }
            },
            metadata: Cs
          }, Pk, Ok), (0, ks.h)(null, null, uC, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_refractionTexture" in ss,
              get: ss => ss._refractionTexture,
              set: (ss, Cs) => {
                ss._refractionTexture = Cs
              }
            },
            metadata: Cs
          }, pk, xk), (0, ks.h)(null, null, vC, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientColor" in ss,
              get: ss => ss.ambientColor,
              set: (ss, Cs) => {
                ss.ambientColor = Cs
              }
            },
            metadata: Cs
          }, fk, Hk), (0, ks.h)(null, null, lC, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseColor" in ss,
              get: ss => ss.diffuseColor,
              set: (ss, Cs) => {
                ss.diffuseColor = Cs
              }
            },
            metadata: Cs
          }, Tk, Mk), (0, ks.h)(null, null, VC, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColor" in ss,
              get: ss => ss.specularColor,
              set: (ss, Cs) => {
                ss.specularColor = Cs
              }
            },
            metadata: Cs
          }, wk, Xk), (0, ks.h)(null, null, GC, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveColor" in ss,
              get: ss => ss.emissiveColor,
              set: (ss, Cs) => {
                ss.emissiveColor = Cs
              }
            },
            metadata: Cs
          }, Ak, Sk), (0, ks.h)(null, null, aC, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularPower" in ss,
              get: ss => ss.specularPower,
              set: (ss, Cs) => {
                ss.specularPower = Cs
              }
            },
            metadata: Cs
          }, uk, nk), (0, ks.h)(null, null, FC, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useAlphaFromDiffuseTexture" in ss,
              get: ss => ss._useAlphaFromDiffuseTexture,
              set: (ss, Cs) => {
                ss._useAlphaFromDiffuseTexture = Cs
              }
            },
            metadata: Cs
          }, vk, lk), (0, ks.h)(null, null, bC, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useEmissiveAsIllumination" in ss,
              get: ss => ss._useEmissiveAsIllumination,
              set: (ss, Cs) => {
                ss._useEmissiveAsIllumination = Cs
              }
            },
            metadata: Cs
          }, ak, Fk), (0, ks.h)(null, null, KC, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ss => "_linkEmissiveWithDiffuse" in ss,
              get: ss => ss._linkEmissiveWithDiffuse,
              set: (ss, Cs) => {
                ss._linkEmissiveWithDiffuse = Cs
              }
            },
            metadata: Cs
          }, ck, Kk), (0, ks.h)(null, null, LC, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useSpecularOverAlpha" in ss,
              get: ss => ss._useSpecularOverAlpha,
              set: (ss, Cs) => {
                ss._useSpecularOverAlpha = Cs
              }
            },
            metadata: Cs
          }, gk, Uk), (0, ks.h)(null, null, UC, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useReflectionOverAlpha" in ss,
              get: ss => ss._useReflectionOverAlpha,
              set: (ss, Cs) => {
                ss._useReflectionOverAlpha = Cs
              }
            },
            metadata: Cs
          }, ik, rk), (0, ks.h)(null, null, WC, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "_disableLighting" in ss,
              get: ss => ss._disableLighting,
              set: (ss, Cs) => {
                ss._disableLighting = Cs
              }
            },
            metadata: Cs
          }, Jk, Ik), (0, ks.h)(null, null, rC, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useObjectSpaceNormalMap" in ss,
              get: ss => ss._useObjectSpaceNormalMap,
              set: (ss, Cs) => {
                ss._useObjectSpaceNormalMap = Cs
              }
            },
            metadata: Cs
          }, ek, Nk), (0, ks.h)(null, null, QC, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useParallax" in ss,
              get: ss => ss._useParallax,
              set: (ss, Cs) => {
                ss._useParallax = Cs
              }
            },
            metadata: Cs
          }, so, Co), (0, ks.h)(null, null, IC, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useParallaxOcclusion" in ss,
              get: ss => ss._useParallaxOcclusion,
              set: (ss, Cs) => {
                ss._useParallaxOcclusion = Cs
              }
            },
            metadata: Cs
          }, oo, Eo), (0, ks.h)(null, null, dC, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ss => "parallaxScaleBias" in ss,
              get: ss => ss.parallaxScaleBias,
              set: (ss, Cs) => {
                ss.parallaxScaleBias = Cs
              }
            },
            metadata: Cs
          }, zo, ho), (0, ks.h)(null, null, eC, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "_roughness" in ss,
              get: ss => ss._roughness,
              set: (ss, Cs) => {
                ss._roughness = Cs
              }
            },
            metadata: Cs
          }, po, xo), (0, ks.h)(null, null, mC, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: ss => "indexOfRefraction" in ss,
              get: ss => ss.indexOfRefraction,
              set: (ss, Cs) => {
                ss.indexOfRefraction = Cs
              }
            },
            metadata: Cs
          }, fo, Ho), (0, ks.h)(null, null, jC, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertRefractionY" in ss,
              get: ss => ss.invertRefractionY,
              set: (ss, Cs) => {
                ss.invertRefractionY = Cs
              }
            },
            metadata: Cs
          }, To, Mo), (0, ks.h)(null, null, st, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaCutOff" in ss,
              get: ss => ss.alphaCutOff,
              set: (ss, Cs) => {
                ss.alphaCutOff = Cs
              }
            },
            metadata: Cs
          }, wo, Xo), (0, ks.h)(null, null, Ct, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useLightmapAsShadowmap" in ss,
              get: ss => ss._useLightmapAsShadowmap,
              set: (ss, Cs) => {
                ss._useLightmapAsShadowmap = Cs
              }
            },
            metadata: Cs
          }, Ao, So), (0, ks.h)(null, null, kt, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_diffuseFresnelParameters" in ss,
              get: ss => ss._diffuseFresnelParameters,
              set: (ss, Cs) => {
                ss._diffuseFresnelParameters = Cs
              }
            },
            metadata: Cs
          }, vo, Vo), (0, ks.h)(null, null, Et, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_opacityFresnelParameters" in ss,
              get: ss => ss._opacityFresnelParameters,
              set: (ss, Cs) => {
                ss._opacityFresnelParameters = Cs
              }
            },
            metadata: Cs
          }, Fo, Bo), (0, ks.h)(null, null, Ot, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_reflectionFresnelParameters" in ss,
              get: ss => ss._reflectionFresnelParameters,
              set: (ss, Cs) => {
                ss._reflectionFresnelParameters = Cs
              }
            },
            metadata: Cs
          }, Ko, Ro), (0, ks.h)(null, null, ht, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_refractionFresnelParameters" in ss,
              get: ss => ss._refractionFresnelParameters,
              set: (ss, Cs) => {
                ss._refractionFresnelParameters = Cs
              }
            },
            metadata: Cs
          }, Uo, yo), (0, ks.h)(null, null, xt, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_emissiveFresnelParameters" in ss,
              get: ss => ss._emissiveFresnelParameters,
              set: (ss, Cs) => {
                ss._emissiveFresnelParameters = Cs
              }
            },
            metadata: Cs
          }, ro, Zo), (0, ks.h)(null, null, qt, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useReflectionFresnelFromSpecular" in ss,
              get: ss => ss._useReflectionFresnelFromSpecular,
              set: (ss, Cs) => {
                ss._useReflectionFresnelFromSpecular = Cs
              }
            },
            metadata: Cs
          }, Io, Yo), (0, ks.h)(null, null, Ht, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useGlossinessFromSpecularMapAlpha" in ss,
              get: ss => ss._useGlossinessFromSpecularMapAlpha,
              set: (ss, Cs) => {
                ss._useGlossinessFromSpecularMapAlpha = Cs
              }
            },
            metadata: Cs
          }, mo, jo), (0, ks.h)(null, null, Mt, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "_maxSimultaneousLights" in ss,
              get: ss => ss._maxSimultaneousLights,
              set: (ss, Cs) => {
                ss._maxSimultaneousLights = Cs
              }
            },
            metadata: Cs
          }, tE, kE), (0, ks.h)(null, null, Xt, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "_invertNormalMapX" in ss,
              get: ss => ss._invertNormalMapX,
              set: (ss, Cs) => {
                ss._invertNormalMapX = Cs
              }
            },
            metadata: Cs
          }, PE, OE), (0, ks.h)(null, null, St, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "_invertNormalMapY" in ss,
              get: ss => ss._invertNormalMapY,
              set: (ss, Cs) => {
                ss._invertNormalMapY = Cs
              }
            },
            metadata: Cs
          }, pE, xE), (0, ks.h)(null, null, nt, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "_twoSidedLighting" in ss,
              get: ss => ss._twoSidedLighting,
              set: (ss, Cs) => {
                ss._twoSidedLighting = Cs
              }
            },
            metadata: Cs
          }, fE, HE), (0, ks.h)(null, null, lt, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_applyDecalMapAfterDetailMap" in ss,
              get: ss => ss._applyDecalMapAfterDetailMap,
              set: (ss, Cs) => {
                ss._applyDecalMapAfterDetailMap = Cs
              }
            },
            metadata: Cs
          }, wE, XE), Cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Cs
          })
        })(), ss.ForceGLSL = !1, ss._ShaderLoader = new us.d((() => [Promise.all([ts.e(669), ts.e(668)]).then((() => ts(56761))), Promise.all([ts.e(674), ts.e(670), ts.e(683), ts.e(673)]).then((() => ts(56948)))]), (() => [Promise.all([ts.e(690), ts.e(685)]).then((() => ts(57089))), Promise.all([ts.e(691), ts.e(701), ts.e(687)]).then((() => ts(57251)))])), ss
      })(),
      Rs = !1;

    function Ls() {
      Rs || (Rs = !0, (0, xs.i)(), (0, Gs.g)("BABYLON.StandardMaterial", Ks), Ps.h.DefaultMaterialFactory = ss => new Ks("default material", ss))
    }
    Object.getOwnPropertyDescriptor(Ks.prototype, "decalMap") || Object.defineProperty(Ks.prototype, "decalMap", (0, as.g)("StandardMaterial", "decalMap"))
  },
  43934: (ss, Cs, ts) => {
    function ks(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    ts.d(Cs, {
      b: () => ks
    })
  },
  43921: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    class ks {
      constructor(ss, Cs) {
        this._webGL = {
          load: ss,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: Cs,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(ss) {
        const Cs = 1 === ss ? this._webGPU : this._webGL;
        return Cs.loaded ? void 0 : async () => {
          await this._loadAsync(Cs)
        }
      }
      async _loadAsync(ss) {
        if (ss.loaded) return;
        let Cs = ss.loadPromise;
        const ts = null === Cs;
        ts && (Cs = Promise.all(ss.load()), ss.loadPromise = Cs);
        let ks = !1;
        try {
          await Cs, ks = !0
        } finally {
          ts && this._completeLoad(ss, ks)
        }
      }
      _completeLoad(ss, Cs) {
        ss.loaded = Cs, ss.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);