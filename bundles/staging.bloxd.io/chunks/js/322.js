export const id = 322;
export const ids = [322];
export const modules = {
  43852: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(43471);

    function sF(FF) {
      return class extends FF {
        constructor() {
          super(...arguments);
          const FF = new.target;
          if (!FF[Symbol.metadata]) {
            const cF = Object.getPrototypeOf(FF)?.[Symbol.metadata];
            FF[Symbol.metadata] = cF ? Object.create(cF) : {}
          }
          const cF = (0, KF.b)(FF[Symbol.metadata]);
          cF._imageProcessingConfiguration || (cF._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(FF) {
          this._attachImageProcessingConfiguration(FF), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(FF) {
          FF !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !FF && this.vN ? this._imageProcessingConfiguration = this.vN().imageProcessingConfiguration : FF && (this._imageProcessingConfiguration = FF), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(FF) {
          this.imageProcessingConfiguration.colorCurvesEnabled = FF
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(FF) {
          this.imageProcessingConfiguration.colorGradingEnabled = FF
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(FF) {
          this._imageProcessingConfiguration.toneMappingEnabled = FF
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(FF) {
          this._imageProcessingConfiguration.exposure = FF
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(FF) {
          this._imageProcessingConfiguration.contrast = FF
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(FF) {
          this._imageProcessingConfiguration.colorGradingTexture = FF
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(FF) {
          this._imageProcessingConfiguration.colorCurves = FF
        }
      }
    }
  },
  43740: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      e: () => sF
    });
    var KF = IF(43749);

    function sF(FF) {
      return class extends FF {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class AF extends KF.b {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  43820: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF
    });
    var KF = IF(43459),
      sF = IF(43757),
      AF = IF(43467),
      uF = IF(43809),
      iF = IF(43749),
      bF = IF(43824),
      oF = IF(43798);
    class rF extends iF.b {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let GF = (() => {
      var FF, cF, IF, iF;
      let GF, kF, QF, YF, zF, BF, JF = bF.b,
        SF = [],
        VF = [],
        tF = [],
        RF = [],
        pF = [],
        fF = [],
        MF = [],
        eF = [],
        DF = [],
        LF = [],
        CF = [],
        xF = [];
      return FF = class extends JF {
        get texture() {
          return (0, KF.b)(this, cF, "f")
        }
        set texture(FF) {
          (0, KF.e)(this, cF, FF, "f")
        }
        get normalBlendMethod() {
          return (0, KF.b)(this, IF, "f")
        }
        set normalBlendMethod(FF) {
          (0, KF.e)(this, IF, FF, "f")
        }
        get isEnabled() {
          return (0, KF.b)(this, iF, "f")
        }
        set isEnabled(FF) {
          (0, KF.e)(this, iF, FF, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(FF) {
          let AF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(FF, "DetailMap", 140, new rF, AF), this._texture = null, cF.set(this, (0, KF.h)(this, SF, void 0)), this.diffuseBlendLevel = ((0, KF.h)(this, VF), (0, KF.h)(this, tF, 1)), this.roughnessBlendLevel = ((0, KF.h)(this, RF), (0, KF.h)(this, pF, 1)), this.bumpLevel = ((0, KF.h)(this, fF), (0, KF.h)(this, MF, 1)), this._normalBlendMethod = ((0, KF.h)(this, eF), sF.c.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), IF.set(this, (0, KF.h)(this, DF, void 0)), this._isEnabled = ((0, KF.h)(this, LF), !1), iF.set(this, (0, KF.h)(this, CF, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, KF.h)(this, xF), this._internalMarkAllSubMeshesAsTexturesDirty = FF._dirtyCallbacks[1]
        }
        isReadyForSubMesh(FF, cF, IF) {
          return !this._isEnabled || !(FF._areTexturesDirty && cF.texturesEnabled && IF.getCaps().standardDerivatives && this._texture && uF.e.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(FF, cF) {
          if (this._isEnabled) {
            FF.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const IF = cF.gY();
            FF._areTexturesDirty && (IF.getCaps().standardDerivatives && this._texture && uF.e.DetailTextureEnabled && this._isEnabled ? ((0, oF.ib)(this._texture, FF, "DETAIL"), FF.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : FF.DETAIL = !1)
          } else FF.DETAIL = !1
        }
        bindForSubMesh(FF, cF) {
          if (!this._isEnabled) return;
          const IF = this._material.isFrozen;
          FF.useUbo && IF && FF.isSync || this._texture && uF.e.DetailTextureEnabled && (FF.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, oF.E)(this._texture, FF, "detail")), cF.texturesEnabled && this._texture && uF.e.DetailTextureEnabled && FF.setTexture("detailSampler", this._texture)
        }
        hasTexture(FF) {
          return this._texture === FF
        }
        getActiveTextures(FF) {
          this._texture && FF.push(this._texture)
        }
        getAnimatables(FF) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && FF.push(this._texture)
        }
        dispose(FF) {
          FF && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(FF) {
          FF.push("detailSampler")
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
      }, cF = new WeakMap, IF = new WeakMap, iF = new WeakMap, (() => {
        const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(JF[Symbol.metadata] ?? null) : void 0;
        GF = [(0, AF.A)("detailTexture"), (0, AF.d)("_markAllSubMeshesAsTexturesDirty")], kF = [(0, AF.K)()], QF = [(0, AF.K)()], YF = [(0, AF.K)()], zF = [(0, AF.K)(), (0, AF.d)("_markAllSubMeshesAsTexturesDirty")], BF = [(0, AF.K)(), (0, AF.d)("_markAllSubMeshesAsTexturesDirty")], (0, KF.f)(FF, null, GF, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: FF => "texture" in FF,
            get: FF => FF.texture,
            set: (FF, cF) => {
              FF.texture = cF
            }
          },
          metadata: cF
        }, SF, VF), (0, KF.f)(FF, null, zF, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: FF => "normalBlendMethod" in FF,
            get: FF => FF.normalBlendMethod,
            set: (FF, cF) => {
              FF.normalBlendMethod = cF
            }
          },
          metadata: cF
        }, DF, LF), (0, KF.f)(FF, null, BF, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isEnabled" in FF,
            get: FF => FF.isEnabled,
            set: (FF, cF) => {
              FF.isEnabled = cF
            }
          },
          metadata: cF
        }, CF, xF), (0, KF.f)(null, null, kF, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: FF => "diffuseBlendLevel" in FF,
            get: FF => FF.diffuseBlendLevel,
            set: (FF, cF) => {
              FF.diffuseBlendLevel = cF
            }
          },
          metadata: cF
        }, tF, RF), (0, KF.f)(null, null, QF, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: FF => "roughnessBlendLevel" in FF,
            get: FF => FF.roughnessBlendLevel,
            set: (FF, cF) => {
              FF.roughnessBlendLevel = cF
            }
          },
          metadata: cF
        }, pF, fF), (0, KF.f)(null, null, YF, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: FF => "bumpLevel" in FF,
            get: FF => FF.bumpLevel,
            set: (FF, cF) => {
              FF.bumpLevel = cF
            }
          },
          metadata: cF
        }, MF, eF), cF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cF
        })
      })(), FF
    })()
  },
  43749: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    class KF {
      constructor(FF) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = FF, FF)
          for (const cF in FF) Object.prototype.hasOwnProperty.call(FF, cF) && this._setDefaultValue(cF)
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
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || FF, this._isDirty = !0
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
        for (const FF of Object.keys(this)) "_" !== FF[0] && this._keys.push(FF);
        if (this._externalProperties)
          for (const FF in this._externalProperties) - 1 === this._keys.indexOf(FF) && this._keys.push(FF)
      }
      isEqual(FF) {
        if (this._keys.length !== FF._keys.length) return !1;
        for (let cF = 0; cF < this._keys.length; cF++) {
          const IF = this._keys[cF];
          if (this[IF] !== FF[IF]) return !1
        }
        return !0
      }
      cloneTo(FF) {
        this._keys.length !== FF._keys.length && (FF._keys = this._keys.slice(0));
        for (let cF = 0; cF < this._keys.length; cF++) {
          const IF = this._keys[cF];
          FF[IF] = this[IF]
        }
      }
      reset() {
        for (const FF of this._keys) this._setDefaultValue(FF)
      }
      _setDefaultValue(FF) {
        const cF = this._externalProperties?.[FF]?.type ?? typeof this[FF],
          IF = this._externalProperties?.[FF]?.default;
        switch (cF) {
          case "number":
            this[FF] = IF ?? 0;
            break;
          case "string":
            this[FF] = IF ?? "";
            break;
          default:
            this[FF] = IF ?? !1
        }
      }
      toString() {
        let FF = "";
        for (let cF = 0; cF < this._keys.length; cF++) {
          const IF = this._keys[cF],
            KF = this[IF];
          switch (typeof KF) {
            case "number":
            case "string":
              FF += "#define " + IF + " " + KF + "\n";
              break;
            default:
              KF && (FF += "#define " + IF + "\n")
          }
        }
        return FF
      }
    }
  },
  43842: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => uF,
      l: () => AF
    });
    var KF, sF = IF(40071);

    function AF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const KF = cF(FF);
      if (!Number.isInteger(KF) || KF < 0 || KF > IF) throw new Error(`Invalid geometry object ID ${KF} for mesh "${FF.name}". Object IDs must be integers between 0 and 0x${IF.toString(16).toUpperCase()}.`);
      return KF
    }

    function uF(FF, cF) {
      const IF = cF(FF);
      if (!Number.isInteger(IF) || IF < 0 || IF > 255 || 0 !== IF && 0 === (63 & IF)) throw new Error(`Invalid geometry mesh-blending tag ${IF} for mesh "${FF.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return IF
    }! function(FF) {
      FF[FF.Zero = 0] = "Zero", FF[FF.One = 1] = "One", FF[FF.MaxViewZ = 2] = "MaxViewZ", FF[FF.NoClear = 3] = "NoClear"
    }(KF || (KF = {}));
    class iF {
      static CreateConfiguration(FF) {
        return iF._Configurations[FF] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: sF.e.Zero(),
          currentViewProjection: sF.e.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, iF._Configurations[FF]
      }
      static DeleteConfiguration(FF) {
        delete iF._Configurations[FF]
      }
      static GetConfiguration(FF) {
        return iF._Configurations[FF]
      }
      static _PrepareConfiguration(FF, cF, IF) {
        const KF = iF._Configurations[FF];
        KF._attachments = cF, KF._colorAttachments = IF, KF._mrtCount = cF.length;
        let sF = "#define PREPASS\n";
        for (const AF of iF.GeometryTextureDescriptions) {
          const FF = KF.defines[AF.defineIndex];
          void 0 !== FF && (sF += `#define ${AF.define}\n#define ${AF.defineIndex} ${FF}\n`)
        }
        KF.objectIdIsRedFormat && (sF += "#define PREPASS_OBJECT_ID_R8\n"), KF._defines = sF + `#define SCENE_MRT_COUNT ${cF.length}\n`
      }
      static _PrepareStringDefines(FF, cF) {
        const IF = iF._Configurations[FF];
        return !!IF?._defines && (cF.push(IF._defines), !0)
      }
      static _BindAttachmentsForEffect(FF, cF) {
        const IF = iF._Configurations[FF.currentRenderPassId];
        return !IF?._attachments || (FF.bindAttachments(cF._multiTarget ? IF._attachments : IF._colorAttachments), cF._multiTarget || void 0 !== IF.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(FF) {
        const cF = iF._Configurations[FF.currentRenderPassId];
        cF?._colorAttachments && FF.bindAttachments(cF._colorAttachments)
      }
      static _BindColorAttachments(FF) {
        const cF = iF._Configurations[FF.currentRenderPassId];
        return !cF?._colorAttachments || (FF.bindAttachments(cF._colorAttachments), void 0 !== cF.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(FF) {
        const cF = iF._Configurations[FF.currentRenderPassId];
        return !cF?._colorAttachments || void 0 !== cF.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(FF, cF) {
        const IF = iF._Configurations[FF.currentRenderPassId];
        if (!IF) return;
        const KF = FF.getAlphaMode(),
          sF = void 0 === IF.defines.PREPASS_COLOR_INDEX || 2 === KF || 1 === KF || 17 === KF;
        cF.setFloat("geometryZeroAlphaDiscard", sF ? 1 : 0)
      }
      static AddUniformsAndSamplers(FF, cF) {
        FF.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(FF, cF) {
        for (const IF of cF)
          if (IF.dL)
            for (const cF of IF.dL) cF._removeDrawWrapper(FF)
      }
      static PrepareDefines(FF, cF, IF) {
        if (!IF._arePrePassDirty) return;
        const KF = iF._Configurations[FF];
        if (!KF) return;
        IF.PREPASS = !0;
        let sF = 0;
        for (let AF = 0; AF < iF.GeometryTextureDescriptions.length; AF++) {
          const FF = iF.GeometryTextureDescriptions[AF],
            cF = FF.define,
            uF = FF.defineIndex,
            bF = KF.defines[uF];
          void 0 !== bF ? (IF[cF] = !0, IF[uF] = bF, sF++) : (IF[cF] = !1, delete IF[uF])
        }
        IF.PREPASS_OBJECT_ID_R8 = KF.objectIdIsRedFormat, IF.SCENE_MRT_COUNT = KF._mrtCount ?? sF, IF.BONES_VELOCITY_ENABLED = cF.useBones && cF.computeBonesUsingShaders && cF.skeleton && !cF.skeleton.isUsingTextureForMatrices && -1 === KF.excludedSkinnedMesh.indexOf(cF)
      }
      static Bind(FF, cF, IF, KF, sF) {
        const bF = iF._Configurations[FF];
        if (!bF) return;
        const oF = IF.vN(),
          rF = oF.gY();
        if (bF.reverseCulling && rF.setStateCullFaceType(oF._mirroredCameraPosition ? sF.cullBackFaces : !sF.cullBackFaces), void 0 !== bF.defines.PREPASS_OBJECT_ID_INDEX) {
          const FF = bF.objectIdIsRedFormat ? 255 : 16777215;
          let KF = IF.uniqueId;
          if (bF.objectIdProvider) KF = AF(IF, bF.objectIdProvider, FF);
          else if (KF > FF) throw new Error(`Invalid geometry object ID ${KF} for mesh "${IF.name}". Object IDs must be integers between 0 and 0x${FF.toString(16).toUpperCase()}.`);
          cF.setFloat("objectId", KF)
        }
        if (void 0 !== bF.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const FF = bF.meshBlendTagProvider ? uF(IF, bF.meshBlendTagProvider) : IF.meshBlendingTag;
          cF.setInt("meshBlendTag", FF)
        }
        if (void 0 !== bF.defines.PREPASS_VELOCITY_INDEX || void 0 !== bF.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const FF = bF._currentWorldMatrices ?? (bF._currentWorldMatrices = {}),
            sF = bF._worldMatrixFrameIds ?? (bF._worldMatrixFrameIds = {});
          if (FF[IF.uniqueId] || (FF[IF.uniqueId] = KF.clone(), bF.previousWorldMatrices[IF.uniqueId] = KF.clone()), sF[IF.uniqueId] !== rF.frameId && (bF.previousWorldMatrices[IF.uniqueId].vy(FF[IF.uniqueId]), sF[IF.uniqueId] = rF.frameId), FF[IF.uniqueId].vy(KF), -1 === bF.lastUpdateFrameId ? (bF.lastUpdateFrameId = rF.frameId, bF.previousViewProjection.vy(oF.getTransformMatrix()), bF.currentViewProjection.vy(oF.getTransformMatrix())) : bF.currentViewProjection.updateFlag !== oF.getTransformMatrix().updateFlag ? (bF.lastUpdateFrameId = rF.frameId, bF.previousViewProjection.vy(bF.currentViewProjection), bF.currentViewProjection.vy(oF.getTransformMatrix())) : bF.lastUpdateFrameId !== rF.frameId && (bF.lastUpdateFrameId = rF.frameId, bF.previousViewProjection.vy(bF.currentViewProjection)), cF.setMatrix("previousWorld", bF.previousWorldMatrices[IF.uniqueId]), cF.setMatrix("previousViewProjection", bF.previousViewProjection), IF.useBones && IF.computeBonesUsingShaders && IF.skeleton) {
            const FF = IF.skeleton;
            if (!FF.isUsingTextureForMatrices || -1 === cF.getUniformIndex("boneTextureInfo")) {
              const KF = FF.getTransformMatrices(IF);
              KF && (bF.previousBones[IF.uniqueId] || (bF.previousBones[IF.uniqueId] = KF.slice()), cF.setMatrices("mPreviousBones", bF.previousBones[IF.uniqueId]), bF.previousBones[IF.uniqueId].set(KF))
            }
          }
        }
      }
    }
    iF.GeometryTextureDescriptions = [{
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
    }], iF._Configurations = {}
  },
  43824: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => kF,
      d: () => YF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(43353),
      uF = IF(43316);
    const iF = new RegExp("^([gimus]+)!");
    class bF {
      constructor(FF) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = FF, this._scene = FF.vN(), this._engine = this._scene.gY()
      }
      _addPlugin(FF) {
        for (let KF = 0; KF < this._plugins.length; ++KF)
          if (this._plugins[KF].name === FF.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !FF.isCompatible(this._material.shaderLanguage)) throw `The plugin "${FF.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const cF = FF.getClassName();
        bF._MaterialPluginClassToMainDefine[cF] || (bF._MaterialPluginClassToMainDefine[cF] = "MATERIALPLUGIN_" + ++bF._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (FF, cF) => this._handlePluginEvent(FF, cF), this._plugins.push(FF), this._plugins.sort(((FF, cF) => FF.priority - cF.priority)), this._codeInjectionPoints = {};
        const IF = {};
        IF[bF._MaterialPluginClassToMainDefine[cF]] = {
          type: "boolean",
          default: !0
        };
        for (const KF of this._plugins) KF.collectDefines(IF), this._collectPointNames("vertex", KF.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", KF.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = IF, !0
      }
      _activatePlugin(FF) {
        -1 === this._activePlugins.indexOf(FF) && (this._activePlugins.push(FF), this._activePlugins.sort(((FF, cF) => FF.priority - cF.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), FF.registerForExtraEvents && (this._activePluginsForExtraEvents.push(FF), this._activePluginsForExtraEvents.sort(((FF, cF) => FF.priority - cF.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(FF) {
        for (let cF = 0; cF < this._plugins.length; ++cF)
          if (this._plugins[cF].name === FF) return this._plugins[cF];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(FF) {
        let cF = !0;
        for (const IF of this._activePlugins) cF = cF && IF.isReadyForSubMesh(FF.defines, this._scene, this._engine, FF.subMesh);
        FF.isReadyForSubMesh = cF
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(FF) {
        for (const cF of this._activePlugins) cF.prepareDefinesBeforeAttributes(FF.defines, this._scene, FF.mesh)
      }
      _handlePluginEventPrepareDefines(FF) {
        for (const cF of this._activePlugins) cF.prepareDefines(FF.defines, this._scene, FF.mesh)
      }
      _handlePluginEventHardBindForSubMesh(FF) {
        for (const cF of this._activePluginsForExtraEvents) cF.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, FF.subMesh)
      }
      _handlePluginEventBindForSubMesh(FF) {
        for (const cF of this._activePlugins) cF.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, FF.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(FF) {
        let cF = !1;
        for (const IF of this._activePluginsForExtraEvents)
          if (cF = IF.hasRenderTargetTextures(), cF) break;
        FF.hasRenderTargetTextures = cF
      }
      _handlePluginEventFillRenderTargetTextures(FF) {
        for (const cF of this._activePluginsForExtraEvents) cF.fillRenderTargetTextures(FF.renderTargets)
      }
      _handlePluginEvent(FF, cF) {
        switch (FF) {
          case 512: {
            const FF = cF;
            for (const cF of this._activePlugins) cF.getActiveTextures(FF.activeTextures);
            break
          }
          case 256: {
            const FF = cF;
            for (const cF of this._activePlugins) cF.getAnimatables(FF.animatables);
            break
          }
          case 1024: {
            const FF = cF;
            let IF = !1;
            for (const cF of this._activePlugins)
              if (IF = cF.hasTexture(FF.texture), IF) break;
            FF.hasTexture = IF;
            break
          }
          case 2: {
            const FF = cF;
            for (const cF of this._plugins) cF.dispose(FF.forceDisposeTextures);
            break
          }
          case 4:
            cF.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const FF = cF;
            for (const cF of this._activePlugins) FF.fallbackRank = cF.addFallbacks(FF.defines, FF.fallbacks, FF.fallbackRank), cF.getAttributes(FF.attributes, this._scene, FF.mesh);
            this._uniformList.length > 0 && FF.uniforms.push(...this._uniformList), this._samplerList.length > 0 && FF.samplers.push(...this._samplerList), this._uboList.length > 0 && FF.uniformBuffersNames.push(...this._uboList), FF.customCode = this._injectCustomCode(FF, FF.customCode);
            break
          }
          case 8: {
            const FF = cF;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const IF = 1 === this._material.shaderLanguage;
            for (const cF of this._plugins) {
              const KF = cF.getUniforms(this._material.shaderLanguage);
              if (KF) {
                if (KF.ubo)
                  for (const cF of KF.ubo) {
                    if (cF.size && cF.type) {
                      const KF = cF.arraySize ?? 0;
                      if (FF.ubo.addUniform(cF.name, cF.size, KF), IF) {
                        let FF;
                        switch (cF.type) {
                          case "mat4":
                            FF = "mat4x4f";
                            break;
                          case "float":
                            FF = "f32";
                            break;
                          default:
                            FF = `${cF.type}f`
                        }
                        this._uboDeclaration += KF > 0 ? `uniform ${cF.name}: array<${FF}, ${KF}>;\n` : `uniform ${cF.name}: ${FF};\n`
                      } else this._uboDeclaration += `${cF.type} ${cF.name}${KF>0?`[${KF}]`:""};\n`
                    }
                    this._uniformList.push(cF.name)
                  }
                KF.vertex && (this._vertexDeclaration += KF.vertex + "\n"), KF.fragment && (this._fragmentDeclaration += KF.fragment + "\n"), KF.externalUniforms && this._uniformList.push(...KF.externalUniforms)
              }
              cF.getSamplers(this._samplerList), cF.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(FF, cF) {
        if (cF)
          for (const IF in cF) this._codeInjectionPoints[FF] || (this._codeInjectionPoints[FF] = {}), this._codeInjectionPoints[FF][IF] = !0
      }
      _injectCustomCode(FF, cF) {
        return (IF, KF) => {
          cF && (KF = cF(IF, KF)), this._uboDeclaration && (KF = KF.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (KF = KF.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (KF = KF.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const sF = this._codeInjectionPoints?.[IF];
          if (!sF) return KF;
          let bF = null;
          for (let cF in sF) {
            let sF = "";
            for (const KF of this._activePlugins) {
              const iF = this._material.shaderLanguage;
              let oF = KF.getCustomCode(IF, iF)?.[cF];
              oF && (KF.resolveIncludes && (null === bF && (bF = {
                defines: [],
                indexParameters: FF.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: uF.e.GetShadersRepository(iF),
                includesShadersStore: uF.e.GetIncludesShadersStore(iF),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                RuF: this._engine.RuF,
                processCodeAfterIncludes: void 0
              }), bF.isFragment = "fragment" === IF, (0, AF.e)(oF, bF, (FF => oF = FF))), sF += oF + "\n")
            }
            if (sF.length > 0)
              if ("!" === cF.charAt(0)) {
                cF = cF.substring(1);
                let FF = "g";
                if ("!" === cF.charAt(0)) FF = "", cF = cF.substring(1);
                else {
                  const IF = iF.exec(cF);
                  IF && IF.length >= 2 && (FF = IF[1], cF = cF.substring(FF.length + 1))
                }
                FF.indexOf("g") < 0 && (FF += "g");
                const IF = new RegExp(cF, FF);
                let AF = IF.exec(KF);
                for (; null !== AF;) {
                  const {
                    index: FF
                  } = AF, cF = oF(sF, AF);
                  KF = KF.substring(0, FF) + cF + KF.substring(FF + AF[0].length), IF.lastIndex = FF + cF.length, AF = IF.exec(KF)
                }
              } else {
                const FF = "#define " + cF;
                KF = KF.replace(FF, "\n" + sF + "\n" + FF)
              }
          }
          return KF
        }
      }
    }
    bF._MaterialPluginClassToMainDefine = {}, bF._MaterialPluginCounter = 0;

    function oF(FF, cF) {
      return FF.replace(/\$(\d+)/g, ((FF, IF) => {
        const KF = Number(IF);
        return KF < cF.length ? cF[KF] : ""
      }))
    }
    var rF = IF(43481),
      GF = IF(40111);
    let kF = (() => {
        var FF;
        let cF, IF, AF, uF, iF = [],
          oF = [],
          GF = [],
          kF = [],
          QF = [],
          YF = [],
          zF = [],
          BF = [];
        return FF = class {
          isCompatible(FF) {
            return 0 === FF
          }
          _enable(FF) {
            FF && this._pluginManager._activatePlugin(this)
          }
          constructor(FF, cF, IF, sF) {
            let AF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              uF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              rF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, KF.h)(this, iF, void 0), this.priority = ((0, KF.h)(this, oF), (0, KF.h)(this, GF, 500)), this.resolveIncludes = ((0, KF.h)(this, kF), (0, KF.h)(this, QF, !1)), this.registerForExtraEvents = ((0, KF.h)(this, YF), (0, KF.h)(this, zF, !1)), this.doNotSerialize = ((0, KF.h)(this, BF), !1), this._material = FF, this.name = cF, this.priority = IF, this.resolveIncludes = rF, FF.pluginManager || (FF.pluginManager = new bF(FF), FF.Iw.add((() => {
              FF.pluginManager = void 0
            }))), this._pluginDefineNames = sF, this._pluginManager = FF.pluginManager, AF && this._pluginManager._addPlugin(this), uF && this._enable(!0), this.markAllDefinesAsDirty = FF._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(FF, cF, IF, KF) {
            return !0
          }
          hardBindForSubMesh(FF, cF, IF, KF) {}
          bindForSubMesh(FF, cF, IF, KF) {}
          dispose(FF) {}
          getCustomCode(FF) {
            return null
          }
          collectDefines(FF) {
            if (this._pluginDefineNames)
              for (const cF of Object.keys(this._pluginDefineNames)) {
                if ("_" === cF[0]) continue;
                const IF = typeof this._pluginDefineNames[cF];
                FF[cF] = {
                  type: "number" === IF ? "number" : "string" === IF ? "string" : "boolean" === IF ? "boolean" : "object",
                  default: this._pluginDefineNames[cF]
                }
              }
          }
          prepareDefinesBeforeAttributes(FF, cF, IF) {}
          prepareDefines(FF, cF, IF) {}
          hasTexture(FF) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(FF) {}
          getActiveTextures(FF) {}
          getAnimatables(FF) {}
          addFallbacks(FF, cF, IF) {
            return IF
          }
          getSamplers(FF) {}
          getAttributes(FF, cF, IF) {}
          getUniformBuffersNames(FF) {}
          getUniforms() {
            return {}
          }
          copyTo(FF) {
            rF.b.Clone((() => FF), this)
          }
          serialize() {
            return rF.b.Serialize(this)
          }
          parse(FF, cF, IF) {
            rF.b.Parse((() => this), FF, cF, IF)
          }
        }, (() => {
          const bF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cF = [(0, sF.K)()], IF = [(0, sF.K)()], AF = [(0, sF.K)()], uF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: FF => "name" in FF,
              get: FF => FF.name,
              set: (FF, cF) => {
                FF.name = cF
              }
            },
            metadata: bF
          }, iF, oF), (0, KF.f)(null, null, IF, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: FF => "priority" in FF,
              get: FF => FF.priority,
              set: (FF, cF) => {
                FF.priority = cF
              }
            },
            metadata: bF
          }, GF, kF), (0, KF.f)(null, null, AF, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: FF => "resolveIncludes" in FF,
              get: FF => FF.resolveIncludes,
              set: (FF, cF) => {
                FF.resolveIncludes = cF
              }
            },
            metadata: bF
          }, QF, YF), (0, KF.f)(null, null, uF, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: FF => "registerForExtraEvents" in FF,
              get: FF => FF.registerForExtraEvents,
              set: (FF, cF) => {
                FF.registerForExtraEvents = cF
              }
            },
            metadata: bF
          }, zF, BF), bF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bF
          })
        })(), FF
      })(),
      QF = !1;

    function YF() {
      QF || (QF = !0, (0, GF.i)("BABYLON.MaterialPluginBase", kF))
    }
  },
  43734: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    class KF {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(FF) {
        FF.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(FF) {}
      bindForSubMesh(FF, cF, IF, KF, sF) {
        if (cF.prePassRenderer && cF.prePassRenderer.enabled && cF.prePassRenderer.currentRTisSceneRT && (-1 !== cF.prePassRenderer.getIndex(2) || -1 !== cF.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[IF.uniqueId] || (this.previousWorldMatrices[IF.uniqueId] = KF.clone()), this.previousViewProjection || (this.previousViewProjection = cF.getTransformMatrix().clone(), this.currentViewProjection = cF.getTransformMatrix().clone());
          const sF = cF.gY();
          this.currentViewProjection.updateFlag !== cF.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = sF.frameId, this.previousViewProjection.vy(this.currentViewProjection), this.currentViewProjection.vy(cF.getTransformMatrix())) : this._lastUpdateFrameId !== sF.frameId && (this._lastUpdateFrameId = sF.frameId, this.previousViewProjection.vy(this.currentViewProjection)), FF.setMatrix("previousWorld", this.previousWorldMatrices[IF.uniqueId]), FF.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[IF.uniqueId] = KF.clone()
        }
      }
    }
  },
  43848: (FF, cF, IF) => {
    function KF(FF) {
      return class extends FF {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    IF.d(cF, {
      d: () => KF
    })
  },
  43718: (FF, cF, IF) => {
    IF.d(cF, {
      StandardMaterial: () => KF.f
    });
    var KF = IF(43725);
    (0, KF.c)()
  },
  43725: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => XF,
      f: () => TF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(43571),
      uF = IF(43549),
      iF = IF(40184),
      bF = IF(43592),
      oF = IF(43734),
      rF = IF(43740),
      GF = IF(43573),
      kF = IF(43757),
      QF = IF(43749),
      YF = IF(43813),
      zF = IF(43809),
      BF = IF(43815),
      JF = IF(43820),
      SF = IF(43805),
      VF = IF(43830),
      tF = IF(43798),
      RF = IF(43481),
      pF = IF(43837),
      fF = IF(43842),
      MF = IF(43844),
      eF = IF(43848),
      DF = IF(43852),
      LF = IF(40111),
      CF = IF(43351);
    const xF = {
      effect: null,
      subMesh: null
    };
    class aF extends((0, eF.d)((0, MF.e)(QF.b))) {}
    class qF extends((0, rF.e)(aF)) {
      constructor(FF) {
        super(FF), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class PF extends((0, DF.b)(YF.c)) {}
    let TF = (() => {
        var FF, cF, rF, QF, MF, eF, DF, LF, CF, aF, TF, dF, XF, yF, lF, HF, OF, UF, hF, mF, nF, ZF, jF, NF, wF, EF, gF, WF, vF, Fc, cc, Ic, Kc;
        let sc, Ac, uc, ic, bc, oc, rc, Gc, kc, Qc, Yc, zc, Bc, Jc, Sc, Vc, tc, Rc, pc, fc, Mc, ec, Dc, Lc, Cc, xc, ac, qc, Pc, Tc, dc, Xc, yc, lc, Hc, Oc, Uc, hc, mc, nc, Zc, jc, Nc, wc, Ec, gc, Wc, vc, FI, cI, II, KI, sI, AI, uI, iI, bI, oI, rI, GI, kI, QI, YI, zI, BI, JI, SI, VI, tI, RI, pI, fI, MI, eI = PF,
          DI = [],
          LI = [],
          CI = [],
          xI = [],
          aI = [],
          qI = [],
          PI = [],
          TI = [],
          dI = [],
          XI = [],
          yI = [],
          lI = [],
          HI = [],
          OI = [],
          UI = [],
          hI = [],
          mI = [],
          nI = [],
          ZI = [],
          jI = [],
          NI = [],
          wI = [],
          EI = [],
          gI = [],
          WI = [],
          vI = [],
          FK = [],
          cK = [],
          IK = [],
          KK = [],
          sK = [],
          AK = [],
          uK = [],
          iK = [],
          bK = [],
          oK = [],
          rK = [],
          GK = [],
          kK = [],
          QK = [],
          YK = [],
          zK = [],
          BK = [],
          JK = [],
          SK = [],
          VK = [],
          tK = [],
          RK = [],
          pK = [],
          fK = [],
          MK = [],
          eK = [],
          DK = [],
          LK = [],
          CK = [],
          xK = [],
          aK = [],
          qK = [],
          PK = [],
          TK = [],
          dK = [],
          XK = [],
          yK = [],
          lK = [],
          HK = [],
          OK = [],
          UK = [],
          hK = [],
          mK = [],
          nK = [],
          ZK = [],
          jK = [],
          NK = [],
          wK = [],
          EK = [],
          gK = [],
          WK = [],
          vK = [],
          Fs = [],
          cs = [],
          Is = [],
          Ks = [],
          ss = [],
          As = [],
          us = [],
          is = [],
          bs = [],
          os = [],
          rs = [],
          Gs = [],
          ks = [],
          Qs = [],
          Ys = [],
          zs = [],
          Bs = [],
          Ss = [],
          Vs = [],
          ts = [],
          Rs = [],
          ps = [],
          fs = [],
          Ms = [],
          es = [],
          Ds = [],
          Ls = [],
          Cs = [],
          xs = [],
          as = [],
          qs = [],
          Ps = [],
          Ts = [],
          ds = [],
          Xs = [],
          ys = [],
          ls = [],
          Hs = [],
          Os = [],
          Us = [],
          hs = [],
          ms = [],
          ns = [],
          Zs = [],
          Ns = [],
          ws = [],
          Es = [],
          gs = [],
          Ws = [],
          vs = [],
          FA = [],
          cA = [],
          IA = [],
          KA = [],
          sA = [],
          AA = [],
          uA = [],
          iA = [],
          bA = [],
          oA = [],
          rA = [],
          GA = [],
          kA = [],
          QA = [],
          YA = [],
          zA = [],
          BA = [],
          JA = [];
        return FF = class extends eI {
          get diffuseTexture() {
            return (0, KF.b)(this, cF, "f")
          }
          set diffuseTexture(FF) {
            (0, KF.e)(this, cF, FF, "f")
          }
          get ambientTexture() {
            return (0, KF.b)(this, rF, "f")
          }
          set ambientTexture(FF) {
            (0, KF.e)(this, rF, FF, "f")
          }
          get opacityTexture() {
            return (0, KF.b)(this, QF, "f")
          }
          set opacityTexture(FF) {
            (0, KF.e)(this, QF, FF, "f")
          }
          get reflectionTexture() {
            return (0, KF.b)(this, MF, "f")
          }
          set reflectionTexture(FF) {
            (0, KF.e)(this, MF, FF, "f")
          }
          get emissiveTexture() {
            return (0, KF.b)(this, eF, "f")
          }
          set emissiveTexture(FF) {
            (0, KF.e)(this, eF, FF, "f")
          }
          get specularTexture() {
            return (0, KF.b)(this, DF, "f")
          }
          set specularTexture(FF) {
            (0, KF.e)(this, DF, FF, "f")
          }
          get bumpTexture() {
            return (0, KF.b)(this, LF, "f")
          }
          set bumpTexture(FF) {
            (0, KF.e)(this, LF, FF, "f")
          }
          get lightmapTexture() {
            return (0, KF.b)(this, CF, "f")
          }
          set lightmapTexture(FF) {
            (0, KF.e)(this, CF, FF, "f")
          }
          get refractionTexture() {
            return (0, KF.b)(this, aF, "f")
          }
          set refractionTexture(FF) {
            (0, KF.e)(this, aF, FF, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, KF.b)(this, TF, "f")
          }
          set useAlphaFromDiffuseTexture(FF) {
            (0, KF.e)(this, TF, FF, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, KF.b)(this, dF, "f")
          }
          set useEmissiveAsIllumination(FF) {
            (0, KF.e)(this, dF, FF, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, KF.b)(this, XF, "f")
          }
          set linkEmissiveWithDiffuse(FF) {
            (0, KF.e)(this, XF, FF, "f")
          }
          get useSpecularOverAlpha() {
            return (0, KF.b)(this, yF, "f")
          }
          set useSpecularOverAlpha(FF) {
            (0, KF.e)(this, yF, FF, "f")
          }
          get useReflectionOverAlpha() {
            return (0, KF.b)(this, lF, "f")
          }
          set useReflectionOverAlpha(FF) {
            (0, KF.e)(this, lF, FF, "f")
          }
          get disableLighting() {
            return (0, KF.b)(this, HF, "f")
          }
          set disableLighting(FF) {
            (0, KF.e)(this, HF, FF, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, KF.b)(this, OF, "f")
          }
          set useObjectSpaceNormalMap(FF) {
            (0, KF.e)(this, OF, FF, "f")
          }
          get useParallax() {
            return (0, KF.b)(this, UF, "f")
          }
          set useParallax(FF) {
            (0, KF.e)(this, UF, FF, "f")
          }
          get useParallaxOcclusion() {
            return (0, KF.b)(this, hF, "f")
          }
          set useParallaxOcclusion(FF) {
            (0, KF.e)(this, hF, FF, "f")
          }
          get roughness() {
            return (0, KF.b)(this, mF, "f")
          }
          set roughness(FF) {
            (0, KF.e)(this, mF, FF, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, KF.b)(this, nF, "f")
          }
          set useLightmapAsShadowmap(FF) {
            (0, KF.e)(this, nF, FF, "f")
          }
          get diffuseFresnelParameters() {
            return (0, KF.b)(this, ZF, "f")
          }
          set diffuseFresnelParameters(FF) {
            (0, KF.e)(this, ZF, FF, "f")
          }
          get opacityFresnelParameters() {
            return (0, KF.b)(this, jF, "f")
          }
          set opacityFresnelParameters(FF) {
            (0, KF.e)(this, jF, FF, "f")
          }
          get reflectionFresnelParameters() {
            return (0, KF.b)(this, NF, "f")
          }
          set reflectionFresnelParameters(FF) {
            (0, KF.e)(this, NF, FF, "f")
          }
          get refractionFresnelParameters() {
            return (0, KF.b)(this, wF, "f")
          }
          set refractionFresnelParameters(FF) {
            (0, KF.e)(this, wF, FF, "f")
          }
          get emissiveFresnelParameters() {
            return (0, KF.b)(this, EF, "f")
          }
          set emissiveFresnelParameters(FF) {
            (0, KF.e)(this, EF, FF, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, KF.b)(this, gF, "f")
          }
          set useReflectionFresnelFromSpecular(FF) {
            (0, KF.e)(this, gF, FF, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, KF.b)(this, WF, "f")
          }
          set useGlossinessFromSpecularMapAlpha(FF) {
            (0, KF.e)(this, WF, FF, "f")
          }
          get maxSimultaneousLights() {
            return (0, KF.b)(this, vF, "f")
          }
          set maxSimultaneousLights(FF) {
            (0, KF.e)(this, vF, FF, "f")
          }
          get invertNormalMapX() {
            return (0, KF.b)(this, Fc, "f")
          }
          set invertNormalMapX(FF) {
            (0, KF.e)(this, Fc, FF, "f")
          }
          get invertNormalMapY() {
            return (0, KF.b)(this, cc, "f")
          }
          set invertNormalMapY(FF) {
            (0, KF.e)(this, cc, FF, "f")
          }
          get twoSidedLighting() {
            return (0, KF.b)(this, Ic, "f")
          }
          set twoSidedLighting(FF) {
            (0, KF.e)(this, Ic, FF, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, KF.b)(this, Kc, "f")
          }
          set applyDecalMapAfterDetailMap(FF) {
            (0, KF.e)(this, Kc, FF, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(IF, sF) {
            super(IF, sF, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || FF.ForceGLSL), this._diffuseTexture = (0, KF.h)(this, DI, null), cF.set(this, ((0, KF.h)(this, LI), (0, KF.h)(this, CI, void 0))), this._ambientTexture = ((0, KF.h)(this, xI), (0, KF.h)(this, aI, null)), rF.set(this, ((0, KF.h)(this, qI), (0, KF.h)(this, PI, void 0))), this._opacityTexture = ((0, KF.h)(this, TI), (0, KF.h)(this, dI, null)), QF.set(this, ((0, KF.h)(this, XI), (0, KF.h)(this, yI, void 0))), this._reflectionTexture = ((0, KF.h)(this, lI), (0, KF.h)(this, HI, null)), MF.set(this, ((0, KF.h)(this, OI), (0, KF.h)(this, UI, void 0))), this._emissiveTexture = ((0, KF.h)(this, hI), (0, KF.h)(this, mI, null)), eF.set(this, ((0, KF.h)(this, nI), (0, KF.h)(this, ZI, void 0))), this._specularTexture = ((0, KF.h)(this, jI), (0, KF.h)(this, NI, null)), DF.set(this, ((0, KF.h)(this, wI), (0, KF.h)(this, EI, void 0))), this._bumpTexture = ((0, KF.h)(this, gI), (0, KF.h)(this, WI, null)), LF.set(this, ((0, KF.h)(this, vI), (0, KF.h)(this, FK, void 0))), this._lightmapTexture = ((0, KF.h)(this, cK), (0, KF.h)(this, IK, null)), CF.set(this, ((0, KF.h)(this, KK), (0, KF.h)(this, sK, void 0))), this._refractionTexture = ((0, KF.h)(this, AK), (0, KF.h)(this, uK, null)), aF.set(this, ((0, KF.h)(this, iK), (0, KF.h)(this, bK, void 0))), this.ambientColor = ((0, KF.h)(this, oK), (0, KF.h)(this, rK, new iF.d(0, 0, 0))), this.diffuseColor = ((0, KF.h)(this, GK), (0, KF.h)(this, kK, new iF.d(1, 1, 1))), this.specularColor = ((0, KF.h)(this, QK), (0, KF.h)(this, YK, new iF.d(1, 1, 1))), this.emissiveColor = ((0, KF.h)(this, zK), (0, KF.h)(this, BK, new iF.d(0, 0, 0))), this.specularPower = ((0, KF.h)(this, JK), (0, KF.h)(this, SK, 64)), this._useAlphaFromDiffuseTexture = ((0, KF.h)(this, VK), (0, KF.h)(this, tK, !1)), TF.set(this, ((0, KF.h)(this, RK), (0, KF.h)(this, pK, void 0))), this._useEmissiveAsIllumination = ((0, KF.h)(this, fK), (0, KF.h)(this, MK, !1)), dF.set(this, ((0, KF.h)(this, eK), (0, KF.h)(this, DK, void 0))), this._linkEmissiveWithDiffuse = ((0, KF.h)(this, LK), (0, KF.h)(this, CK, !1)), XF.set(this, ((0, KF.h)(this, xK), (0, KF.h)(this, aK, void 0))), this._useSpecularOverAlpha = ((0, KF.h)(this, qK), (0, KF.h)(this, PK, !1)), yF.set(this, ((0, KF.h)(this, TK), (0, KF.h)(this, dK, void 0))), this._useReflectionOverAlpha = ((0, KF.h)(this, XK), (0, KF.h)(this, yK, !1)), lF.set(this, ((0, KF.h)(this, lK), (0, KF.h)(this, HK, void 0))), this._disableLighting = ((0, KF.h)(this, OK), (0, KF.h)(this, UK, !1)), HF.set(this, ((0, KF.h)(this, hK), (0, KF.h)(this, mK, void 0))), this._useObjectSpaceNormalMap = ((0, KF.h)(this, nK), (0, KF.h)(this, ZK, !1)), OF.set(this, ((0, KF.h)(this, jK), (0, KF.h)(this, NK, void 0))), this._useParallax = ((0, KF.h)(this, wK), (0, KF.h)(this, EK, !1)), UF.set(this, ((0, KF.h)(this, gK), (0, KF.h)(this, WK, void 0))), this._useParallaxOcclusion = ((0, KF.h)(this, vK), (0, KF.h)(this, Fs, !1)), hF.set(this, ((0, KF.h)(this, cs), (0, KF.h)(this, Is, void 0))), this.parallaxScaleBias = ((0, KF.h)(this, Ks), (0, KF.h)(this, ss, .05)), this._roughness = ((0, KF.h)(this, As), (0, KF.h)(this, us, 0)), mF.set(this, ((0, KF.h)(this, is), (0, KF.h)(this, bs, void 0))), this.indexOfRefraction = ((0, KF.h)(this, os), (0, KF.h)(this, rs, .98)), this.invertRefractionY = ((0, KF.h)(this, Gs), (0, KF.h)(this, ks, !0)), this.alphaCutOff = ((0, KF.h)(this, Qs), (0, KF.h)(this, Ys, .4)), this._useLightmapAsShadowmap = ((0, KF.h)(this, zs), (0, KF.h)(this, Bs, !1)), nF.set(this, ((0, KF.h)(this, Ss), (0, KF.h)(this, Vs, void 0))), this._diffuseFresnelParameters = ((0, KF.h)(this, ts), (0, KF.h)(this, Rs, void 0)), ZF.set(this, ((0, KF.h)(this, ps), (0, KF.h)(this, fs, void 0))), this._opacityFresnelParameters = ((0, KF.h)(this, Ms), (0, KF.h)(this, es, void 0)), jF.set(this, ((0, KF.h)(this, Ds), (0, KF.h)(this, Ls, void 0))), this._reflectionFresnelParameters = ((0, KF.h)(this, Cs), (0, KF.h)(this, xs, void 0)), NF.set(this, ((0, KF.h)(this, as), (0, KF.h)(this, qs, void 0))), this._refractionFresnelParameters = ((0, KF.h)(this, Ps), (0, KF.h)(this, Ts, void 0)), wF.set(this, ((0, KF.h)(this, ds), (0, KF.h)(this, Xs, void 0))), this._emissiveFresnelParameters = ((0, KF.h)(this, ys), (0, KF.h)(this, ls, void 0)), EF.set(this, ((0, KF.h)(this, Hs), (0, KF.h)(this, Os, void 0))), this._useReflectionFresnelFromSpecular = ((0, KF.h)(this, Us), (0, KF.h)(this, hs, !1)), gF.set(this, ((0, KF.h)(this, ms), (0, KF.h)(this, ns, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, KF.h)(this, Zs), (0, KF.h)(this, Ns, !1)), WF.set(this, ((0, KF.h)(this, ws), (0, KF.h)(this, Es, void 0))), this._maxSimultaneousLights = ((0, KF.h)(this, gs), (0, KF.h)(this, Ws, 4)), vF.set(this, ((0, KF.h)(this, vs), (0, KF.h)(this, FA, void 0))), this._invertNormalMapX = ((0, KF.h)(this, cA), (0, KF.h)(this, IA, !1)), Fc.set(this, ((0, KF.h)(this, KA), (0, KF.h)(this, sA, void 0))), this._invertNormalMapY = ((0, KF.h)(this, AA), (0, KF.h)(this, uA, !1)), cc.set(this, ((0, KF.h)(this, iA), (0, KF.h)(this, bA, void 0))), this._twoSidedLighting = ((0, KF.h)(this, oA), (0, KF.h)(this, rA, !1)), Ic.set(this, ((0, KF.h)(this, GA), (0, KF.h)(this, kA, void 0))), this._applyDecalMapAfterDetailMap = ((0, KF.h)(this, QA), (0, KF.h)(this, YA, !1)), Kc.set(this, ((0, KF.h)(this, zA), (0, KF.h)(this, BA, void 0))), this._vertexPullingMetadata = ((0, KF.h)(this, JA), null), this._renderTargets = new AF.f(16), this._globalAmbientColor = new iF.d(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new JF.e(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new oF.b, this.getRenderTargetTextures = () => (this._renderTargets.reset(), FF.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), FF.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(FF.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(FF.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === kF.c.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== kF.c.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(cF, IF) {
            let KF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const sF = IF._drawWrapper;
            if (sF.effect && this.isFrozen && sF._wasPreviouslyReady && sF._wasPreviouslyUsingInstances === KF) return !0;
            IF.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), IF.materialDefines = new qF(this._eventInfo.defineNames));
            const AF = this.vN(),
              uF = IF.materialDefines;
            if (this._isReadyForSubMesh(IF)) return !0;
            const iF = AF.gY();
            if (uF._needNormals = (0, tF.gb)(AF, cF, uF, !0, this._maxSimultaneousLights, this._disableLighting), !(0, tF.e)(AF, cF, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, tF.pb)(AF, uF);
            const rF = this.needAlphaBlendingForMesh(cF) && this.vN().useOrderIndependentTransparency;
            if ((0, tF.rb)(AF, uF, this.canRenderToMRT && !rF), (0, tF.qb)(AF, uF, rF), fF.e.PrepareDefines(iF.currentRenderPassId, cF, uF), uF._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, uF._needUVs = !1;
              for (let FF = 1; FF <= 6; ++FF) uF["MAINUV" + FF] = !1;
              if (AF.texturesEnabled) {
                if (uF.DIFFUSEDIRECTUV = 0, uF.BUMPDIRECTUV = 0, uF.AMBIENTDIRECTUV = 0, uF.OPACITYDIRECTUV = 0, uF.EMISSIVEDIRECTUV = 0, uF.SPECULARDIRECTUV = 0, uF.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && FF.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, tF.ib)(this._diffuseTexture, uF, "DIFFUSE")
                } else uF.DIFFUSE = !1;
                if (this._ambientTexture && FF.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, tF.ib)(this._ambientTexture, uF, "AMBIENT")
                } else uF.AMBIENT = !1;
                if (this._opacityTexture && FF.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, tF.ib)(this._opacityTexture, uF, "OPACITY"), uF.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else uF.OPACITY = !1;
                if (this._reflectionTexture && FF.ReflectionTextureEnabled ? (uF.ROUGHNESS = this._roughness > 0, uF.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (uF.ROUGHNESS = !1, uF.REFLECTIONOVERALPHA = !1), !(0, tF.db)(AF, this._reflectionTexture, uF)) return !1;
                if (this._emissiveTexture && FF.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, tF.ib)(this._emissiveTexture, uF, "EMISSIVE")
                } else uF.EMISSIVE = !1;
                if (this._lightmapTexture && FF.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, tF.ib)(this._lightmapTexture, uF, "LIGHTMAP"), uF.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, uF.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else uF.LIGHTMAP = !1;
                if (this._specularTexture && FF.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, tF.ib)(this._specularTexture, uF, "SPECULAR"), uF.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else uF.SPECULAR = !1;
                if (AF.gY().getCaps().standardDerivatives && this._bumpTexture && FF.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, tF.ib)(this._bumpTexture, uF, "BUMP"), uF.PARALLAX = this._useParallax, uF.PARALLAX_RHS = AF.useRightHandedSystem, uF.PARALLAXOCCLUSION = this._useParallaxOcclusion, uF.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else uF.BUMP = !1, uF.PARALLAX = !1, uF.PARALLAX_RHS = !1, uF.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && FF.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  uF._needUVs = !0, uF.REFRACTION = !0, uF.REFRACTIONMAP_3D = this._refractionTexture.isCube, uF.RGBDREFRACTION = this._refractionTexture.isRGBD, uF.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else uF.REFRACTION = !1;
                uF.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else uF.DIFFUSE = !1, uF.AMBIENT = !1, uF.OPACITY = !1, uF.REFLECTION = !1, uF.EMISSIVE = !1, uF.LIGHTMAP = !1, uF.BUMP = !1, uF.REFRACTION = !1;
              uF.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), uF.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, uF.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, uF.SPECULAROVERALPHA = this._useSpecularOverAlpha, uF.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, uF.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, uF.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(cF), uF.TEXTURE_REPETITION_MODE = iF.version > 1 || iF.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = uF, this._eventInfo.subMesh = IF, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (uF._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(uF), uF.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, uF.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (uF._areFresnelDirty && (FF.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (uF.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, uF.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, uF.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, uF.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, uF.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, uF.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, uF._needNormals = !0, uF.FRESNEL = !0) : uF.FRESNEL = !1), uF.AREALIGHTUSED || uF.CLUSTLIGHT_BATCH)
              for (let FF = 0; FF < cF.lightSources.length; FF++)
                if (!cF.lightSources[FF]._isReady()) return !1;
            (0, tF.mb)(cF, AF, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(cF), uF, this._applyDecalMapAfterDetailMap, this._useVertexPulling, IF.getRenderingMesh(), this._isVertexOutputInvariant), (0, tF.cb)(AF, iF, this, uF, KF, null, IF.getRenderingMesh().hasThinInstances), this._eventInfo.defines = uF, this._eventInfo.mesh = cF, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, tF._)(cF, uF, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let kF = !1;
            if (uF.isDirty) {
              const KF = uF._areLightsDisposed;
              uF.markAsProcessed();
              const sF = new BF.b;
              uF.REFLECTION && sF.addFallback(0, "REFLECTION"), uF.SPECULAR && sF.addFallback(0, "SPECULAR"), uF.BUMP && sF.addFallback(0, "BUMP"), uF.PARALLAX && sF.addFallback(1, "PARALLAX"), uF.PARALLAX_RHS && sF.addFallback(1, "PARALLAX_RHS"), uF.PARALLAXOCCLUSION && sF.addFallback(0, "PARALLAXOCCLUSION"), uF.SPECULAROVERALPHA && sF.addFallback(0, "SPECULAROVERALPHA"), uF.FOG && sF.addFallback(1, "FOG"), uF.POINTSIZE && sF.addFallback(0, "POINTSIZE"), uF.LOGARITHMICDEPTH && sF.addFallback(0, "LOGARITHMICDEPTH"), (0, tF.H)(uF, sF, this._maxSimultaneousLights), uF.SPECULARTERM && sF.addFallback(0, "SPECULARTERM"), uF.DIFFUSEFRESNEL && sF.addFallback(1, "DIFFUSEFRESNEL"), uF.OPACITYFRESNEL && sF.addFallback(2, "OPACITYFRESNEL"), uF.REFLECTIONFRESNEL && sF.addFallback(3, "REFLECTIONFRESNEL"), uF.EMISSIVEFRESNEL && sF.addFallback(4, "EMISSIVEFRESNEL"), uF.FRESNEL && sF.addFallback(4, "FRESNEL"), uF.MULTIVIEW && sF.addFallback(0, "MULTIVIEW");
              const rF = [bF.o.PositionKind];
              uF.NORMAL && rF.push(bF.o.NormalKind), uF.TANGENT && rF.push(bF.o.TangentKind);
              for (let FF = 1; FF <= 6; ++FF) uF["UV" + FF] && rF.push(`uv${1===FF?"":FF}`);
              uF.VERTEXCOLOR && rF.push(bF.o.ColorKind), (0, tF.N)(rF, cF, uF, sF), (0, tF.R)(rF, uF), (0, tF.V)(rF, cF, uF), (0, tF.K)(rF, cF, uF);
              let QF = "default";
              const YF = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                zF = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, tF.wb)(YF, zF, !1);
              const JF = ["Material", "Scene", "Mesh"],
                RF = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: uF.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = sF, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = uF, this._eventInfo.uniforms = YF, this._eventInfo.attributes = rF, this._eventInfo.samplers = zF, this._eventInfo.uniformBuffersNames = JF, this._eventInfo.customCode = void 0, this._eventInfo.mesh = cF, this._eventInfo.indexParameters = RF, this._callbackPluginEventGeneric(128, this._eventInfo), fF.e.AddUniformsAndSamplers(YF, zF), oF.b.AddUniforms(YF), oF.b.AddSamplers(zF), GF.e && (GF.e.PrepareUniforms(YF, uF), GF.e.PrepareSamplers(zF, uF)), (0, tF.xb)({
                  uniformsNames: YF,
                  uniformBuffersNames: JF,
                  samplers: zF,
                  defines: uF,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, SF.e)(YF), this._useVertexPulling) {
                const FF = IF.getRenderingMesh(),
                  cF = FF?.geometry;
                cF && (this._vertexPullingMetadata = (0, VF.f)(cF), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((FF, cF) => {
                  YF.push(`vp_${cF}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const pF = {};
              this.customShaderNameResolve && (QF = this.customShaderNameResolve(QF, YF, JF, zF, uF, rF, pF));
              const MF = uF.toString(),
                eF = IF.effect,
                DF = AF.gY().createEffect(QF, {
                  attributes: rF,
                  uniformsNames: YF,
                  uniformBuffersNames: JF,
                  samplers: zF,
                  defines: MF,
                  fallbacks: sF,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: RF,
                  processFinalCode: pF.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: uF.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: FF._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, iF);
              if (this._eventInfo.customCode = void 0, DF)
                if (this._onEffectCreatedObservable && (xF.effect = DF, xF.subMesh = IF, this._onEffectCreatedObservable.notifyObservers(xF)), this.allowShaderHotSwapping && eF && !DF.isReady()) {
                  if (uF.markAsUnprocessed(), kF = this.isFrozen, KF) return uF._areLightsDisposed = !0, !1
                } else AF.resetCachedMaterial(), IF.setEffect(DF, uF, this._materialContext)
            }
            return !(!IF.effect || !IF.effect.isReady()) && (uF._renderId = AF.getRenderId(), sF._wasPreviouslyReady = !kF, sF._wasPreviouslyUsingInstances = KF, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const FF = this._uniformBuffer;
            FF.addUniform("diffuseLeftColor", 4), FF.addUniform("diffuseRightColor", 4), FF.addUniform("opacityParts", 4), FF.addUniform("reflectionLeftColor", 4), FF.addUniform("reflectionRightColor", 4), FF.addUniform("refractionLeftColor", 4), FF.addUniform("refractionRightColor", 4), FF.addUniform("emissiveLeftColor", 4), FF.addUniform("emissiveRightColor", 4), FF.addUniform("vDiffuseInfos", 2), FF.addUniform("vAmbientInfos", 2), FF.addUniform("vOpacityInfos", 2), FF.addUniform("vEmissiveInfos", 2), FF.addUniform("vLightmapInfos", 2), FF.addUniform("vSpecularInfos", 2), FF.addUniform("vBumpInfos", 3), FF.addUniform("diffuseMatrix", 16), FF.addUniform("ambientMatrix", 16), FF.addUniform("opacityMatrix", 16), FF.addUniform("emissiveMatrix", 16), FF.addUniform("lightmapMatrix", 16), FF.addUniform("specularMatrix", 16), FF.addUniform("bumpMatrix", 16), FF.addUniform("vTangentSpaceParams", 2), FF.addUniform("pointSize", 1), FF.addUniform("alphaCutOff", 1), FF.addUniform("refractionMatrix", 16), FF.addUniform("vRefractionInfos", 4), FF.addUniform("vRefractionPosition", 3), FF.addUniform("vRefractionSize", 3), FF.addUniform("vSpecularColor", 4), FF.addUniform("vEmissiveColor", 3), FF.addUniform("vDiffuseColor", 4), FF.addUniform("vAmbientColor", 3), FF.addUniform("cameraInfo", 4), FF.addUniform("vTextureRepetitionHexTilingParams", 4), (0, tF.sb)(FF, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(cF, IF, KF) {
            const sF = this.vN(),
              AF = KF.materialDefines;
            if (!AF) return;
            const bF = KF.effect;
            if (!bF) return;
            this._activeEffect = bF, IF.getMeshUniformBuffer().bindToEffect(bF, "Mesh"), IF.transferToEffect(cF), this._uniformBuffer.bindToEffect(bF, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, sF, IF, cF, this.isFrozen), fF.e.Bind(sF.gY().currentRenderPassId, this._activeEffect, IF, cF, this);
            const oF = sF.activeCamera;
            oF ? this._uniformBuffer.updateFloat4("cameraInfo", oF.minZ, oF.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const rF = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", rF[0], rF[1], rF[2], rF[3]), this._eventInfo.subMesh = KF, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), AF.OBJECTSPACE_NORMALMAP && (cF.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const GF = this._mustRebind(sF, bF, KF, IF.visibility),
              kF = sF.gY()._features.needToAlwaysBindUniformBuffers;
            (0, tF.h)(IF, bF), this._vertexPullingMetadata && (0, VF.e)(bF, this._vertexPullingMetadata);
            const QF = this._uniformBuffer;
            if (GF) {
              if (this.bindViewProjection(bF), !QF.useUbo || !this.isFrozen || !QF.isSync || KF._drawWrapper._forceRebindOnNextCall) {
                if (FF.FresnelEnabled && AF.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (QF.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), QF.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const FF = iF.j.Color3[0];
                    FF.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), QF.updateColor4("opacityParts", FF, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (QF.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), QF.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (QF.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), QF.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (QF.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), QF.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (AF.ALPHATEST && QF.updateFloat("alphaCutOff", this.alphaCutOff), sF.texturesEnabled && (this._diffuseTexture && FF.DiffuseTextureEnabled && (QF.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, tF.E)(this._diffuseTexture, QF, "diffuse")), this._ambientTexture && FF.AmbientTextureEnabled && (QF.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, tF.E)(this._ambientTexture, QF, "ambient")), this._opacityTexture && FF.OpacityTextureEnabled && (QF.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, tF.E)(this._opacityTexture, QF, "opacity")), (0, tF.p)(sF, AF, QF, iF.d.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && FF.ReflectionTextureEnabled || QF.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && FF.EmissiveTextureEnabled && (QF.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, tF.E)(this._emissiveTexture, QF, "emissive")), this._lightmapTexture && FF.LightmapTextureEnabled && (QF.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, tF.E)(this._lightmapTexture, QF, "lightmap")), this._specularTexture && FF.SpecularTextureEnabled && (QF.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, tF.E)(this._specularTexture, QF, "specular")), this._bumpTexture && sF.gY().getCaps().standardDerivatives && FF.BumpTextureEnabled && (QF.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, tF.E)(this._bumpTexture, QF, "bump"), sF._mirroredCameraPosition ? QF.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : QF.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && FF.RefractionTextureEnabled)) {
                  let FF = 1;
                  if (this._refractionTexture.isCube || (QF.dIF("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (FF = this._refractionTexture.depth)), QF.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, FF, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const FF = this._refractionTexture;
                    QF.updateVector3("vRefractionPosition", FF.boundingBoxPosition), QF.updateVector3("vRefractionSize", FF.boundingBoxSize)
                  }
                }
                this.pointsCloud && QF.updateFloat("pointSize", this.pointSize), QF.updateColor4("vSpecularColor", this.specularColor, this.specularPower), QF.updateColor3("vEmissiveColor", FF.EmissiveTextureEnabled ? this.emissiveColor : iF.d.BlackReadOnly), QF.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), sF.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), QF.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              sF.texturesEnabled && (this._diffuseTexture && FF.DiffuseTextureEnabled && bF.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && FF.AmbientTextureEnabled && bF.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && FF.OpacityTextureEnabled && bF.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && FF.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? bF.setTexture("reflectionCubeSampler", this._reflectionTexture) : bF.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && FF.EmissiveTextureEnabled && bF.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && FF.LightmapTextureEnabled && bF.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && FF.SpecularTextureEnabled && bF.setTexture("specularSampler", this._specularTexture), this._bumpTexture && sF.gY().getCaps().standardDerivatives && FF.BumpTextureEnabled && bF.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && FF.RefractionTextureEnabled && (this._refractionTexture.isCube ? bF.setTexture("refractionCubeSampler", this._refractionTexture) : bF.setTexture("refraction2DSampler", this._refractionTexture))), this.vN().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(IF) && this.vN().depthPeelingRenderer.bind(bF), this._eventInfo.subMesh = KF, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, SF.i)(bF, this, sF), this.bindEyePosition(bF)
            } else kF && (this._needToBindSceneUbo = !0);
            !GF && this.isFrozen && !kF || !sF.lightsEnabled || this._disableLighting || (0, tF.w)(sF, IF, bF, AF, this._maxSimultaneousLights), !GF && this.isFrozen || ((sF.fogEnabled && IF.applyFog && sF.fogMode !== uF.g.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || IF.receiveShadows || AF.PREPASS || AF.CLUSTLIGHT_BATCH) && this.bindView(bF), (0, tF.l)(sF, IF, bF), AF.NUM_MORPH_INFLUENCERS && (0, tF.A)(IF, bF), AF.BAKED_VERTEX_ANIMATION_TEXTURE && IF.bakedVertexAnimationManager?.bind(bF, AF.INSTANCES), this.useLogarithmicDepth && (0, tF.x)(AF, bF, sF), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(IF, this._activeEffect, KF), QF.update()
          }
          _canBindRunFollower(cF, IF, KF, sF, AF) {
            const uF = cF.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === FF.prototype.isReadyForSubMesh && this.bindForSubMesh === FF.prototype.bindForSubMesh && this._mustRebind === YF.c.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !IF._features.needToAlwaysBindUniformBuffers && !(uF && uF.enabled && uF.currentRTisSceneRT) && !fF.e._Configurations[IF.currentRenderPassId] && !sF.materialDefines?.OBJECTSPACE_NORMALMAP && !KF.skeleton && !AF._bonesComputationForcedToCPU
          }
          _bindRunFollower(FF, cF, IF, KF) {
            this._activeEffect = KF, cF.getMeshUniformBuffer().bindToEffect(KF, "Mesh"), cF.transferToEffect(FF);
            const sF = this._uniformBuffer;
            sF.bindToEffect(KF, "Material");
            const AF = this._scene.activeCamera;
            AF ? sF.updateFloat4("cameraInfo", AF.minZ, AF.maxZ, 0, 0) : sF.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const uF = this.textureRepetitionHexTilingParams;
            sF.updateFloat4("vTextureRepetitionHexTilingParams", uF[0], uF[1], uF[2], uF[3]), this._afterBind(cF, KF, IF), sF.update()
          }
          getAnimatables() {
            const FF = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && FF.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && FF.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && FF.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && FF.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && FF.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && FF.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && FF.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && FF.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && FF.push(this._refractionTexture), FF
          }
          getActiveTextures() {
            const FF = super.getActiveTextures();
            return this._diffuseTexture && FF.push(this._diffuseTexture), this._ambientTexture && FF.push(this._ambientTexture), this._opacityTexture && FF.push(this._opacityTexture), this._reflectionTexture && FF.push(this._reflectionTexture), this._emissiveTexture && FF.push(this._emissiveTexture), this._specularTexture && FF.push(this._specularTexture), this._bumpTexture && FF.push(this._bumpTexture), this._lightmapTexture && FF.push(this._lightmapTexture), this._refractionTexture && FF.push(this._refractionTexture), FF
          }
          hasTexture(FF) {
            return !!super.hasTexture(FF) || (this._diffuseTexture === FF || (this._ambientTexture === FF || (this._opacityTexture === FF || (this._reflectionTexture === FF || (this._emissiveTexture === FF || (this._specularTexture === FF || (this._bumpTexture === FF || (this._lightmapTexture === FF || this._refractionTexture === FF))))))))
          }
          dispose(FF, cF) {
            cF && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(FF, cF)
          }
          clone(cF) {
            let IF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const sF = RF.b.Clone((() => new FF(cF, this.vN())), this, {
              cloneTexturesOnlyOnce: IF
            });
            return sF.name = cF, sF.id = cF, this.stencil.copyTo(sF.stencil), this._clonePlugins(sF, KF), sF
          }
          static Parse(cF, IF, KF) {
            const sF = RF.b.Parse((() => new FF(cF.name, IF)), cF, IF, KF);
            return cF.stencil && sF.stencil.parse(cF.stencil, IF, KF), kF.c._ParsePlugins(cF, sF, IF, KF), sF
          }
          static get DiffuseTextureEnabled() {
            return zF.e.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(FF) {
            zF.e.DiffuseTextureEnabled = FF
          }
          static get DetailTextureEnabled() {
            return zF.e.DetailTextureEnabled
          }
          static set DetailTextureEnabled(FF) {
            zF.e.DetailTextureEnabled = FF
          }
          static get AmbientTextureEnabled() {
            return zF.e.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(FF) {
            zF.e.AmbientTextureEnabled = FF
          }
          static get OpacityTextureEnabled() {
            return zF.e.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(FF) {
            zF.e.OpacityTextureEnabled = FF
          }
          static get ReflectionTextureEnabled() {
            return zF.e.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(FF) {
            zF.e.ReflectionTextureEnabled = FF
          }
          static get EmissiveTextureEnabled() {
            return zF.e.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(FF) {
            zF.e.EmissiveTextureEnabled = FF
          }
          static get SpecularTextureEnabled() {
            return zF.e.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(FF) {
            zF.e.SpecularTextureEnabled = FF
          }
          static get BumpTextureEnabled() {
            return zF.e.BumpTextureEnabled
          }
          static set BumpTextureEnabled(FF) {
            zF.e.BumpTextureEnabled = FF
          }
          static get LightmapTextureEnabled() {
            return zF.e.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(FF) {
            zF.e.LightmapTextureEnabled = FF
          }
          static get RefractionTextureEnabled() {
            return zF.e.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(FF) {
            zF.e.RefractionTextureEnabled = FF
          }
          static get ColorGradingTextureEnabled() {
            return zF.e.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(FF) {
            zF.e.ColorGradingTextureEnabled = FF
          }
          static get FresnelEnabled() {
            return zF.e.FresnelEnabled
          }
          static set FresnelEnabled(FF) {
            zF.e.FresnelEnabled = FF
          }
        }, cF = new WeakMap, rF = new WeakMap, QF = new WeakMap, MF = new WeakMap, eF = new WeakMap, DF = new WeakMap, LF = new WeakMap, CF = new WeakMap, aF = new WeakMap, TF = new WeakMap, dF = new WeakMap, XF = new WeakMap, yF = new WeakMap, lF = new WeakMap, HF = new WeakMap, OF = new WeakMap, UF = new WeakMap, hF = new WeakMap, mF = new WeakMap, nF = new WeakMap, ZF = new WeakMap, jF = new WeakMap, NF = new WeakMap, wF = new WeakMap, EF = new WeakMap, gF = new WeakMap, WF = new WeakMap, vF = new WeakMap, Fc = new WeakMap, cc = new WeakMap, Ic = new WeakMap, Kc = new WeakMap, (() => {
          const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(eI[Symbol.metadata] ?? null) : void 0;
          sc = [(0, sF.A)("diffuseTexture")], Ac = [(0, sF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], uc = [(0, sF.A)("ambientTexture")], ic = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], bc = [(0, sF.A)("opacityTexture")], oc = [(0, sF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], rc = [(0, sF.A)("reflectionTexture")], Gc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], kc = [(0, sF.A)("emissiveTexture")], Qc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], Yc = [(0, sF.A)("specularTexture")], zc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], Bc = [(0, sF.A)("bumpTexture")], Jc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], Sc = [(0, sF.A)("lightmapTexture")], Vc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], tc = [(0, sF.A)("refractionTexture")], Rc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], pc = [(0, sF.k)("ambient")], fc = [(0, sF.k)("diffuse")], Mc = [(0, sF.k)("specular")], ec = [(0, sF.k)("emissive")], Dc = [(0, sF.K)()], Lc = [(0, sF.K)("useAlphaFromDiffuseTexture")], Cc = [() => ({
            init(FF) {
              return void 0 === FF && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = FF), FF
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(FF) {
              this._useAlphaFromDiffuseTexture = FF
            }
          })], xc = [(0, sF.K)("useEmissiveAsIllumination")], ac = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], qc = [(0, sF.K)("linkEmissiveWithDiffuse")], Pc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], Tc = [(0, sF.K)("useSpecularOverAlpha")], dc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], Xc = [(0, sF.K)("useReflectionOverAlpha")], yc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], lc = [(0, sF.K)("disableLighting")], Hc = [(0, sF.d)("_markAllSubMeshesAsLightsDirty")], Oc = [(0, sF.K)("useObjectSpaceNormalMap")], Uc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], hc = [(0, sF.K)("useParallax")], mc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], nc = [(0, sF.K)("useParallaxOcclusion")], Zc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], jc = [(0, sF.K)()], Nc = [(0, sF.K)("roughness")], wc = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], Ec = [(0, sF.K)()], gc = [(0, sF.K)()], Wc = [(0, sF.K)()], vc = [(0, sF.K)("useLightmapAsShadowmap")], FI = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], cI = [(0, sF.q)("diffuseFresnelParameters")], II = [(0, sF.d)("_markAllSubMeshesAsFresnelDirty")], KI = [(0, sF.q)("opacityFresnelParameters")], sI = [(0, sF.d)("_markAllSubMeshesAsFresnelAndMiscDirty")], AI = [(0, sF.q)("reflectionFresnelParameters")], uI = [(0, sF.d)("_markAllSubMeshesAsFresnelDirty")], iI = [(0, sF.q)("refractionFresnelParameters")], bI = [(0, sF.d)("_markAllSubMeshesAsFresnelDirty")], oI = [(0, sF.q)("emissiveFresnelParameters")], rI = [(0, sF.d)("_markAllSubMeshesAsFresnelDirty")], GI = [(0, sF.K)("useReflectionFresnelFromSpecular")], kI = [(0, sF.d)("_markAllSubMeshesAsFresnelDirty")], QI = [(0, sF.K)("useGlossinessFromSpecularMapAlpha")], YI = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], zI = [(0, sF.K)("maxSimultaneousLights")], BI = [(0, sF.d)("_markAllSubMeshesAsLightsDirty")], JI = [(0, sF.K)("invertNormalMapX")], SI = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], VI = [(0, sF.K)("invertNormalMapY")], tI = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], RI = [(0, sF.K)("twoSidedLighting")], pI = [(0, sF.d)("_markAllSubMeshesAsTexturesDirty")], fI = [(0, sF.K)("applyDecalMapAfterDetailMap")], MI = [(0, sF.d)("_markAllSubMeshesAsMiscDirty")], (0, KF.f)(FF, null, Ac, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "diffuseTexture" in FF,
              get: FF => FF.diffuseTexture,
              set: (FF, cF) => {
                FF.diffuseTexture = cF
              }
            },
            metadata: cF
          }, CI, xI), (0, KF.f)(FF, null, ic, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "ambientTexture" in FF,
              get: FF => FF.ambientTexture,
              set: (FF, cF) => {
                FF.ambientTexture = cF
              }
            },
            metadata: cF
          }, PI, TI), (0, KF.f)(FF, null, oc, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "opacityTexture" in FF,
              get: FF => FF.opacityTexture,
              set: (FF, cF) => {
                FF.opacityTexture = cF
              }
            },
            metadata: cF
          }, yI, lI), (0, KF.f)(FF, null, Gc, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "reflectionTexture" in FF,
              get: FF => FF.reflectionTexture,
              set: (FF, cF) => {
                FF.reflectionTexture = cF
              }
            },
            metadata: cF
          }, UI, hI), (0, KF.f)(FF, null, Qc, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "emissiveTexture" in FF,
              get: FF => FF.emissiveTexture,
              set: (FF, cF) => {
                FF.emissiveTexture = cF
              }
            },
            metadata: cF
          }, ZI, jI), (0, KF.f)(FF, null, zc, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularTexture" in FF,
              get: FF => FF.specularTexture,
              set: (FF, cF) => {
                FF.specularTexture = cF
              }
            },
            metadata: cF
          }, EI, gI), (0, KF.f)(FF, null, Jc, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "bumpTexture" in FF,
              get: FF => FF.bumpTexture,
              set: (FF, cF) => {
                FF.bumpTexture = cF
              }
            },
            metadata: cF
          }, FK, cK), (0, KF.f)(FF, null, Vc, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "lightmapTexture" in FF,
              get: FF => FF.lightmapTexture,
              set: (FF, cF) => {
                FF.lightmapTexture = cF
              }
            },
            metadata: cF
          }, sK, AK), (0, KF.f)(FF, null, Rc, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "refractionTexture" in FF,
              get: FF => FF.refractionTexture,
              set: (FF, cF) => {
                FF.refractionTexture = cF
              }
            },
            metadata: cF
          }, bK, oK), (0, KF.f)(FF, null, Cc, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "useAlphaFromDiffuseTexture" in FF,
              get: FF => FF.useAlphaFromDiffuseTexture,
              set: (FF, cF) => {
                FF.useAlphaFromDiffuseTexture = cF
              }
            },
            metadata: cF
          }, pK, fK), (0, KF.f)(FF, null, ac, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: FF => "useEmissiveAsIllumination" in FF,
              get: FF => FF.useEmissiveAsIllumination,
              set: (FF, cF) => {
                FF.useEmissiveAsIllumination = cF
              }
            },
            metadata: cF
          }, DK, LK), (0, KF.f)(FF, null, Pc, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: FF => "linkEmissiveWithDiffuse" in FF,
              get: FF => FF.linkEmissiveWithDiffuse,
              set: (FF, cF) => {
                FF.linkEmissiveWithDiffuse = cF
              }
            },
            metadata: cF
          }, aK, qK), (0, KF.f)(FF, null, dc, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "useSpecularOverAlpha" in FF,
              get: FF => FF.useSpecularOverAlpha,
              set: (FF, cF) => {
                FF.useSpecularOverAlpha = cF
              }
            },
            metadata: cF
          }, dK, XK), (0, KF.f)(FF, null, yc, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "useReflectionOverAlpha" in FF,
              get: FF => FF.useReflectionOverAlpha,
              set: (FF, cF) => {
                FF.useReflectionOverAlpha = cF
              }
            },
            metadata: cF
          }, HK, OK), (0, KF.f)(FF, null, Hc, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: FF => "disableLighting" in FF,
              get: FF => FF.disableLighting,
              set: (FF, cF) => {
                FF.disableLighting = cF
              }
            },
            metadata: cF
          }, mK, nK), (0, KF.f)(FF, null, Uc, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: FF => "useObjectSpaceNormalMap" in FF,
              get: FF => FF.useObjectSpaceNormalMap,
              set: (FF, cF) => {
                FF.useObjectSpaceNormalMap = cF
              }
            },
            metadata: cF
          }, NK, wK), (0, KF.f)(FF, null, mc, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: FF => "useParallax" in FF,
              get: FF => FF.useParallax,
              set: (FF, cF) => {
                FF.useParallax = cF
              }
            },
            metadata: cF
          }, WK, vK), (0, KF.f)(FF, null, Zc, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: FF => "useParallaxOcclusion" in FF,
              get: FF => FF.useParallaxOcclusion,
              set: (FF, cF) => {
                FF.useParallaxOcclusion = cF
              }
            },
            metadata: cF
          }, Is, Ks), (0, KF.f)(FF, null, wc, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: FF => "roughness" in FF,
              get: FF => FF.roughness,
              set: (FF, cF) => {
                FF.roughness = cF
              }
            },
            metadata: cF
          }, bs, os), (0, KF.f)(FF, null, FI, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: FF => "useLightmapAsShadowmap" in FF,
              get: FF => FF.useLightmapAsShadowmap,
              set: (FF, cF) => {
                FF.useLightmapAsShadowmap = cF
              }
            },
            metadata: cF
          }, Vs, ts), (0, KF.f)(FF, null, II, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "diffuseFresnelParameters" in FF,
              get: FF => FF.diffuseFresnelParameters,
              set: (FF, cF) => {
                FF.diffuseFresnelParameters = cF
              }
            },
            metadata: cF
          }, fs, Ms), (0, KF.f)(FF, null, sI, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "opacityFresnelParameters" in FF,
              get: FF => FF.opacityFresnelParameters,
              set: (FF, cF) => {
                FF.opacityFresnelParameters = cF
              }
            },
            metadata: cF
          }, Ls, Cs), (0, KF.f)(FF, null, uI, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "reflectionFresnelParameters" in FF,
              get: FF => FF.reflectionFresnelParameters,
              set: (FF, cF) => {
                FF.reflectionFresnelParameters = cF
              }
            },
            metadata: cF
          }, qs, Ps), (0, KF.f)(FF, null, bI, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "refractionFresnelParameters" in FF,
              get: FF => FF.refractionFresnelParameters,
              set: (FF, cF) => {
                FF.refractionFresnelParameters = cF
              }
            },
            metadata: cF
          }, Xs, ys), (0, KF.f)(FF, null, rI, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "emissiveFresnelParameters" in FF,
              get: FF => FF.emissiveFresnelParameters,
              set: (FF, cF) => {
                FF.emissiveFresnelParameters = cF
              }
            },
            metadata: cF
          }, Os, Us), (0, KF.f)(FF, null, kI, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: FF => "useReflectionFresnelFromSpecular" in FF,
              get: FF => FF.useReflectionFresnelFromSpecular,
              set: (FF, cF) => {
                FF.useReflectionFresnelFromSpecular = cF
              }
            },
            metadata: cF
          }, ns, Zs), (0, KF.f)(FF, null, YI, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "useGlossinessFromSpecularMapAlpha" in FF,
              get: FF => FF.useGlossinessFromSpecularMapAlpha,
              set: (FF, cF) => {
                FF.useGlossinessFromSpecularMapAlpha = cF
              }
            },
            metadata: cF
          }, Es, gs), (0, KF.f)(FF, null, BI, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: FF => "maxSimultaneousLights" in FF,
              get: FF => FF.maxSimultaneousLights,
              set: (FF, cF) => {
                FF.maxSimultaneousLights = cF
              }
            },
            metadata: cF
          }, FA, cA), (0, KF.f)(FF, null, SI, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: FF => "invertNormalMapX" in FF,
              get: FF => FF.invertNormalMapX,
              set: (FF, cF) => {
                FF.invertNormalMapX = cF
              }
            },
            metadata: cF
          }, sA, AA), (0, KF.f)(FF, null, tI, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: FF => "invertNormalMapY" in FF,
              get: FF => FF.invertNormalMapY,
              set: (FF, cF) => {
                FF.invertNormalMapY = cF
              }
            },
            metadata: cF
          }, bA, oA), (0, KF.f)(FF, null, pI, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: FF => "twoSidedLighting" in FF,
              get: FF => FF.twoSidedLighting,
              set: (FF, cF) => {
                FF.twoSidedLighting = cF
              }
            },
            metadata: cF
          }, kA, QA), (0, KF.f)(FF, null, MI, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: FF => "applyDecalMapAfterDetailMap" in FF,
              get: FF => FF.applyDecalMapAfterDetailMap,
              set: (FF, cF) => {
                FF.applyDecalMapAfterDetailMap = cF
              }
            },
            metadata: cF
          }, BA, JA), (0, KF.f)(null, null, sc, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_diffuseTexture" in FF,
              get: FF => FF._diffuseTexture,
              set: (FF, cF) => {
                FF._diffuseTexture = cF
              }
            },
            metadata: cF
          }, DI, LI), (0, KF.f)(null, null, uc, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_ambientTexture" in FF,
              get: FF => FF._ambientTexture,
              set: (FF, cF) => {
                FF._ambientTexture = cF
              }
            },
            metadata: cF
          }, aI, qI), (0, KF.f)(null, null, bc, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_opacityTexture" in FF,
              get: FF => FF._opacityTexture,
              set: (FF, cF) => {
                FF._opacityTexture = cF
              }
            },
            metadata: cF
          }, dI, XI), (0, KF.f)(null, null, rc, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_reflectionTexture" in FF,
              get: FF => FF._reflectionTexture,
              set: (FF, cF) => {
                FF._reflectionTexture = cF
              }
            },
            metadata: cF
          }, HI, OI), (0, KF.f)(null, null, kc, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_emissiveTexture" in FF,
              get: FF => FF._emissiveTexture,
              set: (FF, cF) => {
                FF._emissiveTexture = cF
              }
            },
            metadata: cF
          }, mI, nI), (0, KF.f)(null, null, Yc, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_specularTexture" in FF,
              get: FF => FF._specularTexture,
              set: (FF, cF) => {
                FF._specularTexture = cF
              }
            },
            metadata: cF
          }, NI, wI), (0, KF.f)(null, null, Bc, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_bumpTexture" in FF,
              get: FF => FF._bumpTexture,
              set: (FF, cF) => {
                FF._bumpTexture = cF
              }
            },
            metadata: cF
          }, WI, vI), (0, KF.f)(null, null, Sc, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_lightmapTexture" in FF,
              get: FF => FF._lightmapTexture,
              set: (FF, cF) => {
                FF._lightmapTexture = cF
              }
            },
            metadata: cF
          }, IK, KK), (0, KF.f)(null, null, tc, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_refractionTexture" in FF,
              get: FF => FF._refractionTexture,
              set: (FF, cF) => {
                FF._refractionTexture = cF
              }
            },
            metadata: cF
          }, uK, iK), (0, KF.f)(null, null, pc, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "ambientColor" in FF,
              get: FF => FF.ambientColor,
              set: (FF, cF) => {
                FF.ambientColor = cF
              }
            },
            metadata: cF
          }, rK, GK), (0, KF.f)(null, null, fc, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "diffuseColor" in FF,
              get: FF => FF.diffuseColor,
              set: (FF, cF) => {
                FF.diffuseColor = cF
              }
            },
            metadata: cF
          }, kK, QK), (0, KF.f)(null, null, Mc, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularColor" in FF,
              get: FF => FF.specularColor,
              set: (FF, cF) => {
                FF.specularColor = cF
              }
            },
            metadata: cF
          }, YK, zK), (0, KF.f)(null, null, ec, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "emissiveColor" in FF,
              get: FF => FF.emissiveColor,
              set: (FF, cF) => {
                FF.emissiveColor = cF
              }
            },
            metadata: cF
          }, BK, JK), (0, KF.f)(null, null, Dc, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularPower" in FF,
              get: FF => FF.specularPower,
              set: (FF, cF) => {
                FF.specularPower = cF
              }
            },
            metadata: cF
          }, SK, VK), (0, KF.f)(null, null, Lc, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useAlphaFromDiffuseTexture" in FF,
              get: FF => FF._useAlphaFromDiffuseTexture,
              set: (FF, cF) => {
                FF._useAlphaFromDiffuseTexture = cF
              }
            },
            metadata: cF
          }, tK, RK), (0, KF.f)(null, null, xc, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useEmissiveAsIllumination" in FF,
              get: FF => FF._useEmissiveAsIllumination,
              set: (FF, cF) => {
                FF._useEmissiveAsIllumination = cF
              }
            },
            metadata: cF
          }, MK, eK), (0, KF.f)(null, null, qc, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: FF => "_linkEmissiveWithDiffuse" in FF,
              get: FF => FF._linkEmissiveWithDiffuse,
              set: (FF, cF) => {
                FF._linkEmissiveWithDiffuse = cF
              }
            },
            metadata: cF
          }, CK, xK), (0, KF.f)(null, null, Tc, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useSpecularOverAlpha" in FF,
              get: FF => FF._useSpecularOverAlpha,
              set: (FF, cF) => {
                FF._useSpecularOverAlpha = cF
              }
            },
            metadata: cF
          }, PK, TK), (0, KF.f)(null, null, Xc, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useReflectionOverAlpha" in FF,
              get: FF => FF._useReflectionOverAlpha,
              set: (FF, cF) => {
                FF._useReflectionOverAlpha = cF
              }
            },
            metadata: cF
          }, yK, lK), (0, KF.f)(null, null, lc, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: FF => "_disableLighting" in FF,
              get: FF => FF._disableLighting,
              set: (FF, cF) => {
                FF._disableLighting = cF
              }
            },
            metadata: cF
          }, UK, hK), (0, KF.f)(null, null, Oc, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useObjectSpaceNormalMap" in FF,
              get: FF => FF._useObjectSpaceNormalMap,
              set: (FF, cF) => {
                FF._useObjectSpaceNormalMap = cF
              }
            },
            metadata: cF
          }, ZK, jK), (0, KF.f)(null, null, hc, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useParallax" in FF,
              get: FF => FF._useParallax,
              set: (FF, cF) => {
                FF._useParallax = cF
              }
            },
            metadata: cF
          }, EK, gK), (0, KF.f)(null, null, nc, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useParallaxOcclusion" in FF,
              get: FF => FF._useParallaxOcclusion,
              set: (FF, cF) => {
                FF._useParallaxOcclusion = cF
              }
            },
            metadata: cF
          }, Fs, cs), (0, KF.f)(null, null, jc, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: FF => "parallaxScaleBias" in FF,
              get: FF => FF.parallaxScaleBias,
              set: (FF, cF) => {
                FF.parallaxScaleBias = cF
              }
            },
            metadata: cF
          }, ss, As), (0, KF.f)(null, null, Nc, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: FF => "_roughness" in FF,
              get: FF => FF._roughness,
              set: (FF, cF) => {
                FF._roughness = cF
              }
            },
            metadata: cF
          }, us, is), (0, KF.f)(null, null, Ec, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: FF => "indexOfRefraction" in FF,
              get: FF => FF.indexOfRefraction,
              set: (FF, cF) => {
                FF.indexOfRefraction = cF
              }
            },
            metadata: cF
          }, rs, Gs), (0, KF.f)(null, null, gc, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: FF => "invertRefractionY" in FF,
              get: FF => FF.invertRefractionY,
              set: (FF, cF) => {
                FF.invertRefractionY = cF
              }
            },
            metadata: cF
          }, ks, Qs), (0, KF.f)(null, null, Wc, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: FF => "alphaCutOff" in FF,
              get: FF => FF.alphaCutOff,
              set: (FF, cF) => {
                FF.alphaCutOff = cF
              }
            },
            metadata: cF
          }, Ys, zs), (0, KF.f)(null, null, vc, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useLightmapAsShadowmap" in FF,
              get: FF => FF._useLightmapAsShadowmap,
              set: (FF, cF) => {
                FF._useLightmapAsShadowmap = cF
              }
            },
            metadata: cF
          }, Bs, Ss), (0, KF.f)(null, null, cI, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "_diffuseFresnelParameters" in FF,
              get: FF => FF._diffuseFresnelParameters,
              set: (FF, cF) => {
                FF._diffuseFresnelParameters = cF
              }
            },
            metadata: cF
          }, Rs, ps), (0, KF.f)(null, null, KI, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "_opacityFresnelParameters" in FF,
              get: FF => FF._opacityFresnelParameters,
              set: (FF, cF) => {
                FF._opacityFresnelParameters = cF
              }
            },
            metadata: cF
          }, es, Ds), (0, KF.f)(null, null, AI, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "_reflectionFresnelParameters" in FF,
              get: FF => FF._reflectionFresnelParameters,
              set: (FF, cF) => {
                FF._reflectionFresnelParameters = cF
              }
            },
            metadata: cF
          }, xs, as), (0, KF.f)(null, null, iI, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "_refractionFresnelParameters" in FF,
              get: FF => FF._refractionFresnelParameters,
              set: (FF, cF) => {
                FF._refractionFresnelParameters = cF
              }
            },
            metadata: cF
          }, Ts, ds), (0, KF.f)(null, null, oI, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "_emissiveFresnelParameters" in FF,
              get: FF => FF._emissiveFresnelParameters,
              set: (FF, cF) => {
                FF._emissiveFresnelParameters = cF
              }
            },
            metadata: cF
          }, ls, Hs), (0, KF.f)(null, null, GI, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useReflectionFresnelFromSpecular" in FF,
              get: FF => FF._useReflectionFresnelFromSpecular,
              set: (FF, cF) => {
                FF._useReflectionFresnelFromSpecular = cF
              }
            },
            metadata: cF
          }, hs, ms), (0, KF.f)(null, null, QI, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useGlossinessFromSpecularMapAlpha" in FF,
              get: FF => FF._useGlossinessFromSpecularMapAlpha,
              set: (FF, cF) => {
                FF._useGlossinessFromSpecularMapAlpha = cF
              }
            },
            metadata: cF
          }, Ns, ws), (0, KF.f)(null, null, zI, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: FF => "_maxSimultaneousLights" in FF,
              get: FF => FF._maxSimultaneousLights,
              set: (FF, cF) => {
                FF._maxSimultaneousLights = cF
              }
            },
            metadata: cF
          }, Ws, vs), (0, KF.f)(null, null, JI, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: FF => "_invertNormalMapX" in FF,
              get: FF => FF._invertNormalMapX,
              set: (FF, cF) => {
                FF._invertNormalMapX = cF
              }
            },
            metadata: cF
          }, IA, KA), (0, KF.f)(null, null, VI, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: FF => "_invertNormalMapY" in FF,
              get: FF => FF._invertNormalMapY,
              set: (FF, cF) => {
                FF._invertNormalMapY = cF
              }
            },
            metadata: cF
          }, uA, iA), (0, KF.f)(null, null, RI, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: FF => "_twoSidedLighting" in FF,
              get: FF => FF._twoSidedLighting,
              set: (FF, cF) => {
                FF._twoSidedLighting = cF
              }
            },
            metadata: cF
          }, rA, GA), (0, KF.f)(null, null, fI, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: FF => "_applyDecalMapAfterDetailMap" in FF,
              get: FF => FF._applyDecalMapAfterDetailMap,
              set: (FF, cF) => {
                FF._applyDecalMapAfterDetailMap = cF
              }
            },
            metadata: cF
          }, YA, zA), cF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cF
          })
        })(), FF.ForceGLSL = !1, FF._ShaderLoader = new pF.c((() => [Promise.all([IF.e(669), IF.e(668)]).then((() => IF(56692))), Promise.all([IF.e(674), IF.e(670), IF.e(683), IF.e(673)]).then((() => IF(56906)))]), (() => [Promise.all([IF.e(690), IF.e(685)]).then((() => IF(57075))), Promise.all([IF.e(691), IF.e(701), IF.e(687)]).then((() => IF(57252)))])), FF
      })(),
      dF = !1;

    function XF() {
      dF || (dF = !0, (0, GF.f)(), (0, LF.i)("BABYLON.StandardMaterial", TF), uF.g.DefaultMaterialFactory = FF => new TF("default material", FF))
    }
    Object.getOwnPropertyDescriptor(TF.prototype, "decalMap") || Object.defineProperty(TF.prototype, "decalMap", (0, CF.e)("StandardMaterial", "decalMap"))
  },
  43844: (FF, cF, IF) => {
    function KF(FF) {
      return class extends FF {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  43837: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    class KF {
      constructor(FF, cF) {
        this._webGL = {
          load: FF,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: cF,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(FF) {
        const cF = 1 === FF ? this._webGPU : this._webGL;
        return cF.loaded ? void 0 : async () => {
          await this._loadAsync(cF)
        }
      }
      async _loadAsync(FF) {
        if (FF.loaded) return;
        let cF = FF.loadPromise;
        const IF = null === cF;
        IF && (cF = Promise.all(FF.load()), FF.loadPromise = cF);
        let KF = !1;
        try {
          await cF, KF = !0
        } finally {
          IF && this._completeLoad(FF, KF)
        }
      }
      _completeLoad(FF, cF) {
        FF.loaded = cF, FF.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);