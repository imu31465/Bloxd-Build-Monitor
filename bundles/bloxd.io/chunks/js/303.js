export const id = 303;
export const ids = [303];
export const modules = {
  42778: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    var Ts = fs(42411);

    function ws(ss) {
      return class extends ss {
        constructor() {
          super(...arguments);
          const ss = new.target;
          if (!ss[Symbol.metadata]) {
            const Qs = Object.getPrototypeOf(ss)?.[Symbol.metadata];
            ss[Symbol.metadata] = Qs ? Object.create(Qs) : {}
          }
          const Qs = (0, Ts.c)(ss[Symbol.metadata]);
          Qs._imageProcessingConfiguration || (Qs._imageProcessingConfiguration = {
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
          ss !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !ss && this.Rm ? this._imageProcessingConfiguration = this.Rm().imageProcessingConfiguration : ss && (this._imageProcessingConfiguration = ss), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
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
  42667: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      i: () => ws
    });
    var Ts = fs(42670);

    function ws(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class Ds extends Ts.c {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  42752: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Hs
    });
    var Ts = fs(42400),
      ws = fs(42676),
      Ds = fs(42406),
      Ks = fs(42733),
      ls = fs(42670),
      Fs = fs(42755),
      vs = fs(42719);
    class Us extends ls.c {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let Hs = (() => {
      var ss, Qs, fs, ls;
      let Hs, as, Bs, Os, As, Ms, ys = Fs.b,
        es = [],
        ns = [],
        Ns = [],
        cs = [],
        Gs = [],
        Cs = [],
        ks = [],
        hs = [],
        Zs = [],
        Ls = [],
        ds = [],
        ts = [];
      return ss = class extends ys {
        get texture() {
          return (0, Ts.e)(this, Qs, "f")
        }
        set texture(ss) {
          (0, Ts.h)(this, Qs, ss, "f")
        }
        get normalBlendMethod() {
          return (0, Ts.e)(this, fs, "f")
        }
        set normalBlendMethod(ss) {
          (0, Ts.h)(this, fs, ss, "f")
        }
        get isEnabled() {
          return (0, Ts.e)(this, ls, "f")
        }
        set isEnabled(ss) {
          (0, Ts.h)(this, ls, ss, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ss) {
          let Ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ss, "DetailMap", 140, new Us, Ds), this._texture = null, Qs.set(this, (0, Ts.l)(this, es, void 0)), this.diffuseBlendLevel = ((0, Ts.l)(this, ns), (0, Ts.l)(this, Ns, 1)), this.roughnessBlendLevel = ((0, Ts.l)(this, cs), (0, Ts.l)(this, Gs, 1)), this.bumpLevel = ((0, Ts.l)(this, Cs), (0, Ts.l)(this, ks, 1)), this._normalBlendMethod = ((0, Ts.l)(this, hs), ws.c.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), fs.set(this, (0, Ts.l)(this, Zs, void 0)), this._isEnabled = ((0, Ts.l)(this, Ls), !1), ls.set(this, (0, Ts.l)(this, ds, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Ts.l)(this, ts), this._internalMarkAllSubMeshesAsTexturesDirty = ss._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ss, Qs, fs) {
          return !this._isEnabled || !(ss._areTexturesDirty && Qs.texturesEnabled && fs.getCaps().standardDerivatives && this._texture && Ks.d.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(ss, Qs) {
          if (this._isEnabled) {
            ss.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const fs = Qs.tO();
            ss._areTexturesDirty && (fs.getCaps().standardDerivatives && this._texture && Ks.d.DetailTextureEnabled && this._isEnabled ? ((0, vs.bb)(this._texture, ss, "DETAIL"), ss.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : ss.DETAIL = !1)
          } else ss.DETAIL = !1
        }
        bindForSubMesh(ss, Qs) {
          if (!this._isEnabled) return;
          const fs = this._material.isFrozen;
          ss.useUbo && fs && ss.isSync || this._texture && Ks.d.DetailTextureEnabled && (ss.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, vs.A)(this._texture, ss, "detail")), Qs.texturesEnabled && this._texture && Ks.d.DetailTextureEnabled && ss.setTexture("detailSampler", this._texture)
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
      }, Qs = new WeakMap, fs = new WeakMap, ls = new WeakMap, (() => {
        const Qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(ys[Symbol.metadata] ?? null) : void 0;
        Hs = [(0, Ds.B)("detailTexture"), (0, Ds.h)("_markAllSubMeshesAsTexturesDirty")], as = [(0, Ds.J)()], Bs = [(0, Ds.J)()], Os = [(0, Ds.J)()], As = [(0, Ds.J)(), (0, Ds.h)("_markAllSubMeshesAsTexturesDirty")], Ms = [(0, Ds.J)(), (0, Ds.h)("_markAllSubMeshesAsTexturesDirty")], (0, Ts.i)(ss, null, Hs, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ss => "texture" in ss,
            get: ss => ss.texture,
            set: (ss, Qs) => {
              ss.texture = Qs
            }
          },
          metadata: Qs
        }, es, ns), (0, Ts.i)(ss, null, As, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: ss => "normalBlendMethod" in ss,
            get: ss => ss.normalBlendMethod,
            set: (ss, Qs) => {
              ss.normalBlendMethod = Qs
            }
          },
          metadata: Qs
        }, Zs, Ls), (0, Ts.i)(ss, null, Ms, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "isEnabled" in ss,
            get: ss => ss.isEnabled,
            set: (ss, Qs) => {
              ss.isEnabled = Qs
            }
          },
          metadata: Qs
        }, ds, ts), (0, Ts.i)(null, null, as, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffuseBlendLevel" in ss,
            get: ss => ss.diffuseBlendLevel,
            set: (ss, Qs) => {
              ss.diffuseBlendLevel = Qs
            }
          },
          metadata: Qs
        }, Ns, cs), (0, Ts.i)(null, null, Bs, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "roughnessBlendLevel" in ss,
            get: ss => ss.roughnessBlendLevel,
            set: (ss, Qs) => {
              ss.roughnessBlendLevel = Qs
            }
          },
          metadata: Qs
        }, Gs, Cs), (0, Ts.i)(null, null, Os, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: ss => "bumpLevel" in ss,
            get: ss => ss.bumpLevel,
            set: (ss, Qs) => {
              ss.bumpLevel = Qs
            }
          },
          metadata: Qs
        }, ks, hs), Qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qs
        })
      })(), ss
    })()
  },
  42670: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    class Ts {
      constructor(ss) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = ss, ss)
          for (const Qs in ss) Object.prototype.hasOwnProperty.call(ss, Qs) && this._setDefaultValue(Qs)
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
        for (let Qs = 0; Qs < this._keys.length; Qs++) {
          const fs = this._keys[Qs];
          if (this[fs] !== ss[fs]) return !1
        }
        return !0
      }
      cloneTo(ss) {
        this._keys.length !== ss._keys.length && (ss._keys = this._keys.slice(0));
        for (let Qs = 0; Qs < this._keys.length; Qs++) {
          const fs = this._keys[Qs];
          ss[fs] = this[fs]
        }
      }
      reset() {
        for (const ss of this._keys) this._setDefaultValue(ss)
      }
      _setDefaultValue(ss) {
        const Qs = this._externalProperties?.[ss]?.type ?? typeof this[ss],
          fs = this._externalProperties?.[ss]?.default;
        switch (Qs) {
          case "number":
            this[ss] = fs ?? 0;
            break;
          case "string":
            this[ss] = fs ?? "";
            break;
          default:
            this[ss] = fs ?? !1
        }
      }
      toString() {
        let ss = "";
        for (let Qs = 0; Qs < this._keys.length; Qs++) {
          const fs = this._keys[Qs],
            Ts = this[fs];
          switch (typeof Ts) {
            case "number":
            case "string":
              ss += "#define " + fs + " " + Ts + "\n";
              break;
            default:
              Ts && (ss += "#define " + fs + "\n")
          }
        }
        return ss
      }
    }
  },
  42767: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      i: () => Ks,
      k: () => Ds
    });
    var Ts, ws = fs(39049);

    function Ds(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const Ts = Qs(ss);
      if (!Number.isInteger(Ts) || Ts < 0 || Ts > fs) throw new Error(`Invalid geometry object ID ${Ts} for mesh "${ss.name}". Object IDs must be integers between 0 and 0x${fs.toString(16).toUpperCase()}.`);
      return Ts
    }

    function Ks(ss, Qs) {
      const fs = Qs(ss);
      if (!Number.isInteger(fs) || fs < 0 || fs > 255 || 0 !== fs && 0 === (63 & fs)) throw new Error(`Invalid geometry mesh-blending tag ${fs} for mesh "${ss.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return fs
    }! function(ss) {
      ss[ss.Zero = 0] = "Zero", ss[ss.One = 1] = "One", ss[ss.MaxViewZ = 2] = "MaxViewZ", ss[ss.NoClear = 3] = "NoClear"
    }(Ts || (Ts = {}));
    class ls {
      static CreateConfiguration(ss) {
        return ls._Configurations[ss] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: ws.c.Zero(),
          currentViewProjection: ws.c.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, ls._Configurations[ss]
      }
      static DeleteConfiguration(ss) {
        delete ls._Configurations[ss]
      }
      static GetConfiguration(ss) {
        return ls._Configurations[ss]
      }
      static _PrepareConfiguration(ss, Qs, fs) {
        const Ts = ls._Configurations[ss];
        Ts._attachments = Qs, Ts._colorAttachments = fs, Ts._mrtCount = Qs.length;
        let ws = "#define PREPASS\n";
        for (const Ds of ls.GeometryTextureDescriptions) {
          const ss = Ts.defines[Ds.defineIndex];
          void 0 !== ss && (ws += `#define ${Ds.define}\n#define ${Ds.defineIndex} ${ss}\n`)
        }
        Ts.objectIdIsRedFormat && (ws += "#define PREPASS_OBJECT_ID_R8\n"), Ts._defines = ws + `#define SCENE_MRT_COUNT ${Qs.length}\n`
      }
      static _PrepareStringDefines(ss, Qs) {
        const fs = ls._Configurations[ss];
        return !!fs?._defines && (Qs.push(fs._defines), !0)
      }
      static _BindAttachmentsForEffect(ss, Qs) {
        const fs = ls._Configurations[ss.currentRenderPassId];
        return !fs?._attachments || (ss.bindAttachments(Qs._multiTarget ? fs._attachments : fs._colorAttachments), Qs._multiTarget || void 0 !== fs.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(ss) {
        const Qs = ls._Configurations[ss.currentRenderPassId];
        Qs?._colorAttachments && ss.bindAttachments(Qs._colorAttachments)
      }
      static _BindColorAttachments(ss) {
        const Qs = ls._Configurations[ss.currentRenderPassId];
        return !Qs?._colorAttachments || (ss.bindAttachments(Qs._colorAttachments), void 0 !== Qs.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(ss) {
        const Qs = ls._Configurations[ss.currentRenderPassId];
        return !Qs?._colorAttachments || void 0 !== Qs.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(ss, Qs) {
        const fs = ls._Configurations[ss.currentRenderPassId];
        if (!fs) return;
        const Ts = ss.getAlphaMode(),
          ws = void 0 === fs.defines.PREPASS_COLOR_INDEX || 2 === Ts || 1 === Ts || 17 === Ts;
        Qs.setFloat("geometryZeroAlphaDiscard", ws ? 1 : 0)
      }
      static AddUniformsAndSamplers(ss, Qs) {
        ss.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(ss, Qs) {
        for (const fs of Qs)
          if (fs.Zk)
            for (const Qs of fs.Zk) Qs._removeDrawWrapper(ss)
      }
      static PrepareDefines(ss, Qs, fs) {
        if (!fs._arePrePassDirty) return;
        const Ts = ls._Configurations[ss];
        if (!Ts) return;
        fs.PREPASS = !0;
        let ws = 0;
        for (let Ds = 0; Ds < ls.GeometryTextureDescriptions.length; Ds++) {
          const ss = ls.GeometryTextureDescriptions[Ds],
            Qs = ss.define,
            Ks = ss.defineIndex,
            Fs = Ts.defines[Ks];
          void 0 !== Fs ? (fs[Qs] = !0, fs[Ks] = Fs, ws++) : (fs[Qs] = !1, delete fs[Ks])
        }
        fs.PREPASS_OBJECT_ID_R8 = Ts.objectIdIsRedFormat, fs.SCENE_MRT_COUNT = Ts._mrtCount ?? ws, fs.BONES_VELOCITY_ENABLED = Qs.useBones && Qs.computeBonesUsingShaders && Qs.skeleton && !Qs.skeleton.isUsingTextureForMatrices && -1 === Ts.excludedSkinnedMesh.indexOf(Qs)
      }
      static Bind(ss, Qs, fs, Ts, ws) {
        const Fs = ls._Configurations[ss];
        if (!Fs) return;
        const vs = fs.Rm(),
          Us = vs.tO();
        if (Fs.reverseCulling && Us.setStateCullFaceType(vs._mirroredCameraPosition ? ws.cullBackFaces : !ws.cullBackFaces), void 0 !== Fs.defines.PREPASS_OBJECT_ID_INDEX) {
          const ss = Fs.objectIdIsRedFormat ? 255 : 16777215;
          let Ts = fs.uniqueId;
          if (Fs.objectIdProvider) Ts = Ds(fs, Fs.objectIdProvider, ss);
          else if (Ts > ss) throw new Error(`Invalid geometry object ID ${Ts} for mesh "${fs.name}". Object IDs must be integers between 0 and 0x${ss.toString(16).toUpperCase()}.`);
          Qs.setFloat("objectId", Ts)
        }
        if (void 0 !== Fs.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const ss = Fs.meshBlendTagProvider ? Ks(fs, Fs.meshBlendTagProvider) : fs.meshBlendingTag;
          Qs.setInt("meshBlendTag", ss)
        }
        if (void 0 !== Fs.defines.PREPASS_VELOCITY_INDEX || void 0 !== Fs.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const ss = Fs._currentWorldMatrices ?? (Fs._currentWorldMatrices = {}),
            ws = Fs._worldMatrixFrameIds ?? (Fs._worldMatrixFrameIds = {});
          if (ss[fs.uniqueId] || (ss[fs.uniqueId] = Ts.clone(), Fs.previousWorldMatrices[fs.uniqueId] = Ts.clone()), ws[fs.uniqueId] !== Us.frameId && (Fs.previousWorldMatrices[fs.uniqueId].RJ(ss[fs.uniqueId]), ws[fs.uniqueId] = Us.frameId), ss[fs.uniqueId].RJ(Ts), -1 === Fs.lastUpdateFrameId ? (Fs.lastUpdateFrameId = Us.frameId, Fs.previousViewProjection.RJ(vs.getTransformMatrix()), Fs.currentViewProjection.RJ(vs.getTransformMatrix())) : Fs.currentViewProjection.updateFlag !== vs.getTransformMatrix().updateFlag ? (Fs.lastUpdateFrameId = Us.frameId, Fs.previousViewProjection.RJ(Fs.currentViewProjection), Fs.currentViewProjection.RJ(vs.getTransformMatrix())) : Fs.lastUpdateFrameId !== Us.frameId && (Fs.lastUpdateFrameId = Us.frameId, Fs.previousViewProjection.RJ(Fs.currentViewProjection)), Qs.setMatrix("previousWorld", Fs.previousWorldMatrices[fs.uniqueId]), Qs.setMatrix("previousViewProjection", Fs.previousViewProjection), fs.useBones && fs.computeBonesUsingShaders && fs.skeleton) {
            const ss = fs.skeleton;
            if (!ss.isUsingTextureForMatrices || -1 === Qs.getUniformIndex("boneTextureInfo")) {
              const Ts = ss.getTransformMatrices(fs);
              Ts && (Fs.previousBones[fs.uniqueId] || (Fs.previousBones[fs.uniqueId] = Ts.slice()), Qs.setMatrices("mPreviousBones", Fs.previousBones[fs.uniqueId]), Fs.previousBones[fs.uniqueId].set(Ts))
            }
          }
        }
      }
    }
    ls.GeometryTextureDescriptions = [{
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
    }], ls._Configurations = {}
  },
  42755: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => as,
      e: () => Os
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(42287),
      Ks = fs(42261);
    const ls = new RegExp("^([gimus]+)!");
    class Fs {
      constructor(ss) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = ss, this._scene = ss.Rm(), this._engine = this._scene.tO()
      }
      _addPlugin(ss) {
        for (let Ts = 0; Ts < this._plugins.length; ++Ts)
          if (this._plugins[Ts].name === ss.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ss.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ss.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const Qs = ss.getClassName();
        Fs._MaterialPluginClassToMainDefine[Qs] || (Fs._MaterialPluginClassToMainDefine[Qs] = "MATERIALPLUGIN_" + ++Fs._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (ss, Qs) => this._handlePluginEvent(ss, Qs), this._plugins.push(ss), this._plugins.sort(((ss, Qs) => ss.priority - Qs.priority)), this._codeInjectionPoints = {};
        const fs = {};
        fs[Fs._MaterialPluginClassToMainDefine[Qs]] = {
          type: "boolean",
          default: !0
        };
        for (const Ts of this._plugins) Ts.collectDefines(fs), this._collectPointNames("vertex", Ts.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", Ts.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = fs, !0
      }
      _activatePlugin(ss) {
        -1 === this._activePlugins.indexOf(ss) && (this._activePlugins.push(ss), this._activePlugins.sort(((ss, Qs) => ss.priority - Qs.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), ss.registerForExtraEvents && (this._activePluginsForExtraEvents.push(ss), this._activePluginsForExtraEvents.sort(((ss, Qs) => ss.priority - Qs.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(ss) {
        for (let Qs = 0; Qs < this._plugins.length; ++Qs)
          if (this._plugins[Qs].name === ss) return this._plugins[Qs];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(ss) {
        let Qs = !0;
        for (const fs of this._activePlugins) Qs = Qs && fs.isReadyForSubMesh(ss.defines, this._scene, this._engine, ss.subMesh);
        ss.isReadyForSubMesh = Qs
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(ss) {
        for (const Qs of this._activePlugins) Qs.prepareDefinesBeforeAttributes(ss.defines, this._scene, ss.mesh)
      }
      _handlePluginEventPrepareDefines(ss) {
        for (const Qs of this._activePlugins) Qs.prepareDefines(ss.defines, this._scene, ss.mesh)
      }
      _handlePluginEventHardBindForSubMesh(ss) {
        for (const Qs of this._activePluginsForExtraEvents) Qs.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ss.subMesh)
      }
      _handlePluginEventBindForSubMesh(ss) {
        for (const Qs of this._activePlugins) Qs.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ss.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(ss) {
        let Qs = !1;
        for (const fs of this._activePluginsForExtraEvents)
          if (Qs = fs.hasRenderTargetTextures(), Qs) break;
        ss.hasRenderTargetTextures = Qs
      }
      _handlePluginEventFillRenderTargetTextures(ss) {
        for (const Qs of this._activePluginsForExtraEvents) Qs.fillRenderTargetTextures(ss.renderTargets)
      }
      _handlePluginEvent(ss, Qs) {
        switch (ss) {
          case 512: {
            const ss = Qs;
            for (const Qs of this._activePlugins) Qs.getActiveTextures(ss.activeTextures);
            break
          }
          case 256: {
            const ss = Qs;
            for (const Qs of this._activePlugins) Qs.getAnimatables(ss.animatables);
            break
          }
          case 1024: {
            const ss = Qs;
            let fs = !1;
            for (const Qs of this._activePlugins)
              if (fs = Qs.hasTexture(ss.texture), fs) break;
            ss.hasTexture = fs;
            break
          }
          case 2: {
            const ss = Qs;
            for (const Qs of this._plugins) Qs.dispose(ss.forceDisposeTextures);
            break
          }
          case 4:
            Qs.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const ss = Qs;
            for (const Qs of this._activePlugins) ss.fallbackRank = Qs.addFallbacks(ss.defines, ss.fallbacks, ss.fallbackRank), Qs.getAttributes(ss.attributes, this._scene, ss.mesh);
            this._uniformList.length > 0 && ss.uniforms.push(...this._uniformList), this._samplerList.length > 0 && ss.samplers.push(...this._samplerList), this._uboList.length > 0 && ss.uniformBuffersNames.push(...this._uboList), ss.customCode = this._injectCustomCode(ss, ss.customCode);
            break
          }
          case 8: {
            const ss = Qs;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const fs = 1 === this._material.shaderLanguage;
            for (const Qs of this._plugins) {
              const Ts = Qs.getUniforms(this._material.shaderLanguage);
              if (Ts) {
                if (Ts.ubo)
                  for (const Qs of Ts.ubo) {
                    if (Qs.size && Qs.type) {
                      const Ts = Qs.arraySize ?? 0;
                      if (ss.ubo.addUniform(Qs.name, Qs.size, Ts), fs) {
                        let ss;
                        switch (Qs.type) {
                          case "mat4":
                            ss = "mat4x4f";
                            break;
                          case "float":
                            ss = "f32";
                            break;
                          default:
                            ss = `${Qs.type}f`
                        }
                        this._uboDeclaration += Ts > 0 ? `uniform ${Qs.name}: array<${ss}, ${Ts}>;\n` : `uniform ${Qs.name}: ${ss};\n`
                      } else this._uboDeclaration += `${Qs.type} ${Qs.name}${Ts>0?`[${Ts}]`:""};\n`
                    }
                    this._uniformList.push(Qs.name)
                  }
                Ts.vertex && (this._vertexDeclaration += Ts.vertex + "\n"), Ts.fragment && (this._fragmentDeclaration += Ts.fragment + "\n"), Ts.externalUniforms && this._uniformList.push(...Ts.externalUniforms)
              }
              Qs.getSamplers(this._samplerList), Qs.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(ss, Qs) {
        if (Qs)
          for (const fs in Qs) this._codeInjectionPoints[ss] || (this._codeInjectionPoints[ss] = {}), this._codeInjectionPoints[ss][fs] = !0
      }
      _injectCustomCode(ss, Qs) {
        return (fs, Ts) => {
          Qs && (Ts = Qs(fs, Ts)), this._uboDeclaration && (Ts = Ts.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (Ts = Ts.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (Ts = Ts.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const ws = this._codeInjectionPoints?.[fs];
          if (!ws) return Ts;
          let Fs = null;
          for (let Qs in ws) {
            let ws = "";
            for (const Ts of this._activePlugins) {
              const ls = this._material.shaderLanguage;
              let vs = Ts.getCustomCode(fs, ls)?.[Qs];
              vs && (Ts.resolveIncludes && (null === Fs && (Fs = {
                defines: [],
                indexParameters: ss.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: Ks.d.GetShadersRepository(ls),
                includesShadersStore: Ks.d.GetIncludesShadersStore(ls),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                UDs: this._engine.UDs,
                processCodeAfterIncludes: void 0
              }), Fs.isFragment = "fragment" === fs, (0, Ds.k)(vs, Fs, (ss => vs = ss))), ws += vs + "\n")
            }
            if (ws.length > 0)
              if ("!" === Qs.charAt(0)) {
                Qs = Qs.substring(1);
                let ss = "g";
                if ("!" === Qs.charAt(0)) ss = "", Qs = Qs.substring(1);
                else {
                  const fs = ls.exec(Qs);
                  fs && fs.length >= 2 && (ss = fs[1], Qs = Qs.substring(ss.length + 1))
                }
                ss.indexOf("g") < 0 && (ss += "g");
                const fs = new RegExp(Qs, ss);
                let Ds = fs.exec(Ts);
                for (; null !== Ds;) {
                  const {
                    index: ss
                  } = Ds, Qs = vs(ws, Ds);
                  Ts = Ts.substring(0, ss) + Qs + Ts.substring(ss + Ds[0].length), fs.lastIndex = ss + Qs.length, Ds = fs.exec(Ts)
                }
              } else {
                const ss = "#define " + Qs;
                Ts = Ts.replace(ss, "\n" + ws + "\n" + ss)
              }
          }
          return Ts
        }
      }
    }
    Fs._MaterialPluginClassToMainDefine = {}, Fs._MaterialPluginCounter = 0;

    function vs(ss, Qs) {
      return ss.replace(/\$(\d+)/g, ((ss, fs) => {
        const Ts = Number(fs);
        return Ts < Qs.length ? Qs[Ts] : ""
      }))
    }
    var Us = fs(42422),
      Hs = fs(39095);
    let as = (() => {
        var ss;
        let Qs, fs, Ds, Ks, ls = [],
          vs = [],
          Hs = [],
          as = [],
          Bs = [],
          Os = [],
          As = [],
          Ms = [];
        return ss = class {
          isCompatible(ss) {
            return 0 === ss
          }
          _enable(ss) {
            ss && this._pluginManager._activatePlugin(this)
          }
          constructor(ss, Qs, fs, ws) {
            let Ds = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              Ks = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              Us = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, Ts.l)(this, ls, void 0), this.priority = ((0, Ts.l)(this, vs), (0, Ts.l)(this, Hs, 500)), this.resolveIncludes = ((0, Ts.l)(this, as), (0, Ts.l)(this, Bs, !1)), this.registerForExtraEvents = ((0, Ts.l)(this, Os), (0, Ts.l)(this, As, !1)), this.doNotSerialize = ((0, Ts.l)(this, Ms), !1), this._material = ss, this.name = Qs, this.priority = fs, this.resolveIncludes = Us, ss.pluginManager || (ss.pluginManager = new Fs(ss), ss.sV.add((() => {
              ss.pluginManager = void 0
            }))), this._pluginDefineNames = ws, this._pluginManager = ss.pluginManager, Ds && this._pluginManager._addPlugin(this), Ks && this._enable(!0), this.markAllDefinesAsDirty = ss._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(ss, Qs, fs, Ts) {
            return !0
          }
          hardBindForSubMesh(ss, Qs, fs, Ts) {}
          bindForSubMesh(ss, Qs, fs, Ts) {}
          dispose(ss) {}
          getCustomCode(ss) {
            return null
          }
          collectDefines(ss) {
            if (this._pluginDefineNames)
              for (const Qs of Object.keys(this._pluginDefineNames)) {
                if ("_" === Qs[0]) continue;
                const fs = typeof this._pluginDefineNames[Qs];
                ss[Qs] = {
                  type: "number" === fs ? "number" : "string" === fs ? "string" : "boolean" === fs ? "boolean" : "object",
                  default: this._pluginDefineNames[Qs]
                }
              }
          }
          prepareDefinesBeforeAttributes(ss, Qs, fs) {}
          prepareDefines(ss, Qs, fs) {}
          hasTexture(ss) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(ss) {}
          getActiveTextures(ss) {}
          getAnimatables(ss) {}
          addFallbacks(ss, Qs, fs) {
            return fs
          }
          getSamplers(ss) {}
          getAttributes(ss, Qs, fs) {}
          getUniformBuffersNames(ss) {}
          getUniforms() {
            return {}
          }
          copyTo(ss) {
            Us.e.Clone((() => ss), this)
          }
          serialize() {
            return Us.e.Serialize(this)
          }
          parse(ss, Qs, fs) {
            Us.e.Parse((() => this), ss, Qs, fs)
          }
        }, (() => {
          const Fs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Ds = [(0, ws.J)()], Ks = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ss => "name" in ss,
              get: ss => ss.name,
              set: (ss, Qs) => {
                ss.name = Qs
              }
            },
            metadata: Fs
          }, ls, vs), (0, Ts.i)(null, null, fs, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: ss => "priority" in ss,
              get: ss => ss.priority,
              set: (ss, Qs) => {
                ss.priority = Qs
              }
            },
            metadata: Fs
          }, Hs, as), (0, Ts.i)(null, null, Ds, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: ss => "resolveIncludes" in ss,
              get: ss => ss.resolveIncludes,
              set: (ss, Qs) => {
                ss.resolveIncludes = Qs
              }
            },
            metadata: Fs
          }, Bs, Os), (0, Ts.i)(null, null, Ks, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: ss => "registerForExtraEvents" in ss,
              get: ss => ss.registerForExtraEvents,
              set: (ss, Qs) => {
                ss.registerForExtraEvents = Qs
              }
            },
            metadata: Fs
          }, As, Ms), Fs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Fs
          })
        })(), ss
      })(),
      Bs = !1;

    function Os() {
      Bs || (Bs = !0, (0, Hs.h)("BABYLON.MaterialPluginBase", as))
    }
  },
  42662: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(ss) {
        ss.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(ss) {}
      bindForSubMesh(ss, Qs, fs, Ts, ws) {
        if (Qs.prePassRenderer && Qs.prePassRenderer.enabled && Qs.prePassRenderer.currentRTisSceneRT && (-1 !== Qs.prePassRenderer.getIndex(2) || -1 !== Qs.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[fs.uniqueId] || (this.previousWorldMatrices[fs.uniqueId] = Ts.clone()), this.previousViewProjection || (this.previousViewProjection = Qs.getTransformMatrix().clone(), this.currentViewProjection = Qs.getTransformMatrix().clone());
          const ws = Qs.tO();
          this.currentViewProjection.updateFlag !== Qs.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = ws.frameId, this.previousViewProjection.RJ(this.currentViewProjection), this.currentViewProjection.RJ(Qs.getTransformMatrix())) : this._lastUpdateFrameId !== ws.frameId && (this._lastUpdateFrameId = ws.frameId, this.previousViewProjection.RJ(this.currentViewProjection)), ss.setMatrix("previousWorld", this.previousWorldMatrices[fs.uniqueId]), ss.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[fs.uniqueId] = Ts.clone()
        }
      }
    }
  },
  42776: (ss, Qs, fs) => {
    function Ts(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    fs.d(Qs, {
      c: () => Ts
    })
  },
  42650: (ss, Qs, fs) => {
    fs.d(Qs, {
      StandardMaterial: () => Ts.g
    });
    var Ts = fs(42653);
    (0, Ts.c)()
  },
  42653: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => qs,
      g: () => ps
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(42498),
      Ks = fs(42486),
      ls = fs(39168),
      Fs = fs(42534),
      vs = fs(42662),
      Us = fs(42667),
      Hs = fs(42504),
      as = fs(42676),
      Bs = fs(42670),
      Os = fs(42740),
      As = fs(42733),
      Ms = fs(42745),
      ys = fs(42752),
      es = fs(42728),
      ns = fs(42761),
      Ns = fs(42719),
      cs = fs(42422),
      Gs = fs(42764),
      Cs = fs(42767),
      ks = fs(42774),
      hs = fs(42776),
      Zs = fs(42778),
      Ls = fs(39095),
      ds = fs(42282);
    const ts = {
      effect: null,
      subMesh: null
    };
    class rs extends((0, hs.c)((0, ks.b)(Bs.c))) {}
    class us extends((0, Us.i)(rs)) {
      constructor(ss) {
        super(ss), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class Is extends((0, Zs.d)(Os.c)) {}
    let ps = (() => {
        var ss, Qs, Us, Bs, ks, hs, Zs, Ls, ds, rs, ps, xs, qs, ms, is, Vs, Es, zs, Ys, gs, bs, Ws, Xs, Rs, Ps, os, Ss, sQ, QQ, fQ, TQ, wQ, DQ;
        let KQ, lQ, FQ, vQ, UQ, HQ, aQ, BQ, OQ, AQ, MQ, yQ, eQ, nQ, NQ, cQ, GQ, jQ, CQ, kQ, hQ, ZQ, LQ, dQ, tQ, JQ, rQ, uQ, IQ, pQ, xQ, qQ, mQ, iQ, VQ, EQ, zQ, YQ, gQ, bQ, WQ, XQ, RQ, PQ, oQ, SQ, sf, Qf, ff, Tf, wf, Df, Kf, lf, Ff, vf, Uf, Hf, af, Bf, Of, Af, Mf, yf, ef, nf, Nf, Gf, jf, Cf, kf, hf, Zf, Lf = Is,
          df = [],
          tf = [],
          Jf = [],
          rf = [],
          uf = [],
          If = [],
          pf = [],
          xf = [],
          qf = [],
          mf = [],
          Vf = [],
          Ef = [],
          zf = [],
          Yf = [],
          gf = [],
          bf = [],
          Wf = [],
          Xf = [],
          Rf = [],
          Pf = [],
          of = [],
          Sf = [],
          sT = [],
          QT = [],
          fT = [],
          TT = [],
          wT = [],
          DT = [],
          KT = [],
          lT = [],
          FT = [],
          vT = [],
          UT = [],
          HT = [],
          aT = [],
          BT = [],
          OT = [],
          AT = [],
          MT = [],
          yT = [],
          eT = [],
          nT = [],
          NT = [],
          cT = [],
          GT = [],
          jT = [],
          CT = [],
          kT = [],
          hT = [],
          ZT = [],
          LT = [],
          dT = [],
          tT = [],
          JT = [],
          rT = [],
          uT = [],
          IT = [],
          pT = [],
          xT = [],
          qT = [],
          mT = [],
          iT = [],
          VT = [],
          ET = [],
          zT = [],
          YT = [],
          gT = [],
          bT = [],
          WT = [],
          XT = [],
          RT = [],
          PT = [],
          oT = [],
          ST = [],
          sw = [],
          Qw = [],
          fw = [],
          Tw = [],
          ww = [],
          Dw = [],
          Kw = [],
          lw = [],
          Fw = [],
          vw = [],
          Uw = [],
          Hw = [],
          aw = [],
          Bw = [],
          Ow = [],
          Aw = [],
          Mw = [],
          yw = [],
          ew = [],
          nw = [],
          Nw = [],
          Gw = [],
          jw = [],
          Cw = [],
          kw = [],
          hw = [],
          Zw = [],
          Lw = [],
          dw = [],
          tw = [],
          Jw = [],
          rw = [],
          uw = [],
          Iw = [],
          pw = [],
          xw = [],
          qw = [],
          mw = [],
          iw = [],
          Vw = [],
          Ew = [],
          zw = [],
          Yw = [],
          gw = [],
          bw = [],
          Ww = [],
          Xw = [],
          Rw = [],
          Pw = [],
          ow = [],
          Sw = [],
          sD = [],
          QD = [],
          fD = [],
          TD = [],
          wD = [],
          DD = [],
          KD = [],
          lD = [],
          FD = [],
          vD = [],
          UD = [],
          HD = [],
          aD = [],
          BD = [],
          OD = [],
          AD = [],
          MD = [],
          yD = [],
          eD = [],
          nD = [],
          ND = [];
        return ss = class extends Lf {
          get diffuseTexture() {
            return (0, Ts.e)(this, Qs, "f")
          }
          set diffuseTexture(ss) {
            (0, Ts.h)(this, Qs, ss, "f")
          }
          get ambientTexture() {
            return (0, Ts.e)(this, Us, "f")
          }
          set ambientTexture(ss) {
            (0, Ts.h)(this, Us, ss, "f")
          }
          get opacityTexture() {
            return (0, Ts.e)(this, Bs, "f")
          }
          set opacityTexture(ss) {
            (0, Ts.h)(this, Bs, ss, "f")
          }
          get reflectionTexture() {
            return (0, Ts.e)(this, ks, "f")
          }
          set reflectionTexture(ss) {
            (0, Ts.h)(this, ks, ss, "f")
          }
          get emissiveTexture() {
            return (0, Ts.e)(this, hs, "f")
          }
          set emissiveTexture(ss) {
            (0, Ts.h)(this, hs, ss, "f")
          }
          get specularTexture() {
            return (0, Ts.e)(this, Zs, "f")
          }
          set specularTexture(ss) {
            (0, Ts.h)(this, Zs, ss, "f")
          }
          get bumpTexture() {
            return (0, Ts.e)(this, Ls, "f")
          }
          set bumpTexture(ss) {
            (0, Ts.h)(this, Ls, ss, "f")
          }
          get lightmapTexture() {
            return (0, Ts.e)(this, ds, "f")
          }
          set lightmapTexture(ss) {
            (0, Ts.h)(this, ds, ss, "f")
          }
          get refractionTexture() {
            return (0, Ts.e)(this, rs, "f")
          }
          set refractionTexture(ss) {
            (0, Ts.h)(this, rs, ss, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, Ts.e)(this, ps, "f")
          }
          set useAlphaFromDiffuseTexture(ss) {
            (0, Ts.h)(this, ps, ss, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, Ts.e)(this, xs, "f")
          }
          set useEmissiveAsIllumination(ss) {
            (0, Ts.h)(this, xs, ss, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, Ts.e)(this, qs, "f")
          }
          set linkEmissiveWithDiffuse(ss) {
            (0, Ts.h)(this, qs, ss, "f")
          }
          get useSpecularOverAlpha() {
            return (0, Ts.e)(this, ms, "f")
          }
          set useSpecularOverAlpha(ss) {
            (0, Ts.h)(this, ms, ss, "f")
          }
          get useReflectionOverAlpha() {
            return (0, Ts.e)(this, is, "f")
          }
          set useReflectionOverAlpha(ss) {
            (0, Ts.h)(this, is, ss, "f")
          }
          get disableLighting() {
            return (0, Ts.e)(this, Vs, "f")
          }
          set disableLighting(ss) {
            (0, Ts.h)(this, Vs, ss, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, Ts.e)(this, Es, "f")
          }
          set useObjectSpaceNormalMap(ss) {
            (0, Ts.h)(this, Es, ss, "f")
          }
          get useParallax() {
            return (0, Ts.e)(this, zs, "f")
          }
          set useParallax(ss) {
            (0, Ts.h)(this, zs, ss, "f")
          }
          get useParallaxOcclusion() {
            return (0, Ts.e)(this, Ys, "f")
          }
          set useParallaxOcclusion(ss) {
            (0, Ts.h)(this, Ys, ss, "f")
          }
          get roughness() {
            return (0, Ts.e)(this, gs, "f")
          }
          set roughness(ss) {
            (0, Ts.h)(this, gs, ss, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, Ts.e)(this, bs, "f")
          }
          set useLightmapAsShadowmap(ss) {
            (0, Ts.h)(this, bs, ss, "f")
          }
          get diffuseFresnelParameters() {
            return (0, Ts.e)(this, Ws, "f")
          }
          set diffuseFresnelParameters(ss) {
            (0, Ts.h)(this, Ws, ss, "f")
          }
          get opacityFresnelParameters() {
            return (0, Ts.e)(this, Xs, "f")
          }
          set opacityFresnelParameters(ss) {
            (0, Ts.h)(this, Xs, ss, "f")
          }
          get reflectionFresnelParameters() {
            return (0, Ts.e)(this, Rs, "f")
          }
          set reflectionFresnelParameters(ss) {
            (0, Ts.h)(this, Rs, ss, "f")
          }
          get refractionFresnelParameters() {
            return (0, Ts.e)(this, Ps, "f")
          }
          set refractionFresnelParameters(ss) {
            (0, Ts.h)(this, Ps, ss, "f")
          }
          get emissiveFresnelParameters() {
            return (0, Ts.e)(this, os, "f")
          }
          set emissiveFresnelParameters(ss) {
            (0, Ts.h)(this, os, ss, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, Ts.e)(this, Ss, "f")
          }
          set useReflectionFresnelFromSpecular(ss) {
            (0, Ts.h)(this, Ss, ss, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, Ts.e)(this, sQ, "f")
          }
          set useGlossinessFromSpecularMapAlpha(ss) {
            (0, Ts.h)(this, sQ, ss, "f")
          }
          get maxSimultaneousLights() {
            return (0, Ts.e)(this, QQ, "f")
          }
          set maxSimultaneousLights(ss) {
            (0, Ts.h)(this, QQ, ss, "f")
          }
          get invertNormalMapX() {
            return (0, Ts.e)(this, fQ, "f")
          }
          set invertNormalMapX(ss) {
            (0, Ts.h)(this, fQ, ss, "f")
          }
          get invertNormalMapY() {
            return (0, Ts.e)(this, TQ, "f")
          }
          set invertNormalMapY(ss) {
            (0, Ts.h)(this, TQ, ss, "f")
          }
          get twoSidedLighting() {
            return (0, Ts.e)(this, wQ, "f")
          }
          set twoSidedLighting(ss) {
            (0, Ts.h)(this, wQ, ss, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, Ts.e)(this, DQ, "f")
          }
          set applyDecalMapAfterDetailMap(ss) {
            (0, Ts.h)(this, DQ, ss, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(fs, ws) {
            super(fs, ws, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), this._diffuseTexture = (0, Ts.l)(this, df, null), Qs.set(this, ((0, Ts.l)(this, tf), (0, Ts.l)(this, Jf, void 0))), this._ambientTexture = ((0, Ts.l)(this, rf), (0, Ts.l)(this, uf, null)), Us.set(this, ((0, Ts.l)(this, If), (0, Ts.l)(this, pf, void 0))), this._opacityTexture = ((0, Ts.l)(this, xf), (0, Ts.l)(this, qf, null)), Bs.set(this, ((0, Ts.l)(this, mf), (0, Ts.l)(this, Vf, void 0))), this._reflectionTexture = ((0, Ts.l)(this, Ef), (0, Ts.l)(this, zf, null)), ks.set(this, ((0, Ts.l)(this, Yf), (0, Ts.l)(this, gf, void 0))), this._emissiveTexture = ((0, Ts.l)(this, bf), (0, Ts.l)(this, Wf, null)), hs.set(this, ((0, Ts.l)(this, Xf), (0, Ts.l)(this, Rf, void 0))), this._specularTexture = ((0, Ts.l)(this, Pf), (0, Ts.l)(this, of, null)), Zs.set(this, ((0, Ts.l)(this, Sf), (0, Ts.l)(this, sT, void 0))), this._bumpTexture = ((0, Ts.l)(this, QT), (0, Ts.l)(this, fT, null)), Ls.set(this, ((0, Ts.l)(this, TT), (0, Ts.l)(this, wT, void 0))), this._lightmapTexture = ((0, Ts.l)(this, DT), (0, Ts.l)(this, KT, null)), ds.set(this, ((0, Ts.l)(this, lT), (0, Ts.l)(this, FT, void 0))), this._refractionTexture = ((0, Ts.l)(this, vT), (0, Ts.l)(this, UT, null)), rs.set(this, ((0, Ts.l)(this, HT), (0, Ts.l)(this, aT, void 0))), this.ambientColor = ((0, Ts.l)(this, BT), (0, Ts.l)(this, OT, new ls.d(0, 0, 0))), this.diffuseColor = ((0, Ts.l)(this, AT), (0, Ts.l)(this, MT, new ls.d(1, 1, 1))), this.specularColor = ((0, Ts.l)(this, yT), (0, Ts.l)(this, eT, new ls.d(1, 1, 1))), this.emissiveColor = ((0, Ts.l)(this, nT), (0, Ts.l)(this, NT, new ls.d(0, 0, 0))), this.specularPower = ((0, Ts.l)(this, cT), (0, Ts.l)(this, GT, 64)), this._useAlphaFromDiffuseTexture = ((0, Ts.l)(this, jT), (0, Ts.l)(this, CT, !1)), ps.set(this, ((0, Ts.l)(this, kT), (0, Ts.l)(this, hT, void 0))), this._useEmissiveAsIllumination = ((0, Ts.l)(this, ZT), (0, Ts.l)(this, LT, !1)), xs.set(this, ((0, Ts.l)(this, dT), (0, Ts.l)(this, tT, void 0))), this._linkEmissiveWithDiffuse = ((0, Ts.l)(this, JT), (0, Ts.l)(this, rT, !1)), qs.set(this, ((0, Ts.l)(this, uT), (0, Ts.l)(this, IT, void 0))), this._useSpecularOverAlpha = ((0, Ts.l)(this, pT), (0, Ts.l)(this, xT, !1)), ms.set(this, ((0, Ts.l)(this, qT), (0, Ts.l)(this, mT, void 0))), this._useReflectionOverAlpha = ((0, Ts.l)(this, iT), (0, Ts.l)(this, VT, !1)), is.set(this, ((0, Ts.l)(this, ET), (0, Ts.l)(this, zT, void 0))), this._disableLighting = ((0, Ts.l)(this, YT), (0, Ts.l)(this, gT, !1)), Vs.set(this, ((0, Ts.l)(this, bT), (0, Ts.l)(this, WT, void 0))), this._useObjectSpaceNormalMap = ((0, Ts.l)(this, XT), (0, Ts.l)(this, RT, !1)), Es.set(this, ((0, Ts.l)(this, PT), (0, Ts.l)(this, oT, void 0))), this._useParallax = ((0, Ts.l)(this, ST), (0, Ts.l)(this, sw, !1)), zs.set(this, ((0, Ts.l)(this, Qw), (0, Ts.l)(this, fw, void 0))), this._useParallaxOcclusion = ((0, Ts.l)(this, Tw), (0, Ts.l)(this, ww, !1)), Ys.set(this, ((0, Ts.l)(this, Dw), (0, Ts.l)(this, Kw, void 0))), this.parallaxScaleBias = ((0, Ts.l)(this, lw), (0, Ts.l)(this, Fw, .05)), this._roughness = ((0, Ts.l)(this, vw), (0, Ts.l)(this, Uw, 0)), gs.set(this, ((0, Ts.l)(this, Hw), (0, Ts.l)(this, aw, void 0))), this.indexOfRefraction = ((0, Ts.l)(this, Bw), (0, Ts.l)(this, Ow, .98)), this.invertRefractionY = ((0, Ts.l)(this, Aw), (0, Ts.l)(this, Mw, !0)), this.alphaCutOff = ((0, Ts.l)(this, yw), (0, Ts.l)(this, ew, .4)), this._useLightmapAsShadowmap = ((0, Ts.l)(this, nw), (0, Ts.l)(this, Nw, !1)), bs.set(this, ((0, Ts.l)(this, Gw), (0, Ts.l)(this, jw, void 0))), this._diffuseFresnelParameters = ((0, Ts.l)(this, Cw), (0, Ts.l)(this, kw, void 0)), Ws.set(this, ((0, Ts.l)(this, hw), (0, Ts.l)(this, Zw, void 0))), this._opacityFresnelParameters = ((0, Ts.l)(this, Lw), (0, Ts.l)(this, dw, void 0)), Xs.set(this, ((0, Ts.l)(this, tw), (0, Ts.l)(this, Jw, void 0))), this._reflectionFresnelParameters = ((0, Ts.l)(this, rw), (0, Ts.l)(this, uw, void 0)), Rs.set(this, ((0, Ts.l)(this, Iw), (0, Ts.l)(this, pw, void 0))), this._refractionFresnelParameters = ((0, Ts.l)(this, xw), (0, Ts.l)(this, qw, void 0)), Ps.set(this, ((0, Ts.l)(this, mw), (0, Ts.l)(this, iw, void 0))), this._emissiveFresnelParameters = ((0, Ts.l)(this, Vw), (0, Ts.l)(this, Ew, void 0)), os.set(this, ((0, Ts.l)(this, zw), (0, Ts.l)(this, Yw, void 0))), this._useReflectionFresnelFromSpecular = ((0, Ts.l)(this, gw), (0, Ts.l)(this, bw, !1)), Ss.set(this, ((0, Ts.l)(this, Ww), (0, Ts.l)(this, Xw, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, Ts.l)(this, Rw), (0, Ts.l)(this, Pw, !1)), sQ.set(this, ((0, Ts.l)(this, ow), (0, Ts.l)(this, Sw, void 0))), this._maxSimultaneousLights = ((0, Ts.l)(this, sD), (0, Ts.l)(this, QD, 4)), QQ.set(this, ((0, Ts.l)(this, fD), (0, Ts.l)(this, TD, void 0))), this._invertNormalMapX = ((0, Ts.l)(this, wD), (0, Ts.l)(this, DD, !1)), fQ.set(this, ((0, Ts.l)(this, KD), (0, Ts.l)(this, lD, void 0))), this._invertNormalMapY = ((0, Ts.l)(this, FD), (0, Ts.l)(this, vD, !1)), TQ.set(this, ((0, Ts.l)(this, UD), (0, Ts.l)(this, HD, void 0))), this._twoSidedLighting = ((0, Ts.l)(this, aD), (0, Ts.l)(this, BD, !1)), wQ.set(this, ((0, Ts.l)(this, OD), (0, Ts.l)(this, AD, void 0))), this._applyDecalMapAfterDetailMap = ((0, Ts.l)(this, MD), (0, Ts.l)(this, yD, !1)), DQ.set(this, ((0, Ts.l)(this, eD), (0, Ts.l)(this, nD, void 0))), this._vertexPullingMetadata = ((0, Ts.l)(this, ND), null), this._renderTargets = new Ds.g(16), this._globalAmbientColor = new ls.d(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new ys.b(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new vs.d, this.getRenderTargetTextures = () => (this._renderTargets.reset(), ss.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), ss.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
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
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === as.c.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== as.c.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(Qs, fs) {
            let Ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const ws = fs._drawWrapper;
            if (ws.effect && this.isFrozen && ws._wasPreviouslyReady && ws._wasPreviouslyUsingInstances === Ts) return !0;
            fs.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), fs.materialDefines = new us(this._eventInfo.defineNames));
            const Ds = this.Rm(),
              Ks = fs.materialDefines;
            if (this._isReadyForSubMesh(fs)) return !0;
            const ls = Ds.tO();
            if (Ks._needNormals = (0, Ns.Z)(Ds, Qs, Ks, !0, this._maxSimultaneousLights, this._disableLighting), !(0, Ns.c)(Ds, Qs, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, Ns.ib)(Ds, Ks);
            const Us = this.needAlphaBlendingForMesh(Qs) && this.Rm().useOrderIndependentTransparency;
            if ((0, Ns.mb)(Ds, Ks, this.canRenderToMRT && !Us), (0, Ns.jb)(Ds, Ks, Us), Cs.e.PrepareDefines(ls.currentRenderPassId, Qs, Ks), Ks._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ks._needUVs = !1;
              for (let ss = 1; ss <= 6; ++ss) Ks["MAINUV" + ss] = !1;
              if (Ds.texturesEnabled) {
                if (Ks.DIFFUSEDIRECTUV = 0, Ks.BUMPDIRECTUV = 0, Ks.AMBIENTDIRECTUV = 0, Ks.OPACITYDIRECTUV = 0, Ks.EMISSIVEDIRECTUV = 0, Ks.SPECULARDIRECTUV = 0, Ks.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && ss.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, Ns.bb)(this._diffuseTexture, Ks, "DIFFUSE")
                } else Ks.DIFFUSE = !1;
                if (this._ambientTexture && ss.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, Ns.bb)(this._ambientTexture, Ks, "AMBIENT")
                } else Ks.AMBIENT = !1;
                if (this._opacityTexture && ss.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, Ns.bb)(this._opacityTexture, Ks, "OPACITY"), Ks.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else Ks.OPACITY = !1;
                if (this._reflectionTexture && ss.ReflectionTextureEnabled ? (Ks.ROUGHNESS = this._roughness > 0, Ks.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (Ks.ROUGHNESS = !1, Ks.REFLECTIONOVERALPHA = !1), !(0, Ns.W)(Ds, this._reflectionTexture, Ks)) return !1;
                if (this._emissiveTexture && ss.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, Ns.bb)(this._emissiveTexture, Ks, "EMISSIVE")
                } else Ks.EMISSIVE = !1;
                if (this._lightmapTexture && ss.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, Ns.bb)(this._lightmapTexture, Ks, "LIGHTMAP"), Ks.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Ks.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else Ks.LIGHTMAP = !1;
                if (this._specularTexture && ss.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, Ns.bb)(this._specularTexture, Ks, "SPECULAR"), Ks.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else Ks.SPECULAR = !1;
                if (Ds.tO().getCaps().standardDerivatives && this._bumpTexture && ss.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, Ns.bb)(this._bumpTexture, Ks, "BUMP"), Ks.PARALLAX = this._useParallax, Ks.PARALLAX_RHS = Ds.useRightHandedSystem, Ks.PARALLAXOCCLUSION = this._useParallaxOcclusion, Ks.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else Ks.BUMP = !1, Ks.PARALLAX = !1, Ks.PARALLAX_RHS = !1, Ks.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && ss.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  Ks._needUVs = !0, Ks.REFRACTION = !0, Ks.REFRACTIONMAP_3D = this._refractionTexture.isCube, Ks.RGBDREFRACTION = this._refractionTexture.isRGBD, Ks.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else Ks.REFRACTION = !1;
                Ks.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else Ks.DIFFUSE = !1, Ks.AMBIENT = !1, Ks.OPACITY = !1, Ks.REFLECTION = !1, Ks.EMISSIVE = !1, Ks.LIGHTMAP = !1, Ks.BUMP = !1, Ks.REFRACTION = !1;
              Ks.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), Ks.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, Ks.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, Ks.SPECULAROVERALPHA = this._useSpecularOverAlpha, Ks.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Ks.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, Ks.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(Qs), Ks.TEXTURE_REPETITION_MODE = ls.version > 1 || ls.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Ks, this._eventInfo.subMesh = fs, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Ks._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(Ks), Ks.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, Ks.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (Ks._areFresnelDirty && (ss.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (Ks.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, Ks.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, Ks.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, Ks.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, Ks.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, Ks.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, Ks._needNormals = !0, Ks.FRESNEL = !0) : Ks.FRESNEL = !1), Ks.AREALIGHTUSED || Ks.CLUSTLIGHT_BATCH)
              for (let ss = 0; ss < Qs.lightSources.length; ss++)
                if (!Qs.lightSources[ss]._isReady()) return !1;
            (0, Ns.eb)(Qs, Ds, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Qs), Ks, this._applyDecalMapAfterDetailMap, this._useVertexPulling, fs.getRenderingMesh(), this._isVertexOutputInvariant), (0, Ns.U)(Ds, ls, this, Ks, Ts, null, fs.getRenderingMesh().hasThinInstances), this._eventInfo.defines = Ks, this._eventInfo.mesh = Qs, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Ns.S)(Qs, Ks, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let as = !1;
            if (Ks.isDirty) {
              const Ts = Ks._areLightsDisposed;
              Ks.markAsProcessed();
              const ws = new Ms.e;
              Ks.REFLECTION && ws.addFallback(0, "REFLECTION"), Ks.SPECULAR && ws.addFallback(0, "SPECULAR"), Ks.BUMP && ws.addFallback(0, "BUMP"), Ks.PARALLAX && ws.addFallback(1, "PARALLAX"), Ks.PARALLAX_RHS && ws.addFallback(1, "PARALLAX_RHS"), Ks.PARALLAXOCCLUSION && ws.addFallback(0, "PARALLAXOCCLUSION"), Ks.SPECULAROVERALPHA && ws.addFallback(0, "SPECULAROVERALPHA"), Ks.FOG && ws.addFallback(1, "FOG"), Ks.POINTSIZE && ws.addFallback(0, "POINTSIZE"), Ks.LOGARITHMICDEPTH && ws.addFallback(0, "LOGARITHMICDEPTH"), (0, Ns.B)(Ks, ws, this._maxSimultaneousLights), Ks.SPECULARTERM && ws.addFallback(0, "SPECULARTERM"), Ks.DIFFUSEFRESNEL && ws.addFallback(1, "DIFFUSEFRESNEL"), Ks.OPACITYFRESNEL && ws.addFallback(2, "OPACITYFRESNEL"), Ks.REFLECTIONFRESNEL && ws.addFallback(3, "REFLECTIONFRESNEL"), Ks.EMISSIVEFRESNEL && ws.addFallback(4, "EMISSIVEFRESNEL"), Ks.FRESNEL && ws.addFallback(4, "FRESNEL"), Ks.MULTIVIEW && ws.addFallback(0, "MULTIVIEW");
              const Us = [Fs.n.PositionKind];
              Ks.NORMAL && Us.push(Fs.n.NormalKind), Ks.TANGENT && Us.push(Fs.n.TangentKind);
              for (let ss = 1; ss <= 6; ++ss) Ks["UV" + ss] && Us.push(`uv${1===ss?"":ss}`);
              Ks.VERTEXCOLOR && Us.push(Fs.n.ColorKind), (0, Ns.I)(Us, Qs, Ks, ws), (0, Ns.K)(Us, Ks), (0, Ns.L)(Us, Qs, Ks), (0, Ns.E)(Us, Qs, Ks);
              let Bs = "default";
              const Os = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                As = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, Ns.sb)(Os, As, !1);
              const ys = ["Material", "Scene", "Mesh"],
                cs = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: Ks.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = ws, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = Ks, this._eventInfo.uniforms = Os, this._eventInfo.attributes = Us, this._eventInfo.samplers = As, this._eventInfo.uniformBuffersNames = ys, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Qs, this._eventInfo.indexParameters = cs, this._callbackPluginEventGeneric(128, this._eventInfo), Cs.e.AddUniformsAndSamplers(Os, As), vs.d.AddUniforms(Os), vs.d.AddSamplers(As), Hs.d && (Hs.d.PrepareUniforms(Os, Ks), Hs.d.PrepareSamplers(As, Ks)), (0, Ns.vb)({
                  uniformsNames: Os,
                  uniformBuffersNames: ys,
                  samplers: As,
                  defines: Ks,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, es.b)(Os), this._useVertexPulling) {
                const ss = fs.getRenderingMesh(),
                  Qs = ss?.geometry;
                Qs && (this._vertexPullingMetadata = (0, ns.c)(Qs), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, Qs) => {
                  Os.push(`vp_${Qs}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const Gs = {};
              this.customShaderNameResolve && (Bs = this.customShaderNameResolve(Bs, Os, ys, As, Ks, Us, Gs));
              const ks = Ks.toString(),
                hs = fs.effect,
                Zs = Ds.tO().createEffect(Bs, {
                  attributes: Us,
                  uniformsNames: Os,
                  uniformBuffersNames: ys,
                  samplers: As,
                  defines: ks,
                  fallbacks: ws,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: cs,
                  processFinalCode: Gs.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: Ks.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, ls);
              if (this._eventInfo.customCode = void 0, Zs)
                if (this._onEffectCreatedObservable && (ts.effect = Zs, ts.subMesh = fs, this._onEffectCreatedObservable.notifyObservers(ts)), this.allowShaderHotSwapping && hs && !Zs.isReady()) {
                  if (Ks.markAsUnprocessed(), as = this.isFrozen, Ts) return Ks._areLightsDisposed = !0, !1
                } else Ds.resetCachedMaterial(), fs.setEffect(Zs, Ks, this._materialContext)
            }
            return !(!fs.effect || !fs.effect.isReady()) && (Ks._renderId = Ds.getRenderId(), ws._wasPreviouslyReady = !as, ws._wasPreviouslyUsingInstances = Ts, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ss = this._uniformBuffer;
            ss.addUniform("diffuseLeftColor", 4), ss.addUniform("diffuseRightColor", 4), ss.addUniform("opacityParts", 4), ss.addUniform("reflectionLeftColor", 4), ss.addUniform("reflectionRightColor", 4), ss.addUniform("refractionLeftColor", 4), ss.addUniform("refractionRightColor", 4), ss.addUniform("emissiveLeftColor", 4), ss.addUniform("emissiveRightColor", 4), ss.addUniform("vDiffuseInfos", 2), ss.addUniform("vAmbientInfos", 2), ss.addUniform("vOpacityInfos", 2), ss.addUniform("vEmissiveInfos", 2), ss.addUniform("vLightmapInfos", 2), ss.addUniform("vSpecularInfos", 2), ss.addUniform("vBumpInfos", 3), ss.addUniform("diffuseMatrix", 16), ss.addUniform("ambientMatrix", 16), ss.addUniform("opacityMatrix", 16), ss.addUniform("emissiveMatrix", 16), ss.addUniform("lightmapMatrix", 16), ss.addUniform("specularMatrix", 16), ss.addUniform("bumpMatrix", 16), ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("pointSize", 1), ss.addUniform("alphaCutOff", 1), ss.addUniform("refractionMatrix", 16), ss.addUniform("vRefractionInfos", 4), ss.addUniform("vRefractionPosition", 3), ss.addUniform("vRefractionSize", 3), ss.addUniform("vSpecularColor", 4), ss.addUniform("vEmissiveColor", 3), ss.addUniform("vDiffuseColor", 4), ss.addUniform("vAmbientColor", 3), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), (0, Ns.ob)(ss, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(Qs, fs, Ts) {
            const ws = this.Rm(),
              Ds = Ts.materialDefines;
            if (!Ds) return;
            const Fs = Ts.effect;
            if (!Fs) return;
            this._activeEffect = Fs, fs.getMeshUniformBuffer().bindToEffect(Fs, "Mesh"), fs.transferToEffect(Qs), this._uniformBuffer.bindToEffect(Fs, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, ws, fs, Qs, this.isFrozen), Cs.e.Bind(ws.tO().currentRenderPassId, this._activeEffect, fs, Qs, this);
            const vs = ws.activeCamera;
            vs ? this._uniformBuffer.updateFloat4("cameraInfo", vs.minZ, vs.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Us = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Us[0], Us[1], Us[2], Us[3]), this._eventInfo.subMesh = Ts, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Ds.OBJECTSPACE_NORMALMAP && (Qs.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Hs = this._mustRebind(ws, Fs, Ts, fs.visibility),
              as = ws.tO()._features.needToAlwaysBindUniformBuffers;
            (0, Ns.e)(fs, Fs), this._vertexPullingMetadata && (0, ns.b)(Fs, this._vertexPullingMetadata);
            const Bs = this._uniformBuffer;
            if (Hs) {
              if (this.bindViewProjection(Fs), !Bs.useUbo || !this.isFrozen || !Bs.isSync || Ts._drawWrapper._forceRebindOnNextCall) {
                if (ss.FresnelEnabled && Ds.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (Bs.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), Bs.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const ss = ls.l.Color3[0];
                    ss.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), Bs.updateColor4("opacityParts", ss, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (Bs.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), Bs.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (Bs.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), Bs.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (Bs.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), Bs.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (Ds.ALPHATEST && Bs.updateFloat("alphaCutOff", this.alphaCutOff), ws.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && (Bs.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, Ns.A)(this._diffuseTexture, Bs, "diffuse")), this._ambientTexture && ss.AmbientTextureEnabled && (Bs.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, Ns.A)(this._ambientTexture, Bs, "ambient")), this._opacityTexture && ss.OpacityTextureEnabled && (Bs.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, Ns.A)(this._opacityTexture, Bs, "opacity")), (0, Ns.l)(ws, Ds, Bs, ls.d.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && ss.ReflectionTextureEnabled || Bs.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && ss.EmissiveTextureEnabled && (Bs.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, Ns.A)(this._emissiveTexture, Bs, "emissive")), this._lightmapTexture && ss.LightmapTextureEnabled && (Bs.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, Ns.A)(this._lightmapTexture, Bs, "lightmap")), this._specularTexture && ss.SpecularTextureEnabled && (Bs.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, Ns.A)(this._specularTexture, Bs, "specular")), this._bumpTexture && ws.tO().getCaps().standardDerivatives && ss.BumpTextureEnabled && (Bs.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, Ns.A)(this._bumpTexture, Bs, "bump"), ws._mirroredCameraPosition ? Bs.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Bs.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && ss.RefractionTextureEnabled)) {
                  let ss = 1;
                  if (this._refractionTexture.isCube || (Bs.JQs("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (ss = this._refractionTexture.depth)), Bs.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, ss, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const ss = this._refractionTexture;
                    Bs.updateVector3("vRefractionPosition", ss.boundingBoxPosition), Bs.updateVector3("vRefractionSize", ss.boundingBoxSize)
                  }
                }
                this.pointsCloud && Bs.updateFloat("pointSize", this.pointSize), Bs.updateColor4("vSpecularColor", this.specularColor, this.specularPower), Bs.updateColor3("vEmissiveColor", ss.EmissiveTextureEnabled ? this.emissiveColor : ls.d.BlackReadOnly), Bs.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), ws.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), Bs.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              ws.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && Fs.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ss.AmbientTextureEnabled && Fs.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ss.OpacityTextureEnabled && Fs.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && ss.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? Fs.setTexture("reflectionCubeSampler", this._reflectionTexture) : Fs.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && ss.EmissiveTextureEnabled && Fs.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && ss.LightmapTextureEnabled && Fs.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && ss.SpecularTextureEnabled && Fs.setTexture("specularSampler", this._specularTexture), this._bumpTexture && ws.tO().getCaps().standardDerivatives && ss.BumpTextureEnabled && Fs.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && ss.RefractionTextureEnabled && (this._refractionTexture.isCube ? Fs.setTexture("refractionCubeSampler", this._refractionTexture) : Fs.setTexture("refraction2DSampler", this._refractionTexture))), this.Rm().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(fs) && this.Rm().depthPeelingRenderer.bind(Fs), this._eventInfo.subMesh = Ts, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, es.e)(Fs, this, ws), this.bindEyePosition(Fs)
            } else as && (this._needToBindSceneUbo = !0);
            !Hs && this.isFrozen && !as || !ws.lightsEnabled || this._disableLighting || (0, Ns.r)(ws, fs, Fs, Ds, this._maxSimultaneousLights), !Hs && this.isFrozen || ((ws.fogEnabled && fs.applyFog && ws.fogMode !== Ks.d.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || fs.receiveShadows || Ds.PREPASS || Ds.CLUSTLIGHT_BATCH) && this.bindView(Fs), (0, Ns.h)(ws, fs, Fs), Ds.NUM_MORPH_INFLUENCERS && (0, Ns.v)(fs, Fs), Ds.BAKED_VERTEX_ANIMATION_TEXTURE && fs.bakedVertexAnimationManager?.bind(Fs, Ds.INSTANCES), this.useLogarithmicDepth && (0, Ns.t)(Ds, Fs, ws), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(fs, this._activeEffect, Ts), Bs.update()
          }
          _canBindRunFollower(Qs, fs, Ts, ws, Ds) {
            const Ks = Qs.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ss.prototype.isReadyForSubMesh && this.bindForSubMesh === ss.prototype.bindForSubMesh && this._mustRebind === Os.c.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !fs._features.needToAlwaysBindUniformBuffers && !(Ks && Ks.enabled && Ks.currentRTisSceneRT) && !Cs.e._Configurations[fs.currentRenderPassId] && !ws.materialDefines?.OBJECTSPACE_NORMALMAP && !Ts.skeleton && !Ds._bonesComputationForcedToCPU
          }
          _bindRunFollower(ss, Qs, fs, Ts) {
            this._activeEffect = Ts, Qs.getMeshUniformBuffer().bindToEffect(Ts, "Mesh"), Qs.transferToEffect(ss);
            const ws = this._uniformBuffer;
            ws.bindToEffect(Ts, "Material");
            const Ds = this._scene.activeCamera;
            Ds ? ws.updateFloat4("cameraInfo", Ds.minZ, Ds.maxZ, 0, 0) : ws.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Ks = this.textureRepetitionHexTilingParams;
            ws.updateFloat4("vTextureRepetitionHexTilingParams", Ks[0], Ks[1], Ks[2], Ks[3]), this._afterBind(Qs, Ts, fs), ws.update()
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
          dispose(ss, Qs) {
            Qs && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ss, Qs)
          }
          clone(Qs) {
            let fs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const ws = cs.e.Clone((() => new ss(Qs, this.Rm())), this, {
              cloneTexturesOnlyOnce: fs
            });
            return ws.name = Qs, ws.id = Qs, this.stencil.copyTo(ws.stencil), this._clonePlugins(ws, Ts), ws
          }
          static Parse(Qs, fs, Ts) {
            const ws = cs.e.Parse((() => new ss(Qs.name, fs)), Qs, fs, Ts);
            return Qs.stencil && ws.stencil.parse(Qs.stencil, fs, Ts), as.c._ParsePlugins(Qs, ws, fs, Ts), ws
          }
          static get DiffuseTextureEnabled() {
            return As.d.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(ss) {
            As.d.DiffuseTextureEnabled = ss
          }
          static get DetailTextureEnabled() {
            return As.d.DetailTextureEnabled
          }
          static set DetailTextureEnabled(ss) {
            As.d.DetailTextureEnabled = ss
          }
          static get AmbientTextureEnabled() {
            return As.d.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(ss) {
            As.d.AmbientTextureEnabled = ss
          }
          static get OpacityTextureEnabled() {
            return As.d.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(ss) {
            As.d.OpacityTextureEnabled = ss
          }
          static get ReflectionTextureEnabled() {
            return As.d.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(ss) {
            As.d.ReflectionTextureEnabled = ss
          }
          static get EmissiveTextureEnabled() {
            return As.d.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(ss) {
            As.d.EmissiveTextureEnabled = ss
          }
          static get SpecularTextureEnabled() {
            return As.d.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(ss) {
            As.d.SpecularTextureEnabled = ss
          }
          static get BumpTextureEnabled() {
            return As.d.BumpTextureEnabled
          }
          static set BumpTextureEnabled(ss) {
            As.d.BumpTextureEnabled = ss
          }
          static get LightmapTextureEnabled() {
            return As.d.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(ss) {
            As.d.LightmapTextureEnabled = ss
          }
          static get RefractionTextureEnabled() {
            return As.d.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(ss) {
            As.d.RefractionTextureEnabled = ss
          }
          static get ColorGradingTextureEnabled() {
            return As.d.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(ss) {
            As.d.ColorGradingTextureEnabled = ss
          }
          static get FresnelEnabled() {
            return As.d.FresnelEnabled
          }
          static set FresnelEnabled(ss) {
            As.d.FresnelEnabled = ss
          }
        }, Qs = new WeakMap, Us = new WeakMap, Bs = new WeakMap, ks = new WeakMap, hs = new WeakMap, Zs = new WeakMap, Ls = new WeakMap, ds = new WeakMap, rs = new WeakMap, ps = new WeakMap, xs = new WeakMap, qs = new WeakMap, ms = new WeakMap, is = new WeakMap, Vs = new WeakMap, Es = new WeakMap, zs = new WeakMap, Ys = new WeakMap, gs = new WeakMap, bs = new WeakMap, Ws = new WeakMap, Xs = new WeakMap, Rs = new WeakMap, Ps = new WeakMap, os = new WeakMap, Ss = new WeakMap, sQ = new WeakMap, QQ = new WeakMap, fQ = new WeakMap, TQ = new WeakMap, wQ = new WeakMap, DQ = new WeakMap, (() => {
          const Qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Lf[Symbol.metadata] ?? null) : void 0;
          KQ = [(0, ws.B)("diffuseTexture")], lQ = [(0, ws.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], FQ = [(0, ws.B)("ambientTexture")], vQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], UQ = [(0, ws.B)("opacityTexture")], HQ = [(0, ws.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], aQ = [(0, ws.B)("reflectionTexture")], BQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], OQ = [(0, ws.B)("emissiveTexture")], AQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], MQ = [(0, ws.B)("specularTexture")], yQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], eQ = [(0, ws.B)("bumpTexture")], nQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], NQ = [(0, ws.B)("lightmapTexture")], cQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], GQ = [(0, ws.B)("refractionTexture")], jQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], CQ = [(0, ws.p)("ambient")], kQ = [(0, ws.p)("diffuse")], hQ = [(0, ws.p)("specular")], ZQ = [(0, ws.p)("emissive")], LQ = [(0, ws.J)()], dQ = [(0, ws.J)("useAlphaFromDiffuseTexture")], tQ = [() => ({
            init(ss) {
              return void 0 === ss && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = ss), ss
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(ss) {
              this._useAlphaFromDiffuseTexture = ss
            }
          })], JQ = [(0, ws.J)("useEmissiveAsIllumination")], rQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], uQ = [(0, ws.J)("linkEmissiveWithDiffuse")], IQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], pQ = [(0, ws.J)("useSpecularOverAlpha")], xQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], qQ = [(0, ws.J)("useReflectionOverAlpha")], mQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], iQ = [(0, ws.J)("disableLighting")], VQ = [(0, ws.h)("_markAllSubMeshesAsLightsDirty")], EQ = [(0, ws.J)("useObjectSpaceNormalMap")], zQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], YQ = [(0, ws.J)("useParallax")], gQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], bQ = [(0, ws.J)("useParallaxOcclusion")], WQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], XQ = [(0, ws.J)()], RQ = [(0, ws.J)("roughness")], PQ = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], oQ = [(0, ws.J)()], SQ = [(0, ws.J)()], sf = [(0, ws.J)()], Qf = [(0, ws.J)("useLightmapAsShadowmap")], ff = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], Tf = [(0, ws.u)("diffuseFresnelParameters")], wf = [(0, ws.h)("_markAllSubMeshesAsFresnelDirty")], Df = [(0, ws.u)("opacityFresnelParameters")], Kf = [(0, ws.h)("_markAllSubMeshesAsFresnelAndMiscDirty")], lf = [(0, ws.u)("reflectionFresnelParameters")], Ff = [(0, ws.h)("_markAllSubMeshesAsFresnelDirty")], vf = [(0, ws.u)("refractionFresnelParameters")], Uf = [(0, ws.h)("_markAllSubMeshesAsFresnelDirty")], Hf = [(0, ws.u)("emissiveFresnelParameters")], af = [(0, ws.h)("_markAllSubMeshesAsFresnelDirty")], Bf = [(0, ws.J)("useReflectionFresnelFromSpecular")], Of = [(0, ws.h)("_markAllSubMeshesAsFresnelDirty")], Af = [(0, ws.J)("useGlossinessFromSpecularMapAlpha")], Mf = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], yf = [(0, ws.J)("maxSimultaneousLights")], ef = [(0, ws.h)("_markAllSubMeshesAsLightsDirty")], nf = [(0, ws.J)("invertNormalMapX")], Nf = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], Gf = [(0, ws.J)("invertNormalMapY")], jf = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], Cf = [(0, ws.J)("twoSidedLighting")], kf = [(0, ws.h)("_markAllSubMeshesAsTexturesDirty")], hf = [(0, ws.J)("applyDecalMapAfterDetailMap")], Zf = [(0, ws.h)("_markAllSubMeshesAsMiscDirty")], (0, Ts.i)(ss, null, lQ, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseTexture" in ss,
              get: ss => ss.diffuseTexture,
              set: (ss, Qs) => {
                ss.diffuseTexture = Qs
              }
            },
            metadata: Qs
          }, Jf, rf), (0, Ts.i)(ss, null, vQ, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientTexture" in ss,
              get: ss => ss.ambientTexture,
              set: (ss, Qs) => {
                ss.ambientTexture = Qs
              }
            },
            metadata: Qs
          }, pf, xf), (0, Ts.i)(ss, null, HQ, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "opacityTexture" in ss,
              get: ss => ss.opacityTexture,
              set: (ss, Qs) => {
                ss.opacityTexture = Qs
              }
            },
            metadata: Qs
          }, Vf, Ef), (0, Ts.i)(ss, null, BQ, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "reflectionTexture" in ss,
              get: ss => ss.reflectionTexture,
              set: (ss, Qs) => {
                ss.reflectionTexture = Qs
              }
            },
            metadata: Qs
          }, gf, bf), (0, Ts.i)(ss, null, AQ, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveTexture" in ss,
              get: ss => ss.emissiveTexture,
              set: (ss, Qs) => {
                ss.emissiveTexture = Qs
              }
            },
            metadata: Qs
          }, Rf, Pf), (0, Ts.i)(ss, null, yQ, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularTexture" in ss,
              get: ss => ss.specularTexture,
              set: (ss, Qs) => {
                ss.specularTexture = Qs
              }
            },
            metadata: Qs
          }, sT, QT), (0, Ts.i)(ss, null, nQ, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "bumpTexture" in ss,
              get: ss => ss.bumpTexture,
              set: (ss, Qs) => {
                ss.bumpTexture = Qs
              }
            },
            metadata: Qs
          }, wT, DT), (0, Ts.i)(ss, null, cQ, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "lightmapTexture" in ss,
              get: ss => ss.lightmapTexture,
              set: (ss, Qs) => {
                ss.lightmapTexture = Qs
              }
            },
            metadata: Qs
          }, FT, vT), (0, Ts.i)(ss, null, jQ, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "refractionTexture" in ss,
              get: ss => ss.refractionTexture,
              set: (ss, Qs) => {
                ss.refractionTexture = Qs
              }
            },
            metadata: Qs
          }, aT, BT), (0, Ts.i)(ss, null, tQ, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "useAlphaFromDiffuseTexture" in ss,
              get: ss => ss.useAlphaFromDiffuseTexture,
              set: (ss, Qs) => {
                ss.useAlphaFromDiffuseTexture = Qs
              }
            },
            metadata: Qs
          }, hT, ZT), (0, Ts.i)(ss, null, rQ, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ss => "useEmissiveAsIllumination" in ss,
              get: ss => ss.useEmissiveAsIllumination,
              set: (ss, Qs) => {
                ss.useEmissiveAsIllumination = Qs
              }
            },
            metadata: Qs
          }, tT, JT), (0, Ts.i)(ss, null, IQ, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ss => "linkEmissiveWithDiffuse" in ss,
              get: ss => ss.linkEmissiveWithDiffuse,
              set: (ss, Qs) => {
                ss.linkEmissiveWithDiffuse = Qs
              }
            },
            metadata: Qs
          }, IT, pT), (0, Ts.i)(ss, null, xQ, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useSpecularOverAlpha" in ss,
              get: ss => ss.useSpecularOverAlpha,
              set: (ss, Qs) => {
                ss.useSpecularOverAlpha = Qs
              }
            },
            metadata: Qs
          }, mT, iT), (0, Ts.i)(ss, null, mQ, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useReflectionOverAlpha" in ss,
              get: ss => ss.useReflectionOverAlpha,
              set: (ss, Qs) => {
                ss.useReflectionOverAlpha = Qs
              }
            },
            metadata: Qs
          }, zT, YT), (0, Ts.i)(ss, null, VQ, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "disableLighting" in ss,
              get: ss => ss.disableLighting,
              set: (ss, Qs) => {
                ss.disableLighting = Qs
              }
            },
            metadata: Qs
          }, WT, XT), (0, Ts.i)(ss, null, zQ, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useObjectSpaceNormalMap" in ss,
              get: ss => ss.useObjectSpaceNormalMap,
              set: (ss, Qs) => {
                ss.useObjectSpaceNormalMap = Qs
              }
            },
            metadata: Qs
          }, oT, ST), (0, Ts.i)(ss, null, gQ, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallax" in ss,
              get: ss => ss.useParallax,
              set: (ss, Qs) => {
                ss.useParallax = Qs
              }
            },
            metadata: Qs
          }, fw, Tw), (0, Ts.i)(ss, null, WQ, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "useParallaxOcclusion" in ss,
              get: ss => ss.useParallaxOcclusion,
              set: (ss, Qs) => {
                ss.useParallaxOcclusion = Qs
              }
            },
            metadata: Qs
          }, Kw, lw), (0, Ts.i)(ss, null, PQ, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "roughness" in ss,
              get: ss => ss.roughness,
              set: (ss, Qs) => {
                ss.roughness = Qs
              }
            },
            metadata: Qs
          }, aw, Bw), (0, Ts.i)(ss, null, ff, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ss => "useLightmapAsShadowmap" in ss,
              get: ss => ss.useLightmapAsShadowmap,
              set: (ss, Qs) => {
                ss.useLightmapAsShadowmap = Qs
              }
            },
            metadata: Qs
          }, jw, Cw), (0, Ts.i)(ss, null, wf, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseFresnelParameters" in ss,
              get: ss => ss.diffuseFresnelParameters,
              set: (ss, Qs) => {
                ss.diffuseFresnelParameters = Qs
              }
            },
            metadata: Qs
          }, Zw, Lw), (0, Ts.i)(ss, null, Kf, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "opacityFresnelParameters" in ss,
              get: ss => ss.opacityFresnelParameters,
              set: (ss, Qs) => {
                ss.opacityFresnelParameters = Qs
              }
            },
            metadata: Qs
          }, Jw, rw), (0, Ts.i)(ss, null, Ff, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "reflectionFresnelParameters" in ss,
              get: ss => ss.reflectionFresnelParameters,
              set: (ss, Qs) => {
                ss.reflectionFresnelParameters = Qs
              }
            },
            metadata: Qs
          }, pw, xw), (0, Ts.i)(ss, null, Uf, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "refractionFresnelParameters" in ss,
              get: ss => ss.refractionFresnelParameters,
              set: (ss, Qs) => {
                ss.refractionFresnelParameters = Qs
              }
            },
            metadata: Qs
          }, iw, Vw), (0, Ts.i)(ss, null, af, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveFresnelParameters" in ss,
              get: ss => ss.emissiveFresnelParameters,
              set: (ss, Qs) => {
                ss.emissiveFresnelParameters = Qs
              }
            },
            metadata: Qs
          }, Yw, gw), (0, Ts.i)(ss, null, Of, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ss => "useReflectionFresnelFromSpecular" in ss,
              get: ss => ss.useReflectionFresnelFromSpecular,
              set: (ss, Qs) => {
                ss.useReflectionFresnelFromSpecular = Qs
              }
            },
            metadata: Qs
          }, Xw, Rw), (0, Ts.i)(ss, null, Mf, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "useGlossinessFromSpecularMapAlpha" in ss,
              get: ss => ss.useGlossinessFromSpecularMapAlpha,
              set: (ss, Qs) => {
                ss.useGlossinessFromSpecularMapAlpha = Qs
              }
            },
            metadata: Qs
          }, Sw, sD), (0, Ts.i)(ss, null, ef, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "maxSimultaneousLights" in ss,
              get: ss => ss.maxSimultaneousLights,
              set: (ss, Qs) => {
                ss.maxSimultaneousLights = Qs
              }
            },
            metadata: Qs
          }, TD, wD), (0, Ts.i)(ss, null, Nf, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapX" in ss,
              get: ss => ss.invertNormalMapX,
              set: (ss, Qs) => {
                ss.invertNormalMapX = Qs
              }
            },
            metadata: Qs
          }, lD, FD), (0, Ts.i)(ss, null, jf, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertNormalMapY" in ss,
              get: ss => ss.invertNormalMapY,
              set: (ss, Qs) => {
                ss.invertNormalMapY = Qs
              }
            },
            metadata: Qs
          }, HD, aD), (0, Ts.i)(ss, null, kf, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "twoSidedLighting" in ss,
              get: ss => ss.twoSidedLighting,
              set: (ss, Qs) => {
                ss.twoSidedLighting = Qs
              }
            },
            metadata: Qs
          }, AD, MD), (0, Ts.i)(ss, null, Zf, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyDecalMapAfterDetailMap" in ss,
              get: ss => ss.applyDecalMapAfterDetailMap,
              set: (ss, Qs) => {
                ss.applyDecalMapAfterDetailMap = Qs
              }
            },
            metadata: Qs
          }, nD, ND), (0, Ts.i)(null, null, KQ, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_diffuseTexture" in ss,
              get: ss => ss._diffuseTexture,
              set: (ss, Qs) => {
                ss._diffuseTexture = Qs
              }
            },
            metadata: Qs
          }, df, tf), (0, Ts.i)(null, null, FQ, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ambientTexture" in ss,
              get: ss => ss._ambientTexture,
              set: (ss, Qs) => {
                ss._ambientTexture = Qs
              }
            },
            metadata: Qs
          }, uf, If), (0, Ts.i)(null, null, UQ, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_opacityTexture" in ss,
              get: ss => ss._opacityTexture,
              set: (ss, Qs) => {
                ss._opacityTexture = Qs
              }
            },
            metadata: Qs
          }, qf, mf), (0, Ts.i)(null, null, aQ, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_reflectionTexture" in ss,
              get: ss => ss._reflectionTexture,
              set: (ss, Qs) => {
                ss._reflectionTexture = Qs
              }
            },
            metadata: Qs
          }, zf, Yf), (0, Ts.i)(null, null, OQ, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_emissiveTexture" in ss,
              get: ss => ss._emissiveTexture,
              set: (ss, Qs) => {
                ss._emissiveTexture = Qs
              }
            },
            metadata: Qs
          }, Wf, Xf), (0, Ts.i)(null, null, MQ, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_specularTexture" in ss,
              get: ss => ss._specularTexture,
              set: (ss, Qs) => {
                ss._specularTexture = Qs
              }
            },
            metadata: Qs
          }, of, Sf), (0, Ts.i)(null, null, eQ, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_bumpTexture" in ss,
              get: ss => ss._bumpTexture,
              set: (ss, Qs) => {
                ss._bumpTexture = Qs
              }
            },
            metadata: Qs
          }, fT, TT), (0, Ts.i)(null, null, NQ, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_lightmapTexture" in ss,
              get: ss => ss._lightmapTexture,
              set: (ss, Qs) => {
                ss._lightmapTexture = Qs
              }
            },
            metadata: Qs
          }, KT, lT), (0, Ts.i)(null, null, GQ, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_refractionTexture" in ss,
              get: ss => ss._refractionTexture,
              set: (ss, Qs) => {
                ss._refractionTexture = Qs
              }
            },
            metadata: Qs
          }, UT, HT), (0, Ts.i)(null, null, CQ, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "ambientColor" in ss,
              get: ss => ss.ambientColor,
              set: (ss, Qs) => {
                ss.ambientColor = Qs
              }
            },
            metadata: Qs
          }, OT, AT), (0, Ts.i)(null, null, kQ, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "diffuseColor" in ss,
              get: ss => ss.diffuseColor,
              set: (ss, Qs) => {
                ss.diffuseColor = Qs
              }
            },
            metadata: Qs
          }, MT, yT), (0, Ts.i)(null, null, hQ, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularColor" in ss,
              get: ss => ss.specularColor,
              set: (ss, Qs) => {
                ss.specularColor = Qs
              }
            },
            metadata: Qs
          }, eT, nT), (0, Ts.i)(null, null, ZQ, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "emissiveColor" in ss,
              get: ss => ss.emissiveColor,
              set: (ss, Qs) => {
                ss.emissiveColor = Qs
              }
            },
            metadata: Qs
          }, NT, cT), (0, Ts.i)(null, null, LQ, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: ss => "specularPower" in ss,
              get: ss => ss.specularPower,
              set: (ss, Qs) => {
                ss.specularPower = Qs
              }
            },
            metadata: Qs
          }, GT, jT), (0, Ts.i)(null, null, dQ, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useAlphaFromDiffuseTexture" in ss,
              get: ss => ss._useAlphaFromDiffuseTexture,
              set: (ss, Qs) => {
                ss._useAlphaFromDiffuseTexture = Qs
              }
            },
            metadata: Qs
          }, CT, kT), (0, Ts.i)(null, null, JQ, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useEmissiveAsIllumination" in ss,
              get: ss => ss._useEmissiveAsIllumination,
              set: (ss, Qs) => {
                ss._useEmissiveAsIllumination = Qs
              }
            },
            metadata: Qs
          }, LT, dT), (0, Ts.i)(null, null, uQ, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ss => "_linkEmissiveWithDiffuse" in ss,
              get: ss => ss._linkEmissiveWithDiffuse,
              set: (ss, Qs) => {
                ss._linkEmissiveWithDiffuse = Qs
              }
            },
            metadata: Qs
          }, rT, uT), (0, Ts.i)(null, null, pQ, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useSpecularOverAlpha" in ss,
              get: ss => ss._useSpecularOverAlpha,
              set: (ss, Qs) => {
                ss._useSpecularOverAlpha = Qs
              }
            },
            metadata: Qs
          }, xT, qT), (0, Ts.i)(null, null, qQ, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useReflectionOverAlpha" in ss,
              get: ss => ss._useReflectionOverAlpha,
              set: (ss, Qs) => {
                ss._useReflectionOverAlpha = Qs
              }
            },
            metadata: Qs
          }, VT, ET), (0, Ts.i)(null, null, iQ, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "_disableLighting" in ss,
              get: ss => ss._disableLighting,
              set: (ss, Qs) => {
                ss._disableLighting = Qs
              }
            },
            metadata: Qs
          }, gT, bT), (0, Ts.i)(null, null, EQ, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useObjectSpaceNormalMap" in ss,
              get: ss => ss._useObjectSpaceNormalMap,
              set: (ss, Qs) => {
                ss._useObjectSpaceNormalMap = Qs
              }
            },
            metadata: Qs
          }, RT, PT), (0, Ts.i)(null, null, YQ, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useParallax" in ss,
              get: ss => ss._useParallax,
              set: (ss, Qs) => {
                ss._useParallax = Qs
              }
            },
            metadata: Qs
          }, sw, Qw), (0, Ts.i)(null, null, bQ, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useParallaxOcclusion" in ss,
              get: ss => ss._useParallaxOcclusion,
              set: (ss, Qs) => {
                ss._useParallaxOcclusion = Qs
              }
            },
            metadata: Qs
          }, ww, Dw), (0, Ts.i)(null, null, XQ, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ss => "parallaxScaleBias" in ss,
              get: ss => ss.parallaxScaleBias,
              set: (ss, Qs) => {
                ss.parallaxScaleBias = Qs
              }
            },
            metadata: Qs
          }, Fw, vw), (0, Ts.i)(null, null, RQ, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: ss => "_roughness" in ss,
              get: ss => ss._roughness,
              set: (ss, Qs) => {
                ss._roughness = Qs
              }
            },
            metadata: Qs
          }, Uw, Hw), (0, Ts.i)(null, null, oQ, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: ss => "indexOfRefraction" in ss,
              get: ss => ss.indexOfRefraction,
              set: (ss, Qs) => {
                ss.indexOfRefraction = Qs
              }
            },
            metadata: Qs
          }, Ow, Aw), (0, Ts.i)(null, null, SQ, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: ss => "invertRefractionY" in ss,
              get: ss => ss.invertRefractionY,
              set: (ss, Qs) => {
                ss.invertRefractionY = Qs
              }
            },
            metadata: Qs
          }, Mw, yw), (0, Ts.i)(null, null, sf, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ss => "alphaCutOff" in ss,
              get: ss => ss.alphaCutOff,
              set: (ss, Qs) => {
                ss.alphaCutOff = Qs
              }
            },
            metadata: Qs
          }, ew, nw), (0, Ts.i)(null, null, Qf, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useLightmapAsShadowmap" in ss,
              get: ss => ss._useLightmapAsShadowmap,
              set: (ss, Qs) => {
                ss._useLightmapAsShadowmap = Qs
              }
            },
            metadata: Qs
          }, Nw, Gw), (0, Ts.i)(null, null, Tf, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_diffuseFresnelParameters" in ss,
              get: ss => ss._diffuseFresnelParameters,
              set: (ss, Qs) => {
                ss._diffuseFresnelParameters = Qs
              }
            },
            metadata: Qs
          }, kw, hw), (0, Ts.i)(null, null, Df, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_opacityFresnelParameters" in ss,
              get: ss => ss._opacityFresnelParameters,
              set: (ss, Qs) => {
                ss._opacityFresnelParameters = Qs
              }
            },
            metadata: Qs
          }, dw, tw), (0, Ts.i)(null, null, lf, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_reflectionFresnelParameters" in ss,
              get: ss => ss._reflectionFresnelParameters,
              set: (ss, Qs) => {
                ss._reflectionFresnelParameters = Qs
              }
            },
            metadata: Qs
          }, uw, Iw), (0, Ts.i)(null, null, vf, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_refractionFresnelParameters" in ss,
              get: ss => ss._refractionFresnelParameters,
              set: (ss, Qs) => {
                ss._refractionFresnelParameters = Qs
              }
            },
            metadata: Qs
          }, qw, mw), (0, Ts.i)(null, null, Hf, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ss => "_emissiveFresnelParameters" in ss,
              get: ss => ss._emissiveFresnelParameters,
              set: (ss, Qs) => {
                ss._emissiveFresnelParameters = Qs
              }
            },
            metadata: Qs
          }, Ew, zw), (0, Ts.i)(null, null, Bf, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useReflectionFresnelFromSpecular" in ss,
              get: ss => ss._useReflectionFresnelFromSpecular,
              set: (ss, Qs) => {
                ss._useReflectionFresnelFromSpecular = Qs
              }
            },
            metadata: Qs
          }, bw, Ww), (0, Ts.i)(null, null, Af, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "_useGlossinessFromSpecularMapAlpha" in ss,
              get: ss => ss._useGlossinessFromSpecularMapAlpha,
              set: (ss, Qs) => {
                ss._useGlossinessFromSpecularMapAlpha = Qs
              }
            },
            metadata: Qs
          }, Pw, ow), (0, Ts.i)(null, null, yf, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ss => "_maxSimultaneousLights" in ss,
              get: ss => ss._maxSimultaneousLights,
              set: (ss, Qs) => {
                ss._maxSimultaneousLights = Qs
              }
            },
            metadata: Qs
          }, QD, fD), (0, Ts.i)(null, null, nf, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ss => "_invertNormalMapX" in ss,
              get: ss => ss._invertNormalMapX,
              set: (ss, Qs) => {
                ss._invertNormalMapX = Qs
              }
            },
            metadata: Qs
          }, DD, KD), (0, Ts.i)(null, null, Gf, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ss => "_invertNormalMapY" in ss,
              get: ss => ss._invertNormalMapY,
              set: (ss, Qs) => {
                ss._invertNormalMapY = Qs
              }
            },
            metadata: Qs
          }, vD, UD), (0, Ts.i)(null, null, Cf, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ss => "_twoSidedLighting" in ss,
              get: ss => ss._twoSidedLighting,
              set: (ss, Qs) => {
                ss._twoSidedLighting = Qs
              }
            },
            metadata: Qs
          }, BD, OD), (0, Ts.i)(null, null, hf, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ss => "_applyDecalMapAfterDetailMap" in ss,
              get: ss => ss._applyDecalMapAfterDetailMap,
              set: (ss, Qs) => {
                ss._applyDecalMapAfterDetailMap = Qs
              }
            },
            metadata: Qs
          }, yD, eD), Qs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qs
          })
        })(), ss.ForceGLSL = !1, ss._ShaderLoader = new Gs.e((() => [Promise.all([fs.e(641), fs.e(640)]).then((() => fs(54730))), Promise.all([fs.e(646), fs.e(642), fs.e(655), fs.e(645)]).then((() => fs(54919)))]), (() => [Promise.all([fs.e(662), fs.e(657)]).then((() => fs(55067))), Promise.all([fs.e(663), fs.e(673), fs.e(659)]).then((() => fs(55250)))])), ss
      })(),
      xs = !1;

    function qs() {
      xs || (xs = !0, (0, Hs.g)(), (0, Ls.h)("BABYLON.StandardMaterial", ps), Ks.d.DefaultMaterialFactory = ss => new ps("default material", ss))
    }
    Object.getOwnPropertyDescriptor(ps.prototype, "decalMap") || Object.defineProperty(ps.prototype, "decalMap", (0, ds.f)("StandardMaterial", "decalMap"))
  },
  42774: (ss, Qs, fs) => {
    function Ts(ss) {
      return class extends ss {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    fs.d(Qs, {
      b: () => Ts
    })
  },
  42764: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    class Ts {
      constructor(ss, Qs) {
        this._webGL = {
          load: ss,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: Qs,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(ss) {
        const Qs = 1 === ss ? this._webGPU : this._webGL;
        return Qs.loaded ? void 0 : async () => {
          await this._loadAsync(Qs)
        }
      }
      async _loadAsync(ss) {
        if (ss.loaded) return;
        let Qs = ss.loadPromise;
        const fs = null === Qs;
        fs && (Qs = Promise.all(ss.load()), ss.loadPromise = Qs);
        let Ts = !1;
        try {
          await Qs, Ts = !0
        } finally {
          fs && this._completeLoad(ss, Ts)
        }
      }
      _completeLoad(ss, Qs) {
        ss.loaded = Qs, ss.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);