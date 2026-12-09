export const id = 335;
export const ids = [335];
export const modules = {
  45230: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(44840);

    function Rt(tt) {
      return class extends tt {
        constructor() {
          super(...arguments);
          const tt = new.target;
          if (!tt[Symbol.metadata]) {
            const pt = Object.getPrototypeOf(tt)?.[Symbol.metadata];
            tt[Symbol.metadata] = pt ? Object.create(pt) : {}
          }
          const pt = (0, Lt.b)(tt[Symbol.metadata]);
          pt._imageProcessingConfiguration || (pt._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(tt) {
          this._attachImageProcessingConfiguration(tt), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(tt) {
          tt !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !tt && this.bJ ? this._imageProcessingConfiguration = this.bJ().imageProcessingConfiguration : tt && (this._imageProcessingConfiguration = tt), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(tt) {
          this.imageProcessingConfiguration.colorCurvesEnabled = tt
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(tt) {
          this.imageProcessingConfiguration.colorGradingEnabled = tt
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(tt) {
          this._imageProcessingConfiguration.toneMappingEnabled = tt
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(tt) {
          this._imageProcessingConfiguration.exposure = tt
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(tt) {
          this._imageProcessingConfiguration.contrast = tt
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(tt) {
          this._imageProcessingConfiguration.colorGradingTexture = tt
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(tt) {
          this._imageProcessingConfiguration.colorCurves = tt
        }
      }
    }
  },
  45103: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      f: () => Rt
    });
    var Lt = ht(45111);

    function Rt(tt) {
      return class extends tt {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class At extends Lt.d {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  45192: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => mt
    });
    var Lt = ht(44827),
      Rt = ht(45120),
      At = ht(44835),
      bt = ht(45176),
      Ut = ht(45111),
      Gt = ht(45200),
      et = ht(45164);
    class kt extends Ut.d {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let mt = (() => {
      var tt, pt, ht, Ut;
      let mt, Tt, Ot, rt, ft, Kt, it = Gt.d,
        qt = [],
        ot = [],
        It = [],
        Qt = [],
        Yt = [],
        Bt = [],
        Dt = [],
        Mt = [],
        Ct = [],
        jt = [],
        lt = [],
        Xt = [];
      return tt = class extends it {
        get texture() {
          return (0, Lt.c)(this, pt, "f")
        }
        set texture(tt) {
          (0, Lt.e)(this, pt, tt, "f")
        }
        get normalBlendMethod() {
          return (0, Lt.c)(this, ht, "f")
        }
        set normalBlendMethod(tt) {
          (0, Lt.e)(this, ht, tt, "f")
        }
        get isEnabled() {
          return (0, Lt.c)(this, Ut, "f")
        }
        set isEnabled(tt) {
          (0, Lt.e)(this, Ut, tt, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(tt) {
          let At = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(tt, "DetailMap", 140, new kt, At), this._texture = null, pt.set(this, (0, Lt.l)(this, qt, void 0)), this.diffuseBlendLevel = ((0, Lt.l)(this, ot), (0, Lt.l)(this, It, 1)), this.roughnessBlendLevel = ((0, Lt.l)(this, Qt), (0, Lt.l)(this, Yt, 1)), this.bumpLevel = ((0, Lt.l)(this, Bt), (0, Lt.l)(this, Dt, 1)), this._normalBlendMethod = ((0, Lt.l)(this, Mt), Rt.b.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), ht.set(this, (0, Lt.l)(this, Ct, void 0)), this._isEnabled = ((0, Lt.l)(this, jt), !1), Ut.set(this, (0, Lt.l)(this, lt, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Lt.l)(this, Xt), this._internalMarkAllSubMeshesAsTexturesDirty = tt._dirtyCallbacks[1]
        }
        isReadyForSubMesh(tt, pt, ht) {
          return !this._isEnabled || !(tt._areTexturesDirty && pt.texturesEnabled && ht.getCaps().standardDerivatives && this._texture && bt.b.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(tt, pt) {
          if (this._isEnabled) {
            tt.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const ht = pt.Vr();
            tt._areTexturesDirty && (ht.getCaps().standardDerivatives && this._texture && bt.b.DetailTextureEnabled && this._isEnabled ? ((0, et.cb)(this._texture, tt, "DETAIL"), tt.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : tt.DETAIL = !1)
          } else tt.DETAIL = !1
        }
        bindForSubMesh(tt, pt) {
          if (!this._isEnabled) return;
          const ht = this._material.isFrozen;
          tt.useUbo && ht && tt.isSync || this._texture && bt.b.DetailTextureEnabled && (tt.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, et.y)(this._texture, tt, "detail")), pt.texturesEnabled && this._texture && bt.b.DetailTextureEnabled && tt.setTexture("detailSampler", this._texture)
        }
        hasTexture(tt) {
          return this._texture === tt
        }
        getActiveTextures(tt) {
          this._texture && tt.push(this._texture)
        }
        getAnimatables(tt) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && tt.push(this._texture)
        }
        dispose(tt) {
          tt && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(tt) {
          tt.push("detailSampler")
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
      }, pt = new WeakMap, ht = new WeakMap, Ut = new WeakMap, (() => {
        const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(it[Symbol.metadata] ?? null) : void 0;
        mt = [(0, At.A)("detailTexture"), (0, At.g)("_markAllSubMeshesAsTexturesDirty")], Tt = [(0, At.I)()], Ot = [(0, At.I)()], rt = [(0, At.I)()], ft = [(0, At.I)(), (0, At.g)("_markAllSubMeshesAsTexturesDirty")], Kt = [(0, At.I)(), (0, At.g)("_markAllSubMeshesAsTexturesDirty")], (0, Lt.h)(tt, null, mt, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: tt => "texture" in tt,
            get: tt => tt.texture,
            set: (tt, pt) => {
              tt.texture = pt
            }
          },
          metadata: pt
        }, qt, ot), (0, Lt.h)(tt, null, ft, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: tt => "normalBlendMethod" in tt,
            get: tt => tt.normalBlendMethod,
            set: (tt, pt) => {
              tt.normalBlendMethod = pt
            }
          },
          metadata: pt
        }, Ct, jt), (0, Lt.h)(tt, null, Kt, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isEnabled" in tt,
            get: tt => tt.isEnabled,
            set: (tt, pt) => {
              tt.isEnabled = pt
            }
          },
          metadata: pt
        }, lt, Xt), (0, Lt.h)(null, null, Tt, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: tt => "diffuseBlendLevel" in tt,
            get: tt => tt.diffuseBlendLevel,
            set: (tt, pt) => {
              tt.diffuseBlendLevel = pt
            }
          },
          metadata: pt
        }, It, Qt), (0, Lt.h)(null, null, Ot, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: tt => "roughnessBlendLevel" in tt,
            get: tt => tt.roughnessBlendLevel,
            set: (tt, pt) => {
              tt.roughnessBlendLevel = pt
            }
          },
          metadata: pt
        }, Yt, Bt), (0, Lt.h)(null, null, rt, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: tt => "bumpLevel" in tt,
            get: tt => tt.bumpLevel,
            set: (tt, pt) => {
              tt.bumpLevel = pt
            }
          },
          metadata: pt
        }, Dt, Mt), pt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pt
        })
      })(), tt
    })()
  },
  45111: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt {
      constructor(tt) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = tt, tt)
          for (const pt in tt) Object.prototype.hasOwnProperty.call(tt, pt) && this._setDefaultValue(pt)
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
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || tt, this._isDirty = !0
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
        for (const tt of Object.keys(this)) "_" !== tt[0] && this._keys.push(tt);
        if (this._externalProperties)
          for (const tt in this._externalProperties) - 1 === this._keys.indexOf(tt) && this._keys.push(tt)
      }
      isEqual(tt) {
        if (this._keys.length !== tt._keys.length) return !1;
        for (let pt = 0; pt < this._keys.length; pt++) {
          const ht = this._keys[pt];
          if (this[ht] !== tt[ht]) return !1
        }
        return !0
      }
      cloneTo(tt) {
        this._keys.length !== tt._keys.length && (tt._keys = this._keys.slice(0));
        for (let pt = 0; pt < this._keys.length; pt++) {
          const ht = this._keys[pt];
          tt[ht] = this[ht]
        }
      }
      reset() {
        for (const tt of this._keys) this._setDefaultValue(tt)
      }
      _setDefaultValue(tt) {
        const pt = this._externalProperties?.[tt]?.type ?? typeof this[tt],
          ht = this._externalProperties?.[tt]?.default;
        switch (pt) {
          case "number":
            this[tt] = ht ?? 0;
            break;
          case "string":
            this[tt] = ht ?? "";
            break;
          default:
            this[tt] = ht ?? !1
        }
      }
      toString() {
        let tt = "";
        for (let pt = 0; pt < this._keys.length; pt++) {
          const ht = this._keys[pt],
            Lt = this[ht];
          switch (typeof Lt) {
            case "number":
            case "string":
              tt += "#define " + ht + " " + Lt + "\n";
              break;
            default:
              Lt && (tt += "#define " + ht + "\n")
          }
        }
        return tt
      }
    }
  },
  45213: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      g: () => bt,
      k: () => At
    });
    var Lt, Rt = ht(41225);

    function At(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const Lt = pt(tt);
      if (!Number.isInteger(Lt) || Lt < 0 || Lt > ht) throw new Error(`Invalid geometry object ID ${Lt} for mesh "${tt.name}". Object IDs must be integers between 0 and 0x${ht.toString(16).toUpperCase()}.`);
      return Lt
    }

    function bt(tt, pt) {
      const ht = pt(tt);
      if (!Number.isInteger(ht) || ht < 0 || ht > 255 || 0 !== ht && 0 === (63 & ht)) throw new Error(`Invalid geometry mesh-blending tag ${ht} for mesh "${tt.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return ht
    }! function(tt) {
      tt[tt.Zero = 0] = "Zero", tt[tt.One = 1] = "One", tt[tt.MaxViewZ = 2] = "MaxViewZ", tt[tt.NoClear = 3] = "NoClear"
    }(Lt || (Lt = {}));
    class Ut {
      static CreateConfiguration(tt) {
        return Ut._Configurations[tt] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: Rt.c.Zero(),
          currentViewProjection: Rt.c.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, Ut._Configurations[tt]
      }
      static DeleteConfiguration(tt) {
        delete Ut._Configurations[tt]
      }
      static GetConfiguration(tt) {
        return Ut._Configurations[tt]
      }
      static _PrepareConfiguration(tt, pt, ht) {
        const Lt = Ut._Configurations[tt];
        Lt._attachments = pt, Lt._colorAttachments = ht, Lt._mrtCount = pt.length;
        let Rt = "#define PREPASS\n";
        for (const At of Ut.GeometryTextureDescriptions) {
          const tt = Lt.defines[At.defineIndex];
          void 0 !== tt && (Rt += `#define ${At.define}\n#define ${At.defineIndex} ${tt}\n`)
        }
        Lt.objectIdIsRedFormat && (Rt += "#define PREPASS_OBJECT_ID_R8\n"), Lt._defines = Rt + `#define SCENE_MRT_COUNT ${pt.length}\n`
      }
      static _PrepareStringDefines(tt, pt) {
        const ht = Ut._Configurations[tt];
        return !!ht?._defines && (pt.push(ht._defines), !0)
      }
      static _BindAttachmentsForEffect(tt, pt) {
        const ht = Ut._Configurations[tt.currentRenderPassId];
        return !ht?._attachments || (tt.bindAttachments(pt._multiTarget ? ht._attachments : ht._colorAttachments), pt._multiTarget || void 0 !== ht.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(tt) {
        const pt = Ut._Configurations[tt.currentRenderPassId];
        pt?._colorAttachments && tt.bindAttachments(pt._colorAttachments)
      }
      static _BindColorAttachments(tt) {
        const pt = Ut._Configurations[tt.currentRenderPassId];
        return !pt?._colorAttachments || (tt.bindAttachments(pt._colorAttachments), void 0 !== pt.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(tt) {
        const pt = Ut._Configurations[tt.currentRenderPassId];
        return !pt?._colorAttachments || void 0 !== pt.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(tt, pt) {
        const ht = Ut._Configurations[tt.currentRenderPassId];
        if (!ht) return;
        const Lt = tt.getAlphaMode(),
          Rt = void 0 === ht.defines.PREPASS_COLOR_INDEX || 2 === Lt || 1 === Lt || 17 === Lt;
        pt.setFloat("geometryZeroAlphaDiscard", Rt ? 1 : 0)
      }
      static AddUniformsAndSamplers(tt, pt) {
        tt.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(tt, pt) {
        for (const ht of pt)
          if (ht.FX)
            for (const pt of ht.FX) pt._removeDrawWrapper(tt)
      }
      static PrepareDefines(tt, pt, ht) {
        if (!ht._arePrePassDirty) return;
        const Lt = Ut._Configurations[tt];
        if (!Lt) return;
        ht.PREPASS = !0;
        let Rt = 0;
        for (let At = 0; At < Ut.GeometryTextureDescriptions.length; At++) {
          const tt = Ut.GeometryTextureDescriptions[At],
            pt = tt.define,
            bt = tt.defineIndex,
            Gt = Lt.defines[bt];
          void 0 !== Gt ? (ht[pt] = !0, ht[bt] = Gt, Rt++) : (ht[pt] = !1, delete ht[bt])
        }
        ht.PREPASS_OBJECT_ID_R8 = Lt.objectIdIsRedFormat, ht.SCENE_MRT_COUNT = Lt._mrtCount ?? Rt, ht.BONES_VELOCITY_ENABLED = pt.useBones && pt.computeBonesUsingShaders && pt.skeleton && !pt.skeleton.isUsingTextureForMatrices && -1 === Lt.excludedSkinnedMesh.indexOf(pt)
      }
      static Bind(tt, pt, ht, Lt, Rt) {
        const Gt = Ut._Configurations[tt];
        if (!Gt) return;
        const et = ht.bJ(),
          kt = et.Vr();
        if (Gt.reverseCulling && kt.setStateCullFaceType(et._mirroredCameraPosition ? Rt.cullBackFaces : !Rt.cullBackFaces), void 0 !== Gt.defines.PREPASS_OBJECT_ID_INDEX) {
          const tt = Gt.objectIdIsRedFormat ? 255 : 16777215;
          let Lt = ht.uniqueId;
          if (Gt.objectIdProvider) Lt = At(ht, Gt.objectIdProvider, tt);
          else if (Lt > tt) throw new Error(`Invalid geometry object ID ${Lt} for mesh "${ht.name}". Object IDs must be integers between 0 and 0x${tt.toString(16).toUpperCase()}.`);
          pt.setFloat("objectId", Lt)
        }
        if (void 0 !== Gt.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const tt = Gt.meshBlendTagProvider ? bt(ht, Gt.meshBlendTagProvider) : ht.meshBlendingTag;
          pt.setInt("meshBlendTag", tt)
        }
        if (void 0 !== Gt.defines.PREPASS_VELOCITY_INDEX || void 0 !== Gt.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const tt = Gt._currentWorldMatrices ?? (Gt._currentWorldMatrices = {}),
            Rt = Gt._worldMatrixFrameIds ?? (Gt._worldMatrixFrameIds = {});
          if (tt[ht.uniqueId] || (tt[ht.uniqueId] = Lt.clone(), Gt.previousWorldMatrices[ht.uniqueId] = Lt.clone()), Rt[ht.uniqueId] !== kt.frameId && (Gt.previousWorldMatrices[ht.uniqueId].Jw(tt[ht.uniqueId]), Rt[ht.uniqueId] = kt.frameId), tt[ht.uniqueId].Jw(Lt), -1 === Gt.lastUpdateFrameId ? (Gt.lastUpdateFrameId = kt.frameId, Gt.previousViewProjection.Jw(et.getTransformMatrix()), Gt.currentViewProjection.Jw(et.getTransformMatrix())) : Gt.currentViewProjection.updateFlag !== et.getTransformMatrix().updateFlag ? (Gt.lastUpdateFrameId = kt.frameId, Gt.previousViewProjection.Jw(Gt.currentViewProjection), Gt.currentViewProjection.Jw(et.getTransformMatrix())) : Gt.lastUpdateFrameId !== kt.frameId && (Gt.lastUpdateFrameId = kt.frameId, Gt.previousViewProjection.Jw(Gt.currentViewProjection)), pt.setMatrix("previousWorld", Gt.previousWorldMatrices[ht.uniqueId]), pt.setMatrix("previousViewProjection", Gt.previousViewProjection), ht.useBones && ht.computeBonesUsingShaders && ht.skeleton) {
            const tt = ht.skeleton;
            if (!tt.isUsingTextureForMatrices || -1 === pt.getUniformIndex("boneTextureInfo")) {
              const Lt = tt.getTransformMatrices(ht);
              Lt && (Gt.previousBones[ht.uniqueId] || (Gt.previousBones[ht.uniqueId] = Lt.slice()), pt.setMatrices("mPreviousBones", Gt.previousBones[ht.uniqueId]), Gt.previousBones[ht.uniqueId].set(Lt))
            }
          }
        }
      }
    }
    Ut.GeometryTextureDescriptions = [{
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
    }], Ut._Configurations = {}
  },
  45200: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Tt,
      g: () => rt
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(44725),
      bt = ht(44701);
    const Ut = new RegExp("^([gimus]+)!");
    class Gt {
      constructor(tt) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = tt, this._scene = tt.bJ(), this._engine = this._scene.Vr()
      }
      _addPlugin(tt) {
        for (let Lt = 0; Lt < this._plugins.length; ++Lt)
          if (this._plugins[Lt].name === tt.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !tt.isCompatible(this._material.shaderLanguage)) throw `The plugin "${tt.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const pt = tt.getClassName();
        Gt._MaterialPluginClassToMainDefine[pt] || (Gt._MaterialPluginClassToMainDefine[pt] = "MATERIALPLUGIN_" + ++Gt._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (tt, pt) => this._handlePluginEvent(tt, pt), this._plugins.push(tt), this._plugins.sort(((tt, pt) => tt.priority - pt.priority)), this._codeInjectionPoints = {};
        const ht = {};
        ht[Gt._MaterialPluginClassToMainDefine[pt]] = {
          type: "boolean",
          default: !0
        };
        for (const Lt of this._plugins) Lt.collectDefines(ht), this._collectPointNames("vertex", Lt.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", Lt.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = ht, !0
      }
      _activatePlugin(tt) {
        -1 === this._activePlugins.indexOf(tt) && (this._activePlugins.push(tt), this._activePlugins.sort(((tt, pt) => tt.priority - pt.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), tt.registerForExtraEvents && (this._activePluginsForExtraEvents.push(tt), this._activePluginsForExtraEvents.sort(((tt, pt) => tt.priority - pt.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(tt) {
        for (let pt = 0; pt < this._plugins.length; ++pt)
          if (this._plugins[pt].name === tt) return this._plugins[pt];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(tt) {
        let pt = !0;
        for (const ht of this._activePlugins) pt = pt && ht.isReadyForSubMesh(tt.defines, this._scene, this._engine, tt.subMesh);
        tt.isReadyForSubMesh = pt
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(tt) {
        for (const pt of this._activePlugins) pt.prepareDefinesBeforeAttributes(tt.defines, this._scene, tt.mesh)
      }
      _handlePluginEventPrepareDefines(tt) {
        for (const pt of this._activePlugins) pt.prepareDefines(tt.defines, this._scene, tt.mesh)
      }
      _handlePluginEventHardBindForSubMesh(tt) {
        for (const pt of this._activePluginsForExtraEvents) pt.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, tt.subMesh)
      }
      _handlePluginEventBindForSubMesh(tt) {
        for (const pt of this._activePlugins) pt.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, tt.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(tt) {
        let pt = !1;
        for (const ht of this._activePluginsForExtraEvents)
          if (pt = ht.hasRenderTargetTextures(), pt) break;
        tt.hasRenderTargetTextures = pt
      }
      _handlePluginEventFillRenderTargetTextures(tt) {
        for (const pt of this._activePluginsForExtraEvents) pt.fillRenderTargetTextures(tt.renderTargets)
      }
      _handlePluginEvent(tt, pt) {
        switch (tt) {
          case 512: {
            const tt = pt;
            for (const pt of this._activePlugins) pt.getActiveTextures(tt.activeTextures);
            break
          }
          case 256: {
            const tt = pt;
            for (const pt of this._activePlugins) pt.getAnimatables(tt.animatables);
            break
          }
          case 1024: {
            const tt = pt;
            let ht = !1;
            for (const pt of this._activePlugins)
              if (ht = pt.hasTexture(tt.texture), ht) break;
            tt.hasTexture = ht;
            break
          }
          case 2: {
            const tt = pt;
            for (const pt of this._plugins) pt.dispose(tt.forceDisposeTextures);
            break
          }
          case 4:
            pt.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const tt = pt;
            for (const pt of this._activePlugins) tt.fallbackRank = pt.addFallbacks(tt.defines, tt.fallbacks, tt.fallbackRank), pt.getAttributes(tt.attributes, this._scene, tt.mesh);
            this._uniformList.length > 0 && tt.uniforms.push(...this._uniformList), this._samplerList.length > 0 && tt.samplers.push(...this._samplerList), this._uboList.length > 0 && tt.uniformBuffersNames.push(...this._uboList), tt.customCode = this._injectCustomCode(tt, tt.customCode);
            break
          }
          case 8: {
            const tt = pt;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const ht = 1 === this._material.shaderLanguage;
            for (const pt of this._plugins) {
              const Lt = pt.getUniforms(this._material.shaderLanguage);
              if (Lt) {
                if (Lt.ubo)
                  for (const pt of Lt.ubo) {
                    if (pt.size && pt.type) {
                      const Lt = pt.arraySize ?? 0;
                      if (tt.ubo.addUniform(pt.name, pt.size, Lt), ht) {
                        let tt;
                        switch (pt.type) {
                          case "mat4":
                            tt = "mat4x4f";
                            break;
                          case "float":
                            tt = "f32";
                            break;
                          default:
                            tt = `${pt.type}f`
                        }
                        this._uboDeclaration += Lt > 0 ? `uniform ${pt.name}: array<${tt}, ${Lt}>;\n` : `uniform ${pt.name}: ${tt};\n`
                      } else this._uboDeclaration += `${pt.type} ${pt.name}${Lt>0?`[${Lt}]`:""};\n`
                    }
                    this._uniformList.push(pt.name)
                  }
                Lt.vertex && (this._vertexDeclaration += Lt.vertex + "\n"), Lt.fragment && (this._fragmentDeclaration += Lt.fragment + "\n"), Lt.externalUniforms && this._uniformList.push(...Lt.externalUniforms)
              }
              pt.getSamplers(this._samplerList), pt.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(tt, pt) {
        if (pt)
          for (const ht in pt) this._codeInjectionPoints[tt] || (this._codeInjectionPoints[tt] = {}), this._codeInjectionPoints[tt][ht] = !0
      }
      _injectCustomCode(tt, pt) {
        return (ht, Lt) => {
          pt && (Lt = pt(ht, Lt)), this._uboDeclaration && (Lt = Lt.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (Lt = Lt.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (Lt = Lt.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const Rt = this._codeInjectionPoints?.[ht];
          if (!Rt) return Lt;
          let Gt = null;
          for (let pt in Rt) {
            let Rt = "";
            for (const Lt of this._activePlugins) {
              const Ut = this._material.shaderLanguage;
              let et = Lt.getCustomCode(ht, Ut)?.[pt];
              et && (Lt.resolveIncludes && (null === Gt && (Gt = {
                defines: [],
                indexParameters: tt.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: bt.d.GetShadersRepository(Ut),
                includesShadersStore: bt.d.GetIncludesShadersStore(Ut),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                RUt: this._engine.RUt,
                processCodeAfterIncludes: void 0
              }), Gt.isFragment = "fragment" === ht, (0, At.h)(et, Gt, (tt => et = tt))), Rt += et + "\n")
            }
            if (Rt.length > 0)
              if ("!" === pt.charAt(0)) {
                pt = pt.substring(1);
                let tt = "g";
                if ("!" === pt.charAt(0)) tt = "", pt = pt.substring(1);
                else {
                  const ht = Ut.exec(pt);
                  ht && ht.length >= 2 && (tt = ht[1], pt = pt.substring(tt.length + 1))
                }
                tt.indexOf("g") < 0 && (tt += "g");
                const ht = new RegExp(pt, tt);
                let At = ht.exec(Lt);
                for (; null !== At;) {
                  const {
                    index: tt
                  } = At, pt = et(Rt, At);
                  Lt = Lt.substring(0, tt) + pt + Lt.substring(tt + At[0].length), ht.lastIndex = tt + pt.length, At = ht.exec(Lt)
                }
              } else {
                const tt = "#define " + pt;
                Lt = Lt.replace(tt, "\n" + Rt + "\n" + tt)
              }
          }
          return Lt
        }
      }
    }
    Gt._MaterialPluginClassToMainDefine = {}, Gt._MaterialPluginCounter = 0;

    function et(tt, pt) {
      return tt.replace(/\$(\d+)/g, ((tt, ht) => {
        const Lt = Number(ht);
        return Lt < pt.length ? pt[Lt] : ""
      }))
    }
    var kt = ht(44854),
      mt = ht(41278);
    let Tt = (() => {
        var tt;
        let pt, ht, At, bt, Ut = [],
          et = [],
          mt = [],
          Tt = [],
          Ot = [],
          rt = [],
          ft = [],
          Kt = [];
        return tt = class {
          isCompatible(tt) {
            return 0 === tt
          }
          _enable(tt) {
            tt && this._pluginManager._activatePlugin(this)
          }
          constructor(tt, pt, ht, Rt) {
            let At = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              kt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, Lt.l)(this, Ut, void 0), this.priority = ((0, Lt.l)(this, et), (0, Lt.l)(this, mt, 500)), this.resolveIncludes = ((0, Lt.l)(this, Tt), (0, Lt.l)(this, Ot, !1)), this.registerForExtraEvents = ((0, Lt.l)(this, rt), (0, Lt.l)(this, ft, !1)), this.doNotSerialize = ((0, Lt.l)(this, Kt), !1), this._material = tt, this.name = pt, this.priority = ht, this.resolveIncludes = kt, tt.pluginManager || (tt.pluginManager = new Gt(tt), tt.iJ.add((() => {
              tt.pluginManager = void 0
            }))), this._pluginDefineNames = Rt, this._pluginManager = tt.pluginManager, At && this._pluginManager._addPlugin(this), bt && this._enable(!0), this.markAllDefinesAsDirty = tt._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(tt, pt, ht, Lt) {
            return !0
          }
          hardBindForSubMesh(tt, pt, ht, Lt) {}
          bindForSubMesh(tt, pt, ht, Lt) {}
          dispose(tt) {}
          getCustomCode(tt) {
            return null
          }
          collectDefines(tt) {
            if (this._pluginDefineNames)
              for (const pt of Object.keys(this._pluginDefineNames)) {
                if ("_" === pt[0]) continue;
                const ht = typeof this._pluginDefineNames[pt];
                tt[pt] = {
                  type: "number" === ht ? "number" : "string" === ht ? "string" : "boolean" === ht ? "boolean" : "object",
                  default: this._pluginDefineNames[pt]
                }
              }
          }
          prepareDefinesBeforeAttributes(tt, pt, ht) {}
          prepareDefines(tt, pt, ht) {}
          hasTexture(tt) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(tt) {}
          getActiveTextures(tt) {}
          getAnimatables(tt) {}
          addFallbacks(tt, pt, ht) {
            return ht
          }
          getSamplers(tt) {}
          getAttributes(tt, pt, ht) {}
          getUniformBuffersNames(tt) {}
          getUniforms() {
            return {}
          }
          copyTo(tt) {
            kt.d.Clone((() => tt), this)
          }
          serialize() {
            return kt.d.Serialize(this)
          }
          parse(tt, pt, ht) {
            kt.d.Parse((() => this), tt, pt, ht)
          }
        }, (() => {
          const Gt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], At = [(0, Rt.I)()], bt = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: tt => "name" in tt,
              get: tt => tt.name,
              set: (tt, pt) => {
                tt.name = pt
              }
            },
            metadata: Gt
          }, Ut, et), (0, Lt.h)(null, null, ht, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: tt => "priority" in tt,
              get: tt => tt.priority,
              set: (tt, pt) => {
                tt.priority = pt
              }
            },
            metadata: Gt
          }, mt, Tt), (0, Lt.h)(null, null, At, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: tt => "resolveIncludes" in tt,
              get: tt => tt.resolveIncludes,
              set: (tt, pt) => {
                tt.resolveIncludes = pt
              }
            },
            metadata: Gt
          }, Ot, rt), (0, Lt.h)(null, null, bt, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: tt => "registerForExtraEvents" in tt,
              get: tt => tt.registerForExtraEvents,
              set: (tt, pt) => {
                tt.registerForExtraEvents = pt
              }
            },
            metadata: Gt
          }, ft, Kt), Gt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gt
          })
        })(), tt
      })(),
      Ot = !1;

    function rt() {
      Ot || (Ot = !0, (0, mt.e)("BABYLON.MaterialPluginBase", Tt))
    }
  },
  45099: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    class Lt {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(tt) {
        tt.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(tt) {}
      bindForSubMesh(tt, pt, ht, Lt, Rt) {
        if (pt.prePassRenderer && pt.prePassRenderer.enabled && pt.prePassRenderer.currentRTisSceneRT && (-1 !== pt.prePassRenderer.getIndex(2) || -1 !== pt.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[ht.uniqueId] || (this.previousWorldMatrices[ht.uniqueId] = Lt.clone()), this.previousViewProjection || (this.previousViewProjection = pt.getTransformMatrix().clone(), this.currentViewProjection = pt.getTransformMatrix().clone());
          const Rt = pt.Vr();
          this.currentViewProjection.updateFlag !== pt.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = Rt.frameId, this.previousViewProjection.Jw(this.currentViewProjection), this.currentViewProjection.Jw(pt.getTransformMatrix())) : this._lastUpdateFrameId !== Rt.frameId && (this._lastUpdateFrameId = Rt.frameId, this.previousViewProjection.Jw(this.currentViewProjection)), tt.setMatrix("previousWorld", this.previousWorldMatrices[ht.uniqueId]), tt.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[ht.uniqueId] = Lt.clone()
        }
      }
    }
  },
  45224: (tt, pt, ht) => {
    function Lt(tt) {
      return class extends tt {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    ht.d(pt, {
      e: () => Lt
    })
  },
  45088: (tt, pt, ht) => {
    ht.d(pt, {
      StandardMaterial: () => Lt.f
    });
    var Lt = ht(45097);
    (0, Lt.c)()
  },
  45097: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => gt,
      f: () => ut
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(44943),
      bt = ht(44923),
      Ut = ht(41329),
      Gt = ht(44980),
      et = ht(45099),
      kt = ht(45103),
      mt = ht(44946),
      Tt = ht(45120),
      Ot = ht(45111),
      rt = ht(45179),
      ft = ht(45176),
      Kt = ht(45188),
      it = ht(45192),
      qt = ht(45170),
      ot = ht(45205),
      It = ht(45164),
      Qt = ht(44854),
      Yt = ht(45211),
      Bt = ht(45213),
      Dt = ht(45217),
      Mt = ht(45224),
      Ct = ht(45230),
      jt = ht(41278),
      lt = ht(44716);
    const Xt = {
      effect: null,
      subMesh: null
    };
    class st extends((0, Mt.e)((0, Dt.d)(Ot.d))) {}
    class dt extends((0, kt.f)(st)) {
      constructor(tt) {
        super(tt), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class Wt extends((0, Ct.d)(rt.e)) {}
    let ut = (() => {
        var tt, pt, kt, Ot, Dt, Mt, Ct, jt, lt, st, ut, Pt, gt, Ft, nt, vt, Zt, yt, Nt, wt, xt, Ht, Vt, ct, zt, Et, St, Jt, tp, pp, hp, Lp, Rp;
        let Ap, bp, Up, Gp, ep, kp, mp, Tp, Op, rp, fp, Kp, ip, qp, op, Ip, Qp, Yp, Bp, Dp, Mp, Cp, jp, lp, Xp, sp, dp, Wp, Pp, gp, Fp, np, vp, Zp, yp, Np, wp, xp, Hp, Vp, cp, zp, ap, Ep, Sp, Jp, th, ph, hh, Lh, Rh, Ah, bh, Uh, Gh, eh, kh, mh, Th, Oh, rh, fh, Kh, ih, qh, oh, Ih, Qh, Yh, Bh, Dh, Mh, Ch, jh = Wt,
          lh = [],
          Xh = [],
          sh = [],
          dh = [],
          Wh = [],
          uh = [],
          Ph = [],
          gh = [],
          Fh = [],
          nh = [],
          vh = [],
          Zh = [],
          yh = [],
          Nh = [],
          wh = [],
          xh = [],
          Hh = [],
          Vh = [],
          ch = [],
          zh = [],
          ah = [],
          Eh = [],
          Sh = [],
          Jh = [],
          tL = [],
          pL = [],
          hL = [],
          LL = [],
          RL = [],
          AL = [],
          bL = [],
          UL = [],
          GL = [],
          eL = [],
          kL = [],
          mL = [],
          TL = [],
          OL = [],
          rL = [],
          fL = [],
          KL = [],
          iL = [],
          qL = [],
          oL = [],
          IL = [],
          QL = [],
          YL = [],
          BL = [],
          DL = [],
          ML = [],
          CL = [],
          jL = [],
          lL = [],
          XL = [],
          sL = [],
          dL = [],
          WL = [],
          uL = [],
          PL = [],
          gL = [],
          FL = [],
          nL = [],
          vL = [],
          ZL = [],
          yL = [],
          NL = [],
          wL = [],
          xL = [],
          HL = [],
          VL = [],
          cL = [],
          zL = [],
          aL = [],
          EL = [],
          SL = [],
          JL = [],
          tR = [],
          pR = [],
          hR = [],
          LR = [],
          RR = [],
          AR = [],
          bR = [],
          UR = [],
          GR = [],
          eR = [],
          kR = [],
          mR = [],
          TR = [],
          OR = [],
          rR = [],
          fR = [],
          KR = [],
          iR = [],
          qR = [],
          oR = [],
          IR = [],
          QR = [],
          YR = [],
          BR = [],
          DR = [],
          MR = [],
          CR = [],
          jR = [],
          lR = [],
          XR = [],
          sR = [],
          dR = [],
          WR = [],
          uR = [],
          PR = [],
          gR = [],
          FR = [],
          nR = [],
          vR = [],
          ZR = [],
          yR = [],
          NR = [],
          wR = [],
          xR = [],
          HR = [],
          VR = [],
          cR = [],
          zR = [],
          aR = [],
          ER = [],
          SR = [],
          JR = [],
          tA = [],
          pA = [],
          hA = [],
          LA = [],
          RA = [],
          AA = [],
          bA = [],
          UA = [],
          GA = [],
          eA = [],
          kA = [],
          mA = [],
          TA = [],
          OA = [],
          rA = [],
          fA = [],
          KA = [],
          iA = [];
        return tt = class extends jh {
          get diffuseTexture() {
            return (0, Lt.c)(this, pt, "f")
          }
          set diffuseTexture(tt) {
            (0, Lt.e)(this, pt, tt, "f")
          }
          get ambientTexture() {
            return (0, Lt.c)(this, kt, "f")
          }
          set ambientTexture(tt) {
            (0, Lt.e)(this, kt, tt, "f")
          }
          get opacityTexture() {
            return (0, Lt.c)(this, Ot, "f")
          }
          set opacityTexture(tt) {
            (0, Lt.e)(this, Ot, tt, "f")
          }
          get reflectionTexture() {
            return (0, Lt.c)(this, Dt, "f")
          }
          set reflectionTexture(tt) {
            (0, Lt.e)(this, Dt, tt, "f")
          }
          get emissiveTexture() {
            return (0, Lt.c)(this, Mt, "f")
          }
          set emissiveTexture(tt) {
            (0, Lt.e)(this, Mt, tt, "f")
          }
          get specularTexture() {
            return (0, Lt.c)(this, Ct, "f")
          }
          set specularTexture(tt) {
            (0, Lt.e)(this, Ct, tt, "f")
          }
          get bumpTexture() {
            return (0, Lt.c)(this, jt, "f")
          }
          set bumpTexture(tt) {
            (0, Lt.e)(this, jt, tt, "f")
          }
          get lightmapTexture() {
            return (0, Lt.c)(this, lt, "f")
          }
          set lightmapTexture(tt) {
            (0, Lt.e)(this, lt, tt, "f")
          }
          get refractionTexture() {
            return (0, Lt.c)(this, st, "f")
          }
          set refractionTexture(tt) {
            (0, Lt.e)(this, st, tt, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, Lt.c)(this, ut, "f")
          }
          set useAlphaFromDiffuseTexture(tt) {
            (0, Lt.e)(this, ut, tt, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, Lt.c)(this, Pt, "f")
          }
          set useEmissiveAsIllumination(tt) {
            (0, Lt.e)(this, Pt, tt, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, Lt.c)(this, gt, "f")
          }
          set linkEmissiveWithDiffuse(tt) {
            (0, Lt.e)(this, gt, tt, "f")
          }
          get useSpecularOverAlpha() {
            return (0, Lt.c)(this, Ft, "f")
          }
          set useSpecularOverAlpha(tt) {
            (0, Lt.e)(this, Ft, tt, "f")
          }
          get useReflectionOverAlpha() {
            return (0, Lt.c)(this, nt, "f")
          }
          set useReflectionOverAlpha(tt) {
            (0, Lt.e)(this, nt, tt, "f")
          }
          get disableLighting() {
            return (0, Lt.c)(this, vt, "f")
          }
          set disableLighting(tt) {
            (0, Lt.e)(this, vt, tt, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, Lt.c)(this, Zt, "f")
          }
          set useObjectSpaceNormalMap(tt) {
            (0, Lt.e)(this, Zt, tt, "f")
          }
          get useParallax() {
            return (0, Lt.c)(this, yt, "f")
          }
          set useParallax(tt) {
            (0, Lt.e)(this, yt, tt, "f")
          }
          get useParallaxOcclusion() {
            return (0, Lt.c)(this, Nt, "f")
          }
          set useParallaxOcclusion(tt) {
            (0, Lt.e)(this, Nt, tt, "f")
          }
          get roughness() {
            return (0, Lt.c)(this, wt, "f")
          }
          set roughness(tt) {
            (0, Lt.e)(this, wt, tt, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, Lt.c)(this, xt, "f")
          }
          set useLightmapAsShadowmap(tt) {
            (0, Lt.e)(this, xt, tt, "f")
          }
          get diffuseFresnelParameters() {
            return (0, Lt.c)(this, Ht, "f")
          }
          set diffuseFresnelParameters(tt) {
            (0, Lt.e)(this, Ht, tt, "f")
          }
          get opacityFresnelParameters() {
            return (0, Lt.c)(this, Vt, "f")
          }
          set opacityFresnelParameters(tt) {
            (0, Lt.e)(this, Vt, tt, "f")
          }
          get reflectionFresnelParameters() {
            return (0, Lt.c)(this, ct, "f")
          }
          set reflectionFresnelParameters(tt) {
            (0, Lt.e)(this, ct, tt, "f")
          }
          get refractionFresnelParameters() {
            return (0, Lt.c)(this, zt, "f")
          }
          set refractionFresnelParameters(tt) {
            (0, Lt.e)(this, zt, tt, "f")
          }
          get emissiveFresnelParameters() {
            return (0, Lt.c)(this, Et, "f")
          }
          set emissiveFresnelParameters(tt) {
            (0, Lt.e)(this, Et, tt, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, Lt.c)(this, St, "f")
          }
          set useReflectionFresnelFromSpecular(tt) {
            (0, Lt.e)(this, St, tt, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, Lt.c)(this, Jt, "f")
          }
          set useGlossinessFromSpecularMapAlpha(tt) {
            (0, Lt.e)(this, Jt, tt, "f")
          }
          get maxSimultaneousLights() {
            return (0, Lt.c)(this, tp, "f")
          }
          set maxSimultaneousLights(tt) {
            (0, Lt.e)(this, tp, tt, "f")
          }
          get invertNormalMapX() {
            return (0, Lt.c)(this, pp, "f")
          }
          set invertNormalMapX(tt) {
            (0, Lt.e)(this, pp, tt, "f")
          }
          get invertNormalMapY() {
            return (0, Lt.c)(this, hp, "f")
          }
          set invertNormalMapY(tt) {
            (0, Lt.e)(this, hp, tt, "f")
          }
          get twoSidedLighting() {
            return (0, Lt.c)(this, Lp, "f")
          }
          set twoSidedLighting(tt) {
            (0, Lt.e)(this, Lp, tt, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, Lt.c)(this, Rp, "f")
          }
          set applyDecalMapAfterDetailMap(tt) {
            (0, Lt.e)(this, Rp, tt, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(ht, Rt) {
            super(ht, Rt, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || tt.ForceGLSL), this._diffuseTexture = (0, Lt.l)(this, lh, null), pt.set(this, ((0, Lt.l)(this, Xh), (0, Lt.l)(this, sh, void 0))), this._ambientTexture = ((0, Lt.l)(this, dh), (0, Lt.l)(this, Wh, null)), kt.set(this, ((0, Lt.l)(this, uh), (0, Lt.l)(this, Ph, void 0))), this._opacityTexture = ((0, Lt.l)(this, gh), (0, Lt.l)(this, Fh, null)), Ot.set(this, ((0, Lt.l)(this, nh), (0, Lt.l)(this, vh, void 0))), this._reflectionTexture = ((0, Lt.l)(this, Zh), (0, Lt.l)(this, yh, null)), Dt.set(this, ((0, Lt.l)(this, Nh), (0, Lt.l)(this, wh, void 0))), this._emissiveTexture = ((0, Lt.l)(this, xh), (0, Lt.l)(this, Hh, null)), Mt.set(this, ((0, Lt.l)(this, Vh), (0, Lt.l)(this, ch, void 0))), this._specularTexture = ((0, Lt.l)(this, zh), (0, Lt.l)(this, ah, null)), Ct.set(this, ((0, Lt.l)(this, Eh), (0, Lt.l)(this, Sh, void 0))), this._bumpTexture = ((0, Lt.l)(this, Jh), (0, Lt.l)(this, tL, null)), jt.set(this, ((0, Lt.l)(this, pL), (0, Lt.l)(this, hL, void 0))), this._lightmapTexture = ((0, Lt.l)(this, LL), (0, Lt.l)(this, RL, null)), lt.set(this, ((0, Lt.l)(this, AL), (0, Lt.l)(this, bL, void 0))), this._refractionTexture = ((0, Lt.l)(this, UL), (0, Lt.l)(this, GL, null)), st.set(this, ((0, Lt.l)(this, eL), (0, Lt.l)(this, kL, void 0))), this.ambientColor = ((0, Lt.l)(this, mL), (0, Lt.l)(this, TL, new Ut.c(0, 0, 0))), this.diffuseColor = ((0, Lt.l)(this, OL), (0, Lt.l)(this, rL, new Ut.c(1, 1, 1))), this.specularColor = ((0, Lt.l)(this, fL), (0, Lt.l)(this, KL, new Ut.c(1, 1, 1))), this.emissiveColor = ((0, Lt.l)(this, iL), (0, Lt.l)(this, qL, new Ut.c(0, 0, 0))), this.specularPower = ((0, Lt.l)(this, oL), (0, Lt.l)(this, IL, 64)), this._useAlphaFromDiffuseTexture = ((0, Lt.l)(this, QL), (0, Lt.l)(this, YL, !1)), ut.set(this, ((0, Lt.l)(this, BL), (0, Lt.l)(this, DL, void 0))), this._useEmissiveAsIllumination = ((0, Lt.l)(this, ML), (0, Lt.l)(this, CL, !1)), Pt.set(this, ((0, Lt.l)(this, jL), (0, Lt.l)(this, lL, void 0))), this._linkEmissiveWithDiffuse = ((0, Lt.l)(this, XL), (0, Lt.l)(this, sL, !1)), gt.set(this, ((0, Lt.l)(this, dL), (0, Lt.l)(this, WL, void 0))), this._useSpecularOverAlpha = ((0, Lt.l)(this, uL), (0, Lt.l)(this, PL, !1)), Ft.set(this, ((0, Lt.l)(this, gL), (0, Lt.l)(this, FL, void 0))), this._useReflectionOverAlpha = ((0, Lt.l)(this, nL), (0, Lt.l)(this, vL, !1)), nt.set(this, ((0, Lt.l)(this, ZL), (0, Lt.l)(this, yL, void 0))), this._disableLighting = ((0, Lt.l)(this, NL), (0, Lt.l)(this, wL, !1)), vt.set(this, ((0, Lt.l)(this, xL), (0, Lt.l)(this, HL, void 0))), this._useObjectSpaceNormalMap = ((0, Lt.l)(this, VL), (0, Lt.l)(this, cL, !1)), Zt.set(this, ((0, Lt.l)(this, zL), (0, Lt.l)(this, aL, void 0))), this._useParallax = ((0, Lt.l)(this, EL), (0, Lt.l)(this, SL, !1)), yt.set(this, ((0, Lt.l)(this, JL), (0, Lt.l)(this, tR, void 0))), this._useParallaxOcclusion = ((0, Lt.l)(this, pR), (0, Lt.l)(this, hR, !1)), Nt.set(this, ((0, Lt.l)(this, LR), (0, Lt.l)(this, RR, void 0))), this.parallaxScaleBias = ((0, Lt.l)(this, AR), (0, Lt.l)(this, bR, .05)), this._roughness = ((0, Lt.l)(this, UR), (0, Lt.l)(this, GR, 0)), wt.set(this, ((0, Lt.l)(this, eR), (0, Lt.l)(this, kR, void 0))), this.indexOfRefraction = ((0, Lt.l)(this, mR), (0, Lt.l)(this, TR, .98)), this.invertRefractionY = ((0, Lt.l)(this, OR), (0, Lt.l)(this, rR, !0)), this.alphaCutOff = ((0, Lt.l)(this, fR), (0, Lt.l)(this, KR, .4)), this._useLightmapAsShadowmap = ((0, Lt.l)(this, iR), (0, Lt.l)(this, qR, !1)), xt.set(this, ((0, Lt.l)(this, oR), (0, Lt.l)(this, IR, void 0))), this._diffuseFresnelParameters = ((0, Lt.l)(this, QR), (0, Lt.l)(this, YR, void 0)), Ht.set(this, ((0, Lt.l)(this, BR), (0, Lt.l)(this, DR, void 0))), this._opacityFresnelParameters = ((0, Lt.l)(this, MR), (0, Lt.l)(this, CR, void 0)), Vt.set(this, ((0, Lt.l)(this, jR), (0, Lt.l)(this, lR, void 0))), this._reflectionFresnelParameters = ((0, Lt.l)(this, XR), (0, Lt.l)(this, sR, void 0)), ct.set(this, ((0, Lt.l)(this, dR), (0, Lt.l)(this, WR, void 0))), this._refractionFresnelParameters = ((0, Lt.l)(this, uR), (0, Lt.l)(this, PR, void 0)), zt.set(this, ((0, Lt.l)(this, gR), (0, Lt.l)(this, FR, void 0))), this._emissiveFresnelParameters = ((0, Lt.l)(this, nR), (0, Lt.l)(this, vR, void 0)), Et.set(this, ((0, Lt.l)(this, ZR), (0, Lt.l)(this, yR, void 0))), this._useReflectionFresnelFromSpecular = ((0, Lt.l)(this, NR), (0, Lt.l)(this, wR, !1)), St.set(this, ((0, Lt.l)(this, xR), (0, Lt.l)(this, HR, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, Lt.l)(this, VR), (0, Lt.l)(this, cR, !1)), Jt.set(this, ((0, Lt.l)(this, zR), (0, Lt.l)(this, aR, void 0))), this._maxSimultaneousLights = ((0, Lt.l)(this, ER), (0, Lt.l)(this, SR, 4)), tp.set(this, ((0, Lt.l)(this, JR), (0, Lt.l)(this, tA, void 0))), this._invertNormalMapX = ((0, Lt.l)(this, pA), (0, Lt.l)(this, hA, !1)), pp.set(this, ((0, Lt.l)(this, LA), (0, Lt.l)(this, RA, void 0))), this._invertNormalMapY = ((0, Lt.l)(this, AA), (0, Lt.l)(this, bA, !1)), hp.set(this, ((0, Lt.l)(this, UA), (0, Lt.l)(this, GA, void 0))), this._twoSidedLighting = ((0, Lt.l)(this, eA), (0, Lt.l)(this, kA, !1)), Lp.set(this, ((0, Lt.l)(this, mA), (0, Lt.l)(this, TA, void 0))), this._applyDecalMapAfterDetailMap = ((0, Lt.l)(this, OA), (0, Lt.l)(this, rA, !1)), Rp.set(this, ((0, Lt.l)(this, fA), (0, Lt.l)(this, KA, void 0))), this._vertexPullingMetadata = ((0, Lt.l)(this, iA), null), this._renderTargets = new At.f(16), this._globalAmbientColor = new Ut.c(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new it.e(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new et.c, this.getRenderTargetTextures = () => (this._renderTargets.reset(), tt.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), tt.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(tt.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(tt.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === Tt.b.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== Tt.b.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(pt, ht) {
            let Lt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const Rt = ht._drawWrapper;
            if (Rt.effect && this.isFrozen && Rt._wasPreviouslyReady && Rt._wasPreviouslyUsingInstances === Lt) return !0;
            ht.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), ht.materialDefines = new dt(this._eventInfo.defineNames));
            const At = this.bJ(),
              bt = ht.materialDefines;
            if (this._isReadyForSubMesh(ht)) return !0;
            const Ut = At.Vr();
            if (bt._needNormals = (0, It.ab)(At, pt, bt, !0, this._maxSimultaneousLights, this._disableLighting), !(0, It.b)(At, pt, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, It.hb)(At, bt);
            const kt = this.needAlphaBlendingForMesh(pt) && this.bJ().useOrderIndependentTransparency;
            if ((0, It.jb)(At, bt, this.canRenderToMRT && !kt), (0, It.ib)(At, bt, kt), Bt.c.PrepareDefines(Ut.currentRenderPassId, pt, bt), bt._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, bt._needUVs = !1;
              for (let tt = 1; tt <= 6; ++tt) bt["MAINUV" + tt] = !1;
              if (At.texturesEnabled) {
                if (bt.DIFFUSEDIRECTUV = 0, bt.BUMPDIRECTUV = 0, bt.AMBIENTDIRECTUV = 0, bt.OPACITYDIRECTUV = 0, bt.EMISSIVEDIRECTUV = 0, bt.SPECULARDIRECTUV = 0, bt.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && tt.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, It.cb)(this._diffuseTexture, bt, "DIFFUSE")
                } else bt.DIFFUSE = !1;
                if (this._ambientTexture && tt.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, It.cb)(this._ambientTexture, bt, "AMBIENT")
                } else bt.AMBIENT = !1;
                if (this._opacityTexture && tt.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, It.cb)(this._opacityTexture, bt, "OPACITY"), bt.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else bt.OPACITY = !1;
                if (this._reflectionTexture && tt.ReflectionTextureEnabled ? (bt.ROUGHNESS = this._roughness > 0, bt.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (bt.ROUGHNESS = !1, bt.REFLECTIONOVERALPHA = !1), !(0, It.Y)(At, this._reflectionTexture, bt)) return !1;
                if (this._emissiveTexture && tt.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, It.cb)(this._emissiveTexture, bt, "EMISSIVE")
                } else bt.EMISSIVE = !1;
                if (this._lightmapTexture && tt.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, It.cb)(this._lightmapTexture, bt, "LIGHTMAP"), bt.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, bt.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else bt.LIGHTMAP = !1;
                if (this._specularTexture && tt.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, It.cb)(this._specularTexture, bt, "SPECULAR"), bt.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else bt.SPECULAR = !1;
                if (At.Vr().getCaps().standardDerivatives && this._bumpTexture && tt.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, It.cb)(this._bumpTexture, bt, "BUMP"), bt.PARALLAX = this._useParallax, bt.PARALLAX_RHS = At.useRightHandedSystem, bt.PARALLAXOCCLUSION = this._useParallaxOcclusion, bt.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else bt.BUMP = !1, bt.PARALLAX = !1, bt.PARALLAX_RHS = !1, bt.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && tt.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  bt._needUVs = !0, bt.REFRACTION = !0, bt.REFRACTIONMAP_3D = this._refractionTexture.isCube, bt.RGBDREFRACTION = this._refractionTexture.isRGBD, bt.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else bt.REFRACTION = !1;
                bt.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else bt.DIFFUSE = !1, bt.AMBIENT = !1, bt.OPACITY = !1, bt.REFLECTION = !1, bt.EMISSIVE = !1, bt.LIGHTMAP = !1, bt.BUMP = !1, bt.REFRACTION = !1;
              bt.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), bt.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, bt.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, bt.SPECULAROVERALPHA = this._useSpecularOverAlpha, bt.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, bt.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, bt.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(pt), bt.TEXTURE_REPETITION_MODE = Ut.version > 1 || Ut.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = bt, this._eventInfo.subMesh = ht, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (bt._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(bt), bt.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, bt.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (bt._areFresnelDirty && (tt.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (bt.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, bt.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, bt.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, bt.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, bt.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, bt.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, bt._needNormals = !0, bt.FRESNEL = !0) : bt.FRESNEL = !1), bt.AREALIGHTUSED || bt.CLUSTLIGHT_BATCH)
              for (let tt = 0; tt < pt.lightSources.length; tt++)
                if (!pt.lightSources[tt]._isReady()) return !1;
            (0, It.gb)(pt, At, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(pt), bt, this._applyDecalMapAfterDetailMap, this._useVertexPulling, ht.getRenderingMesh(), this._isVertexOutputInvariant), (0, It.V)(At, Ut, this, bt, Lt, null, ht.getRenderingMesh().hasThinInstances), this._eventInfo.defines = bt, this._eventInfo.mesh = pt, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, It.S)(pt, bt, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let Tt = !1;
            if (bt.isDirty) {
              const Lt = bt._areLightsDisposed;
              bt.markAsProcessed();
              const Rt = new Kt.e;
              bt.REFLECTION && Rt.addFallback(0, "REFLECTION"), bt.SPECULAR && Rt.addFallback(0, "SPECULAR"), bt.BUMP && Rt.addFallback(0, "BUMP"), bt.PARALLAX && Rt.addFallback(1, "PARALLAX"), bt.PARALLAX_RHS && Rt.addFallback(1, "PARALLAX_RHS"), bt.PARALLAXOCCLUSION && Rt.addFallback(0, "PARALLAXOCCLUSION"), bt.SPECULAROVERALPHA && Rt.addFallback(0, "SPECULAROVERALPHA"), bt.FOG && Rt.addFallback(1, "FOG"), bt.POINTSIZE && Rt.addFallback(0, "POINTSIZE"), bt.LOGARITHMICDEPTH && Rt.addFallback(0, "LOGARITHMICDEPTH"), (0, It.z)(bt, Rt, this._maxSimultaneousLights), bt.SPECULARTERM && Rt.addFallback(0, "SPECULARTERM"), bt.DIFFUSEFRESNEL && Rt.addFallback(1, "DIFFUSEFRESNEL"), bt.OPACITYFRESNEL && Rt.addFallback(2, "OPACITYFRESNEL"), bt.REFLECTIONFRESNEL && Rt.addFallback(3, "REFLECTIONFRESNEL"), bt.EMISSIVEFRESNEL && Rt.addFallback(4, "EMISSIVEFRESNEL"), bt.FRESNEL && Rt.addFallback(4, "FRESNEL"), bt.MULTIVIEW && Rt.addFallback(0, "MULTIVIEW");
              const kt = [Gt.l.PositionKind];
              bt.NORMAL && kt.push(Gt.l.NormalKind), bt.TANGENT && kt.push(Gt.l.TangentKind);
              for (let tt = 1; tt <= 6; ++tt) bt["UV" + tt] && kt.push(`uv${1===tt?"":tt}`);
              bt.VERTEXCOLOR && kt.push(Gt.l.ColorKind), (0, It.H)(kt, pt, bt, Rt), (0, It.J)(kt, bt), (0, It.N)(kt, pt, bt), (0, It.D)(kt, pt, bt);
              let Ot = "default";
              const rt = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                ft = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, It.qb)(rt, ft, !1);
              const it = ["Material", "Scene", "Mesh"],
                Qt = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: bt.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = Rt, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = bt, this._eventInfo.uniforms = rt, this._eventInfo.attributes = kt, this._eventInfo.samplers = ft, this._eventInfo.uniformBuffersNames = it, this._eventInfo.customCode = void 0, this._eventInfo.mesh = pt, this._eventInfo.indexParameters = Qt, this._callbackPluginEventGeneric(128, this._eventInfo), Bt.c.AddUniformsAndSamplers(rt, ft), et.c.AddUniforms(rt), et.c.AddSamplers(ft), mt.c && (mt.c.PrepareUniforms(rt, bt), mt.c.PrepareSamplers(ft, bt)), (0, It.sb)({
                  uniformsNames: rt,
                  uniformBuffersNames: it,
                  samplers: ft,
                  defines: bt,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, qt.e)(rt), this._useVertexPulling) {
                const tt = ht.getRenderingMesh(),
                  pt = tt?.geometry;
                pt && (this._vertexPullingMetadata = (0, ot.d)(pt), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((tt, pt) => {
                  rt.push(`vp_${pt}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const Yt = {};
              this.customShaderNameResolve && (Ot = this.customShaderNameResolve(Ot, rt, it, ft, bt, kt, Yt));
              const Dt = bt.toString(),
                Mt = ht.effect,
                Ct = At.Vr().createEffect(Ot, {
                  attributes: kt,
                  uniformsNames: rt,
                  uniformBuffersNames: it,
                  samplers: ft,
                  defines: Dt,
                  fallbacks: Rt,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: Qt,
                  processFinalCode: Yt.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: bt.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: tt._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, Ut);
              if (this._eventInfo.customCode = void 0, Ct)
                if (this._onEffectCreatedObservable && (Xt.effect = Ct, Xt.subMesh = ht, this._onEffectCreatedObservable.notifyObservers(Xt)), this.allowShaderHotSwapping && Mt && !Ct.isReady()) {
                  if (bt.markAsUnprocessed(), Tt = this.isFrozen, Lt) return bt._areLightsDisposed = !0, !1
                } else At.resetCachedMaterial(), ht.setEffect(Ct, bt, this._materialContext)
            }
            return !(!ht.effect || !ht.effect.isReady()) && (bt._renderId = At.getRenderId(), Rt._wasPreviouslyReady = !Tt, Rt._wasPreviouslyUsingInstances = Lt, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const tt = this._uniformBuffer;
            tt.addUniform("diffuseLeftColor", 4), tt.addUniform("diffuseRightColor", 4), tt.addUniform("opacityParts", 4), tt.addUniform("reflectionLeftColor", 4), tt.addUniform("reflectionRightColor", 4), tt.addUniform("refractionLeftColor", 4), tt.addUniform("refractionRightColor", 4), tt.addUniform("emissiveLeftColor", 4), tt.addUniform("emissiveRightColor", 4), tt.addUniform("vDiffuseInfos", 2), tt.addUniform("vAmbientInfos", 2), tt.addUniform("vOpacityInfos", 2), tt.addUniform("vEmissiveInfos", 2), tt.addUniform("vLightmapInfos", 2), tt.addUniform("vSpecularInfos", 2), tt.addUniform("vBumpInfos", 3), tt.addUniform("diffuseMatrix", 16), tt.addUniform("ambientMatrix", 16), tt.addUniform("opacityMatrix", 16), tt.addUniform("emissiveMatrix", 16), tt.addUniform("lightmapMatrix", 16), tt.addUniform("specularMatrix", 16), tt.addUniform("bumpMatrix", 16), tt.addUniform("vTangentSpaceParams", 2), tt.addUniform("pointSize", 1), tt.addUniform("alphaCutOff", 1), tt.addUniform("refractionMatrix", 16), tt.addUniform("vRefractionInfos", 4), tt.addUniform("vRefractionPosition", 3), tt.addUniform("vRefractionSize", 3), tt.addUniform("vSpecularColor", 4), tt.addUniform("vEmissiveColor", 3), tt.addUniform("vDiffuseColor", 4), tt.addUniform("vAmbientColor", 3), tt.addUniform("cameraInfo", 4), tt.addUniform("vTextureRepetitionHexTilingParams", 4), (0, It.mb)(tt, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(pt, ht, Lt) {
            const Rt = this.bJ(),
              At = Lt.materialDefines;
            if (!At) return;
            const Gt = Lt.effect;
            if (!Gt) return;
            this._activeEffect = Gt, ht.getMeshUniformBuffer().bindToEffect(Gt, "Mesh"), ht.transferToEffect(pt), this._uniformBuffer.bindToEffect(Gt, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Rt, ht, pt, this.isFrozen), Bt.c.Bind(Rt.Vr().currentRenderPassId, this._activeEffect, ht, pt, this);
            const et = Rt.activeCamera;
            et ? this._uniformBuffer.updateFloat4("cameraInfo", et.minZ, et.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const kt = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", kt[0], kt[1], kt[2], kt[3]), this._eventInfo.subMesh = Lt, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), At.OBJECTSPACE_NORMALMAP && (pt.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const mt = this._mustRebind(Rt, Gt, Lt, ht.visibility),
              Tt = Rt.Vr()._features.needToAlwaysBindUniformBuffers;
            (0, It.c)(ht, Gt), this._vertexPullingMetadata && (0, ot.b)(Gt, this._vertexPullingMetadata);
            const Ot = this._uniformBuffer;
            if (mt) {
              if (this.bindViewProjection(Gt), !Ot.useUbo || !this.isFrozen || !Ot.isSync || Lt._drawWrapper._forceRebindOnNextCall) {
                if (tt.FresnelEnabled && At.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (Ot.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), Ot.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const tt = Ut.h.Color3[0];
                    tt.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), Ot.updateColor4("opacityParts", tt, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (Ot.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), Ot.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (Ot.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), Ot.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (Ot.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), Ot.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (At.ALPHATEST && Ot.updateFloat("alphaCutOff", this.alphaCutOff), Rt.texturesEnabled && (this._diffuseTexture && tt.DiffuseTextureEnabled && (Ot.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, It.y)(this._diffuseTexture, Ot, "diffuse")), this._ambientTexture && tt.AmbientTextureEnabled && (Ot.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, It.y)(this._ambientTexture, Ot, "ambient")), this._opacityTexture && tt.OpacityTextureEnabled && (Ot.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, It.y)(this._opacityTexture, Ot, "opacity")), (0, It.g)(Rt, At, Ot, Ut.c.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && tt.ReflectionTextureEnabled || Ot.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && tt.EmissiveTextureEnabled && (Ot.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, It.y)(this._emissiveTexture, Ot, "emissive")), this._lightmapTexture && tt.LightmapTextureEnabled && (Ot.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, It.y)(this._lightmapTexture, Ot, "lightmap")), this._specularTexture && tt.SpecularTextureEnabled && (Ot.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, It.y)(this._specularTexture, Ot, "specular")), this._bumpTexture && Rt.Vr().getCaps().standardDerivatives && tt.BumpTextureEnabled && (Ot.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, It.y)(this._bumpTexture, Ot, "bump"), Rt._mirroredCameraPosition ? Ot.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Ot.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && tt.RefractionTextureEnabled)) {
                  let tt = 1;
                  if (this._refractionTexture.isCube || (Ot.kLt("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (tt = this._refractionTexture.depth)), Ot.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, tt, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const tt = this._refractionTexture;
                    Ot.updateVector3("vRefractionPosition", tt.boundingBoxPosition), Ot.updateVector3("vRefractionSize", tt.boundingBoxSize)
                  }
                }
                this.pointsCloud && Ot.updateFloat("pointSize", this.pointSize), Ot.updateColor4("vSpecularColor", this.specularColor, this.specularPower), Ot.updateColor3("vEmissiveColor", tt.EmissiveTextureEnabled ? this.emissiveColor : Ut.c.BlackReadOnly), Ot.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), Rt.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), Ot.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              Rt.texturesEnabled && (this._diffuseTexture && tt.DiffuseTextureEnabled && Gt.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && tt.AmbientTextureEnabled && Gt.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && tt.OpacityTextureEnabled && Gt.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && tt.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? Gt.setTexture("reflectionCubeSampler", this._reflectionTexture) : Gt.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && tt.EmissiveTextureEnabled && Gt.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && tt.LightmapTextureEnabled && Gt.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && tt.SpecularTextureEnabled && Gt.setTexture("specularSampler", this._specularTexture), this._bumpTexture && Rt.Vr().getCaps().standardDerivatives && tt.BumpTextureEnabled && Gt.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && tt.RefractionTextureEnabled && (this._refractionTexture.isCube ? Gt.setTexture("refractionCubeSampler", this._refractionTexture) : Gt.setTexture("refraction2DSampler", this._refractionTexture))), this.bJ().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(ht) && this.bJ().depthPeelingRenderer.bind(Gt), this._eventInfo.subMesh = Lt, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, qt.i)(Gt, this, Rt), this.bindEyePosition(Gt)
            } else Tt && (this._needToBindSceneUbo = !0);
            !mt && this.isFrozen && !Tt || !Rt.lightsEnabled || this._disableLighting || (0, It.n)(Rt, ht, Gt, At, this._maxSimultaneousLights), !mt && this.isFrozen || ((Rt.fogEnabled && ht.applyFog && Rt.fogMode !== bt.g.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || ht.receiveShadows || At.PREPASS || At.CLUSTLIGHT_BATCH) && this.bindView(Gt), (0, It.d)(Rt, ht, Gt), At.NUM_MORPH_INFLUENCERS && (0, It.t)(ht, Gt), At.BAKED_VERTEX_ANIMATION_TEXTURE && ht.bakedVertexAnimationManager?.bind(Gt, At.INSTANCES), this.useLogarithmicDepth && (0, It.q)(At, Gt, Rt), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(ht, this._activeEffect, Lt), Ot.update()
          }
          _canBindRunFollower(pt, ht, Lt, Rt, At) {
            const bt = pt.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === tt.prototype.isReadyForSubMesh && this.bindForSubMesh === tt.prototype.bindForSubMesh && this._mustRebind === rt.e.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !ht._features.needToAlwaysBindUniformBuffers && !(bt && bt.enabled && bt.currentRTisSceneRT) && !Bt.c._Configurations[ht.currentRenderPassId] && !Rt.materialDefines?.OBJECTSPACE_NORMALMAP && !Lt.skeleton && !At._bonesComputationForcedToCPU
          }
          _bindRunFollower(tt, pt, ht, Lt) {
            this._activeEffect = Lt, pt.getMeshUniformBuffer().bindToEffect(Lt, "Mesh"), pt.transferToEffect(tt);
            const Rt = this._uniformBuffer;
            Rt.bindToEffect(Lt, "Material");
            const At = this._scene.activeCamera;
            At ? Rt.updateFloat4("cameraInfo", At.minZ, At.maxZ, 0, 0) : Rt.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const bt = this.textureRepetitionHexTilingParams;
            Rt.updateFloat4("vTextureRepetitionHexTilingParams", bt[0], bt[1], bt[2], bt[3]), this._afterBind(pt, Lt, ht), Rt.update()
          }
          getAnimatables() {
            const tt = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && tt.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && tt.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && tt.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && tt.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && tt.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && tt.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && tt.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && tt.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && tt.push(this._refractionTexture), tt
          }
          getActiveTextures() {
            const tt = super.getActiveTextures();
            return this._diffuseTexture && tt.push(this._diffuseTexture), this._ambientTexture && tt.push(this._ambientTexture), this._opacityTexture && tt.push(this._opacityTexture), this._reflectionTexture && tt.push(this._reflectionTexture), this._emissiveTexture && tt.push(this._emissiveTexture), this._specularTexture && tt.push(this._specularTexture), this._bumpTexture && tt.push(this._bumpTexture), this._lightmapTexture && tt.push(this._lightmapTexture), this._refractionTexture && tt.push(this._refractionTexture), tt
          }
          hasTexture(tt) {
            return !!super.hasTexture(tt) || (this._diffuseTexture === tt || (this._ambientTexture === tt || (this._opacityTexture === tt || (this._reflectionTexture === tt || (this._emissiveTexture === tt || (this._specularTexture === tt || (this._bumpTexture === tt || (this._lightmapTexture === tt || this._refractionTexture === tt))))))))
          }
          dispose(tt, pt) {
            pt && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(tt, pt)
          }
          clone(pt) {
            let ht = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const Rt = Qt.d.Clone((() => new tt(pt, this.bJ())), this, {
              cloneTexturesOnlyOnce: ht
            });
            return Rt.name = pt, Rt.id = pt, this.stencil.copyTo(Rt.stencil), this._clonePlugins(Rt, Lt), Rt
          }
          static Parse(pt, ht, Lt) {
            const Rt = Qt.d.Parse((() => new tt(pt.name, ht)), pt, ht, Lt);
            return pt.stencil && Rt.stencil.parse(pt.stencil, ht, Lt), Tt.b._ParsePlugins(pt, Rt, ht, Lt), Rt
          }
          static get DiffuseTextureEnabled() {
            return ft.b.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(tt) {
            ft.b.DiffuseTextureEnabled = tt
          }
          static get DetailTextureEnabled() {
            return ft.b.DetailTextureEnabled
          }
          static set DetailTextureEnabled(tt) {
            ft.b.DetailTextureEnabled = tt
          }
          static get AmbientTextureEnabled() {
            return ft.b.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(tt) {
            ft.b.AmbientTextureEnabled = tt
          }
          static get OpacityTextureEnabled() {
            return ft.b.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(tt) {
            ft.b.OpacityTextureEnabled = tt
          }
          static get ReflectionTextureEnabled() {
            return ft.b.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(tt) {
            ft.b.ReflectionTextureEnabled = tt
          }
          static get EmissiveTextureEnabled() {
            return ft.b.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(tt) {
            ft.b.EmissiveTextureEnabled = tt
          }
          static get SpecularTextureEnabled() {
            return ft.b.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(tt) {
            ft.b.SpecularTextureEnabled = tt
          }
          static get BumpTextureEnabled() {
            return ft.b.BumpTextureEnabled
          }
          static set BumpTextureEnabled(tt) {
            ft.b.BumpTextureEnabled = tt
          }
          static get LightmapTextureEnabled() {
            return ft.b.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(tt) {
            ft.b.LightmapTextureEnabled = tt
          }
          static get RefractionTextureEnabled() {
            return ft.b.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(tt) {
            ft.b.RefractionTextureEnabled = tt
          }
          static get ColorGradingTextureEnabled() {
            return ft.b.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(tt) {
            ft.b.ColorGradingTextureEnabled = tt
          }
          static get FresnelEnabled() {
            return ft.b.FresnelEnabled
          }
          static set FresnelEnabled(tt) {
            ft.b.FresnelEnabled = tt
          }
        }, pt = new WeakMap, kt = new WeakMap, Ot = new WeakMap, Dt = new WeakMap, Mt = new WeakMap, Ct = new WeakMap, jt = new WeakMap, lt = new WeakMap, st = new WeakMap, ut = new WeakMap, Pt = new WeakMap, gt = new WeakMap, Ft = new WeakMap, nt = new WeakMap, vt = new WeakMap, Zt = new WeakMap, yt = new WeakMap, Nt = new WeakMap, wt = new WeakMap, xt = new WeakMap, Ht = new WeakMap, Vt = new WeakMap, ct = new WeakMap, zt = new WeakMap, Et = new WeakMap, St = new WeakMap, Jt = new WeakMap, tp = new WeakMap, pp = new WeakMap, hp = new WeakMap, Lp = new WeakMap, Rp = new WeakMap, (() => {
          const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(jh[Symbol.metadata] ?? null) : void 0;
          Ap = [(0, Rt.A)("diffuseTexture")], bp = [(0, Rt.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], Up = [(0, Rt.A)("ambientTexture")], Gp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], ep = [(0, Rt.A)("opacityTexture")], kp = [(0, Rt.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], mp = [(0, Rt.A)("reflectionTexture")], Tp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], Op = [(0, Rt.A)("emissiveTexture")], rp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], fp = [(0, Rt.A)("specularTexture")], Kp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], ip = [(0, Rt.A)("bumpTexture")], qp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], op = [(0, Rt.A)("lightmapTexture")], Ip = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], Qp = [(0, Rt.A)("refractionTexture")], Yp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], Bp = [(0, Rt.m)("ambient")], Dp = [(0, Rt.m)("diffuse")], Mp = [(0, Rt.m)("specular")], Cp = [(0, Rt.m)("emissive")], jp = [(0, Rt.I)()], lp = [(0, Rt.I)("useAlphaFromDiffuseTexture")], Xp = [() => ({
            init(tt) {
              return void 0 === tt && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = tt), tt
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(tt) {
              this._useAlphaFromDiffuseTexture = tt
            }
          })], sp = [(0, Rt.I)("useEmissiveAsIllumination")], dp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], Wp = [(0, Rt.I)("linkEmissiveWithDiffuse")], Pp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], gp = [(0, Rt.I)("useSpecularOverAlpha")], Fp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], np = [(0, Rt.I)("useReflectionOverAlpha")], vp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], Zp = [(0, Rt.I)("disableLighting")], yp = [(0, Rt.g)("_markAllSubMeshesAsLightsDirty")], Np = [(0, Rt.I)("useObjectSpaceNormalMap")], wp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], xp = [(0, Rt.I)("useParallax")], Hp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], Vp = [(0, Rt.I)("useParallaxOcclusion")], cp = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], zp = [(0, Rt.I)()], ap = [(0, Rt.I)("roughness")], Ep = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], Sp = [(0, Rt.I)()], Jp = [(0, Rt.I)()], th = [(0, Rt.I)()], ph = [(0, Rt.I)("useLightmapAsShadowmap")], hh = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], Lh = [(0, Rt.p)("diffuseFresnelParameters")], Rh = [(0, Rt.g)("_markAllSubMeshesAsFresnelDirty")], Ah = [(0, Rt.p)("opacityFresnelParameters")], bh = [(0, Rt.g)("_markAllSubMeshesAsFresnelAndMiscDirty")], Uh = [(0, Rt.p)("reflectionFresnelParameters")], Gh = [(0, Rt.g)("_markAllSubMeshesAsFresnelDirty")], eh = [(0, Rt.p)("refractionFresnelParameters")], kh = [(0, Rt.g)("_markAllSubMeshesAsFresnelDirty")], mh = [(0, Rt.p)("emissiveFresnelParameters")], Th = [(0, Rt.g)("_markAllSubMeshesAsFresnelDirty")], Oh = [(0, Rt.I)("useReflectionFresnelFromSpecular")], rh = [(0, Rt.g)("_markAllSubMeshesAsFresnelDirty")], fh = [(0, Rt.I)("useGlossinessFromSpecularMapAlpha")], Kh = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], ih = [(0, Rt.I)("maxSimultaneousLights")], qh = [(0, Rt.g)("_markAllSubMeshesAsLightsDirty")], oh = [(0, Rt.I)("invertNormalMapX")], Ih = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], Qh = [(0, Rt.I)("invertNormalMapY")], Yh = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], Bh = [(0, Rt.I)("twoSidedLighting")], Dh = [(0, Rt.g)("_markAllSubMeshesAsTexturesDirty")], Mh = [(0, Rt.I)("applyDecalMapAfterDetailMap")], Ch = [(0, Rt.g)("_markAllSubMeshesAsMiscDirty")], (0, Lt.h)(tt, null, bp, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "diffuseTexture" in tt,
              get: tt => tt.diffuseTexture,
              set: (tt, pt) => {
                tt.diffuseTexture = pt
              }
            },
            metadata: pt
          }, sh, dh), (0, Lt.h)(tt, null, Gp, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "ambientTexture" in tt,
              get: tt => tt.ambientTexture,
              set: (tt, pt) => {
                tt.ambientTexture = pt
              }
            },
            metadata: pt
          }, Ph, gh), (0, Lt.h)(tt, null, kp, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "opacityTexture" in tt,
              get: tt => tt.opacityTexture,
              set: (tt, pt) => {
                tt.opacityTexture = pt
              }
            },
            metadata: pt
          }, vh, Zh), (0, Lt.h)(tt, null, Tp, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "reflectionTexture" in tt,
              get: tt => tt.reflectionTexture,
              set: (tt, pt) => {
                tt.reflectionTexture = pt
              }
            },
            metadata: pt
          }, wh, xh), (0, Lt.h)(tt, null, rp, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "emissiveTexture" in tt,
              get: tt => tt.emissiveTexture,
              set: (tt, pt) => {
                tt.emissiveTexture = pt
              }
            },
            metadata: pt
          }, ch, zh), (0, Lt.h)(tt, null, Kp, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularTexture" in tt,
              get: tt => tt.specularTexture,
              set: (tt, pt) => {
                tt.specularTexture = pt
              }
            },
            metadata: pt
          }, Sh, Jh), (0, Lt.h)(tt, null, qp, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "bumpTexture" in tt,
              get: tt => tt.bumpTexture,
              set: (tt, pt) => {
                tt.bumpTexture = pt
              }
            },
            metadata: pt
          }, hL, LL), (0, Lt.h)(tt, null, Ip, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "lightmapTexture" in tt,
              get: tt => tt.lightmapTexture,
              set: (tt, pt) => {
                tt.lightmapTexture = pt
              }
            },
            metadata: pt
          }, bL, UL), (0, Lt.h)(tt, null, Yp, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "refractionTexture" in tt,
              get: tt => tt.refractionTexture,
              set: (tt, pt) => {
                tt.refractionTexture = pt
              }
            },
            metadata: pt
          }, kL, mL), (0, Lt.h)(tt, null, Xp, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "useAlphaFromDiffuseTexture" in tt,
              get: tt => tt.useAlphaFromDiffuseTexture,
              set: (tt, pt) => {
                tt.useAlphaFromDiffuseTexture = pt
              }
            },
            metadata: pt
          }, DL, ML), (0, Lt.h)(tt, null, dp, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: tt => "useEmissiveAsIllumination" in tt,
              get: tt => tt.useEmissiveAsIllumination,
              set: (tt, pt) => {
                tt.useEmissiveAsIllumination = pt
              }
            },
            metadata: pt
          }, lL, XL), (0, Lt.h)(tt, null, Pp, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: tt => "linkEmissiveWithDiffuse" in tt,
              get: tt => tt.linkEmissiveWithDiffuse,
              set: (tt, pt) => {
                tt.linkEmissiveWithDiffuse = pt
              }
            },
            metadata: pt
          }, WL, uL), (0, Lt.h)(tt, null, Fp, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "useSpecularOverAlpha" in tt,
              get: tt => tt.useSpecularOverAlpha,
              set: (tt, pt) => {
                tt.useSpecularOverAlpha = pt
              }
            },
            metadata: pt
          }, FL, nL), (0, Lt.h)(tt, null, vp, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "useReflectionOverAlpha" in tt,
              get: tt => tt.useReflectionOverAlpha,
              set: (tt, pt) => {
                tt.useReflectionOverAlpha = pt
              }
            },
            metadata: pt
          }, yL, NL), (0, Lt.h)(tt, null, yp, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: tt => "disableLighting" in tt,
              get: tt => tt.disableLighting,
              set: (tt, pt) => {
                tt.disableLighting = pt
              }
            },
            metadata: pt
          }, HL, VL), (0, Lt.h)(tt, null, wp, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: tt => "useObjectSpaceNormalMap" in tt,
              get: tt => tt.useObjectSpaceNormalMap,
              set: (tt, pt) => {
                tt.useObjectSpaceNormalMap = pt
              }
            },
            metadata: pt
          }, aL, EL), (0, Lt.h)(tt, null, Hp, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: tt => "useParallax" in tt,
              get: tt => tt.useParallax,
              set: (tt, pt) => {
                tt.useParallax = pt
              }
            },
            metadata: pt
          }, tR, pR), (0, Lt.h)(tt, null, cp, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: tt => "useParallaxOcclusion" in tt,
              get: tt => tt.useParallaxOcclusion,
              set: (tt, pt) => {
                tt.useParallaxOcclusion = pt
              }
            },
            metadata: pt
          }, RR, AR), (0, Lt.h)(tt, null, Ep, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: tt => "roughness" in tt,
              get: tt => tt.roughness,
              set: (tt, pt) => {
                tt.roughness = pt
              }
            },
            metadata: pt
          }, kR, mR), (0, Lt.h)(tt, null, hh, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: tt => "useLightmapAsShadowmap" in tt,
              get: tt => tt.useLightmapAsShadowmap,
              set: (tt, pt) => {
                tt.useLightmapAsShadowmap = pt
              }
            },
            metadata: pt
          }, IR, QR), (0, Lt.h)(tt, null, Rh, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "diffuseFresnelParameters" in tt,
              get: tt => tt.diffuseFresnelParameters,
              set: (tt, pt) => {
                tt.diffuseFresnelParameters = pt
              }
            },
            metadata: pt
          }, DR, MR), (0, Lt.h)(tt, null, bh, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "opacityFresnelParameters" in tt,
              get: tt => tt.opacityFresnelParameters,
              set: (tt, pt) => {
                tt.opacityFresnelParameters = pt
              }
            },
            metadata: pt
          }, lR, XR), (0, Lt.h)(tt, null, Gh, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "reflectionFresnelParameters" in tt,
              get: tt => tt.reflectionFresnelParameters,
              set: (tt, pt) => {
                tt.reflectionFresnelParameters = pt
              }
            },
            metadata: pt
          }, WR, uR), (0, Lt.h)(tt, null, kh, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "refractionFresnelParameters" in tt,
              get: tt => tt.refractionFresnelParameters,
              set: (tt, pt) => {
                tt.refractionFresnelParameters = pt
              }
            },
            metadata: pt
          }, FR, nR), (0, Lt.h)(tt, null, Th, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "emissiveFresnelParameters" in tt,
              get: tt => tt.emissiveFresnelParameters,
              set: (tt, pt) => {
                tt.emissiveFresnelParameters = pt
              }
            },
            metadata: pt
          }, yR, NR), (0, Lt.h)(tt, null, rh, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: tt => "useReflectionFresnelFromSpecular" in tt,
              get: tt => tt.useReflectionFresnelFromSpecular,
              set: (tt, pt) => {
                tt.useReflectionFresnelFromSpecular = pt
              }
            },
            metadata: pt
          }, HR, VR), (0, Lt.h)(tt, null, Kh, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "useGlossinessFromSpecularMapAlpha" in tt,
              get: tt => tt.useGlossinessFromSpecularMapAlpha,
              set: (tt, pt) => {
                tt.useGlossinessFromSpecularMapAlpha = pt
              }
            },
            metadata: pt
          }, aR, ER), (0, Lt.h)(tt, null, qh, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: tt => "maxSimultaneousLights" in tt,
              get: tt => tt.maxSimultaneousLights,
              set: (tt, pt) => {
                tt.maxSimultaneousLights = pt
              }
            },
            metadata: pt
          }, tA, pA), (0, Lt.h)(tt, null, Ih, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: tt => "invertNormalMapX" in tt,
              get: tt => tt.invertNormalMapX,
              set: (tt, pt) => {
                tt.invertNormalMapX = pt
              }
            },
            metadata: pt
          }, RA, AA), (0, Lt.h)(tt, null, Yh, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: tt => "invertNormalMapY" in tt,
              get: tt => tt.invertNormalMapY,
              set: (tt, pt) => {
                tt.invertNormalMapY = pt
              }
            },
            metadata: pt
          }, GA, eA), (0, Lt.h)(tt, null, Dh, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: tt => "twoSidedLighting" in tt,
              get: tt => tt.twoSidedLighting,
              set: (tt, pt) => {
                tt.twoSidedLighting = pt
              }
            },
            metadata: pt
          }, TA, OA), (0, Lt.h)(tt, null, Ch, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: tt => "applyDecalMapAfterDetailMap" in tt,
              get: tt => tt.applyDecalMapAfterDetailMap,
              set: (tt, pt) => {
                tt.applyDecalMapAfterDetailMap = pt
              }
            },
            metadata: pt
          }, KA, iA), (0, Lt.h)(null, null, Ap, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_diffuseTexture" in tt,
              get: tt => tt._diffuseTexture,
              set: (tt, pt) => {
                tt._diffuseTexture = pt
              }
            },
            metadata: pt
          }, lh, Xh), (0, Lt.h)(null, null, Up, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_ambientTexture" in tt,
              get: tt => tt._ambientTexture,
              set: (tt, pt) => {
                tt._ambientTexture = pt
              }
            },
            metadata: pt
          }, Wh, uh), (0, Lt.h)(null, null, ep, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_opacityTexture" in tt,
              get: tt => tt._opacityTexture,
              set: (tt, pt) => {
                tt._opacityTexture = pt
              }
            },
            metadata: pt
          }, Fh, nh), (0, Lt.h)(null, null, mp, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_reflectionTexture" in tt,
              get: tt => tt._reflectionTexture,
              set: (tt, pt) => {
                tt._reflectionTexture = pt
              }
            },
            metadata: pt
          }, yh, Nh), (0, Lt.h)(null, null, Op, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_emissiveTexture" in tt,
              get: tt => tt._emissiveTexture,
              set: (tt, pt) => {
                tt._emissiveTexture = pt
              }
            },
            metadata: pt
          }, Hh, Vh), (0, Lt.h)(null, null, fp, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_specularTexture" in tt,
              get: tt => tt._specularTexture,
              set: (tt, pt) => {
                tt._specularTexture = pt
              }
            },
            metadata: pt
          }, ah, Eh), (0, Lt.h)(null, null, ip, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_bumpTexture" in tt,
              get: tt => tt._bumpTexture,
              set: (tt, pt) => {
                tt._bumpTexture = pt
              }
            },
            metadata: pt
          }, tL, pL), (0, Lt.h)(null, null, op, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_lightmapTexture" in tt,
              get: tt => tt._lightmapTexture,
              set: (tt, pt) => {
                tt._lightmapTexture = pt
              }
            },
            metadata: pt
          }, RL, AL), (0, Lt.h)(null, null, Qp, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_refractionTexture" in tt,
              get: tt => tt._refractionTexture,
              set: (tt, pt) => {
                tt._refractionTexture = pt
              }
            },
            metadata: pt
          }, GL, eL), (0, Lt.h)(null, null, Bp, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "ambientColor" in tt,
              get: tt => tt.ambientColor,
              set: (tt, pt) => {
                tt.ambientColor = pt
              }
            },
            metadata: pt
          }, TL, OL), (0, Lt.h)(null, null, Dp, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "diffuseColor" in tt,
              get: tt => tt.diffuseColor,
              set: (tt, pt) => {
                tt.diffuseColor = pt
              }
            },
            metadata: pt
          }, rL, fL), (0, Lt.h)(null, null, Mp, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularColor" in tt,
              get: tt => tt.specularColor,
              set: (tt, pt) => {
                tt.specularColor = pt
              }
            },
            metadata: pt
          }, KL, iL), (0, Lt.h)(null, null, Cp, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "emissiveColor" in tt,
              get: tt => tt.emissiveColor,
              set: (tt, pt) => {
                tt.emissiveColor = pt
              }
            },
            metadata: pt
          }, qL, oL), (0, Lt.h)(null, null, jp, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularPower" in tt,
              get: tt => tt.specularPower,
              set: (tt, pt) => {
                tt.specularPower = pt
              }
            },
            metadata: pt
          }, IL, QL), (0, Lt.h)(null, null, lp, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useAlphaFromDiffuseTexture" in tt,
              get: tt => tt._useAlphaFromDiffuseTexture,
              set: (tt, pt) => {
                tt._useAlphaFromDiffuseTexture = pt
              }
            },
            metadata: pt
          }, YL, BL), (0, Lt.h)(null, null, sp, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useEmissiveAsIllumination" in tt,
              get: tt => tt._useEmissiveAsIllumination,
              set: (tt, pt) => {
                tt._useEmissiveAsIllumination = pt
              }
            },
            metadata: pt
          }, CL, jL), (0, Lt.h)(null, null, Wp, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: tt => "_linkEmissiveWithDiffuse" in tt,
              get: tt => tt._linkEmissiveWithDiffuse,
              set: (tt, pt) => {
                tt._linkEmissiveWithDiffuse = pt
              }
            },
            metadata: pt
          }, sL, dL), (0, Lt.h)(null, null, gp, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useSpecularOverAlpha" in tt,
              get: tt => tt._useSpecularOverAlpha,
              set: (tt, pt) => {
                tt._useSpecularOverAlpha = pt
              }
            },
            metadata: pt
          }, PL, gL), (0, Lt.h)(null, null, np, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useReflectionOverAlpha" in tt,
              get: tt => tt._useReflectionOverAlpha,
              set: (tt, pt) => {
                tt._useReflectionOverAlpha = pt
              }
            },
            metadata: pt
          }, vL, ZL), (0, Lt.h)(null, null, Zp, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: tt => "_disableLighting" in tt,
              get: tt => tt._disableLighting,
              set: (tt, pt) => {
                tt._disableLighting = pt
              }
            },
            metadata: pt
          }, wL, xL), (0, Lt.h)(null, null, Np, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useObjectSpaceNormalMap" in tt,
              get: tt => tt._useObjectSpaceNormalMap,
              set: (tt, pt) => {
                tt._useObjectSpaceNormalMap = pt
              }
            },
            metadata: pt
          }, cL, zL), (0, Lt.h)(null, null, xp, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useParallax" in tt,
              get: tt => tt._useParallax,
              set: (tt, pt) => {
                tt._useParallax = pt
              }
            },
            metadata: pt
          }, SL, JL), (0, Lt.h)(null, null, Vp, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useParallaxOcclusion" in tt,
              get: tt => tt._useParallaxOcclusion,
              set: (tt, pt) => {
                tt._useParallaxOcclusion = pt
              }
            },
            metadata: pt
          }, hR, LR), (0, Lt.h)(null, null, zp, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: tt => "parallaxScaleBias" in tt,
              get: tt => tt.parallaxScaleBias,
              set: (tt, pt) => {
                tt.parallaxScaleBias = pt
              }
            },
            metadata: pt
          }, bR, UR), (0, Lt.h)(null, null, ap, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: tt => "_roughness" in tt,
              get: tt => tt._roughness,
              set: (tt, pt) => {
                tt._roughness = pt
              }
            },
            metadata: pt
          }, GR, eR), (0, Lt.h)(null, null, Sp, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: tt => "indexOfRefraction" in tt,
              get: tt => tt.indexOfRefraction,
              set: (tt, pt) => {
                tt.indexOfRefraction = pt
              }
            },
            metadata: pt
          }, TR, OR), (0, Lt.h)(null, null, Jp, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: tt => "invertRefractionY" in tt,
              get: tt => tt.invertRefractionY,
              set: (tt, pt) => {
                tt.invertRefractionY = pt
              }
            },
            metadata: pt
          }, rR, fR), (0, Lt.h)(null, null, th, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: tt => "alphaCutOff" in tt,
              get: tt => tt.alphaCutOff,
              set: (tt, pt) => {
                tt.alphaCutOff = pt
              }
            },
            metadata: pt
          }, KR, iR), (0, Lt.h)(null, null, ph, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useLightmapAsShadowmap" in tt,
              get: tt => tt._useLightmapAsShadowmap,
              set: (tt, pt) => {
                tt._useLightmapAsShadowmap = pt
              }
            },
            metadata: pt
          }, qR, oR), (0, Lt.h)(null, null, Lh, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "_diffuseFresnelParameters" in tt,
              get: tt => tt._diffuseFresnelParameters,
              set: (tt, pt) => {
                tt._diffuseFresnelParameters = pt
              }
            },
            metadata: pt
          }, YR, BR), (0, Lt.h)(null, null, Ah, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "_opacityFresnelParameters" in tt,
              get: tt => tt._opacityFresnelParameters,
              set: (tt, pt) => {
                tt._opacityFresnelParameters = pt
              }
            },
            metadata: pt
          }, CR, jR), (0, Lt.h)(null, null, Uh, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "_reflectionFresnelParameters" in tt,
              get: tt => tt._reflectionFresnelParameters,
              set: (tt, pt) => {
                tt._reflectionFresnelParameters = pt
              }
            },
            metadata: pt
          }, sR, dR), (0, Lt.h)(null, null, eh, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "_refractionFresnelParameters" in tt,
              get: tt => tt._refractionFresnelParameters,
              set: (tt, pt) => {
                tt._refractionFresnelParameters = pt
              }
            },
            metadata: pt
          }, PR, gR), (0, Lt.h)(null, null, mh, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "_emissiveFresnelParameters" in tt,
              get: tt => tt._emissiveFresnelParameters,
              set: (tt, pt) => {
                tt._emissiveFresnelParameters = pt
              }
            },
            metadata: pt
          }, vR, ZR), (0, Lt.h)(null, null, Oh, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useReflectionFresnelFromSpecular" in tt,
              get: tt => tt._useReflectionFresnelFromSpecular,
              set: (tt, pt) => {
                tt._useReflectionFresnelFromSpecular = pt
              }
            },
            metadata: pt
          }, wR, xR), (0, Lt.h)(null, null, fh, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useGlossinessFromSpecularMapAlpha" in tt,
              get: tt => tt._useGlossinessFromSpecularMapAlpha,
              set: (tt, pt) => {
                tt._useGlossinessFromSpecularMapAlpha = pt
              }
            },
            metadata: pt
          }, cR, zR), (0, Lt.h)(null, null, ih, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: tt => "_maxSimultaneousLights" in tt,
              get: tt => tt._maxSimultaneousLights,
              set: (tt, pt) => {
                tt._maxSimultaneousLights = pt
              }
            },
            metadata: pt
          }, SR, JR), (0, Lt.h)(null, null, oh, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: tt => "_invertNormalMapX" in tt,
              get: tt => tt._invertNormalMapX,
              set: (tt, pt) => {
                tt._invertNormalMapX = pt
              }
            },
            metadata: pt
          }, hA, LA), (0, Lt.h)(null, null, Qh, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: tt => "_invertNormalMapY" in tt,
              get: tt => tt._invertNormalMapY,
              set: (tt, pt) => {
                tt._invertNormalMapY = pt
              }
            },
            metadata: pt
          }, bA, UA), (0, Lt.h)(null, null, Bh, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: tt => "_twoSidedLighting" in tt,
              get: tt => tt._twoSidedLighting,
              set: (tt, pt) => {
                tt._twoSidedLighting = pt
              }
            },
            metadata: pt
          }, kA, mA), (0, Lt.h)(null, null, Mh, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: tt => "_applyDecalMapAfterDetailMap" in tt,
              get: tt => tt._applyDecalMapAfterDetailMap,
              set: (tt, pt) => {
                tt._applyDecalMapAfterDetailMap = pt
              }
            },
            metadata: pt
          }, rA, fA), pt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pt
          })
        })(), tt.ForceGLSL = !1, tt._ShaderLoader = new Yt.e((() => [Promise.all([ht.e(683), ht.e(682)]).then((() => ht(58035))), Promise.all([ht.e(688), ht.e(684), ht.e(697), ht.e(687)]).then((() => ht(58217)))]), (() => [Promise.all([ht.e(704), ht.e(699)]).then((() => ht(58371))), Promise.all([ht.e(705), ht.e(715), ht.e(701)]).then((() => ht(58561)))])), tt
      })(),
      Pt = !1;

    function gt() {
      Pt || (Pt = !0, (0, mt.g)(), (0, jt.e)("BABYLON.StandardMaterial", ut), bt.g.DefaultMaterialFactory = tt => new ut("default material", tt))
    }
    Object.getOwnPropertyDescriptor(ut.prototype, "decalMap") || Object.defineProperty(ut.prototype, "decalMap", (0, lt.g)("StandardMaterial", "decalMap"))
  },
  45217: (tt, pt, ht) => {
    function Lt(tt) {
      return class extends tt {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    ht.d(pt, {
      d: () => Lt
    })
  },
  45211: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt
    });
    class Lt {
      constructor(tt, pt) {
        this._webGL = {
          load: tt,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: pt,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(tt) {
        const pt = 1 === tt ? this._webGPU : this._webGL;
        return pt.loaded ? void 0 : async () => {
          await this._loadAsync(pt)
        }
      }
      async _loadAsync(tt) {
        if (tt.loaded) return;
        let pt = tt.loadPromise;
        const ht = null === pt;
        ht && (pt = Promise.all(tt.load()), tt.loadPromise = pt);
        let Lt = !1;
        try {
          await pt, Lt = !0
        } finally {
          ht && this._completeLoad(tt, Lt)
        }
      }
      _completeLoad(tt, pt) {
        tt.loaded = pt, tt.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);