export const id = 331;
export const ids = [331];
export const modules = {
  44947: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(44562);

    function fP(PP) {
      return class extends PP {
        constructor() {
          super(...arguments);
          const PP = new.target;
          if (!PP[Symbol.metadata]) {
            const JP = Object.getPrototypeOf(PP)?.[Symbol.metadata];
            PP[Symbol.metadata] = JP ? Object.create(JP) : {}
          }
          const JP = (0, AP.e)(PP[Symbol.metadata]);
          JP._imageProcessingConfiguration || (JP._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(PP) {
          this._attachImageProcessingConfiguration(PP), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(PP) {
          PP !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !PP && this.YM ? this._imageProcessingConfiguration = this.YM().imageProcessingConfiguration : PP && (this._imageProcessingConfiguration = PP), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(PP) {
          this.imageProcessingConfiguration.colorCurvesEnabled = PP
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(PP) {
          this.imageProcessingConfiguration.colorGradingEnabled = PP
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(PP) {
          this._imageProcessingConfiguration.toneMappingEnabled = PP
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(PP) {
          this._imageProcessingConfiguration.exposure = PP
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(PP) {
          this._imageProcessingConfiguration.contrast = PP
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(PP) {
          this._imageProcessingConfiguration.colorGradingTexture = PP
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(PP) {
          this._imageProcessingConfiguration.colorCurves = PP
        }
      }
    }
  },
  44836: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      d: () => fP
    });
    var AP = RP(44839);

    function fP(PP) {
      return class extends PP {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class sP extends AP.c {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  44907: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => gP
    });
    var AP = RP(44547),
      fP = RP(44842),
      sP = RP(44553),
      SP = RP(44891),
      GP = RP(44839),
      lP = RP(44912),
      wP = RP(44875);
    class IP extends GP.c {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let gP = (() => {
      var PP, JP, RP, GP;
      let gP, jP, vP, yP, zP, pP, xP = lP.b,
        LP = [],
        HP = [],
        ZP = [],
        nP = [],
        DP = [],
        TP = [],
        hP = [],
        aP = [],
        YP = [],
        iP = [],
        WP = [],
        mP = [];
      return PP = class extends xP {
        get texture() {
          return (0, AP.d)(this, JP, "f")
        }
        set texture(PP) {
          (0, AP.g)(this, JP, PP, "f")
        }
        get normalBlendMethod() {
          return (0, AP.d)(this, RP, "f")
        }
        set normalBlendMethod(PP) {
          (0, AP.g)(this, RP, PP, "f")
        }
        get isEnabled() {
          return (0, AP.d)(this, GP, "f")
        }
        set isEnabled(PP) {
          (0, AP.g)(this, GP, PP, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(PP) {
          let sP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(PP, "DetailMap", 140, new IP, sP), this._texture = null, JP.set(this, (0, AP.l)(this, LP, void 0)), this.diffuseBlendLevel = ((0, AP.l)(this, HP), (0, AP.l)(this, ZP, 1)), this.roughnessBlendLevel = ((0, AP.l)(this, nP), (0, AP.l)(this, DP, 1)), this.bumpLevel = ((0, AP.l)(this, TP), (0, AP.l)(this, hP, 1)), this._normalBlendMethod = ((0, AP.l)(this, aP), fP.c.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), RP.set(this, (0, AP.l)(this, YP, void 0)), this._isEnabled = ((0, AP.l)(this, iP), !1), GP.set(this, (0, AP.l)(this, WP, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, AP.l)(this, mP), this._internalMarkAllSubMeshesAsTexturesDirty = PP._dirtyCallbacks[1]
        }
        isReadyForSubMesh(PP, JP, RP) {
          return !this._isEnabled || !(PP._areTexturesDirty && JP.texturesEnabled && RP.getCaps().standardDerivatives && this._texture && SP.e.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(PP, JP) {
          if (this._isEnabled) {
            PP.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const RP = JP.Ky();
            PP._areTexturesDirty && (RP.getCaps().standardDerivatives && this._texture && SP.e.DetailTextureEnabled && this._isEnabled ? ((0, wP.W)(this._texture, PP, "DETAIL"), PP.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : PP.DETAIL = !1)
          } else PP.DETAIL = !1
        }
        bindForSubMesh(PP, JP) {
          if (!this._isEnabled) return;
          const RP = this._material.isFrozen;
          PP.useUbo && RP && PP.isSync || this._texture && SP.e.DetailTextureEnabled && (PP.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, wP.y)(this._texture, PP, "detail")), JP.texturesEnabled && this._texture && SP.e.DetailTextureEnabled && PP.setTexture("detailSampler", this._texture)
        }
        hasTexture(PP) {
          return this._texture === PP
        }
        getActiveTextures(PP) {
          this._texture && PP.push(this._texture)
        }
        getAnimatables(PP) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && PP.push(this._texture)
        }
        dispose(PP) {
          PP && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(PP) {
          PP.push("detailSampler")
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
      }, JP = new WeakMap, RP = new WeakMap, GP = new WeakMap, (() => {
        const JP = "function" === typeof Symbol && Symbol.metadata ? Object.create(xP[Symbol.metadata] ?? null) : void 0;
        gP = [(0, sP.B)("detailTexture"), (0, sP.d)("_markAllSubMeshesAsTexturesDirty")], jP = [(0, sP.F)()], vP = [(0, sP.F)()], yP = [(0, sP.F)()], zP = [(0, sP.F)(), (0, sP.d)("_markAllSubMeshesAsTexturesDirty")], pP = [(0, sP.F)(), (0, sP.d)("_markAllSubMeshesAsTexturesDirty")], (0, AP.j)(PP, null, gP, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: PP => "texture" in PP,
            get: PP => PP.texture,
            set: (PP, JP) => {
              PP.texture = JP
            }
          },
          metadata: JP
        }, LP, HP), (0, AP.j)(PP, null, zP, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: PP => "normalBlendMethod" in PP,
            get: PP => PP.normalBlendMethod,
            set: (PP, JP) => {
              PP.normalBlendMethod = JP
            }
          },
          metadata: JP
        }, YP, iP), (0, AP.j)(PP, null, pP, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "isEnabled" in PP,
            get: PP => PP.isEnabled,
            set: (PP, JP) => {
              PP.isEnabled = JP
            }
          },
          metadata: JP
        }, WP, mP), (0, AP.j)(null, null, jP, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: PP => "diffuseBlendLevel" in PP,
            get: PP => PP.diffuseBlendLevel,
            set: (PP, JP) => {
              PP.diffuseBlendLevel = JP
            }
          },
          metadata: JP
        }, ZP, nP), (0, AP.j)(null, null, vP, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: PP => "roughnessBlendLevel" in PP,
            get: PP => PP.roughnessBlendLevel,
            set: (PP, JP) => {
              PP.roughnessBlendLevel = JP
            }
          },
          metadata: JP
        }, DP, TP), (0, AP.j)(null, null, yP, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: PP => "bumpLevel" in PP,
            get: PP => PP.bumpLevel,
            set: (PP, JP) => {
              PP.bumpLevel = JP
            }
          },
          metadata: JP
        }, hP, aP), JP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: JP
        })
      })(), PP
    })()
  },
  44839: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP
    });
    class AP {
      constructor(PP) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = PP, PP)
          for (const JP in PP) Object.prototype.hasOwnProperty.call(PP, JP) && this._setDefaultValue(JP)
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
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || PP, this._isDirty = !0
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
        for (const PP of Object.keys(this)) "_" !== PP[0] && this._keys.push(PP);
        if (this._externalProperties)
          for (const PP in this._externalProperties) - 1 === this._keys.indexOf(PP) && this._keys.push(PP)
      }
      isEqual(PP) {
        if (this._keys.length !== PP._keys.length) return !1;
        for (let JP = 0; JP < this._keys.length; JP++) {
          const RP = this._keys[JP];
          if (this[RP] !== PP[RP]) return !1
        }
        return !0
      }
      cloneTo(PP) {
        this._keys.length !== PP._keys.length && (PP._keys = this._keys.slice(0));
        for (let JP = 0; JP < this._keys.length; JP++) {
          const RP = this._keys[JP];
          PP[RP] = this[RP]
        }
      }
      reset() {
        for (const PP of this._keys) this._setDefaultValue(PP)
      }
      _setDefaultValue(PP) {
        const JP = this._externalProperties?.[PP]?.type ?? typeof this[PP],
          RP = this._externalProperties?.[PP]?.default;
        switch (JP) {
          case "number":
            this[PP] = RP ?? 0;
            break;
          case "string":
            this[PP] = RP ?? "";
            break;
          default:
            this[PP] = RP ?? !1
        }
      }
      toString() {
        let PP = "";
        for (let JP = 0; JP < this._keys.length; JP++) {
          const RP = this._keys[JP],
            AP = this[RP];
          switch (typeof AP) {
            case "number":
            case "string":
              PP += "#define " + RP + " " + AP + "\n";
              break;
            default:
              AP && (PP += "#define " + RP + "\n")
          }
        }
        return PP
      }
    }
  },
  44926: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      f: () => SP,
      i: () => sP
    });
    var AP, fP = RP(40968);

    function sP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const AP = JP(PP);
      if (!Number.isInteger(AP) || AP < 0 || AP > RP) throw new Error(`Invalid geometry object ID ${AP} for mesh "${PP.name}". Object IDs must be integers between 0 and 0x${RP.toString(16).toUpperCase()}.`);
      return AP
    }

    function SP(PP, JP) {
      const RP = JP(PP);
      if (!Number.isInteger(RP) || RP < 0 || RP > 255 || 0 !== RP && 0 === (63 & RP)) throw new Error(`Invalid geometry mesh-blending tag ${RP} for mesh "${PP.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return RP
    }! function(PP) {
      PP[PP.Zero = 0] = "Zero", PP[PP.One = 1] = "One", PP[PP.MaxViewZ = 2] = "MaxViewZ", PP[PP.NoClear = 3] = "NoClear"
    }(AP || (AP = {}));
    class GP {
      static CreateConfiguration(PP) {
        return GP._Configurations[PP] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: fP.d.Zero(),
          currentViewProjection: fP.d.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, GP._Configurations[PP]
      }
      static DeleteConfiguration(PP) {
        delete GP._Configurations[PP]
      }
      static GetConfiguration(PP) {
        return GP._Configurations[PP]
      }
      static _PrepareConfiguration(PP, JP, RP) {
        const AP = GP._Configurations[PP];
        AP._attachments = JP, AP._colorAttachments = RP, AP._mrtCount = JP.length;
        let fP = "#define PREPASS\n";
        for (const sP of GP.GeometryTextureDescriptions) {
          const PP = AP.defines[sP.defineIndex];
          void 0 !== PP && (fP += `#define ${sP.define}\n#define ${sP.defineIndex} ${PP}\n`)
        }
        AP.objectIdIsRedFormat && (fP += "#define PREPASS_OBJECT_ID_R8\n"), AP._defines = fP + `#define SCENE_MRT_COUNT ${JP.length}\n`
      }
      static _PrepareStringDefines(PP, JP) {
        const RP = GP._Configurations[PP];
        return !!RP?._defines && (JP.push(RP._defines), !0)
      }
      static _BindAttachmentsForEffect(PP, JP) {
        const RP = GP._Configurations[PP.currentRenderPassId];
        return !RP?._attachments || (PP.bindAttachments(JP._multiTarget ? RP._attachments : RP._colorAttachments), JP._multiTarget || void 0 !== RP.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(PP) {
        const JP = GP._Configurations[PP.currentRenderPassId];
        JP?._colorAttachments && PP.bindAttachments(JP._colorAttachments)
      }
      static _BindColorAttachments(PP) {
        const JP = GP._Configurations[PP.currentRenderPassId];
        return !JP?._colorAttachments || (PP.bindAttachments(JP._colorAttachments), void 0 !== JP.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(PP) {
        const JP = GP._Configurations[PP.currentRenderPassId];
        return !JP?._colorAttachments || void 0 !== JP.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(PP, JP) {
        const RP = GP._Configurations[PP.currentRenderPassId];
        if (!RP) return;
        const AP = PP.getAlphaMode(),
          fP = void 0 === RP.defines.PREPASS_COLOR_INDEX || 2 === AP || 1 === AP || 17 === AP;
        JP.setFloat("geometryZeroAlphaDiscard", fP ? 1 : 0)
      }
      static AddUniformsAndSamplers(PP, JP) {
        PP.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(PP, JP) {
        for (const RP of JP)
          if (RP.wW)
            for (const JP of RP.wW) JP._removeDrawWrapper(PP)
      }
      static PrepareDefines(PP, JP, RP) {
        if (!RP._arePrePassDirty) return;
        const AP = GP._Configurations[PP];
        if (!AP) return;
        RP.PREPASS = !0;
        let fP = 0;
        for (let sP = 0; sP < GP.GeometryTextureDescriptions.length; sP++) {
          const PP = GP.GeometryTextureDescriptions[sP],
            JP = PP.define,
            SP = PP.defineIndex,
            lP = AP.defines[SP];
          void 0 !== lP ? (RP[JP] = !0, RP[SP] = lP, fP++) : (RP[JP] = !1, delete RP[SP])
        }
        RP.PREPASS_OBJECT_ID_R8 = AP.objectIdIsRedFormat, RP.SCENE_MRT_COUNT = AP._mrtCount ?? fP, RP.BONES_VELOCITY_ENABLED = JP.useBones && JP.computeBonesUsingShaders && JP.skeleton && !JP.skeleton.isUsingTextureForMatrices && -1 === AP.excludedSkinnedMesh.indexOf(JP)
      }
      static Bind(PP, JP, RP, AP, fP) {
        const lP = GP._Configurations[PP];
        if (!lP) return;
        const wP = RP.YM(),
          IP = wP.Ky();
        if (lP.reverseCulling && IP.setStateCullFaceType(wP._mirroredCameraPosition ? fP.cullBackFaces : !fP.cullBackFaces), void 0 !== lP.defines.PREPASS_OBJECT_ID_INDEX) {
          const PP = lP.objectIdIsRedFormat ? 255 : 16777215;
          let AP = RP.uniqueId;
          if (lP.objectIdProvider) AP = sP(RP, lP.objectIdProvider, PP);
          else if (AP > PP) throw new Error(`Invalid geometry object ID ${AP} for mesh "${RP.name}". Object IDs must be integers between 0 and 0x${PP.toString(16).toUpperCase()}.`);
          JP.setFloat("objectId", AP)
        }
        if (void 0 !== lP.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const PP = lP.meshBlendTagProvider ? SP(RP, lP.meshBlendTagProvider) : RP.meshBlendingTag;
          JP.setInt("meshBlendTag", PP)
        }
        if (void 0 !== lP.defines.PREPASS_VELOCITY_INDEX || void 0 !== lP.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const PP = lP._currentWorldMatrices ?? (lP._currentWorldMatrices = {}),
            fP = lP._worldMatrixFrameIds ?? (lP._worldMatrixFrameIds = {});
          if (PP[RP.uniqueId] || (PP[RP.uniqueId] = AP.clone(), lP.previousWorldMatrices[RP.uniqueId] = AP.clone()), fP[RP.uniqueId] !== IP.frameId && (lP.previousWorldMatrices[RP.uniqueId].Wk(PP[RP.uniqueId]), fP[RP.uniqueId] = IP.frameId), PP[RP.uniqueId].Wk(AP), -1 === lP.lastUpdateFrameId ? (lP.lastUpdateFrameId = IP.frameId, lP.previousViewProjection.Wk(wP.getTransformMatrix()), lP.currentViewProjection.Wk(wP.getTransformMatrix())) : lP.currentViewProjection.updateFlag !== wP.getTransformMatrix().updateFlag ? (lP.lastUpdateFrameId = IP.frameId, lP.previousViewProjection.Wk(lP.currentViewProjection), lP.currentViewProjection.Wk(wP.getTransformMatrix())) : lP.lastUpdateFrameId !== IP.frameId && (lP.lastUpdateFrameId = IP.frameId, lP.previousViewProjection.Wk(lP.currentViewProjection)), JP.setMatrix("previousWorld", lP.previousWorldMatrices[RP.uniqueId]), JP.setMatrix("previousViewProjection", lP.previousViewProjection), RP.useBones && RP.computeBonesUsingShaders && RP.skeleton) {
            const PP = RP.skeleton;
            if (!PP.isUsingTextureForMatrices || -1 === JP.getUniformIndex("boneTextureInfo")) {
              const AP = PP.getTransformMatrices(RP);
              AP && (lP.previousBones[RP.uniqueId] || (lP.previousBones[RP.uniqueId] = AP.slice()), JP.setMatrices("mPreviousBones", lP.previousBones[RP.uniqueId]), lP.previousBones[RP.uniqueId].set(AP))
            }
          }
        }
      }
    }
    GP.GeometryTextureDescriptions = [{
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
    }], GP._Configurations = {}
  },
  44912: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      c: () => yP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(44439),
      SP = RP(44399);
    const GP = new RegExp("^([gimus]+)!");
    class lP {
      constructor(PP) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = PP, this._scene = PP.YM(), this._engine = this._scene.Ky()
      }
      _addPlugin(PP) {
        for (let AP = 0; AP < this._plugins.length; ++AP)
          if (this._plugins[AP].name === PP.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !PP.isCompatible(this._material.shaderLanguage)) throw `The plugin "${PP.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const JP = PP.getClassName();
        lP._MaterialPluginClassToMainDefine[JP] || (lP._MaterialPluginClassToMainDefine[JP] = "MATERIALPLUGIN_" + ++lP._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (PP, JP) => this._handlePluginEvent(PP, JP), this._plugins.push(PP), this._plugins.sort(((PP, JP) => PP.priority - JP.priority)), this._codeInjectionPoints = {};
        const RP = {};
        RP[lP._MaterialPluginClassToMainDefine[JP]] = {
          type: "boolean",
          default: !0
        };
        for (const AP of this._plugins) AP.collectDefines(RP), this._collectPointNames("vertex", AP.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", AP.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = RP, !0
      }
      _activatePlugin(PP) {
        -1 === this._activePlugins.indexOf(PP) && (this._activePlugins.push(PP), this._activePlugins.sort(((PP, JP) => PP.priority - JP.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), PP.registerForExtraEvents && (this._activePluginsForExtraEvents.push(PP), this._activePluginsForExtraEvents.sort(((PP, JP) => PP.priority - JP.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(PP) {
        for (let JP = 0; JP < this._plugins.length; ++JP)
          if (this._plugins[JP].name === PP) return this._plugins[JP];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(PP) {
        let JP = !0;
        for (const RP of this._activePlugins) JP = JP && RP.isReadyForSubMesh(PP.defines, this._scene, this._engine, PP.subMesh);
        PP.isReadyForSubMesh = JP
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(PP) {
        for (const JP of this._activePlugins) JP.prepareDefinesBeforeAttributes(PP.defines, this._scene, PP.mesh)
      }
      _handlePluginEventPrepareDefines(PP) {
        for (const JP of this._activePlugins) JP.prepareDefines(PP.defines, this._scene, PP.mesh)
      }
      _handlePluginEventHardBindForSubMesh(PP) {
        for (const JP of this._activePluginsForExtraEvents) JP.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, PP.subMesh)
      }
      _handlePluginEventBindForSubMesh(PP) {
        for (const JP of this._activePlugins) JP.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, PP.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(PP) {
        let JP = !1;
        for (const RP of this._activePluginsForExtraEvents)
          if (JP = RP.hasRenderTargetTextures(), JP) break;
        PP.hasRenderTargetTextures = JP
      }
      _handlePluginEventFillRenderTargetTextures(PP) {
        for (const JP of this._activePluginsForExtraEvents) JP.fillRenderTargetTextures(PP.renderTargets)
      }
      _handlePluginEvent(PP, JP) {
        switch (PP) {
          case 512: {
            const PP = JP;
            for (const JP of this._activePlugins) JP.getActiveTextures(PP.activeTextures);
            break
          }
          case 256: {
            const PP = JP;
            for (const JP of this._activePlugins) JP.getAnimatables(PP.animatables);
            break
          }
          case 1024: {
            const PP = JP;
            let RP = !1;
            for (const JP of this._activePlugins)
              if (RP = JP.hasTexture(PP.texture), RP) break;
            PP.hasTexture = RP;
            break
          }
          case 2: {
            const PP = JP;
            for (const JP of this._plugins) JP.dispose(PP.forceDisposeTextures);
            break
          }
          case 4:
            JP.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const PP = JP;
            for (const JP of this._activePlugins) PP.fallbackRank = JP.addFallbacks(PP.defines, PP.fallbacks, PP.fallbackRank), JP.getAttributes(PP.attributes, this._scene, PP.mesh);
            this._uniformList.length > 0 && PP.uniforms.push(...this._uniformList), this._samplerList.length > 0 && PP.samplers.push(...this._samplerList), this._uboList.length > 0 && PP.uniformBuffersNames.push(...this._uboList), PP.customCode = this._injectCustomCode(PP, PP.customCode);
            break
          }
          case 8: {
            const PP = JP;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const RP = 1 === this._material.shaderLanguage;
            for (const JP of this._plugins) {
              const AP = JP.getUniforms(this._material.shaderLanguage);
              if (AP) {
                if (AP.ubo)
                  for (const JP of AP.ubo) {
                    if (JP.size && JP.type) {
                      const AP = JP.arraySize ?? 0;
                      if (PP.ubo.addUniform(JP.name, JP.size, AP), RP) {
                        let PP;
                        switch (JP.type) {
                          case "mat4":
                            PP = "mat4x4f";
                            break;
                          case "float":
                            PP = "f32";
                            break;
                          default:
                            PP = `${JP.type}f`
                        }
                        this._uboDeclaration += AP > 0 ? `uniform ${JP.name}: array<${PP}, ${AP}>;\n` : `uniform ${JP.name}: ${PP};\n`
                      } else this._uboDeclaration += `${JP.type} ${JP.name}${AP>0?`[${AP}]`:""};\n`
                    }
                    this._uniformList.push(JP.name)
                  }
                AP.vertex && (this._vertexDeclaration += AP.vertex + "\n"), AP.fragment && (this._fragmentDeclaration += AP.fragment + "\n"), AP.externalUniforms && this._uniformList.push(...AP.externalUniforms)
              }
              JP.getSamplers(this._samplerList), JP.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(PP, JP) {
        if (JP)
          for (const RP in JP) this._codeInjectionPoints[PP] || (this._codeInjectionPoints[PP] = {}), this._codeInjectionPoints[PP][RP] = !0
      }
      _injectCustomCode(PP, JP) {
        return (RP, AP) => {
          JP && (AP = JP(RP, AP)), this._uboDeclaration && (AP = AP.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (AP = AP.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (AP = AP.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const fP = this._codeInjectionPoints?.[RP];
          if (!fP) return AP;
          let lP = null;
          for (let JP in fP) {
            let fP = "";
            for (const AP of this._activePlugins) {
              const GP = this._material.shaderLanguage;
              let wP = AP.getCustomCode(RP, GP)?.[JP];
              wP && (AP.resolveIncludes && (null === lP && (lP = {
                defines: [],
                indexParameters: PP.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: SP.c.GetShadersRepository(GP),
                includesShadersStore: SP.c.GetIncludesShadersStore(GP),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                RGP: this._engine.RGP,
                processCodeAfterIncludes: void 0
              }), lP.isFragment = "fragment" === RP, (0, sP.g)(wP, lP, (PP => wP = PP))), fP += wP + "\n")
            }
            if (fP.length > 0)
              if ("!" === JP.charAt(0)) {
                JP = JP.substring(1);
                let PP = "g";
                if ("!" === JP.charAt(0)) PP = "", JP = JP.substring(1);
                else {
                  const RP = GP.exec(JP);
                  RP && RP.length >= 2 && (PP = RP[1], JP = JP.substring(PP.length + 1))
                }
                PP.indexOf("g") < 0 && (PP += "g");
                const RP = new RegExp(JP, PP);
                let sP = RP.exec(AP);
                for (; null !== sP;) {
                  const {
                    index: PP
                  } = sP, JP = wP(fP, sP);
                  AP = AP.substring(0, PP) + JP + AP.substring(PP + sP[0].length), RP.lastIndex = PP + JP.length, sP = RP.exec(AP)
                }
              } else {
                const PP = "#define " + JP;
                AP = AP.replace(PP, "\n" + fP + "\n" + PP)
              }
          }
          return AP
        }
      }
    }
    lP._MaterialPluginClassToMainDefine = {}, lP._MaterialPluginCounter = 0;

    function wP(PP, JP) {
      return PP.replace(/\$(\d+)/g, ((PP, RP) => {
        const AP = Number(RP);
        return AP < JP.length ? JP[AP] : ""
      }))
    }
    var IP = RP(44574),
      gP = RP(41014);
    let jP = (() => {
        var PP;
        let JP, RP, sP, SP, GP = [],
          wP = [],
          gP = [],
          jP = [],
          vP = [],
          yP = [],
          zP = [],
          pP = [];
        return PP = class {
          isCompatible(PP) {
            return 0 === PP
          }
          _enable(PP) {
            PP && this._pluginManager._activatePlugin(this)
          }
          constructor(PP, JP, RP, fP) {
            let sP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              IP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, AP.l)(this, GP, void 0), this.priority = ((0, AP.l)(this, wP), (0, AP.l)(this, gP, 500)), this.resolveIncludes = ((0, AP.l)(this, jP), (0, AP.l)(this, vP, !1)), this.registerForExtraEvents = ((0, AP.l)(this, yP), (0, AP.l)(this, zP, !1)), this.doNotSerialize = ((0, AP.l)(this, pP), !1), this._material = PP, this.name = JP, this.priority = RP, this.resolveIncludes = IP, PP.pluginManager || (PP.pluginManager = new lP(PP), PP.PU.add((() => {
              PP.pluginManager = void 0
            }))), this._pluginDefineNames = fP, this._pluginManager = PP.pluginManager, sP && this._pluginManager._addPlugin(this), SP && this._enable(!0), this.markAllDefinesAsDirty = PP._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(PP, JP, RP, AP) {
            return !0
          }
          hardBindForSubMesh(PP, JP, RP, AP) {}
          bindForSubMesh(PP, JP, RP, AP) {}
          dispose(PP) {}
          getCustomCode(PP) {
            return null
          }
          collectDefines(PP) {
            if (this._pluginDefineNames)
              for (const JP of Object.keys(this._pluginDefineNames)) {
                if ("_" === JP[0]) continue;
                const RP = typeof this._pluginDefineNames[JP];
                PP[JP] = {
                  type: "number" === RP ? "number" : "string" === RP ? "string" : "boolean" === RP ? "boolean" : "object",
                  default: this._pluginDefineNames[JP]
                }
              }
          }
          prepareDefinesBeforeAttributes(PP, JP, RP) {}
          prepareDefines(PP, JP, RP) {}
          hasTexture(PP) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(PP) {}
          getActiveTextures(PP) {}
          getAnimatables(PP) {}
          addFallbacks(PP, JP, RP) {
            return RP
          }
          getSamplers(PP) {}
          getAttributes(PP, JP, RP) {}
          getUniformBuffersNames(PP) {}
          getUniforms() {
            return {}
          }
          copyTo(PP) {
            IP.d.Clone((() => PP), this)
          }
          serialize() {
            return IP.d.Serialize(this)
          }
          parse(PP, JP, RP) {
            IP.d.Parse((() => this), PP, JP, RP)
          }
        }, (() => {
          const lP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          JP = [(0, fP.F)()], RP = [(0, fP.F)()], sP = [(0, fP.F)()], SP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: PP => "name" in PP,
              get: PP => PP.name,
              set: (PP, JP) => {
                PP.name = JP
              }
            },
            metadata: lP
          }, GP, wP), (0, AP.j)(null, null, RP, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: PP => "priority" in PP,
              get: PP => PP.priority,
              set: (PP, JP) => {
                PP.priority = JP
              }
            },
            metadata: lP
          }, gP, jP), (0, AP.j)(null, null, sP, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: PP => "resolveIncludes" in PP,
              get: PP => PP.resolveIncludes,
              set: (PP, JP) => {
                PP.resolveIncludes = JP
              }
            },
            metadata: lP
          }, vP, yP), (0, AP.j)(null, null, SP, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: PP => "registerForExtraEvents" in PP,
              get: PP => PP.registerForExtraEvents,
              set: (PP, JP) => {
                PP.registerForExtraEvents = JP
              }
            },
            metadata: lP
          }, zP, pP), lP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: lP
          })
        })(), PP
      })(),
      vP = !1;

    function yP() {
      vP || (vP = !0, (0, gP.f)("BABYLON.MaterialPluginBase", jP))
    }
  },
  44832: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    class AP {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(PP) {
        PP.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(PP) {}
      bindForSubMesh(PP, JP, RP, AP, fP) {
        if (JP.prePassRenderer && JP.prePassRenderer.enabled && JP.prePassRenderer.currentRTisSceneRT && (-1 !== JP.prePassRenderer.getIndex(2) || -1 !== JP.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[RP.uniqueId] || (this.previousWorldMatrices[RP.uniqueId] = AP.clone()), this.previousViewProjection || (this.previousViewProjection = JP.getTransformMatrix().clone(), this.currentViewProjection = JP.getTransformMatrix().clone());
          const fP = JP.Ky();
          this.currentViewProjection.updateFlag !== JP.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = fP.frameId, this.previousViewProjection.Wk(this.currentViewProjection), this.currentViewProjection.Wk(JP.getTransformMatrix())) : this._lastUpdateFrameId !== fP.frameId && (this._lastUpdateFrameId = fP.frameId, this.previousViewProjection.Wk(this.currentViewProjection)), PP.setMatrix("previousWorld", this.previousWorldMatrices[RP.uniqueId]), PP.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[RP.uniqueId] = AP.clone()
        }
      }
    }
  },
  44943: (PP, JP, RP) => {
    function AP(PP) {
      return class extends PP {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  44819: (PP, JP, RP) => {
    RP.d(JP, {
      StandardMaterial: () => AP.c
    });
    var AP = RP(44825);
    (0, AP.b)()
  },
  44825: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => cP,
      c: () => oP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(44662),
      SP = RP(44646),
      GP = RP(41088),
      lP = RP(44680),
      wP = RP(44832),
      IP = RP(44836),
      gP = RP(44664),
      jP = RP(44842),
      vP = RP(44839),
      yP = RP(44897),
      zP = RP(44891),
      pP = RP(44902),
      xP = RP(44907),
      LP = RP(44884),
      HP = RP(44919),
      ZP = RP(44875),
      nP = RP(44574),
      DP = RP(44924),
      TP = RP(44926),
      hP = RP(44935),
      aP = RP(44943),
      YP = RP(44947),
      iP = RP(41014),
      WP = RP(44430);
    const mP = {
      effect: null,
      subMesh: null
    };
    class OP extends((0, aP.d)((0, hP.e)(vP.c))) {}
    class rP extends((0, IP.d)(OP)) {
      constructor(PP) {
        super(PP), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class XP extends((0, YP.b)(yP.c)) {}
    let oP = (() => {
        var PP, JP, IP, vP, hP, aP, YP, iP, WP, OP, oP, NP, cP, FP, kP, qP, eP, dP, KP, BP, QP, CP, MP, UP, tP, bP, VP, EP, uP, PJ, JJ, RJ, AJ;
        let fJ, sJ, SJ, GJ, lJ, wJ, IJ, gJ, jJ, vJ, yJ, zJ, pJ, xJ, LJ, HJ, ZJ, nJ, DJ, TJ, hJ, aJ, YJ, iJ, WJ, mJ, OJ, rJ, XJ, oJ, NJ, cJ, FJ, kJ, qJ, eJ, dJ, KJ, BJ, QJ, CJ, MJ, UJ, tJ, bJ, VJ, EJ, uJ, PR, JR, RR, AR, fR, sR, SR, GR, lR, wR, IR, gR, jR, vR, yR, zR, pR, xR, LR, HR, ZR, nR, DR, TR, hR, aR = XP,
          YR = [],
          iR = [],
          WR = [],
          mR = [],
          OR = [],
          rR = [],
          XR = [],
          oR = [],
          NR = [],
          cR = [],
          FR = [],
          kR = [],
          qR = [],
          eR = [],
          dR = [],
          KR = [],
          BR = [],
          QR = [],
          CR = [],
          MR = [],
          UR = [],
          tR = [],
          bR = [],
          VR = [],
          ER = [],
          uR = [],
          PA = [],
          JA = [],
          RA = [],
          AA = [],
          fA = [],
          sA = [],
          SA = [],
          GA = [],
          lA = [],
          wA = [],
          IA = [],
          gA = [],
          jA = [],
          vA = [],
          yA = [],
          zA = [],
          pA = [],
          xA = [],
          LA = [],
          HA = [],
          ZA = [],
          nA = [],
          DA = [],
          TA = [],
          hA = [],
          aA = [],
          YA = [],
          iA = [],
          WA = [],
          mA = [],
          OA = [],
          rA = [],
          XA = [],
          oA = [],
          NA = [],
          cA = [],
          FA = [],
          kA = [],
          qA = [],
          eA = [],
          dA = [],
          KA = [],
          BA = [],
          QA = [],
          CA = [],
          MA = [],
          UA = [],
          tA = [],
          bA = [],
          VA = [],
          EA = [],
          uA = [],
          Pf = [],
          Jf = [],
          Rf = [],
          Af = [],
          ff = [],
          sf = [],
          Sf = [],
          Gf = [],
          lf = [],
          wf = [],
          If = [],
          gf = [],
          jf = [],
          vf = [],
          yf = [],
          zf = [],
          pf = [],
          xf = [],
          Lf = [],
          Hf = [],
          Zf = [],
          nf = [],
          Df = [],
          Tf = [],
          hf = [],
          af = [],
          Yf = [],
          Wf = [],
          mf = [],
          Of = [],
          rf = [],
          Xf = [],
          of = [],
          Nf = [],
          Ff = [],
          kf = [],
          qf = [],
          ef = [],
          df = [],
          Kf = [],
          Bf = [],
          Qf = [],
          Cf = [],
          Mf = [],
          Uf = [],
          tf = [],
          bf = [],
          Vf = [],
          Ef = [],
          uf = [],
          Ps = [],
          Rs = [],
          As = [],
          fs = [],
          ss = [],
          Ss = [],
          Gs = [],
          ls = [],
          ws = [],
          Is = [],
          gs = [],
          vs = [],
          ys = [],
          zs = [],
          ps = [],
          xs = [],
          Ls = [],
          Hs = [];
        return PP = class extends aR {
          get diffuseTexture() {
            return (0, AP.d)(this, JP, "f")
          }
          set diffuseTexture(PP) {
            (0, AP.g)(this, JP, PP, "f")
          }
          get ambientTexture() {
            return (0, AP.d)(this, IP, "f")
          }
          set ambientTexture(PP) {
            (0, AP.g)(this, IP, PP, "f")
          }
          get opacityTexture() {
            return (0, AP.d)(this, vP, "f")
          }
          set opacityTexture(PP) {
            (0, AP.g)(this, vP, PP, "f")
          }
          get reflectionTexture() {
            return (0, AP.d)(this, hP, "f")
          }
          set reflectionTexture(PP) {
            (0, AP.g)(this, hP, PP, "f")
          }
          get emissiveTexture() {
            return (0, AP.d)(this, aP, "f")
          }
          set emissiveTexture(PP) {
            (0, AP.g)(this, aP, PP, "f")
          }
          get specularTexture() {
            return (0, AP.d)(this, YP, "f")
          }
          set specularTexture(PP) {
            (0, AP.g)(this, YP, PP, "f")
          }
          get bumpTexture() {
            return (0, AP.d)(this, iP, "f")
          }
          set bumpTexture(PP) {
            (0, AP.g)(this, iP, PP, "f")
          }
          get lightmapTexture() {
            return (0, AP.d)(this, WP, "f")
          }
          set lightmapTexture(PP) {
            (0, AP.g)(this, WP, PP, "f")
          }
          get refractionTexture() {
            return (0, AP.d)(this, OP, "f")
          }
          set refractionTexture(PP) {
            (0, AP.g)(this, OP, PP, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, AP.d)(this, oP, "f")
          }
          set useAlphaFromDiffuseTexture(PP) {
            (0, AP.g)(this, oP, PP, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, AP.d)(this, NP, "f")
          }
          set useEmissiveAsIllumination(PP) {
            (0, AP.g)(this, NP, PP, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, AP.d)(this, cP, "f")
          }
          set linkEmissiveWithDiffuse(PP) {
            (0, AP.g)(this, cP, PP, "f")
          }
          get useSpecularOverAlpha() {
            return (0, AP.d)(this, FP, "f")
          }
          set useSpecularOverAlpha(PP) {
            (0, AP.g)(this, FP, PP, "f")
          }
          get useReflectionOverAlpha() {
            return (0, AP.d)(this, kP, "f")
          }
          set useReflectionOverAlpha(PP) {
            (0, AP.g)(this, kP, PP, "f")
          }
          get disableLighting() {
            return (0, AP.d)(this, qP, "f")
          }
          set disableLighting(PP) {
            (0, AP.g)(this, qP, PP, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, AP.d)(this, eP, "f")
          }
          set useObjectSpaceNormalMap(PP) {
            (0, AP.g)(this, eP, PP, "f")
          }
          get useParallax() {
            return (0, AP.d)(this, dP, "f")
          }
          set useParallax(PP) {
            (0, AP.g)(this, dP, PP, "f")
          }
          get useParallaxOcclusion() {
            return (0, AP.d)(this, KP, "f")
          }
          set useParallaxOcclusion(PP) {
            (0, AP.g)(this, KP, PP, "f")
          }
          get roughness() {
            return (0, AP.d)(this, BP, "f")
          }
          set roughness(PP) {
            (0, AP.g)(this, BP, PP, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, AP.d)(this, QP, "f")
          }
          set useLightmapAsShadowmap(PP) {
            (0, AP.g)(this, QP, PP, "f")
          }
          get diffuseFresnelParameters() {
            return (0, AP.d)(this, CP, "f")
          }
          set diffuseFresnelParameters(PP) {
            (0, AP.g)(this, CP, PP, "f")
          }
          get opacityFresnelParameters() {
            return (0, AP.d)(this, MP, "f")
          }
          set opacityFresnelParameters(PP) {
            (0, AP.g)(this, MP, PP, "f")
          }
          get reflectionFresnelParameters() {
            return (0, AP.d)(this, UP, "f")
          }
          set reflectionFresnelParameters(PP) {
            (0, AP.g)(this, UP, PP, "f")
          }
          get refractionFresnelParameters() {
            return (0, AP.d)(this, tP, "f")
          }
          set refractionFresnelParameters(PP) {
            (0, AP.g)(this, tP, PP, "f")
          }
          get emissiveFresnelParameters() {
            return (0, AP.d)(this, bP, "f")
          }
          set emissiveFresnelParameters(PP) {
            (0, AP.g)(this, bP, PP, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, AP.d)(this, VP, "f")
          }
          set useReflectionFresnelFromSpecular(PP) {
            (0, AP.g)(this, VP, PP, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, AP.d)(this, EP, "f")
          }
          set useGlossinessFromSpecularMapAlpha(PP) {
            (0, AP.g)(this, EP, PP, "f")
          }
          get maxSimultaneousLights() {
            return (0, AP.d)(this, uP, "f")
          }
          set maxSimultaneousLights(PP) {
            (0, AP.g)(this, uP, PP, "f")
          }
          get invertNormalMapX() {
            return (0, AP.d)(this, PJ, "f")
          }
          set invertNormalMapX(PP) {
            (0, AP.g)(this, PJ, PP, "f")
          }
          get invertNormalMapY() {
            return (0, AP.d)(this, JJ, "f")
          }
          set invertNormalMapY(PP) {
            (0, AP.g)(this, JJ, PP, "f")
          }
          get twoSidedLighting() {
            return (0, AP.d)(this, RJ, "f")
          }
          set twoSidedLighting(PP) {
            (0, AP.g)(this, RJ, PP, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, AP.d)(this, AJ, "f")
          }
          set applyDecalMapAfterDetailMap(PP) {
            (0, AP.g)(this, AJ, PP, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(RP, fP) {
            super(RP, fP, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || PP.ForceGLSL), this._diffuseTexture = (0, AP.l)(this, YR, null), JP.set(this, ((0, AP.l)(this, iR), (0, AP.l)(this, WR, void 0))), this._ambientTexture = ((0, AP.l)(this, mR), (0, AP.l)(this, OR, null)), IP.set(this, ((0, AP.l)(this, rR), (0, AP.l)(this, XR, void 0))), this._opacityTexture = ((0, AP.l)(this, oR), (0, AP.l)(this, NR, null)), vP.set(this, ((0, AP.l)(this, cR), (0, AP.l)(this, FR, void 0))), this._reflectionTexture = ((0, AP.l)(this, kR), (0, AP.l)(this, qR, null)), hP.set(this, ((0, AP.l)(this, eR), (0, AP.l)(this, dR, void 0))), this._emissiveTexture = ((0, AP.l)(this, KR), (0, AP.l)(this, BR, null)), aP.set(this, ((0, AP.l)(this, QR), (0, AP.l)(this, CR, void 0))), this._specularTexture = ((0, AP.l)(this, MR), (0, AP.l)(this, UR, null)), YP.set(this, ((0, AP.l)(this, tR), (0, AP.l)(this, bR, void 0))), this._bumpTexture = ((0, AP.l)(this, VR), (0, AP.l)(this, ER, null)), iP.set(this, ((0, AP.l)(this, uR), (0, AP.l)(this, PA, void 0))), this._lightmapTexture = ((0, AP.l)(this, JA), (0, AP.l)(this, RA, null)), WP.set(this, ((0, AP.l)(this, AA), (0, AP.l)(this, fA, void 0))), this._refractionTexture = ((0, AP.l)(this, sA), (0, AP.l)(this, SA, null)), OP.set(this, ((0, AP.l)(this, GA), (0, AP.l)(this, lA, void 0))), this.ambientColor = ((0, AP.l)(this, wA), (0, AP.l)(this, IA, new GP.c(0, 0, 0))), this.diffuseColor = ((0, AP.l)(this, gA), (0, AP.l)(this, jA, new GP.c(1, 1, 1))), this.specularColor = ((0, AP.l)(this, vA), (0, AP.l)(this, yA, new GP.c(1, 1, 1))), this.emissiveColor = ((0, AP.l)(this, zA), (0, AP.l)(this, pA, new GP.c(0, 0, 0))), this.specularPower = ((0, AP.l)(this, xA), (0, AP.l)(this, LA, 64)), this._useAlphaFromDiffuseTexture = ((0, AP.l)(this, HA), (0, AP.l)(this, ZA, !1)), oP.set(this, ((0, AP.l)(this, nA), (0, AP.l)(this, DA, void 0))), this._useEmissiveAsIllumination = ((0, AP.l)(this, TA), (0, AP.l)(this, hA, !1)), NP.set(this, ((0, AP.l)(this, aA), (0, AP.l)(this, YA, void 0))), this._linkEmissiveWithDiffuse = ((0, AP.l)(this, iA), (0, AP.l)(this, WA, !1)), cP.set(this, ((0, AP.l)(this, mA), (0, AP.l)(this, OA, void 0))), this._useSpecularOverAlpha = ((0, AP.l)(this, rA), (0, AP.l)(this, XA, !1)), FP.set(this, ((0, AP.l)(this, oA), (0, AP.l)(this, NA, void 0))), this._useReflectionOverAlpha = ((0, AP.l)(this, cA), (0, AP.l)(this, FA, !1)), kP.set(this, ((0, AP.l)(this, kA), (0, AP.l)(this, qA, void 0))), this._disableLighting = ((0, AP.l)(this, eA), (0, AP.l)(this, dA, !1)), qP.set(this, ((0, AP.l)(this, KA), (0, AP.l)(this, BA, void 0))), this._useObjectSpaceNormalMap = ((0, AP.l)(this, QA), (0, AP.l)(this, CA, !1)), eP.set(this, ((0, AP.l)(this, MA), (0, AP.l)(this, UA, void 0))), this._useParallax = ((0, AP.l)(this, tA), (0, AP.l)(this, bA, !1)), dP.set(this, ((0, AP.l)(this, VA), (0, AP.l)(this, EA, void 0))), this._useParallaxOcclusion = ((0, AP.l)(this, uA), (0, AP.l)(this, Pf, !1)), KP.set(this, ((0, AP.l)(this, Jf), (0, AP.l)(this, Rf, void 0))), this.parallaxScaleBias = ((0, AP.l)(this, Af), (0, AP.l)(this, ff, .05)), this._roughness = ((0, AP.l)(this, sf), (0, AP.l)(this, Sf, 0)), BP.set(this, ((0, AP.l)(this, Gf), (0, AP.l)(this, lf, void 0))), this.indexOfRefraction = ((0, AP.l)(this, wf), (0, AP.l)(this, If, .98)), this.invertRefractionY = ((0, AP.l)(this, gf), (0, AP.l)(this, jf, !0)), this.alphaCutOff = ((0, AP.l)(this, vf), (0, AP.l)(this, yf, .4)), this._useLightmapAsShadowmap = ((0, AP.l)(this, zf), (0, AP.l)(this, pf, !1)), QP.set(this, ((0, AP.l)(this, xf), (0, AP.l)(this, Lf, void 0))), this._diffuseFresnelParameters = ((0, AP.l)(this, Hf), (0, AP.l)(this, Zf, void 0)), CP.set(this, ((0, AP.l)(this, nf), (0, AP.l)(this, Df, void 0))), this._opacityFresnelParameters = ((0, AP.l)(this, Tf), (0, AP.l)(this, hf, void 0)), MP.set(this, ((0, AP.l)(this, af), (0, AP.l)(this, Yf, void 0))), this._reflectionFresnelParameters = ((0, AP.l)(this, Wf), (0, AP.l)(this, mf, void 0)), UP.set(this, ((0, AP.l)(this, Of), (0, AP.l)(this, rf, void 0))), this._refractionFresnelParameters = ((0, AP.l)(this, Xf), (0, AP.l)(this, of, void 0)), tP.set(this, ((0, AP.l)(this, Nf), (0, AP.l)(this, Ff, void 0))), this._emissiveFresnelParameters = ((0, AP.l)(this, kf), (0, AP.l)(this, qf, void 0)), bP.set(this, ((0, AP.l)(this, ef), (0, AP.l)(this, df, void 0))), this._useReflectionFresnelFromSpecular = ((0, AP.l)(this, Kf), (0, AP.l)(this, Bf, !1)), VP.set(this, ((0, AP.l)(this, Qf), (0, AP.l)(this, Cf, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, AP.l)(this, Mf), (0, AP.l)(this, Uf, !1)), EP.set(this, ((0, AP.l)(this, tf), (0, AP.l)(this, bf, void 0))), this._maxSimultaneousLights = ((0, AP.l)(this, Vf), (0, AP.l)(this, Ef, 4)), uP.set(this, ((0, AP.l)(this, uf), (0, AP.l)(this, Ps, void 0))), this._invertNormalMapX = ((0, AP.l)(this, Rs), (0, AP.l)(this, As, !1)), PJ.set(this, ((0, AP.l)(this, fs), (0, AP.l)(this, ss, void 0))), this._invertNormalMapY = ((0, AP.l)(this, Ss), (0, AP.l)(this, Gs, !1)), JJ.set(this, ((0, AP.l)(this, ls), (0, AP.l)(this, ws, void 0))), this._twoSidedLighting = ((0, AP.l)(this, Is), (0, AP.l)(this, gs, !1)), RJ.set(this, ((0, AP.l)(this, vs), (0, AP.l)(this, ys, void 0))), this._applyDecalMapAfterDetailMap = ((0, AP.l)(this, zs), (0, AP.l)(this, ps, !1)), AJ.set(this, ((0, AP.l)(this, xs), (0, AP.l)(this, Ls, void 0))), this._vertexPullingMetadata = ((0, AP.l)(this, Hs), null), this._renderTargets = new sP.i(16), this._globalAmbientColor = new GP.c(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new xP.d(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new wP.b, this.getRenderTargetTextures = () => (this._renderTargets.reset(), PP.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), PP.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(PP.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(PP.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === jP.c.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== jP.c.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(JP, RP) {
            let AP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const fP = RP._drawWrapper;
            if (fP.effect && this.isFrozen && fP._wasPreviouslyReady && fP._wasPreviouslyUsingInstances === AP) return !0;
            RP.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), RP.materialDefines = new rP(this._eventInfo.defineNames));
            const sP = this.YM(),
              SP = RP.materialDefines;
            if (this._isReadyForSubMesh(RP)) return !0;
            const GP = sP.Ky();
            if (SP._needNormals = (0, ZP.U)(sP, JP, SP, !0, this._maxSimultaneousLights, this._disableLighting), !(0, ZP.b)(sP, JP, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, ZP.Z)(sP, SP);
            const IP = this.needAlphaBlendingForMesh(JP) && this.YM().useOrderIndependentTransparency;
            if ((0, ZP.bb)(sP, SP, this.canRenderToMRT && !IP), (0, ZP.$)(sP, SP, IP), TP.d.PrepareDefines(GP.currentRenderPassId, JP, SP), SP._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, SP._needUVs = !1;
              for (let PP = 1; PP <= 6; ++PP) SP["MAINUV" + PP] = !1;
              if (sP.texturesEnabled) {
                if (SP.DIFFUSEDIRECTUV = 0, SP.BUMPDIRECTUV = 0, SP.AMBIENTDIRECTUV = 0, SP.OPACITYDIRECTUV = 0, SP.EMISSIVEDIRECTUV = 0, SP.SPECULARDIRECTUV = 0, SP.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && PP.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, ZP.W)(this._diffuseTexture, SP, "DIFFUSE")
                } else SP.DIFFUSE = !1;
                if (this._ambientTexture && PP.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, ZP.W)(this._ambientTexture, SP, "AMBIENT")
                } else SP.AMBIENT = !1;
                if (this._opacityTexture && PP.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, ZP.W)(this._opacityTexture, SP, "OPACITY"), SP.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else SP.OPACITY = !1;
                if (this._reflectionTexture && PP.ReflectionTextureEnabled ? (SP.ROUGHNESS = this._roughness > 0, SP.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (SP.ROUGHNESS = !1, SP.REFLECTIONOVERALPHA = !1), !(0, ZP.T)(sP, this._reflectionTexture, SP)) return !1;
                if (this._emissiveTexture && PP.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, ZP.W)(this._emissiveTexture, SP, "EMISSIVE")
                } else SP.EMISSIVE = !1;
                if (this._lightmapTexture && PP.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, ZP.W)(this._lightmapTexture, SP, "LIGHTMAP"), SP.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, SP.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else SP.LIGHTMAP = !1;
                if (this._specularTexture && PP.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, ZP.W)(this._specularTexture, SP, "SPECULAR"), SP.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else SP.SPECULAR = !1;
                if (sP.Ky().getCaps().standardDerivatives && this._bumpTexture && PP.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, ZP.W)(this._bumpTexture, SP, "BUMP"), SP.PARALLAX = this._useParallax, SP.PARALLAX_RHS = sP.useRightHandedSystem, SP.PARALLAXOCCLUSION = this._useParallaxOcclusion, SP.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else SP.BUMP = !1, SP.PARALLAX = !1, SP.PARALLAX_RHS = !1, SP.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && PP.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  SP._needUVs = !0, SP.REFRACTION = !0, SP.REFRACTIONMAP_3D = this._refractionTexture.isCube, SP.RGBDREFRACTION = this._refractionTexture.isRGBD, SP.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else SP.REFRACTION = !1;
                SP.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else SP.DIFFUSE = !1, SP.AMBIENT = !1, SP.OPACITY = !1, SP.REFLECTION = !1, SP.EMISSIVE = !1, SP.LIGHTMAP = !1, SP.BUMP = !1, SP.REFRACTION = !1;
              SP.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), SP.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, SP.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, SP.SPECULAROVERALPHA = this._useSpecularOverAlpha, SP.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, SP.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, SP.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(JP), SP.TEXTURE_REPETITION_MODE = GP.version > 1 || GP.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = SP, this._eventInfo.subMesh = RP, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (SP._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(SP), SP.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, SP.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (SP._areFresnelDirty && (PP.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (SP.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, SP.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, SP.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, SP.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, SP.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, SP.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, SP._needNormals = !0, SP.FRESNEL = !0) : SP.FRESNEL = !1), SP.AREALIGHTUSED || SP.CLUSTLIGHT_BATCH)
              for (let PP = 0; PP < JP.lightSources.length; PP++)
                if (!JP.lightSources[PP]._isReady()) return !1;
            (0, ZP.Y)(JP, sP, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(JP), SP, this._applyDecalMapAfterDetailMap, this._useVertexPulling, RP.getRenderingMesh(), this._isVertexOutputInvariant), (0, ZP.R)(sP, GP, this, SP, AP, null, RP.getRenderingMesh().hasThinInstances), this._eventInfo.defines = SP, this._eventInfo.mesh = JP, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, ZP.P)(JP, SP, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let jP = !1;
            if (SP.isDirty) {
              const AP = SP._areLightsDisposed;
              SP.markAsProcessed();
              const fP = new pP.c;
              SP.REFLECTION && fP.addFallback(0, "REFLECTION"), SP.SPECULAR && fP.addFallback(0, "SPECULAR"), SP.BUMP && fP.addFallback(0, "BUMP"), SP.PARALLAX && fP.addFallback(1, "PARALLAX"), SP.PARALLAX_RHS && fP.addFallback(1, "PARALLAX_RHS"), SP.PARALLAXOCCLUSION && fP.addFallback(0, "PARALLAXOCCLUSION"), SP.SPECULAROVERALPHA && fP.addFallback(0, "SPECULAROVERALPHA"), SP.FOG && fP.addFallback(1, "FOG"), SP.POINTSIZE && fP.addFallback(0, "POINTSIZE"), SP.LOGARITHMICDEPTH && fP.addFallback(0, "LOGARITHMICDEPTH"), (0, ZP.z)(SP, fP, this._maxSimultaneousLights), SP.SPECULARTERM && fP.addFallback(0, "SPECULARTERM"), SP.DIFFUSEFRESNEL && fP.addFallback(1, "DIFFUSEFRESNEL"), SP.OPACITYFRESNEL && fP.addFallback(2, "OPACITYFRESNEL"), SP.REFLECTIONFRESNEL && fP.addFallback(3, "REFLECTIONFRESNEL"), SP.EMISSIVEFRESNEL && fP.addFallback(4, "EMISSIVEFRESNEL"), SP.FRESNEL && fP.addFallback(4, "FRESNEL"), SP.MULTIVIEW && fP.addFallback(0, "MULTIVIEW");
              const IP = [lP.k.PositionKind];
              SP.NORMAL && IP.push(lP.k.NormalKind), SP.TANGENT && IP.push(lP.k.TangentKind);
              for (let PP = 1; PP <= 6; ++PP) SP["UV" + PP] && IP.push(`uv${1===PP?"":PP}`);
              SP.VERTEXCOLOR && IP.push(lP.k.ColorKind), (0, ZP.E)(IP, JP, SP, fP), (0, ZP.I)(IP, SP), (0, ZP.K)(IP, JP, SP), (0, ZP.B)(IP, JP, SP);
              let vP = "default";
              const yP = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                zP = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, ZP.fb)(yP, zP, !1);
              const xP = ["Material", "Scene", "Mesh"],
                nP = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: SP.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = fP, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = SP, this._eventInfo.uniforms = yP, this._eventInfo.attributes = IP, this._eventInfo.samplers = zP, this._eventInfo.uniformBuffersNames = xP, this._eventInfo.customCode = void 0, this._eventInfo.mesh = JP, this._eventInfo.indexParameters = nP, this._callbackPluginEventGeneric(128, this._eventInfo), TP.d.AddUniformsAndSamplers(yP, zP), wP.b.AddUniforms(yP), wP.b.AddSamplers(zP), gP.d && (gP.d.PrepareUniforms(yP, SP), gP.d.PrepareSamplers(zP, SP)), (0, ZP.hb)({
                  uniformsNames: yP,
                  uniformBuffersNames: xP,
                  samplers: zP,
                  defines: SP,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, LP.e)(yP), this._useVertexPulling) {
                const PP = RP.getRenderingMesh(),
                  JP = PP?.geometry;
                JP && (this._vertexPullingMetadata = (0, HP.e)(JP), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((PP, JP) => {
                  yP.push(`vp_${JP}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const DP = {};
              this.customShaderNameResolve && (vP = this.customShaderNameResolve(vP, yP, xP, zP, SP, IP, DP));
              const hP = SP.toString(),
                aP = RP.effect,
                YP = sP.Ky().createEffect(vP, {
                  attributes: IP,
                  uniformsNames: yP,
                  uniformBuffersNames: xP,
                  samplers: zP,
                  defines: hP,
                  fallbacks: fP,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: nP,
                  processFinalCode: DP.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: SP.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: PP._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, GP);
              if (this._eventInfo.customCode = void 0, YP)
                if (this._onEffectCreatedObservable && (mP.effect = YP, mP.subMesh = RP, this._onEffectCreatedObservable.notifyObservers(mP)), this.allowShaderHotSwapping && aP && !YP.isReady()) {
                  if (SP.markAsUnprocessed(), jP = this.isFrozen, AP) return SP._areLightsDisposed = !0, !1
                } else sP.resetCachedMaterial(), RP.setEffect(YP, SP, this._materialContext)
            }
            return !(!RP.effect || !RP.effect.isReady()) && (SP._renderId = sP.getRenderId(), fP._wasPreviouslyReady = !jP, fP._wasPreviouslyUsingInstances = AP, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const PP = this._uniformBuffer;
            PP.addUniform("diffuseLeftColor", 4), PP.addUniform("diffuseRightColor", 4), PP.addUniform("opacityParts", 4), PP.addUniform("reflectionLeftColor", 4), PP.addUniform("reflectionRightColor", 4), PP.addUniform("refractionLeftColor", 4), PP.addUniform("refractionRightColor", 4), PP.addUniform("emissiveLeftColor", 4), PP.addUniform("emissiveRightColor", 4), PP.addUniform("vDiffuseInfos", 2), PP.addUniform("vAmbientInfos", 2), PP.addUniform("vOpacityInfos", 2), PP.addUniform("vEmissiveInfos", 2), PP.addUniform("vLightmapInfos", 2), PP.addUniform("vSpecularInfos", 2), PP.addUniform("vBumpInfos", 3), PP.addUniform("diffuseMatrix", 16), PP.addUniform("ambientMatrix", 16), PP.addUniform("opacityMatrix", 16), PP.addUniform("emissiveMatrix", 16), PP.addUniform("lightmapMatrix", 16), PP.addUniform("specularMatrix", 16), PP.addUniform("bumpMatrix", 16), PP.addUniform("vTangentSpaceParams", 2), PP.addUniform("pointSize", 1), PP.addUniform("alphaCutOff", 1), PP.addUniform("refractionMatrix", 16), PP.addUniform("vRefractionInfos", 4), PP.addUniform("vRefractionPosition", 3), PP.addUniform("vRefractionSize", 3), PP.addUniform("vSpecularColor", 4), PP.addUniform("vEmissiveColor", 3), PP.addUniform("vDiffuseColor", 4), PP.addUniform("vAmbientColor", 3), PP.addUniform("cameraInfo", 4), PP.addUniform("vTextureRepetitionHexTilingParams", 4), (0, ZP.cb)(PP, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(JP, RP, AP) {
            const fP = this.YM(),
              sP = AP.materialDefines;
            if (!sP) return;
            const lP = AP.effect;
            if (!lP) return;
            this._activeEffect = lP, RP.getMeshUniformBuffer().bindToEffect(lP, "Mesh"), RP.transferToEffect(JP), this._uniformBuffer.bindToEffect(lP, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, fP, RP, JP, this.isFrozen), TP.d.Bind(fP.Ky().currentRenderPassId, this._activeEffect, RP, JP, this);
            const wP = fP.activeCamera;
            wP ? this._uniformBuffer.updateFloat4("cameraInfo", wP.minZ, wP.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const IP = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", IP[0], IP[1], IP[2], IP[3]), this._eventInfo.subMesh = AP, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), sP.OBJECTSPACE_NORMALMAP && (JP.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const gP = this._mustRebind(fP, lP, AP, RP.visibility),
              jP = fP.Ky()._features.needToAlwaysBindUniformBuffers;
            (0, ZP.d)(RP, lP), this._vertexPullingMetadata && (0, HP.c)(lP, this._vertexPullingMetadata);
            const vP = this._uniformBuffer;
            if (gP) {
              if (this.bindViewProjection(lP), !vP.useUbo || !this.isFrozen || !vP.isSync || AP._drawWrapper._forceRebindOnNextCall) {
                if (PP.FresnelEnabled && sP.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (vP.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), vP.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const PP = GP.i.Color3[0];
                    PP.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), vP.updateColor4("opacityParts", PP, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (vP.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), vP.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (vP.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), vP.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (vP.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), vP.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (sP.ALPHATEST && vP.updateFloat("alphaCutOff", this.alphaCutOff), fP.texturesEnabled && (this._diffuseTexture && PP.DiffuseTextureEnabled && (vP.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, ZP.y)(this._diffuseTexture, vP, "diffuse")), this._ambientTexture && PP.AmbientTextureEnabled && (vP.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, ZP.y)(this._ambientTexture, vP, "ambient")), this._opacityTexture && PP.OpacityTextureEnabled && (vP.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, ZP.y)(this._opacityTexture, vP, "opacity")), (0, ZP.h)(fP, sP, vP, GP.c.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && PP.ReflectionTextureEnabled || vP.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && PP.EmissiveTextureEnabled && (vP.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, ZP.y)(this._emissiveTexture, vP, "emissive")), this._lightmapTexture && PP.LightmapTextureEnabled && (vP.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, ZP.y)(this._lightmapTexture, vP, "lightmap")), this._specularTexture && PP.SpecularTextureEnabled && (vP.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, ZP.y)(this._specularTexture, vP, "specular")), this._bumpTexture && fP.Ky().getCaps().standardDerivatives && PP.BumpTextureEnabled && (vP.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, ZP.y)(this._bumpTexture, vP, "bump"), fP._mirroredCameraPosition ? vP.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : vP.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && PP.RefractionTextureEnabled)) {
                  let PP = 1;
                  if (this._refractionTexture.isCube || (vP.fAP("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (PP = this._refractionTexture.depth)), vP.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, PP, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const PP = this._refractionTexture;
                    vP.updateVector3("vRefractionPosition", PP.boundingBoxPosition), vP.updateVector3("vRefractionSize", PP.boundingBoxSize)
                  }
                }
                this.pointsCloud && vP.updateFloat("pointSize", this.pointSize), vP.updateColor4("vSpecularColor", this.specularColor, this.specularPower), vP.updateColor3("vEmissiveColor", PP.EmissiveTextureEnabled ? this.emissiveColor : GP.c.BlackReadOnly), vP.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), fP.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), vP.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              fP.texturesEnabled && (this._diffuseTexture && PP.DiffuseTextureEnabled && lP.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && PP.AmbientTextureEnabled && lP.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && PP.OpacityTextureEnabled && lP.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && PP.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? lP.setTexture("reflectionCubeSampler", this._reflectionTexture) : lP.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && PP.EmissiveTextureEnabled && lP.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && PP.LightmapTextureEnabled && lP.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && PP.SpecularTextureEnabled && lP.setTexture("specularSampler", this._specularTexture), this._bumpTexture && fP.Ky().getCaps().standardDerivatives && PP.BumpTextureEnabled && lP.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && PP.RefractionTextureEnabled && (this._refractionTexture.isCube ? lP.setTexture("refractionCubeSampler", this._refractionTexture) : lP.setTexture("refraction2DSampler", this._refractionTexture))), this.YM().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(RP) && this.YM().depthPeelingRenderer.bind(lP), this._eventInfo.subMesh = AP, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, LP.g)(lP, this, fP), this.bindEyePosition(lP)
            } else jP && (this._needToBindSceneUbo = !0);
            !gP && this.isFrozen && !jP || !fP.lightsEnabled || this._disableLighting || (0, ZP.p)(fP, RP, lP, sP, this._maxSimultaneousLights), !gP && this.isFrozen || ((fP.fogEnabled && RP.applyFog && fP.fogMode !== SP.f.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || RP.receiveShadows || sP.PREPASS || sP.CLUSTLIGHT_BATCH) && this.bindView(lP), (0, ZP.e)(fP, RP, lP), sP.NUM_MORPH_INFLUENCERS && (0, ZP.t)(RP, lP), sP.BAKED_VERTEX_ANIMATION_TEXTURE && RP.bakedVertexAnimationManager?.bind(lP, sP.INSTANCES), this.useLogarithmicDepth && (0, ZP.s)(sP, lP, fP), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(RP, this._activeEffect, AP), vP.update()
          }
          _canBindRunFollower(JP, RP, AP, fP, sP) {
            const SP = JP.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === PP.prototype.isReadyForSubMesh && this.bindForSubMesh === PP.prototype.bindForSubMesh && this._mustRebind === yP.c.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !RP._features.needToAlwaysBindUniformBuffers && !(SP && SP.enabled && SP.currentRTisSceneRT) && !TP.d._Configurations[RP.currentRenderPassId] && !fP.materialDefines?.OBJECTSPACE_NORMALMAP && !AP.skeleton && !sP._bonesComputationForcedToCPU
          }
          _bindRunFollower(PP, JP, RP, AP) {
            this._activeEffect = AP, JP.getMeshUniformBuffer().bindToEffect(AP, "Mesh"), JP.transferToEffect(PP);
            const fP = this._uniformBuffer;
            fP.bindToEffect(AP, "Material");
            const sP = this._scene.activeCamera;
            sP ? fP.updateFloat4("cameraInfo", sP.minZ, sP.maxZ, 0, 0) : fP.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const SP = this.textureRepetitionHexTilingParams;
            fP.updateFloat4("vTextureRepetitionHexTilingParams", SP[0], SP[1], SP[2], SP[3]), this._afterBind(JP, AP, RP), fP.update()
          }
          getAnimatables() {
            const PP = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && PP.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && PP.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && PP.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && PP.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && PP.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && PP.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && PP.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && PP.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && PP.push(this._refractionTexture), PP
          }
          getActiveTextures() {
            const PP = super.getActiveTextures();
            return this._diffuseTexture && PP.push(this._diffuseTexture), this._ambientTexture && PP.push(this._ambientTexture), this._opacityTexture && PP.push(this._opacityTexture), this._reflectionTexture && PP.push(this._reflectionTexture), this._emissiveTexture && PP.push(this._emissiveTexture), this._specularTexture && PP.push(this._specularTexture), this._bumpTexture && PP.push(this._bumpTexture), this._lightmapTexture && PP.push(this._lightmapTexture), this._refractionTexture && PP.push(this._refractionTexture), PP
          }
          hasTexture(PP) {
            return !!super.hasTexture(PP) || (this._diffuseTexture === PP || (this._ambientTexture === PP || (this._opacityTexture === PP || (this._reflectionTexture === PP || (this._emissiveTexture === PP || (this._specularTexture === PP || (this._bumpTexture === PP || (this._lightmapTexture === PP || this._refractionTexture === PP))))))))
          }
          dispose(PP, JP) {
            JP && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(PP, JP)
          }
          clone(JP) {
            let RP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const fP = nP.d.Clone((() => new PP(JP, this.YM())), this, {
              cloneTexturesOnlyOnce: RP
            });
            return fP.name = JP, fP.id = JP, this.stencil.copyTo(fP.stencil), this._clonePlugins(fP, AP), fP
          }
          static Parse(JP, RP, AP) {
            const fP = nP.d.Parse((() => new PP(JP.name, RP)), JP, RP, AP);
            return JP.stencil && fP.stencil.parse(JP.stencil, RP, AP), jP.c._ParsePlugins(JP, fP, RP, AP), fP
          }
          static get DiffuseTextureEnabled() {
            return zP.e.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(PP) {
            zP.e.DiffuseTextureEnabled = PP
          }
          static get DetailTextureEnabled() {
            return zP.e.DetailTextureEnabled
          }
          static set DetailTextureEnabled(PP) {
            zP.e.DetailTextureEnabled = PP
          }
          static get AmbientTextureEnabled() {
            return zP.e.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(PP) {
            zP.e.AmbientTextureEnabled = PP
          }
          static get OpacityTextureEnabled() {
            return zP.e.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(PP) {
            zP.e.OpacityTextureEnabled = PP
          }
          static get ReflectionTextureEnabled() {
            return zP.e.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(PP) {
            zP.e.ReflectionTextureEnabled = PP
          }
          static get EmissiveTextureEnabled() {
            return zP.e.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(PP) {
            zP.e.EmissiveTextureEnabled = PP
          }
          static get SpecularTextureEnabled() {
            return zP.e.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(PP) {
            zP.e.SpecularTextureEnabled = PP
          }
          static get BumpTextureEnabled() {
            return zP.e.BumpTextureEnabled
          }
          static set BumpTextureEnabled(PP) {
            zP.e.BumpTextureEnabled = PP
          }
          static get LightmapTextureEnabled() {
            return zP.e.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(PP) {
            zP.e.LightmapTextureEnabled = PP
          }
          static get RefractionTextureEnabled() {
            return zP.e.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(PP) {
            zP.e.RefractionTextureEnabled = PP
          }
          static get ColorGradingTextureEnabled() {
            return zP.e.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(PP) {
            zP.e.ColorGradingTextureEnabled = PP
          }
          static get FresnelEnabled() {
            return zP.e.FresnelEnabled
          }
          static set FresnelEnabled(PP) {
            zP.e.FresnelEnabled = PP
          }
        }, JP = new WeakMap, IP = new WeakMap, vP = new WeakMap, hP = new WeakMap, aP = new WeakMap, YP = new WeakMap, iP = new WeakMap, WP = new WeakMap, OP = new WeakMap, oP = new WeakMap, NP = new WeakMap, cP = new WeakMap, FP = new WeakMap, kP = new WeakMap, qP = new WeakMap, eP = new WeakMap, dP = new WeakMap, KP = new WeakMap, BP = new WeakMap, QP = new WeakMap, CP = new WeakMap, MP = new WeakMap, UP = new WeakMap, tP = new WeakMap, bP = new WeakMap, VP = new WeakMap, EP = new WeakMap, uP = new WeakMap, PJ = new WeakMap, JJ = new WeakMap, RJ = new WeakMap, AJ = new WeakMap, (() => {
          const JP = "function" === typeof Symbol && Symbol.metadata ? Object.create(aR[Symbol.metadata] ?? null) : void 0;
          fJ = [(0, fP.B)("diffuseTexture")], sJ = [(0, fP.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], SJ = [(0, fP.B)("ambientTexture")], GJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], lJ = [(0, fP.B)("opacityTexture")], wJ = [(0, fP.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], IJ = [(0, fP.B)("reflectionTexture")], gJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], jJ = [(0, fP.B)("emissiveTexture")], vJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], yJ = [(0, fP.B)("specularTexture")], zJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], pJ = [(0, fP.B)("bumpTexture")], xJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], LJ = [(0, fP.B)("lightmapTexture")], HJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], ZJ = [(0, fP.B)("refractionTexture")], nJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], DJ = [(0, fP.k)("ambient")], TJ = [(0, fP.k)("diffuse")], hJ = [(0, fP.k)("specular")], aJ = [(0, fP.k)("emissive")], YJ = [(0, fP.F)()], iJ = [(0, fP.F)("useAlphaFromDiffuseTexture")], WJ = [() => ({
            init(PP) {
              return void 0 === PP && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = PP), PP
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(PP) {
              this._useAlphaFromDiffuseTexture = PP
            }
          })], mJ = [(0, fP.F)("useEmissiveAsIllumination")], OJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], rJ = [(0, fP.F)("linkEmissiveWithDiffuse")], XJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], oJ = [(0, fP.F)("useSpecularOverAlpha")], NJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], cJ = [(0, fP.F)("useReflectionOverAlpha")], FJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], kJ = [(0, fP.F)("disableLighting")], qJ = [(0, fP.d)("_markAllSubMeshesAsLightsDirty")], eJ = [(0, fP.F)("useObjectSpaceNormalMap")], dJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], KJ = [(0, fP.F)("useParallax")], BJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], QJ = [(0, fP.F)("useParallaxOcclusion")], CJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], MJ = [(0, fP.F)()], UJ = [(0, fP.F)("roughness")], tJ = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], bJ = [(0, fP.F)()], VJ = [(0, fP.F)()], EJ = [(0, fP.F)()], uJ = [(0, fP.F)("useLightmapAsShadowmap")], PR = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], JR = [(0, fP.o)("diffuseFresnelParameters")], RR = [(0, fP.d)("_markAllSubMeshesAsFresnelDirty")], AR = [(0, fP.o)("opacityFresnelParameters")], fR = [(0, fP.d)("_markAllSubMeshesAsFresnelAndMiscDirty")], sR = [(0, fP.o)("reflectionFresnelParameters")], SR = [(0, fP.d)("_markAllSubMeshesAsFresnelDirty")], GR = [(0, fP.o)("refractionFresnelParameters")], lR = [(0, fP.d)("_markAllSubMeshesAsFresnelDirty")], wR = [(0, fP.o)("emissiveFresnelParameters")], IR = [(0, fP.d)("_markAllSubMeshesAsFresnelDirty")], gR = [(0, fP.F)("useReflectionFresnelFromSpecular")], jR = [(0, fP.d)("_markAllSubMeshesAsFresnelDirty")], vR = [(0, fP.F)("useGlossinessFromSpecularMapAlpha")], yR = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], zR = [(0, fP.F)("maxSimultaneousLights")], pR = [(0, fP.d)("_markAllSubMeshesAsLightsDirty")], xR = [(0, fP.F)("invertNormalMapX")], LR = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], HR = [(0, fP.F)("invertNormalMapY")], ZR = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], nR = [(0, fP.F)("twoSidedLighting")], DR = [(0, fP.d)("_markAllSubMeshesAsTexturesDirty")], TR = [(0, fP.F)("applyDecalMapAfterDetailMap")], hR = [(0, fP.d)("_markAllSubMeshesAsMiscDirty")], (0, AP.j)(PP, null, sJ, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "diffuseTexture" in PP,
              get: PP => PP.diffuseTexture,
              set: (PP, JP) => {
                PP.diffuseTexture = JP
              }
            },
            metadata: JP
          }, WR, mR), (0, AP.j)(PP, null, GJ, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "ambientTexture" in PP,
              get: PP => PP.ambientTexture,
              set: (PP, JP) => {
                PP.ambientTexture = JP
              }
            },
            metadata: JP
          }, XR, oR), (0, AP.j)(PP, null, wJ, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "opacityTexture" in PP,
              get: PP => PP.opacityTexture,
              set: (PP, JP) => {
                PP.opacityTexture = JP
              }
            },
            metadata: JP
          }, FR, kR), (0, AP.j)(PP, null, gJ, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "reflectionTexture" in PP,
              get: PP => PP.reflectionTexture,
              set: (PP, JP) => {
                PP.reflectionTexture = JP
              }
            },
            metadata: JP
          }, dR, KR), (0, AP.j)(PP, null, vJ, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "emissiveTexture" in PP,
              get: PP => PP.emissiveTexture,
              set: (PP, JP) => {
                PP.emissiveTexture = JP
              }
            },
            metadata: JP
          }, CR, MR), (0, AP.j)(PP, null, zJ, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "specularTexture" in PP,
              get: PP => PP.specularTexture,
              set: (PP, JP) => {
                PP.specularTexture = JP
              }
            },
            metadata: JP
          }, bR, VR), (0, AP.j)(PP, null, xJ, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "bumpTexture" in PP,
              get: PP => PP.bumpTexture,
              set: (PP, JP) => {
                PP.bumpTexture = JP
              }
            },
            metadata: JP
          }, PA, JA), (0, AP.j)(PP, null, HJ, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "lightmapTexture" in PP,
              get: PP => PP.lightmapTexture,
              set: (PP, JP) => {
                PP.lightmapTexture = JP
              }
            },
            metadata: JP
          }, fA, sA), (0, AP.j)(PP, null, nJ, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "refractionTexture" in PP,
              get: PP => PP.refractionTexture,
              set: (PP, JP) => {
                PP.refractionTexture = JP
              }
            },
            metadata: JP
          }, lA, wA), (0, AP.j)(PP, null, WJ, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "useAlphaFromDiffuseTexture" in PP,
              get: PP => PP.useAlphaFromDiffuseTexture,
              set: (PP, JP) => {
                PP.useAlphaFromDiffuseTexture = JP
              }
            },
            metadata: JP
          }, DA, TA), (0, AP.j)(PP, null, OJ, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: PP => "useEmissiveAsIllumination" in PP,
              get: PP => PP.useEmissiveAsIllumination,
              set: (PP, JP) => {
                PP.useEmissiveAsIllumination = JP
              }
            },
            metadata: JP
          }, YA, iA), (0, AP.j)(PP, null, XJ, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: PP => "linkEmissiveWithDiffuse" in PP,
              get: PP => PP.linkEmissiveWithDiffuse,
              set: (PP, JP) => {
                PP.linkEmissiveWithDiffuse = JP
              }
            },
            metadata: JP
          }, OA, rA), (0, AP.j)(PP, null, NJ, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: PP => "useSpecularOverAlpha" in PP,
              get: PP => PP.useSpecularOverAlpha,
              set: (PP, JP) => {
                PP.useSpecularOverAlpha = JP
              }
            },
            metadata: JP
          }, NA, cA), (0, AP.j)(PP, null, FJ, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: PP => "useReflectionOverAlpha" in PP,
              get: PP => PP.useReflectionOverAlpha,
              set: (PP, JP) => {
                PP.useReflectionOverAlpha = JP
              }
            },
            metadata: JP
          }, qA, eA), (0, AP.j)(PP, null, qJ, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: PP => "disableLighting" in PP,
              get: PP => PP.disableLighting,
              set: (PP, JP) => {
                PP.disableLighting = JP
              }
            },
            metadata: JP
          }, BA, QA), (0, AP.j)(PP, null, dJ, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: PP => "useObjectSpaceNormalMap" in PP,
              get: PP => PP.useObjectSpaceNormalMap,
              set: (PP, JP) => {
                PP.useObjectSpaceNormalMap = JP
              }
            },
            metadata: JP
          }, UA, tA), (0, AP.j)(PP, null, BJ, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: PP => "useParallax" in PP,
              get: PP => PP.useParallax,
              set: (PP, JP) => {
                PP.useParallax = JP
              }
            },
            metadata: JP
          }, EA, uA), (0, AP.j)(PP, null, CJ, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: PP => "useParallaxOcclusion" in PP,
              get: PP => PP.useParallaxOcclusion,
              set: (PP, JP) => {
                PP.useParallaxOcclusion = JP
              }
            },
            metadata: JP
          }, Rf, Af), (0, AP.j)(PP, null, tJ, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: PP => "roughness" in PP,
              get: PP => PP.roughness,
              set: (PP, JP) => {
                PP.roughness = JP
              }
            },
            metadata: JP
          }, lf, wf), (0, AP.j)(PP, null, PR, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: PP => "useLightmapAsShadowmap" in PP,
              get: PP => PP.useLightmapAsShadowmap,
              set: (PP, JP) => {
                PP.useLightmapAsShadowmap = JP
              }
            },
            metadata: JP
          }, Lf, Hf), (0, AP.j)(PP, null, RR, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: PP => "diffuseFresnelParameters" in PP,
              get: PP => PP.diffuseFresnelParameters,
              set: (PP, JP) => {
                PP.diffuseFresnelParameters = JP
              }
            },
            metadata: JP
          }, Df, Tf), (0, AP.j)(PP, null, fR, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: PP => "opacityFresnelParameters" in PP,
              get: PP => PP.opacityFresnelParameters,
              set: (PP, JP) => {
                PP.opacityFresnelParameters = JP
              }
            },
            metadata: JP
          }, Yf, Wf), (0, AP.j)(PP, null, SR, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: PP => "reflectionFresnelParameters" in PP,
              get: PP => PP.reflectionFresnelParameters,
              set: (PP, JP) => {
                PP.reflectionFresnelParameters = JP
              }
            },
            metadata: JP
          }, rf, Xf), (0, AP.j)(PP, null, lR, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: PP => "refractionFresnelParameters" in PP,
              get: PP => PP.refractionFresnelParameters,
              set: (PP, JP) => {
                PP.refractionFresnelParameters = JP
              }
            },
            metadata: JP
          }, Ff, kf), (0, AP.j)(PP, null, IR, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: PP => "emissiveFresnelParameters" in PP,
              get: PP => PP.emissiveFresnelParameters,
              set: (PP, JP) => {
                PP.emissiveFresnelParameters = JP
              }
            },
            metadata: JP
          }, df, Kf), (0, AP.j)(PP, null, jR, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: PP => "useReflectionFresnelFromSpecular" in PP,
              get: PP => PP.useReflectionFresnelFromSpecular,
              set: (PP, JP) => {
                PP.useReflectionFresnelFromSpecular = JP
              }
            },
            metadata: JP
          }, Cf, Mf), (0, AP.j)(PP, null, yR, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: PP => "useGlossinessFromSpecularMapAlpha" in PP,
              get: PP => PP.useGlossinessFromSpecularMapAlpha,
              set: (PP, JP) => {
                PP.useGlossinessFromSpecularMapAlpha = JP
              }
            },
            metadata: JP
          }, bf, Vf), (0, AP.j)(PP, null, pR, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: PP => "maxSimultaneousLights" in PP,
              get: PP => PP.maxSimultaneousLights,
              set: (PP, JP) => {
                PP.maxSimultaneousLights = JP
              }
            },
            metadata: JP
          }, Ps, Rs), (0, AP.j)(PP, null, LR, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: PP => "invertNormalMapX" in PP,
              get: PP => PP.invertNormalMapX,
              set: (PP, JP) => {
                PP.invertNormalMapX = JP
              }
            },
            metadata: JP
          }, ss, Ss), (0, AP.j)(PP, null, ZR, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: PP => "invertNormalMapY" in PP,
              get: PP => PP.invertNormalMapY,
              set: (PP, JP) => {
                PP.invertNormalMapY = JP
              }
            },
            metadata: JP
          }, ws, Is), (0, AP.j)(PP, null, DR, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: PP => "twoSidedLighting" in PP,
              get: PP => PP.twoSidedLighting,
              set: (PP, JP) => {
                PP.twoSidedLighting = JP
              }
            },
            metadata: JP
          }, ys, zs), (0, AP.j)(PP, null, hR, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: PP => "applyDecalMapAfterDetailMap" in PP,
              get: PP => PP.applyDecalMapAfterDetailMap,
              set: (PP, JP) => {
                PP.applyDecalMapAfterDetailMap = JP
              }
            },
            metadata: JP
          }, Ls, Hs), (0, AP.j)(null, null, fJ, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "_diffuseTexture" in PP,
              get: PP => PP._diffuseTexture,
              set: (PP, JP) => {
                PP._diffuseTexture = JP
              }
            },
            metadata: JP
          }, YR, iR), (0, AP.j)(null, null, SJ, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "_ambientTexture" in PP,
              get: PP => PP._ambientTexture,
              set: (PP, JP) => {
                PP._ambientTexture = JP
              }
            },
            metadata: JP
          }, OR, rR), (0, AP.j)(null, null, lJ, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "_opacityTexture" in PP,
              get: PP => PP._opacityTexture,
              set: (PP, JP) => {
                PP._opacityTexture = JP
              }
            },
            metadata: JP
          }, NR, cR), (0, AP.j)(null, null, IJ, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "_reflectionTexture" in PP,
              get: PP => PP._reflectionTexture,
              set: (PP, JP) => {
                PP._reflectionTexture = JP
              }
            },
            metadata: JP
          }, qR, eR), (0, AP.j)(null, null, jJ, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "_emissiveTexture" in PP,
              get: PP => PP._emissiveTexture,
              set: (PP, JP) => {
                PP._emissiveTexture = JP
              }
            },
            metadata: JP
          }, BR, QR), (0, AP.j)(null, null, yJ, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "_specularTexture" in PP,
              get: PP => PP._specularTexture,
              set: (PP, JP) => {
                PP._specularTexture = JP
              }
            },
            metadata: JP
          }, UR, tR), (0, AP.j)(null, null, pJ, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "_bumpTexture" in PP,
              get: PP => PP._bumpTexture,
              set: (PP, JP) => {
                PP._bumpTexture = JP
              }
            },
            metadata: JP
          }, ER, uR), (0, AP.j)(null, null, LJ, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "_lightmapTexture" in PP,
              get: PP => PP._lightmapTexture,
              set: (PP, JP) => {
                PP._lightmapTexture = JP
              }
            },
            metadata: JP
          }, RA, AA), (0, AP.j)(null, null, ZJ, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "_refractionTexture" in PP,
              get: PP => PP._refractionTexture,
              set: (PP, JP) => {
                PP._refractionTexture = JP
              }
            },
            metadata: JP
          }, SA, GA), (0, AP.j)(null, null, DJ, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "ambientColor" in PP,
              get: PP => PP.ambientColor,
              set: (PP, JP) => {
                PP.ambientColor = JP
              }
            },
            metadata: JP
          }, IA, gA), (0, AP.j)(null, null, TJ, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "diffuseColor" in PP,
              get: PP => PP.diffuseColor,
              set: (PP, JP) => {
                PP.diffuseColor = JP
              }
            },
            metadata: JP
          }, jA, vA), (0, AP.j)(null, null, hJ, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "specularColor" in PP,
              get: PP => PP.specularColor,
              set: (PP, JP) => {
                PP.specularColor = JP
              }
            },
            metadata: JP
          }, yA, zA), (0, AP.j)(null, null, aJ, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "emissiveColor" in PP,
              get: PP => PP.emissiveColor,
              set: (PP, JP) => {
                PP.emissiveColor = JP
              }
            },
            metadata: JP
          }, pA, xA), (0, AP.j)(null, null, YJ, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: PP => "specularPower" in PP,
              get: PP => PP.specularPower,
              set: (PP, JP) => {
                PP.specularPower = JP
              }
            },
            metadata: JP
          }, LA, HA), (0, AP.j)(null, null, iJ, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "_useAlphaFromDiffuseTexture" in PP,
              get: PP => PP._useAlphaFromDiffuseTexture,
              set: (PP, JP) => {
                PP._useAlphaFromDiffuseTexture = JP
              }
            },
            metadata: JP
          }, ZA, nA), (0, AP.j)(null, null, mJ, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: PP => "_useEmissiveAsIllumination" in PP,
              get: PP => PP._useEmissiveAsIllumination,
              set: (PP, JP) => {
                PP._useEmissiveAsIllumination = JP
              }
            },
            metadata: JP
          }, hA, aA), (0, AP.j)(null, null, rJ, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: PP => "_linkEmissiveWithDiffuse" in PP,
              get: PP => PP._linkEmissiveWithDiffuse,
              set: (PP, JP) => {
                PP._linkEmissiveWithDiffuse = JP
              }
            },
            metadata: JP
          }, WA, mA), (0, AP.j)(null, null, oJ, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: PP => "_useSpecularOverAlpha" in PP,
              get: PP => PP._useSpecularOverAlpha,
              set: (PP, JP) => {
                PP._useSpecularOverAlpha = JP
              }
            },
            metadata: JP
          }, XA, oA), (0, AP.j)(null, null, cJ, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: PP => "_useReflectionOverAlpha" in PP,
              get: PP => PP._useReflectionOverAlpha,
              set: (PP, JP) => {
                PP._useReflectionOverAlpha = JP
              }
            },
            metadata: JP
          }, FA, kA), (0, AP.j)(null, null, kJ, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: PP => "_disableLighting" in PP,
              get: PP => PP._disableLighting,
              set: (PP, JP) => {
                PP._disableLighting = JP
              }
            },
            metadata: JP
          }, dA, KA), (0, AP.j)(null, null, eJ, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: PP => "_useObjectSpaceNormalMap" in PP,
              get: PP => PP._useObjectSpaceNormalMap,
              set: (PP, JP) => {
                PP._useObjectSpaceNormalMap = JP
              }
            },
            metadata: JP
          }, CA, MA), (0, AP.j)(null, null, KJ, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: PP => "_useParallax" in PP,
              get: PP => PP._useParallax,
              set: (PP, JP) => {
                PP._useParallax = JP
              }
            },
            metadata: JP
          }, bA, VA), (0, AP.j)(null, null, QJ, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: PP => "_useParallaxOcclusion" in PP,
              get: PP => PP._useParallaxOcclusion,
              set: (PP, JP) => {
                PP._useParallaxOcclusion = JP
              }
            },
            metadata: JP
          }, Pf, Jf), (0, AP.j)(null, null, MJ, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: PP => "parallaxScaleBias" in PP,
              get: PP => PP.parallaxScaleBias,
              set: (PP, JP) => {
                PP.parallaxScaleBias = JP
              }
            },
            metadata: JP
          }, ff, sf), (0, AP.j)(null, null, UJ, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: PP => "_roughness" in PP,
              get: PP => PP._roughness,
              set: (PP, JP) => {
                PP._roughness = JP
              }
            },
            metadata: JP
          }, Sf, Gf), (0, AP.j)(null, null, bJ, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: PP => "indexOfRefraction" in PP,
              get: PP => PP.indexOfRefraction,
              set: (PP, JP) => {
                PP.indexOfRefraction = JP
              }
            },
            metadata: JP
          }, If, gf), (0, AP.j)(null, null, VJ, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: PP => "invertRefractionY" in PP,
              get: PP => PP.invertRefractionY,
              set: (PP, JP) => {
                PP.invertRefractionY = JP
              }
            },
            metadata: JP
          }, jf, vf), (0, AP.j)(null, null, EJ, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: PP => "alphaCutOff" in PP,
              get: PP => PP.alphaCutOff,
              set: (PP, JP) => {
                PP.alphaCutOff = JP
              }
            },
            metadata: JP
          }, yf, zf), (0, AP.j)(null, null, uJ, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: PP => "_useLightmapAsShadowmap" in PP,
              get: PP => PP._useLightmapAsShadowmap,
              set: (PP, JP) => {
                PP._useLightmapAsShadowmap = JP
              }
            },
            metadata: JP
          }, pf, xf), (0, AP.j)(null, null, JR, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: PP => "_diffuseFresnelParameters" in PP,
              get: PP => PP._diffuseFresnelParameters,
              set: (PP, JP) => {
                PP._diffuseFresnelParameters = JP
              }
            },
            metadata: JP
          }, Zf, nf), (0, AP.j)(null, null, AR, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: PP => "_opacityFresnelParameters" in PP,
              get: PP => PP._opacityFresnelParameters,
              set: (PP, JP) => {
                PP._opacityFresnelParameters = JP
              }
            },
            metadata: JP
          }, hf, af), (0, AP.j)(null, null, sR, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: PP => "_reflectionFresnelParameters" in PP,
              get: PP => PP._reflectionFresnelParameters,
              set: (PP, JP) => {
                PP._reflectionFresnelParameters = JP
              }
            },
            metadata: JP
          }, mf, Of), (0, AP.j)(null, null, GR, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: PP => "_refractionFresnelParameters" in PP,
              get: PP => PP._refractionFresnelParameters,
              set: (PP, JP) => {
                PP._refractionFresnelParameters = JP
              }
            },
            metadata: JP
          }, of, Nf), (0, AP.j)(null, null, wR, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: PP => "_emissiveFresnelParameters" in PP,
              get: PP => PP._emissiveFresnelParameters,
              set: (PP, JP) => {
                PP._emissiveFresnelParameters = JP
              }
            },
            metadata: JP
          }, qf, ef), (0, AP.j)(null, null, gR, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: PP => "_useReflectionFresnelFromSpecular" in PP,
              get: PP => PP._useReflectionFresnelFromSpecular,
              set: (PP, JP) => {
                PP._useReflectionFresnelFromSpecular = JP
              }
            },
            metadata: JP
          }, Bf, Qf), (0, AP.j)(null, null, vR, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: PP => "_useGlossinessFromSpecularMapAlpha" in PP,
              get: PP => PP._useGlossinessFromSpecularMapAlpha,
              set: (PP, JP) => {
                PP._useGlossinessFromSpecularMapAlpha = JP
              }
            },
            metadata: JP
          }, Uf, tf), (0, AP.j)(null, null, zR, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: PP => "_maxSimultaneousLights" in PP,
              get: PP => PP._maxSimultaneousLights,
              set: (PP, JP) => {
                PP._maxSimultaneousLights = JP
              }
            },
            metadata: JP
          }, Ef, uf), (0, AP.j)(null, null, xR, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: PP => "_invertNormalMapX" in PP,
              get: PP => PP._invertNormalMapX,
              set: (PP, JP) => {
                PP._invertNormalMapX = JP
              }
            },
            metadata: JP
          }, As, fs), (0, AP.j)(null, null, HR, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: PP => "_invertNormalMapY" in PP,
              get: PP => PP._invertNormalMapY,
              set: (PP, JP) => {
                PP._invertNormalMapY = JP
              }
            },
            metadata: JP
          }, Gs, ls), (0, AP.j)(null, null, nR, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: PP => "_twoSidedLighting" in PP,
              get: PP => PP._twoSidedLighting,
              set: (PP, JP) => {
                PP._twoSidedLighting = JP
              }
            },
            metadata: JP
          }, gs, vs), (0, AP.j)(null, null, TR, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: PP => "_applyDecalMapAfterDetailMap" in PP,
              get: PP => PP._applyDecalMapAfterDetailMap,
              set: (PP, JP) => {
                PP._applyDecalMapAfterDetailMap = JP
              }
            },
            metadata: JP
          }, ps, xs), JP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: JP
          })
        })(), PP.ForceGLSL = !1, PP._ShaderLoader = new DP.b((() => [Promise.all([RP.e(679), RP.e(678)]).then((() => RP(57931))), Promise.all([RP.e(684), RP.e(680), RP.e(693), RP.e(683)]).then((() => RP(58136)))]), (() => [Promise.all([RP.e(700), RP.e(695)]).then((() => RP(58287))), Promise.all([RP.e(701), RP.e(711), RP.e(697)]).then((() => RP(58450)))])), PP
      })(),
      NP = !1;

    function cP() {
      NP || (NP = !0, (0, gP.h)(), (0, iP.f)("BABYLON.StandardMaterial", oP), SP.f.DefaultMaterialFactory = PP => new oP("default material", PP))
    }
    Object.getOwnPropertyDescriptor(oP.prototype, "decalMap") || Object.defineProperty(oP.prototype, "decalMap", (0, WP.h)("StandardMaterial", "decalMap"))
  },
  44935: (PP, JP, RP) => {
    function AP(PP) {
      return class extends PP {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    RP.d(JP, {
      e: () => AP
    })
  },
  44924: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    class AP {
      constructor(PP, JP) {
        this._webGL = {
          load: PP,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: JP,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(PP) {
        const JP = 1 === PP ? this._webGPU : this._webGL;
        return JP.loaded ? void 0 : async () => {
          await this._loadAsync(JP)
        }
      }
      async _loadAsync(PP) {
        if (PP.loaded) return;
        let JP = PP.loadPromise;
        const RP = null === JP;
        RP && (JP = Promise.all(PP.load()), PP.loadPromise = JP);
        let AP = !1;
        try {
          await JP, AP = !0
        } finally {
          RP && this._completeLoad(PP, AP)
        }
      }
      _completeLoad(PP, JP) {
        PP.loaded = JP, PP.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);