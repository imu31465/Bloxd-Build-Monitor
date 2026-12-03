export const id = 323;
export const ids = [323];
export const modules = {
  44037: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI
    });
    var WI = sI(43635);

    function QI(II) {
      return class extends II {
        constructor() {
          super(...arguments);
          const II = new.target;
          if (!II[Symbol.metadata]) {
            const RI = Object.getPrototypeOf(II)?.[Symbol.metadata];
            II[Symbol.metadata] = RI ? Object.create(RI) : {}
          }
          const RI = (0, WI.c)(II[Symbol.metadata]);
          RI._imageProcessingConfiguration || (RI._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(II) {
          this._attachImageProcessingConfiguration(II), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(II) {
          II !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !II && this.rU ? this._imageProcessingConfiguration = this.rU().imageProcessingConfiguration : II && (this._imageProcessingConfiguration = II), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(II) {
          this.imageProcessingConfiguration.colorCurvesEnabled = II
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(II) {
          this.imageProcessingConfiguration.colorGradingEnabled = II
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(II) {
          this._imageProcessingConfiguration.toneMappingEnabled = II
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(II) {
          this._imageProcessingConfiguration.exposure = II
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(II) {
          this._imageProcessingConfiguration.contrast = II
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(II) {
          this._imageProcessingConfiguration.colorGradingTexture = II
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(II) {
          this._imageProcessingConfiguration.colorCurves = II
        }
      }
    }
  },
  43921: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      g: () => QI
    });
    var WI = sI(43927);

    function QI(II) {
      return class extends II {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class TI extends WI.c {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  44008: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI
    });
    var WI = sI(43623),
      QI = sI(43932),
      TI = sI(43626),
      eI = sI(43985),
      gI = sI(43927),
      MI = sI(44016),
      OI = sI(43974);
    class lI extends gI.c {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let AI = (() => {
      var II, RI, sI, gI;
      let AI, cI, zI, JI, qI, XI, wI = MI.c,
        EI = [],
        kI = [],
        bI = [],
        xI = [],
        SI = [],
        HI = [],
        pI = [],
        vI = [],
        KI = [],
        rI = [],
        dI = [],
        jI = [];
      return II = class extends wI {
        get texture() {
          return (0, WI.d)(this, RI, "f")
        }
        set texture(II) {
          (0, WI.h)(this, RI, II, "f")
        }
        get normalBlendMethod() {
          return (0, WI.d)(this, sI, "f")
        }
        set normalBlendMethod(II) {
          (0, WI.h)(this, sI, II, "f")
        }
        get isEnabled() {
          return (0, WI.d)(this, gI, "f")
        }
        set isEnabled(II) {
          (0, WI.h)(this, gI, II, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(II) {
          let TI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(II, "DetailMap", 140, new lI, TI), this._texture = null, RI.set(this, (0, WI.l)(this, EI, void 0)), this.diffuseBlendLevel = ((0, WI.l)(this, kI), (0, WI.l)(this, bI, 1)), this.roughnessBlendLevel = ((0, WI.l)(this, xI), (0, WI.l)(this, SI, 1)), this.bumpLevel = ((0, WI.l)(this, HI), (0, WI.l)(this, pI, 1)), this._normalBlendMethod = ((0, WI.l)(this, vI), QI.d.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), sI.set(this, (0, WI.l)(this, KI, void 0)), this._isEnabled = ((0, WI.l)(this, rI), !1), gI.set(this, (0, WI.l)(this, dI, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, WI.l)(this, jI), this._internalMarkAllSubMeshesAsTexturesDirty = II._dirtyCallbacks[1]
        }
        isReadyForSubMesh(II, RI, sI) {
          return !this._isEnabled || !(II._areTexturesDirty && RI.texturesEnabled && sI.getCaps().standardDerivatives && this._texture && eI.e.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(II, RI) {
          if (this._isEnabled) {
            II.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const sI = RI.iJ();
            II._areTexturesDirty && (sI.getCaps().standardDerivatives && this._texture && eI.e.DetailTextureEnabled && this._isEnabled ? ((0, OI.bb)(this._texture, II, "DETAIL"), II.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : II.DETAIL = !1)
          } else II.DETAIL = !1
        }
        bindForSubMesh(II, RI) {
          if (!this._isEnabled) return;
          const sI = this._material.isFrozen;
          II.useUbo && sI && II.isSync || this._texture && eI.e.DetailTextureEnabled && (II.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, OI.x)(this._texture, II, "detail")), RI.texturesEnabled && this._texture && eI.e.DetailTextureEnabled && II.setTexture("detailSampler", this._texture)
        }
        hasTexture(II) {
          return this._texture === II
        }
        getActiveTextures(II) {
          this._texture && II.push(this._texture)
        }
        getAnimatables(II) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && II.push(this._texture)
        }
        dispose(II) {
          II && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(II) {
          II.push("detailSampler")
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
      }, RI = new WeakMap, sI = new WeakMap, gI = new WeakMap, (() => {
        const RI = "function" === typeof Symbol && Symbol.metadata ? Object.create(wI[Symbol.metadata] ?? null) : void 0;
        AI = [(0, TI.s)("detailTexture"), (0, TI.c)("_markAllSubMeshesAsTexturesDirty")], cI = [(0, TI.D)()], zI = [(0, TI.D)()], JI = [(0, TI.D)()], qI = [(0, TI.D)(), (0, TI.c)("_markAllSubMeshesAsTexturesDirty")], XI = [(0, TI.D)(), (0, TI.c)("_markAllSubMeshesAsTexturesDirty")], (0, WI.k)(II, null, AI, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: II => "texture" in II,
            get: II => II.texture,
            set: (II, RI) => {
              II.texture = RI
            }
          },
          metadata: RI
        }, EI, kI), (0, WI.k)(II, null, qI, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: II => "normalBlendMethod" in II,
            get: II => II.normalBlendMethod,
            set: (II, RI) => {
              II.normalBlendMethod = RI
            }
          },
          metadata: RI
        }, KI, rI), (0, WI.k)(II, null, XI, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "isEnabled" in II,
            get: II => II.isEnabled,
            set: (II, RI) => {
              II.isEnabled = RI
            }
          },
          metadata: RI
        }, dI, jI), (0, WI.k)(null, null, cI, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: II => "diffuseBlendLevel" in II,
            get: II => II.diffuseBlendLevel,
            set: (II, RI) => {
              II.diffuseBlendLevel = RI
            }
          },
          metadata: RI
        }, bI, xI), (0, WI.k)(null, null, zI, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: II => "roughnessBlendLevel" in II,
            get: II => II.roughnessBlendLevel,
            set: (II, RI) => {
              II.roughnessBlendLevel = RI
            }
          },
          metadata: RI
        }, SI, HI), (0, WI.k)(null, null, JI, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: II => "bumpLevel" in II,
            get: II => II.bumpLevel,
            set: (II, RI) => {
              II.bumpLevel = RI
            }
          },
          metadata: RI
        }, pI, vI), RI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RI
        })
      })(), II
    })()
  },
  43927: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI {
      constructor(II) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = II, II)
          for (const RI in II) Object.prototype.hasOwnProperty.call(II, RI) && this._setDefaultValue(RI)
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
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || II, this._isDirty = !0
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
        for (const II of Object.keys(this)) "_" !== II[0] && this._keys.push(II);
        if (this._externalProperties)
          for (const II in this._externalProperties) - 1 === this._keys.indexOf(II) && this._keys.push(II)
      }
      isEqual(II) {
        if (this._keys.length !== II._keys.length) return !1;
        for (let RI = 0; RI < this._keys.length; RI++) {
          const sI = this._keys[RI];
          if (this[sI] !== II[sI]) return !1
        }
        return !0
      }
      cloneTo(II) {
        this._keys.length !== II._keys.length && (II._keys = this._keys.slice(0));
        for (let RI = 0; RI < this._keys.length; RI++) {
          const sI = this._keys[RI];
          II[sI] = this[sI]
        }
      }
      reset() {
        for (const II of this._keys) this._setDefaultValue(II)
      }
      _setDefaultValue(II) {
        const RI = this._externalProperties?.[II]?.type ?? typeof this[II],
          sI = this._externalProperties?.[II]?.default;
        switch (RI) {
          case "number":
            this[II] = sI ?? 0;
            break;
          case "string":
            this[II] = sI ?? "";
            break;
          default:
            this[II] = sI ?? !1
        }
      }
      toString() {
        let II = "";
        for (let RI = 0; RI < this._keys.length; RI++) {
          const sI = this._keys[RI],
            WI = this[sI];
          switch (typeof WI) {
            case "number":
            case "string":
              II += "#define " + sI + " " + WI + "\n";
              break;
            default:
              WI && (II += "#define " + sI + "\n")
          }
        }
        return II
      }
    }
  },
  44025: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      f: () => eI,
      i: () => TI
    });
    var WI, QI = sI(40244);

    function TI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const WI = RI(II);
      if (!Number.isInteger(WI) || WI < 0 || WI > sI) throw new Error(`Invalid geometry object ID ${WI} for mesh "${II.name}". Object IDs must be integers between 0 and 0x${sI.toString(16).toUpperCase()}.`);
      return WI
    }

    function eI(II, RI) {
      const sI = RI(II);
      if (!Number.isInteger(sI) || sI < 0 || sI > 255 || 0 !== sI && 0 === (63 & sI)) throw new Error(`Invalid geometry mesh-blending tag ${sI} for mesh "${II.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return sI
    }! function(II) {
      II[II.Zero = 0] = "Zero", II[II.One = 1] = "One", II[II.MaxViewZ = 2] = "MaxViewZ", II[II.NoClear = 3] = "NoClear"
    }(WI || (WI = {}));
    class gI {
      static CreateConfiguration(II) {
        return gI._Configurations[II] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: QI.c.Zero(),
          currentViewProjection: QI.c.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, gI._Configurations[II]
      }
      static DeleteConfiguration(II) {
        delete gI._Configurations[II]
      }
      static GetConfiguration(II) {
        return gI._Configurations[II]
      }
      static _PrepareConfiguration(II, RI, sI) {
        const WI = gI._Configurations[II];
        WI._attachments = RI, WI._colorAttachments = sI, WI._mrtCount = RI.length;
        let QI = "#define PREPASS\n";
        for (const TI of gI.GeometryTextureDescriptions) {
          const II = WI.defines[TI.defineIndex];
          void 0 !== II && (QI += `#define ${TI.define}\n#define ${TI.defineIndex} ${II}\n`)
        }
        WI.objectIdIsRedFormat && (QI += "#define PREPASS_OBJECT_ID_R8\n"), WI._defines = QI + `#define SCENE_MRT_COUNT ${RI.length}\n`
      }
      static _PrepareStringDefines(II, RI) {
        const sI = gI._Configurations[II];
        return !!sI?._defines && (RI.push(sI._defines), !0)
      }
      static _BindAttachmentsForEffect(II, RI) {
        const sI = gI._Configurations[II.currentRenderPassId];
        return !sI?._attachments || (II.bindAttachments(RI._multiTarget ? sI._attachments : sI._colorAttachments), RI._multiTarget || void 0 !== sI.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(II) {
        const RI = gI._Configurations[II.currentRenderPassId];
        RI?._colorAttachments && II.bindAttachments(RI._colorAttachments)
      }
      static _BindColorAttachments(II) {
        const RI = gI._Configurations[II.currentRenderPassId];
        return !RI?._colorAttachments || (II.bindAttachments(RI._colorAttachments), void 0 !== RI.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(II) {
        const RI = gI._Configurations[II.currentRenderPassId];
        return !RI?._colorAttachments || void 0 !== RI.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(II, RI) {
        const sI = gI._Configurations[II.currentRenderPassId];
        if (!sI) return;
        const WI = II.getAlphaMode(),
          QI = void 0 === sI.defines.PREPASS_COLOR_INDEX || 2 === WI || 1 === WI || 17 === WI;
        RI.setFloat("geometryZeroAlphaDiscard", QI ? 1 : 0)
      }
      static AddUniformsAndSamplers(II, RI) {
        II.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(II, RI) {
        for (const sI of RI)
          if (sI.HZ)
            for (const RI of sI.HZ) RI._removeDrawWrapper(II)
      }
      static PrepareDefines(II, RI, sI) {
        if (!sI._arePrePassDirty) return;
        const WI = gI._Configurations[II];
        if (!WI) return;
        sI.PREPASS = !0;
        let QI = 0;
        for (let TI = 0; TI < gI.GeometryTextureDescriptions.length; TI++) {
          const II = gI.GeometryTextureDescriptions[TI],
            RI = II.define,
            eI = II.defineIndex,
            MI = WI.defines[eI];
          void 0 !== MI ? (sI[RI] = !0, sI[eI] = MI, QI++) : (sI[RI] = !1, delete sI[eI])
        }
        sI.PREPASS_OBJECT_ID_R8 = WI.objectIdIsRedFormat, sI.SCENE_MRT_COUNT = WI._mrtCount ?? QI, sI.BONES_VELOCITY_ENABLED = RI.useBones && RI.computeBonesUsingShaders && RI.skeleton && !RI.skeleton.isUsingTextureForMatrices && -1 === WI.excludedSkinnedMesh.indexOf(RI)
      }
      static Bind(II, RI, sI, WI, QI) {
        const MI = gI._Configurations[II];
        if (!MI) return;
        const OI = sI.rU(),
          lI = OI.iJ();
        if (MI.reverseCulling && lI.setStateCullFaceType(OI._mirroredCameraPosition ? QI.cullBackFaces : !QI.cullBackFaces), void 0 !== MI.defines.PREPASS_OBJECT_ID_INDEX) {
          const II = MI.objectIdIsRedFormat ? 255 : 16777215;
          let WI = sI.uniqueId;
          if (MI.objectIdProvider) WI = TI(sI, MI.objectIdProvider, II);
          else if (WI > II) throw new Error(`Invalid geometry object ID ${WI} for mesh "${sI.name}". Object IDs must be integers between 0 and 0x${II.toString(16).toUpperCase()}.`);
          RI.setFloat("objectId", WI)
        }
        if (void 0 !== MI.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const II = MI.meshBlendTagProvider ? eI(sI, MI.meshBlendTagProvider) : sI.meshBlendingTag;
          RI.setInt("meshBlendTag", II)
        }
        if (void 0 !== MI.defines.PREPASS_VELOCITY_INDEX || void 0 !== MI.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const II = MI._currentWorldMatrices ?? (MI._currentWorldMatrices = {}),
            QI = MI._worldMatrixFrameIds ?? (MI._worldMatrixFrameIds = {});
          if (II[sI.uniqueId] || (II[sI.uniqueId] = WI.clone(), MI.previousWorldMatrices[sI.uniqueId] = WI.clone()), QI[sI.uniqueId] !== lI.frameId && (MI.previousWorldMatrices[sI.uniqueId].VV(II[sI.uniqueId]), QI[sI.uniqueId] = lI.frameId), II[sI.uniqueId].VV(WI), -1 === MI.lastUpdateFrameId ? (MI.lastUpdateFrameId = lI.frameId, MI.previousViewProjection.VV(OI.getTransformMatrix()), MI.currentViewProjection.VV(OI.getTransformMatrix())) : MI.currentViewProjection.updateFlag !== OI.getTransformMatrix().updateFlag ? (MI.lastUpdateFrameId = lI.frameId, MI.previousViewProjection.VV(MI.currentViewProjection), MI.currentViewProjection.VV(OI.getTransformMatrix())) : MI.lastUpdateFrameId !== lI.frameId && (MI.lastUpdateFrameId = lI.frameId, MI.previousViewProjection.VV(MI.currentViewProjection)), RI.setMatrix("previousWorld", MI.previousWorldMatrices[sI.uniqueId]), RI.setMatrix("previousViewProjection", MI.previousViewProjection), sI.useBones && sI.computeBonesUsingShaders && sI.skeleton) {
            const II = sI.skeleton;
            if (!II.isUsingTextureForMatrices || -1 === RI.getUniformIndex("boneTextureInfo")) {
              const WI = II.getTransformMatrices(sI);
              WI && (MI.previousBones[sI.uniqueId] || (MI.previousBones[sI.uniqueId] = WI.slice()), RI.setMatrices("mPreviousBones", MI.previousBones[sI.uniqueId]), MI.previousBones[sI.uniqueId].set(WI))
            }
          }
        }
      }
    }
    gI.GeometryTextureDescriptions = [{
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
    }], gI._Configurations = {}
  },
  44016: (II, RI, sI) => {
    sI.d(RI, {
      c: () => cI,
      e: () => JI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(43518),
      eI = sI(43483);
    const gI = new RegExp("^([gimus]+)!");
    class MI {
      constructor(II) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = II, this._scene = II.rU(), this._engine = this._scene.iJ()
      }
      _addPlugin(II) {
        for (let WI = 0; WI < this._plugins.length; ++WI)
          if (this._plugins[WI].name === II.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !II.isCompatible(this._material.shaderLanguage)) throw `The plugin "${II.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const RI = II.getClassName();
        MI._MaterialPluginClassToMainDefine[RI] || (MI._MaterialPluginClassToMainDefine[RI] = "MATERIALPLUGIN_" + ++MI._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (II, RI) => this._handlePluginEvent(II, RI), this._plugins.push(II), this._plugins.sort(((II, RI) => II.priority - RI.priority)), this._codeInjectionPoints = {};
        const sI = {};
        sI[MI._MaterialPluginClassToMainDefine[RI]] = {
          type: "boolean",
          default: !0
        };
        for (const WI of this._plugins) WI.collectDefines(sI), this._collectPointNames("vertex", WI.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", WI.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = sI, !0
      }
      _activatePlugin(II) {
        -1 === this._activePlugins.indexOf(II) && (this._activePlugins.push(II), this._activePlugins.sort(((II, RI) => II.priority - RI.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), II.registerForExtraEvents && (this._activePluginsForExtraEvents.push(II), this._activePluginsForExtraEvents.sort(((II, RI) => II.priority - RI.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(II) {
        for (let RI = 0; RI < this._plugins.length; ++RI)
          if (this._plugins[RI].name === II) return this._plugins[RI];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(II) {
        let RI = !0;
        for (const sI of this._activePlugins) RI = RI && sI.isReadyForSubMesh(II.defines, this._scene, this._engine, II.subMesh);
        II.isReadyForSubMesh = RI
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(II) {
        for (const RI of this._activePlugins) RI.prepareDefinesBeforeAttributes(II.defines, this._scene, II.mesh)
      }
      _handlePluginEventPrepareDefines(II) {
        for (const RI of this._activePlugins) RI.prepareDefines(II.defines, this._scene, II.mesh)
      }
      _handlePluginEventHardBindForSubMesh(II) {
        for (const RI of this._activePluginsForExtraEvents) RI.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, II.subMesh)
      }
      _handlePluginEventBindForSubMesh(II) {
        for (const RI of this._activePlugins) RI.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, II.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(II) {
        let RI = !1;
        for (const sI of this._activePluginsForExtraEvents)
          if (RI = sI.hasRenderTargetTextures(), RI) break;
        II.hasRenderTargetTextures = RI
      }
      _handlePluginEventFillRenderTargetTextures(II) {
        for (const RI of this._activePluginsForExtraEvents) RI.fillRenderTargetTextures(II.renderTargets)
      }
      _handlePluginEvent(II, RI) {
        switch (II) {
          case 512: {
            const II = RI;
            for (const RI of this._activePlugins) RI.getActiveTextures(II.activeTextures);
            break
          }
          case 256: {
            const II = RI;
            for (const RI of this._activePlugins) RI.getAnimatables(II.animatables);
            break
          }
          case 1024: {
            const II = RI;
            let sI = !1;
            for (const RI of this._activePlugins)
              if (sI = RI.hasTexture(II.texture), sI) break;
            II.hasTexture = sI;
            break
          }
          case 2: {
            const II = RI;
            for (const RI of this._plugins) RI.dispose(II.forceDisposeTextures);
            break
          }
          case 4:
            RI.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const II = RI;
            for (const RI of this._activePlugins) II.fallbackRank = RI.addFallbacks(II.defines, II.fallbacks, II.fallbackRank), RI.getAttributes(II.attributes, this._scene, II.mesh);
            this._uniformList.length > 0 && II.uniforms.push(...this._uniformList), this._samplerList.length > 0 && II.samplers.push(...this._samplerList), this._uboList.length > 0 && II.uniformBuffersNames.push(...this._uboList), II.customCode = this._injectCustomCode(II, II.customCode);
            break
          }
          case 8: {
            const II = RI;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const sI = 1 === this._material.shaderLanguage;
            for (const RI of this._plugins) {
              const WI = RI.getUniforms(this._material.shaderLanguage);
              if (WI) {
                if (WI.ubo)
                  for (const RI of WI.ubo) {
                    if (RI.size && RI.type) {
                      const WI = RI.arraySize ?? 0;
                      if (II.ubo.addUniform(RI.name, RI.size, WI), sI) {
                        let II;
                        switch (RI.type) {
                          case "mat4":
                            II = "mat4x4f";
                            break;
                          case "float":
                            II = "f32";
                            break;
                          default:
                            II = `${RI.type}f`
                        }
                        this._uboDeclaration += WI > 0 ? `uniform ${RI.name}: array<${II}, ${WI}>;\n` : `uniform ${RI.name}: ${II};\n`
                      } else this._uboDeclaration += `${RI.type} ${RI.name}${WI>0?`[${WI}]`:""};\n`
                    }
                    this._uniformList.push(RI.name)
                  }
                WI.vertex && (this._vertexDeclaration += WI.vertex + "\n"), WI.fragment && (this._fragmentDeclaration += WI.fragment + "\n"), WI.externalUniforms && this._uniformList.push(...WI.externalUniforms)
              }
              RI.getSamplers(this._samplerList), RI.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(II, RI) {
        if (RI)
          for (const sI in RI) this._codeInjectionPoints[II] || (this._codeInjectionPoints[II] = {}), this._codeInjectionPoints[II][sI] = !0
      }
      _injectCustomCode(II, RI) {
        return (sI, WI) => {
          RI && (WI = RI(sI, WI)), this._uboDeclaration && (WI = WI.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (WI = WI.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (WI = WI.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const QI = this._codeInjectionPoints?.[sI];
          if (!QI) return WI;
          let MI = null;
          for (let RI in QI) {
            let QI = "";
            for (const WI of this._activePlugins) {
              const gI = this._material.shaderLanguage;
              let OI = WI.getCustomCode(sI, gI)?.[RI];
              OI && (WI.resolveIncludes && (null === MI && (MI = {
                defines: [],
                indexParameters: II.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: eI.d.GetShadersRepository(gI),
                includesShadersStore: eI.d.GetIncludesShadersStore(gI),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                OeI: this._engine.OeI,
                processCodeAfterIncludes: void 0
              }), MI.isFragment = "fragment" === sI, (0, TI.j)(OI, MI, (II => OI = II))), QI += OI + "\n")
            }
            if (QI.length > 0)
              if ("!" === RI.charAt(0)) {
                RI = RI.substring(1);
                let II = "g";
                if ("!" === RI.charAt(0)) II = "", RI = RI.substring(1);
                else {
                  const sI = gI.exec(RI);
                  sI && sI.length >= 2 && (II = sI[1], RI = RI.substring(II.length + 1))
                }
                II.indexOf("g") < 0 && (II += "g");
                const sI = new RegExp(RI, II);
                let TI = sI.exec(WI);
                for (; null !== TI;) {
                  const {
                    index: II
                  } = TI, RI = OI(QI, TI);
                  WI = WI.substring(0, II) + RI + WI.substring(II + TI[0].length), sI.lastIndex = II + RI.length, TI = sI.exec(WI)
                }
              } else {
                const II = "#define " + RI;
                WI = WI.replace(II, "\n" + QI + "\n" + II)
              }
          }
          return WI
        }
      }
    }
    MI._MaterialPluginClassToMainDefine = {}, MI._MaterialPluginCounter = 0;

    function OI(II, RI) {
      return II.replace(/\$(\d+)/g, ((II, sI) => {
        const WI = Number(sI);
        return WI < RI.length ? RI[WI] : ""
      }))
    }
    var lI = sI(43645),
      AI = sI(40277);
    let cI = (() => {
        var II;
        let RI, sI, TI, eI, gI = [],
          OI = [],
          AI = [],
          cI = [],
          zI = [],
          JI = [],
          qI = [],
          XI = [];
        return II = class {
          isCompatible(II) {
            return 0 === II
          }
          _enable(II) {
            II && this._pluginManager._activatePlugin(this)
          }
          constructor(II, RI, sI, QI) {
            let TI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              eI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              lI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, WI.l)(this, gI, void 0), this.priority = ((0, WI.l)(this, OI), (0, WI.l)(this, AI, 500)), this.resolveIncludes = ((0, WI.l)(this, cI), (0, WI.l)(this, zI, !1)), this.registerForExtraEvents = ((0, WI.l)(this, JI), (0, WI.l)(this, qI, !1)), this.doNotSerialize = ((0, WI.l)(this, XI), !1), this._material = II, this.name = RI, this.priority = sI, this.resolveIncludes = lI, II.pluginManager || (II.pluginManager = new MI(II), II.aU.add((() => {
              II.pluginManager = void 0
            }))), this._pluginDefineNames = QI, this._pluginManager = II.pluginManager, TI && this._pluginManager._addPlugin(this), eI && this._enable(!0), this.markAllDefinesAsDirty = II._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(II, RI, sI, WI) {
            return !0
          }
          hardBindForSubMesh(II, RI, sI, WI) {}
          bindForSubMesh(II, RI, sI, WI) {}
          dispose(II) {}
          getCustomCode(II) {
            return null
          }
          collectDefines(II) {
            if (this._pluginDefineNames)
              for (const RI of Object.keys(this._pluginDefineNames)) {
                if ("_" === RI[0]) continue;
                const sI = typeof this._pluginDefineNames[RI];
                II[RI] = {
                  type: "number" === sI ? "number" : "string" === sI ? "string" : "boolean" === sI ? "boolean" : "object",
                  default: this._pluginDefineNames[RI]
                }
              }
          }
          prepareDefinesBeforeAttributes(II, RI, sI) {}
          prepareDefines(II, RI, sI) {}
          hasTexture(II) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(II) {}
          getActiveTextures(II) {}
          getAnimatables(II) {}
          addFallbacks(II, RI, sI) {
            return sI
          }
          getSamplers(II) {}
          getAttributes(II, RI, sI) {}
          getUniformBuffersNames(II) {}
          getUniforms() {
            return {}
          }
          copyTo(II) {
            lI.c.Clone((() => II), this)
          }
          serialize() {
            return lI.c.Serialize(this)
          }
          parse(II, RI, sI) {
            lI.c.Parse((() => this), II, RI, sI)
          }
        }, (() => {
          const MI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], eI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: II => "name" in II,
              get: II => II.name,
              set: (II, RI) => {
                II.name = RI
              }
            },
            metadata: MI
          }, gI, OI), (0, WI.k)(null, null, sI, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: II => "priority" in II,
              get: II => II.priority,
              set: (II, RI) => {
                II.priority = RI
              }
            },
            metadata: MI
          }, AI, cI), (0, WI.k)(null, null, TI, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: II => "resolveIncludes" in II,
              get: II => II.resolveIncludes,
              set: (II, RI) => {
                II.resolveIncludes = RI
              }
            },
            metadata: MI
          }, zI, JI), (0, WI.k)(null, null, eI, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: II => "registerForExtraEvents" in II,
              get: II => II.registerForExtraEvents,
              set: (II, RI) => {
                II.registerForExtraEvents = RI
              }
            },
            metadata: MI
          }, qI, XI), MI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: MI
          })
        })(), II
      })(),
      zI = !1;

    function JI() {
      zI || (zI = !0, (0, AI.e)("BABYLON.MaterialPluginBase", cI))
    }
  },
  43915: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(II) {
        II.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(II) {}
      bindForSubMesh(II, RI, sI, WI, QI) {
        if (RI.prePassRenderer && RI.prePassRenderer.enabled && RI.prePassRenderer.currentRTisSceneRT && (-1 !== RI.prePassRenderer.getIndex(2) || -1 !== RI.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[sI.uniqueId] || (this.previousWorldMatrices[sI.uniqueId] = WI.clone()), this.previousViewProjection || (this.previousViewProjection = RI.getTransformMatrix().clone(), this.currentViewProjection = RI.getTransformMatrix().clone());
          const QI = RI.iJ();
          this.currentViewProjection.updateFlag !== RI.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = QI.frameId, this.previousViewProjection.VV(this.currentViewProjection), this.currentViewProjection.VV(RI.getTransformMatrix())) : this._lastUpdateFrameId !== QI.frameId && (this._lastUpdateFrameId = QI.frameId, this.previousViewProjection.VV(this.currentViewProjection)), II.setMatrix("previousWorld", this.previousWorldMatrices[sI.uniqueId]), II.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[sI.uniqueId] = WI.clone()
        }
      }
    }
  },
  44035: (II, RI, sI) => {
    function WI(II) {
      return class extends II {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    sI.d(RI, {
      d: () => WI
    })
  },
  43904: (II, RI, sI) => {
    sI.d(RI, {
      StandardMaterial: () => WI.h
    });
    var WI = sI(43906);
    (0, WI.e)()
  },
  43906: (II, RI, sI) => {
    sI.d(RI, {
      e: () => iI,
      h: () => CI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(43738),
      eI = sI(43714),
      gI = sI(40354),
      MI = sI(43774),
      OI = sI(43915),
      lI = sI(43921),
      AI = sI(43746),
      cI = sI(43932),
      zI = sI(43927),
      JI = sI(43993),
      qI = sI(43985),
      XI = sI(44e3),
      wI = sI(44008),
      EI = sI(43982),
      kI = sI(44018),
      bI = sI(43974),
      xI = sI(43645),
      SI = sI(44021),
      HI = sI(44025),
      pI = sI(44028),
      vI = sI(44035),
      KI = sI(44037),
      rI = sI(40277),
      dI = sI(43516);
    const jI = {
      effect: null,
      subMesh: null
    };
    class nI extends((0, vI.d)((0, pI.b)(zI.c))) {}
    class ZI extends((0, lI.g)(nI)) {
      constructor(II) {
        super(II), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class LI extends((0, KI.d)(JI.e)) {}
    let CI = (() => {
        var II, RI, lI, zI, pI, vI, KI, rI, dI, nI, CI, FI, iI, mI, VI, DI, BI, tI, fI, YI, UI, GI, uI, NI, aI, oI, PI, yI, hI, IR, RR, sR, WR;
        let QR, TR, eR, gR, MR, OR, lR, AR, cR, zR, JR, qR, XR, wR, ER, kR, bR, xR, SR, HR, pR, vR, KR, rR, dR, jR, nR, ZR, LR, CR, FR, iR, mR, VR, DR, BR, tR, fR, YR, UR, GR, uR, NR, aR, oR, PR, yR, hR, Is, Rs, ss, Ws, Qs, Ts, es, gs, Ms, Os, ls, As, cs, zs, qs, Xs, ws, Es, ks, bs, xs, Ss, Hs, ps, vs, Ks = LI,
          rs = [],
          ds = [],
          ns = [],
          Zs = [],
          Ls = [],
          Cs = [],
          Fs = [],
          is = [],
          ms = [],
          Vs = [],
          Ds = [],
          Bs = [],
          ts = [],
          fs = [],
          Ys = [],
          Us = [],
          Gs = [],
          us = [],
          Ns = [],
          as = [],
          os = [],
          Ps = [],
          ys = [],
          hs = [],
          IW = [],
          RW = [],
          sW = [],
          WW = [],
          QW = [],
          TW = [],
          eW = [],
          gW = [],
          MW = [],
          OW = [],
          lW = [],
          AW = [],
          cW = [],
          zW = [],
          JW = [],
          qW = [],
          XW = [],
          wW = [],
          EW = [],
          kW = [],
          bW = [],
          xW = [],
          SW = [],
          HW = [],
          pW = [],
          vW = [],
          KW = [],
          rW = [],
          dW = [],
          jW = [],
          nW = [],
          ZW = [],
          LW = [],
          CW = [],
          FW = [],
          iW = [],
          mW = [],
          VW = [],
          DW = [],
          BW = [],
          tW = [],
          fW = [],
          YW = [],
          UW = [],
          GW = [],
          uW = [],
          NW = [],
          aW = [],
          oW = [],
          PW = [],
          yW = [],
          hW = [],
          IQ = [],
          RQ = [],
          sQ = [],
          WQ = [],
          QQ = [],
          TQ = [],
          eQ = [],
          gQ = [],
          MQ = [],
          OQ = [],
          lQ = [],
          AQ = [],
          cQ = [],
          zQ = [],
          JQ = [],
          qQ = [],
          XQ = [],
          wQ = [],
          EQ = [],
          kQ = [],
          bQ = [],
          xQ = [],
          SQ = [],
          HQ = [],
          pQ = [],
          vQ = [],
          KQ = [],
          rQ = [],
          dQ = [],
          jQ = [],
          nQ = [],
          ZQ = [],
          LQ = [],
          CQ = [],
          FQ = [],
          iQ = [],
          mQ = [],
          VQ = [],
          DQ = [],
          BQ = [],
          tQ = [],
          fQ = [],
          YQ = [],
          UQ = [],
          GQ = [],
          uQ = [],
          NQ = [],
          aQ = [],
          oQ = [],
          PQ = [],
          yQ = [],
          hQ = [],
          IT = [],
          RT = [],
          sT = [],
          WT = [],
          QT = [],
          TT = [],
          eT = [],
          gT = [],
          MT = [],
          OT = [],
          lT = [],
          AT = [],
          cT = [],
          zT = [],
          JT = [],
          qT = [],
          XT = [],
          wT = [];
        return II = class extends Ks {
          get diffuseTexture() {
            return (0, WI.d)(this, RI, "f")
          }
          set diffuseTexture(II) {
            (0, WI.h)(this, RI, II, "f")
          }
          get ambientTexture() {
            return (0, WI.d)(this, lI, "f")
          }
          set ambientTexture(II) {
            (0, WI.h)(this, lI, II, "f")
          }
          get opacityTexture() {
            return (0, WI.d)(this, zI, "f")
          }
          set opacityTexture(II) {
            (0, WI.h)(this, zI, II, "f")
          }
          get reflectionTexture() {
            return (0, WI.d)(this, pI, "f")
          }
          set reflectionTexture(II) {
            (0, WI.h)(this, pI, II, "f")
          }
          get emissiveTexture() {
            return (0, WI.d)(this, vI, "f")
          }
          set emissiveTexture(II) {
            (0, WI.h)(this, vI, II, "f")
          }
          get specularTexture() {
            return (0, WI.d)(this, KI, "f")
          }
          set specularTexture(II) {
            (0, WI.h)(this, KI, II, "f")
          }
          get bumpTexture() {
            return (0, WI.d)(this, rI, "f")
          }
          set bumpTexture(II) {
            (0, WI.h)(this, rI, II, "f")
          }
          get lightmapTexture() {
            return (0, WI.d)(this, dI, "f")
          }
          set lightmapTexture(II) {
            (0, WI.h)(this, dI, II, "f")
          }
          get refractionTexture() {
            return (0, WI.d)(this, nI, "f")
          }
          set refractionTexture(II) {
            (0, WI.h)(this, nI, II, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, WI.d)(this, CI, "f")
          }
          set useAlphaFromDiffuseTexture(II) {
            (0, WI.h)(this, CI, II, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, WI.d)(this, FI, "f")
          }
          set useEmissiveAsIllumination(II) {
            (0, WI.h)(this, FI, II, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, WI.d)(this, iI, "f")
          }
          set linkEmissiveWithDiffuse(II) {
            (0, WI.h)(this, iI, II, "f")
          }
          get useSpecularOverAlpha() {
            return (0, WI.d)(this, mI, "f")
          }
          set useSpecularOverAlpha(II) {
            (0, WI.h)(this, mI, II, "f")
          }
          get useReflectionOverAlpha() {
            return (0, WI.d)(this, VI, "f")
          }
          set useReflectionOverAlpha(II) {
            (0, WI.h)(this, VI, II, "f")
          }
          get disableLighting() {
            return (0, WI.d)(this, DI, "f")
          }
          set disableLighting(II) {
            (0, WI.h)(this, DI, II, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, WI.d)(this, BI, "f")
          }
          set useObjectSpaceNormalMap(II) {
            (0, WI.h)(this, BI, II, "f")
          }
          get useParallax() {
            return (0, WI.d)(this, tI, "f")
          }
          set useParallax(II) {
            (0, WI.h)(this, tI, II, "f")
          }
          get useParallaxOcclusion() {
            return (0, WI.d)(this, fI, "f")
          }
          set useParallaxOcclusion(II) {
            (0, WI.h)(this, fI, II, "f")
          }
          get roughness() {
            return (0, WI.d)(this, YI, "f")
          }
          set roughness(II) {
            (0, WI.h)(this, YI, II, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, WI.d)(this, UI, "f")
          }
          set useLightmapAsShadowmap(II) {
            (0, WI.h)(this, UI, II, "f")
          }
          get diffuseFresnelParameters() {
            return (0, WI.d)(this, GI, "f")
          }
          set diffuseFresnelParameters(II) {
            (0, WI.h)(this, GI, II, "f")
          }
          get opacityFresnelParameters() {
            return (0, WI.d)(this, uI, "f")
          }
          set opacityFresnelParameters(II) {
            (0, WI.h)(this, uI, II, "f")
          }
          get reflectionFresnelParameters() {
            return (0, WI.d)(this, NI, "f")
          }
          set reflectionFresnelParameters(II) {
            (0, WI.h)(this, NI, II, "f")
          }
          get refractionFresnelParameters() {
            return (0, WI.d)(this, aI, "f")
          }
          set refractionFresnelParameters(II) {
            (0, WI.h)(this, aI, II, "f")
          }
          get emissiveFresnelParameters() {
            return (0, WI.d)(this, oI, "f")
          }
          set emissiveFresnelParameters(II) {
            (0, WI.h)(this, oI, II, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, WI.d)(this, PI, "f")
          }
          set useReflectionFresnelFromSpecular(II) {
            (0, WI.h)(this, PI, II, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, WI.d)(this, yI, "f")
          }
          set useGlossinessFromSpecularMapAlpha(II) {
            (0, WI.h)(this, yI, II, "f")
          }
          get maxSimultaneousLights() {
            return (0, WI.d)(this, hI, "f")
          }
          set maxSimultaneousLights(II) {
            (0, WI.h)(this, hI, II, "f")
          }
          get invertNormalMapX() {
            return (0, WI.d)(this, IR, "f")
          }
          set invertNormalMapX(II) {
            (0, WI.h)(this, IR, II, "f")
          }
          get invertNormalMapY() {
            return (0, WI.d)(this, RR, "f")
          }
          set invertNormalMapY(II) {
            (0, WI.h)(this, RR, II, "f")
          }
          get twoSidedLighting() {
            return (0, WI.d)(this, sR, "f")
          }
          set twoSidedLighting(II) {
            (0, WI.h)(this, sR, II, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, WI.d)(this, WR, "f")
          }
          set applyDecalMapAfterDetailMap(II) {
            (0, WI.h)(this, WR, II, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(sI, QI) {
            super(sI, QI, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || II.ForceGLSL), this._diffuseTexture = (0, WI.l)(this, rs, null), RI.set(this, ((0, WI.l)(this, ds), (0, WI.l)(this, ns, void 0))), this._ambientTexture = ((0, WI.l)(this, Zs), (0, WI.l)(this, Ls, null)), lI.set(this, ((0, WI.l)(this, Cs), (0, WI.l)(this, Fs, void 0))), this._opacityTexture = ((0, WI.l)(this, is), (0, WI.l)(this, ms, null)), zI.set(this, ((0, WI.l)(this, Vs), (0, WI.l)(this, Ds, void 0))), this._reflectionTexture = ((0, WI.l)(this, Bs), (0, WI.l)(this, ts, null)), pI.set(this, ((0, WI.l)(this, fs), (0, WI.l)(this, Ys, void 0))), this._emissiveTexture = ((0, WI.l)(this, Us), (0, WI.l)(this, Gs, null)), vI.set(this, ((0, WI.l)(this, us), (0, WI.l)(this, Ns, void 0))), this._specularTexture = ((0, WI.l)(this, as), (0, WI.l)(this, os, null)), KI.set(this, ((0, WI.l)(this, Ps), (0, WI.l)(this, ys, void 0))), this._bumpTexture = ((0, WI.l)(this, hs), (0, WI.l)(this, IW, null)), rI.set(this, ((0, WI.l)(this, RW), (0, WI.l)(this, sW, void 0))), this._lightmapTexture = ((0, WI.l)(this, WW), (0, WI.l)(this, QW, null)), dI.set(this, ((0, WI.l)(this, TW), (0, WI.l)(this, eW, void 0))), this._refractionTexture = ((0, WI.l)(this, gW), (0, WI.l)(this, MW, null)), nI.set(this, ((0, WI.l)(this, OW), (0, WI.l)(this, lW, void 0))), this.ambientColor = ((0, WI.l)(this, AW), (0, WI.l)(this, cW, new gI.e(0, 0, 0))), this.diffuseColor = ((0, WI.l)(this, zW), (0, WI.l)(this, JW, new gI.e(1, 1, 1))), this.specularColor = ((0, WI.l)(this, qW), (0, WI.l)(this, XW, new gI.e(1, 1, 1))), this.emissiveColor = ((0, WI.l)(this, wW), (0, WI.l)(this, EW, new gI.e(0, 0, 0))), this.specularPower = ((0, WI.l)(this, kW), (0, WI.l)(this, bW, 64)), this._useAlphaFromDiffuseTexture = ((0, WI.l)(this, xW), (0, WI.l)(this, SW, !1)), CI.set(this, ((0, WI.l)(this, HW), (0, WI.l)(this, pW, void 0))), this._useEmissiveAsIllumination = ((0, WI.l)(this, vW), (0, WI.l)(this, KW, !1)), FI.set(this, ((0, WI.l)(this, rW), (0, WI.l)(this, dW, void 0))), this._linkEmissiveWithDiffuse = ((0, WI.l)(this, jW), (0, WI.l)(this, nW, !1)), iI.set(this, ((0, WI.l)(this, ZW), (0, WI.l)(this, LW, void 0))), this._useSpecularOverAlpha = ((0, WI.l)(this, CW), (0, WI.l)(this, FW, !1)), mI.set(this, ((0, WI.l)(this, iW), (0, WI.l)(this, mW, void 0))), this._useReflectionOverAlpha = ((0, WI.l)(this, VW), (0, WI.l)(this, DW, !1)), VI.set(this, ((0, WI.l)(this, BW), (0, WI.l)(this, tW, void 0))), this._disableLighting = ((0, WI.l)(this, fW), (0, WI.l)(this, YW, !1)), DI.set(this, ((0, WI.l)(this, UW), (0, WI.l)(this, GW, void 0))), this._useObjectSpaceNormalMap = ((0, WI.l)(this, uW), (0, WI.l)(this, NW, !1)), BI.set(this, ((0, WI.l)(this, aW), (0, WI.l)(this, oW, void 0))), this._useParallax = ((0, WI.l)(this, PW), (0, WI.l)(this, yW, !1)), tI.set(this, ((0, WI.l)(this, hW), (0, WI.l)(this, IQ, void 0))), this._useParallaxOcclusion = ((0, WI.l)(this, RQ), (0, WI.l)(this, sQ, !1)), fI.set(this, ((0, WI.l)(this, WQ), (0, WI.l)(this, QQ, void 0))), this.parallaxScaleBias = ((0, WI.l)(this, TQ), (0, WI.l)(this, eQ, .05)), this._roughness = ((0, WI.l)(this, gQ), (0, WI.l)(this, MQ, 0)), YI.set(this, ((0, WI.l)(this, OQ), (0, WI.l)(this, lQ, void 0))), this.indexOfRefraction = ((0, WI.l)(this, AQ), (0, WI.l)(this, cQ, .98)), this.invertRefractionY = ((0, WI.l)(this, zQ), (0, WI.l)(this, JQ, !0)), this.alphaCutOff = ((0, WI.l)(this, qQ), (0, WI.l)(this, XQ, .4)), this._useLightmapAsShadowmap = ((0, WI.l)(this, wQ), (0, WI.l)(this, EQ, !1)), UI.set(this, ((0, WI.l)(this, kQ), (0, WI.l)(this, bQ, void 0))), this._diffuseFresnelParameters = ((0, WI.l)(this, xQ), (0, WI.l)(this, SQ, void 0)), GI.set(this, ((0, WI.l)(this, HQ), (0, WI.l)(this, pQ, void 0))), this._opacityFresnelParameters = ((0, WI.l)(this, vQ), (0, WI.l)(this, KQ, void 0)), uI.set(this, ((0, WI.l)(this, rQ), (0, WI.l)(this, dQ, void 0))), this._reflectionFresnelParameters = ((0, WI.l)(this, jQ), (0, WI.l)(this, nQ, void 0)), NI.set(this, ((0, WI.l)(this, ZQ), (0, WI.l)(this, LQ, void 0))), this._refractionFresnelParameters = ((0, WI.l)(this, CQ), (0, WI.l)(this, FQ, void 0)), aI.set(this, ((0, WI.l)(this, iQ), (0, WI.l)(this, mQ, void 0))), this._emissiveFresnelParameters = ((0, WI.l)(this, VQ), (0, WI.l)(this, DQ, void 0)), oI.set(this, ((0, WI.l)(this, BQ), (0, WI.l)(this, tQ, void 0))), this._useReflectionFresnelFromSpecular = ((0, WI.l)(this, fQ), (0, WI.l)(this, YQ, !1)), PI.set(this, ((0, WI.l)(this, UQ), (0, WI.l)(this, GQ, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, WI.l)(this, uQ), (0, WI.l)(this, NQ, !1)), yI.set(this, ((0, WI.l)(this, aQ), (0, WI.l)(this, oQ, void 0))), this._maxSimultaneousLights = ((0, WI.l)(this, PQ), (0, WI.l)(this, yQ, 4)), hI.set(this, ((0, WI.l)(this, hQ), (0, WI.l)(this, IT, void 0))), this._invertNormalMapX = ((0, WI.l)(this, RT), (0, WI.l)(this, sT, !1)), IR.set(this, ((0, WI.l)(this, WT), (0, WI.l)(this, QT, void 0))), this._invertNormalMapY = ((0, WI.l)(this, TT), (0, WI.l)(this, eT, !1)), RR.set(this, ((0, WI.l)(this, gT), (0, WI.l)(this, MT, void 0))), this._twoSidedLighting = ((0, WI.l)(this, OT), (0, WI.l)(this, lT, !1)), sR.set(this, ((0, WI.l)(this, AT), (0, WI.l)(this, cT, void 0))), this._applyDecalMapAfterDetailMap = ((0, WI.l)(this, zT), (0, WI.l)(this, JT, !1)), WR.set(this, ((0, WI.l)(this, qT), (0, WI.l)(this, XT, void 0))), this._vertexPullingMetadata = ((0, WI.l)(this, wT), null), this._renderTargets = new TI.g(16), this._globalAmbientColor = new gI.e(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new wI.c(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new OI.c, this.getRenderTargetTextures = () => (this._renderTargets.reset(), II.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), II.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(II.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(II.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === cI.d.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== cI.d.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(RI, sI) {
            let WI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const QI = sI._drawWrapper;
            if (QI.effect && this.isFrozen && QI._wasPreviouslyReady && QI._wasPreviouslyUsingInstances === WI) return !0;
            sI.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), sI.materialDefines = new ZI(this._eventInfo.defineNames));
            const TI = this.rU(),
              eI = sI.materialDefines;
            if (this._isReadyForSubMesh(sI)) return !0;
            const gI = TI.iJ();
            if (eI._needNormals = (0, bI.$)(TI, RI, eI, !0, this._maxSimultaneousLights, this._disableLighting), !(0, bI.d)(TI, RI, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, bI.eb)(TI, eI);
            const lI = this.needAlphaBlendingForMesh(RI) && this.rU().useOrderIndependentTransparency;
            if ((0, bI.ib)(TI, eI, this.canRenderToMRT && !lI), (0, bI.fb)(TI, eI, lI), HI.c.PrepareDefines(gI.currentRenderPassId, RI, eI), eI._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, eI._needUVs = !1;
              for (let II = 1; II <= 6; ++II) eI["MAINUV" + II] = !1;
              if (TI.texturesEnabled) {
                if (eI.DIFFUSEDIRECTUV = 0, eI.BUMPDIRECTUV = 0, eI.AMBIENTDIRECTUV = 0, eI.OPACITYDIRECTUV = 0, eI.EMISSIVEDIRECTUV = 0, eI.SPECULARDIRECTUV = 0, eI.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && II.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, bI.bb)(this._diffuseTexture, eI, "DIFFUSE")
                } else eI.DIFFUSE = !1;
                if (this._ambientTexture && II.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, bI.bb)(this._ambientTexture, eI, "AMBIENT")
                } else eI.AMBIENT = !1;
                if (this._opacityTexture && II.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, bI.bb)(this._opacityTexture, eI, "OPACITY"), eI.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else eI.OPACITY = !1;
                if (this._reflectionTexture && II.ReflectionTextureEnabled ? (eI.ROUGHNESS = this._roughness > 0, eI.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (eI.ROUGHNESS = !1, eI.REFLECTIONOVERALPHA = !1), !(0, bI._)(TI, this._reflectionTexture, eI)) return !1;
                if (this._emissiveTexture && II.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, bI.bb)(this._emissiveTexture, eI, "EMISSIVE")
                } else eI.EMISSIVE = !1;
                if (this._lightmapTexture && II.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, bI.bb)(this._lightmapTexture, eI, "LIGHTMAP"), eI.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, eI.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else eI.LIGHTMAP = !1;
                if (this._specularTexture && II.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, bI.bb)(this._specularTexture, eI, "SPECULAR"), eI.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else eI.SPECULAR = !1;
                if (TI.iJ().getCaps().standardDerivatives && this._bumpTexture && II.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, bI.bb)(this._bumpTexture, eI, "BUMP"), eI.PARALLAX = this._useParallax, eI.PARALLAX_RHS = TI.useRightHandedSystem, eI.PARALLAXOCCLUSION = this._useParallaxOcclusion, eI.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else eI.BUMP = !1, eI.PARALLAX = !1, eI.PARALLAX_RHS = !1, eI.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && II.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  eI._needUVs = !0, eI.REFRACTION = !0, eI.REFRACTIONMAP_3D = this._refractionTexture.isCube, eI.RGBDREFRACTION = this._refractionTexture.isRGBD, eI.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else eI.REFRACTION = !1;
                eI.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else eI.DIFFUSE = !1, eI.AMBIENT = !1, eI.OPACITY = !1, eI.REFLECTION = !1, eI.EMISSIVE = !1, eI.LIGHTMAP = !1, eI.BUMP = !1, eI.REFRACTION = !1;
              eI.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), eI.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, eI.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, eI.SPECULAROVERALPHA = this._useSpecularOverAlpha, eI.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, eI.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, eI.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(RI), eI.TEXTURE_REPETITION_MODE = gI.version > 1 || gI.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = eI, this._eventInfo.subMesh = sI, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (eI._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(eI), eI.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, eI.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (eI._areFresnelDirty && (II.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (eI.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, eI.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, eI.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, eI.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, eI.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, eI.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, eI._needNormals = !0, eI.FRESNEL = !0) : eI.FRESNEL = !1), eI.AREALIGHTUSED || eI.CLUSTLIGHT_BATCH)
              for (let II = 0; II < RI.lightSources.length; II++)
                if (!RI.lightSources[II]._isReady()) return !1;
            (0, bI.cb)(RI, TI, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(RI), eI, this._applyDecalMapAfterDetailMap, this._useVertexPulling, sI.getRenderingMesh(), this._isVertexOutputInvariant), (0, bI.X)(TI, gI, this, eI, WI, null, sI.getRenderingMesh().hasThinInstances), this._eventInfo.defines = eI, this._eventInfo.mesh = RI, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, bI.T)(RI, eI, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let cI = !1;
            if (eI.isDirty) {
              const WI = eI._areLightsDisposed;
              eI.markAsProcessed();
              const QI = new XI.d;
              eI.REFLECTION && QI.addFallback(0, "REFLECTION"), eI.SPECULAR && QI.addFallback(0, "SPECULAR"), eI.BUMP && QI.addFallback(0, "BUMP"), eI.PARALLAX && QI.addFallback(1, "PARALLAX"), eI.PARALLAX_RHS && QI.addFallback(1, "PARALLAX_RHS"), eI.PARALLAXOCCLUSION && QI.addFallback(0, "PARALLAXOCCLUSION"), eI.SPECULAROVERALPHA && QI.addFallback(0, "SPECULAROVERALPHA"), eI.FOG && QI.addFallback(1, "FOG"), eI.POINTSIZE && QI.addFallback(0, "POINTSIZE"), eI.LOGARITHMICDEPTH && QI.addFallback(0, "LOGARITHMICDEPTH"), (0, bI.A)(eI, QI, this._maxSimultaneousLights), eI.SPECULARTERM && QI.addFallback(0, "SPECULARTERM"), eI.DIFFUSEFRESNEL && QI.addFallback(1, "DIFFUSEFRESNEL"), eI.OPACITYFRESNEL && QI.addFallback(2, "OPACITYFRESNEL"), eI.REFLECTIONFRESNEL && QI.addFallback(3, "REFLECTIONFRESNEL"), eI.EMISSIVEFRESNEL && QI.addFallback(4, "EMISSIVEFRESNEL"), eI.FRESNEL && QI.addFallback(4, "FRESNEL"), eI.MULTIVIEW && QI.addFallback(0, "MULTIVIEW");
              const lI = [MI.i.PositionKind];
              eI.NORMAL && lI.push(MI.i.NormalKind), eI.TANGENT && lI.push(MI.i.TangentKind);
              for (let II = 1; II <= 6; ++II) eI["UV" + II] && lI.push(`uv${1===II?"":II}`);
              eI.VERTEXCOLOR && lI.push(MI.i.ColorKind), (0, bI.H)(lI, RI, eI, QI), (0, bI.L)(lI, eI), (0, bI.O)(lI, RI, eI), (0, bI.D)(lI, RI, eI);
              let zI = "default";
              const JI = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                qI = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, bI.mb)(JI, qI, !1);
              const wI = ["Material", "Scene", "Mesh"],
                xI = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: eI.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = QI, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = eI, this._eventInfo.uniforms = JI, this._eventInfo.attributes = lI, this._eventInfo.samplers = qI, this._eventInfo.uniformBuffersNames = wI, this._eventInfo.customCode = void 0, this._eventInfo.mesh = RI, this._eventInfo.indexParameters = xI, this._callbackPluginEventGeneric(128, this._eventInfo), HI.c.AddUniformsAndSamplers(JI, qI), OI.c.AddUniforms(JI), OI.c.AddSamplers(qI), AI.e && (AI.e.PrepareUniforms(JI, eI), AI.e.PrepareSamplers(qI, eI)), (0, bI.ob)({
                  uniformsNames: JI,
                  uniformBuffersNames: wI,
                  samplers: qI,
                  defines: eI,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, EI.d)(JI), this._useVertexPulling) {
                const II = sI.getRenderingMesh(),
                  RI = II?.geometry;
                RI && (this._vertexPullingMetadata = (0, kI.e)(RI), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((II, RI) => {
                  JI.push(`vp_${RI}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const SI = {};
              this.customShaderNameResolve && (zI = this.customShaderNameResolve(zI, JI, wI, qI, eI, lI, SI));
              const pI = eI.toString(),
                vI = sI.effect,
                KI = TI.iJ().createEffect(zI, {
                  attributes: lI,
                  uniformsNames: JI,
                  uniformBuffersNames: wI,
                  samplers: qI,
                  defines: pI,
                  fallbacks: QI,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: xI,
                  processFinalCode: SI.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: eI.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: II._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, gI);
              if (this._eventInfo.customCode = void 0, KI)
                if (this._onEffectCreatedObservable && (jI.effect = KI, jI.subMesh = sI, this._onEffectCreatedObservable.notifyObservers(jI)), this.allowShaderHotSwapping && vI && !KI.isReady()) {
                  if (eI.markAsUnprocessed(), cI = this.isFrozen, WI) return eI._areLightsDisposed = !0, !1
                } else TI.resetCachedMaterial(), sI.setEffect(KI, eI, this._materialContext)
            }
            return !(!sI.effect || !sI.effect.isReady()) && (eI._renderId = TI.getRenderId(), QI._wasPreviouslyReady = !cI, QI._wasPreviouslyUsingInstances = WI, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const II = this._uniformBuffer;
            II.addUniform("diffuseLeftColor", 4), II.addUniform("diffuseRightColor", 4), II.addUniform("opacityParts", 4), II.addUniform("reflectionLeftColor", 4), II.addUniform("reflectionRightColor", 4), II.addUniform("refractionLeftColor", 4), II.addUniform("refractionRightColor", 4), II.addUniform("emissiveLeftColor", 4), II.addUniform("emissiveRightColor", 4), II.addUniform("vDiffuseInfos", 2), II.addUniform("vAmbientInfos", 2), II.addUniform("vOpacityInfos", 2), II.addUniform("vEmissiveInfos", 2), II.addUniform("vLightmapInfos", 2), II.addUniform("vSpecularInfos", 2), II.addUniform("vBumpInfos", 3), II.addUniform("diffuseMatrix", 16), II.addUniform("ambientMatrix", 16), II.addUniform("opacityMatrix", 16), II.addUniform("emissiveMatrix", 16), II.addUniform("lightmapMatrix", 16), II.addUniform("specularMatrix", 16), II.addUniform("bumpMatrix", 16), II.addUniform("vTangentSpaceParams", 2), II.addUniform("pointSize", 1), II.addUniform("alphaCutOff", 1), II.addUniform("refractionMatrix", 16), II.addUniform("vRefractionInfos", 4), II.addUniform("vRefractionPosition", 3), II.addUniform("vRefractionSize", 3), II.addUniform("vSpecularColor", 4), II.addUniform("vEmissiveColor", 3), II.addUniform("vDiffuseColor", 4), II.addUniform("vAmbientColor", 3), II.addUniform("cameraInfo", 4), II.addUniform("vTextureRepetitionHexTilingParams", 4), (0, bI.kb)(II, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(RI, sI, WI) {
            const QI = this.rU(),
              TI = WI.materialDefines;
            if (!TI) return;
            const MI = WI.effect;
            if (!MI) return;
            this._activeEffect = MI, sI.getMeshUniformBuffer().bindToEffect(MI, "Mesh"), sI.transferToEffect(RI), this._uniformBuffer.bindToEffect(MI, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, QI, sI, RI, this.isFrozen), HI.c.Bind(QI.iJ().currentRenderPassId, this._activeEffect, sI, RI, this);
            const OI = QI.activeCamera;
            OI ? this._uniformBuffer.updateFloat4("cameraInfo", OI.minZ, OI.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const lI = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", lI[0], lI[1], lI[2], lI[3]), this._eventInfo.subMesh = WI, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), TI.OBJECTSPACE_NORMALMAP && (RI.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const AI = this._mustRebind(QI, MI, WI, sI.visibility),
              cI = QI.iJ()._features.needToAlwaysBindUniformBuffers;
            (0, bI.e)(sI, MI), this._vertexPullingMetadata && (0, kI.d)(MI, this._vertexPullingMetadata);
            const zI = this._uniformBuffer;
            if (AI) {
              if (this.bindViewProjection(MI), !zI.useUbo || !this.isFrozen || !zI.isSync || WI._drawWrapper._forceRebindOnNextCall) {
                if (II.FresnelEnabled && TI.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (zI.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), zI.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const II = gI.k.Color3[0];
                    II.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), zI.updateColor4("opacityParts", II, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (zI.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), zI.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (zI.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), zI.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (zI.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), zI.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (TI.ALPHATEST && zI.updateFloat("alphaCutOff", this.alphaCutOff), QI.texturesEnabled && (this._diffuseTexture && II.DiffuseTextureEnabled && (zI.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, bI.x)(this._diffuseTexture, zI, "diffuse")), this._ambientTexture && II.AmbientTextureEnabled && (zI.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, bI.x)(this._ambientTexture, zI, "ambient")), this._opacityTexture && II.OpacityTextureEnabled && (zI.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, bI.x)(this._opacityTexture, zI, "opacity")), (0, bI.i)(QI, TI, zI, gI.e.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && II.ReflectionTextureEnabled || zI.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && II.EmissiveTextureEnabled && (zI.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, bI.x)(this._emissiveTexture, zI, "emissive")), this._lightmapTexture && II.LightmapTextureEnabled && (zI.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, bI.x)(this._lightmapTexture, zI, "lightmap")), this._specularTexture && II.SpecularTextureEnabled && (zI.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, bI.x)(this._specularTexture, zI, "specular")), this._bumpTexture && QI.iJ().getCaps().standardDerivatives && II.BumpTextureEnabled && (zI.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, bI.x)(this._bumpTexture, zI, "bump"), QI._mirroredCameraPosition ? zI.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : zI.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && II.RefractionTextureEnabled)) {
                  let II = 1;
                  if (this._refractionTexture.isCube || (zI.nsI("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (II = this._refractionTexture.depth)), zI.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, II, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const II = this._refractionTexture;
                    zI.updateVector3("vRefractionPosition", II.boundingBoxPosition), zI.updateVector3("vRefractionSize", II.boundingBoxSize)
                  }
                }
                this.pointsCloud && zI.updateFloat("pointSize", this.pointSize), zI.updateColor4("vSpecularColor", this.specularColor, this.specularPower), zI.updateColor3("vEmissiveColor", II.EmissiveTextureEnabled ? this.emissiveColor : gI.e.BlackReadOnly), zI.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), QI.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), zI.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              QI.texturesEnabled && (this._diffuseTexture && II.DiffuseTextureEnabled && MI.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && II.AmbientTextureEnabled && MI.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && II.OpacityTextureEnabled && MI.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && II.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? MI.setTexture("reflectionCubeSampler", this._reflectionTexture) : MI.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && II.EmissiveTextureEnabled && MI.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && II.LightmapTextureEnabled && MI.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && II.SpecularTextureEnabled && MI.setTexture("specularSampler", this._specularTexture), this._bumpTexture && QI.iJ().getCaps().standardDerivatives && II.BumpTextureEnabled && MI.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && II.RefractionTextureEnabled && (this._refractionTexture.isCube ? MI.setTexture("refractionCubeSampler", this._refractionTexture) : MI.setTexture("refraction2DSampler", this._refractionTexture))), this.rU().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(sI) && this.rU().depthPeelingRenderer.bind(MI), this._eventInfo.subMesh = WI, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, EI.h)(MI, this, QI), this.bindEyePosition(MI)
            } else cI && (this._needToBindSceneUbo = !0);
            !AI && this.isFrozen && !cI || !QI.lightsEnabled || this._disableLighting || (0, bI.o)(QI, sI, MI, TI, this._maxSimultaneousLights), !AI && this.isFrozen || ((QI.fogEnabled && sI.applyFog && QI.fogMode !== eI.g.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || sI.receiveShadows || TI.PREPASS || TI.CLUSTLIGHT_BATCH) && this.bindView(MI), (0, bI.g)(QI, sI, MI), TI.NUM_MORPH_INFLUENCERS && (0, bI.q)(sI, MI), TI.BAKED_VERTEX_ANIMATION_TEXTURE && sI.bakedVertexAnimationManager?.bind(MI, TI.INSTANCES), this.useLogarithmicDepth && (0, bI.p)(TI, MI, QI), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(sI, this._activeEffect, WI), zI.update()
          }
          _canBindRunFollower(RI, sI, WI, QI, TI) {
            const eI = RI.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === II.prototype.isReadyForSubMesh && this.bindForSubMesh === II.prototype.bindForSubMesh && this._mustRebind === JI.e.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !sI._features.needToAlwaysBindUniformBuffers && !(eI && eI.enabled && eI.currentRTisSceneRT) && !HI.c._Configurations[sI.currentRenderPassId] && !QI.materialDefines?.OBJECTSPACE_NORMALMAP && !WI.skeleton && !TI._bonesComputationForcedToCPU
          }
          _bindRunFollower(II, RI, sI, WI) {
            this._activeEffect = WI, RI.getMeshUniformBuffer().bindToEffect(WI, "Mesh"), RI.transferToEffect(II);
            const QI = this._uniformBuffer;
            QI.bindToEffect(WI, "Material");
            const TI = this._scene.activeCamera;
            TI ? QI.updateFloat4("cameraInfo", TI.minZ, TI.maxZ, 0, 0) : QI.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const eI = this.textureRepetitionHexTilingParams;
            QI.updateFloat4("vTextureRepetitionHexTilingParams", eI[0], eI[1], eI[2], eI[3]), this._afterBind(RI, WI, sI), QI.update()
          }
          getAnimatables() {
            const II = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && II.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && II.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && II.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && II.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && II.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && II.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && II.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && II.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && II.push(this._refractionTexture), II
          }
          getActiveTextures() {
            const II = super.getActiveTextures();
            return this._diffuseTexture && II.push(this._diffuseTexture), this._ambientTexture && II.push(this._ambientTexture), this._opacityTexture && II.push(this._opacityTexture), this._reflectionTexture && II.push(this._reflectionTexture), this._emissiveTexture && II.push(this._emissiveTexture), this._specularTexture && II.push(this._specularTexture), this._bumpTexture && II.push(this._bumpTexture), this._lightmapTexture && II.push(this._lightmapTexture), this._refractionTexture && II.push(this._refractionTexture), II
          }
          hasTexture(II) {
            return !!super.hasTexture(II) || (this._diffuseTexture === II || (this._ambientTexture === II || (this._opacityTexture === II || (this._reflectionTexture === II || (this._emissiveTexture === II || (this._specularTexture === II || (this._bumpTexture === II || (this._lightmapTexture === II || this._refractionTexture === II))))))))
          }
          dispose(II, RI) {
            RI && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(II, RI)
          }
          clone(RI) {
            let sI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const QI = xI.c.Clone((() => new II(RI, this.rU())), this, {
              cloneTexturesOnlyOnce: sI
            });
            return QI.name = RI, QI.id = RI, this.stencil.copyTo(QI.stencil), this._clonePlugins(QI, WI), QI
          }
          static Parse(RI, sI, WI) {
            const QI = xI.c.Parse((() => new II(RI.name, sI)), RI, sI, WI);
            return RI.stencil && QI.stencil.parse(RI.stencil, sI, WI), cI.d._ParsePlugins(RI, QI, sI, WI), QI
          }
          static get DiffuseTextureEnabled() {
            return qI.e.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(II) {
            qI.e.DiffuseTextureEnabled = II
          }
          static get DetailTextureEnabled() {
            return qI.e.DetailTextureEnabled
          }
          static set DetailTextureEnabled(II) {
            qI.e.DetailTextureEnabled = II
          }
          static get AmbientTextureEnabled() {
            return qI.e.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(II) {
            qI.e.AmbientTextureEnabled = II
          }
          static get OpacityTextureEnabled() {
            return qI.e.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(II) {
            qI.e.OpacityTextureEnabled = II
          }
          static get ReflectionTextureEnabled() {
            return qI.e.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(II) {
            qI.e.ReflectionTextureEnabled = II
          }
          static get EmissiveTextureEnabled() {
            return qI.e.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(II) {
            qI.e.EmissiveTextureEnabled = II
          }
          static get SpecularTextureEnabled() {
            return qI.e.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(II) {
            qI.e.SpecularTextureEnabled = II
          }
          static get BumpTextureEnabled() {
            return qI.e.BumpTextureEnabled
          }
          static set BumpTextureEnabled(II) {
            qI.e.BumpTextureEnabled = II
          }
          static get LightmapTextureEnabled() {
            return qI.e.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(II) {
            qI.e.LightmapTextureEnabled = II
          }
          static get RefractionTextureEnabled() {
            return qI.e.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(II) {
            qI.e.RefractionTextureEnabled = II
          }
          static get ColorGradingTextureEnabled() {
            return qI.e.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(II) {
            qI.e.ColorGradingTextureEnabled = II
          }
          static get FresnelEnabled() {
            return qI.e.FresnelEnabled
          }
          static set FresnelEnabled(II) {
            qI.e.FresnelEnabled = II
          }
        }, RI = new WeakMap, lI = new WeakMap, zI = new WeakMap, pI = new WeakMap, vI = new WeakMap, KI = new WeakMap, rI = new WeakMap, dI = new WeakMap, nI = new WeakMap, CI = new WeakMap, FI = new WeakMap, iI = new WeakMap, mI = new WeakMap, VI = new WeakMap, DI = new WeakMap, BI = new WeakMap, tI = new WeakMap, fI = new WeakMap, YI = new WeakMap, UI = new WeakMap, GI = new WeakMap, uI = new WeakMap, NI = new WeakMap, aI = new WeakMap, oI = new WeakMap, PI = new WeakMap, yI = new WeakMap, hI = new WeakMap, IR = new WeakMap, RR = new WeakMap, sR = new WeakMap, WR = new WeakMap, (() => {
          const RI = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ks[Symbol.metadata] ?? null) : void 0;
          QR = [(0, QI.s)("diffuseTexture")], TR = [(0, QI.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], eR = [(0, QI.s)("ambientTexture")], gR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], MR = [(0, QI.s)("opacityTexture")], OR = [(0, QI.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], lR = [(0, QI.s)("reflectionTexture")], AR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], cR = [(0, QI.s)("emissiveTexture")], zR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], JR = [(0, QI.s)("specularTexture")], qR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], XR = [(0, QI.s)("bumpTexture")], wR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], ER = [(0, QI.s)("lightmapTexture")], kR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], bR = [(0, QI.s)("refractionTexture")], xR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], SR = [(0, QI.h)("ambient")], HR = [(0, QI.h)("diffuse")], pR = [(0, QI.h)("specular")], vR = [(0, QI.h)("emissive")], KR = [(0, QI.D)()], rR = [(0, QI.D)("useAlphaFromDiffuseTexture")], dR = [() => ({
            init(II) {
              return void 0 === II && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = II), II
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(II) {
              this._useAlphaFromDiffuseTexture = II
            }
          })], jR = [(0, QI.D)("useEmissiveAsIllumination")], nR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], ZR = [(0, QI.D)("linkEmissiveWithDiffuse")], LR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], CR = [(0, QI.D)("useSpecularOverAlpha")], FR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], iR = [(0, QI.D)("useReflectionOverAlpha")], mR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], VR = [(0, QI.D)("disableLighting")], DR = [(0, QI.c)("_markAllSubMeshesAsLightsDirty")], BR = [(0, QI.D)("useObjectSpaceNormalMap")], tR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], fR = [(0, QI.D)("useParallax")], YR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], UR = [(0, QI.D)("useParallaxOcclusion")], GR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], uR = [(0, QI.D)()], NR = [(0, QI.D)("roughness")], aR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], oR = [(0, QI.D)()], PR = [(0, QI.D)()], yR = [(0, QI.D)()], hR = [(0, QI.D)("useLightmapAsShadowmap")], Is = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], Rs = [(0, QI.l)("diffuseFresnelParameters")], ss = [(0, QI.c)("_markAllSubMeshesAsFresnelDirty")], Ws = [(0, QI.l)("opacityFresnelParameters")], Qs = [(0, QI.c)("_markAllSubMeshesAsFresnelAndMiscDirty")], Ts = [(0, QI.l)("reflectionFresnelParameters")], es = [(0, QI.c)("_markAllSubMeshesAsFresnelDirty")], gs = [(0, QI.l)("refractionFresnelParameters")], Ms = [(0, QI.c)("_markAllSubMeshesAsFresnelDirty")], Os = [(0, QI.l)("emissiveFresnelParameters")], ls = [(0, QI.c)("_markAllSubMeshesAsFresnelDirty")], As = [(0, QI.D)("useReflectionFresnelFromSpecular")], cs = [(0, QI.c)("_markAllSubMeshesAsFresnelDirty")], zs = [(0, QI.D)("useGlossinessFromSpecularMapAlpha")], qs = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], Xs = [(0, QI.D)("maxSimultaneousLights")], ws = [(0, QI.c)("_markAllSubMeshesAsLightsDirty")], Es = [(0, QI.D)("invertNormalMapX")], ks = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], bs = [(0, QI.D)("invertNormalMapY")], xs = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], Ss = [(0, QI.D)("twoSidedLighting")], Hs = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], ps = [(0, QI.D)("applyDecalMapAfterDetailMap")], vs = [(0, QI.c)("_markAllSubMeshesAsMiscDirty")], (0, WI.k)(II, null, TR, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "diffuseTexture" in II,
              get: II => II.diffuseTexture,
              set: (II, RI) => {
                II.diffuseTexture = RI
              }
            },
            metadata: RI
          }, ns, Zs), (0, WI.k)(II, null, gR, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "ambientTexture" in II,
              get: II => II.ambientTexture,
              set: (II, RI) => {
                II.ambientTexture = RI
              }
            },
            metadata: RI
          }, Fs, is), (0, WI.k)(II, null, OR, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "opacityTexture" in II,
              get: II => II.opacityTexture,
              set: (II, RI) => {
                II.opacityTexture = RI
              }
            },
            metadata: RI
          }, Ds, Bs), (0, WI.k)(II, null, AR, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "reflectionTexture" in II,
              get: II => II.reflectionTexture,
              set: (II, RI) => {
                II.reflectionTexture = RI
              }
            },
            metadata: RI
          }, Ys, Us), (0, WI.k)(II, null, zR, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "emissiveTexture" in II,
              get: II => II.emissiveTexture,
              set: (II, RI) => {
                II.emissiveTexture = RI
              }
            },
            metadata: RI
          }, Ns, as), (0, WI.k)(II, null, qR, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "specularTexture" in II,
              get: II => II.specularTexture,
              set: (II, RI) => {
                II.specularTexture = RI
              }
            },
            metadata: RI
          }, ys, hs), (0, WI.k)(II, null, wR, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "bumpTexture" in II,
              get: II => II.bumpTexture,
              set: (II, RI) => {
                II.bumpTexture = RI
              }
            },
            metadata: RI
          }, sW, WW), (0, WI.k)(II, null, kR, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "lightmapTexture" in II,
              get: II => II.lightmapTexture,
              set: (II, RI) => {
                II.lightmapTexture = RI
              }
            },
            metadata: RI
          }, eW, gW), (0, WI.k)(II, null, xR, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "refractionTexture" in II,
              get: II => II.refractionTexture,
              set: (II, RI) => {
                II.refractionTexture = RI
              }
            },
            metadata: RI
          }, lW, AW), (0, WI.k)(II, null, dR, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "useAlphaFromDiffuseTexture" in II,
              get: II => II.useAlphaFromDiffuseTexture,
              set: (II, RI) => {
                II.useAlphaFromDiffuseTexture = RI
              }
            },
            metadata: RI
          }, pW, vW), (0, WI.k)(II, null, nR, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: II => "useEmissiveAsIllumination" in II,
              get: II => II.useEmissiveAsIllumination,
              set: (II, RI) => {
                II.useEmissiveAsIllumination = RI
              }
            },
            metadata: RI
          }, dW, jW), (0, WI.k)(II, null, LR, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: II => "linkEmissiveWithDiffuse" in II,
              get: II => II.linkEmissiveWithDiffuse,
              set: (II, RI) => {
                II.linkEmissiveWithDiffuse = RI
              }
            },
            metadata: RI
          }, LW, CW), (0, WI.k)(II, null, FR, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: II => "useSpecularOverAlpha" in II,
              get: II => II.useSpecularOverAlpha,
              set: (II, RI) => {
                II.useSpecularOverAlpha = RI
              }
            },
            metadata: RI
          }, mW, VW), (0, WI.k)(II, null, mR, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: II => "useReflectionOverAlpha" in II,
              get: II => II.useReflectionOverAlpha,
              set: (II, RI) => {
                II.useReflectionOverAlpha = RI
              }
            },
            metadata: RI
          }, tW, fW), (0, WI.k)(II, null, DR, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: II => "disableLighting" in II,
              get: II => II.disableLighting,
              set: (II, RI) => {
                II.disableLighting = RI
              }
            },
            metadata: RI
          }, GW, uW), (0, WI.k)(II, null, tR, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: II => "useObjectSpaceNormalMap" in II,
              get: II => II.useObjectSpaceNormalMap,
              set: (II, RI) => {
                II.useObjectSpaceNormalMap = RI
              }
            },
            metadata: RI
          }, oW, PW), (0, WI.k)(II, null, YR, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: II => "useParallax" in II,
              get: II => II.useParallax,
              set: (II, RI) => {
                II.useParallax = RI
              }
            },
            metadata: RI
          }, IQ, RQ), (0, WI.k)(II, null, GR, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: II => "useParallaxOcclusion" in II,
              get: II => II.useParallaxOcclusion,
              set: (II, RI) => {
                II.useParallaxOcclusion = RI
              }
            },
            metadata: RI
          }, QQ, TQ), (0, WI.k)(II, null, aR, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: II => "roughness" in II,
              get: II => II.roughness,
              set: (II, RI) => {
                II.roughness = RI
              }
            },
            metadata: RI
          }, lQ, AQ), (0, WI.k)(II, null, Is, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: II => "useLightmapAsShadowmap" in II,
              get: II => II.useLightmapAsShadowmap,
              set: (II, RI) => {
                II.useLightmapAsShadowmap = RI
              }
            },
            metadata: RI
          }, bQ, xQ), (0, WI.k)(II, null, ss, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: II => "diffuseFresnelParameters" in II,
              get: II => II.diffuseFresnelParameters,
              set: (II, RI) => {
                II.diffuseFresnelParameters = RI
              }
            },
            metadata: RI
          }, pQ, vQ), (0, WI.k)(II, null, Qs, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: II => "opacityFresnelParameters" in II,
              get: II => II.opacityFresnelParameters,
              set: (II, RI) => {
                II.opacityFresnelParameters = RI
              }
            },
            metadata: RI
          }, dQ, jQ), (0, WI.k)(II, null, es, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: II => "reflectionFresnelParameters" in II,
              get: II => II.reflectionFresnelParameters,
              set: (II, RI) => {
                II.reflectionFresnelParameters = RI
              }
            },
            metadata: RI
          }, LQ, CQ), (0, WI.k)(II, null, Ms, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: II => "refractionFresnelParameters" in II,
              get: II => II.refractionFresnelParameters,
              set: (II, RI) => {
                II.refractionFresnelParameters = RI
              }
            },
            metadata: RI
          }, mQ, VQ), (0, WI.k)(II, null, ls, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: II => "emissiveFresnelParameters" in II,
              get: II => II.emissiveFresnelParameters,
              set: (II, RI) => {
                II.emissiveFresnelParameters = RI
              }
            },
            metadata: RI
          }, tQ, fQ), (0, WI.k)(II, null, cs, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: II => "useReflectionFresnelFromSpecular" in II,
              get: II => II.useReflectionFresnelFromSpecular,
              set: (II, RI) => {
                II.useReflectionFresnelFromSpecular = RI
              }
            },
            metadata: RI
          }, GQ, uQ), (0, WI.k)(II, null, qs, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: II => "useGlossinessFromSpecularMapAlpha" in II,
              get: II => II.useGlossinessFromSpecularMapAlpha,
              set: (II, RI) => {
                II.useGlossinessFromSpecularMapAlpha = RI
              }
            },
            metadata: RI
          }, oQ, PQ), (0, WI.k)(II, null, ws, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: II => "maxSimultaneousLights" in II,
              get: II => II.maxSimultaneousLights,
              set: (II, RI) => {
                II.maxSimultaneousLights = RI
              }
            },
            metadata: RI
          }, IT, RT), (0, WI.k)(II, null, ks, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: II => "invertNormalMapX" in II,
              get: II => II.invertNormalMapX,
              set: (II, RI) => {
                II.invertNormalMapX = RI
              }
            },
            metadata: RI
          }, QT, TT), (0, WI.k)(II, null, xs, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: II => "invertNormalMapY" in II,
              get: II => II.invertNormalMapY,
              set: (II, RI) => {
                II.invertNormalMapY = RI
              }
            },
            metadata: RI
          }, MT, OT), (0, WI.k)(II, null, Hs, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: II => "twoSidedLighting" in II,
              get: II => II.twoSidedLighting,
              set: (II, RI) => {
                II.twoSidedLighting = RI
              }
            },
            metadata: RI
          }, cT, zT), (0, WI.k)(II, null, vs, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: II => "applyDecalMapAfterDetailMap" in II,
              get: II => II.applyDecalMapAfterDetailMap,
              set: (II, RI) => {
                II.applyDecalMapAfterDetailMap = RI
              }
            },
            metadata: RI
          }, XT, wT), (0, WI.k)(null, null, QR, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "_diffuseTexture" in II,
              get: II => II._diffuseTexture,
              set: (II, RI) => {
                II._diffuseTexture = RI
              }
            },
            metadata: RI
          }, rs, ds), (0, WI.k)(null, null, eR, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "_ambientTexture" in II,
              get: II => II._ambientTexture,
              set: (II, RI) => {
                II._ambientTexture = RI
              }
            },
            metadata: RI
          }, Ls, Cs), (0, WI.k)(null, null, MR, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "_opacityTexture" in II,
              get: II => II._opacityTexture,
              set: (II, RI) => {
                II._opacityTexture = RI
              }
            },
            metadata: RI
          }, ms, Vs), (0, WI.k)(null, null, lR, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "_reflectionTexture" in II,
              get: II => II._reflectionTexture,
              set: (II, RI) => {
                II._reflectionTexture = RI
              }
            },
            metadata: RI
          }, ts, fs), (0, WI.k)(null, null, cR, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "_emissiveTexture" in II,
              get: II => II._emissiveTexture,
              set: (II, RI) => {
                II._emissiveTexture = RI
              }
            },
            metadata: RI
          }, Gs, us), (0, WI.k)(null, null, JR, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "_specularTexture" in II,
              get: II => II._specularTexture,
              set: (II, RI) => {
                II._specularTexture = RI
              }
            },
            metadata: RI
          }, os, Ps), (0, WI.k)(null, null, XR, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "_bumpTexture" in II,
              get: II => II._bumpTexture,
              set: (II, RI) => {
                II._bumpTexture = RI
              }
            },
            metadata: RI
          }, IW, RW), (0, WI.k)(null, null, ER, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "_lightmapTexture" in II,
              get: II => II._lightmapTexture,
              set: (II, RI) => {
                II._lightmapTexture = RI
              }
            },
            metadata: RI
          }, QW, TW), (0, WI.k)(null, null, bR, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "_refractionTexture" in II,
              get: II => II._refractionTexture,
              set: (II, RI) => {
                II._refractionTexture = RI
              }
            },
            metadata: RI
          }, MW, OW), (0, WI.k)(null, null, SR, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: II => "ambientColor" in II,
              get: II => II.ambientColor,
              set: (II, RI) => {
                II.ambientColor = RI
              }
            },
            metadata: RI
          }, cW, zW), (0, WI.k)(null, null, HR, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: II => "diffuseColor" in II,
              get: II => II.diffuseColor,
              set: (II, RI) => {
                II.diffuseColor = RI
              }
            },
            metadata: RI
          }, JW, qW), (0, WI.k)(null, null, pR, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: II => "specularColor" in II,
              get: II => II.specularColor,
              set: (II, RI) => {
                II.specularColor = RI
              }
            },
            metadata: RI
          }, XW, wW), (0, WI.k)(null, null, vR, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: II => "emissiveColor" in II,
              get: II => II.emissiveColor,
              set: (II, RI) => {
                II.emissiveColor = RI
              }
            },
            metadata: RI
          }, EW, kW), (0, WI.k)(null, null, KR, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: II => "specularPower" in II,
              get: II => II.specularPower,
              set: (II, RI) => {
                II.specularPower = RI
              }
            },
            metadata: RI
          }, bW, xW), (0, WI.k)(null, null, rR, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "_useAlphaFromDiffuseTexture" in II,
              get: II => II._useAlphaFromDiffuseTexture,
              set: (II, RI) => {
                II._useAlphaFromDiffuseTexture = RI
              }
            },
            metadata: RI
          }, SW, HW), (0, WI.k)(null, null, jR, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: II => "_useEmissiveAsIllumination" in II,
              get: II => II._useEmissiveAsIllumination,
              set: (II, RI) => {
                II._useEmissiveAsIllumination = RI
              }
            },
            metadata: RI
          }, KW, rW), (0, WI.k)(null, null, ZR, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: II => "_linkEmissiveWithDiffuse" in II,
              get: II => II._linkEmissiveWithDiffuse,
              set: (II, RI) => {
                II._linkEmissiveWithDiffuse = RI
              }
            },
            metadata: RI
          }, nW, ZW), (0, WI.k)(null, null, CR, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: II => "_useSpecularOverAlpha" in II,
              get: II => II._useSpecularOverAlpha,
              set: (II, RI) => {
                II._useSpecularOverAlpha = RI
              }
            },
            metadata: RI
          }, FW, iW), (0, WI.k)(null, null, iR, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: II => "_useReflectionOverAlpha" in II,
              get: II => II._useReflectionOverAlpha,
              set: (II, RI) => {
                II._useReflectionOverAlpha = RI
              }
            },
            metadata: RI
          }, DW, BW), (0, WI.k)(null, null, VR, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: II => "_disableLighting" in II,
              get: II => II._disableLighting,
              set: (II, RI) => {
                II._disableLighting = RI
              }
            },
            metadata: RI
          }, YW, UW), (0, WI.k)(null, null, BR, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: II => "_useObjectSpaceNormalMap" in II,
              get: II => II._useObjectSpaceNormalMap,
              set: (II, RI) => {
                II._useObjectSpaceNormalMap = RI
              }
            },
            metadata: RI
          }, NW, aW), (0, WI.k)(null, null, fR, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: II => "_useParallax" in II,
              get: II => II._useParallax,
              set: (II, RI) => {
                II._useParallax = RI
              }
            },
            metadata: RI
          }, yW, hW), (0, WI.k)(null, null, UR, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: II => "_useParallaxOcclusion" in II,
              get: II => II._useParallaxOcclusion,
              set: (II, RI) => {
                II._useParallaxOcclusion = RI
              }
            },
            metadata: RI
          }, sQ, WQ), (0, WI.k)(null, null, uR, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: II => "parallaxScaleBias" in II,
              get: II => II.parallaxScaleBias,
              set: (II, RI) => {
                II.parallaxScaleBias = RI
              }
            },
            metadata: RI
          }, eQ, gQ), (0, WI.k)(null, null, NR, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: II => "_roughness" in II,
              get: II => II._roughness,
              set: (II, RI) => {
                II._roughness = RI
              }
            },
            metadata: RI
          }, MQ, OQ), (0, WI.k)(null, null, oR, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: II => "indexOfRefraction" in II,
              get: II => II.indexOfRefraction,
              set: (II, RI) => {
                II.indexOfRefraction = RI
              }
            },
            metadata: RI
          }, cQ, zQ), (0, WI.k)(null, null, PR, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: II => "invertRefractionY" in II,
              get: II => II.invertRefractionY,
              set: (II, RI) => {
                II.invertRefractionY = RI
              }
            },
            metadata: RI
          }, JQ, qQ), (0, WI.k)(null, null, yR, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: II => "alphaCutOff" in II,
              get: II => II.alphaCutOff,
              set: (II, RI) => {
                II.alphaCutOff = RI
              }
            },
            metadata: RI
          }, XQ, wQ), (0, WI.k)(null, null, hR, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: II => "_useLightmapAsShadowmap" in II,
              get: II => II._useLightmapAsShadowmap,
              set: (II, RI) => {
                II._useLightmapAsShadowmap = RI
              }
            },
            metadata: RI
          }, EQ, kQ), (0, WI.k)(null, null, Rs, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: II => "_diffuseFresnelParameters" in II,
              get: II => II._diffuseFresnelParameters,
              set: (II, RI) => {
                II._diffuseFresnelParameters = RI
              }
            },
            metadata: RI
          }, SQ, HQ), (0, WI.k)(null, null, Ws, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: II => "_opacityFresnelParameters" in II,
              get: II => II._opacityFresnelParameters,
              set: (II, RI) => {
                II._opacityFresnelParameters = RI
              }
            },
            metadata: RI
          }, KQ, rQ), (0, WI.k)(null, null, Ts, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: II => "_reflectionFresnelParameters" in II,
              get: II => II._reflectionFresnelParameters,
              set: (II, RI) => {
                II._reflectionFresnelParameters = RI
              }
            },
            metadata: RI
          }, nQ, ZQ), (0, WI.k)(null, null, gs, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: II => "_refractionFresnelParameters" in II,
              get: II => II._refractionFresnelParameters,
              set: (II, RI) => {
                II._refractionFresnelParameters = RI
              }
            },
            metadata: RI
          }, FQ, iQ), (0, WI.k)(null, null, Os, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: II => "_emissiveFresnelParameters" in II,
              get: II => II._emissiveFresnelParameters,
              set: (II, RI) => {
                II._emissiveFresnelParameters = RI
              }
            },
            metadata: RI
          }, DQ, BQ), (0, WI.k)(null, null, As, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: II => "_useReflectionFresnelFromSpecular" in II,
              get: II => II._useReflectionFresnelFromSpecular,
              set: (II, RI) => {
                II._useReflectionFresnelFromSpecular = RI
              }
            },
            metadata: RI
          }, YQ, UQ), (0, WI.k)(null, null, zs, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: II => "_useGlossinessFromSpecularMapAlpha" in II,
              get: II => II._useGlossinessFromSpecularMapAlpha,
              set: (II, RI) => {
                II._useGlossinessFromSpecularMapAlpha = RI
              }
            },
            metadata: RI
          }, NQ, aQ), (0, WI.k)(null, null, Xs, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: II => "_maxSimultaneousLights" in II,
              get: II => II._maxSimultaneousLights,
              set: (II, RI) => {
                II._maxSimultaneousLights = RI
              }
            },
            metadata: RI
          }, yQ, hQ), (0, WI.k)(null, null, Es, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: II => "_invertNormalMapX" in II,
              get: II => II._invertNormalMapX,
              set: (II, RI) => {
                II._invertNormalMapX = RI
              }
            },
            metadata: RI
          }, sT, WT), (0, WI.k)(null, null, bs, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: II => "_invertNormalMapY" in II,
              get: II => II._invertNormalMapY,
              set: (II, RI) => {
                II._invertNormalMapY = RI
              }
            },
            metadata: RI
          }, eT, gT), (0, WI.k)(null, null, Ss, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: II => "_twoSidedLighting" in II,
              get: II => II._twoSidedLighting,
              set: (II, RI) => {
                II._twoSidedLighting = RI
              }
            },
            metadata: RI
          }, lT, AT), (0, WI.k)(null, null, ps, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: II => "_applyDecalMapAfterDetailMap" in II,
              get: II => II._applyDecalMapAfterDetailMap,
              set: (II, RI) => {
                II._applyDecalMapAfterDetailMap = RI
              }
            },
            metadata: RI
          }, JT, qT), RI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: RI
          })
        })(), II.ForceGLSL = !1, II._ShaderLoader = new SI.b((() => [Promise.all([sI.e(670), sI.e(669)]).then((() => sI(56756))), Promise.all([sI.e(675), sI.e(671), sI.e(684), sI.e(674)]).then((() => sI(56956)))]), (() => [Promise.all([sI.e(691), sI.e(686)]).then((() => sI(57096))), Promise.all([sI.e(692), sI.e(702), sI.e(688)]).then((() => sI(57299)))])), II
      })(),
      FI = !1;

    function iI() {
      FI || (FI = !0, (0, AI.h)(), (0, rI.e)("BABYLON.StandardMaterial", CI), eI.g.DefaultMaterialFactory = II => new CI("default material", II))
    }
    Object.getOwnPropertyDescriptor(CI.prototype, "decalMap") || Object.defineProperty(CI.prototype, "decalMap", (0, dI.g)("StandardMaterial", "decalMap"))
  },
  44028: (II, RI, sI) => {
    function WI(II) {
      return class extends II {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    sI.d(RI, {
      b: () => WI
    })
  },
  44021: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    class WI {
      constructor(II, RI) {
        this._webGL = {
          load: II,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: RI,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(II) {
        const RI = 1 === II ? this._webGPU : this._webGL;
        return RI.loaded ? void 0 : async () => {
          await this._loadAsync(RI)
        }
      }
      async _loadAsync(II) {
        if (II.loaded) return;
        let RI = II.loadPromise;
        const sI = null === RI;
        sI && (RI = Promise.all(II.load()), II.loadPromise = RI);
        let WI = !1;
        try {
          await RI, WI = !0
        } finally {
          sI && this._completeLoad(II, WI)
        }
      }
      _completeLoad(II, RI) {
        II.loaded = RI, II.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);