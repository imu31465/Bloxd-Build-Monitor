export const id = 323;
export const ids = [323];
export const modules = {
  44170: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    var tU = FU(43782);

    function aU(UU) {
      return class extends UU {
        constructor() {
          super(...arguments);
          const UU = new.target;
          if (!UU[Symbol.metadata]) {
            const uU = Object.getPrototypeOf(UU)?.[Symbol.metadata];
            UU[Symbol.metadata] = uU ? Object.create(uU) : {}
          }
          const uU = (0, tU.d)(UU[Symbol.metadata]);
          uU._imageProcessingConfiguration || (uU._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(UU) {
          this._attachImageProcessingConfiguration(UU), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(UU) {
          UU !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !UU && this.vY ? this._imageProcessingConfiguration = this.vY().imageProcessingConfiguration : UU && (this._imageProcessingConfiguration = UU), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(UU) {
          this.imageProcessingConfiguration.colorCurvesEnabled = UU
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(UU) {
          this.imageProcessingConfiguration.colorGradingEnabled = UU
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(UU) {
          this._imageProcessingConfiguration.toneMappingEnabled = UU
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(UU) {
          this._imageProcessingConfiguration.exposure = UU
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(UU) {
          this._imageProcessingConfiguration.contrast = UU
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(UU) {
          this._imageProcessingConfiguration.colorGradingTexture = UU
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(UU) {
          this._imageProcessingConfiguration.colorCurves = UU
        }
      }
    }
  },
  44049: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      g: () => aU
    });
    var tU = FU(44057);

    function aU(UU) {
      return class extends UU {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class gU extends tU.b {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  44124: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => oU
    });
    var tU = FU(43768),
      aU = FU(44063),
      gU = FU(43775),
      pU = FU(44110),
      nU = FU(44057),
      NU = FU(44129),
      dU = FU(44099);
    class AU extends nU.b {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let oU = (() => {
      var UU, uU, FU, nU;
      let oU, WU, KU, xU, LU, eU, bU = NU.e,
        qU = [],
        CU = [],
        vU = [],
        iU = [],
        sU = [],
        GU = [],
        PU = [],
        hU = [],
        EU = [],
        yU = [],
        cU = [],
        zU = [];
      return UU = class extends bU {
        get texture() {
          return (0, tU.c)(this, uU, "f")
        }
        set texture(UU) {
          (0, tU.g)(this, uU, UU, "f")
        }
        get normalBlendMethod() {
          return (0, tU.c)(this, FU, "f")
        }
        set normalBlendMethod(UU) {
          (0, tU.g)(this, FU, UU, "f")
        }
        get isEnabled() {
          return (0, tU.c)(this, nU, "f")
        }
        set isEnabled(UU) {
          (0, tU.g)(this, nU, UU, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(UU) {
          let gU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(UU, "DetailMap", 140, new AU, gU), this._texture = null, uU.set(this, (0, tU.l)(this, qU, void 0)), this.diffuseBlendLevel = ((0, tU.l)(this, CU), (0, tU.l)(this, vU, 1)), this.roughnessBlendLevel = ((0, tU.l)(this, iU), (0, tU.l)(this, sU, 1)), this.bumpLevel = ((0, tU.l)(this, GU), (0, tU.l)(this, PU, 1)), this._normalBlendMethod = ((0, tU.l)(this, hU), aU.c.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), FU.set(this, (0, tU.l)(this, EU, void 0)), this._isEnabled = ((0, tU.l)(this, yU), !1), nU.set(this, (0, tU.l)(this, cU, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, tU.l)(this, zU), this._internalMarkAllSubMeshesAsTexturesDirty = UU._dirtyCallbacks[1]
        }
        isReadyForSubMesh(UU, uU, FU) {
          return !this._isEnabled || !(UU._areTexturesDirty && uU.texturesEnabled && FU.getCaps().standardDerivatives && this._texture && pU.e.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(UU, uU) {
          if (this._isEnabled) {
            UU.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const FU = uU.uL();
            UU._areTexturesDirty && (FU.getCaps().standardDerivatives && this._texture && pU.e.DetailTextureEnabled && this._isEnabled ? ((0, dU.$)(this._texture, UU, "DETAIL"), UU.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : UU.DETAIL = !1)
          } else UU.DETAIL = !1
        }
        bindForSubMesh(UU, uU) {
          if (!this._isEnabled) return;
          const FU = this._material.isFrozen;
          UU.useUbo && FU && UU.isSync || this._texture && pU.e.DetailTextureEnabled && (UU.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, dU.x)(this._texture, UU, "detail")), uU.texturesEnabled && this._texture && pU.e.DetailTextureEnabled && UU.setTexture("detailSampler", this._texture)
        }
        hasTexture(UU) {
          return this._texture === UU
        }
        getActiveTextures(UU) {
          this._texture && UU.push(this._texture)
        }
        getAnimatables(UU) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && UU.push(this._texture)
        }
        dispose(UU) {
          UU && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(UU) {
          UU.push("detailSampler")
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
      }, uU = new WeakMap, FU = new WeakMap, nU = new WeakMap, (() => {
        const uU = "function" === typeof Symbol && Symbol.metadata ? Object.create(bU[Symbol.metadata] ?? null) : void 0;
        oU = [(0, gU.D)("detailTexture"), (0, gU.e)("_markAllSubMeshesAsTexturesDirty")], WU = [(0, gU.K)()], KU = [(0, gU.K)()], xU = [(0, gU.K)()], LU = [(0, gU.K)(), (0, gU.e)("_markAllSubMeshesAsTexturesDirty")], eU = [(0, gU.K)(), (0, gU.e)("_markAllSubMeshesAsTexturesDirty")], (0, tU.j)(UU, null, oU, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: UU => "texture" in UU,
            get: UU => UU.texture,
            set: (UU, uU) => {
              UU.texture = uU
            }
          },
          metadata: uU
        }, qU, CU), (0, tU.j)(UU, null, LU, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: UU => "normalBlendMethod" in UU,
            get: UU => UU.normalBlendMethod,
            set: (UU, uU) => {
              UU.normalBlendMethod = uU
            }
          },
          metadata: uU
        }, EU, yU), (0, tU.j)(UU, null, eU, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "isEnabled" in UU,
            get: UU => UU.isEnabled,
            set: (UU, uU) => {
              UU.isEnabled = uU
            }
          },
          metadata: uU
        }, cU, zU), (0, tU.j)(null, null, WU, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: UU => "diffuseBlendLevel" in UU,
            get: UU => UU.diffuseBlendLevel,
            set: (UU, uU) => {
              UU.diffuseBlendLevel = uU
            }
          },
          metadata: uU
        }, vU, iU), (0, tU.j)(null, null, KU, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: UU => "roughnessBlendLevel" in UU,
            get: UU => UU.roughnessBlendLevel,
            set: (UU, uU) => {
              UU.roughnessBlendLevel = uU
            }
          },
          metadata: uU
        }, sU, GU), (0, tU.j)(null, null, xU, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: UU => "bumpLevel" in UU,
            get: UU => UU.bumpLevel,
            set: (UU, uU) => {
              UU.bumpLevel = uU
            }
          },
          metadata: uU
        }, PU, hU), uU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uU
        })
      })(), UU
    })()
  },
  44057: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    class tU {
      constructor(UU) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = UU, UU)
          for (const uU in UU) Object.prototype.hasOwnProperty.call(UU, uU) && this._setDefaultValue(uU)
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
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || UU, this._isDirty = !0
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
        for (const UU of Object.keys(this)) "_" !== UU[0] && this._keys.push(UU);
        if (this._externalProperties)
          for (const UU in this._externalProperties) - 1 === this._keys.indexOf(UU) && this._keys.push(UU)
      }
      isEqual(UU) {
        if (this._keys.length !== UU._keys.length) return !1;
        for (let uU = 0; uU < this._keys.length; uU++) {
          const FU = this._keys[uU];
          if (this[FU] !== UU[FU]) return !1
        }
        return !0
      }
      cloneTo(UU) {
        this._keys.length !== UU._keys.length && (UU._keys = this._keys.slice(0));
        for (let uU = 0; uU < this._keys.length; uU++) {
          const FU = this._keys[uU];
          UU[FU] = this[FU]
        }
      }
      reset() {
        for (const UU of this._keys) this._setDefaultValue(UU)
      }
      _setDefaultValue(UU) {
        const uU = this._externalProperties?.[UU]?.type ?? typeof this[UU],
          FU = this._externalProperties?.[UU]?.default;
        switch (uU) {
          case "number":
            this[UU] = FU ?? 0;
            break;
          case "string":
            this[UU] = FU ?? "";
            break;
          default:
            this[UU] = FU ?? !1
        }
      }
      toString() {
        let UU = "";
        for (let uU = 0; uU < this._keys.length; uU++) {
          const FU = this._keys[uU],
            tU = this[FU];
          switch (typeof tU) {
            case "number":
            case "string":
              UU += "#define " + FU + " " + tU + "\n";
              break;
            default:
              tU && (UU += "#define " + FU + "\n")
          }
        }
        return UU
      }
    }
  },
  44148: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      h: () => pU,
      k: () => gU
    });
    var tU, aU = FU(40401);

    function gU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const tU = uU(UU);
      if (!Number.isInteger(tU) || tU < 0 || tU > FU) throw new Error(`Invalid geometry object ID ${tU} for mesh "${UU.name}". Object IDs must be integers between 0 and 0x${FU.toString(16).toUpperCase()}.`);
      return tU
    }

    function pU(UU, uU) {
      const FU = uU(UU);
      if (!Number.isInteger(FU) || FU < 0 || FU > 255 || 0 !== FU && 0 === (63 & FU)) throw new Error(`Invalid geometry mesh-blending tag ${FU} for mesh "${UU.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return FU
    }! function(UU) {
      UU[UU.Zero = 0] = "Zero", UU[UU.One = 1] = "One", UU[UU.MaxViewZ = 2] = "MaxViewZ", UU[UU.NoClear = 3] = "NoClear"
    }(tU || (tU = {}));
    class nU {
      static CreateConfiguration(UU) {
        return nU._Configurations[UU] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: aU.e.Zero(),
          currentViewProjection: aU.e.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, nU._Configurations[UU]
      }
      static DeleteConfiguration(UU) {
        delete nU._Configurations[UU]
      }
      static GetConfiguration(UU) {
        return nU._Configurations[UU]
      }
      static _PrepareConfiguration(UU, uU, FU) {
        const tU = nU._Configurations[UU];
        tU._attachments = uU, tU._colorAttachments = FU, tU._mrtCount = uU.length;
        let aU = "#define PREPASS\n";
        for (const gU of nU.GeometryTextureDescriptions) {
          const UU = tU.defines[gU.defineIndex];
          void 0 !== UU && (aU += `#define ${gU.define}\n#define ${gU.defineIndex} ${UU}\n`)
        }
        tU.objectIdIsRedFormat && (aU += "#define PREPASS_OBJECT_ID_R8\n"), tU._defines = aU + `#define SCENE_MRT_COUNT ${uU.length}\n`
      }
      static _PrepareStringDefines(UU, uU) {
        const FU = nU._Configurations[UU];
        return !!FU?._defines && (uU.push(FU._defines), !0)
      }
      static _BindAttachmentsForEffect(UU, uU) {
        const FU = nU._Configurations[UU.currentRenderPassId];
        return !FU?._attachments || (UU.bindAttachments(uU._multiTarget ? FU._attachments : FU._colorAttachments), uU._multiTarget || void 0 !== FU.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(UU) {
        const uU = nU._Configurations[UU.currentRenderPassId];
        uU?._colorAttachments && UU.bindAttachments(uU._colorAttachments)
      }
      static _BindColorAttachments(UU) {
        const uU = nU._Configurations[UU.currentRenderPassId];
        return !uU?._colorAttachments || (UU.bindAttachments(uU._colorAttachments), void 0 !== uU.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(UU) {
        const uU = nU._Configurations[UU.currentRenderPassId];
        return !uU?._colorAttachments || void 0 !== uU.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(UU, uU) {
        const FU = nU._Configurations[UU.currentRenderPassId];
        if (!FU) return;
        const tU = UU.getAlphaMode(),
          aU = void 0 === FU.defines.PREPASS_COLOR_INDEX || 2 === tU || 1 === tU || 17 === tU;
        uU.setFloat("geometryZeroAlphaDiscard", aU ? 1 : 0)
      }
      static AddUniformsAndSamplers(UU, uU) {
        UU.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(UU, uU) {
        for (const FU of uU)
          if (FU.LJ)
            for (const uU of FU.LJ) uU._removeDrawWrapper(UU)
      }
      static PrepareDefines(UU, uU, FU) {
        if (!FU._arePrePassDirty) return;
        const tU = nU._Configurations[UU];
        if (!tU) return;
        FU.PREPASS = !0;
        let aU = 0;
        for (let gU = 0; gU < nU.GeometryTextureDescriptions.length; gU++) {
          const UU = nU.GeometryTextureDescriptions[gU],
            uU = UU.define,
            pU = UU.defineIndex,
            NU = tU.defines[pU];
          void 0 !== NU ? (FU[uU] = !0, FU[pU] = NU, aU++) : (FU[uU] = !1, delete FU[pU])
        }
        FU.PREPASS_OBJECT_ID_R8 = tU.objectIdIsRedFormat, FU.SCENE_MRT_COUNT = tU._mrtCount ?? aU, FU.BONES_VELOCITY_ENABLED = uU.useBones && uU.computeBonesUsingShaders && uU.skeleton && !uU.skeleton.isUsingTextureForMatrices && -1 === tU.excludedSkinnedMesh.indexOf(uU)
      }
      static Bind(UU, uU, FU, tU, aU) {
        const NU = nU._Configurations[UU];
        if (!NU) return;
        const dU = FU.vY(),
          AU = dU.uL();
        if (NU.reverseCulling && AU.setStateCullFaceType(dU._mirroredCameraPosition ? aU.cullBackFaces : !aU.cullBackFaces), void 0 !== NU.defines.PREPASS_OBJECT_ID_INDEX) {
          const UU = NU.objectIdIsRedFormat ? 255 : 16777215;
          let tU = FU.uniqueId;
          if (NU.objectIdProvider) tU = gU(FU, NU.objectIdProvider, UU);
          else if (tU > UU) throw new Error(`Invalid geometry object ID ${tU} for mesh "${FU.name}". Object IDs must be integers between 0 and 0x${UU.toString(16).toUpperCase()}.`);
          uU.setFloat("objectId", tU)
        }
        if (void 0 !== NU.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const UU = NU.meshBlendTagProvider ? pU(FU, NU.meshBlendTagProvider) : FU.meshBlendingTag;
          uU.setInt("meshBlendTag", UU)
        }
        if (void 0 !== NU.defines.PREPASS_VELOCITY_INDEX || void 0 !== NU.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const UU = NU._currentWorldMatrices ?? (NU._currentWorldMatrices = {}),
            aU = NU._worldMatrixFrameIds ?? (NU._worldMatrixFrameIds = {});
          if (UU[FU.uniqueId] || (UU[FU.uniqueId] = tU.clone(), NU.previousWorldMatrices[FU.uniqueId] = tU.clone()), aU[FU.uniqueId] !== AU.frameId && (NU.previousWorldMatrices[FU.uniqueId].XM(UU[FU.uniqueId]), aU[FU.uniqueId] = AU.frameId), UU[FU.uniqueId].XM(tU), -1 === NU.lastUpdateFrameId ? (NU.lastUpdateFrameId = AU.frameId, NU.previousViewProjection.XM(dU.getTransformMatrix()), NU.currentViewProjection.XM(dU.getTransformMatrix())) : NU.currentViewProjection.updateFlag !== dU.getTransformMatrix().updateFlag ? (NU.lastUpdateFrameId = AU.frameId, NU.previousViewProjection.XM(NU.currentViewProjection), NU.currentViewProjection.XM(dU.getTransformMatrix())) : NU.lastUpdateFrameId !== AU.frameId && (NU.lastUpdateFrameId = AU.frameId, NU.previousViewProjection.XM(NU.currentViewProjection)), uU.setMatrix("previousWorld", NU.previousWorldMatrices[FU.uniqueId]), uU.setMatrix("previousViewProjection", NU.previousViewProjection), FU.useBones && FU.computeBonesUsingShaders && FU.skeleton) {
            const UU = FU.skeleton;
            if (!UU.isUsingTextureForMatrices || -1 === uU.getUniformIndex("boneTextureInfo")) {
              const tU = UU.getTransformMatrices(FU);
              tU && (NU.previousBones[FU.uniqueId] || (NU.previousBones[FU.uniqueId] = tU.slice()), uU.setMatrices("mPreviousBones", NU.previousBones[FU.uniqueId]), NU.previousBones[FU.uniqueId].set(tU))
            }
          }
        }
      }
    }
    nU.GeometryTextureDescriptions = [{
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
    }], nU._Configurations = {}
  },
  44129: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => WU,
      g: () => xU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(43662),
      pU = FU(43635);
    const nU = new RegExp("^([gimus]+)!");
    class NU {
      constructor(UU) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = UU, this._scene = UU.vY(), this._engine = this._scene.uL()
      }
      _addPlugin(UU) {
        for (let tU = 0; tU < this._plugins.length; ++tU)
          if (this._plugins[tU].name === UU.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !UU.isCompatible(this._material.shaderLanguage)) throw `The plugin "${UU.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const uU = UU.getClassName();
        NU._MaterialPluginClassToMainDefine[uU] || (NU._MaterialPluginClassToMainDefine[uU] = "MATERIALPLUGIN_" + ++NU._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (UU, uU) => this._handlePluginEvent(UU, uU), this._plugins.push(UU), this._plugins.sort(((UU, uU) => UU.priority - uU.priority)), this._codeInjectionPoints = {};
        const FU = {};
        FU[NU._MaterialPluginClassToMainDefine[uU]] = {
          type: "boolean",
          default: !0
        };
        for (const tU of this._plugins) tU.collectDefines(FU), this._collectPointNames("vertex", tU.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", tU.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = FU, !0
      }
      _activatePlugin(UU) {
        -1 === this._activePlugins.indexOf(UU) && (this._activePlugins.push(UU), this._activePlugins.sort(((UU, uU) => UU.priority - uU.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), UU.registerForExtraEvents && (this._activePluginsForExtraEvents.push(UU), this._activePluginsForExtraEvents.sort(((UU, uU) => UU.priority - uU.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(UU) {
        for (let uU = 0; uU < this._plugins.length; ++uU)
          if (this._plugins[uU].name === UU) return this._plugins[uU];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(UU) {
        let uU = !0;
        for (const FU of this._activePlugins) uU = uU && FU.isReadyForSubMesh(UU.defines, this._scene, this._engine, UU.subMesh);
        UU.isReadyForSubMesh = uU
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(UU) {
        for (const uU of this._activePlugins) uU.prepareDefinesBeforeAttributes(UU.defines, this._scene, UU.mesh)
      }
      _handlePluginEventPrepareDefines(UU) {
        for (const uU of this._activePlugins) uU.prepareDefines(UU.defines, this._scene, UU.mesh)
      }
      _handlePluginEventHardBindForSubMesh(UU) {
        for (const uU of this._activePluginsForExtraEvents) uU.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, UU.subMesh)
      }
      _handlePluginEventBindForSubMesh(UU) {
        for (const uU of this._activePlugins) uU.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, UU.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(UU) {
        let uU = !1;
        for (const FU of this._activePluginsForExtraEvents)
          if (uU = FU.hasRenderTargetTextures(), uU) break;
        UU.hasRenderTargetTextures = uU
      }
      _handlePluginEventFillRenderTargetTextures(UU) {
        for (const uU of this._activePluginsForExtraEvents) uU.fillRenderTargetTextures(UU.renderTargets)
      }
      _handlePluginEvent(UU, uU) {
        switch (UU) {
          case 512: {
            const UU = uU;
            for (const uU of this._activePlugins) uU.getActiveTextures(UU.activeTextures);
            break
          }
          case 256: {
            const UU = uU;
            for (const uU of this._activePlugins) uU.getAnimatables(UU.animatables);
            break
          }
          case 1024: {
            const UU = uU;
            let FU = !1;
            for (const uU of this._activePlugins)
              if (FU = uU.hasTexture(UU.texture), FU) break;
            UU.hasTexture = FU;
            break
          }
          case 2: {
            const UU = uU;
            for (const uU of this._plugins) uU.dispose(UU.forceDisposeTextures);
            break
          }
          case 4:
            uU.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const UU = uU;
            for (const uU of this._activePlugins) UU.fallbackRank = uU.addFallbacks(UU.defines, UU.fallbacks, UU.fallbackRank), uU.getAttributes(UU.attributes, this._scene, UU.mesh);
            this._uniformList.length > 0 && UU.uniforms.push(...this._uniformList), this._samplerList.length > 0 && UU.samplers.push(...this._samplerList), this._uboList.length > 0 && UU.uniformBuffersNames.push(...this._uboList), UU.customCode = this._injectCustomCode(UU, UU.customCode);
            break
          }
          case 8: {
            const UU = uU;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const FU = 1 === this._material.shaderLanguage;
            for (const uU of this._plugins) {
              const tU = uU.getUniforms(this._material.shaderLanguage);
              if (tU) {
                if (tU.ubo)
                  for (const uU of tU.ubo) {
                    if (uU.size && uU.type) {
                      const tU = uU.arraySize ?? 0;
                      if (UU.ubo.addUniform(uU.name, uU.size, tU), FU) {
                        let UU;
                        switch (uU.type) {
                          case "mat4":
                            UU = "mat4x4f";
                            break;
                          case "float":
                            UU = "f32";
                            break;
                          default:
                            UU = `${uU.type}f`
                        }
                        this._uboDeclaration += tU > 0 ? `uniform ${uU.name}: array<${UU}, ${tU}>;\n` : `uniform ${uU.name}: ${UU};\n`
                      } else this._uboDeclaration += `${uU.type} ${uU.name}${tU>0?`[${tU}]`:""};\n`
                    }
                    this._uniformList.push(uU.name)
                  }
                tU.vertex && (this._vertexDeclaration += tU.vertex + "\n"), tU.fragment && (this._fragmentDeclaration += tU.fragment + "\n"), tU.externalUniforms && this._uniformList.push(...tU.externalUniforms)
              }
              uU.getSamplers(this._samplerList), uU.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(UU, uU) {
        if (uU)
          for (const FU in uU) this._codeInjectionPoints[UU] || (this._codeInjectionPoints[UU] = {}), this._codeInjectionPoints[UU][FU] = !0
      }
      _injectCustomCode(UU, uU) {
        return (FU, tU) => {
          uU && (tU = uU(FU, tU)), this._uboDeclaration && (tU = tU.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (tU = tU.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (tU = tU.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const aU = this._codeInjectionPoints?.[FU];
          if (!aU) return tU;
          let NU = null;
          for (let uU in aU) {
            let aU = "";
            for (const tU of this._activePlugins) {
              const nU = this._material.shaderLanguage;
              let dU = tU.getCustomCode(FU, nU)?.[uU];
              dU && (tU.resolveIncludes && (null === NU && (NU = {
                defines: [],
                indexParameters: UU.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: pU.b.GetShadersRepository(nU),
                includesShadersStore: pU.b.GetIncludesShadersStore(nU),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                NpU: this._engine.NpU,
                processCodeAfterIncludes: void 0
              }), NU.isFragment = "fragment" === FU, (0, gU.i)(dU, NU, (UU => dU = UU))), aU += dU + "\n")
            }
            if (aU.length > 0)
              if ("!" === uU.charAt(0)) {
                uU = uU.substring(1);
                let UU = "g";
                if ("!" === uU.charAt(0)) UU = "", uU = uU.substring(1);
                else {
                  const FU = nU.exec(uU);
                  FU && FU.length >= 2 && (UU = FU[1], uU = uU.substring(UU.length + 1))
                }
                UU.indexOf("g") < 0 && (UU += "g");
                const FU = new RegExp(uU, UU);
                let gU = FU.exec(tU);
                for (; null !== gU;) {
                  const {
                    index: UU
                  } = gU, uU = dU(aU, gU);
                  tU = tU.substring(0, UU) + uU + tU.substring(UU + gU[0].length), FU.lastIndex = UU + uU.length, gU = FU.exec(tU)
                }
              } else {
                const UU = "#define " + uU;
                tU = tU.replace(UU, "\n" + aU + "\n" + UU)
              }
          }
          return tU
        }
      }
    }
    NU._MaterialPluginClassToMainDefine = {}, NU._MaterialPluginCounter = 0;

    function dU(UU, uU) {
      return UU.replace(/\$(\d+)/g, ((UU, FU) => {
        const tU = Number(FU);
        return tU < uU.length ? uU[tU] : ""
      }))
    }
    var AU = FU(43795),
      oU = FU(40440);
    let WU = (() => {
        var UU;
        let uU, FU, gU, pU, nU = [],
          dU = [],
          oU = [],
          WU = [],
          KU = [],
          xU = [],
          LU = [],
          eU = [];
        return UU = class {
          isCompatible(UU) {
            return 0 === UU
          }
          _enable(UU) {
            UU && this._pluginManager._activatePlugin(this)
          }
          constructor(UU, uU, FU, aU) {
            let gU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              AU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, tU.l)(this, nU, void 0), this.priority = ((0, tU.l)(this, dU), (0, tU.l)(this, oU, 500)), this.resolveIncludes = ((0, tU.l)(this, WU), (0, tU.l)(this, KU, !1)), this.registerForExtraEvents = ((0, tU.l)(this, xU), (0, tU.l)(this, LU, !1)), this.doNotSerialize = ((0, tU.l)(this, eU), !1), this._material = UU, this.name = uU, this.priority = FU, this.resolveIncludes = AU, UU.pluginManager || (UU.pluginManager = new NU(UU), UU.EY.add((() => {
              UU.pluginManager = void 0
            }))), this._pluginDefineNames = aU, this._pluginManager = UU.pluginManager, gU && this._pluginManager._addPlugin(this), pU && this._enable(!0), this.markAllDefinesAsDirty = UU._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(UU, uU, FU, tU) {
            return !0
          }
          hardBindForSubMesh(UU, uU, FU, tU) {}
          bindForSubMesh(UU, uU, FU, tU) {}
          dispose(UU) {}
          getCustomCode(UU) {
            return null
          }
          collectDefines(UU) {
            if (this._pluginDefineNames)
              for (const uU of Object.keys(this._pluginDefineNames)) {
                if ("_" === uU[0]) continue;
                const FU = typeof this._pluginDefineNames[uU];
                UU[uU] = {
                  type: "number" === FU ? "number" : "string" === FU ? "string" : "boolean" === FU ? "boolean" : "object",
                  default: this._pluginDefineNames[uU]
                }
              }
          }
          prepareDefinesBeforeAttributes(UU, uU, FU) {}
          prepareDefines(UU, uU, FU) {}
          hasTexture(UU) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(UU) {}
          getActiveTextures(UU) {}
          getAnimatables(UU) {}
          addFallbacks(UU, uU, FU) {
            return FU
          }
          getSamplers(UU) {}
          getAttributes(UU, uU, FU) {}
          getUniformBuffersNames(UU) {}
          getUniforms() {
            return {}
          }
          copyTo(UU) {
            AU.b.Clone((() => UU), this)
          }
          serialize() {
            return AU.b.Serialize(this)
          }
          parse(UU, uU, FU) {
            AU.b.Parse((() => this), UU, uU, FU)
          }
        }, (() => {
          const NU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          uU = [(0, aU.K)()], FU = [(0, aU.K)()], gU = [(0, aU.K)()], pU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: UU => "name" in UU,
              get: UU => UU.name,
              set: (UU, uU) => {
                UU.name = uU
              }
            },
            metadata: NU
          }, nU, dU), (0, tU.j)(null, null, FU, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: UU => "priority" in UU,
              get: UU => UU.priority,
              set: (UU, uU) => {
                UU.priority = uU
              }
            },
            metadata: NU
          }, oU, WU), (0, tU.j)(null, null, gU, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: UU => "resolveIncludes" in UU,
              get: UU => UU.resolveIncludes,
              set: (UU, uU) => {
                UU.resolveIncludes = uU
              }
            },
            metadata: NU
          }, KU, xU), (0, tU.j)(null, null, pU, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: UU => "registerForExtraEvents" in UU,
              get: UU => UU.registerForExtraEvents,
              set: (UU, uU) => {
                UU.registerForExtraEvents = uU
              }
            },
            metadata: NU
          }, LU, eU), NU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: NU
          })
        })(), UU
      })(),
      KU = !1;

    function xU() {
      KU || (KU = !0, (0, oU.f)("BABYLON.MaterialPluginBase", WU))
    }
  },
  44042: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => tU
    });
    class tU {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(UU) {
        UU.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(UU) {}
      bindForSubMesh(UU, uU, FU, tU, aU) {
        if (uU.prePassRenderer && uU.prePassRenderer.enabled && uU.prePassRenderer.currentRTisSceneRT && (-1 !== uU.prePassRenderer.getIndex(2) || -1 !== uU.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[FU.uniqueId] || (this.previousWorldMatrices[FU.uniqueId] = tU.clone()), this.previousViewProjection || (this.previousViewProjection = uU.getTransformMatrix().clone(), this.currentViewProjection = uU.getTransformMatrix().clone());
          const aU = uU.uL();
          this.currentViewProjection.updateFlag !== uU.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = aU.frameId, this.previousViewProjection.XM(this.currentViewProjection), this.currentViewProjection.XM(uU.getTransformMatrix())) : this._lastUpdateFrameId !== aU.frameId && (this._lastUpdateFrameId = aU.frameId, this.previousViewProjection.XM(this.currentViewProjection)), UU.setMatrix("previousWorld", this.previousWorldMatrices[FU.uniqueId]), UU.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[FU.uniqueId] = tU.clone()
        }
      }
    }
  },
  44162: (UU, uU, FU) => {
    function tU(UU) {
      return class extends UU {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    FU.d(uU, {
      c: () => tU
    })
  },
  44034: (UU, uU, FU) => {
    FU.d(uU, {
      StandardMaterial: () => tU.e
    });
    var tU = FU(44037);
    (0, tU.d)()
  },
  44037: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => rU,
      e: () => jU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(43867),
      pU = FU(43850),
      nU = FU(40516),
      NU = FU(43903),
      dU = FU(44042),
      AU = FU(44049),
      oU = FU(43875),
      WU = FU(44063),
      KU = FU(44057),
      xU = FU(44113),
      LU = FU(44110),
      eU = FU(44120),
      bU = FU(44124),
      qU = FU(44102),
      CU = FU(44137),
      vU = FU(44099),
      iU = FU(43795),
      sU = FU(44141),
      GU = FU(44148),
      PU = FU(44155),
      hU = FU(44162),
      EU = FU(44170),
      yU = FU(40440),
      cU = FU(43658);
    const zU = {
      effect: null,
      subMesh: null
    };
    class JU extends((0, hU.c)((0, PU.b)(KU.b))) {}
    class SU extends((0, AU.g)(JU)) {
      constructor(UU) {
        super(UU), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class ZU extends((0, EU.d)(xU.e)) {}
    let jU = (() => {
        var UU, uU, AU, KU, PU, hU, EU, yU, cU, JU, jU, QU, rU, IU, kU, BU, MU, XU, RU, fU, lU, OU, TU, HU, mU, wU, YU, VU, DU, Uu, uu, Fu, tu;
        let au, gu, pu, nu, Nu, du, Au, ou, Wu, Ku, xu, Lu, eu, bu, qu, Cu, vu, iu, su, Gu, Pu, hu, Eu, yu, cu, zu, Ju, Su, Zu, ju, Qu, ru, Iu, ku, Bu, Mu, Xu, Ru, fu, lu, Ou, Tu, Hu, mu, wu, Yu, Vu, Du, UF, uF, FF, tF, aF, gF, pF, nF, NF, dF, AF, oF, WF, KF, xF, LF, eF, bF, qF, CF, vF, iF, sF, GF, PF, hF = ZU,
          EF = [],
          yF = [],
          cF = [],
          zF = [],
          JF = [],
          SF = [],
          ZF = [],
          jF = [],
          QF = [],
          rF = [],
          IF = [],
          kF = [],
          BF = [],
          MF = [],
          XF = [],
          RF = [],
          fF = [],
          lF = [],
          OF = [],
          TF = [],
          HF = [],
          mF = [],
          wF = [],
          YF = [],
          VF = [],
          DF = [],
          Ut = [],
          ut = [],
          Ft = [],
          tt = [],
          gt = [],
          pt = [],
          nt = [],
          Nt = [],
          dt = [],
          At = [],
          ot = [],
          Wt = [],
          Kt = [],
          xt = [],
          Lt = [],
          et = [],
          bt = [],
          qt = [],
          Ct = [],
          vt = [],
          it = [],
          st = [],
          Gt = [],
          Pt = [],
          ht = [],
          Et = [],
          yt = [],
          ct = [],
          zt = [],
          Jt = [],
          St = [],
          Zt = [],
          jt = [],
          Qt = [],
          rt = [],
          It = [],
          kt = [],
          Bt = [],
          Mt = [],
          Xt = [],
          Rt = [],
          ft = [],
          lt = [],
          Ot = [],
          Tt = [],
          Ht = [],
          mt = [],
          wt = [],
          Yt = [],
          Vt = [],
          Dt = [],
          Ua = [],
          ua = [],
          Fa = [],
          ta = [],
          aa = [],
          ga = [],
          pa = [],
          na = [],
          Na = [],
          da = [],
          Aa = [],
          oa = [],
          Wa = [],
          Ka = [],
          xa = [],
          La = [],
          ea = [],
          ba = [],
          qa = [],
          Ca = [],
          va = [],
          ia = [],
          sa = [],
          Ga = [],
          Pa = [],
          ha = [],
          Ea = [],
          ya = [],
          ca = [],
          za = [],
          Ja = [],
          Sa = [],
          Za = [],
          ja = [],
          Qa = [],
          ra = [],
          Ia = [],
          ka = [],
          Ba = [],
          Ma = [],
          Xa = [],
          Ra = [],
          fa = [],
          la = [],
          Oa = [],
          Ta = [],
          Ha = [],
          ma = [],
          wa = [],
          Ya = [],
          Va = [],
          Da = [],
          Ug = [],
          ug = [],
          Fg = [],
          tg = [],
          ag = [],
          gg = [],
          pg = [],
          ng = [],
          Ng = [],
          dg = [],
          Ag = [],
          og = [],
          Wg = [],
          Kg = [],
          xg = [],
          Lg = [],
          eg = [];
        return UU = class extends hF {
          get diffuseTexture() {
            return (0, tU.c)(this, uU, "f")
          }
          set diffuseTexture(UU) {
            (0, tU.g)(this, uU, UU, "f")
          }
          get ambientTexture() {
            return (0, tU.c)(this, AU, "f")
          }
          set ambientTexture(UU) {
            (0, tU.g)(this, AU, UU, "f")
          }
          get opacityTexture() {
            return (0, tU.c)(this, KU, "f")
          }
          set opacityTexture(UU) {
            (0, tU.g)(this, KU, UU, "f")
          }
          get reflectionTexture() {
            return (0, tU.c)(this, PU, "f")
          }
          set reflectionTexture(UU) {
            (0, tU.g)(this, PU, UU, "f")
          }
          get emissiveTexture() {
            return (0, tU.c)(this, hU, "f")
          }
          set emissiveTexture(UU) {
            (0, tU.g)(this, hU, UU, "f")
          }
          get specularTexture() {
            return (0, tU.c)(this, EU, "f")
          }
          set specularTexture(UU) {
            (0, tU.g)(this, EU, UU, "f")
          }
          get bumpTexture() {
            return (0, tU.c)(this, yU, "f")
          }
          set bumpTexture(UU) {
            (0, tU.g)(this, yU, UU, "f")
          }
          get lightmapTexture() {
            return (0, tU.c)(this, cU, "f")
          }
          set lightmapTexture(UU) {
            (0, tU.g)(this, cU, UU, "f")
          }
          get refractionTexture() {
            return (0, tU.c)(this, JU, "f")
          }
          set refractionTexture(UU) {
            (0, tU.g)(this, JU, UU, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, tU.c)(this, jU, "f")
          }
          set useAlphaFromDiffuseTexture(UU) {
            (0, tU.g)(this, jU, UU, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, tU.c)(this, QU, "f")
          }
          set useEmissiveAsIllumination(UU) {
            (0, tU.g)(this, QU, UU, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, tU.c)(this, rU, "f")
          }
          set linkEmissiveWithDiffuse(UU) {
            (0, tU.g)(this, rU, UU, "f")
          }
          get useSpecularOverAlpha() {
            return (0, tU.c)(this, IU, "f")
          }
          set useSpecularOverAlpha(UU) {
            (0, tU.g)(this, IU, UU, "f")
          }
          get useReflectionOverAlpha() {
            return (0, tU.c)(this, kU, "f")
          }
          set useReflectionOverAlpha(UU) {
            (0, tU.g)(this, kU, UU, "f")
          }
          get disableLighting() {
            return (0, tU.c)(this, BU, "f")
          }
          set disableLighting(UU) {
            (0, tU.g)(this, BU, UU, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, tU.c)(this, MU, "f")
          }
          set useObjectSpaceNormalMap(UU) {
            (0, tU.g)(this, MU, UU, "f")
          }
          get useParallax() {
            return (0, tU.c)(this, XU, "f")
          }
          set useParallax(UU) {
            (0, tU.g)(this, XU, UU, "f")
          }
          get useParallaxOcclusion() {
            return (0, tU.c)(this, RU, "f")
          }
          set useParallaxOcclusion(UU) {
            (0, tU.g)(this, RU, UU, "f")
          }
          get roughness() {
            return (0, tU.c)(this, fU, "f")
          }
          set roughness(UU) {
            (0, tU.g)(this, fU, UU, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, tU.c)(this, lU, "f")
          }
          set useLightmapAsShadowmap(UU) {
            (0, tU.g)(this, lU, UU, "f")
          }
          get diffuseFresnelParameters() {
            return (0, tU.c)(this, OU, "f")
          }
          set diffuseFresnelParameters(UU) {
            (0, tU.g)(this, OU, UU, "f")
          }
          get opacityFresnelParameters() {
            return (0, tU.c)(this, TU, "f")
          }
          set opacityFresnelParameters(UU) {
            (0, tU.g)(this, TU, UU, "f")
          }
          get reflectionFresnelParameters() {
            return (0, tU.c)(this, HU, "f")
          }
          set reflectionFresnelParameters(UU) {
            (0, tU.g)(this, HU, UU, "f")
          }
          get refractionFresnelParameters() {
            return (0, tU.c)(this, mU, "f")
          }
          set refractionFresnelParameters(UU) {
            (0, tU.g)(this, mU, UU, "f")
          }
          get emissiveFresnelParameters() {
            return (0, tU.c)(this, wU, "f")
          }
          set emissiveFresnelParameters(UU) {
            (0, tU.g)(this, wU, UU, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, tU.c)(this, YU, "f")
          }
          set useReflectionFresnelFromSpecular(UU) {
            (0, tU.g)(this, YU, UU, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, tU.c)(this, VU, "f")
          }
          set useGlossinessFromSpecularMapAlpha(UU) {
            (0, tU.g)(this, VU, UU, "f")
          }
          get maxSimultaneousLights() {
            return (0, tU.c)(this, DU, "f")
          }
          set maxSimultaneousLights(UU) {
            (0, tU.g)(this, DU, UU, "f")
          }
          get invertNormalMapX() {
            return (0, tU.c)(this, Uu, "f")
          }
          set invertNormalMapX(UU) {
            (0, tU.g)(this, Uu, UU, "f")
          }
          get invertNormalMapY() {
            return (0, tU.c)(this, uu, "f")
          }
          set invertNormalMapY(UU) {
            (0, tU.g)(this, uu, UU, "f")
          }
          get twoSidedLighting() {
            return (0, tU.c)(this, Fu, "f")
          }
          set twoSidedLighting(UU) {
            (0, tU.g)(this, Fu, UU, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, tU.c)(this, tu, "f")
          }
          set applyDecalMapAfterDetailMap(UU) {
            (0, tU.g)(this, tu, UU, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(FU, aU) {
            super(FU, aU, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || UU.ForceGLSL), this._diffuseTexture = (0, tU.l)(this, EF, null), uU.set(this, ((0, tU.l)(this, yF), (0, tU.l)(this, cF, void 0))), this._ambientTexture = ((0, tU.l)(this, zF), (0, tU.l)(this, JF, null)), AU.set(this, ((0, tU.l)(this, SF), (0, tU.l)(this, ZF, void 0))), this._opacityTexture = ((0, tU.l)(this, jF), (0, tU.l)(this, QF, null)), KU.set(this, ((0, tU.l)(this, rF), (0, tU.l)(this, IF, void 0))), this._reflectionTexture = ((0, tU.l)(this, kF), (0, tU.l)(this, BF, null)), PU.set(this, ((0, tU.l)(this, MF), (0, tU.l)(this, XF, void 0))), this._emissiveTexture = ((0, tU.l)(this, RF), (0, tU.l)(this, fF, null)), hU.set(this, ((0, tU.l)(this, lF), (0, tU.l)(this, OF, void 0))), this._specularTexture = ((0, tU.l)(this, TF), (0, tU.l)(this, HF, null)), EU.set(this, ((0, tU.l)(this, mF), (0, tU.l)(this, wF, void 0))), this._bumpTexture = ((0, tU.l)(this, YF), (0, tU.l)(this, VF, null)), yU.set(this, ((0, tU.l)(this, DF), (0, tU.l)(this, Ut, void 0))), this._lightmapTexture = ((0, tU.l)(this, ut), (0, tU.l)(this, Ft, null)), cU.set(this, ((0, tU.l)(this, tt), (0, tU.l)(this, gt, void 0))), this._refractionTexture = ((0, tU.l)(this, pt), (0, tU.l)(this, nt, null)), JU.set(this, ((0, tU.l)(this, Nt), (0, tU.l)(this, dt, void 0))), this.ambientColor = ((0, tU.l)(this, At), (0, tU.l)(this, ot, new nU.c(0, 0, 0))), this.diffuseColor = ((0, tU.l)(this, Wt), (0, tU.l)(this, Kt, new nU.c(1, 1, 1))), this.specularColor = ((0, tU.l)(this, xt), (0, tU.l)(this, Lt, new nU.c(1, 1, 1))), this.emissiveColor = ((0, tU.l)(this, et), (0, tU.l)(this, bt, new nU.c(0, 0, 0))), this.specularPower = ((0, tU.l)(this, qt), (0, tU.l)(this, Ct, 64)), this._useAlphaFromDiffuseTexture = ((0, tU.l)(this, vt), (0, tU.l)(this, it, !1)), jU.set(this, ((0, tU.l)(this, st), (0, tU.l)(this, Gt, void 0))), this._useEmissiveAsIllumination = ((0, tU.l)(this, Pt), (0, tU.l)(this, ht, !1)), QU.set(this, ((0, tU.l)(this, Et), (0, tU.l)(this, yt, void 0))), this._linkEmissiveWithDiffuse = ((0, tU.l)(this, ct), (0, tU.l)(this, zt, !1)), rU.set(this, ((0, tU.l)(this, Jt), (0, tU.l)(this, St, void 0))), this._useSpecularOverAlpha = ((0, tU.l)(this, Zt), (0, tU.l)(this, jt, !1)), IU.set(this, ((0, tU.l)(this, Qt), (0, tU.l)(this, rt, void 0))), this._useReflectionOverAlpha = ((0, tU.l)(this, It), (0, tU.l)(this, kt, !1)), kU.set(this, ((0, tU.l)(this, Bt), (0, tU.l)(this, Mt, void 0))), this._disableLighting = ((0, tU.l)(this, Xt), (0, tU.l)(this, Rt, !1)), BU.set(this, ((0, tU.l)(this, ft), (0, tU.l)(this, lt, void 0))), this._useObjectSpaceNormalMap = ((0, tU.l)(this, Ot), (0, tU.l)(this, Tt, !1)), MU.set(this, ((0, tU.l)(this, Ht), (0, tU.l)(this, mt, void 0))), this._useParallax = ((0, tU.l)(this, wt), (0, tU.l)(this, Yt, !1)), XU.set(this, ((0, tU.l)(this, Vt), (0, tU.l)(this, Dt, void 0))), this._useParallaxOcclusion = ((0, tU.l)(this, Ua), (0, tU.l)(this, ua, !1)), RU.set(this, ((0, tU.l)(this, Fa), (0, tU.l)(this, ta, void 0))), this.parallaxScaleBias = ((0, tU.l)(this, aa), (0, tU.l)(this, ga, .05)), this._roughness = ((0, tU.l)(this, pa), (0, tU.l)(this, na, 0)), fU.set(this, ((0, tU.l)(this, Na), (0, tU.l)(this, da, void 0))), this.indexOfRefraction = ((0, tU.l)(this, Aa), (0, tU.l)(this, oa, .98)), this.invertRefractionY = ((0, tU.l)(this, Wa), (0, tU.l)(this, Ka, !0)), this.alphaCutOff = ((0, tU.l)(this, xa), (0, tU.l)(this, La, .4)), this._useLightmapAsShadowmap = ((0, tU.l)(this, ea), (0, tU.l)(this, ba, !1)), lU.set(this, ((0, tU.l)(this, qa), (0, tU.l)(this, Ca, void 0))), this._diffuseFresnelParameters = ((0, tU.l)(this, va), (0, tU.l)(this, ia, void 0)), OU.set(this, ((0, tU.l)(this, sa), (0, tU.l)(this, Ga, void 0))), this._opacityFresnelParameters = ((0, tU.l)(this, Pa), (0, tU.l)(this, ha, void 0)), TU.set(this, ((0, tU.l)(this, Ea), (0, tU.l)(this, ya, void 0))), this._reflectionFresnelParameters = ((0, tU.l)(this, ca), (0, tU.l)(this, za, void 0)), HU.set(this, ((0, tU.l)(this, Ja), (0, tU.l)(this, Sa, void 0))), this._refractionFresnelParameters = ((0, tU.l)(this, Za), (0, tU.l)(this, ja, void 0)), mU.set(this, ((0, tU.l)(this, Qa), (0, tU.l)(this, ra, void 0))), this._emissiveFresnelParameters = ((0, tU.l)(this, Ia), (0, tU.l)(this, ka, void 0)), wU.set(this, ((0, tU.l)(this, Ba), (0, tU.l)(this, Ma, void 0))), this._useReflectionFresnelFromSpecular = ((0, tU.l)(this, Xa), (0, tU.l)(this, Ra, !1)), YU.set(this, ((0, tU.l)(this, fa), (0, tU.l)(this, la, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, tU.l)(this, Oa), (0, tU.l)(this, Ta, !1)), VU.set(this, ((0, tU.l)(this, Ha), (0, tU.l)(this, ma, void 0))), this._maxSimultaneousLights = ((0, tU.l)(this, wa), (0, tU.l)(this, Ya, 4)), DU.set(this, ((0, tU.l)(this, Va), (0, tU.l)(this, Da, void 0))), this._invertNormalMapX = ((0, tU.l)(this, Ug), (0, tU.l)(this, ug, !1)), Uu.set(this, ((0, tU.l)(this, Fg), (0, tU.l)(this, tg, void 0))), this._invertNormalMapY = ((0, tU.l)(this, ag), (0, tU.l)(this, gg, !1)), uu.set(this, ((0, tU.l)(this, pg), (0, tU.l)(this, ng, void 0))), this._twoSidedLighting = ((0, tU.l)(this, Ng), (0, tU.l)(this, dg, !1)), Fu.set(this, ((0, tU.l)(this, Ag), (0, tU.l)(this, og, void 0))), this._applyDecalMapAfterDetailMap = ((0, tU.l)(this, Wg), (0, tU.l)(this, Kg, !1)), tu.set(this, ((0, tU.l)(this, xg), (0, tU.l)(this, Lg, void 0))), this._vertexPullingMetadata = ((0, tU.l)(this, eg), null), this._renderTargets = new gU.g(16), this._globalAmbientColor = new nU.c(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new bU.d(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new dU.d, this.getRenderTargetTextures = () => (this._renderTargets.reset(), UU.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), UU.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(UU.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(UU.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === WU.c.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== WU.c.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(uU, FU) {
            let tU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const aU = FU._drawWrapper;
            if (aU.effect && this.isFrozen && aU._wasPreviouslyReady && aU._wasPreviouslyUsingInstances === tU) return !0;
            FU.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), FU.materialDefines = new SU(this._eventInfo.defineNames));
            const gU = this.vY(),
              pU = FU.materialDefines;
            if (this._isReadyForSubMesh(FU)) return !0;
            const nU = gU.uL();
            if (pU._needNormals = (0, vU.Y)(gU, uU, pU, !0, this._maxSimultaneousLights, this._disableLighting), !(0, vU.c)(gU, uU, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, vU.gb)(gU, pU);
            const AU = this.needAlphaBlendingForMesh(uU) && this.vY().useOrderIndependentTransparency;
            if ((0, vU.nb)(gU, pU, this.canRenderToMRT && !AU), (0, vU.jb)(gU, pU, AU), GU.d.PrepareDefines(nU.currentRenderPassId, uU, pU), pU._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, pU._needUVs = !1;
              for (let UU = 1; UU <= 6; ++UU) pU["MAINUV" + UU] = !1;
              if (gU.texturesEnabled) {
                if (pU.DIFFUSEDIRECTUV = 0, pU.BUMPDIRECTUV = 0, pU.AMBIENTDIRECTUV = 0, pU.OPACITYDIRECTUV = 0, pU.EMISSIVEDIRECTUV = 0, pU.SPECULARDIRECTUV = 0, pU.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && UU.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, vU.$)(this._diffuseTexture, pU, "DIFFUSE")
                } else pU.DIFFUSE = !1;
                if (this._ambientTexture && UU.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, vU.$)(this._ambientTexture, pU, "AMBIENT")
                } else pU.AMBIENT = !1;
                if (this._opacityTexture && UU.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, vU.$)(this._opacityTexture, pU, "OPACITY"), pU.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else pU.OPACITY = !1;
                if (this._reflectionTexture && UU.ReflectionTextureEnabled ? (pU.ROUGHNESS = this._roughness > 0, pU.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (pU.ROUGHNESS = !1, pU.REFLECTIONOVERALPHA = !1), !(0, vU.X)(gU, this._reflectionTexture, pU)) return !1;
                if (this._emissiveTexture && UU.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, vU.$)(this._emissiveTexture, pU, "EMISSIVE")
                } else pU.EMISSIVE = !1;
                if (this._lightmapTexture && UU.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, vU.$)(this._lightmapTexture, pU, "LIGHTMAP"), pU.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, pU.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else pU.LIGHTMAP = !1;
                if (this._specularTexture && UU.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, vU.$)(this._specularTexture, pU, "SPECULAR"), pU.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else pU.SPECULAR = !1;
                if (gU.uL().getCaps().standardDerivatives && this._bumpTexture && UU.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, vU.$)(this._bumpTexture, pU, "BUMP"), pU.PARALLAX = this._useParallax, pU.PARALLAX_RHS = gU.useRightHandedSystem, pU.PARALLAXOCCLUSION = this._useParallaxOcclusion, pU.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else pU.BUMP = !1, pU.PARALLAX = !1, pU.PARALLAX_RHS = !1, pU.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && UU.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  pU._needUVs = !0, pU.REFRACTION = !0, pU.REFRACTIONMAP_3D = this._refractionTexture.isCube, pU.RGBDREFRACTION = this._refractionTexture.isRGBD, pU.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else pU.REFRACTION = !1;
                pU.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else pU.DIFFUSE = !1, pU.AMBIENT = !1, pU.OPACITY = !1, pU.REFLECTION = !1, pU.EMISSIVE = !1, pU.LIGHTMAP = !1, pU.BUMP = !1, pU.REFRACTION = !1;
              pU.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), pU.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, pU.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, pU.SPECULAROVERALPHA = this._useSpecularOverAlpha, pU.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, pU.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, pU.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(uU), pU.TEXTURE_REPETITION_MODE = nU.version > 1 || nU.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = pU, this._eventInfo.subMesh = FU, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (pU._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(pU), pU.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, pU.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (pU._areFresnelDirty && (UU.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (pU.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, pU.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, pU.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, pU.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, pU.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, pU.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, pU._needNormals = !0, pU.FRESNEL = !0) : pU.FRESNEL = !1), pU.AREALIGHTUSED || pU.CLUSTLIGHT_BATCH)
              for (let UU = 0; UU < uU.lightSources.length; UU++)
                if (!uU.lightSources[UU]._isReady()) return !1;
            (0, vU.db)(uU, gU, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(uU), pU, this._applyDecalMapAfterDetailMap, this._useVertexPulling, FU.getRenderingMesh(), this._isVertexOutputInvariant), (0, vU.V)(gU, nU, this, pU, tU, null, FU.getRenderingMesh().hasThinInstances), this._eventInfo.defines = pU, this._eventInfo.mesh = uU, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, vU.R)(uU, pU, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let WU = !1;
            if (pU.isDirty) {
              const tU = pU._areLightsDisposed;
              pU.markAsProcessed();
              const aU = new eU.e;
              pU.REFLECTION && aU.addFallback(0, "REFLECTION"), pU.SPECULAR && aU.addFallback(0, "SPECULAR"), pU.BUMP && aU.addFallback(0, "BUMP"), pU.PARALLAX && aU.addFallback(1, "PARALLAX"), pU.PARALLAX_RHS && aU.addFallback(1, "PARALLAX_RHS"), pU.PARALLAXOCCLUSION && aU.addFallback(0, "PARALLAXOCCLUSION"), pU.SPECULAROVERALPHA && aU.addFallback(0, "SPECULAROVERALPHA"), pU.FOG && aU.addFallback(1, "FOG"), pU.POINTSIZE && aU.addFallback(0, "POINTSIZE"), pU.LOGARITHMICDEPTH && aU.addFallback(0, "LOGARITHMICDEPTH"), (0, vU.y)(pU, aU, this._maxSimultaneousLights), pU.SPECULARTERM && aU.addFallback(0, "SPECULARTERM"), pU.DIFFUSEFRESNEL && aU.addFallback(1, "DIFFUSEFRESNEL"), pU.OPACITYFRESNEL && aU.addFallback(2, "OPACITYFRESNEL"), pU.REFLECTIONFRESNEL && aU.addFallback(3, "REFLECTIONFRESNEL"), pU.EMISSIVEFRESNEL && aU.addFallback(4, "EMISSIVEFRESNEL"), pU.FRESNEL && aU.addFallback(4, "FRESNEL"), pU.MULTIVIEW && aU.addFallback(0, "MULTIVIEW");
              const AU = [NU.n.PositionKind];
              pU.NORMAL && AU.push(NU.n.NormalKind), pU.TANGENT && AU.push(NU.n.TangentKind);
              for (let UU = 1; UU <= 6; ++UU) pU["UV" + UU] && AU.push(`uv${1===UU?"":UU}`);
              pU.VERTEXCOLOR && AU.push(NU.n.ColorKind), (0, vU.F)(AU, uU, pU, aU), (0, vU.J)(AU, pU), (0, vU.K)(AU, uU, pU), (0, vU.C)(AU, uU, pU);
              let KU = "default";
              const xU = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                LU = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, vU.tb)(xU, LU, !1);
              const bU = ["Material", "Scene", "Mesh"],
                iU = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: pU.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = aU, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = pU, this._eventInfo.uniforms = xU, this._eventInfo.attributes = AU, this._eventInfo.samplers = LU, this._eventInfo.uniformBuffersNames = bU, this._eventInfo.customCode = void 0, this._eventInfo.mesh = uU, this._eventInfo.indexParameters = iU, this._callbackPluginEventGeneric(128, this._eventInfo), GU.d.AddUniformsAndSamplers(xU, LU), dU.d.AddUniforms(xU), dU.d.AddSamplers(LU), oU.e && (oU.e.PrepareUniforms(xU, pU), oU.e.PrepareSamplers(LU, pU)), (0, vU.vb)({
                  uniformsNames: xU,
                  uniformBuffersNames: bU,
                  samplers: LU,
                  defines: pU,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, qU.e)(xU), this._useVertexPulling) {
                const UU = FU.getRenderingMesh(),
                  uU = UU?.geometry;
                uU && (this._vertexPullingMetadata = (0, CU.e)(uU), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((UU, uU) => {
                  xU.push(`vp_${uU}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const sU = {};
              this.customShaderNameResolve && (KU = this.customShaderNameResolve(KU, xU, bU, LU, pU, AU, sU));
              const PU = pU.toString(),
                hU = FU.effect,
                EU = gU.uL().createEffect(KU, {
                  attributes: AU,
                  uniformsNames: xU,
                  uniformBuffersNames: bU,
                  samplers: LU,
                  defines: PU,
                  fallbacks: aU,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: iU,
                  processFinalCode: sU.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: pU.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: UU._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, nU);
              if (this._eventInfo.customCode = void 0, EU)
                if (this._onEffectCreatedObservable && (zU.effect = EU, zU.subMesh = FU, this._onEffectCreatedObservable.notifyObservers(zU)), this.allowShaderHotSwapping && hU && !EU.isReady()) {
                  if (pU.markAsUnprocessed(), WU = this.isFrozen, tU) return pU._areLightsDisposed = !0, !1
                } else gU.resetCachedMaterial(), FU.setEffect(EU, pU, this._materialContext)
            }
            return !(!FU.effect || !FU.effect.isReady()) && (pU._renderId = gU.getRenderId(), aU._wasPreviouslyReady = !WU, aU._wasPreviouslyUsingInstances = tU, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const UU = this._uniformBuffer;
            UU.addUniform("diffuseLeftColor", 4), UU.addUniform("diffuseRightColor", 4), UU.addUniform("opacityParts", 4), UU.addUniform("reflectionLeftColor", 4), UU.addUniform("reflectionRightColor", 4), UU.addUniform("refractionLeftColor", 4), UU.addUniform("refractionRightColor", 4), UU.addUniform("emissiveLeftColor", 4), UU.addUniform("emissiveRightColor", 4), UU.addUniform("vDiffuseInfos", 2), UU.addUniform("vAmbientInfos", 2), UU.addUniform("vOpacityInfos", 2), UU.addUniform("vEmissiveInfos", 2), UU.addUniform("vLightmapInfos", 2), UU.addUniform("vSpecularInfos", 2), UU.addUniform("vBumpInfos", 3), UU.addUniform("diffuseMatrix", 16), UU.addUniform("ambientMatrix", 16), UU.addUniform("opacityMatrix", 16), UU.addUniform("emissiveMatrix", 16), UU.addUniform("lightmapMatrix", 16), UU.addUniform("specularMatrix", 16), UU.addUniform("bumpMatrix", 16), UU.addUniform("vTangentSpaceParams", 2), UU.addUniform("pointSize", 1), UU.addUniform("alphaCutOff", 1), UU.addUniform("refractionMatrix", 16), UU.addUniform("vRefractionInfos", 4), UU.addUniform("vRefractionPosition", 3), UU.addUniform("vRefractionSize", 3), UU.addUniform("vSpecularColor", 4), UU.addUniform("vEmissiveColor", 3), UU.addUniform("vDiffuseColor", 4), UU.addUniform("vAmbientColor", 3), UU.addUniform("cameraInfo", 4), UU.addUniform("vTextureRepetitionHexTilingParams", 4), (0, vU.pb)(UU, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(uU, FU, tU) {
            const aU = this.vY(),
              gU = tU.materialDefines;
            if (!gU) return;
            const NU = tU.effect;
            if (!NU) return;
            this._activeEffect = NU, FU.getMeshUniformBuffer().bindToEffect(NU, "Mesh"), FU.transferToEffect(uU), this._uniformBuffer.bindToEffect(NU, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, aU, FU, uU, this.isFrozen), GU.d.Bind(aU.uL().currentRenderPassId, this._activeEffect, FU, uU, this);
            const dU = aU.activeCamera;
            dU ? this._uniformBuffer.updateFloat4("cameraInfo", dU.minZ, dU.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const AU = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", AU[0], AU[1], AU[2], AU[3]), this._eventInfo.subMesh = tU, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), gU.OBJECTSPACE_NORMALMAP && (uU.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const oU = this._mustRebind(aU, NU, tU, FU.visibility),
              WU = aU.uL()._features.needToAlwaysBindUniformBuffers;
            (0, vU.d)(FU, NU), this._vertexPullingMetadata && (0, CU.b)(NU, this._vertexPullingMetadata);
            const KU = this._uniformBuffer;
            if (oU) {
              if (this.bindViewProjection(NU), !KU.useUbo || !this.isFrozen || !KU.isSync || tU._drawWrapper._forceRebindOnNextCall) {
                if (UU.FresnelEnabled && gU.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (KU.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), KU.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const UU = nU.g.Color3[0];
                    UU.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), KU.updateColor4("opacityParts", UU, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (KU.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), KU.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (KU.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), KU.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (KU.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), KU.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (gU.ALPHATEST && KU.updateFloat("alphaCutOff", this.alphaCutOff), aU.texturesEnabled && (this._diffuseTexture && UU.DiffuseTextureEnabled && (KU.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, vU.x)(this._diffuseTexture, KU, "diffuse")), this._ambientTexture && UU.AmbientTextureEnabled && (KU.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, vU.x)(this._ambientTexture, KU, "ambient")), this._opacityTexture && UU.OpacityTextureEnabled && (KU.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, vU.x)(this._opacityTexture, KU, "opacity")), (0, vU.h)(aU, gU, KU, nU.c.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && UU.ReflectionTextureEnabled || KU.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && UU.EmissiveTextureEnabled && (KU.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, vU.x)(this._emissiveTexture, KU, "emissive")), this._lightmapTexture && UU.LightmapTextureEnabled && (KU.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, vU.x)(this._lightmapTexture, KU, "lightmap")), this._specularTexture && UU.SpecularTextureEnabled && (KU.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, vU.x)(this._specularTexture, KU, "specular")), this._bumpTexture && aU.uL().getCaps().standardDerivatives && UU.BumpTextureEnabled && (KU.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, vU.x)(this._bumpTexture, KU, "bump"), aU._mirroredCameraPosition ? KU.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : KU.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && UU.RefractionTextureEnabled)) {
                  let UU = 1;
                  if (this._refractionTexture.isCube || (KU.cFU("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (UU = this._refractionTexture.depth)), KU.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, UU, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const UU = this._refractionTexture;
                    KU.updateVector3("vRefractionPosition", UU.boundingBoxPosition), KU.updateVector3("vRefractionSize", UU.boundingBoxSize)
                  }
                }
                this.pointsCloud && KU.updateFloat("pointSize", this.pointSize), KU.updateColor4("vSpecularColor", this.specularColor, this.specularPower), KU.updateColor3("vEmissiveColor", UU.EmissiveTextureEnabled ? this.emissiveColor : nU.c.BlackReadOnly), KU.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), aU.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), KU.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              aU.texturesEnabled && (this._diffuseTexture && UU.DiffuseTextureEnabled && NU.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && UU.AmbientTextureEnabled && NU.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && UU.OpacityTextureEnabled && NU.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && UU.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? NU.setTexture("reflectionCubeSampler", this._reflectionTexture) : NU.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && UU.EmissiveTextureEnabled && NU.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && UU.LightmapTextureEnabled && NU.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && UU.SpecularTextureEnabled && NU.setTexture("specularSampler", this._specularTexture), this._bumpTexture && aU.uL().getCaps().standardDerivatives && UU.BumpTextureEnabled && NU.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && UU.RefractionTextureEnabled && (this._refractionTexture.isCube ? NU.setTexture("refractionCubeSampler", this._refractionTexture) : NU.setTexture("refraction2DSampler", this._refractionTexture))), this.vY().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(FU) && this.vY().depthPeelingRenderer.bind(NU), this._eventInfo.subMesh = tU, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, qU.g)(NU, this, aU), this.bindEyePosition(NU)
            } else WU && (this._needToBindSceneUbo = !0);
            !oU && this.isFrozen && !WU || !aU.lightsEnabled || this._disableLighting || (0, vU.m)(aU, FU, NU, gU, this._maxSimultaneousLights), !oU && this.isFrozen || ((aU.fogEnabled && FU.applyFog && aU.fogMode !== pU.g.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || FU.receiveShadows || gU.PREPASS || gU.CLUSTLIGHT_BATCH) && this.bindView(NU), (0, vU.e)(aU, FU, NU), gU.NUM_MORPH_INFLUENCERS && (0, vU.r)(FU, NU), gU.BAKED_VERTEX_ANIMATION_TEXTURE && FU.bakedVertexAnimationManager?.bind(NU, gU.INSTANCES), this.useLogarithmicDepth && (0, vU.p)(gU, NU, aU), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(FU, this._activeEffect, tU), KU.update()
          }
          _canBindRunFollower(uU, FU, tU, aU, gU) {
            const pU = uU.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === UU.prototype.isReadyForSubMesh && this.bindForSubMesh === UU.prototype.bindForSubMesh && this._mustRebind === xU.e.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !FU._features.needToAlwaysBindUniformBuffers && !(pU && pU.enabled && pU.currentRTisSceneRT) && !GU.d._Configurations[FU.currentRenderPassId] && !aU.materialDefines?.OBJECTSPACE_NORMALMAP && !tU.skeleton && !gU._bonesComputationForcedToCPU
          }
          _bindRunFollower(UU, uU, FU, tU) {
            this._activeEffect = tU, uU.getMeshUniformBuffer().bindToEffect(tU, "Mesh"), uU.transferToEffect(UU);
            const aU = this._uniformBuffer;
            aU.bindToEffect(tU, "Material");
            const gU = this._scene.activeCamera;
            gU ? aU.updateFloat4("cameraInfo", gU.minZ, gU.maxZ, 0, 0) : aU.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const pU = this.textureRepetitionHexTilingParams;
            aU.updateFloat4("vTextureRepetitionHexTilingParams", pU[0], pU[1], pU[2], pU[3]), this._afterBind(uU, tU, FU), aU.update()
          }
          getAnimatables() {
            const UU = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && UU.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && UU.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && UU.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && UU.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && UU.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && UU.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && UU.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && UU.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && UU.push(this._refractionTexture), UU
          }
          getActiveTextures() {
            const UU = super.getActiveTextures();
            return this._diffuseTexture && UU.push(this._diffuseTexture), this._ambientTexture && UU.push(this._ambientTexture), this._opacityTexture && UU.push(this._opacityTexture), this._reflectionTexture && UU.push(this._reflectionTexture), this._emissiveTexture && UU.push(this._emissiveTexture), this._specularTexture && UU.push(this._specularTexture), this._bumpTexture && UU.push(this._bumpTexture), this._lightmapTexture && UU.push(this._lightmapTexture), this._refractionTexture && UU.push(this._refractionTexture), UU
          }
          hasTexture(UU) {
            return !!super.hasTexture(UU) || (this._diffuseTexture === UU || (this._ambientTexture === UU || (this._opacityTexture === UU || (this._reflectionTexture === UU || (this._emissiveTexture === UU || (this._specularTexture === UU || (this._bumpTexture === UU || (this._lightmapTexture === UU || this._refractionTexture === UU))))))))
          }
          dispose(UU, uU) {
            uU && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(UU, uU)
          }
          clone(uU) {
            let FU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const aU = iU.b.Clone((() => new UU(uU, this.vY())), this, {
              cloneTexturesOnlyOnce: FU
            });
            return aU.name = uU, aU.id = uU, this.stencil.copyTo(aU.stencil), this._clonePlugins(aU, tU), aU
          }
          static Parse(uU, FU, tU) {
            const aU = iU.b.Parse((() => new UU(uU.name, FU)), uU, FU, tU);
            return uU.stencil && aU.stencil.parse(uU.stencil, FU, tU), WU.c._ParsePlugins(uU, aU, FU, tU), aU
          }
          static get DiffuseTextureEnabled() {
            return LU.e.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(UU) {
            LU.e.DiffuseTextureEnabled = UU
          }
          static get DetailTextureEnabled() {
            return LU.e.DetailTextureEnabled
          }
          static set DetailTextureEnabled(UU) {
            LU.e.DetailTextureEnabled = UU
          }
          static get AmbientTextureEnabled() {
            return LU.e.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(UU) {
            LU.e.AmbientTextureEnabled = UU
          }
          static get OpacityTextureEnabled() {
            return LU.e.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(UU) {
            LU.e.OpacityTextureEnabled = UU
          }
          static get ReflectionTextureEnabled() {
            return LU.e.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(UU) {
            LU.e.ReflectionTextureEnabled = UU
          }
          static get EmissiveTextureEnabled() {
            return LU.e.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(UU) {
            LU.e.EmissiveTextureEnabled = UU
          }
          static get SpecularTextureEnabled() {
            return LU.e.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(UU) {
            LU.e.SpecularTextureEnabled = UU
          }
          static get BumpTextureEnabled() {
            return LU.e.BumpTextureEnabled
          }
          static set BumpTextureEnabled(UU) {
            LU.e.BumpTextureEnabled = UU
          }
          static get LightmapTextureEnabled() {
            return LU.e.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(UU) {
            LU.e.LightmapTextureEnabled = UU
          }
          static get RefractionTextureEnabled() {
            return LU.e.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(UU) {
            LU.e.RefractionTextureEnabled = UU
          }
          static get ColorGradingTextureEnabled() {
            return LU.e.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(UU) {
            LU.e.ColorGradingTextureEnabled = UU
          }
          static get FresnelEnabled() {
            return LU.e.FresnelEnabled
          }
          static set FresnelEnabled(UU) {
            LU.e.FresnelEnabled = UU
          }
        }, uU = new WeakMap, AU = new WeakMap, KU = new WeakMap, PU = new WeakMap, hU = new WeakMap, EU = new WeakMap, yU = new WeakMap, cU = new WeakMap, JU = new WeakMap, jU = new WeakMap, QU = new WeakMap, rU = new WeakMap, IU = new WeakMap, kU = new WeakMap, BU = new WeakMap, MU = new WeakMap, XU = new WeakMap, RU = new WeakMap, fU = new WeakMap, lU = new WeakMap, OU = new WeakMap, TU = new WeakMap, HU = new WeakMap, mU = new WeakMap, wU = new WeakMap, YU = new WeakMap, VU = new WeakMap, DU = new WeakMap, Uu = new WeakMap, uu = new WeakMap, Fu = new WeakMap, tu = new WeakMap, (() => {
          const uU = "function" === typeof Symbol && Symbol.metadata ? Object.create(hF[Symbol.metadata] ?? null) : void 0;
          au = [(0, aU.D)("diffuseTexture")], gu = [(0, aU.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], pu = [(0, aU.D)("ambientTexture")], nu = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], Nu = [(0, aU.D)("opacityTexture")], du = [(0, aU.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Au = [(0, aU.D)("reflectionTexture")], ou = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], Wu = [(0, aU.D)("emissiveTexture")], Ku = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], xu = [(0, aU.D)("specularTexture")], Lu = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], eu = [(0, aU.D)("bumpTexture")], bu = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], qu = [(0, aU.D)("lightmapTexture")], Cu = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], vu = [(0, aU.D)("refractionTexture")], iu = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], su = [(0, aU.m)("ambient")], Gu = [(0, aU.m)("diffuse")], Pu = [(0, aU.m)("specular")], hu = [(0, aU.m)("emissive")], Eu = [(0, aU.K)()], yu = [(0, aU.K)("useAlphaFromDiffuseTexture")], cu = [() => ({
            init(UU) {
              return void 0 === UU && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = UU), UU
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(UU) {
              this._useAlphaFromDiffuseTexture = UU
            }
          })], zu = [(0, aU.K)("useEmissiveAsIllumination")], Ju = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], Su = [(0, aU.K)("linkEmissiveWithDiffuse")], Zu = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], ju = [(0, aU.K)("useSpecularOverAlpha")], Qu = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], ru = [(0, aU.K)("useReflectionOverAlpha")], Iu = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], ku = [(0, aU.K)("disableLighting")], Bu = [(0, aU.e)("_markAllSubMeshesAsLightsDirty")], Mu = [(0, aU.K)("useObjectSpaceNormalMap")], Xu = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], Ru = [(0, aU.K)("useParallax")], fu = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], lu = [(0, aU.K)("useParallaxOcclusion")], Ou = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], Tu = [(0, aU.K)()], Hu = [(0, aU.K)("roughness")], mu = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], wu = [(0, aU.K)()], Yu = [(0, aU.K)()], Vu = [(0, aU.K)()], Du = [(0, aU.K)("useLightmapAsShadowmap")], UF = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], uF = [(0, aU.q)("diffuseFresnelParameters")], FF = [(0, aU.e)("_markAllSubMeshesAsFresnelDirty")], tF = [(0, aU.q)("opacityFresnelParameters")], aF = [(0, aU.e)("_markAllSubMeshesAsFresnelAndMiscDirty")], gF = [(0, aU.q)("reflectionFresnelParameters")], pF = [(0, aU.e)("_markAllSubMeshesAsFresnelDirty")], nF = [(0, aU.q)("refractionFresnelParameters")], NF = [(0, aU.e)("_markAllSubMeshesAsFresnelDirty")], dF = [(0, aU.q)("emissiveFresnelParameters")], AF = [(0, aU.e)("_markAllSubMeshesAsFresnelDirty")], oF = [(0, aU.K)("useReflectionFresnelFromSpecular")], WF = [(0, aU.e)("_markAllSubMeshesAsFresnelDirty")], KF = [(0, aU.K)("useGlossinessFromSpecularMapAlpha")], xF = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], LF = [(0, aU.K)("maxSimultaneousLights")], eF = [(0, aU.e)("_markAllSubMeshesAsLightsDirty")], bF = [(0, aU.K)("invertNormalMapX")], qF = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], CF = [(0, aU.K)("invertNormalMapY")], vF = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], iF = [(0, aU.K)("twoSidedLighting")], sF = [(0, aU.e)("_markAllSubMeshesAsTexturesDirty")], GF = [(0, aU.K)("applyDecalMapAfterDetailMap")], PF = [(0, aU.e)("_markAllSubMeshesAsMiscDirty")], (0, tU.j)(UU, null, gu, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "diffuseTexture" in UU,
              get: UU => UU.diffuseTexture,
              set: (UU, uU) => {
                UU.diffuseTexture = uU
              }
            },
            metadata: uU
          }, cF, zF), (0, tU.j)(UU, null, nu, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "ambientTexture" in UU,
              get: UU => UU.ambientTexture,
              set: (UU, uU) => {
                UU.ambientTexture = uU
              }
            },
            metadata: uU
          }, ZF, jF), (0, tU.j)(UU, null, du, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "opacityTexture" in UU,
              get: UU => UU.opacityTexture,
              set: (UU, uU) => {
                UU.opacityTexture = uU
              }
            },
            metadata: uU
          }, IF, kF), (0, tU.j)(UU, null, ou, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "reflectionTexture" in UU,
              get: UU => UU.reflectionTexture,
              set: (UU, uU) => {
                UU.reflectionTexture = uU
              }
            },
            metadata: uU
          }, XF, RF), (0, tU.j)(UU, null, Ku, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "emissiveTexture" in UU,
              get: UU => UU.emissiveTexture,
              set: (UU, uU) => {
                UU.emissiveTexture = uU
              }
            },
            metadata: uU
          }, OF, TF), (0, tU.j)(UU, null, Lu, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "specularTexture" in UU,
              get: UU => UU.specularTexture,
              set: (UU, uU) => {
                UU.specularTexture = uU
              }
            },
            metadata: uU
          }, wF, YF), (0, tU.j)(UU, null, bu, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "bumpTexture" in UU,
              get: UU => UU.bumpTexture,
              set: (UU, uU) => {
                UU.bumpTexture = uU
              }
            },
            metadata: uU
          }, Ut, ut), (0, tU.j)(UU, null, Cu, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "lightmapTexture" in UU,
              get: UU => UU.lightmapTexture,
              set: (UU, uU) => {
                UU.lightmapTexture = uU
              }
            },
            metadata: uU
          }, gt, pt), (0, tU.j)(UU, null, iu, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "refractionTexture" in UU,
              get: UU => UU.refractionTexture,
              set: (UU, uU) => {
                UU.refractionTexture = uU
              }
            },
            metadata: uU
          }, dt, At), (0, tU.j)(UU, null, cu, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "useAlphaFromDiffuseTexture" in UU,
              get: UU => UU.useAlphaFromDiffuseTexture,
              set: (UU, uU) => {
                UU.useAlphaFromDiffuseTexture = uU
              }
            },
            metadata: uU
          }, Gt, Pt), (0, tU.j)(UU, null, Ju, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: UU => "useEmissiveAsIllumination" in UU,
              get: UU => UU.useEmissiveAsIllumination,
              set: (UU, uU) => {
                UU.useEmissiveAsIllumination = uU
              }
            },
            metadata: uU
          }, yt, ct), (0, tU.j)(UU, null, Zu, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: UU => "linkEmissiveWithDiffuse" in UU,
              get: UU => UU.linkEmissiveWithDiffuse,
              set: (UU, uU) => {
                UU.linkEmissiveWithDiffuse = uU
              }
            },
            metadata: uU
          }, St, Zt), (0, tU.j)(UU, null, Qu, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: UU => "useSpecularOverAlpha" in UU,
              get: UU => UU.useSpecularOverAlpha,
              set: (UU, uU) => {
                UU.useSpecularOverAlpha = uU
              }
            },
            metadata: uU
          }, rt, It), (0, tU.j)(UU, null, Iu, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: UU => "useReflectionOverAlpha" in UU,
              get: UU => UU.useReflectionOverAlpha,
              set: (UU, uU) => {
                UU.useReflectionOverAlpha = uU
              }
            },
            metadata: uU
          }, Mt, Xt), (0, tU.j)(UU, null, Bu, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: UU => "disableLighting" in UU,
              get: UU => UU.disableLighting,
              set: (UU, uU) => {
                UU.disableLighting = uU
              }
            },
            metadata: uU
          }, lt, Ot), (0, tU.j)(UU, null, Xu, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: UU => "useObjectSpaceNormalMap" in UU,
              get: UU => UU.useObjectSpaceNormalMap,
              set: (UU, uU) => {
                UU.useObjectSpaceNormalMap = uU
              }
            },
            metadata: uU
          }, mt, wt), (0, tU.j)(UU, null, fu, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: UU => "useParallax" in UU,
              get: UU => UU.useParallax,
              set: (UU, uU) => {
                UU.useParallax = uU
              }
            },
            metadata: uU
          }, Dt, Ua), (0, tU.j)(UU, null, Ou, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: UU => "useParallaxOcclusion" in UU,
              get: UU => UU.useParallaxOcclusion,
              set: (UU, uU) => {
                UU.useParallaxOcclusion = uU
              }
            },
            metadata: uU
          }, ta, aa), (0, tU.j)(UU, null, mu, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: UU => "roughness" in UU,
              get: UU => UU.roughness,
              set: (UU, uU) => {
                UU.roughness = uU
              }
            },
            metadata: uU
          }, da, Aa), (0, tU.j)(UU, null, UF, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: UU => "useLightmapAsShadowmap" in UU,
              get: UU => UU.useLightmapAsShadowmap,
              set: (UU, uU) => {
                UU.useLightmapAsShadowmap = uU
              }
            },
            metadata: uU
          }, Ca, va), (0, tU.j)(UU, null, FF, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: UU => "diffuseFresnelParameters" in UU,
              get: UU => UU.diffuseFresnelParameters,
              set: (UU, uU) => {
                UU.diffuseFresnelParameters = uU
              }
            },
            metadata: uU
          }, Ga, Pa), (0, tU.j)(UU, null, aF, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: UU => "opacityFresnelParameters" in UU,
              get: UU => UU.opacityFresnelParameters,
              set: (UU, uU) => {
                UU.opacityFresnelParameters = uU
              }
            },
            metadata: uU
          }, ya, ca), (0, tU.j)(UU, null, pF, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: UU => "reflectionFresnelParameters" in UU,
              get: UU => UU.reflectionFresnelParameters,
              set: (UU, uU) => {
                UU.reflectionFresnelParameters = uU
              }
            },
            metadata: uU
          }, Sa, Za), (0, tU.j)(UU, null, NF, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: UU => "refractionFresnelParameters" in UU,
              get: UU => UU.refractionFresnelParameters,
              set: (UU, uU) => {
                UU.refractionFresnelParameters = uU
              }
            },
            metadata: uU
          }, ra, Ia), (0, tU.j)(UU, null, AF, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: UU => "emissiveFresnelParameters" in UU,
              get: UU => UU.emissiveFresnelParameters,
              set: (UU, uU) => {
                UU.emissiveFresnelParameters = uU
              }
            },
            metadata: uU
          }, Ma, Xa), (0, tU.j)(UU, null, WF, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: UU => "useReflectionFresnelFromSpecular" in UU,
              get: UU => UU.useReflectionFresnelFromSpecular,
              set: (UU, uU) => {
                UU.useReflectionFresnelFromSpecular = uU
              }
            },
            metadata: uU
          }, la, Oa), (0, tU.j)(UU, null, xF, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: UU => "useGlossinessFromSpecularMapAlpha" in UU,
              get: UU => UU.useGlossinessFromSpecularMapAlpha,
              set: (UU, uU) => {
                UU.useGlossinessFromSpecularMapAlpha = uU
              }
            },
            metadata: uU
          }, ma, wa), (0, tU.j)(UU, null, eF, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: UU => "maxSimultaneousLights" in UU,
              get: UU => UU.maxSimultaneousLights,
              set: (UU, uU) => {
                UU.maxSimultaneousLights = uU
              }
            },
            metadata: uU
          }, Da, Ug), (0, tU.j)(UU, null, qF, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: UU => "invertNormalMapX" in UU,
              get: UU => UU.invertNormalMapX,
              set: (UU, uU) => {
                UU.invertNormalMapX = uU
              }
            },
            metadata: uU
          }, tg, ag), (0, tU.j)(UU, null, vF, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: UU => "invertNormalMapY" in UU,
              get: UU => UU.invertNormalMapY,
              set: (UU, uU) => {
                UU.invertNormalMapY = uU
              }
            },
            metadata: uU
          }, ng, Ng), (0, tU.j)(UU, null, sF, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: UU => "twoSidedLighting" in UU,
              get: UU => UU.twoSidedLighting,
              set: (UU, uU) => {
                UU.twoSidedLighting = uU
              }
            },
            metadata: uU
          }, og, Wg), (0, tU.j)(UU, null, PF, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: UU => "applyDecalMapAfterDetailMap" in UU,
              get: UU => UU.applyDecalMapAfterDetailMap,
              set: (UU, uU) => {
                UU.applyDecalMapAfterDetailMap = uU
              }
            },
            metadata: uU
          }, Lg, eg), (0, tU.j)(null, null, au, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "_diffuseTexture" in UU,
              get: UU => UU._diffuseTexture,
              set: (UU, uU) => {
                UU._diffuseTexture = uU
              }
            },
            metadata: uU
          }, EF, yF), (0, tU.j)(null, null, pu, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "_ambientTexture" in UU,
              get: UU => UU._ambientTexture,
              set: (UU, uU) => {
                UU._ambientTexture = uU
              }
            },
            metadata: uU
          }, JF, SF), (0, tU.j)(null, null, Nu, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "_opacityTexture" in UU,
              get: UU => UU._opacityTexture,
              set: (UU, uU) => {
                UU._opacityTexture = uU
              }
            },
            metadata: uU
          }, QF, rF), (0, tU.j)(null, null, Au, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "_reflectionTexture" in UU,
              get: UU => UU._reflectionTexture,
              set: (UU, uU) => {
                UU._reflectionTexture = uU
              }
            },
            metadata: uU
          }, BF, MF), (0, tU.j)(null, null, Wu, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "_emissiveTexture" in UU,
              get: UU => UU._emissiveTexture,
              set: (UU, uU) => {
                UU._emissiveTexture = uU
              }
            },
            metadata: uU
          }, fF, lF), (0, tU.j)(null, null, xu, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "_specularTexture" in UU,
              get: UU => UU._specularTexture,
              set: (UU, uU) => {
                UU._specularTexture = uU
              }
            },
            metadata: uU
          }, HF, mF), (0, tU.j)(null, null, eu, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "_bumpTexture" in UU,
              get: UU => UU._bumpTexture,
              set: (UU, uU) => {
                UU._bumpTexture = uU
              }
            },
            metadata: uU
          }, VF, DF), (0, tU.j)(null, null, qu, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "_lightmapTexture" in UU,
              get: UU => UU._lightmapTexture,
              set: (UU, uU) => {
                UU._lightmapTexture = uU
              }
            },
            metadata: uU
          }, Ft, tt), (0, tU.j)(null, null, vu, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "_refractionTexture" in UU,
              get: UU => UU._refractionTexture,
              set: (UU, uU) => {
                UU._refractionTexture = uU
              }
            },
            metadata: uU
          }, nt, Nt), (0, tU.j)(null, null, su, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "ambientColor" in UU,
              get: UU => UU.ambientColor,
              set: (UU, uU) => {
                UU.ambientColor = uU
              }
            },
            metadata: uU
          }, ot, Wt), (0, tU.j)(null, null, Gu, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "diffuseColor" in UU,
              get: UU => UU.diffuseColor,
              set: (UU, uU) => {
                UU.diffuseColor = uU
              }
            },
            metadata: uU
          }, Kt, xt), (0, tU.j)(null, null, Pu, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "specularColor" in UU,
              get: UU => UU.specularColor,
              set: (UU, uU) => {
                UU.specularColor = uU
              }
            },
            metadata: uU
          }, Lt, et), (0, tU.j)(null, null, hu, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "emissiveColor" in UU,
              get: UU => UU.emissiveColor,
              set: (UU, uU) => {
                UU.emissiveColor = uU
              }
            },
            metadata: uU
          }, bt, qt), (0, tU.j)(null, null, Eu, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: UU => "specularPower" in UU,
              get: UU => UU.specularPower,
              set: (UU, uU) => {
                UU.specularPower = uU
              }
            },
            metadata: uU
          }, Ct, vt), (0, tU.j)(null, null, yu, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: UU => "_useAlphaFromDiffuseTexture" in UU,
              get: UU => UU._useAlphaFromDiffuseTexture,
              set: (UU, uU) => {
                UU._useAlphaFromDiffuseTexture = uU
              }
            },
            metadata: uU
          }, it, st), (0, tU.j)(null, null, zu, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: UU => "_useEmissiveAsIllumination" in UU,
              get: UU => UU._useEmissiveAsIllumination,
              set: (UU, uU) => {
                UU._useEmissiveAsIllumination = uU
              }
            },
            metadata: uU
          }, ht, Et), (0, tU.j)(null, null, Su, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: UU => "_linkEmissiveWithDiffuse" in UU,
              get: UU => UU._linkEmissiveWithDiffuse,
              set: (UU, uU) => {
                UU._linkEmissiveWithDiffuse = uU
              }
            },
            metadata: uU
          }, zt, Jt), (0, tU.j)(null, null, ju, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: UU => "_useSpecularOverAlpha" in UU,
              get: UU => UU._useSpecularOverAlpha,
              set: (UU, uU) => {
                UU._useSpecularOverAlpha = uU
              }
            },
            metadata: uU
          }, jt, Qt), (0, tU.j)(null, null, ru, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: UU => "_useReflectionOverAlpha" in UU,
              get: UU => UU._useReflectionOverAlpha,
              set: (UU, uU) => {
                UU._useReflectionOverAlpha = uU
              }
            },
            metadata: uU
          }, kt, Bt), (0, tU.j)(null, null, ku, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: UU => "_disableLighting" in UU,
              get: UU => UU._disableLighting,
              set: (UU, uU) => {
                UU._disableLighting = uU
              }
            },
            metadata: uU
          }, Rt, ft), (0, tU.j)(null, null, Mu, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: UU => "_useObjectSpaceNormalMap" in UU,
              get: UU => UU._useObjectSpaceNormalMap,
              set: (UU, uU) => {
                UU._useObjectSpaceNormalMap = uU
              }
            },
            metadata: uU
          }, Tt, Ht), (0, tU.j)(null, null, Ru, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: UU => "_useParallax" in UU,
              get: UU => UU._useParallax,
              set: (UU, uU) => {
                UU._useParallax = uU
              }
            },
            metadata: uU
          }, Yt, Vt), (0, tU.j)(null, null, lu, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: UU => "_useParallaxOcclusion" in UU,
              get: UU => UU._useParallaxOcclusion,
              set: (UU, uU) => {
                UU._useParallaxOcclusion = uU
              }
            },
            metadata: uU
          }, ua, Fa), (0, tU.j)(null, null, Tu, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: UU => "parallaxScaleBias" in UU,
              get: UU => UU.parallaxScaleBias,
              set: (UU, uU) => {
                UU.parallaxScaleBias = uU
              }
            },
            metadata: uU
          }, ga, pa), (0, tU.j)(null, null, Hu, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: UU => "_roughness" in UU,
              get: UU => UU._roughness,
              set: (UU, uU) => {
                UU._roughness = uU
              }
            },
            metadata: uU
          }, na, Na), (0, tU.j)(null, null, wu, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: UU => "indexOfRefraction" in UU,
              get: UU => UU.indexOfRefraction,
              set: (UU, uU) => {
                UU.indexOfRefraction = uU
              }
            },
            metadata: uU
          }, oa, Wa), (0, tU.j)(null, null, Yu, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: UU => "invertRefractionY" in UU,
              get: UU => UU.invertRefractionY,
              set: (UU, uU) => {
                UU.invertRefractionY = uU
              }
            },
            metadata: uU
          }, Ka, xa), (0, tU.j)(null, null, Vu, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: UU => "alphaCutOff" in UU,
              get: UU => UU.alphaCutOff,
              set: (UU, uU) => {
                UU.alphaCutOff = uU
              }
            },
            metadata: uU
          }, La, ea), (0, tU.j)(null, null, Du, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: UU => "_useLightmapAsShadowmap" in UU,
              get: UU => UU._useLightmapAsShadowmap,
              set: (UU, uU) => {
                UU._useLightmapAsShadowmap = uU
              }
            },
            metadata: uU
          }, ba, qa), (0, tU.j)(null, null, uF, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: UU => "_diffuseFresnelParameters" in UU,
              get: UU => UU._diffuseFresnelParameters,
              set: (UU, uU) => {
                UU._diffuseFresnelParameters = uU
              }
            },
            metadata: uU
          }, ia, sa), (0, tU.j)(null, null, tF, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: UU => "_opacityFresnelParameters" in UU,
              get: UU => UU._opacityFresnelParameters,
              set: (UU, uU) => {
                UU._opacityFresnelParameters = uU
              }
            },
            metadata: uU
          }, ha, Ea), (0, tU.j)(null, null, gF, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: UU => "_reflectionFresnelParameters" in UU,
              get: UU => UU._reflectionFresnelParameters,
              set: (UU, uU) => {
                UU._reflectionFresnelParameters = uU
              }
            },
            metadata: uU
          }, za, Ja), (0, tU.j)(null, null, nF, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: UU => "_refractionFresnelParameters" in UU,
              get: UU => UU._refractionFresnelParameters,
              set: (UU, uU) => {
                UU._refractionFresnelParameters = uU
              }
            },
            metadata: uU
          }, ja, Qa), (0, tU.j)(null, null, dF, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: UU => "_emissiveFresnelParameters" in UU,
              get: UU => UU._emissiveFresnelParameters,
              set: (UU, uU) => {
                UU._emissiveFresnelParameters = uU
              }
            },
            metadata: uU
          }, ka, Ba), (0, tU.j)(null, null, oF, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: UU => "_useReflectionFresnelFromSpecular" in UU,
              get: UU => UU._useReflectionFresnelFromSpecular,
              set: (UU, uU) => {
                UU._useReflectionFresnelFromSpecular = uU
              }
            },
            metadata: uU
          }, Ra, fa), (0, tU.j)(null, null, KF, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: UU => "_useGlossinessFromSpecularMapAlpha" in UU,
              get: UU => UU._useGlossinessFromSpecularMapAlpha,
              set: (UU, uU) => {
                UU._useGlossinessFromSpecularMapAlpha = uU
              }
            },
            metadata: uU
          }, Ta, Ha), (0, tU.j)(null, null, LF, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: UU => "_maxSimultaneousLights" in UU,
              get: UU => UU._maxSimultaneousLights,
              set: (UU, uU) => {
                UU._maxSimultaneousLights = uU
              }
            },
            metadata: uU
          }, Ya, Va), (0, tU.j)(null, null, bF, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: UU => "_invertNormalMapX" in UU,
              get: UU => UU._invertNormalMapX,
              set: (UU, uU) => {
                UU._invertNormalMapX = uU
              }
            },
            metadata: uU
          }, ug, Fg), (0, tU.j)(null, null, CF, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: UU => "_invertNormalMapY" in UU,
              get: UU => UU._invertNormalMapY,
              set: (UU, uU) => {
                UU._invertNormalMapY = uU
              }
            },
            metadata: uU
          }, gg, pg), (0, tU.j)(null, null, iF, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: UU => "_twoSidedLighting" in UU,
              get: UU => UU._twoSidedLighting,
              set: (UU, uU) => {
                UU._twoSidedLighting = uU
              }
            },
            metadata: uU
          }, dg, Ag), (0, tU.j)(null, null, GF, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: UU => "_applyDecalMapAfterDetailMap" in UU,
              get: UU => UU._applyDecalMapAfterDetailMap,
              set: (UU, uU) => {
                UU._applyDecalMapAfterDetailMap = uU
              }
            },
            metadata: uU
          }, Kg, xg), uU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: uU
          })
        })(), UU.ForceGLSL = !1, UU._ShaderLoader = new sU.e((() => [Promise.all([FU.e(670), FU.e(669)]).then((() => FU(56929))), Promise.all([FU.e(675), FU.e(671), FU.e(684), FU.e(674)]).then((() => FU(57122)))]), (() => [Promise.all([FU.e(691), FU.e(686)]).then((() => FU(57285))), Promise.all([FU.e(692), FU.e(702), FU.e(688)]).then((() => FU(57485)))])), UU
      })(),
      QU = !1;

    function rU() {
      QU || (QU = !0, (0, oU.i)(), (0, yU.f)("BABYLON.StandardMaterial", jU), pU.g.DefaultMaterialFactory = UU => new jU("default material", UU))
    }
    Object.getOwnPropertyDescriptor(jU.prototype, "decalMap") || Object.defineProperty(jU.prototype, "decalMap", (0, cU.c)("StandardMaterial", "decalMap"))
  },
  44155: (UU, uU, FU) => {
    function tU(UU) {
      return class extends UU {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    FU.d(uU, {
      b: () => tU
    })
  },
  44141: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    class tU {
      constructor(UU, uU) {
        this._webGL = {
          load: UU,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: uU,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(UU) {
        const uU = 1 === UU ? this._webGPU : this._webGL;
        return uU.loaded ? void 0 : async () => {
          await this._loadAsync(uU)
        }
      }
      async _loadAsync(UU) {
        if (UU.loaded) return;
        let uU = UU.loadPromise;
        const FU = null === uU;
        FU && (uU = Promise.all(UU.load()), UU.loadPromise = uU);
        let tU = !1;
        try {
          await uU, tU = !0
        } finally {
          FU && this._completeLoad(UU, tU)
        }
      }
      _completeLoad(UU, uU) {
        UU.loaded = uU, UU.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);