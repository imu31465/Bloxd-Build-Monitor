export const id = 312;
export const ids = [312];
export const modules = {
  43709: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(43346);

    function pV(VV) {
      return class extends VV {
        constructor() {
          super(...arguments);
          const VV = new.target;
          if (!VV[Symbol.metadata]) {
            const XV = Object.getPrototypeOf(VV)?.[Symbol.metadata];
            VV[Symbol.metadata] = XV ? Object.create(XV) : {}
          }
          const XV = (0, tV.e)(VV[Symbol.metadata]);
          XV._imageProcessingConfiguration || (XV._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(VV) {
          this._attachImageProcessingConfiguration(VV), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(VV) {
          VV !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !VV && this.xJ ? this._imageProcessingConfiguration = this.xJ().imageProcessingConfiguration : VV && (this._imageProcessingConfiguration = VV), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(VV) {
          this.imageProcessingConfiguration.colorCurvesEnabled = VV
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(VV) {
          this.imageProcessingConfiguration.colorGradingEnabled = VV
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(VV) {
          this._imageProcessingConfiguration.toneMappingEnabled = VV
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(VV) {
          this._imageProcessingConfiguration.exposure = VV
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(VV) {
          this._imageProcessingConfiguration.contrast = VV
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(VV) {
          this._imageProcessingConfiguration.colorGradingTexture = VV
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(VV) {
          this._imageProcessingConfiguration.colorCurves = VV
        }
      }
    }
  },
  43605: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      e: () => pV
    });
    var tV = PV(43612);

    function pV(VV) {
      return class extends VV {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class fV extends tV.d {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  43672: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => cV
    });
    var tV = PV(43335),
      pV = PV(43615),
      fV = PV(43343),
      IV = PV(43661),
      SV = PV(43612),
      gV = PV(43675),
      jV = PV(43650);
    class ZV extends SV.d {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let cV = (() => {
      var VV, XV, PV, SV;
      let cV, bV, kV, LV, TV, wV, nV = gV.c,
        eV = [],
        sV = [],
        YV = [],
        UV = [],
        CV = [],
        lV = [],
        EV = [],
        OV = [],
        FV = [],
        KV = [],
        rV = [],
        WV = [];
      return VV = class extends nV {
        get texture() {
          return (0, tV.c)(this, XV, "f")
        }
        set texture(VV) {
          (0, tV.g)(this, XV, VV, "f")
        }
        get normalBlendMethod() {
          return (0, tV.c)(this, PV, "f")
        }
        set normalBlendMethod(VV) {
          (0, tV.g)(this, PV, VV, "f")
        }
        get isEnabled() {
          return (0, tV.c)(this, SV, "f")
        }
        set isEnabled(VV) {
          (0, tV.g)(this, SV, VV, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(VV) {
          let fV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(VV, "DetailMap", 140, new ZV, fV), this._texture = null, XV.set(this, (0, tV.k)(this, eV, void 0)), this.diffuseBlendLevel = ((0, tV.k)(this, sV), (0, tV.k)(this, YV, 1)), this.roughnessBlendLevel = ((0, tV.k)(this, UV), (0, tV.k)(this, CV, 1)), this.bumpLevel = ((0, tV.k)(this, lV), (0, tV.k)(this, EV, 1)), this._normalBlendMethod = ((0, tV.k)(this, OV), pV.e.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), PV.set(this, (0, tV.k)(this, FV, void 0)), this._isEnabled = ((0, tV.k)(this, KV), !1), SV.set(this, (0, tV.k)(this, rV, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, tV.k)(this, WV), this._internalMarkAllSubMeshesAsTexturesDirty = VV._dirtyCallbacks[1]
        }
        isReadyForSubMesh(VV, XV, PV) {
          return !this._isEnabled || !(VV._areTexturesDirty && XV.texturesEnabled && PV.getCaps().standardDerivatives && this._texture && IV.b.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(VV, XV) {
          if (this._isEnabled) {
            VV.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const PV = XV.QL();
            VV._areTexturesDirty && (PV.getCaps().standardDerivatives && this._texture && IV.b.DetailTextureEnabled && this._isEnabled ? ((0, jV.Z)(this._texture, VV, "DETAIL"), VV.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : VV.DETAIL = !1)
          } else VV.DETAIL = !1
        }
        bindForSubMesh(VV, XV) {
          if (!this._isEnabled) return;
          const PV = this._material.isFrozen;
          VV.useUbo && PV && VV.isSync || this._texture && IV.b.DetailTextureEnabled && (VV.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, jV.x)(this._texture, VV, "detail")), XV.texturesEnabled && this._texture && IV.b.DetailTextureEnabled && VV.setTexture("detailSampler", this._texture)
        }
        hasTexture(VV) {
          return this._texture === VV
        }
        getActiveTextures(VV) {
          this._texture && VV.push(this._texture)
        }
        getAnimatables(VV) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && VV.push(this._texture)
        }
        dispose(VV) {
          VV && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(VV) {
          VV.push("detailSampler")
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
      }, XV = new WeakMap, PV = new WeakMap, SV = new WeakMap, (() => {
        const XV = "function" === typeof Symbol && Symbol.metadata ? Object.create(nV[Symbol.metadata] ?? null) : void 0;
        cV = [(0, fV.C)("detailTexture"), (0, fV.g)("_markAllSubMeshesAsTexturesDirty")], bV = [(0, fV.K)()], kV = [(0, fV.K)()], LV = [(0, fV.K)()], TV = [(0, fV.K)(), (0, fV.g)("_markAllSubMeshesAsTexturesDirty")], wV = [(0, fV.K)(), (0, fV.g)("_markAllSubMeshesAsTexturesDirty")], (0, tV.j)(VV, null, cV, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: VV => "texture" in VV,
            get: VV => VV.texture,
            set: (VV, XV) => {
              VV.texture = XV
            }
          },
          metadata: XV
        }, eV, sV), (0, tV.j)(VV, null, TV, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: VV => "normalBlendMethod" in VV,
            get: VV => VV.normalBlendMethod,
            set: (VV, XV) => {
              VV.normalBlendMethod = XV
            }
          },
          metadata: XV
        }, FV, KV), (0, tV.j)(VV, null, wV, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "isEnabled" in VV,
            get: VV => VV.isEnabled,
            set: (VV, XV) => {
              VV.isEnabled = XV
            }
          },
          metadata: XV
        }, rV, WV), (0, tV.j)(null, null, bV, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: VV => "diffuseBlendLevel" in VV,
            get: VV => VV.diffuseBlendLevel,
            set: (VV, XV) => {
              VV.diffuseBlendLevel = XV
            }
          },
          metadata: XV
        }, YV, UV), (0, tV.j)(null, null, kV, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: VV => "roughnessBlendLevel" in VV,
            get: VV => VV.roughnessBlendLevel,
            set: (VV, XV) => {
              VV.roughnessBlendLevel = XV
            }
          },
          metadata: XV
        }, CV, lV), (0, tV.j)(null, null, LV, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: VV => "bumpLevel" in VV,
            get: VV => VV.bumpLevel,
            set: (VV, XV) => {
              VV.bumpLevel = XV
            }
          },
          metadata: XV
        }, EV, OV), XV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XV
        })
      })(), VV
    })()
  },
  43612: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    class tV {
      constructor(VV) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = VV, VV)
          for (const XV in VV) Object.prototype.hasOwnProperty.call(VV, XV) && this._setDefaultValue(XV)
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
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || VV, this._isDirty = !0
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
        for (const VV of Object.keys(this)) "_" !== VV[0] && this._keys.push(VV);
        if (this._externalProperties)
          for (const VV in this._externalProperties) - 1 === this._keys.indexOf(VV) && this._keys.push(VV)
      }
      isEqual(VV) {
        if (this._keys.length !== VV._keys.length) return !1;
        for (let XV = 0; XV < this._keys.length; XV++) {
          const PV = this._keys[XV];
          if (this[PV] !== VV[PV]) return !1
        }
        return !0
      }
      cloneTo(VV) {
        this._keys.length !== VV._keys.length && (VV._keys = this._keys.slice(0));
        for (let XV = 0; XV < this._keys.length; XV++) {
          const PV = this._keys[XV];
          VV[PV] = this[PV]
        }
      }
      reset() {
        for (const VV of this._keys) this._setDefaultValue(VV)
      }
      _setDefaultValue(VV) {
        const XV = this._externalProperties?.[VV]?.type ?? typeof this[VV],
          PV = this._externalProperties?.[VV]?.default;
        switch (XV) {
          case "number":
            this[VV] = PV ?? 0;
            break;
          case "string":
            this[VV] = PV ?? "";
            break;
          default:
            this[VV] = PV ?? !1
        }
      }
      toString() {
        let VV = "";
        for (let XV = 0; XV < this._keys.length; XV++) {
          const PV = this._keys[XV],
            tV = this[PV];
          switch (typeof tV) {
            case "number":
            case "string":
              VV += "#define " + PV + " " + tV + "\n";
              break;
            default:
              tV && (VV += "#define " + PV + "\n")
          }
        }
        return VV
      }
    }
  },
  43689: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      c: () => IV,
      e: () => fV
    });
    var tV, pV = PV(39969);

    function fV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const tV = XV(VV);
      if (!Number.isInteger(tV) || tV < 0 || tV > PV) throw new Error(`Invalid geometry object ID ${tV} for mesh "${VV.name}". Object IDs must be integers between 0 and 0x${PV.toString(16).toUpperCase()}.`);
      return tV
    }

    function IV(VV, XV) {
      const PV = XV(VV);
      if (!Number.isInteger(PV) || PV < 0 || PV > 255 || 0 !== PV && 0 === (63 & PV)) throw new Error(`Invalid geometry mesh-blending tag ${PV} for mesh "${VV.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return PV
    }! function(VV) {
      VV[VV.Zero = 0] = "Zero", VV[VV.One = 1] = "One", VV[VV.MaxViewZ = 2] = "MaxViewZ", VV[VV.NoClear = 3] = "NoClear"
    }(tV || (tV = {}));
    class SV {
      static CreateConfiguration(VV) {
        return SV._Configurations[VV] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: pV.b.Zero(),
          currentViewProjection: pV.b.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, SV._Configurations[VV]
      }
      static DeleteConfiguration(VV) {
        delete SV._Configurations[VV]
      }
      static GetConfiguration(VV) {
        return SV._Configurations[VV]
      }
      static _PrepareConfiguration(VV, XV, PV) {
        const tV = SV._Configurations[VV];
        tV._attachments = XV, tV._colorAttachments = PV, tV._mrtCount = XV.length;
        let pV = "#define PREPASS\n";
        for (const fV of SV.GeometryTextureDescriptions) {
          const VV = tV.defines[fV.defineIndex];
          void 0 !== VV && (pV += `#define ${fV.define}\n#define ${fV.defineIndex} ${VV}\n`)
        }
        tV.objectIdIsRedFormat && (pV += "#define PREPASS_OBJECT_ID_R8\n"), tV._defines = pV + `#define SCENE_MRT_COUNT ${XV.length}\n`
      }
      static _PrepareStringDefines(VV, XV) {
        const PV = SV._Configurations[VV];
        return !!PV?._defines && (XV.push(PV._defines), !0)
      }
      static _BindAttachmentsForEffect(VV, XV) {
        const PV = SV._Configurations[VV.currentRenderPassId];
        return !PV?._attachments || (VV.bindAttachments(XV._multiTarget ? PV._attachments : PV._colorAttachments), XV._multiTarget || void 0 !== PV.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(VV) {
        const XV = SV._Configurations[VV.currentRenderPassId];
        XV?._colorAttachments && VV.bindAttachments(XV._colorAttachments)
      }
      static _BindColorAttachments(VV) {
        const XV = SV._Configurations[VV.currentRenderPassId];
        return !XV?._colorAttachments || (VV.bindAttachments(XV._colorAttachments), void 0 !== XV.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(VV) {
        const XV = SV._Configurations[VV.currentRenderPassId];
        return !XV?._colorAttachments || void 0 !== XV.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(VV, XV) {
        const PV = SV._Configurations[VV.currentRenderPassId];
        if (!PV) return;
        const tV = VV.getAlphaMode(),
          pV = void 0 === PV.defines.PREPASS_COLOR_INDEX || 2 === tV || 1 === tV || 17 === tV;
        XV.setFloat("geometryZeroAlphaDiscard", pV ? 1 : 0)
      }
      static AddUniformsAndSamplers(VV, XV) {
        VV.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(VV, XV) {
        for (const PV of XV)
          if (PV.YF)
            for (const XV of PV.YF) XV._removeDrawWrapper(VV)
      }
      static PrepareDefines(VV, XV, PV) {
        if (!PV._arePrePassDirty) return;
        const tV = SV._Configurations[VV];
        if (!tV) return;
        PV.PREPASS = !0;
        let pV = 0;
        for (let fV = 0; fV < SV.GeometryTextureDescriptions.length; fV++) {
          const VV = SV.GeometryTextureDescriptions[fV],
            XV = VV.define,
            IV = VV.defineIndex,
            gV = tV.defines[IV];
          void 0 !== gV ? (PV[XV] = !0, PV[IV] = gV, pV++) : (PV[XV] = !1, delete PV[IV])
        }
        PV.PREPASS_OBJECT_ID_R8 = tV.objectIdIsRedFormat, PV.SCENE_MRT_COUNT = tV._mrtCount ?? pV, PV.BONES_VELOCITY_ENABLED = XV.useBones && XV.computeBonesUsingShaders && XV.skeleton && !XV.skeleton.isUsingTextureForMatrices && -1 === tV.excludedSkinnedMesh.indexOf(XV)
      }
      static Bind(VV, XV, PV, tV, pV) {
        const gV = SV._Configurations[VV];
        if (!gV) return;
        const jV = PV.xJ(),
          ZV = jV.QL();
        if (gV.reverseCulling && ZV.setStateCullFaceType(jV._mirroredCameraPosition ? pV.cullBackFaces : !pV.cullBackFaces), void 0 !== gV.defines.PREPASS_OBJECT_ID_INDEX) {
          const VV = gV.objectIdIsRedFormat ? 255 : 16777215;
          let tV = PV.uniqueId;
          if (gV.objectIdProvider) tV = fV(PV, gV.objectIdProvider, VV);
          else if (tV > VV) throw new Error(`Invalid geometry object ID ${tV} for mesh "${PV.name}". Object IDs must be integers between 0 and 0x${VV.toString(16).toUpperCase()}.`);
          XV.setFloat("objectId", tV)
        }
        if (void 0 !== gV.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const VV = gV.meshBlendTagProvider ? IV(PV, gV.meshBlendTagProvider) : PV.meshBlendingTag;
          XV.setInt("meshBlendTag", VV)
        }
        if (void 0 !== gV.defines.PREPASS_VELOCITY_INDEX || void 0 !== gV.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const VV = gV._currentWorldMatrices ?? (gV._currentWorldMatrices = {}),
            pV = gV._worldMatrixFrameIds ?? (gV._worldMatrixFrameIds = {});
          if (VV[PV.uniqueId] || (VV[PV.uniqueId] = tV.clone(), gV.previousWorldMatrices[PV.uniqueId] = tV.clone()), pV[PV.uniqueId] !== ZV.frameId && (gV.previousWorldMatrices[PV.uniqueId].oB(VV[PV.uniqueId]), pV[PV.uniqueId] = ZV.frameId), VV[PV.uniqueId].oB(tV), -1 === gV.lastUpdateFrameId ? (gV.lastUpdateFrameId = ZV.frameId, gV.previousViewProjection.oB(jV.getTransformMatrix()), gV.currentViewProjection.oB(jV.getTransformMatrix())) : gV.currentViewProjection.updateFlag !== jV.getTransformMatrix().updateFlag ? (gV.lastUpdateFrameId = ZV.frameId, gV.previousViewProjection.oB(gV.currentViewProjection), gV.currentViewProjection.oB(jV.getTransformMatrix())) : gV.lastUpdateFrameId !== ZV.frameId && (gV.lastUpdateFrameId = ZV.frameId, gV.previousViewProjection.oB(gV.currentViewProjection)), XV.setMatrix("previousWorld", gV.previousWorldMatrices[PV.uniqueId]), XV.setMatrix("previousViewProjection", gV.previousViewProjection), PV.useBones && PV.computeBonesUsingShaders && PV.skeleton) {
            const VV = PV.skeleton;
            if (!VV.isUsingTextureForMatrices || -1 === XV.getUniformIndex("boneTextureInfo")) {
              const tV = VV.getTransformMatrices(PV);
              tV && (gV.previousBones[PV.uniqueId] || (gV.previousBones[PV.uniqueId] = tV.slice()), XV.setMatrices("mPreviousBones", gV.previousBones[PV.uniqueId]), gV.previousBones[PV.uniqueId].set(tV))
            }
          }
        }
      }
    }
    SV.GeometryTextureDescriptions = [{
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
    }], SV._Configurations = {}
  },
  43675: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => bV,
      d: () => LV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(43224),
      IV = PV(43189);
    const SV = new RegExp("^([gimus]+)!");
    class gV {
      constructor(VV) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = VV, this._scene = VV.xJ(), this._engine = this._scene.QL()
      }
      _addPlugin(VV) {
        for (let tV = 0; tV < this._plugins.length; ++tV)
          if (this._plugins[tV].name === VV.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !VV.isCompatible(this._material.shaderLanguage)) throw `The plugin "${VV.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const XV = VV.getClassName();
        gV._MaterialPluginClassToMainDefine[XV] || (gV._MaterialPluginClassToMainDefine[XV] = "MATERIALPLUGIN_" + ++gV._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (VV, XV) => this._handlePluginEvent(VV, XV), this._plugins.push(VV), this._plugins.sort(((VV, XV) => VV.priority - XV.priority)), this._codeInjectionPoints = {};
        const PV = {};
        PV[gV._MaterialPluginClassToMainDefine[XV]] = {
          type: "boolean",
          default: !0
        };
        for (const tV of this._plugins) tV.collectDefines(PV), this._collectPointNames("vertex", tV.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", tV.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = PV, !0
      }
      _activatePlugin(VV) {
        -1 === this._activePlugins.indexOf(VV) && (this._activePlugins.push(VV), this._activePlugins.sort(((VV, XV) => VV.priority - XV.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), VV.registerForExtraEvents && (this._activePluginsForExtraEvents.push(VV), this._activePluginsForExtraEvents.sort(((VV, XV) => VV.priority - XV.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(VV) {
        for (let XV = 0; XV < this._plugins.length; ++XV)
          if (this._plugins[XV].name === VV) return this._plugins[XV];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(VV) {
        let XV = !0;
        for (const PV of this._activePlugins) XV = XV && PV.isReadyForSubMesh(VV.defines, this._scene, this._engine, VV.subMesh);
        VV.isReadyForSubMesh = XV
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(VV) {
        for (const XV of this._activePlugins) XV.prepareDefinesBeforeAttributes(VV.defines, this._scene, VV.mesh)
      }
      _handlePluginEventPrepareDefines(VV) {
        for (const XV of this._activePlugins) XV.prepareDefines(VV.defines, this._scene, VV.mesh)
      }
      _handlePluginEventHardBindForSubMesh(VV) {
        for (const XV of this._activePluginsForExtraEvents) XV.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, VV.subMesh)
      }
      _handlePluginEventBindForSubMesh(VV) {
        for (const XV of this._activePlugins) XV.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, VV.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(VV) {
        let XV = !1;
        for (const PV of this._activePluginsForExtraEvents)
          if (XV = PV.hasRenderTargetTextures(), XV) break;
        VV.hasRenderTargetTextures = XV
      }
      _handlePluginEventFillRenderTargetTextures(VV) {
        for (const XV of this._activePluginsForExtraEvents) XV.fillRenderTargetTextures(VV.renderTargets)
      }
      _handlePluginEvent(VV, XV) {
        switch (VV) {
          case 512: {
            const VV = XV;
            for (const XV of this._activePlugins) XV.getActiveTextures(VV.activeTextures);
            break
          }
          case 256: {
            const VV = XV;
            for (const XV of this._activePlugins) XV.getAnimatables(VV.animatables);
            break
          }
          case 1024: {
            const VV = XV;
            let PV = !1;
            for (const XV of this._activePlugins)
              if (PV = XV.hasTexture(VV.texture), PV) break;
            VV.hasTexture = PV;
            break
          }
          case 2: {
            const VV = XV;
            for (const XV of this._plugins) XV.dispose(VV.forceDisposeTextures);
            break
          }
          case 4:
            XV.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const VV = XV;
            for (const XV of this._activePlugins) VV.fallbackRank = XV.addFallbacks(VV.defines, VV.fallbacks, VV.fallbackRank), XV.getAttributes(VV.attributes, this._scene, VV.mesh);
            this._uniformList.length > 0 && VV.uniforms.push(...this._uniformList), this._samplerList.length > 0 && VV.samplers.push(...this._samplerList), this._uboList.length > 0 && VV.uniformBuffersNames.push(...this._uboList), VV.customCode = this._injectCustomCode(VV, VV.customCode);
            break
          }
          case 8: {
            const VV = XV;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const PV = 1 === this._material.shaderLanguage;
            for (const XV of this._plugins) {
              const tV = XV.getUniforms(this._material.shaderLanguage);
              if (tV) {
                if (tV.ubo)
                  for (const XV of tV.ubo) {
                    if (XV.size && XV.type) {
                      const tV = XV.arraySize ?? 0;
                      if (VV.ubo.addUniform(XV.name, XV.size, tV), PV) {
                        let VV;
                        switch (XV.type) {
                          case "mat4":
                            VV = "mat4x4f";
                            break;
                          case "float":
                            VV = "f32";
                            break;
                          default:
                            VV = `${XV.type}f`
                        }
                        this._uboDeclaration += tV > 0 ? `uniform ${XV.name}: array<${VV}, ${tV}>;\n` : `uniform ${XV.name}: ${VV};\n`
                      } else this._uboDeclaration += `${XV.type} ${XV.name}${tV>0?`[${tV}]`:""};\n`
                    }
                    this._uniformList.push(XV.name)
                  }
                tV.vertex && (this._vertexDeclaration += tV.vertex + "\n"), tV.fragment && (this._fragmentDeclaration += tV.fragment + "\n"), tV.externalUniforms && this._uniformList.push(...tV.externalUniforms)
              }
              XV.getSamplers(this._samplerList), XV.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(VV, XV) {
        if (XV)
          for (const PV in XV) this._codeInjectionPoints[VV] || (this._codeInjectionPoints[VV] = {}), this._codeInjectionPoints[VV][PV] = !0
      }
      _injectCustomCode(VV, XV) {
        return (PV, tV) => {
          XV && (tV = XV(PV, tV)), this._uboDeclaration && (tV = tV.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (tV = tV.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (tV = tV.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const pV = this._codeInjectionPoints?.[PV];
          if (!pV) return tV;
          let gV = null;
          for (let XV in pV) {
            let pV = "";
            for (const tV of this._activePlugins) {
              const SV = this._material.shaderLanguage;
              let jV = tV.getCustomCode(PV, SV)?.[XV];
              jV && (tV.resolveIncludes && (null === gV && (gV = {
                defines: [],
                indexParameters: VV.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: IV.d.GetShadersRepository(SV),
                includesShadersStore: IV.d.GetIncludesShadersStore(SV),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                UfV: this._engine.UfV,
                processCodeAfterIncludes: void 0
              }), gV.isFragment = "fragment" === PV, (0, fV.h)(jV, gV, (VV => jV = VV))), pV += jV + "\n")
            }
            if (pV.length > 0)
              if ("!" === XV.charAt(0)) {
                XV = XV.substring(1);
                let VV = "g";
                if ("!" === XV.charAt(0)) VV = "", XV = XV.substring(1);
                else {
                  const PV = SV.exec(XV);
                  PV && PV.length >= 2 && (VV = PV[1], XV = XV.substring(VV.length + 1))
                }
                VV.indexOf("g") < 0 && (VV += "g");
                const PV = new RegExp(XV, VV);
                let fV = PV.exec(tV);
                for (; null !== fV;) {
                  const {
                    index: VV
                  } = fV, XV = jV(pV, fV);
                  tV = tV.substring(0, VV) + XV + tV.substring(VV + fV[0].length), PV.lastIndex = VV + XV.length, fV = PV.exec(tV)
                }
              } else {
                const VV = "#define " + XV;
                tV = tV.replace(VV, "\n" + pV + "\n" + VV)
              }
          }
          return tV
        }
      }
    }
    gV._MaterialPluginClassToMainDefine = {}, gV._MaterialPluginCounter = 0;

    function jV(VV, XV) {
      return VV.replace(/\$(\d+)/g, ((VV, PV) => {
        const tV = Number(PV);
        return tV < XV.length ? XV[tV] : ""
      }))
    }
    var ZV = PV(43358),
      cV = PV(40011);
    let bV = (() => {
        var VV;
        let XV, PV, fV, IV, SV = [],
          jV = [],
          cV = [],
          bV = [],
          kV = [],
          LV = [],
          TV = [],
          wV = [];
        return VV = class {
          isCompatible(VV) {
            return 0 === VV
          }
          _enable(VV) {
            VV && this._pluginManager._activatePlugin(this)
          }
          constructor(VV, XV, PV, pV) {
            let fV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              ZV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, tV.k)(this, SV, void 0), this.priority = ((0, tV.k)(this, jV), (0, tV.k)(this, cV, 500)), this.resolveIncludes = ((0, tV.k)(this, bV), (0, tV.k)(this, kV, !1)), this.registerForExtraEvents = ((0, tV.k)(this, LV), (0, tV.k)(this, TV, !1)), this.doNotSerialize = ((0, tV.k)(this, wV), !1), this._material = VV, this.name = XV, this.priority = PV, this.resolveIncludes = ZV, VV.pluginManager || (VV.pluginManager = new gV(VV), VV.HJ.add((() => {
              VV.pluginManager = void 0
            }))), this._pluginDefineNames = pV, this._pluginManager = VV.pluginManager, fV && this._pluginManager._addPlugin(this), IV && this._enable(!0), this.markAllDefinesAsDirty = VV._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(VV, XV, PV, tV) {
            return !0
          }
          hardBindForSubMesh(VV, XV, PV, tV) {}
          bindForSubMesh(VV, XV, PV, tV) {}
          dispose(VV) {}
          getCustomCode(VV) {
            return null
          }
          collectDefines(VV) {
            if (this._pluginDefineNames)
              for (const XV of Object.keys(this._pluginDefineNames)) {
                if ("_" === XV[0]) continue;
                const PV = typeof this._pluginDefineNames[XV];
                VV[XV] = {
                  type: "number" === PV ? "number" : "string" === PV ? "string" : "boolean" === PV ? "boolean" : "object",
                  default: this._pluginDefineNames[XV]
                }
              }
          }
          prepareDefinesBeforeAttributes(VV, XV, PV) {}
          prepareDefines(VV, XV, PV) {}
          hasTexture(VV) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(VV) {}
          getActiveTextures(VV) {}
          getAnimatables(VV) {}
          addFallbacks(VV, XV, PV) {
            return PV
          }
          getSamplers(VV) {}
          getAttributes(VV, XV, PV) {}
          getUniformBuffersNames(VV) {}
          getUniforms() {
            return {}
          }
          copyTo(VV) {
            ZV.b.Clone((() => VV), this)
          }
          serialize() {
            return ZV.b.Serialize(this)
          }
          parse(VV, XV, PV) {
            ZV.b.Parse((() => this), VV, XV, PV)
          }
        }, (() => {
          const gV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], IV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: VV => "name" in VV,
              get: VV => VV.name,
              set: (VV, XV) => {
                VV.name = XV
              }
            },
            metadata: gV
          }, SV, jV), (0, tV.j)(null, null, PV, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: VV => "priority" in VV,
              get: VV => VV.priority,
              set: (VV, XV) => {
                VV.priority = XV
              }
            },
            metadata: gV
          }, cV, bV), (0, tV.j)(null, null, fV, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: VV => "resolveIncludes" in VV,
              get: VV => VV.resolveIncludes,
              set: (VV, XV) => {
                VV.resolveIncludes = XV
              }
            },
            metadata: gV
          }, kV, LV), (0, tV.j)(null, null, IV, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: VV => "registerForExtraEvents" in VV,
              get: VV => VV.registerForExtraEvents,
              set: (VV, XV) => {
                VV.registerForExtraEvents = XV
              }
            },
            metadata: gV
          }, TV, wV), gV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gV
          })
        })(), VV
      })(),
      kV = !1;

    function LV() {
      kV || (kV = !0, (0, cV.g)("BABYLON.MaterialPluginBase", bV))
    }
  },
  43600: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    class tV {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(VV) {
        VV.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(VV) {}
      bindForSubMesh(VV, XV, PV, tV, pV) {
        if (XV.prePassRenderer && XV.prePassRenderer.enabled && XV.prePassRenderer.currentRTisSceneRT && (-1 !== XV.prePassRenderer.getIndex(2) || -1 !== XV.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[PV.uniqueId] || (this.previousWorldMatrices[PV.uniqueId] = tV.clone()), this.previousViewProjection || (this.previousViewProjection = XV.getTransformMatrix().clone(), this.currentViewProjection = XV.getTransformMatrix().clone());
          const pV = XV.QL();
          this.currentViewProjection.updateFlag !== XV.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = pV.frameId, this.previousViewProjection.oB(this.currentViewProjection), this.currentViewProjection.oB(XV.getTransformMatrix())) : this._lastUpdateFrameId !== pV.frameId && (this._lastUpdateFrameId = pV.frameId, this.previousViewProjection.oB(this.currentViewProjection)), VV.setMatrix("previousWorld", this.previousWorldMatrices[PV.uniqueId]), VV.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[PV.uniqueId] = tV.clone()
        }
      }
    }
  },
  43702: (VV, XV, PV) => {
    function tV(VV) {
      return class extends VV {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  43591: (VV, XV, PV) => {
    PV.d(XV, {
      StandardMaterial: () => tV.h
    });
    var tV = PV(43594);
    (0, tV.d)()
  },
  43594: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => vV,
      h: () => zV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(43448),
      IV = PV(43431),
      SV = PV(40089),
      gV = PV(43483),
      jV = PV(43600),
      ZV = PV(43605),
      cV = PV(43455),
      bV = PV(43615),
      kV = PV(43612),
      LV = PV(43665),
      TV = PV(43661),
      wV = PV(43669),
      nV = PV(43672),
      eV = PV(43659),
      sV = PV(43678),
      YV = PV(43650),
      UV = PV(43358),
      CV = PV(43686),
      lV = PV(43689),
      EV = PV(43696),
      OV = PV(43702),
      FV = PV(43709),
      KV = PV(40011),
      rV = PV(43221);
    const WV = {
      effect: null,
      subMesh: null
    };
    class dV extends((0, OV.b)((0, EV.d)(kV.d))) {}
    class aV extends((0, ZV.e)(dV)) {
      constructor(VV) {
        super(VV), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class iV extends((0, FV.d)(LV.b)) {}
    let zV = (() => {
        var VV, XV, ZV, kV, EV, OV, FV, KV, rV, dV, zV, uV, vV, DV, BV, QV, oV, hV, qV, GV, JV, NV, RV, MV, AV, yV, xV, HV, mV, VX, XX, PX, tX;
        let pX, fX, IX, SX, gX, jX, ZX, cX, bX, kX, LX, TX, wX, nX, eX, sX, YX, UX, CX, lX, EX, OX, FX, KX, rX, WX, dX, aX, iX, zX, uX, vX, DX, BX, QX, oX, hX, qX, GX, JX, NX, RX, MX, AX, yX, xX, HX, mX, VP, XP, PP, tP, pP, fP, IP, SP, gP, jP, ZP, cP, bP, kP, LP, TP, wP, nP, eP, sP, YP, UP, CP, lP, EP, OP = iV,
          FP = [],
          KP = [],
          rP = [],
          WP = [],
          dP = [],
          aP = [],
          iP = [],
          zP = [],
          uP = [],
          vP = [],
          DP = [],
          BP = [],
          QP = [],
          oP = [],
          hP = [],
          qP = [],
          GP = [],
          JP = [],
          NP = [],
          RP = [],
          MP = [],
          AP = [],
          yP = [],
          xP = [],
          HP = [],
          mP = [],
          Vt = [],
          Xt = [],
          Pt = [],
          tt = [],
          pt = [],
          ft = [],
          It = [],
          St = [],
          gt = [],
          jt = [],
          Zt = [],
          ct = [],
          bt = [],
          kt = [],
          Lt = [],
          Tt = [],
          wt = [],
          nt = [],
          et = [],
          st = [],
          Yt = [],
          Ut = [],
          Ct = [],
          lt = [],
          Et = [],
          Ot = [],
          Ft = [],
          Kt = [],
          rt = [],
          Wt = [],
          dt = [],
          it = [],
          zt = [],
          ut = [],
          vt = [],
          Dt = [],
          Bt = [],
          Qt = [],
          ot = [],
          ht = [],
          qt = [],
          Gt = [],
          Jt = [],
          Nt = [],
          Rt = [],
          Mt = [],
          At = [],
          yt = [],
          xt = [],
          Ht = [],
          mt = [],
          Vp = [],
          Xp = [],
          Pp = [],
          tp = [],
          pp = [],
          fp = [],
          Ip = [],
          Sp = [],
          gp = [],
          jp = [],
          Zp = [],
          cp = [],
          bp = [],
          kp = [],
          Lp = [],
          Tp = [],
          wp = [],
          np = [],
          ep = [],
          sp = [],
          Yp = [],
          Up = [],
          Cp = [],
          lp = [],
          Ep = [],
          Op = [],
          Fp = [],
          Kp = [],
          rp = [],
          Wp = [],
          dp = [],
          ap = [],
          ip = [],
          zp = [],
          vp = [],
          Dp = [],
          Bp = [],
          Qp = [],
          op = [],
          hp = [],
          qp = [],
          Gp = [],
          Jp = [],
          Np = [],
          Rp = [],
          Mp = [],
          Ap = [],
          yp = [],
          xp = [],
          Hp = [],
          mp = [],
          Vf = [],
          Xf = [],
          Pf = [],
          tf = [],
          pf = [],
          ff = [],
          If = [],
          Sf = [],
          gf = [],
          jf = [],
          Zf = [],
          bf = [],
          kf = [],
          Lf = [],
          Tf = [],
          wf = [],
          nf = [],
          ef = [];
        return VV = class extends OP {
          get diffuseTexture() {
            return (0, tV.c)(this, XV, "f")
          }
          set diffuseTexture(VV) {
            (0, tV.g)(this, XV, VV, "f")
          }
          get ambientTexture() {
            return (0, tV.c)(this, ZV, "f")
          }
          set ambientTexture(VV) {
            (0, tV.g)(this, ZV, VV, "f")
          }
          get opacityTexture() {
            return (0, tV.c)(this, kV, "f")
          }
          set opacityTexture(VV) {
            (0, tV.g)(this, kV, VV, "f")
          }
          get reflectionTexture() {
            return (0, tV.c)(this, EV, "f")
          }
          set reflectionTexture(VV) {
            (0, tV.g)(this, EV, VV, "f")
          }
          get emissiveTexture() {
            return (0, tV.c)(this, OV, "f")
          }
          set emissiveTexture(VV) {
            (0, tV.g)(this, OV, VV, "f")
          }
          get specularTexture() {
            return (0, tV.c)(this, FV, "f")
          }
          set specularTexture(VV) {
            (0, tV.g)(this, FV, VV, "f")
          }
          get bumpTexture() {
            return (0, tV.c)(this, KV, "f")
          }
          set bumpTexture(VV) {
            (0, tV.g)(this, KV, VV, "f")
          }
          get lightmapTexture() {
            return (0, tV.c)(this, rV, "f")
          }
          set lightmapTexture(VV) {
            (0, tV.g)(this, rV, VV, "f")
          }
          get refractionTexture() {
            return (0, tV.c)(this, dV, "f")
          }
          set refractionTexture(VV) {
            (0, tV.g)(this, dV, VV, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, tV.c)(this, zV, "f")
          }
          set useAlphaFromDiffuseTexture(VV) {
            (0, tV.g)(this, zV, VV, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, tV.c)(this, uV, "f")
          }
          set useEmissiveAsIllumination(VV) {
            (0, tV.g)(this, uV, VV, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, tV.c)(this, vV, "f")
          }
          set linkEmissiveWithDiffuse(VV) {
            (0, tV.g)(this, vV, VV, "f")
          }
          get useSpecularOverAlpha() {
            return (0, tV.c)(this, DV, "f")
          }
          set useSpecularOverAlpha(VV) {
            (0, tV.g)(this, DV, VV, "f")
          }
          get useReflectionOverAlpha() {
            return (0, tV.c)(this, BV, "f")
          }
          set useReflectionOverAlpha(VV) {
            (0, tV.g)(this, BV, VV, "f")
          }
          get disableLighting() {
            return (0, tV.c)(this, QV, "f")
          }
          set disableLighting(VV) {
            (0, tV.g)(this, QV, VV, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, tV.c)(this, oV, "f")
          }
          set useObjectSpaceNormalMap(VV) {
            (0, tV.g)(this, oV, VV, "f")
          }
          get useParallax() {
            return (0, tV.c)(this, hV, "f")
          }
          set useParallax(VV) {
            (0, tV.g)(this, hV, VV, "f")
          }
          get useParallaxOcclusion() {
            return (0, tV.c)(this, qV, "f")
          }
          set useParallaxOcclusion(VV) {
            (0, tV.g)(this, qV, VV, "f")
          }
          get roughness() {
            return (0, tV.c)(this, GV, "f")
          }
          set roughness(VV) {
            (0, tV.g)(this, GV, VV, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, tV.c)(this, JV, "f")
          }
          set useLightmapAsShadowmap(VV) {
            (0, tV.g)(this, JV, VV, "f")
          }
          get diffuseFresnelParameters() {
            return (0, tV.c)(this, NV, "f")
          }
          set diffuseFresnelParameters(VV) {
            (0, tV.g)(this, NV, VV, "f")
          }
          get opacityFresnelParameters() {
            return (0, tV.c)(this, RV, "f")
          }
          set opacityFresnelParameters(VV) {
            (0, tV.g)(this, RV, VV, "f")
          }
          get reflectionFresnelParameters() {
            return (0, tV.c)(this, MV, "f")
          }
          set reflectionFresnelParameters(VV) {
            (0, tV.g)(this, MV, VV, "f")
          }
          get refractionFresnelParameters() {
            return (0, tV.c)(this, AV, "f")
          }
          set refractionFresnelParameters(VV) {
            (0, tV.g)(this, AV, VV, "f")
          }
          get emissiveFresnelParameters() {
            return (0, tV.c)(this, yV, "f")
          }
          set emissiveFresnelParameters(VV) {
            (0, tV.g)(this, yV, VV, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, tV.c)(this, xV, "f")
          }
          set useReflectionFresnelFromSpecular(VV) {
            (0, tV.g)(this, xV, VV, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, tV.c)(this, HV, "f")
          }
          set useGlossinessFromSpecularMapAlpha(VV) {
            (0, tV.g)(this, HV, VV, "f")
          }
          get maxSimultaneousLights() {
            return (0, tV.c)(this, mV, "f")
          }
          set maxSimultaneousLights(VV) {
            (0, tV.g)(this, mV, VV, "f")
          }
          get invertNormalMapX() {
            return (0, tV.c)(this, VX, "f")
          }
          set invertNormalMapX(VV) {
            (0, tV.g)(this, VX, VV, "f")
          }
          get invertNormalMapY() {
            return (0, tV.c)(this, XX, "f")
          }
          set invertNormalMapY(VV) {
            (0, tV.g)(this, XX, VV, "f")
          }
          get twoSidedLighting() {
            return (0, tV.c)(this, PX, "f")
          }
          set twoSidedLighting(VV) {
            (0, tV.g)(this, PX, VV, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, tV.c)(this, tX, "f")
          }
          set applyDecalMapAfterDetailMap(VV) {
            (0, tV.g)(this, tX, VV, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(PV, pV) {
            super(PV, pV, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || VV.ForceGLSL), this._diffuseTexture = (0, tV.k)(this, FP, null), XV.set(this, ((0, tV.k)(this, KP), (0, tV.k)(this, rP, void 0))), this._ambientTexture = ((0, tV.k)(this, WP), (0, tV.k)(this, dP, null)), ZV.set(this, ((0, tV.k)(this, aP), (0, tV.k)(this, iP, void 0))), this._opacityTexture = ((0, tV.k)(this, zP), (0, tV.k)(this, uP, null)), kV.set(this, ((0, tV.k)(this, vP), (0, tV.k)(this, DP, void 0))), this._reflectionTexture = ((0, tV.k)(this, BP), (0, tV.k)(this, QP, null)), EV.set(this, ((0, tV.k)(this, oP), (0, tV.k)(this, hP, void 0))), this._emissiveTexture = ((0, tV.k)(this, qP), (0, tV.k)(this, GP, null)), OV.set(this, ((0, tV.k)(this, JP), (0, tV.k)(this, NP, void 0))), this._specularTexture = ((0, tV.k)(this, RP), (0, tV.k)(this, MP, null)), FV.set(this, ((0, tV.k)(this, AP), (0, tV.k)(this, yP, void 0))), this._bumpTexture = ((0, tV.k)(this, xP), (0, tV.k)(this, HP, null)), KV.set(this, ((0, tV.k)(this, mP), (0, tV.k)(this, Vt, void 0))), this._lightmapTexture = ((0, tV.k)(this, Xt), (0, tV.k)(this, Pt, null)), rV.set(this, ((0, tV.k)(this, tt), (0, tV.k)(this, pt, void 0))), this._refractionTexture = ((0, tV.k)(this, ft), (0, tV.k)(this, It, null)), dV.set(this, ((0, tV.k)(this, St), (0, tV.k)(this, gt, void 0))), this.ambientColor = ((0, tV.k)(this, jt), (0, tV.k)(this, Zt, new SV.d(0, 0, 0))), this.diffuseColor = ((0, tV.k)(this, ct), (0, tV.k)(this, bt, new SV.d(1, 1, 1))), this.specularColor = ((0, tV.k)(this, kt), (0, tV.k)(this, Lt, new SV.d(1, 1, 1))), this.emissiveColor = ((0, tV.k)(this, Tt), (0, tV.k)(this, wt, new SV.d(0, 0, 0))), this.specularPower = ((0, tV.k)(this, nt), (0, tV.k)(this, et, 64)), this._useAlphaFromDiffuseTexture = ((0, tV.k)(this, st), (0, tV.k)(this, Yt, !1)), zV.set(this, ((0, tV.k)(this, Ut), (0, tV.k)(this, Ct, void 0))), this._useEmissiveAsIllumination = ((0, tV.k)(this, lt), (0, tV.k)(this, Et, !1)), uV.set(this, ((0, tV.k)(this, Ot), (0, tV.k)(this, Ft, void 0))), this._linkEmissiveWithDiffuse = ((0, tV.k)(this, Kt), (0, tV.k)(this, rt, !1)), vV.set(this, ((0, tV.k)(this, Wt), (0, tV.k)(this, dt, void 0))), this._useSpecularOverAlpha = ((0, tV.k)(this, it), (0, tV.k)(this, zt, !1)), DV.set(this, ((0, tV.k)(this, ut), (0, tV.k)(this, vt, void 0))), this._useReflectionOverAlpha = ((0, tV.k)(this, Dt), (0, tV.k)(this, Bt, !1)), BV.set(this, ((0, tV.k)(this, Qt), (0, tV.k)(this, ot, void 0))), this._disableLighting = ((0, tV.k)(this, ht), (0, tV.k)(this, qt, !1)), QV.set(this, ((0, tV.k)(this, Gt), (0, tV.k)(this, Jt, void 0))), this._useObjectSpaceNormalMap = ((0, tV.k)(this, Nt), (0, tV.k)(this, Rt, !1)), oV.set(this, ((0, tV.k)(this, Mt), (0, tV.k)(this, At, void 0))), this._useParallax = ((0, tV.k)(this, yt), (0, tV.k)(this, xt, !1)), hV.set(this, ((0, tV.k)(this, Ht), (0, tV.k)(this, mt, void 0))), this._useParallaxOcclusion = ((0, tV.k)(this, Vp), (0, tV.k)(this, Xp, !1)), qV.set(this, ((0, tV.k)(this, Pp), (0, tV.k)(this, tp, void 0))), this.parallaxScaleBias = ((0, tV.k)(this, pp), (0, tV.k)(this, fp, .05)), this._roughness = ((0, tV.k)(this, Ip), (0, tV.k)(this, Sp, 0)), GV.set(this, ((0, tV.k)(this, gp), (0, tV.k)(this, jp, void 0))), this.indexOfRefraction = ((0, tV.k)(this, Zp), (0, tV.k)(this, cp, .98)), this.invertRefractionY = ((0, tV.k)(this, bp), (0, tV.k)(this, kp, !0)), this.alphaCutOff = ((0, tV.k)(this, Lp), (0, tV.k)(this, Tp, .4)), this._useLightmapAsShadowmap = ((0, tV.k)(this, wp), (0, tV.k)(this, np, !1)), JV.set(this, ((0, tV.k)(this, ep), (0, tV.k)(this, sp, void 0))), this._diffuseFresnelParameters = ((0, tV.k)(this, Yp), (0, tV.k)(this, Up, void 0)), NV.set(this, ((0, tV.k)(this, Cp), (0, tV.k)(this, lp, void 0))), this._opacityFresnelParameters = ((0, tV.k)(this, Ep), (0, tV.k)(this, Op, void 0)), RV.set(this, ((0, tV.k)(this, Fp), (0, tV.k)(this, Kp, void 0))), this._reflectionFresnelParameters = ((0, tV.k)(this, rp), (0, tV.k)(this, Wp, void 0)), MV.set(this, ((0, tV.k)(this, dp), (0, tV.k)(this, ap, void 0))), this._refractionFresnelParameters = ((0, tV.k)(this, ip), (0, tV.k)(this, zp, void 0)), AV.set(this, ((0, tV.k)(this, vp), (0, tV.k)(this, Dp, void 0))), this._emissiveFresnelParameters = ((0, tV.k)(this, Bp), (0, tV.k)(this, Qp, void 0)), yV.set(this, ((0, tV.k)(this, op), (0, tV.k)(this, hp, void 0))), this._useReflectionFresnelFromSpecular = ((0, tV.k)(this, qp), (0, tV.k)(this, Gp, !1)), xV.set(this, ((0, tV.k)(this, Jp), (0, tV.k)(this, Np, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, tV.k)(this, Rp), (0, tV.k)(this, Mp, !1)), HV.set(this, ((0, tV.k)(this, Ap), (0, tV.k)(this, yp, void 0))), this._maxSimultaneousLights = ((0, tV.k)(this, xp), (0, tV.k)(this, Hp, 4)), mV.set(this, ((0, tV.k)(this, mp), (0, tV.k)(this, Vf, void 0))), this._invertNormalMapX = ((0, tV.k)(this, Xf), (0, tV.k)(this, Pf, !1)), VX.set(this, ((0, tV.k)(this, tf), (0, tV.k)(this, pf, void 0))), this._invertNormalMapY = ((0, tV.k)(this, ff), (0, tV.k)(this, If, !1)), XX.set(this, ((0, tV.k)(this, Sf), (0, tV.k)(this, gf, void 0))), this._twoSidedLighting = ((0, tV.k)(this, jf), (0, tV.k)(this, Zf, !1)), PX.set(this, ((0, tV.k)(this, bf), (0, tV.k)(this, kf, void 0))), this._applyDecalMapAfterDetailMap = ((0, tV.k)(this, Lf), (0, tV.k)(this, Tf, !1)), tX.set(this, ((0, tV.k)(this, wf), (0, tV.k)(this, nf, void 0))), this._vertexPullingMetadata = ((0, tV.k)(this, ef), null), this._renderTargets = new fV.f(16), this._globalAmbientColor = new SV.d(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new nV.c(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new jV.e, this.getRenderTargetTextures = () => (this._renderTargets.reset(), VV.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), VV.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(VV.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(VV.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === bV.e.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== bV.e.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(XV, PV) {
            let tV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const pV = PV._drawWrapper;
            if (pV.effect && this.isFrozen && pV._wasPreviouslyReady && pV._wasPreviouslyUsingInstances === tV) return !0;
            PV.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), PV.materialDefines = new aV(this._eventInfo.defineNames));
            const fV = this.xJ(),
              IV = PV.materialDefines;
            if (this._isReadyForSubMesh(PV)) return !0;
            const SV = fV.QL();
            if (IV._needNormals = (0, YV.V)(fV, XV, IV, !0, this._maxSimultaneousLights, this._disableLighting), !(0, YV.b)(fV, XV, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, YV.db)(fV, IV);
            const ZV = this.needAlphaBlendingForMesh(XV) && this.xJ().useOrderIndependentTransparency;
            if ((0, YV.hb)(fV, IV, this.canRenderToMRT && !ZV), (0, YV.fb)(fV, IV, ZV), lV.b.PrepareDefines(SV.currentRenderPassId, XV, IV), IV._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, IV._needUVs = !1;
              for (let VV = 1; VV <= 6; ++VV) IV["MAINUV" + VV] = !1;
              if (fV.texturesEnabled) {
                if (IV.DIFFUSEDIRECTUV = 0, IV.BUMPDIRECTUV = 0, IV.AMBIENTDIRECTUV = 0, IV.OPACITYDIRECTUV = 0, IV.EMISSIVEDIRECTUV = 0, IV.SPECULARDIRECTUV = 0, IV.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && VV.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, YV.Z)(this._diffuseTexture, IV, "DIFFUSE")
                } else IV.DIFFUSE = !1;
                if (this._ambientTexture && VV.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, YV.Z)(this._ambientTexture, IV, "AMBIENT")
                } else IV.AMBIENT = !1;
                if (this._opacityTexture && VV.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, YV.Z)(this._opacityTexture, IV, "OPACITY"), IV.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else IV.OPACITY = !1;
                if (this._reflectionTexture && VV.ReflectionTextureEnabled ? (IV.ROUGHNESS = this._roughness > 0, IV.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (IV.ROUGHNESS = !1, IV.REFLECTIONOVERALPHA = !1), !(0, YV.U)(fV, this._reflectionTexture, IV)) return !1;
                if (this._emissiveTexture && VV.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, YV.Z)(this._emissiveTexture, IV, "EMISSIVE")
                } else IV.EMISSIVE = !1;
                if (this._lightmapTexture && VV.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, YV.Z)(this._lightmapTexture, IV, "LIGHTMAP"), IV.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, IV.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else IV.LIGHTMAP = !1;
                if (this._specularTexture && VV.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, YV.Z)(this._specularTexture, IV, "SPECULAR"), IV.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else IV.SPECULAR = !1;
                if (fV.QL().getCaps().standardDerivatives && this._bumpTexture && VV.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, YV.Z)(this._bumpTexture, IV, "BUMP"), IV.PARALLAX = this._useParallax, IV.PARALLAX_RHS = fV.useRightHandedSystem, IV.PARALLAXOCCLUSION = this._useParallaxOcclusion, IV.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else IV.BUMP = !1, IV.PARALLAX = !1, IV.PARALLAX_RHS = !1, IV.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && VV.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  IV._needUVs = !0, IV.REFRACTION = !0, IV.REFRACTIONMAP_3D = this._refractionTexture.isCube, IV.RGBDREFRACTION = this._refractionTexture.isRGBD, IV.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else IV.REFRACTION = !1;
                IV.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else IV.DIFFUSE = !1, IV.AMBIENT = !1, IV.OPACITY = !1, IV.REFLECTION = !1, IV.EMISSIVE = !1, IV.LIGHTMAP = !1, IV.BUMP = !1, IV.REFRACTION = !1;
              IV.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), IV.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, IV.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, IV.SPECULAROVERALPHA = this._useSpecularOverAlpha, IV.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, IV.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, IV.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(XV), IV.TEXTURE_REPETITION_MODE = SV.version > 1 || SV.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = IV, this._eventInfo.subMesh = PV, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (IV._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(IV), IV.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, IV.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (IV._areFresnelDirty && (VV.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (IV.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, IV.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, IV.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, IV.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, IV.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, IV.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, IV._needNormals = !0, IV.FRESNEL = !0) : IV.FRESNEL = !1), IV.AREALIGHTUSED || IV.CLUSTLIGHT_BATCH)
              for (let VV = 0; VV < XV.lightSources.length; VV++)
                if (!XV.lightSources[VV]._isReady()) return !1;
            (0, YV.$)(XV, fV, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(XV), IV, this._applyDecalMapAfterDetailMap, this._useVertexPulling, PV.getRenderingMesh(), this._isVertexOutputInvariant), (0, YV.S)(fV, SV, this, IV, tV, null, PV.getRenderingMesh().hasThinInstances), this._eventInfo.defines = IV, this._eventInfo.mesh = XV, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, YV.P)(XV, IV, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let bV = !1;
            if (IV.isDirty) {
              const tV = IV._areLightsDisposed;
              IV.markAsProcessed();
              const pV = new wV.c;
              IV.REFLECTION && pV.addFallback(0, "REFLECTION"), IV.SPECULAR && pV.addFallback(0, "SPECULAR"), IV.BUMP && pV.addFallback(0, "BUMP"), IV.PARALLAX && pV.addFallback(1, "PARALLAX"), IV.PARALLAX_RHS && pV.addFallback(1, "PARALLAX_RHS"), IV.PARALLAXOCCLUSION && pV.addFallback(0, "PARALLAXOCCLUSION"), IV.SPECULAROVERALPHA && pV.addFallback(0, "SPECULAROVERALPHA"), IV.FOG && pV.addFallback(1, "FOG"), IV.POINTSIZE && pV.addFallback(0, "POINTSIZE"), IV.LOGARITHMICDEPTH && pV.addFallback(0, "LOGARITHMICDEPTH"), (0, YV.z)(IV, pV, this._maxSimultaneousLights), IV.SPECULARTERM && pV.addFallback(0, "SPECULARTERM"), IV.DIFFUSEFRESNEL && pV.addFallback(1, "DIFFUSEFRESNEL"), IV.OPACITYFRESNEL && pV.addFallback(2, "OPACITYFRESNEL"), IV.REFLECTIONFRESNEL && pV.addFallback(3, "REFLECTIONFRESNEL"), IV.EMISSIVEFRESNEL && pV.addFallback(4, "EMISSIVEFRESNEL"), IV.FRESNEL && pV.addFallback(4, "FRESNEL"), IV.MULTIVIEW && pV.addFallback(0, "MULTIVIEW");
              const ZV = [gV.k.PositionKind];
              IV.NORMAL && ZV.push(gV.k.NormalKind), IV.TANGENT && ZV.push(gV.k.TangentKind);
              for (let VV = 1; VV <= 6; ++VV) IV["UV" + VV] && ZV.push(`uv${1===VV?"":VV}`);
              IV.VERTEXCOLOR && ZV.push(gV.k.ColorKind), (0, YV.E)(ZV, XV, IV, pV), (0, YV.G)(ZV, IV), (0, YV.H)(ZV, XV, IV), (0, YV.B)(ZV, XV, IV);
              let kV = "default";
              const LV = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                TV = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, YV.lb)(LV, TV, !1);
              const nV = ["Material", "Scene", "Mesh"],
                UV = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: IV.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = pV, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = IV, this._eventInfo.uniforms = LV, this._eventInfo.attributes = ZV, this._eventInfo.samplers = TV, this._eventInfo.uniformBuffersNames = nV, this._eventInfo.customCode = void 0, this._eventInfo.mesh = XV, this._eventInfo.indexParameters = UV, this._callbackPluginEventGeneric(128, this._eventInfo), lV.b.AddUniformsAndSamplers(LV, TV), jV.e.AddUniforms(LV), jV.e.AddSamplers(TV), cV.d && (cV.d.PrepareUniforms(LV, IV), cV.d.PrepareSamplers(TV, IV)), (0, YV.mb)({
                  uniformsNames: LV,
                  uniformBuffersNames: nV,
                  samplers: TV,
                  defines: IV,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, eV.e)(LV), this._useVertexPulling) {
                const VV = PV.getRenderingMesh(),
                  XV = VV?.geometry;
                XV && (this._vertexPullingMetadata = (0, sV.e)(XV), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((VV, XV) => {
                  LV.push(`vp_${XV}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const CV = {};
              this.customShaderNameResolve && (kV = this.customShaderNameResolve(kV, LV, nV, TV, IV, ZV, CV));
              const EV = IV.toString(),
                OV = PV.effect,
                FV = fV.QL().createEffect(kV, {
                  attributes: ZV,
                  uniformsNames: LV,
                  uniformBuffersNames: nV,
                  samplers: TV,
                  defines: EV,
                  fallbacks: pV,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: UV,
                  processFinalCode: CV.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: IV.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: VV._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, SV);
              if (this._eventInfo.customCode = void 0, FV)
                if (this._onEffectCreatedObservable && (WV.effect = FV, WV.subMesh = PV, this._onEffectCreatedObservable.notifyObservers(WV)), this.allowShaderHotSwapping && OV && !FV.isReady()) {
                  if (IV.markAsUnprocessed(), bV = this.isFrozen, tV) return IV._areLightsDisposed = !0, !1
                } else fV.resetCachedMaterial(), PV.setEffect(FV, IV, this._materialContext)
            }
            return !(!PV.effect || !PV.effect.isReady()) && (IV._renderId = fV.getRenderId(), pV._wasPreviouslyReady = !bV, pV._wasPreviouslyUsingInstances = tV, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const VV = this._uniformBuffer;
            VV.addUniform("diffuseLeftColor", 4), VV.addUniform("diffuseRightColor", 4), VV.addUniform("opacityParts", 4), VV.addUniform("reflectionLeftColor", 4), VV.addUniform("reflectionRightColor", 4), VV.addUniform("refractionLeftColor", 4), VV.addUniform("refractionRightColor", 4), VV.addUniform("emissiveLeftColor", 4), VV.addUniform("emissiveRightColor", 4), VV.addUniform("vDiffuseInfos", 2), VV.addUniform("vAmbientInfos", 2), VV.addUniform("vOpacityInfos", 2), VV.addUniform("vEmissiveInfos", 2), VV.addUniform("vLightmapInfos", 2), VV.addUniform("vSpecularInfos", 2), VV.addUniform("vBumpInfos", 3), VV.addUniform("diffuseMatrix", 16), VV.addUniform("ambientMatrix", 16), VV.addUniform("opacityMatrix", 16), VV.addUniform("emissiveMatrix", 16), VV.addUniform("lightmapMatrix", 16), VV.addUniform("specularMatrix", 16), VV.addUniform("bumpMatrix", 16), VV.addUniform("vTangentSpaceParams", 2), VV.addUniform("pointSize", 1), VV.addUniform("alphaCutOff", 1), VV.addUniform("refractionMatrix", 16), VV.addUniform("vRefractionInfos", 4), VV.addUniform("vRefractionPosition", 3), VV.addUniform("vRefractionSize", 3), VV.addUniform("vSpecularColor", 4), VV.addUniform("vEmissiveColor", 3), VV.addUniform("vDiffuseColor", 4), VV.addUniform("vAmbientColor", 3), VV.addUniform("cameraInfo", 4), VV.addUniform("vTextureRepetitionHexTilingParams", 4), (0, YV.jb)(VV, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(XV, PV, tV) {
            const pV = this.xJ(),
              fV = tV.materialDefines;
            if (!fV) return;
            const gV = tV.effect;
            if (!gV) return;
            this._activeEffect = gV, PV.getMeshUniformBuffer().bindToEffect(gV, "Mesh"), PV.transferToEffect(XV), this._uniformBuffer.bindToEffect(gV, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, pV, PV, XV, this.isFrozen), lV.b.Bind(pV.QL().currentRenderPassId, this._activeEffect, PV, XV, this);
            const jV = pV.activeCamera;
            jV ? this._uniformBuffer.updateFloat4("cameraInfo", jV.minZ, jV.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const ZV = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", ZV[0], ZV[1], ZV[2], ZV[3]), this._eventInfo.subMesh = tV, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), fV.OBJECTSPACE_NORMALMAP && (XV.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const cV = this._mustRebind(pV, gV, tV, PV.visibility),
              bV = pV.QL()._features.needToAlwaysBindUniformBuffers;
            (0, YV.e)(PV, gV), this._vertexPullingMetadata && (0, sV.c)(gV, this._vertexPullingMetadata);
            const kV = this._uniformBuffer;
            if (cV) {
              if (this.bindViewProjection(gV), !kV.useUbo || !this.isFrozen || !kV.isSync || tV._drawWrapper._forceRebindOnNextCall) {
                if (VV.FresnelEnabled && fV.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (kV.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), kV.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const VV = SV.l.Color3[0];
                    VV.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), kV.updateColor4("opacityParts", VV, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (kV.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), kV.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (kV.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), kV.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (kV.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), kV.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (fV.ALPHATEST && kV.updateFloat("alphaCutOff", this.alphaCutOff), pV.texturesEnabled && (this._diffuseTexture && VV.DiffuseTextureEnabled && (kV.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, YV.x)(this._diffuseTexture, kV, "diffuse")), this._ambientTexture && VV.AmbientTextureEnabled && (kV.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, YV.x)(this._ambientTexture, kV, "ambient")), this._opacityTexture && VV.OpacityTextureEnabled && (kV.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, YV.x)(this._opacityTexture, kV, "opacity")), (0, YV.j)(pV, fV, kV, SV.d.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && VV.ReflectionTextureEnabled || kV.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && VV.EmissiveTextureEnabled && (kV.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, YV.x)(this._emissiveTexture, kV, "emissive")), this._lightmapTexture && VV.LightmapTextureEnabled && (kV.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, YV.x)(this._lightmapTexture, kV, "lightmap")), this._specularTexture && VV.SpecularTextureEnabled && (kV.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, YV.x)(this._specularTexture, kV, "specular")), this._bumpTexture && pV.QL().getCaps().standardDerivatives && VV.BumpTextureEnabled && (kV.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, YV.x)(this._bumpTexture, kV, "bump"), pV._mirroredCameraPosition ? kV.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : kV.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && VV.RefractionTextureEnabled)) {
                  let VV = 1;
                  if (this._refractionTexture.isCube || (kV.JXV("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (VV = this._refractionTexture.depth)), kV.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, VV, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const VV = this._refractionTexture;
                    kV.updateVector3("vRefractionPosition", VV.boundingBoxPosition), kV.updateVector3("vRefractionSize", VV.boundingBoxSize)
                  }
                }
                this.pointsCloud && kV.updateFloat("pointSize", this.pointSize), kV.updateColor4("vSpecularColor", this.specularColor, this.specularPower), kV.updateColor3("vEmissiveColor", VV.EmissiveTextureEnabled ? this.emissiveColor : SV.d.BlackReadOnly), kV.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), pV.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), kV.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              pV.texturesEnabled && (this._diffuseTexture && VV.DiffuseTextureEnabled && gV.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && VV.AmbientTextureEnabled && gV.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && VV.OpacityTextureEnabled && gV.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && VV.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? gV.setTexture("reflectionCubeSampler", this._reflectionTexture) : gV.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && VV.EmissiveTextureEnabled && gV.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && VV.LightmapTextureEnabled && gV.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && VV.SpecularTextureEnabled && gV.setTexture("specularSampler", this._specularTexture), this._bumpTexture && pV.QL().getCaps().standardDerivatives && VV.BumpTextureEnabled && gV.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && VV.RefractionTextureEnabled && (this._refractionTexture.isCube ? gV.setTexture("refractionCubeSampler", this._refractionTexture) : gV.setTexture("refraction2DSampler", this._refractionTexture))), this.xJ().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(PV) && this.xJ().depthPeelingRenderer.bind(gV), this._eventInfo.subMesh = tV, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, eV.i)(gV, this, pV), this.bindEyePosition(gV)
            } else bV && (this._needToBindSceneUbo = !0);
            !cV && this.isFrozen && !bV || !pV.lightsEnabled || this._disableLighting || (0, YV.n)(pV, PV, gV, fV, this._maxSimultaneousLights), !cV && this.isFrozen || ((pV.fogEnabled && PV.applyFog && pV.fogMode !== IV.f.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || PV.receiveShadows || fV.PREPASS || fV.CLUSTLIGHT_BATCH) && this.bindView(gV), (0, YV.h)(pV, PV, gV), fV.NUM_MORPH_INFLUENCERS && (0, YV.r)(PV, gV), fV.BAKED_VERTEX_ANIMATION_TEXTURE && PV.bakedVertexAnimationManager?.bind(gV, fV.INSTANCES), this.useLogarithmicDepth && (0, YV.o)(fV, gV, pV), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(PV, this._activeEffect, tV), kV.update()
          }
          _canBindRunFollower(XV, PV, tV, pV, fV) {
            const IV = XV.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === VV.prototype.isReadyForSubMesh && this.bindForSubMesh === VV.prototype.bindForSubMesh && this._mustRebind === LV.b.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !PV._features.needToAlwaysBindUniformBuffers && !(IV && IV.enabled && IV.currentRTisSceneRT) && !lV.b._Configurations[PV.currentRenderPassId] && !pV.materialDefines?.OBJECTSPACE_NORMALMAP && !tV.skeleton && !fV._bonesComputationForcedToCPU
          }
          _bindRunFollower(VV, XV, PV, tV) {
            this._activeEffect = tV, XV.getMeshUniformBuffer().bindToEffect(tV, "Mesh"), XV.transferToEffect(VV);
            const pV = this._uniformBuffer;
            pV.bindToEffect(tV, "Material");
            const fV = this._scene.activeCamera;
            fV ? pV.updateFloat4("cameraInfo", fV.minZ, fV.maxZ, 0, 0) : pV.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const IV = this.textureRepetitionHexTilingParams;
            pV.updateFloat4("vTextureRepetitionHexTilingParams", IV[0], IV[1], IV[2], IV[3]), this._afterBind(XV, tV, PV), pV.update()
          }
          getAnimatables() {
            const VV = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && VV.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && VV.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && VV.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && VV.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && VV.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && VV.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && VV.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && VV.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && VV.push(this._refractionTexture), VV
          }
          getActiveTextures() {
            const VV = super.getActiveTextures();
            return this._diffuseTexture && VV.push(this._diffuseTexture), this._ambientTexture && VV.push(this._ambientTexture), this._opacityTexture && VV.push(this._opacityTexture), this._reflectionTexture && VV.push(this._reflectionTexture), this._emissiveTexture && VV.push(this._emissiveTexture), this._specularTexture && VV.push(this._specularTexture), this._bumpTexture && VV.push(this._bumpTexture), this._lightmapTexture && VV.push(this._lightmapTexture), this._refractionTexture && VV.push(this._refractionTexture), VV
          }
          hasTexture(VV) {
            return !!super.hasTexture(VV) || (this._diffuseTexture === VV || (this._ambientTexture === VV || (this._opacityTexture === VV || (this._reflectionTexture === VV || (this._emissiveTexture === VV || (this._specularTexture === VV || (this._bumpTexture === VV || (this._lightmapTexture === VV || this._refractionTexture === VV))))))))
          }
          dispose(VV, XV) {
            XV && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(VV, XV)
          }
          clone(XV) {
            let PV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const pV = UV.b.Clone((() => new VV(XV, this.xJ())), this, {
              cloneTexturesOnlyOnce: PV
            });
            return pV.name = XV, pV.id = XV, this.stencil.copyTo(pV.stencil), this._clonePlugins(pV, tV), pV
          }
          static Parse(XV, PV, tV) {
            const pV = UV.b.Parse((() => new VV(XV.name, PV)), XV, PV, tV);
            return XV.stencil && pV.stencil.parse(XV.stencil, PV, tV), bV.e._ParsePlugins(XV, pV, PV, tV), pV
          }
          static get DiffuseTextureEnabled() {
            return TV.b.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(VV) {
            TV.b.DiffuseTextureEnabled = VV
          }
          static get DetailTextureEnabled() {
            return TV.b.DetailTextureEnabled
          }
          static set DetailTextureEnabled(VV) {
            TV.b.DetailTextureEnabled = VV
          }
          static get AmbientTextureEnabled() {
            return TV.b.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(VV) {
            TV.b.AmbientTextureEnabled = VV
          }
          static get OpacityTextureEnabled() {
            return TV.b.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(VV) {
            TV.b.OpacityTextureEnabled = VV
          }
          static get ReflectionTextureEnabled() {
            return TV.b.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(VV) {
            TV.b.ReflectionTextureEnabled = VV
          }
          static get EmissiveTextureEnabled() {
            return TV.b.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(VV) {
            TV.b.EmissiveTextureEnabled = VV
          }
          static get SpecularTextureEnabled() {
            return TV.b.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(VV) {
            TV.b.SpecularTextureEnabled = VV
          }
          static get BumpTextureEnabled() {
            return TV.b.BumpTextureEnabled
          }
          static set BumpTextureEnabled(VV) {
            TV.b.BumpTextureEnabled = VV
          }
          static get LightmapTextureEnabled() {
            return TV.b.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(VV) {
            TV.b.LightmapTextureEnabled = VV
          }
          static get RefractionTextureEnabled() {
            return TV.b.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(VV) {
            TV.b.RefractionTextureEnabled = VV
          }
          static get ColorGradingTextureEnabled() {
            return TV.b.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(VV) {
            TV.b.ColorGradingTextureEnabled = VV
          }
          static get FresnelEnabled() {
            return TV.b.FresnelEnabled
          }
          static set FresnelEnabled(VV) {
            TV.b.FresnelEnabled = VV
          }
        }, XV = new WeakMap, ZV = new WeakMap, kV = new WeakMap, EV = new WeakMap, OV = new WeakMap, FV = new WeakMap, KV = new WeakMap, rV = new WeakMap, dV = new WeakMap, zV = new WeakMap, uV = new WeakMap, vV = new WeakMap, DV = new WeakMap, BV = new WeakMap, QV = new WeakMap, oV = new WeakMap, hV = new WeakMap, qV = new WeakMap, GV = new WeakMap, JV = new WeakMap, NV = new WeakMap, RV = new WeakMap, MV = new WeakMap, AV = new WeakMap, yV = new WeakMap, xV = new WeakMap, HV = new WeakMap, mV = new WeakMap, VX = new WeakMap, XX = new WeakMap, PX = new WeakMap, tX = new WeakMap, (() => {
          const XV = "function" === typeof Symbol && Symbol.metadata ? Object.create(OP[Symbol.metadata] ?? null) : void 0;
          pX = [(0, pV.C)("diffuseTexture")], fX = [(0, pV.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], IX = [(0, pV.C)("ambientTexture")], SX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], gX = [(0, pV.C)("opacityTexture")], jX = [(0, pV.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], ZX = [(0, pV.C)("reflectionTexture")], cX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], bX = [(0, pV.C)("emissiveTexture")], kX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], LX = [(0, pV.C)("specularTexture")], TX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], wX = [(0, pV.C)("bumpTexture")], nX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], eX = [(0, pV.C)("lightmapTexture")], sX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], YX = [(0, pV.C)("refractionTexture")], UX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], CX = [(0, pV.n)("ambient")], lX = [(0, pV.n)("diffuse")], EX = [(0, pV.n)("specular")], OX = [(0, pV.n)("emissive")], FX = [(0, pV.K)()], KX = [(0, pV.K)("useAlphaFromDiffuseTexture")], rX = [() => ({
            init(VV) {
              return void 0 === VV && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = VV), VV
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(VV) {
              this._useAlphaFromDiffuseTexture = VV
            }
          })], WX = [(0, pV.K)("useEmissiveAsIllumination")], dX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], aX = [(0, pV.K)("linkEmissiveWithDiffuse")], iX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], zX = [(0, pV.K)("useSpecularOverAlpha")], uX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], vX = [(0, pV.K)("useReflectionOverAlpha")], DX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], BX = [(0, pV.K)("disableLighting")], QX = [(0, pV.g)("_markAllSubMeshesAsLightsDirty")], oX = [(0, pV.K)("useObjectSpaceNormalMap")], hX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], qX = [(0, pV.K)("useParallax")], GX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], JX = [(0, pV.K)("useParallaxOcclusion")], NX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], RX = [(0, pV.K)()], MX = [(0, pV.K)("roughness")], AX = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], yX = [(0, pV.K)()], xX = [(0, pV.K)()], HX = [(0, pV.K)()], mX = [(0, pV.K)("useLightmapAsShadowmap")], VP = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], XP = [(0, pV.t)("diffuseFresnelParameters")], PP = [(0, pV.g)("_markAllSubMeshesAsFresnelDirty")], tP = [(0, pV.t)("opacityFresnelParameters")], pP = [(0, pV.g)("_markAllSubMeshesAsFresnelAndMiscDirty")], fP = [(0, pV.t)("reflectionFresnelParameters")], IP = [(0, pV.g)("_markAllSubMeshesAsFresnelDirty")], SP = [(0, pV.t)("refractionFresnelParameters")], gP = [(0, pV.g)("_markAllSubMeshesAsFresnelDirty")], jP = [(0, pV.t)("emissiveFresnelParameters")], ZP = [(0, pV.g)("_markAllSubMeshesAsFresnelDirty")], cP = [(0, pV.K)("useReflectionFresnelFromSpecular")], bP = [(0, pV.g)("_markAllSubMeshesAsFresnelDirty")], kP = [(0, pV.K)("useGlossinessFromSpecularMapAlpha")], LP = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], TP = [(0, pV.K)("maxSimultaneousLights")], wP = [(0, pV.g)("_markAllSubMeshesAsLightsDirty")], nP = [(0, pV.K)("invertNormalMapX")], eP = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], sP = [(0, pV.K)("invertNormalMapY")], YP = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], UP = [(0, pV.K)("twoSidedLighting")], CP = [(0, pV.g)("_markAllSubMeshesAsTexturesDirty")], lP = [(0, pV.K)("applyDecalMapAfterDetailMap")], EP = [(0, pV.g)("_markAllSubMeshesAsMiscDirty")], (0, tV.j)(VV, null, fX, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "diffuseTexture" in VV,
              get: VV => VV.diffuseTexture,
              set: (VV, XV) => {
                VV.diffuseTexture = XV
              }
            },
            metadata: XV
          }, rP, WP), (0, tV.j)(VV, null, SX, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "ambientTexture" in VV,
              get: VV => VV.ambientTexture,
              set: (VV, XV) => {
                VV.ambientTexture = XV
              }
            },
            metadata: XV
          }, iP, zP), (0, tV.j)(VV, null, jX, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "opacityTexture" in VV,
              get: VV => VV.opacityTexture,
              set: (VV, XV) => {
                VV.opacityTexture = XV
              }
            },
            metadata: XV
          }, DP, BP), (0, tV.j)(VV, null, cX, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "reflectionTexture" in VV,
              get: VV => VV.reflectionTexture,
              set: (VV, XV) => {
                VV.reflectionTexture = XV
              }
            },
            metadata: XV
          }, hP, qP), (0, tV.j)(VV, null, kX, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "emissiveTexture" in VV,
              get: VV => VV.emissiveTexture,
              set: (VV, XV) => {
                VV.emissiveTexture = XV
              }
            },
            metadata: XV
          }, NP, RP), (0, tV.j)(VV, null, TX, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "specularTexture" in VV,
              get: VV => VV.specularTexture,
              set: (VV, XV) => {
                VV.specularTexture = XV
              }
            },
            metadata: XV
          }, yP, xP), (0, tV.j)(VV, null, nX, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "bumpTexture" in VV,
              get: VV => VV.bumpTexture,
              set: (VV, XV) => {
                VV.bumpTexture = XV
              }
            },
            metadata: XV
          }, Vt, Xt), (0, tV.j)(VV, null, sX, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "lightmapTexture" in VV,
              get: VV => VV.lightmapTexture,
              set: (VV, XV) => {
                VV.lightmapTexture = XV
              }
            },
            metadata: XV
          }, pt, ft), (0, tV.j)(VV, null, UX, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "refractionTexture" in VV,
              get: VV => VV.refractionTexture,
              set: (VV, XV) => {
                VV.refractionTexture = XV
              }
            },
            metadata: XV
          }, gt, jt), (0, tV.j)(VV, null, rX, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "useAlphaFromDiffuseTexture" in VV,
              get: VV => VV.useAlphaFromDiffuseTexture,
              set: (VV, XV) => {
                VV.useAlphaFromDiffuseTexture = XV
              }
            },
            metadata: XV
          }, Ct, lt), (0, tV.j)(VV, null, dX, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: VV => "useEmissiveAsIllumination" in VV,
              get: VV => VV.useEmissiveAsIllumination,
              set: (VV, XV) => {
                VV.useEmissiveAsIllumination = XV
              }
            },
            metadata: XV
          }, Ft, Kt), (0, tV.j)(VV, null, iX, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: VV => "linkEmissiveWithDiffuse" in VV,
              get: VV => VV.linkEmissiveWithDiffuse,
              set: (VV, XV) => {
                VV.linkEmissiveWithDiffuse = XV
              }
            },
            metadata: XV
          }, dt, it), (0, tV.j)(VV, null, uX, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: VV => "useSpecularOverAlpha" in VV,
              get: VV => VV.useSpecularOverAlpha,
              set: (VV, XV) => {
                VV.useSpecularOverAlpha = XV
              }
            },
            metadata: XV
          }, vt, Dt), (0, tV.j)(VV, null, DX, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: VV => "useReflectionOverAlpha" in VV,
              get: VV => VV.useReflectionOverAlpha,
              set: (VV, XV) => {
                VV.useReflectionOverAlpha = XV
              }
            },
            metadata: XV
          }, ot, ht), (0, tV.j)(VV, null, QX, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: VV => "disableLighting" in VV,
              get: VV => VV.disableLighting,
              set: (VV, XV) => {
                VV.disableLighting = XV
              }
            },
            metadata: XV
          }, Jt, Nt), (0, tV.j)(VV, null, hX, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: VV => "useObjectSpaceNormalMap" in VV,
              get: VV => VV.useObjectSpaceNormalMap,
              set: (VV, XV) => {
                VV.useObjectSpaceNormalMap = XV
              }
            },
            metadata: XV
          }, At, yt), (0, tV.j)(VV, null, GX, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: VV => "useParallax" in VV,
              get: VV => VV.useParallax,
              set: (VV, XV) => {
                VV.useParallax = XV
              }
            },
            metadata: XV
          }, mt, Vp), (0, tV.j)(VV, null, NX, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: VV => "useParallaxOcclusion" in VV,
              get: VV => VV.useParallaxOcclusion,
              set: (VV, XV) => {
                VV.useParallaxOcclusion = XV
              }
            },
            metadata: XV
          }, tp, pp), (0, tV.j)(VV, null, AX, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: VV => "roughness" in VV,
              get: VV => VV.roughness,
              set: (VV, XV) => {
                VV.roughness = XV
              }
            },
            metadata: XV
          }, jp, Zp), (0, tV.j)(VV, null, VP, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: VV => "useLightmapAsShadowmap" in VV,
              get: VV => VV.useLightmapAsShadowmap,
              set: (VV, XV) => {
                VV.useLightmapAsShadowmap = XV
              }
            },
            metadata: XV
          }, sp, Yp), (0, tV.j)(VV, null, PP, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: VV => "diffuseFresnelParameters" in VV,
              get: VV => VV.diffuseFresnelParameters,
              set: (VV, XV) => {
                VV.diffuseFresnelParameters = XV
              }
            },
            metadata: XV
          }, lp, Ep), (0, tV.j)(VV, null, pP, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: VV => "opacityFresnelParameters" in VV,
              get: VV => VV.opacityFresnelParameters,
              set: (VV, XV) => {
                VV.opacityFresnelParameters = XV
              }
            },
            metadata: XV
          }, Kp, rp), (0, tV.j)(VV, null, IP, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: VV => "reflectionFresnelParameters" in VV,
              get: VV => VV.reflectionFresnelParameters,
              set: (VV, XV) => {
                VV.reflectionFresnelParameters = XV
              }
            },
            metadata: XV
          }, ap, ip), (0, tV.j)(VV, null, gP, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: VV => "refractionFresnelParameters" in VV,
              get: VV => VV.refractionFresnelParameters,
              set: (VV, XV) => {
                VV.refractionFresnelParameters = XV
              }
            },
            metadata: XV
          }, Dp, Bp), (0, tV.j)(VV, null, ZP, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: VV => "emissiveFresnelParameters" in VV,
              get: VV => VV.emissiveFresnelParameters,
              set: (VV, XV) => {
                VV.emissiveFresnelParameters = XV
              }
            },
            metadata: XV
          }, hp, qp), (0, tV.j)(VV, null, bP, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: VV => "useReflectionFresnelFromSpecular" in VV,
              get: VV => VV.useReflectionFresnelFromSpecular,
              set: (VV, XV) => {
                VV.useReflectionFresnelFromSpecular = XV
              }
            },
            metadata: XV
          }, Np, Rp), (0, tV.j)(VV, null, LP, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: VV => "useGlossinessFromSpecularMapAlpha" in VV,
              get: VV => VV.useGlossinessFromSpecularMapAlpha,
              set: (VV, XV) => {
                VV.useGlossinessFromSpecularMapAlpha = XV
              }
            },
            metadata: XV
          }, yp, xp), (0, tV.j)(VV, null, wP, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: VV => "maxSimultaneousLights" in VV,
              get: VV => VV.maxSimultaneousLights,
              set: (VV, XV) => {
                VV.maxSimultaneousLights = XV
              }
            },
            metadata: XV
          }, Vf, Xf), (0, tV.j)(VV, null, eP, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: VV => "invertNormalMapX" in VV,
              get: VV => VV.invertNormalMapX,
              set: (VV, XV) => {
                VV.invertNormalMapX = XV
              }
            },
            metadata: XV
          }, pf, ff), (0, tV.j)(VV, null, YP, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: VV => "invertNormalMapY" in VV,
              get: VV => VV.invertNormalMapY,
              set: (VV, XV) => {
                VV.invertNormalMapY = XV
              }
            },
            metadata: XV
          }, gf, jf), (0, tV.j)(VV, null, CP, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: VV => "twoSidedLighting" in VV,
              get: VV => VV.twoSidedLighting,
              set: (VV, XV) => {
                VV.twoSidedLighting = XV
              }
            },
            metadata: XV
          }, kf, Lf), (0, tV.j)(VV, null, EP, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: VV => "applyDecalMapAfterDetailMap" in VV,
              get: VV => VV.applyDecalMapAfterDetailMap,
              set: (VV, XV) => {
                VV.applyDecalMapAfterDetailMap = XV
              }
            },
            metadata: XV
          }, nf, ef), (0, tV.j)(null, null, pX, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "_diffuseTexture" in VV,
              get: VV => VV._diffuseTexture,
              set: (VV, XV) => {
                VV._diffuseTexture = XV
              }
            },
            metadata: XV
          }, FP, KP), (0, tV.j)(null, null, IX, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "_ambientTexture" in VV,
              get: VV => VV._ambientTexture,
              set: (VV, XV) => {
                VV._ambientTexture = XV
              }
            },
            metadata: XV
          }, dP, aP), (0, tV.j)(null, null, gX, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "_opacityTexture" in VV,
              get: VV => VV._opacityTexture,
              set: (VV, XV) => {
                VV._opacityTexture = XV
              }
            },
            metadata: XV
          }, uP, vP), (0, tV.j)(null, null, ZX, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "_reflectionTexture" in VV,
              get: VV => VV._reflectionTexture,
              set: (VV, XV) => {
                VV._reflectionTexture = XV
              }
            },
            metadata: XV
          }, QP, oP), (0, tV.j)(null, null, bX, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "_emissiveTexture" in VV,
              get: VV => VV._emissiveTexture,
              set: (VV, XV) => {
                VV._emissiveTexture = XV
              }
            },
            metadata: XV
          }, GP, JP), (0, tV.j)(null, null, LX, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "_specularTexture" in VV,
              get: VV => VV._specularTexture,
              set: (VV, XV) => {
                VV._specularTexture = XV
              }
            },
            metadata: XV
          }, MP, AP), (0, tV.j)(null, null, wX, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "_bumpTexture" in VV,
              get: VV => VV._bumpTexture,
              set: (VV, XV) => {
                VV._bumpTexture = XV
              }
            },
            metadata: XV
          }, HP, mP), (0, tV.j)(null, null, eX, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "_lightmapTexture" in VV,
              get: VV => VV._lightmapTexture,
              set: (VV, XV) => {
                VV._lightmapTexture = XV
              }
            },
            metadata: XV
          }, Pt, tt), (0, tV.j)(null, null, YX, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "_refractionTexture" in VV,
              get: VV => VV._refractionTexture,
              set: (VV, XV) => {
                VV._refractionTexture = XV
              }
            },
            metadata: XV
          }, It, St), (0, tV.j)(null, null, CX, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "ambientColor" in VV,
              get: VV => VV.ambientColor,
              set: (VV, XV) => {
                VV.ambientColor = XV
              }
            },
            metadata: XV
          }, Zt, ct), (0, tV.j)(null, null, lX, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "diffuseColor" in VV,
              get: VV => VV.diffuseColor,
              set: (VV, XV) => {
                VV.diffuseColor = XV
              }
            },
            metadata: XV
          }, bt, kt), (0, tV.j)(null, null, EX, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "specularColor" in VV,
              get: VV => VV.specularColor,
              set: (VV, XV) => {
                VV.specularColor = XV
              }
            },
            metadata: XV
          }, Lt, Tt), (0, tV.j)(null, null, OX, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "emissiveColor" in VV,
              get: VV => VV.emissiveColor,
              set: (VV, XV) => {
                VV.emissiveColor = XV
              }
            },
            metadata: XV
          }, wt, nt), (0, tV.j)(null, null, FX, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: VV => "specularPower" in VV,
              get: VV => VV.specularPower,
              set: (VV, XV) => {
                VV.specularPower = XV
              }
            },
            metadata: XV
          }, et, st), (0, tV.j)(null, null, KX, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "_useAlphaFromDiffuseTexture" in VV,
              get: VV => VV._useAlphaFromDiffuseTexture,
              set: (VV, XV) => {
                VV._useAlphaFromDiffuseTexture = XV
              }
            },
            metadata: XV
          }, Yt, Ut), (0, tV.j)(null, null, WX, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: VV => "_useEmissiveAsIllumination" in VV,
              get: VV => VV._useEmissiveAsIllumination,
              set: (VV, XV) => {
                VV._useEmissiveAsIllumination = XV
              }
            },
            metadata: XV
          }, Et, Ot), (0, tV.j)(null, null, aX, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: VV => "_linkEmissiveWithDiffuse" in VV,
              get: VV => VV._linkEmissiveWithDiffuse,
              set: (VV, XV) => {
                VV._linkEmissiveWithDiffuse = XV
              }
            },
            metadata: XV
          }, rt, Wt), (0, tV.j)(null, null, zX, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: VV => "_useSpecularOverAlpha" in VV,
              get: VV => VV._useSpecularOverAlpha,
              set: (VV, XV) => {
                VV._useSpecularOverAlpha = XV
              }
            },
            metadata: XV
          }, zt, ut), (0, tV.j)(null, null, vX, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: VV => "_useReflectionOverAlpha" in VV,
              get: VV => VV._useReflectionOverAlpha,
              set: (VV, XV) => {
                VV._useReflectionOverAlpha = XV
              }
            },
            metadata: XV
          }, Bt, Qt), (0, tV.j)(null, null, BX, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: VV => "_disableLighting" in VV,
              get: VV => VV._disableLighting,
              set: (VV, XV) => {
                VV._disableLighting = XV
              }
            },
            metadata: XV
          }, qt, Gt), (0, tV.j)(null, null, oX, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: VV => "_useObjectSpaceNormalMap" in VV,
              get: VV => VV._useObjectSpaceNormalMap,
              set: (VV, XV) => {
                VV._useObjectSpaceNormalMap = XV
              }
            },
            metadata: XV
          }, Rt, Mt), (0, tV.j)(null, null, qX, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: VV => "_useParallax" in VV,
              get: VV => VV._useParallax,
              set: (VV, XV) => {
                VV._useParallax = XV
              }
            },
            metadata: XV
          }, xt, Ht), (0, tV.j)(null, null, JX, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: VV => "_useParallaxOcclusion" in VV,
              get: VV => VV._useParallaxOcclusion,
              set: (VV, XV) => {
                VV._useParallaxOcclusion = XV
              }
            },
            metadata: XV
          }, Xp, Pp), (0, tV.j)(null, null, RX, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: VV => "parallaxScaleBias" in VV,
              get: VV => VV.parallaxScaleBias,
              set: (VV, XV) => {
                VV.parallaxScaleBias = XV
              }
            },
            metadata: XV
          }, fp, Ip), (0, tV.j)(null, null, MX, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: VV => "_roughness" in VV,
              get: VV => VV._roughness,
              set: (VV, XV) => {
                VV._roughness = XV
              }
            },
            metadata: XV
          }, Sp, gp), (0, tV.j)(null, null, yX, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: VV => "indexOfRefraction" in VV,
              get: VV => VV.indexOfRefraction,
              set: (VV, XV) => {
                VV.indexOfRefraction = XV
              }
            },
            metadata: XV
          }, cp, bp), (0, tV.j)(null, null, xX, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: VV => "invertRefractionY" in VV,
              get: VV => VV.invertRefractionY,
              set: (VV, XV) => {
                VV.invertRefractionY = XV
              }
            },
            metadata: XV
          }, kp, Lp), (0, tV.j)(null, null, HX, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: VV => "alphaCutOff" in VV,
              get: VV => VV.alphaCutOff,
              set: (VV, XV) => {
                VV.alphaCutOff = XV
              }
            },
            metadata: XV
          }, Tp, wp), (0, tV.j)(null, null, mX, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: VV => "_useLightmapAsShadowmap" in VV,
              get: VV => VV._useLightmapAsShadowmap,
              set: (VV, XV) => {
                VV._useLightmapAsShadowmap = XV
              }
            },
            metadata: XV
          }, np, ep), (0, tV.j)(null, null, XP, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: VV => "_diffuseFresnelParameters" in VV,
              get: VV => VV._diffuseFresnelParameters,
              set: (VV, XV) => {
                VV._diffuseFresnelParameters = XV
              }
            },
            metadata: XV
          }, Up, Cp), (0, tV.j)(null, null, tP, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: VV => "_opacityFresnelParameters" in VV,
              get: VV => VV._opacityFresnelParameters,
              set: (VV, XV) => {
                VV._opacityFresnelParameters = XV
              }
            },
            metadata: XV
          }, Op, Fp), (0, tV.j)(null, null, fP, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: VV => "_reflectionFresnelParameters" in VV,
              get: VV => VV._reflectionFresnelParameters,
              set: (VV, XV) => {
                VV._reflectionFresnelParameters = XV
              }
            },
            metadata: XV
          }, Wp, dp), (0, tV.j)(null, null, SP, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: VV => "_refractionFresnelParameters" in VV,
              get: VV => VV._refractionFresnelParameters,
              set: (VV, XV) => {
                VV._refractionFresnelParameters = XV
              }
            },
            metadata: XV
          }, zp, vp), (0, tV.j)(null, null, jP, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: VV => "_emissiveFresnelParameters" in VV,
              get: VV => VV._emissiveFresnelParameters,
              set: (VV, XV) => {
                VV._emissiveFresnelParameters = XV
              }
            },
            metadata: XV
          }, Qp, op), (0, tV.j)(null, null, cP, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: VV => "_useReflectionFresnelFromSpecular" in VV,
              get: VV => VV._useReflectionFresnelFromSpecular,
              set: (VV, XV) => {
                VV._useReflectionFresnelFromSpecular = XV
              }
            },
            metadata: XV
          }, Gp, Jp), (0, tV.j)(null, null, kP, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: VV => "_useGlossinessFromSpecularMapAlpha" in VV,
              get: VV => VV._useGlossinessFromSpecularMapAlpha,
              set: (VV, XV) => {
                VV._useGlossinessFromSpecularMapAlpha = XV
              }
            },
            metadata: XV
          }, Mp, Ap), (0, tV.j)(null, null, TP, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: VV => "_maxSimultaneousLights" in VV,
              get: VV => VV._maxSimultaneousLights,
              set: (VV, XV) => {
                VV._maxSimultaneousLights = XV
              }
            },
            metadata: XV
          }, Hp, mp), (0, tV.j)(null, null, nP, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: VV => "_invertNormalMapX" in VV,
              get: VV => VV._invertNormalMapX,
              set: (VV, XV) => {
                VV._invertNormalMapX = XV
              }
            },
            metadata: XV
          }, Pf, tf), (0, tV.j)(null, null, sP, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: VV => "_invertNormalMapY" in VV,
              get: VV => VV._invertNormalMapY,
              set: (VV, XV) => {
                VV._invertNormalMapY = XV
              }
            },
            metadata: XV
          }, If, Sf), (0, tV.j)(null, null, UP, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: VV => "_twoSidedLighting" in VV,
              get: VV => VV._twoSidedLighting,
              set: (VV, XV) => {
                VV._twoSidedLighting = XV
              }
            },
            metadata: XV
          }, Zf, bf), (0, tV.j)(null, null, lP, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: VV => "_applyDecalMapAfterDetailMap" in VV,
              get: VV => VV._applyDecalMapAfterDetailMap,
              set: (VV, XV) => {
                VV._applyDecalMapAfterDetailMap = XV
              }
            },
            metadata: XV
          }, Tf, wf), XV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: XV
          })
        })(), VV.ForceGLSL = !1, VV._ShaderLoader = new CV.b((() => [Promise.all([PV.e(653), PV.e(652)]).then((() => PV(55625))), Promise.all([PV.e(658), PV.e(654), PV.e(667), PV.e(657)]).then((() => PV(55816)))]), (() => [Promise.all([PV.e(674), PV.e(669)]).then((() => PV(55946))), Promise.all([PV.e(675), PV.e(685), PV.e(671)]).then((() => PV(56150)))])), VV
      })(),
      uV = !1;

    function vV() {
      uV || (uV = !0, (0, cV.h)(), (0, KV.g)("BABYLON.StandardMaterial", zV), IV.f.DefaultMaterialFactory = VV => new zV("default material", VV))
    }
    Object.getOwnPropertyDescriptor(zV.prototype, "decalMap") || Object.defineProperty(zV.prototype, "decalMap", (0, rV.g)("StandardMaterial", "decalMap"))
  },
  43696: (VV, XV, PV) => {
    function tV(VV) {
      return class extends VV {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    PV.d(XV, {
      d: () => tV
    })
  },
  43686: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    class tV {
      constructor(VV, XV) {
        this._webGL = {
          load: VV,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: XV,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(VV) {
        const XV = 1 === VV ? this._webGPU : this._webGL;
        return XV.loaded ? void 0 : async () => {
          await this._loadAsync(XV)
        }
      }
      async _loadAsync(VV) {
        if (VV.loaded) return;
        let XV = VV.loadPromise;
        const PV = null === XV;
        PV && (XV = Promise.all(VV.load()), VV.loadPromise = XV);
        let tV = !1;
        try {
          await XV, tV = !0
        } finally {
          PV && this._completeLoad(VV, tV)
        }
      }
      _completeLoad(VV, XV) {
        VV.loaded = XV, VV.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);