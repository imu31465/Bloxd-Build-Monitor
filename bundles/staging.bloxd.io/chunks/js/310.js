export const id = 310;
export const ids = [310];
export const modules = {
  43175: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr
    });
    var pr = tr(42787);

    function sr(rr) {
      return class extends rr {
        constructor() {
          super(...arguments);
          const rr = new.target;
          if (!rr[Symbol.metadata]) {
            const Lr = Object.getPrototypeOf(rr)?.[Symbol.metadata];
            rr[Symbol.metadata] = Lr ? Object.create(Lr) : {}
          }
          const Lr = (0, pr.d)(rr[Symbol.metadata]);
          Lr._imageProcessingConfiguration || (Lr._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(rr) {
          this._attachImageProcessingConfiguration(rr), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(rr) {
          rr !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !rr && this.rM ? this._imageProcessingConfiguration = this.rM().imageProcessingConfiguration : rr && (this._imageProcessingConfiguration = rr), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(rr) {
          this.imageProcessingConfiguration.colorCurvesEnabled = rr
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(rr) {
          this.imageProcessingConfiguration.colorGradingEnabled = rr
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(rr) {
          this._imageProcessingConfiguration.toneMappingEnabled = rr
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(rr) {
          this._imageProcessingConfiguration.exposure = rr
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(rr) {
          this._imageProcessingConfiguration.contrast = rr
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(rr) {
          this._imageProcessingConfiguration.colorGradingTexture = rr
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(rr) {
          this._imageProcessingConfiguration.colorCurves = rr
        }
      }
    }
  },
  43063: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      f: () => sr
    });
    var pr = tr(43068);

    function sr(rr) {
      return class extends rr {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class Kr extends pr.b {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  43138: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Nr
    });
    var pr = tr(42778),
      sr = tr(43077),
      Kr = tr(42784),
      Cr = tr(43126),
      br = tr(43068),
      kr = tr(43147),
      Sr = tr(43108);
    class Rr extends br.b {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let Nr = (() => {
      var rr, Lr, tr, br;
      let Nr, yr, qr, Br, ar, er, Zr = kr.c,
        vr = [],
        wr = [],
        xr = [],
        jr = [],
        gr = [],
        cr = [],
        lr = [],
        fr = [],
        ur = [],
        Hr = [],
        Er = [],
        Yr = [];
      return rr = class extends Zr {
        get texture() {
          return (0, pr.c)(this, Lr, "f")
        }
        set texture(rr) {
          (0, pr.g)(this, Lr, rr, "f")
        }
        get normalBlendMethod() {
          return (0, pr.c)(this, tr, "f")
        }
        set normalBlendMethod(rr) {
          (0, pr.g)(this, tr, rr, "f")
        }
        get isEnabled() {
          return (0, pr.c)(this, br, "f")
        }
        set isEnabled(rr) {
          (0, pr.g)(this, br, rr, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(rr) {
          let Kr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(rr, "DetailMap", 140, new Rr, Kr), this._texture = null, Lr.set(this, (0, pr.j)(this, vr, void 0)), this.diffuseBlendLevel = ((0, pr.j)(this, wr), (0, pr.j)(this, xr, 1)), this.roughnessBlendLevel = ((0, pr.j)(this, jr), (0, pr.j)(this, gr, 1)), this.bumpLevel = ((0, pr.j)(this, cr), (0, pr.j)(this, lr, 1)), this._normalBlendMethod = ((0, pr.j)(this, fr), sr.c.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), tr.set(this, (0, pr.j)(this, ur, void 0)), this._isEnabled = ((0, pr.j)(this, Hr), !1), br.set(this, (0, pr.j)(this, Er, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, pr.j)(this, Yr), this._internalMarkAllSubMeshesAsTexturesDirty = rr._dirtyCallbacks[1]
        }
        isReadyForSubMesh(rr, Lr, tr) {
          return !this._isEnabled || !(rr._areTexturesDirty && Lr.texturesEnabled && tr.getCaps().standardDerivatives && this._texture && Cr.b.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(rr, Lr) {
          if (this._isEnabled) {
            rr.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const tr = Lr.zB();
            rr._areTexturesDirty && (tr.getCaps().standardDerivatives && this._texture && Cr.b.DetailTextureEnabled && this._isEnabled ? ((0, Sr.$)(this._texture, rr, "DETAIL"), rr.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : rr.DETAIL = !1)
          } else rr.DETAIL = !1
        }
        bindForSubMesh(rr, Lr) {
          if (!this._isEnabled) return;
          const tr = this._material.isFrozen;
          rr.useUbo && tr && rr.isSync || this._texture && Cr.b.DetailTextureEnabled && (rr.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, Sr.z)(this._texture, rr, "detail")), Lr.texturesEnabled && this._texture && Cr.b.DetailTextureEnabled && rr.setTexture("detailSampler", this._texture)
        }
        hasTexture(rr) {
          return this._texture === rr
        }
        getActiveTextures(rr) {
          this._texture && rr.push(this._texture)
        }
        getAnimatables(rr) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && rr.push(this._texture)
        }
        dispose(rr) {
          rr && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(rr) {
          rr.push("detailSampler")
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
      }, Lr = new WeakMap, tr = new WeakMap, br = new WeakMap, (() => {
        const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Zr[Symbol.metadata] ?? null) : void 0;
        Nr = [(0, Kr.H)("detailTexture"), (0, Kr.h)("_markAllSubMeshesAsTexturesDirty")], yr = [(0, Kr.T)()], qr = [(0, Kr.T)()], Br = [(0, Kr.T)()], ar = [(0, Kr.T)(), (0, Kr.h)("_markAllSubMeshesAsTexturesDirty")], er = [(0, Kr.T)(), (0, Kr.h)("_markAllSubMeshesAsTexturesDirty")], (0, pr.h)(rr, null, Nr, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: rr => "texture" in rr,
            get: rr => rr.texture,
            set: (rr, Lr) => {
              rr.texture = Lr
            }
          },
          metadata: Lr
        }, vr, wr), (0, pr.h)(rr, null, ar, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: rr => "normalBlendMethod" in rr,
            get: rr => rr.normalBlendMethod,
            set: (rr, Lr) => {
              rr.normalBlendMethod = Lr
            }
          },
          metadata: Lr
        }, ur, Hr), (0, pr.h)(rr, null, er, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "isEnabled" in rr,
            get: rr => rr.isEnabled,
            set: (rr, Lr) => {
              rr.isEnabled = Lr
            }
          },
          metadata: Lr
        }, Er, Yr), (0, pr.h)(null, null, yr, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: rr => "diffuseBlendLevel" in rr,
            get: rr => rr.diffuseBlendLevel,
            set: (rr, Lr) => {
              rr.diffuseBlendLevel = Lr
            }
          },
          metadata: Lr
        }, xr, jr), (0, pr.h)(null, null, qr, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: rr => "roughnessBlendLevel" in rr,
            get: rr => rr.roughnessBlendLevel,
            set: (rr, Lr) => {
              rr.roughnessBlendLevel = Lr
            }
          },
          metadata: Lr
        }, gr, cr), (0, pr.h)(null, null, Br, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: rr => "bumpLevel" in rr,
            get: rr => rr.bumpLevel,
            set: (rr, Lr) => {
              rr.bumpLevel = Lr
            }
          },
          metadata: Lr
        }, lr, fr), Lr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lr
        })
      })(), rr
    })()
  },
  43068: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      constructor(rr) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = rr, rr)
          for (const Lr in rr) Object.prototype.hasOwnProperty.call(rr, Lr) && this._setDefaultValue(Lr)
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
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || rr, this._isDirty = !0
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
        for (const rr of Object.keys(this)) "_" !== rr[0] && this._keys.push(rr);
        if (this._externalProperties)
          for (const rr in this._externalProperties) - 1 === this._keys.indexOf(rr) && this._keys.push(rr)
      }
      isEqual(rr) {
        if (this._keys.length !== rr._keys.length) return !1;
        for (let Lr = 0; Lr < this._keys.length; Lr++) {
          const tr = this._keys[Lr];
          if (this[tr] !== rr[tr]) return !1
        }
        return !0
      }
      cloneTo(rr) {
        this._keys.length !== rr._keys.length && (rr._keys = this._keys.slice(0));
        for (let Lr = 0; Lr < this._keys.length; Lr++) {
          const tr = this._keys[Lr];
          rr[tr] = this[tr]
        }
      }
      reset() {
        for (const rr of this._keys) this._setDefaultValue(rr)
      }
      _setDefaultValue(rr) {
        const Lr = this._externalProperties?.[rr]?.type ?? typeof this[rr],
          tr = this._externalProperties?.[rr]?.default;
        switch (Lr) {
          case "number":
            this[rr] = tr ?? 0;
            break;
          case "string":
            this[rr] = tr ?? "";
            break;
          default:
            this[rr] = tr ?? !1
        }
      }
      toString() {
        let rr = "";
        for (let Lr = 0; Lr < this._keys.length; Lr++) {
          const tr = this._keys[Lr],
            pr = this[tr];
          switch (typeof pr) {
            case "number":
            case "string":
              rr += "#define " + tr + " " + pr + "\n";
              break;
            default:
              pr && (rr += "#define " + tr + "\n")
          }
        }
        return rr
      }
    }
  },
  43163: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      g: () => Cr,
      k: () => Kr
    });
    var pr, sr = tr(39282);

    function Kr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const pr = Lr(rr);
      if (!Number.isInteger(pr) || pr < 0 || pr > tr) throw new Error(`Invalid geometry object ID ${pr} for mesh "${rr.name}". Object IDs must be integers between 0 and 0x${tr.toString(16).toUpperCase()}.`);
      return pr
    }

    function Cr(rr, Lr) {
      const tr = Lr(rr);
      if (!Number.isInteger(tr) || tr < 0 || tr > 255 || 0 !== tr && 0 === (63 & tr)) throw new Error(`Invalid geometry mesh-blending tag ${tr} for mesh "${rr.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return tr
    }! function(rr) {
      rr[rr.Zero = 0] = "Zero", rr[rr.One = 1] = "One", rr[rr.MaxViewZ = 2] = "MaxViewZ", rr[rr.NoClear = 3] = "NoClear"
    }(pr || (pr = {}));
    class br {
      static CreateConfiguration(rr) {
        return br._Configurations[rr] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: sr.c.Zero(),
          currentViewProjection: sr.c.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, br._Configurations[rr]
      }
      static DeleteConfiguration(rr) {
        delete br._Configurations[rr]
      }
      static GetConfiguration(rr) {
        return br._Configurations[rr]
      }
      static _PrepareConfiguration(rr, Lr, tr) {
        const pr = br._Configurations[rr];
        pr._attachments = Lr, pr._colorAttachments = tr, pr._mrtCount = Lr.length;
        let sr = "#define PREPASS\n";
        for (const Kr of br.GeometryTextureDescriptions) {
          const rr = pr.defines[Kr.defineIndex];
          void 0 !== rr && (sr += `#define ${Kr.define}\n#define ${Kr.defineIndex} ${rr}\n`)
        }
        pr.objectIdIsRedFormat && (sr += "#define PREPASS_OBJECT_ID_R8\n"), pr._defines = sr + `#define SCENE_MRT_COUNT ${Lr.length}\n`
      }
      static _PrepareStringDefines(rr, Lr) {
        const tr = br._Configurations[rr];
        return !!tr?._defines && (Lr.push(tr._defines), !0)
      }
      static _BindAttachmentsForEffect(rr, Lr) {
        const tr = br._Configurations[rr.currentRenderPassId];
        return !tr?._attachments || (rr.bindAttachments(Lr._multiTarget ? tr._attachments : tr._colorAttachments), Lr._multiTarget || void 0 !== tr.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(rr) {
        const Lr = br._Configurations[rr.currentRenderPassId];
        Lr?._colorAttachments && rr.bindAttachments(Lr._colorAttachments)
      }
      static _BindColorAttachments(rr) {
        const Lr = br._Configurations[rr.currentRenderPassId];
        return !Lr?._colorAttachments || (rr.bindAttachments(Lr._colorAttachments), void 0 !== Lr.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(rr) {
        const Lr = br._Configurations[rr.currentRenderPassId];
        return !Lr?._colorAttachments || void 0 !== Lr.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(rr, Lr) {
        const tr = br._Configurations[rr.currentRenderPassId];
        if (!tr) return;
        const pr = rr.getAlphaMode(),
          sr = void 0 === tr.defines.PREPASS_COLOR_INDEX || 2 === pr || 1 === pr || 17 === pr;
        Lr.setFloat("geometryZeroAlphaDiscard", sr ? 1 : 0)
      }
      static AddUniformsAndSamplers(rr, Lr) {
        rr.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(rr, Lr) {
        for (const tr of Lr)
          if (tr.hY)
            for (const Lr of tr.hY) Lr._removeDrawWrapper(rr)
      }
      static PrepareDefines(rr, Lr, tr) {
        if (!tr._arePrePassDirty) return;
        const pr = br._Configurations[rr];
        if (!pr) return;
        tr.PREPASS = !0;
        let sr = 0;
        for (let Kr = 0; Kr < br.GeometryTextureDescriptions.length; Kr++) {
          const rr = br.GeometryTextureDescriptions[Kr],
            Lr = rr.define,
            Cr = rr.defineIndex,
            kr = pr.defines[Cr];
          void 0 !== kr ? (tr[Lr] = !0, tr[Cr] = kr, sr++) : (tr[Lr] = !1, delete tr[Cr])
        }
        tr.PREPASS_OBJECT_ID_R8 = pr.objectIdIsRedFormat, tr.SCENE_MRT_COUNT = pr._mrtCount ?? sr, tr.BONES_VELOCITY_ENABLED = Lr.useBones && Lr.computeBonesUsingShaders && Lr.skeleton && !Lr.skeleton.isUsingTextureForMatrices && -1 === pr.excludedSkinnedMesh.indexOf(Lr)
      }
      static Bind(rr, Lr, tr, pr, sr) {
        const kr = br._Configurations[rr];
        if (!kr) return;
        const Sr = tr.rM(),
          Rr = Sr.zB();
        if (kr.reverseCulling && Rr.setStateCullFaceType(Sr._mirroredCameraPosition ? sr.cullBackFaces : !sr.cullBackFaces), void 0 !== kr.defines.PREPASS_OBJECT_ID_INDEX) {
          const rr = kr.objectIdIsRedFormat ? 255 : 16777215;
          let pr = tr.uniqueId;
          if (kr.objectIdProvider) pr = Kr(tr, kr.objectIdProvider, rr);
          else if (pr > rr) throw new Error(`Invalid geometry object ID ${pr} for mesh "${tr.name}". Object IDs must be integers between 0 and 0x${rr.toString(16).toUpperCase()}.`);
          Lr.setFloat("objectId", pr)
        }
        if (void 0 !== kr.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const rr = kr.meshBlendTagProvider ? Cr(tr, kr.meshBlendTagProvider) : tr.meshBlendingTag;
          Lr.setInt("meshBlendTag", rr)
        }
        if (void 0 !== kr.defines.PREPASS_VELOCITY_INDEX || void 0 !== kr.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const rr = kr._currentWorldMatrices ?? (kr._currentWorldMatrices = {}),
            sr = kr._worldMatrixFrameIds ?? (kr._worldMatrixFrameIds = {});
          if (rr[tr.uniqueId] || (rr[tr.uniqueId] = pr.clone(), kr.previousWorldMatrices[tr.uniqueId] = pr.clone()), sr[tr.uniqueId] !== Rr.frameId && (kr.previousWorldMatrices[tr.uniqueId].gJ(rr[tr.uniqueId]), sr[tr.uniqueId] = Rr.frameId), rr[tr.uniqueId].gJ(pr), -1 === kr.lastUpdateFrameId ? (kr.lastUpdateFrameId = Rr.frameId, kr.previousViewProjection.gJ(Sr.getTransformMatrix()), kr.currentViewProjection.gJ(Sr.getTransformMatrix())) : kr.currentViewProjection.updateFlag !== Sr.getTransformMatrix().updateFlag ? (kr.lastUpdateFrameId = Rr.frameId, kr.previousViewProjection.gJ(kr.currentViewProjection), kr.currentViewProjection.gJ(Sr.getTransformMatrix())) : kr.lastUpdateFrameId !== Rr.frameId && (kr.lastUpdateFrameId = Rr.frameId, kr.previousViewProjection.gJ(kr.currentViewProjection)), Lr.setMatrix("previousWorld", kr.previousWorldMatrices[tr.uniqueId]), Lr.setMatrix("previousViewProjection", kr.previousViewProjection), tr.useBones && tr.computeBonesUsingShaders && tr.skeleton) {
            const rr = tr.skeleton;
            if (!rr.isUsingTextureForMatrices || -1 === Lr.getUniformIndex("boneTextureInfo")) {
              const pr = rr.getTransformMatrices(tr);
              pr && (kr.previousBones[tr.uniqueId] || (kr.previousBones[tr.uniqueId] = pr.slice()), Lr.setMatrices("mPreviousBones", kr.previousBones[tr.uniqueId]), kr.previousBones[tr.uniqueId].set(pr))
            }
          }
        }
      }
    }
    br.GeometryTextureDescriptions = [{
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
    }], br._Configurations = {}
  },
  43147: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => yr,
      d: () => Br
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(42670),
      Cr = tr(42634);
    const br = new RegExp("^([gimus]+)!");
    class kr {
      constructor(rr) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = rr, this._scene = rr.rM(), this._engine = this._scene.zB()
      }
      _addPlugin(rr) {
        for (let pr = 0; pr < this._plugins.length; ++pr)
          if (this._plugins[pr].name === rr.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !rr.isCompatible(this._material.shaderLanguage)) throw `The plugin "${rr.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const Lr = rr.getClassName();
        kr._MaterialPluginClassToMainDefine[Lr] || (kr._MaterialPluginClassToMainDefine[Lr] = "MATERIALPLUGIN_" + ++kr._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (rr, Lr) => this._handlePluginEvent(rr, Lr), this._plugins.push(rr), this._plugins.sort(((rr, Lr) => rr.priority - Lr.priority)), this._codeInjectionPoints = {};
        const tr = {};
        tr[kr._MaterialPluginClassToMainDefine[Lr]] = {
          type: "boolean",
          default: !0
        };
        for (const pr of this._plugins) pr.collectDefines(tr), this._collectPointNames("vertex", pr.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", pr.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = tr, !0
      }
      _activatePlugin(rr) {
        -1 === this._activePlugins.indexOf(rr) && (this._activePlugins.push(rr), this._activePlugins.sort(((rr, Lr) => rr.priority - Lr.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), rr.registerForExtraEvents && (this._activePluginsForExtraEvents.push(rr), this._activePluginsForExtraEvents.sort(((rr, Lr) => rr.priority - Lr.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(rr) {
        for (let Lr = 0; Lr < this._plugins.length; ++Lr)
          if (this._plugins[Lr].name === rr) return this._plugins[Lr];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(rr) {
        let Lr = !0;
        for (const tr of this._activePlugins) Lr = Lr && tr.isReadyForSubMesh(rr.defines, this._scene, this._engine, rr.subMesh);
        rr.isReadyForSubMesh = Lr
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(rr) {
        for (const Lr of this._activePlugins) Lr.prepareDefinesBeforeAttributes(rr.defines, this._scene, rr.mesh)
      }
      _handlePluginEventPrepareDefines(rr) {
        for (const Lr of this._activePlugins) Lr.prepareDefines(rr.defines, this._scene, rr.mesh)
      }
      _handlePluginEventHardBindForSubMesh(rr) {
        for (const Lr of this._activePluginsForExtraEvents) Lr.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, rr.subMesh)
      }
      _handlePluginEventBindForSubMesh(rr) {
        for (const Lr of this._activePlugins) Lr.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, rr.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(rr) {
        let Lr = !1;
        for (const tr of this._activePluginsForExtraEvents)
          if (Lr = tr.hasRenderTargetTextures(), Lr) break;
        rr.hasRenderTargetTextures = Lr
      }
      _handlePluginEventFillRenderTargetTextures(rr) {
        for (const Lr of this._activePluginsForExtraEvents) Lr.fillRenderTargetTextures(rr.renderTargets)
      }
      _handlePluginEvent(rr, Lr) {
        switch (rr) {
          case 512: {
            const rr = Lr;
            for (const Lr of this._activePlugins) Lr.getActiveTextures(rr.activeTextures);
            break
          }
          case 256: {
            const rr = Lr;
            for (const Lr of this._activePlugins) Lr.getAnimatables(rr.animatables);
            break
          }
          case 1024: {
            const rr = Lr;
            let tr = !1;
            for (const Lr of this._activePlugins)
              if (tr = Lr.hasTexture(rr.texture), tr) break;
            rr.hasTexture = tr;
            break
          }
          case 2: {
            const rr = Lr;
            for (const Lr of this._plugins) Lr.dispose(rr.forceDisposeTextures);
            break
          }
          case 4:
            Lr.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const rr = Lr;
            for (const Lr of this._activePlugins) rr.fallbackRank = Lr.addFallbacks(rr.defines, rr.fallbacks, rr.fallbackRank), Lr.getAttributes(rr.attributes, this._scene, rr.mesh);
            this._uniformList.length > 0 && rr.uniforms.push(...this._uniformList), this._samplerList.length > 0 && rr.samplers.push(...this._samplerList), this._uboList.length > 0 && rr.uniformBuffersNames.push(...this._uboList), rr.customCode = this._injectCustomCode(rr, rr.customCode);
            break
          }
          case 8: {
            const rr = Lr;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const tr = 1 === this._material.shaderLanguage;
            for (const Lr of this._plugins) {
              const pr = Lr.getUniforms(this._material.shaderLanguage);
              if (pr) {
                if (pr.ubo)
                  for (const Lr of pr.ubo) {
                    if (Lr.size && Lr.type) {
                      const pr = Lr.arraySize ?? 0;
                      if (rr.ubo.addUniform(Lr.name, Lr.size, pr), tr) {
                        let rr;
                        switch (Lr.type) {
                          case "mat4":
                            rr = "mat4x4f";
                            break;
                          case "float":
                            rr = "f32";
                            break;
                          default:
                            rr = `${Lr.type}f`
                        }
                        this._uboDeclaration += pr > 0 ? `uniform ${Lr.name}: array<${rr}, ${pr}>;\n` : `uniform ${Lr.name}: ${rr};\n`
                      } else this._uboDeclaration += `${Lr.type} ${Lr.name}${pr>0?`[${pr}]`:""};\n`
                    }
                    this._uniformList.push(Lr.name)
                  }
                pr.vertex && (this._vertexDeclaration += pr.vertex + "\n"), pr.fragment && (this._fragmentDeclaration += pr.fragment + "\n"), pr.externalUniforms && this._uniformList.push(...pr.externalUniforms)
              }
              Lr.getSamplers(this._samplerList), Lr.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(rr, Lr) {
        if (Lr)
          for (const tr in Lr) this._codeInjectionPoints[rr] || (this._codeInjectionPoints[rr] = {}), this._codeInjectionPoints[rr][tr] = !0
      }
      _injectCustomCode(rr, Lr) {
        return (tr, pr) => {
          Lr && (pr = Lr(tr, pr)), this._uboDeclaration && (pr = pr.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (pr = pr.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (pr = pr.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const sr = this._codeInjectionPoints?.[tr];
          if (!sr) return pr;
          let kr = null;
          for (let Lr in sr) {
            let sr = "";
            for (const pr of this._activePlugins) {
              const br = this._material.shaderLanguage;
              let Sr = pr.getCustomCode(tr, br)?.[Lr];
              Sr && (pr.resolveIncludes && (null === kr && (kr = {
                defines: [],
                indexParameters: rr.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: Cr.b.GetShadersRepository(br),
                includesShadersStore: Cr.b.GetIncludesShadersStore(br),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                GKr: this._engine.GKr,
                processCodeAfterIncludes: void 0
              }), kr.isFragment = "fragment" === tr, (0, Kr.e)(Sr, kr, (rr => Sr = rr))), sr += Sr + "\n")
            }
            if (sr.length > 0)
              if ("!" === Lr.charAt(0)) {
                Lr = Lr.substring(1);
                let rr = "g";
                if ("!" === Lr.charAt(0)) rr = "", Lr = Lr.substring(1);
                else {
                  const tr = br.exec(Lr);
                  tr && tr.length >= 2 && (rr = tr[1], Lr = Lr.substring(rr.length + 1))
                }
                rr.indexOf("g") < 0 && (rr += "g");
                const tr = new RegExp(Lr, rr);
                let Kr = tr.exec(pr);
                for (; null !== Kr;) {
                  const {
                    index: rr
                  } = Kr, Lr = Sr(sr, Kr);
                  pr = pr.substring(0, rr) + Lr + pr.substring(rr + Kr[0].length), tr.lastIndex = rr + Lr.length, Kr = tr.exec(pr)
                }
              } else {
                const rr = "#define " + Lr;
                pr = pr.replace(rr, "\n" + sr + "\n" + rr)
              }
          }
          return pr
        }
      }
    }
    kr._MaterialPluginClassToMainDefine = {}, kr._MaterialPluginCounter = 0;

    function Sr(rr, Lr) {
      return rr.replace(/\$(\d+)/g, ((rr, tr) => {
        const pr = Number(tr);
        return pr < Lr.length ? Lr[pr] : ""
      }))
    }
    var Rr = tr(42797),
      Nr = tr(39332);
    let yr = (() => {
        var rr;
        let Lr, tr, Kr, Cr, br = [],
          Sr = [],
          Nr = [],
          yr = [],
          qr = [],
          Br = [],
          ar = [],
          er = [];
        return rr = class {
          isCompatible(rr) {
            return 0 === rr
          }
          _enable(rr) {
            rr && this._pluginManager._activatePlugin(this)
          }
          constructor(rr, Lr, tr, sr) {
            let Kr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              Cr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              Rr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, pr.j)(this, br, void 0), this.priority = ((0, pr.j)(this, Sr), (0, pr.j)(this, Nr, 500)), this.resolveIncludes = ((0, pr.j)(this, yr), (0, pr.j)(this, qr, !1)), this.registerForExtraEvents = ((0, pr.j)(this, Br), (0, pr.j)(this, ar, !1)), this.doNotSerialize = ((0, pr.j)(this, er), !1), this._material = rr, this.name = Lr, this.priority = tr, this.resolveIncludes = Rr, rr.pluginManager || (rr.pluginManager = new kr(rr), rr.pM.add((() => {
              rr.pluginManager = void 0
            }))), this._pluginDefineNames = sr, this._pluginManager = rr.pluginManager, Kr && this._pluginManager._addPlugin(this), Cr && this._enable(!0), this.markAllDefinesAsDirty = rr._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(rr, Lr, tr, pr) {
            return !0
          }
          hardBindForSubMesh(rr, Lr, tr, pr) {}
          bindForSubMesh(rr, Lr, tr, pr) {}
          dispose(rr) {}
          getCustomCode(rr) {
            return null
          }
          collectDefines(rr) {
            if (this._pluginDefineNames)
              for (const Lr of Object.keys(this._pluginDefineNames)) {
                if ("_" === Lr[0]) continue;
                const tr = typeof this._pluginDefineNames[Lr];
                rr[Lr] = {
                  type: "number" === tr ? "number" : "string" === tr ? "string" : "boolean" === tr ? "boolean" : "object",
                  default: this._pluginDefineNames[Lr]
                }
              }
          }
          prepareDefinesBeforeAttributes(rr, Lr, tr) {}
          prepareDefines(rr, Lr, tr) {}
          hasTexture(rr) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(rr) {}
          getActiveTextures(rr) {}
          getAnimatables(rr) {}
          addFallbacks(rr, Lr, tr) {
            return tr
          }
          getSamplers(rr) {}
          getAttributes(rr, Lr, tr) {}
          getUniformBuffersNames(rr) {}
          getUniforms() {
            return {}
          }
          copyTo(rr) {
            Rr.e.Clone((() => rr), this)
          }
          serialize() {
            return Rr.e.Serialize(this)
          }
          parse(rr, Lr, tr) {
            Rr.e.Parse((() => this), rr, Lr, tr)
          }
        }, (() => {
          const kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Kr = [(0, sr.T)()], Cr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: rr => "name" in rr,
              get: rr => rr.name,
              set: (rr, Lr) => {
                rr.name = Lr
              }
            },
            metadata: kr
          }, br, Sr), (0, pr.h)(null, null, tr, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: rr => "priority" in rr,
              get: rr => rr.priority,
              set: (rr, Lr) => {
                rr.priority = Lr
              }
            },
            metadata: kr
          }, Nr, yr), (0, pr.h)(null, null, Kr, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: rr => "resolveIncludes" in rr,
              get: rr => rr.resolveIncludes,
              set: (rr, Lr) => {
                rr.resolveIncludes = Lr
              }
            },
            metadata: kr
          }, qr, Br), (0, pr.h)(null, null, Cr, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: rr => "registerForExtraEvents" in rr,
              get: rr => rr.registerForExtraEvents,
              set: (rr, Lr) => {
                rr.registerForExtraEvents = Lr
              }
            },
            metadata: kr
          }, ar, er), kr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kr
          })
        })(), rr
      })(),
      qr = !1;

    function Br() {
      qr || (qr = !0, (0, Nr.h)("BABYLON.MaterialPluginBase", yr))
    }
  },
  43059: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(rr) {
        rr.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(rr) {}
      bindForSubMesh(rr, Lr, tr, pr, sr) {
        if (Lr.prePassRenderer && Lr.prePassRenderer.enabled && Lr.prePassRenderer.currentRTisSceneRT && (-1 !== Lr.prePassRenderer.getIndex(2) || -1 !== Lr.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[tr.uniqueId] || (this.previousWorldMatrices[tr.uniqueId] = pr.clone()), this.previousViewProjection || (this.previousViewProjection = Lr.getTransformMatrix().clone(), this.currentViewProjection = Lr.getTransformMatrix().clone());
          const sr = Lr.zB();
          this.currentViewProjection.updateFlag !== Lr.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = sr.frameId, this.previousViewProjection.gJ(this.currentViewProjection), this.currentViewProjection.gJ(Lr.getTransformMatrix())) : this._lastUpdateFrameId !== sr.frameId && (this._lastUpdateFrameId = sr.frameId, this.previousViewProjection.gJ(this.currentViewProjection)), rr.setMatrix("previousWorld", this.previousWorldMatrices[tr.uniqueId]), rr.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[tr.uniqueId] = pr.clone()
        }
      }
    }
  },
  43173: (rr, Lr, tr) => {
    function pr(rr) {
      return class extends rr {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  43050: (rr, Lr, tr) => {
    tr.d(Lr, {
      StandardMaterial: () => pr.f
    });
    var pr = tr(43056);
    (0, pr.c)()
  },
  43056: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Jr,
      f: () => Dr
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(42879),
      Cr = tr(42863),
      br = tr(39406),
      kr = tr(42911),
      Sr = tr(43059),
      Rr = tr(43063),
      Nr = tr(42884),
      yr = tr(43077),
      qr = tr(43068),
      Br = tr(43131),
      ar = tr(43126),
      er = tr(43135),
      Zr = tr(43138),
      vr = tr(43117),
      wr = tr(43152),
      xr = tr(43108),
      jr = tr(42797),
      gr = tr(43160),
      cr = tr(43163),
      lr = tr(43171),
      fr = tr(43173),
      ur = tr(43175),
      Hr = tr(39332),
      Er = tr(42666);
    const Yr = {
      effect: null,
      subMesh: null
    };
    class Fr extends((0, fr.c)((0, lr.c)(qr.b))) {}
    class ir extends((0, Rr.f)(Fr)) {
      constructor(rr) {
        super(rr), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class nr extends((0, ur.b)(Br.b)) {}
    let Dr = (() => {
        var rr, Lr, Rr, qr, lr, fr, ur, Hr, Er, Fr, Dr, Tr, Jr, Wr, Pr, or, Or, Ar, dr, Ir, Xr, Mr, hr, mr, Gr, Qr, Vr, zr, Ur, rL, LL, tL, pL;
        let sL, KL, CL, bL, kL, SL, RL, NL, yL, qL, BL, aL, eL, ZL, vL, wL, xL, jL, gL, cL, lL, fL, uL, HL, EL, YL, FL, iL, nL, DL, TL, JL, WL, PL, oL, OL, AL, dL, IL, XL, ML, hL, mL, GL, QL, VL, zL, UL, rt, Lt, tt, pt, st, Kt, Ct, bt, kt, St, Rt, Nt, yt, qt, Bt, et, Zt, vt, wt, xt, jt, gt, ct, lt, ft, ut = nr,
          Ht = [],
          Et = [],
          Yt = [],
          Ft = [],
          it = [],
          nt = [],
          Dt = [],
          Tt = [],
          Jt = [],
          Wt = [],
          Pt = [],
          ot = [],
          Ot = [],
          At = [],
          dt = [],
          It = [],
          Xt = [],
          Mt = [],
          ht = [],
          mt = [],
          Gt = [],
          Qt = [],
          Vt = [],
          zt = [],
          Ut = [],
          rp = [],
          Lp = [],
          tp = [],
          pp = [],
          sp = [],
          Kp = [],
          Cp = [],
          bp = [],
          kp = [],
          Sp = [],
          Rp = [],
          Np = [],
          yp = [],
          qp = [],
          Bp = [],
          ap = [],
          ep = [],
          Zp = [],
          vp = [],
          wp = [],
          xp = [],
          jp = [],
          gp = [],
          cp = [],
          lp = [],
          fp = [],
          Hp = [],
          Ep = [],
          Yp = [],
          Fp = [],
          ip = [],
          np = [],
          Dp = [],
          Tp = [],
          Jp = [],
          Wp = [],
          Pp = [],
          op = [],
          Op = [],
          Ap = [],
          dp = [],
          Ip = [],
          Xp = [],
          Mp = [],
          hp = [],
          mp = [],
          Gp = [],
          Qp = [],
          Vp = [],
          zp = [],
          Up = [],
          rs = [],
          Ls = [],
          ts = [],
          ps = [],
          ss = [],
          Ks = [],
          Cs = [],
          bs = [],
          ks = [],
          Ss = [],
          Rs = [],
          Ns = [],
          ys = [],
          qs = [],
          Bs = [],
          as = [],
          es = [],
          Zs = [],
          vs = [],
          ws = [],
          xs = [],
          gs = [],
          cs = [],
          ls = [],
          fs = [],
          us = [],
          Hs = [],
          Es = [],
          Ys = [],
          Fs = [],
          is = [],
          ns = [],
          Ds = [],
          Ts = [],
          Ws = [],
          Ps = [],
          os = [],
          Os = [],
          As = [],
          ds = [],
          Is = [],
          Xs = [],
          Ms = [],
          hs = [],
          ms = [],
          Gs = [],
          Qs = [],
          Vs = [],
          zs = [],
          Us = [],
          rK = [],
          LK = [],
          tK = [],
          pK = [],
          sK = [],
          KK = [],
          CK = [],
          bK = [],
          kK = [],
          SK = [],
          RK = [],
          NK = [],
          yK = [],
          qK = [],
          BK = [],
          aK = [],
          eK = [],
          ZK = [],
          vK = [],
          wK = [];
        return rr = class extends ut {
          get diffuseTexture() {
            return (0, pr.c)(this, Lr, "f")
          }
          set diffuseTexture(rr) {
            (0, pr.g)(this, Lr, rr, "f")
          }
          get ambientTexture() {
            return (0, pr.c)(this, Rr, "f")
          }
          set ambientTexture(rr) {
            (0, pr.g)(this, Rr, rr, "f")
          }
          get opacityTexture() {
            return (0, pr.c)(this, qr, "f")
          }
          set opacityTexture(rr) {
            (0, pr.g)(this, qr, rr, "f")
          }
          get reflectionTexture() {
            return (0, pr.c)(this, lr, "f")
          }
          set reflectionTexture(rr) {
            (0, pr.g)(this, lr, rr, "f")
          }
          get emissiveTexture() {
            return (0, pr.c)(this, fr, "f")
          }
          set emissiveTexture(rr) {
            (0, pr.g)(this, fr, rr, "f")
          }
          get specularTexture() {
            return (0, pr.c)(this, ur, "f")
          }
          set specularTexture(rr) {
            (0, pr.g)(this, ur, rr, "f")
          }
          get bumpTexture() {
            return (0, pr.c)(this, Hr, "f")
          }
          set bumpTexture(rr) {
            (0, pr.g)(this, Hr, rr, "f")
          }
          get lightmapTexture() {
            return (0, pr.c)(this, Er, "f")
          }
          set lightmapTexture(rr) {
            (0, pr.g)(this, Er, rr, "f")
          }
          get refractionTexture() {
            return (0, pr.c)(this, Fr, "f")
          }
          set refractionTexture(rr) {
            (0, pr.g)(this, Fr, rr, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, pr.c)(this, Dr, "f")
          }
          set useAlphaFromDiffuseTexture(rr) {
            (0, pr.g)(this, Dr, rr, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, pr.c)(this, Tr, "f")
          }
          set useEmissiveAsIllumination(rr) {
            (0, pr.g)(this, Tr, rr, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, pr.c)(this, Jr, "f")
          }
          set linkEmissiveWithDiffuse(rr) {
            (0, pr.g)(this, Jr, rr, "f")
          }
          get useSpecularOverAlpha() {
            return (0, pr.c)(this, Wr, "f")
          }
          set useSpecularOverAlpha(rr) {
            (0, pr.g)(this, Wr, rr, "f")
          }
          get useReflectionOverAlpha() {
            return (0, pr.c)(this, Pr, "f")
          }
          set useReflectionOverAlpha(rr) {
            (0, pr.g)(this, Pr, rr, "f")
          }
          get disableLighting() {
            return (0, pr.c)(this, or, "f")
          }
          set disableLighting(rr) {
            (0, pr.g)(this, or, rr, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, pr.c)(this, Or, "f")
          }
          set useObjectSpaceNormalMap(rr) {
            (0, pr.g)(this, Or, rr, "f")
          }
          get useParallax() {
            return (0, pr.c)(this, Ar, "f")
          }
          set useParallax(rr) {
            (0, pr.g)(this, Ar, rr, "f")
          }
          get useParallaxOcclusion() {
            return (0, pr.c)(this, dr, "f")
          }
          set useParallaxOcclusion(rr) {
            (0, pr.g)(this, dr, rr, "f")
          }
          get roughness() {
            return (0, pr.c)(this, Ir, "f")
          }
          set roughness(rr) {
            (0, pr.g)(this, Ir, rr, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, pr.c)(this, Xr, "f")
          }
          set useLightmapAsShadowmap(rr) {
            (0, pr.g)(this, Xr, rr, "f")
          }
          get diffuseFresnelParameters() {
            return (0, pr.c)(this, Mr, "f")
          }
          set diffuseFresnelParameters(rr) {
            (0, pr.g)(this, Mr, rr, "f")
          }
          get opacityFresnelParameters() {
            return (0, pr.c)(this, hr, "f")
          }
          set opacityFresnelParameters(rr) {
            (0, pr.g)(this, hr, rr, "f")
          }
          get reflectionFresnelParameters() {
            return (0, pr.c)(this, mr, "f")
          }
          set reflectionFresnelParameters(rr) {
            (0, pr.g)(this, mr, rr, "f")
          }
          get refractionFresnelParameters() {
            return (0, pr.c)(this, Gr, "f")
          }
          set refractionFresnelParameters(rr) {
            (0, pr.g)(this, Gr, rr, "f")
          }
          get emissiveFresnelParameters() {
            return (0, pr.c)(this, Qr, "f")
          }
          set emissiveFresnelParameters(rr) {
            (0, pr.g)(this, Qr, rr, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, pr.c)(this, Vr, "f")
          }
          set useReflectionFresnelFromSpecular(rr) {
            (0, pr.g)(this, Vr, rr, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, pr.c)(this, zr, "f")
          }
          set useGlossinessFromSpecularMapAlpha(rr) {
            (0, pr.g)(this, zr, rr, "f")
          }
          get maxSimultaneousLights() {
            return (0, pr.c)(this, Ur, "f")
          }
          set maxSimultaneousLights(rr) {
            (0, pr.g)(this, Ur, rr, "f")
          }
          get invertNormalMapX() {
            return (0, pr.c)(this, rL, "f")
          }
          set invertNormalMapX(rr) {
            (0, pr.g)(this, rL, rr, "f")
          }
          get invertNormalMapY() {
            return (0, pr.c)(this, LL, "f")
          }
          set invertNormalMapY(rr) {
            (0, pr.g)(this, LL, rr, "f")
          }
          get twoSidedLighting() {
            return (0, pr.c)(this, tL, "f")
          }
          set twoSidedLighting(rr) {
            (0, pr.g)(this, tL, rr, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, pr.c)(this, pL, "f")
          }
          set applyDecalMapAfterDetailMap(rr) {
            (0, pr.g)(this, pL, rr, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(tr, sr) {
            super(tr, sr, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || rr.ForceGLSL), this._diffuseTexture = (0, pr.j)(this, Ht, null), Lr.set(this, ((0, pr.j)(this, Et), (0, pr.j)(this, Yt, void 0))), this._ambientTexture = ((0, pr.j)(this, Ft), (0, pr.j)(this, it, null)), Rr.set(this, ((0, pr.j)(this, nt), (0, pr.j)(this, Dt, void 0))), this._opacityTexture = ((0, pr.j)(this, Tt), (0, pr.j)(this, Jt, null)), qr.set(this, ((0, pr.j)(this, Wt), (0, pr.j)(this, Pt, void 0))), this._reflectionTexture = ((0, pr.j)(this, ot), (0, pr.j)(this, Ot, null)), lr.set(this, ((0, pr.j)(this, At), (0, pr.j)(this, dt, void 0))), this._emissiveTexture = ((0, pr.j)(this, It), (0, pr.j)(this, Xt, null)), fr.set(this, ((0, pr.j)(this, Mt), (0, pr.j)(this, ht, void 0))), this._specularTexture = ((0, pr.j)(this, mt), (0, pr.j)(this, Gt, null)), ur.set(this, ((0, pr.j)(this, Qt), (0, pr.j)(this, Vt, void 0))), this._bumpTexture = ((0, pr.j)(this, zt), (0, pr.j)(this, Ut, null)), Hr.set(this, ((0, pr.j)(this, rp), (0, pr.j)(this, Lp, void 0))), this._lightmapTexture = ((0, pr.j)(this, tp), (0, pr.j)(this, pp, null)), Er.set(this, ((0, pr.j)(this, sp), (0, pr.j)(this, Kp, void 0))), this._refractionTexture = ((0, pr.j)(this, Cp), (0, pr.j)(this, bp, null)), Fr.set(this, ((0, pr.j)(this, kp), (0, pr.j)(this, Sp, void 0))), this.ambientColor = ((0, pr.j)(this, Rp), (0, pr.j)(this, Np, new br.d(0, 0, 0))), this.diffuseColor = ((0, pr.j)(this, yp), (0, pr.j)(this, qp, new br.d(1, 1, 1))), this.specularColor = ((0, pr.j)(this, Bp), (0, pr.j)(this, ap, new br.d(1, 1, 1))), this.emissiveColor = ((0, pr.j)(this, ep), (0, pr.j)(this, Zp, new br.d(0, 0, 0))), this.specularPower = ((0, pr.j)(this, vp), (0, pr.j)(this, wp, 64)), this._useAlphaFromDiffuseTexture = ((0, pr.j)(this, xp), (0, pr.j)(this, jp, !1)), Dr.set(this, ((0, pr.j)(this, gp), (0, pr.j)(this, cp, void 0))), this._useEmissiveAsIllumination = ((0, pr.j)(this, lp), (0, pr.j)(this, fp, !1)), Tr.set(this, ((0, pr.j)(this, Hp), (0, pr.j)(this, Ep, void 0))), this._linkEmissiveWithDiffuse = ((0, pr.j)(this, Yp), (0, pr.j)(this, Fp, !1)), Jr.set(this, ((0, pr.j)(this, ip), (0, pr.j)(this, np, void 0))), this._useSpecularOverAlpha = ((0, pr.j)(this, Dp), (0, pr.j)(this, Tp, !1)), Wr.set(this, ((0, pr.j)(this, Jp), (0, pr.j)(this, Wp, void 0))), this._useReflectionOverAlpha = ((0, pr.j)(this, Pp), (0, pr.j)(this, op, !1)), Pr.set(this, ((0, pr.j)(this, Op), (0, pr.j)(this, Ap, void 0))), this._disableLighting = ((0, pr.j)(this, dp), (0, pr.j)(this, Ip, !1)), or.set(this, ((0, pr.j)(this, Xp), (0, pr.j)(this, Mp, void 0))), this._useObjectSpaceNormalMap = ((0, pr.j)(this, hp), (0, pr.j)(this, mp, !1)), Or.set(this, ((0, pr.j)(this, Gp), (0, pr.j)(this, Qp, void 0))), this._useParallax = ((0, pr.j)(this, Vp), (0, pr.j)(this, zp, !1)), Ar.set(this, ((0, pr.j)(this, Up), (0, pr.j)(this, rs, void 0))), this._useParallaxOcclusion = ((0, pr.j)(this, Ls), (0, pr.j)(this, ts, !1)), dr.set(this, ((0, pr.j)(this, ps), (0, pr.j)(this, ss, void 0))), this.parallaxScaleBias = ((0, pr.j)(this, Ks), (0, pr.j)(this, Cs, .05)), this._roughness = ((0, pr.j)(this, bs), (0, pr.j)(this, ks, 0)), Ir.set(this, ((0, pr.j)(this, Ss), (0, pr.j)(this, Rs, void 0))), this.indexOfRefraction = ((0, pr.j)(this, Ns), (0, pr.j)(this, ys, .98)), this.invertRefractionY = ((0, pr.j)(this, qs), (0, pr.j)(this, Bs, !0)), this.alphaCutOff = ((0, pr.j)(this, as), (0, pr.j)(this, es, .4)), this._useLightmapAsShadowmap = ((0, pr.j)(this, Zs), (0, pr.j)(this, vs, !1)), Xr.set(this, ((0, pr.j)(this, ws), (0, pr.j)(this, xs, void 0))), this._diffuseFresnelParameters = ((0, pr.j)(this, gs), (0, pr.j)(this, cs, void 0)), Mr.set(this, ((0, pr.j)(this, ls), (0, pr.j)(this, fs, void 0))), this._opacityFresnelParameters = ((0, pr.j)(this, us), (0, pr.j)(this, Hs, void 0)), hr.set(this, ((0, pr.j)(this, Es), (0, pr.j)(this, Ys, void 0))), this._reflectionFresnelParameters = ((0, pr.j)(this, Fs), (0, pr.j)(this, is, void 0)), mr.set(this, ((0, pr.j)(this, ns), (0, pr.j)(this, Ds, void 0))), this._refractionFresnelParameters = ((0, pr.j)(this, Ts), (0, pr.j)(this, Ws, void 0)), Gr.set(this, ((0, pr.j)(this, Ps), (0, pr.j)(this, os, void 0))), this._emissiveFresnelParameters = ((0, pr.j)(this, Os), (0, pr.j)(this, As, void 0)), Qr.set(this, ((0, pr.j)(this, ds), (0, pr.j)(this, Is, void 0))), this._useReflectionFresnelFromSpecular = ((0, pr.j)(this, Xs), (0, pr.j)(this, Ms, !1)), Vr.set(this, ((0, pr.j)(this, hs), (0, pr.j)(this, ms, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, pr.j)(this, Gs), (0, pr.j)(this, Qs, !1)), zr.set(this, ((0, pr.j)(this, Vs), (0, pr.j)(this, zs, void 0))), this._maxSimultaneousLights = ((0, pr.j)(this, Us), (0, pr.j)(this, rK, 4)), Ur.set(this, ((0, pr.j)(this, LK), (0, pr.j)(this, tK, void 0))), this._invertNormalMapX = ((0, pr.j)(this, pK), (0, pr.j)(this, sK, !1)), rL.set(this, ((0, pr.j)(this, KK), (0, pr.j)(this, CK, void 0))), this._invertNormalMapY = ((0, pr.j)(this, bK), (0, pr.j)(this, kK, !1)), LL.set(this, ((0, pr.j)(this, SK), (0, pr.j)(this, RK, void 0))), this._twoSidedLighting = ((0, pr.j)(this, NK), (0, pr.j)(this, yK, !1)), tL.set(this, ((0, pr.j)(this, qK), (0, pr.j)(this, BK, void 0))), this._applyDecalMapAfterDetailMap = ((0, pr.j)(this, aK), (0, pr.j)(this, eK, !1)), pL.set(this, ((0, pr.j)(this, ZK), (0, pr.j)(this, vK, void 0))), this._vertexPullingMetadata = ((0, pr.j)(this, wK), null), this._renderTargets = new Kr.f(16), this._globalAmbientColor = new br.d(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new Zr.c(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new Sr.b, this.getRenderTargetTextures = () => (this._renderTargets.reset(), rr.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), rr.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(rr.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(rr.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === yr.c.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== yr.c.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(Lr, tr) {
            let pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const sr = tr._drawWrapper;
            if (sr.effect && this.isFrozen && sr._wasPreviouslyReady && sr._wasPreviouslyUsingInstances === pr) return !0;
            tr.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), tr.materialDefines = new ir(this._eventInfo.defineNames));
            const Kr = this.rM(),
              Cr = tr.materialDefines;
            if (this._isReadyForSubMesh(tr)) return !0;
            const br = Kr.zB();
            if (Cr._needNormals = (0, xr.Z)(Kr, Lr, Cr, !0, this._maxSimultaneousLights, this._disableLighting), !(0, xr.c)(Kr, Lr, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, xr.db)(Kr, Cr);
            const Rr = this.needAlphaBlendingForMesh(Lr) && this.rM().useOrderIndependentTransparency;
            if ((0, xr.ib)(Kr, Cr, this.canRenderToMRT && !Rr), (0, xr.fb)(Kr, Cr, Rr), cr.c.PrepareDefines(br.currentRenderPassId, Lr, Cr), Cr._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Cr._needUVs = !1;
              for (let rr = 1; rr <= 6; ++rr) Cr["MAINUV" + rr] = !1;
              if (Kr.texturesEnabled) {
                if (Cr.DIFFUSEDIRECTUV = 0, Cr.BUMPDIRECTUV = 0, Cr.AMBIENTDIRECTUV = 0, Cr.OPACITYDIRECTUV = 0, Cr.EMISSIVEDIRECTUV = 0, Cr.SPECULARDIRECTUV = 0, Cr.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && rr.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, xr.$)(this._diffuseTexture, Cr, "DIFFUSE")
                } else Cr.DIFFUSE = !1;
                if (this._ambientTexture && rr.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, xr.$)(this._ambientTexture, Cr, "AMBIENT")
                } else Cr.AMBIENT = !1;
                if (this._opacityTexture && rr.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, xr.$)(this._opacityTexture, Cr, "OPACITY"), Cr.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else Cr.OPACITY = !1;
                if (this._reflectionTexture && rr.ReflectionTextureEnabled ? (Cr.ROUGHNESS = this._roughness > 0, Cr.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (Cr.ROUGHNESS = !1, Cr.REFLECTIONOVERALPHA = !1), !(0, xr.Y)(Kr, this._reflectionTexture, Cr)) return !1;
                if (this._emissiveTexture && rr.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, xr.$)(this._emissiveTexture, Cr, "EMISSIVE")
                } else Cr.EMISSIVE = !1;
                if (this._lightmapTexture && rr.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, xr.$)(this._lightmapTexture, Cr, "LIGHTMAP"), Cr.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Cr.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else Cr.LIGHTMAP = !1;
                if (this._specularTexture && rr.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, xr.$)(this._specularTexture, Cr, "SPECULAR"), Cr.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else Cr.SPECULAR = !1;
                if (Kr.zB().getCaps().standardDerivatives && this._bumpTexture && rr.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, xr.$)(this._bumpTexture, Cr, "BUMP"), Cr.PARALLAX = this._useParallax, Cr.PARALLAX_RHS = Kr.useRightHandedSystem, Cr.PARALLAXOCCLUSION = this._useParallaxOcclusion, Cr.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else Cr.BUMP = !1, Cr.PARALLAX = !1, Cr.PARALLAX_RHS = !1, Cr.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && rr.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  Cr._needUVs = !0, Cr.REFRACTION = !0, Cr.REFRACTIONMAP_3D = this._refractionTexture.isCube, Cr.RGBDREFRACTION = this._refractionTexture.isRGBD, Cr.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else Cr.REFRACTION = !1;
                Cr.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else Cr.DIFFUSE = !1, Cr.AMBIENT = !1, Cr.OPACITY = !1, Cr.REFLECTION = !1, Cr.EMISSIVE = !1, Cr.LIGHTMAP = !1, Cr.BUMP = !1, Cr.REFRACTION = !1;
              Cr.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), Cr.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, Cr.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, Cr.SPECULAROVERALPHA = this._useSpecularOverAlpha, Cr.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Cr.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, Cr.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(Lr), Cr.TEXTURE_REPETITION_MODE = br.version > 1 || br.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Cr, this._eventInfo.subMesh = tr, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Cr._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(Cr), Cr.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, Cr.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (Cr._areFresnelDirty && (rr.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (Cr.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, Cr.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, Cr.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, Cr.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, Cr.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, Cr.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, Cr._needNormals = !0, Cr.FRESNEL = !0) : Cr.FRESNEL = !1), Cr.AREALIGHTUSED || Cr.CLUSTLIGHT_BATCH)
              for (let rr = 0; rr < Lr.lightSources.length; rr++)
                if (!Lr.lightSources[rr]._isReady()) return !1;
            (0, xr.ab)(Lr, Kr, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Lr), Cr, this._applyDecalMapAfterDetailMap, this._useVertexPulling, tr.getRenderingMesh(), this._isVertexOutputInvariant), (0, xr.U)(Kr, br, this, Cr, pr, null, tr.getRenderingMesh().hasThinInstances), this._eventInfo.defines = Cr, this._eventInfo.mesh = Lr, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, xr.T)(Lr, Cr, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let yr = !1;
            if (Cr.isDirty) {
              const pr = Cr._areLightsDisposed;
              Cr.markAsProcessed();
              const sr = new er.d;
              Cr.REFLECTION && sr.addFallback(0, "REFLECTION"), Cr.SPECULAR && sr.addFallback(0, "SPECULAR"), Cr.BUMP && sr.addFallback(0, "BUMP"), Cr.PARALLAX && sr.addFallback(1, "PARALLAX"), Cr.PARALLAX_RHS && sr.addFallback(1, "PARALLAX_RHS"), Cr.PARALLAXOCCLUSION && sr.addFallback(0, "PARALLAXOCCLUSION"), Cr.SPECULAROVERALPHA && sr.addFallback(0, "SPECULAROVERALPHA"), Cr.FOG && sr.addFallback(1, "FOG"), Cr.POINTSIZE && sr.addFallback(0, "POINTSIZE"), Cr.LOGARITHMICDEPTH && sr.addFallback(0, "LOGARITHMICDEPTH"), (0, xr.D)(Cr, sr, this._maxSimultaneousLights), Cr.SPECULARTERM && sr.addFallback(0, "SPECULARTERM"), Cr.DIFFUSEFRESNEL && sr.addFallback(1, "DIFFUSEFRESNEL"), Cr.OPACITYFRESNEL && sr.addFallback(2, "OPACITYFRESNEL"), Cr.REFLECTIONFRESNEL && sr.addFallback(3, "REFLECTIONFRESNEL"), Cr.EMISSIVEFRESNEL && sr.addFallback(4, "EMISSIVEFRESNEL"), Cr.FRESNEL && sr.addFallback(4, "FRESNEL"), Cr.MULTIVIEW && sr.addFallback(0, "MULTIVIEW");
              const Rr = [kr.m.PositionKind];
              Cr.NORMAL && Rr.push(kr.m.NormalKind), Cr.TANGENT && Rr.push(kr.m.TangentKind);
              for (let rr = 1; rr <= 6; ++rr) Cr["UV" + rr] && Rr.push(`uv${1===rr?"":rr}`);
              Cr.VERTEXCOLOR && Rr.push(kr.m.ColorKind), (0, xr.I)(Rr, Lr, Cr, sr), (0, xr.J)(Rr, Cr), (0, xr.M)(Rr, Lr, Cr), (0, xr.F)(Rr, Lr, Cr);
              let qr = "default";
              const Br = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                ar = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, xr.kb)(Br, ar, !1);
              const Zr = ["Material", "Scene", "Mesh"],
                jr = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: Cr.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = sr, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = Cr, this._eventInfo.uniforms = Br, this._eventInfo.attributes = Rr, this._eventInfo.samplers = ar, this._eventInfo.uniformBuffersNames = Zr, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Lr, this._eventInfo.indexParameters = jr, this._callbackPluginEventGeneric(128, this._eventInfo), cr.c.AddUniformsAndSamplers(Br, ar), Sr.b.AddUniforms(Br), Sr.b.AddSamplers(ar), Nr.d && (Nr.d.PrepareUniforms(Br, Cr), Nr.d.PrepareSamplers(ar, Cr)), (0, xr.ob)({
                  uniformsNames: Br,
                  uniformBuffersNames: Zr,
                  samplers: ar,
                  defines: Cr,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, vr.d)(Br), this._useVertexPulling) {
                const rr = tr.getRenderingMesh(),
                  Lr = rr?.geometry;
                Lr && (this._vertexPullingMetadata = (0, wr.d)(Lr), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((rr, Lr) => {
                  Br.push(`vp_${Lr}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const gr = {};
              this.customShaderNameResolve && (qr = this.customShaderNameResolve(qr, Br, Zr, ar, Cr, Rr, gr));
              const lr = Cr.toString(),
                fr = tr.effect,
                ur = Kr.zB().createEffect(qr, {
                  attributes: Rr,
                  uniformsNames: Br,
                  uniformBuffersNames: Zr,
                  samplers: ar,
                  defines: lr,
                  fallbacks: sr,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: jr,
                  processFinalCode: gr.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: Cr.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: rr._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, br);
              if (this._eventInfo.customCode = void 0, ur)
                if (this._onEffectCreatedObservable && (Yr.effect = ur, Yr.subMesh = tr, this._onEffectCreatedObservable.notifyObservers(Yr)), this.allowShaderHotSwapping && fr && !ur.isReady()) {
                  if (Cr.markAsUnprocessed(), yr = this.isFrozen, pr) return Cr._areLightsDisposed = !0, !1
                } else Kr.resetCachedMaterial(), tr.setEffect(ur, Cr, this._materialContext)
            }
            return !(!tr.effect || !tr.effect.isReady()) && (Cr._renderId = Kr.getRenderId(), sr._wasPreviouslyReady = !yr, sr._wasPreviouslyUsingInstances = pr, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const rr = this._uniformBuffer;
            rr.addUniform("diffuseLeftColor", 4), rr.addUniform("diffuseRightColor", 4), rr.addUniform("opacityParts", 4), rr.addUniform("reflectionLeftColor", 4), rr.addUniform("reflectionRightColor", 4), rr.addUniform("refractionLeftColor", 4), rr.addUniform("refractionRightColor", 4), rr.addUniform("emissiveLeftColor", 4), rr.addUniform("emissiveRightColor", 4), rr.addUniform("vDiffuseInfos", 2), rr.addUniform("vAmbientInfos", 2), rr.addUniform("vOpacityInfos", 2), rr.addUniform("vEmissiveInfos", 2), rr.addUniform("vLightmapInfos", 2), rr.addUniform("vSpecularInfos", 2), rr.addUniform("vBumpInfos", 3), rr.addUniform("diffuseMatrix", 16), rr.addUniform("ambientMatrix", 16), rr.addUniform("opacityMatrix", 16), rr.addUniform("emissiveMatrix", 16), rr.addUniform("lightmapMatrix", 16), rr.addUniform("specularMatrix", 16), rr.addUniform("bumpMatrix", 16), rr.addUniform("vTangentSpaceParams", 2), rr.addUniform("pointSize", 1), rr.addUniform("alphaCutOff", 1), rr.addUniform("refractionMatrix", 16), rr.addUniform("vRefractionInfos", 4), rr.addUniform("vRefractionPosition", 3), rr.addUniform("vRefractionSize", 3), rr.addUniform("vSpecularColor", 4), rr.addUniform("vEmissiveColor", 3), rr.addUniform("vDiffuseColor", 4), rr.addUniform("vAmbientColor", 3), rr.addUniform("cameraInfo", 4), rr.addUniform("vTextureRepetitionHexTilingParams", 4), (0, xr.jb)(rr, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(Lr, tr, pr) {
            const sr = this.rM(),
              Kr = pr.materialDefines;
            if (!Kr) return;
            const kr = pr.effect;
            if (!kr) return;
            this._activeEffect = kr, tr.getMeshUniformBuffer().bindToEffect(kr, "Mesh"), tr.transferToEffect(Lr), this._uniformBuffer.bindToEffect(kr, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, sr, tr, Lr, this.isFrozen), cr.c.Bind(sr.zB().currentRenderPassId, this._activeEffect, tr, Lr, this);
            const Sr = sr.activeCamera;
            Sr ? this._uniformBuffer.updateFloat4("cameraInfo", Sr.minZ, Sr.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Rr = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Rr[0], Rr[1], Rr[2], Rr[3]), this._eventInfo.subMesh = pr, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Kr.OBJECTSPACE_NORMALMAP && (Lr.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Nr = this._mustRebind(sr, kr, pr, tr.visibility),
              yr = sr.zB()._features.needToAlwaysBindUniformBuffers;
            (0, xr.d)(tr, kr), this._vertexPullingMetadata && (0, wr.c)(kr, this._vertexPullingMetadata);
            const qr = this._uniformBuffer;
            if (Nr) {
              if (this.bindViewProjection(kr), !qr.useUbo || !this.isFrozen || !qr.isSync || pr._drawWrapper._forceRebindOnNextCall) {
                if (rr.FresnelEnabled && Kr.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (qr.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), qr.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const rr = br.k.Color3[0];
                    rr.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), qr.updateColor4("opacityParts", rr, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (qr.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), qr.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (qr.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), qr.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (qr.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), qr.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (Kr.ALPHATEST && qr.updateFloat("alphaCutOff", this.alphaCutOff), sr.texturesEnabled && (this._diffuseTexture && rr.DiffuseTextureEnabled && (qr.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, xr.z)(this._diffuseTexture, qr, "diffuse")), this._ambientTexture && rr.AmbientTextureEnabled && (qr.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, xr.z)(this._ambientTexture, qr, "ambient")), this._opacityTexture && rr.OpacityTextureEnabled && (qr.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, xr.z)(this._opacityTexture, qr, "opacity")), (0, xr.i)(sr, Kr, qr, br.d.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && rr.ReflectionTextureEnabled || qr.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && rr.EmissiveTextureEnabled && (qr.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, xr.z)(this._emissiveTexture, qr, "emissive")), this._lightmapTexture && rr.LightmapTextureEnabled && (qr.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, xr.z)(this._lightmapTexture, qr, "lightmap")), this._specularTexture && rr.SpecularTextureEnabled && (qr.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, xr.z)(this._specularTexture, qr, "specular")), this._bumpTexture && sr.zB().getCaps().standardDerivatives && rr.BumpTextureEnabled && (qr.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, xr.z)(this._bumpTexture, qr, "bump"), sr._mirroredCameraPosition ? qr.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : qr.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && rr.RefractionTextureEnabled)) {
                  let rr = 1;
                  if (this._refractionTexture.isCube || (qr.Ctr("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (rr = this._refractionTexture.depth)), qr.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, rr, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const rr = this._refractionTexture;
                    qr.updateVector3("vRefractionPosition", rr.boundingBoxPosition), qr.updateVector3("vRefractionSize", rr.boundingBoxSize)
                  }
                }
                this.pointsCloud && qr.updateFloat("pointSize", this.pointSize), qr.updateColor4("vSpecularColor", this.specularColor, this.specularPower), qr.updateColor3("vEmissiveColor", rr.EmissiveTextureEnabled ? this.emissiveColor : br.d.BlackReadOnly), qr.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), sr.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), qr.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              sr.texturesEnabled && (this._diffuseTexture && rr.DiffuseTextureEnabled && kr.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && rr.AmbientTextureEnabled && kr.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && rr.OpacityTextureEnabled && kr.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && rr.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? kr.setTexture("reflectionCubeSampler", this._reflectionTexture) : kr.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && rr.EmissiveTextureEnabled && kr.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && rr.LightmapTextureEnabled && kr.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && rr.SpecularTextureEnabled && kr.setTexture("specularSampler", this._specularTexture), this._bumpTexture && sr.zB().getCaps().standardDerivatives && rr.BumpTextureEnabled && kr.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && rr.RefractionTextureEnabled && (this._refractionTexture.isCube ? kr.setTexture("refractionCubeSampler", this._refractionTexture) : kr.setTexture("refraction2DSampler", this._refractionTexture))), this.rM().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(tr) && this.rM().depthPeelingRenderer.bind(kr), this._eventInfo.subMesh = pr, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, vr.g)(kr, this, sr), this.bindEyePosition(kr)
            } else yr && (this._needToBindSceneUbo = !0);
            !Nr && this.isFrozen && !yr || !sr.lightsEnabled || this._disableLighting || (0, xr.n)(sr, tr, kr, Kr, this._maxSimultaneousLights), !Nr && this.isFrozen || ((sr.fogEnabled && tr.applyFog && sr.fogMode !== Cr.f.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || tr.receiveShadows || Kr.PREPASS || Kr.CLUSTLIGHT_BATCH) && this.bindView(kr), (0, xr.g)(sr, tr, kr), Kr.NUM_MORPH_INFLUENCERS && (0, xr.s)(tr, kr), Kr.BAKED_VERTEX_ANIMATION_TEXTURE && tr.bakedVertexAnimationManager?.bind(kr, Kr.INSTANCES), this.useLogarithmicDepth && (0, xr.p)(Kr, kr, sr), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(tr, this._activeEffect, pr), qr.update()
          }
          _canBindRunFollower(Lr, tr, pr, sr, Kr) {
            const Cr = Lr.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === rr.prototype.isReadyForSubMesh && this.bindForSubMesh === rr.prototype.bindForSubMesh && this._mustRebind === Br.b.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !tr._features.needToAlwaysBindUniformBuffers && !(Cr && Cr.enabled && Cr.currentRTisSceneRT) && !cr.c._Configurations[tr.currentRenderPassId] && !sr.materialDefines?.OBJECTSPACE_NORMALMAP && !pr.skeleton && !Kr._bonesComputationForcedToCPU
          }
          _bindRunFollower(rr, Lr, tr, pr) {
            this._activeEffect = pr, Lr.getMeshUniformBuffer().bindToEffect(pr, "Mesh"), Lr.transferToEffect(rr);
            const sr = this._uniformBuffer;
            sr.bindToEffect(pr, "Material");
            const Kr = this._scene.activeCamera;
            Kr ? sr.updateFloat4("cameraInfo", Kr.minZ, Kr.maxZ, 0, 0) : sr.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Cr = this.textureRepetitionHexTilingParams;
            sr.updateFloat4("vTextureRepetitionHexTilingParams", Cr[0], Cr[1], Cr[2], Cr[3]), this._afterBind(Lr, pr, tr), sr.update()
          }
          getAnimatables() {
            const rr = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && rr.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && rr.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && rr.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && rr.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && rr.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && rr.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && rr.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && rr.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && rr.push(this._refractionTexture), rr
          }
          getActiveTextures() {
            const rr = super.getActiveTextures();
            return this._diffuseTexture && rr.push(this._diffuseTexture), this._ambientTexture && rr.push(this._ambientTexture), this._opacityTexture && rr.push(this._opacityTexture), this._reflectionTexture && rr.push(this._reflectionTexture), this._emissiveTexture && rr.push(this._emissiveTexture), this._specularTexture && rr.push(this._specularTexture), this._bumpTexture && rr.push(this._bumpTexture), this._lightmapTexture && rr.push(this._lightmapTexture), this._refractionTexture && rr.push(this._refractionTexture), rr
          }
          hasTexture(rr) {
            return !!super.hasTexture(rr) || (this._diffuseTexture === rr || (this._ambientTexture === rr || (this._opacityTexture === rr || (this._reflectionTexture === rr || (this._emissiveTexture === rr || (this._specularTexture === rr || (this._bumpTexture === rr || (this._lightmapTexture === rr || this._refractionTexture === rr))))))))
          }
          dispose(rr, Lr) {
            Lr && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(rr, Lr)
          }
          clone(Lr) {
            let tr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const sr = jr.e.Clone((() => new rr(Lr, this.rM())), this, {
              cloneTexturesOnlyOnce: tr
            });
            return sr.name = Lr, sr.id = Lr, this.stencil.copyTo(sr.stencil), this._clonePlugins(sr, pr), sr
          }
          static Parse(Lr, tr, pr) {
            const sr = jr.e.Parse((() => new rr(Lr.name, tr)), Lr, tr, pr);
            return Lr.stencil && sr.stencil.parse(Lr.stencil, tr, pr), yr.c._ParsePlugins(Lr, sr, tr, pr), sr
          }
          static get DiffuseTextureEnabled() {
            return ar.b.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(rr) {
            ar.b.DiffuseTextureEnabled = rr
          }
          static get DetailTextureEnabled() {
            return ar.b.DetailTextureEnabled
          }
          static set DetailTextureEnabled(rr) {
            ar.b.DetailTextureEnabled = rr
          }
          static get AmbientTextureEnabled() {
            return ar.b.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(rr) {
            ar.b.AmbientTextureEnabled = rr
          }
          static get OpacityTextureEnabled() {
            return ar.b.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(rr) {
            ar.b.OpacityTextureEnabled = rr
          }
          static get ReflectionTextureEnabled() {
            return ar.b.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(rr) {
            ar.b.ReflectionTextureEnabled = rr
          }
          static get EmissiveTextureEnabled() {
            return ar.b.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(rr) {
            ar.b.EmissiveTextureEnabled = rr
          }
          static get SpecularTextureEnabled() {
            return ar.b.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(rr) {
            ar.b.SpecularTextureEnabled = rr
          }
          static get BumpTextureEnabled() {
            return ar.b.BumpTextureEnabled
          }
          static set BumpTextureEnabled(rr) {
            ar.b.BumpTextureEnabled = rr
          }
          static get LightmapTextureEnabled() {
            return ar.b.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(rr) {
            ar.b.LightmapTextureEnabled = rr
          }
          static get RefractionTextureEnabled() {
            return ar.b.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(rr) {
            ar.b.RefractionTextureEnabled = rr
          }
          static get ColorGradingTextureEnabled() {
            return ar.b.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(rr) {
            ar.b.ColorGradingTextureEnabled = rr
          }
          static get FresnelEnabled() {
            return ar.b.FresnelEnabled
          }
          static set FresnelEnabled(rr) {
            ar.b.FresnelEnabled = rr
          }
        }, Lr = new WeakMap, Rr = new WeakMap, qr = new WeakMap, lr = new WeakMap, fr = new WeakMap, ur = new WeakMap, Hr = new WeakMap, Er = new WeakMap, Fr = new WeakMap, Dr = new WeakMap, Tr = new WeakMap, Jr = new WeakMap, Wr = new WeakMap, Pr = new WeakMap, or = new WeakMap, Or = new WeakMap, Ar = new WeakMap, dr = new WeakMap, Ir = new WeakMap, Xr = new WeakMap, Mr = new WeakMap, hr = new WeakMap, mr = new WeakMap, Gr = new WeakMap, Qr = new WeakMap, Vr = new WeakMap, zr = new WeakMap, Ur = new WeakMap, rL = new WeakMap, LL = new WeakMap, tL = new WeakMap, pL = new WeakMap, (() => {
          const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(ut[Symbol.metadata] ?? null) : void 0;
          sL = [(0, sr.H)("diffuseTexture")], KL = [(0, sr.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], CL = [(0, sr.H)("ambientTexture")], bL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], kL = [(0, sr.H)("opacityTexture")], SL = [(0, sr.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], RL = [(0, sr.H)("reflectionTexture")], NL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], yL = [(0, sr.H)("emissiveTexture")], qL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], BL = [(0, sr.H)("specularTexture")], aL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], eL = [(0, sr.H)("bumpTexture")], ZL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], vL = [(0, sr.H)("lightmapTexture")], wL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], xL = [(0, sr.H)("refractionTexture")], jL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], gL = [(0, sr.o)("ambient")], cL = [(0, sr.o)("diffuse")], lL = [(0, sr.o)("specular")], fL = [(0, sr.o)("emissive")], uL = [(0, sr.T)()], HL = [(0, sr.T)("useAlphaFromDiffuseTexture")], EL = [() => ({
            init(rr) {
              return void 0 === rr && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = rr), rr
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(rr) {
              this._useAlphaFromDiffuseTexture = rr
            }
          })], YL = [(0, sr.T)("useEmissiveAsIllumination")], FL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], iL = [(0, sr.T)("linkEmissiveWithDiffuse")], nL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], DL = [(0, sr.T)("useSpecularOverAlpha")], TL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], JL = [(0, sr.T)("useReflectionOverAlpha")], WL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], PL = [(0, sr.T)("disableLighting")], oL = [(0, sr.h)("_markAllSubMeshesAsLightsDirty")], OL = [(0, sr.T)("useObjectSpaceNormalMap")], AL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], dL = [(0, sr.T)("useParallax")], IL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], XL = [(0, sr.T)("useParallaxOcclusion")], ML = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], hL = [(0, sr.T)()], mL = [(0, sr.T)("roughness")], GL = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], QL = [(0, sr.T)()], VL = [(0, sr.T)()], zL = [(0, sr.T)()], UL = [(0, sr.T)("useLightmapAsShadowmap")], rt = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], Lt = [(0, sr.u)("diffuseFresnelParameters")], tt = [(0, sr.h)("_markAllSubMeshesAsFresnelDirty")], pt = [(0, sr.u)("opacityFresnelParameters")], st = [(0, sr.h)("_markAllSubMeshesAsFresnelAndMiscDirty")], Kt = [(0, sr.u)("reflectionFresnelParameters")], Ct = [(0, sr.h)("_markAllSubMeshesAsFresnelDirty")], bt = [(0, sr.u)("refractionFresnelParameters")], kt = [(0, sr.h)("_markAllSubMeshesAsFresnelDirty")], St = [(0, sr.u)("emissiveFresnelParameters")], Rt = [(0, sr.h)("_markAllSubMeshesAsFresnelDirty")], Nt = [(0, sr.T)("useReflectionFresnelFromSpecular")], yt = [(0, sr.h)("_markAllSubMeshesAsFresnelDirty")], qt = [(0, sr.T)("useGlossinessFromSpecularMapAlpha")], Bt = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], et = [(0, sr.T)("maxSimultaneousLights")], Zt = [(0, sr.h)("_markAllSubMeshesAsLightsDirty")], vt = [(0, sr.T)("invertNormalMapX")], wt = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], xt = [(0, sr.T)("invertNormalMapY")], jt = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], gt = [(0, sr.T)("twoSidedLighting")], ct = [(0, sr.h)("_markAllSubMeshesAsTexturesDirty")], lt = [(0, sr.T)("applyDecalMapAfterDetailMap")], ft = [(0, sr.h)("_markAllSubMeshesAsMiscDirty")], (0, pr.h)(rr, null, KL, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "diffuseTexture" in rr,
              get: rr => rr.diffuseTexture,
              set: (rr, Lr) => {
                rr.diffuseTexture = Lr
              }
            },
            metadata: Lr
          }, Yt, Ft), (0, pr.h)(rr, null, bL, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "ambientTexture" in rr,
              get: rr => rr.ambientTexture,
              set: (rr, Lr) => {
                rr.ambientTexture = Lr
              }
            },
            metadata: Lr
          }, Dt, Tt), (0, pr.h)(rr, null, SL, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "opacityTexture" in rr,
              get: rr => rr.opacityTexture,
              set: (rr, Lr) => {
                rr.opacityTexture = Lr
              }
            },
            metadata: Lr
          }, Pt, ot), (0, pr.h)(rr, null, NL, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "reflectionTexture" in rr,
              get: rr => rr.reflectionTexture,
              set: (rr, Lr) => {
                rr.reflectionTexture = Lr
              }
            },
            metadata: Lr
          }, dt, It), (0, pr.h)(rr, null, qL, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "emissiveTexture" in rr,
              get: rr => rr.emissiveTexture,
              set: (rr, Lr) => {
                rr.emissiveTexture = Lr
              }
            },
            metadata: Lr
          }, ht, mt), (0, pr.h)(rr, null, aL, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "specularTexture" in rr,
              get: rr => rr.specularTexture,
              set: (rr, Lr) => {
                rr.specularTexture = Lr
              }
            },
            metadata: Lr
          }, Vt, zt), (0, pr.h)(rr, null, ZL, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "bumpTexture" in rr,
              get: rr => rr.bumpTexture,
              set: (rr, Lr) => {
                rr.bumpTexture = Lr
              }
            },
            metadata: Lr
          }, Lp, tp), (0, pr.h)(rr, null, wL, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "lightmapTexture" in rr,
              get: rr => rr.lightmapTexture,
              set: (rr, Lr) => {
                rr.lightmapTexture = Lr
              }
            },
            metadata: Lr
          }, Kp, Cp), (0, pr.h)(rr, null, jL, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "refractionTexture" in rr,
              get: rr => rr.refractionTexture,
              set: (rr, Lr) => {
                rr.refractionTexture = Lr
              }
            },
            metadata: Lr
          }, Sp, Rp), (0, pr.h)(rr, null, EL, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "useAlphaFromDiffuseTexture" in rr,
              get: rr => rr.useAlphaFromDiffuseTexture,
              set: (rr, Lr) => {
                rr.useAlphaFromDiffuseTexture = Lr
              }
            },
            metadata: Lr
          }, cp, lp), (0, pr.h)(rr, null, FL, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: rr => "useEmissiveAsIllumination" in rr,
              get: rr => rr.useEmissiveAsIllumination,
              set: (rr, Lr) => {
                rr.useEmissiveAsIllumination = Lr
              }
            },
            metadata: Lr
          }, Ep, Yp), (0, pr.h)(rr, null, nL, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: rr => "linkEmissiveWithDiffuse" in rr,
              get: rr => rr.linkEmissiveWithDiffuse,
              set: (rr, Lr) => {
                rr.linkEmissiveWithDiffuse = Lr
              }
            },
            metadata: Lr
          }, np, Dp), (0, pr.h)(rr, null, TL, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: rr => "useSpecularOverAlpha" in rr,
              get: rr => rr.useSpecularOverAlpha,
              set: (rr, Lr) => {
                rr.useSpecularOverAlpha = Lr
              }
            },
            metadata: Lr
          }, Wp, Pp), (0, pr.h)(rr, null, WL, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: rr => "useReflectionOverAlpha" in rr,
              get: rr => rr.useReflectionOverAlpha,
              set: (rr, Lr) => {
                rr.useReflectionOverAlpha = Lr
              }
            },
            metadata: Lr
          }, Ap, dp), (0, pr.h)(rr, null, oL, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: rr => "disableLighting" in rr,
              get: rr => rr.disableLighting,
              set: (rr, Lr) => {
                rr.disableLighting = Lr
              }
            },
            metadata: Lr
          }, Mp, hp), (0, pr.h)(rr, null, AL, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: rr => "useObjectSpaceNormalMap" in rr,
              get: rr => rr.useObjectSpaceNormalMap,
              set: (rr, Lr) => {
                rr.useObjectSpaceNormalMap = Lr
              }
            },
            metadata: Lr
          }, Qp, Vp), (0, pr.h)(rr, null, IL, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: rr => "useParallax" in rr,
              get: rr => rr.useParallax,
              set: (rr, Lr) => {
                rr.useParallax = Lr
              }
            },
            metadata: Lr
          }, rs, Ls), (0, pr.h)(rr, null, ML, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: rr => "useParallaxOcclusion" in rr,
              get: rr => rr.useParallaxOcclusion,
              set: (rr, Lr) => {
                rr.useParallaxOcclusion = Lr
              }
            },
            metadata: Lr
          }, ss, Ks), (0, pr.h)(rr, null, GL, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: rr => "roughness" in rr,
              get: rr => rr.roughness,
              set: (rr, Lr) => {
                rr.roughness = Lr
              }
            },
            metadata: Lr
          }, Rs, Ns), (0, pr.h)(rr, null, rt, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: rr => "useLightmapAsShadowmap" in rr,
              get: rr => rr.useLightmapAsShadowmap,
              set: (rr, Lr) => {
                rr.useLightmapAsShadowmap = Lr
              }
            },
            metadata: Lr
          }, xs, gs), (0, pr.h)(rr, null, tt, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: rr => "diffuseFresnelParameters" in rr,
              get: rr => rr.diffuseFresnelParameters,
              set: (rr, Lr) => {
                rr.diffuseFresnelParameters = Lr
              }
            },
            metadata: Lr
          }, fs, us), (0, pr.h)(rr, null, st, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: rr => "opacityFresnelParameters" in rr,
              get: rr => rr.opacityFresnelParameters,
              set: (rr, Lr) => {
                rr.opacityFresnelParameters = Lr
              }
            },
            metadata: Lr
          }, Ys, Fs), (0, pr.h)(rr, null, Ct, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: rr => "reflectionFresnelParameters" in rr,
              get: rr => rr.reflectionFresnelParameters,
              set: (rr, Lr) => {
                rr.reflectionFresnelParameters = Lr
              }
            },
            metadata: Lr
          }, Ds, Ts), (0, pr.h)(rr, null, kt, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: rr => "refractionFresnelParameters" in rr,
              get: rr => rr.refractionFresnelParameters,
              set: (rr, Lr) => {
                rr.refractionFresnelParameters = Lr
              }
            },
            metadata: Lr
          }, os, Os), (0, pr.h)(rr, null, Rt, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: rr => "emissiveFresnelParameters" in rr,
              get: rr => rr.emissiveFresnelParameters,
              set: (rr, Lr) => {
                rr.emissiveFresnelParameters = Lr
              }
            },
            metadata: Lr
          }, Is, Xs), (0, pr.h)(rr, null, yt, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: rr => "useReflectionFresnelFromSpecular" in rr,
              get: rr => rr.useReflectionFresnelFromSpecular,
              set: (rr, Lr) => {
                rr.useReflectionFresnelFromSpecular = Lr
              }
            },
            metadata: Lr
          }, ms, Gs), (0, pr.h)(rr, null, Bt, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: rr => "useGlossinessFromSpecularMapAlpha" in rr,
              get: rr => rr.useGlossinessFromSpecularMapAlpha,
              set: (rr, Lr) => {
                rr.useGlossinessFromSpecularMapAlpha = Lr
              }
            },
            metadata: Lr
          }, zs, Us), (0, pr.h)(rr, null, Zt, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: rr => "maxSimultaneousLights" in rr,
              get: rr => rr.maxSimultaneousLights,
              set: (rr, Lr) => {
                rr.maxSimultaneousLights = Lr
              }
            },
            metadata: Lr
          }, tK, pK), (0, pr.h)(rr, null, wt, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: rr => "invertNormalMapX" in rr,
              get: rr => rr.invertNormalMapX,
              set: (rr, Lr) => {
                rr.invertNormalMapX = Lr
              }
            },
            metadata: Lr
          }, CK, bK), (0, pr.h)(rr, null, jt, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: rr => "invertNormalMapY" in rr,
              get: rr => rr.invertNormalMapY,
              set: (rr, Lr) => {
                rr.invertNormalMapY = Lr
              }
            },
            metadata: Lr
          }, RK, NK), (0, pr.h)(rr, null, ct, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: rr => "twoSidedLighting" in rr,
              get: rr => rr.twoSidedLighting,
              set: (rr, Lr) => {
                rr.twoSidedLighting = Lr
              }
            },
            metadata: Lr
          }, BK, aK), (0, pr.h)(rr, null, ft, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: rr => "applyDecalMapAfterDetailMap" in rr,
              get: rr => rr.applyDecalMapAfterDetailMap,
              set: (rr, Lr) => {
                rr.applyDecalMapAfterDetailMap = Lr
              }
            },
            metadata: Lr
          }, vK, wK), (0, pr.h)(null, null, sL, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "_diffuseTexture" in rr,
              get: rr => rr._diffuseTexture,
              set: (rr, Lr) => {
                rr._diffuseTexture = Lr
              }
            },
            metadata: Lr
          }, Ht, Et), (0, pr.h)(null, null, CL, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "_ambientTexture" in rr,
              get: rr => rr._ambientTexture,
              set: (rr, Lr) => {
                rr._ambientTexture = Lr
              }
            },
            metadata: Lr
          }, it, nt), (0, pr.h)(null, null, kL, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "_opacityTexture" in rr,
              get: rr => rr._opacityTexture,
              set: (rr, Lr) => {
                rr._opacityTexture = Lr
              }
            },
            metadata: Lr
          }, Jt, Wt), (0, pr.h)(null, null, RL, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "_reflectionTexture" in rr,
              get: rr => rr._reflectionTexture,
              set: (rr, Lr) => {
                rr._reflectionTexture = Lr
              }
            },
            metadata: Lr
          }, Ot, At), (0, pr.h)(null, null, yL, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "_emissiveTexture" in rr,
              get: rr => rr._emissiveTexture,
              set: (rr, Lr) => {
                rr._emissiveTexture = Lr
              }
            },
            metadata: Lr
          }, Xt, Mt), (0, pr.h)(null, null, BL, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "_specularTexture" in rr,
              get: rr => rr._specularTexture,
              set: (rr, Lr) => {
                rr._specularTexture = Lr
              }
            },
            metadata: Lr
          }, Gt, Qt), (0, pr.h)(null, null, eL, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "_bumpTexture" in rr,
              get: rr => rr._bumpTexture,
              set: (rr, Lr) => {
                rr._bumpTexture = Lr
              }
            },
            metadata: Lr
          }, Ut, rp), (0, pr.h)(null, null, vL, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "_lightmapTexture" in rr,
              get: rr => rr._lightmapTexture,
              set: (rr, Lr) => {
                rr._lightmapTexture = Lr
              }
            },
            metadata: Lr
          }, pp, sp), (0, pr.h)(null, null, xL, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "_refractionTexture" in rr,
              get: rr => rr._refractionTexture,
              set: (rr, Lr) => {
                rr._refractionTexture = Lr
              }
            },
            metadata: Lr
          }, bp, kp), (0, pr.h)(null, null, gL, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "ambientColor" in rr,
              get: rr => rr.ambientColor,
              set: (rr, Lr) => {
                rr.ambientColor = Lr
              }
            },
            metadata: Lr
          }, Np, yp), (0, pr.h)(null, null, cL, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "diffuseColor" in rr,
              get: rr => rr.diffuseColor,
              set: (rr, Lr) => {
                rr.diffuseColor = Lr
              }
            },
            metadata: Lr
          }, qp, Bp), (0, pr.h)(null, null, lL, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "specularColor" in rr,
              get: rr => rr.specularColor,
              set: (rr, Lr) => {
                rr.specularColor = Lr
              }
            },
            metadata: Lr
          }, ap, ep), (0, pr.h)(null, null, fL, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "emissiveColor" in rr,
              get: rr => rr.emissiveColor,
              set: (rr, Lr) => {
                rr.emissiveColor = Lr
              }
            },
            metadata: Lr
          }, Zp, vp), (0, pr.h)(null, null, uL, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: rr => "specularPower" in rr,
              get: rr => rr.specularPower,
              set: (rr, Lr) => {
                rr.specularPower = Lr
              }
            },
            metadata: Lr
          }, wp, xp), (0, pr.h)(null, null, HL, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "_useAlphaFromDiffuseTexture" in rr,
              get: rr => rr._useAlphaFromDiffuseTexture,
              set: (rr, Lr) => {
                rr._useAlphaFromDiffuseTexture = Lr
              }
            },
            metadata: Lr
          }, jp, gp), (0, pr.h)(null, null, YL, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: rr => "_useEmissiveAsIllumination" in rr,
              get: rr => rr._useEmissiveAsIllumination,
              set: (rr, Lr) => {
                rr._useEmissiveAsIllumination = Lr
              }
            },
            metadata: Lr
          }, fp, Hp), (0, pr.h)(null, null, iL, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: rr => "_linkEmissiveWithDiffuse" in rr,
              get: rr => rr._linkEmissiveWithDiffuse,
              set: (rr, Lr) => {
                rr._linkEmissiveWithDiffuse = Lr
              }
            },
            metadata: Lr
          }, Fp, ip), (0, pr.h)(null, null, DL, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: rr => "_useSpecularOverAlpha" in rr,
              get: rr => rr._useSpecularOverAlpha,
              set: (rr, Lr) => {
                rr._useSpecularOverAlpha = Lr
              }
            },
            metadata: Lr
          }, Tp, Jp), (0, pr.h)(null, null, JL, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: rr => "_useReflectionOverAlpha" in rr,
              get: rr => rr._useReflectionOverAlpha,
              set: (rr, Lr) => {
                rr._useReflectionOverAlpha = Lr
              }
            },
            metadata: Lr
          }, op, Op), (0, pr.h)(null, null, PL, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: rr => "_disableLighting" in rr,
              get: rr => rr._disableLighting,
              set: (rr, Lr) => {
                rr._disableLighting = Lr
              }
            },
            metadata: Lr
          }, Ip, Xp), (0, pr.h)(null, null, OL, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: rr => "_useObjectSpaceNormalMap" in rr,
              get: rr => rr._useObjectSpaceNormalMap,
              set: (rr, Lr) => {
                rr._useObjectSpaceNormalMap = Lr
              }
            },
            metadata: Lr
          }, mp, Gp), (0, pr.h)(null, null, dL, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: rr => "_useParallax" in rr,
              get: rr => rr._useParallax,
              set: (rr, Lr) => {
                rr._useParallax = Lr
              }
            },
            metadata: Lr
          }, zp, Up), (0, pr.h)(null, null, XL, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: rr => "_useParallaxOcclusion" in rr,
              get: rr => rr._useParallaxOcclusion,
              set: (rr, Lr) => {
                rr._useParallaxOcclusion = Lr
              }
            },
            metadata: Lr
          }, ts, ps), (0, pr.h)(null, null, hL, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: rr => "parallaxScaleBias" in rr,
              get: rr => rr.parallaxScaleBias,
              set: (rr, Lr) => {
                rr.parallaxScaleBias = Lr
              }
            },
            metadata: Lr
          }, Cs, bs), (0, pr.h)(null, null, mL, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: rr => "_roughness" in rr,
              get: rr => rr._roughness,
              set: (rr, Lr) => {
                rr._roughness = Lr
              }
            },
            metadata: Lr
          }, ks, Ss), (0, pr.h)(null, null, QL, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: rr => "indexOfRefraction" in rr,
              get: rr => rr.indexOfRefraction,
              set: (rr, Lr) => {
                rr.indexOfRefraction = Lr
              }
            },
            metadata: Lr
          }, ys, qs), (0, pr.h)(null, null, VL, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: rr => "invertRefractionY" in rr,
              get: rr => rr.invertRefractionY,
              set: (rr, Lr) => {
                rr.invertRefractionY = Lr
              }
            },
            metadata: Lr
          }, Bs, as), (0, pr.h)(null, null, zL, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: rr => "alphaCutOff" in rr,
              get: rr => rr.alphaCutOff,
              set: (rr, Lr) => {
                rr.alphaCutOff = Lr
              }
            },
            metadata: Lr
          }, es, Zs), (0, pr.h)(null, null, UL, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: rr => "_useLightmapAsShadowmap" in rr,
              get: rr => rr._useLightmapAsShadowmap,
              set: (rr, Lr) => {
                rr._useLightmapAsShadowmap = Lr
              }
            },
            metadata: Lr
          }, vs, ws), (0, pr.h)(null, null, Lt, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: rr => "_diffuseFresnelParameters" in rr,
              get: rr => rr._diffuseFresnelParameters,
              set: (rr, Lr) => {
                rr._diffuseFresnelParameters = Lr
              }
            },
            metadata: Lr
          }, cs, ls), (0, pr.h)(null, null, pt, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: rr => "_opacityFresnelParameters" in rr,
              get: rr => rr._opacityFresnelParameters,
              set: (rr, Lr) => {
                rr._opacityFresnelParameters = Lr
              }
            },
            metadata: Lr
          }, Hs, Es), (0, pr.h)(null, null, Kt, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: rr => "_reflectionFresnelParameters" in rr,
              get: rr => rr._reflectionFresnelParameters,
              set: (rr, Lr) => {
                rr._reflectionFresnelParameters = Lr
              }
            },
            metadata: Lr
          }, is, ns), (0, pr.h)(null, null, bt, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: rr => "_refractionFresnelParameters" in rr,
              get: rr => rr._refractionFresnelParameters,
              set: (rr, Lr) => {
                rr._refractionFresnelParameters = Lr
              }
            },
            metadata: Lr
          }, Ws, Ps), (0, pr.h)(null, null, St, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: rr => "_emissiveFresnelParameters" in rr,
              get: rr => rr._emissiveFresnelParameters,
              set: (rr, Lr) => {
                rr._emissiveFresnelParameters = Lr
              }
            },
            metadata: Lr
          }, As, ds), (0, pr.h)(null, null, Nt, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: rr => "_useReflectionFresnelFromSpecular" in rr,
              get: rr => rr._useReflectionFresnelFromSpecular,
              set: (rr, Lr) => {
                rr._useReflectionFresnelFromSpecular = Lr
              }
            },
            metadata: Lr
          }, Ms, hs), (0, pr.h)(null, null, qt, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: rr => "_useGlossinessFromSpecularMapAlpha" in rr,
              get: rr => rr._useGlossinessFromSpecularMapAlpha,
              set: (rr, Lr) => {
                rr._useGlossinessFromSpecularMapAlpha = Lr
              }
            },
            metadata: Lr
          }, Qs, Vs), (0, pr.h)(null, null, et, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: rr => "_maxSimultaneousLights" in rr,
              get: rr => rr._maxSimultaneousLights,
              set: (rr, Lr) => {
                rr._maxSimultaneousLights = Lr
              }
            },
            metadata: Lr
          }, rK, LK), (0, pr.h)(null, null, vt, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: rr => "_invertNormalMapX" in rr,
              get: rr => rr._invertNormalMapX,
              set: (rr, Lr) => {
                rr._invertNormalMapX = Lr
              }
            },
            metadata: Lr
          }, sK, KK), (0, pr.h)(null, null, xt, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: rr => "_invertNormalMapY" in rr,
              get: rr => rr._invertNormalMapY,
              set: (rr, Lr) => {
                rr._invertNormalMapY = Lr
              }
            },
            metadata: Lr
          }, kK, SK), (0, pr.h)(null, null, gt, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: rr => "_twoSidedLighting" in rr,
              get: rr => rr._twoSidedLighting,
              set: (rr, Lr) => {
                rr._twoSidedLighting = Lr
              }
            },
            metadata: Lr
          }, yK, qK), (0, pr.h)(null, null, lt, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: rr => "_applyDecalMapAfterDetailMap" in rr,
              get: rr => rr._applyDecalMapAfterDetailMap,
              set: (rr, Lr) => {
                rr._applyDecalMapAfterDetailMap = Lr
              }
            },
            metadata: Lr
          }, eK, ZK), Lr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Lr
          })
        })(), rr.ForceGLSL = !1, rr._ShaderLoader = new gr.c((() => [Promise.all([tr.e(651), tr.e(650)]).then((() => tr(55133))), Promise.all([tr.e(656), tr.e(652), tr.e(665), tr.e(655)]).then((() => tr(55331)))]), (() => [Promise.all([tr.e(672), tr.e(667)]).then((() => tr(55488))), Promise.all([tr.e(673), tr.e(683), tr.e(669)]).then((() => tr(55667)))])), rr
      })(),
      Tr = !1;

    function Jr() {
      Tr || (Tr = !0, (0, Nr.h)(), (0, Hr.h)("BABYLON.StandardMaterial", Dr), Cr.f.DefaultMaterialFactory = rr => new Dr("default material", rr))
    }
    Object.getOwnPropertyDescriptor(Dr.prototype, "decalMap") || Object.defineProperty(Dr.prototype, "decalMap", (0, Er.e)("StandardMaterial", "decalMap"))
  },
  43171: (rr, Lr, tr) => {
    function pr(rr) {
      return class extends rr {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  43160: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr
    });
    class pr {
      constructor(rr, Lr) {
        this._webGL = {
          load: rr,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: Lr,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(rr) {
        const Lr = 1 === rr ? this._webGPU : this._webGL;
        return Lr.loaded ? void 0 : async () => {
          await this._loadAsync(Lr)
        }
      }
      async _loadAsync(rr) {
        if (rr.loaded) return;
        let Lr = rr.loadPromise;
        const tr = null === Lr;
        tr && (Lr = Promise.all(rr.load()), rr.loadPromise = Lr);
        let pr = !1;
        try {
          await Lr, pr = !0
        } finally {
          tr && this._completeLoad(rr, pr)
        }
      }
      _completeLoad(rr, Lr) {
        rr.loaded = Lr, rr.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);