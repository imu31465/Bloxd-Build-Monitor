export const id = 303;
export const ids = [303];
export const modules = {
  42930: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC
    });
    var oC = lC(42543);

    function aC(CC) {
      return class extends CC {
        constructor() {
          super(...arguments);
          const CC = new.target;
          if (!CC[Symbol.metadata]) {
            const DC = Object.getPrototypeOf(CC)?.[Symbol.metadata];
            CC[Symbol.metadata] = DC ? Object.create(DC) : {}
          }
          const DC = (0, oC.c)(CC[Symbol.metadata]);
          DC._imageProcessingConfiguration || (DC._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(CC) {
          this._attachImageProcessingConfiguration(CC), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(CC) {
          CC !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !CC && this.YV ? this._imageProcessingConfiguration = this.YV().imageProcessingConfiguration : CC && (this._imageProcessingConfiguration = CC), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(CC) {
          this.imageProcessingConfiguration.colorCurvesEnabled = CC
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(CC) {
          this.imageProcessingConfiguration.colorGradingEnabled = CC
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(CC) {
          this._imageProcessingConfiguration.toneMappingEnabled = CC
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(CC) {
          this._imageProcessingConfiguration.exposure = CC
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(CC) {
          this._imageProcessingConfiguration.contrast = CC
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(CC) {
          this._imageProcessingConfiguration.colorGradingTexture = CC
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(CC) {
          this._imageProcessingConfiguration.colorCurves = CC
        }
      }
    }
  },
  42828: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC,
      c: () => aC
    });
    var oC = lC(42837);

    function aC(CC) {
      return class extends CC {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class PC extends oC.c {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  42897: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => cC
    });
    var oC = lC(42530),
      aC = lC(42843),
      PC = lC(42534),
      AC = lC(42888),
      KC = lC(42837),
      LC = lC(42899),
      vC = lC(42873);
    class bC extends KC.c {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let cC = (() => {
      var CC, DC, lC, KC;
      let cC, hC, kC, QC, rC, yC, iC = LC.e,
        XC = [],
        RC = [],
        EC = [],
        xC = [],
        nC = [],
        wC = [],
        uC = [],
        jC = [],
        SC = [],
        BC = [],
        sC = [],
        ZC = [];
      return CC = class extends iC {
        get texture() {
          return (0, oC.d)(this, DC, "f")
        }
        set texture(CC) {
          (0, oC.f)(this, DC, CC, "f")
        }
        get normalBlendMethod() {
          return (0, oC.d)(this, lC, "f")
        }
        set normalBlendMethod(CC) {
          (0, oC.f)(this, lC, CC, "f")
        }
        get isEnabled() {
          return (0, oC.d)(this, KC, "f")
        }
        set isEnabled(CC) {
          (0, oC.f)(this, KC, CC, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(CC) {
          let PC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(CC, "DetailMap", 140, new bC, PC), this._texture = null, DC.set(this, (0, oC.k)(this, XC, void 0)), this.diffuseBlendLevel = ((0, oC.k)(this, RC), (0, oC.k)(this, EC, 1)), this.roughnessBlendLevel = ((0, oC.k)(this, xC), (0, oC.k)(this, nC, 1)), this.bumpLevel = ((0, oC.k)(this, wC), (0, oC.k)(this, uC, 1)), this._normalBlendMethod = ((0, oC.k)(this, jC), aC.b.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), lC.set(this, (0, oC.k)(this, SC, void 0)), this._isEnabled = ((0, oC.k)(this, BC), !1), KC.set(this, (0, oC.k)(this, sC, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, oC.k)(this, ZC), this._internalMarkAllSubMeshesAsTexturesDirty = CC._dirtyCallbacks[1]
        }
        isReadyForSubMesh(CC, DC, lC) {
          return !this._isEnabled || !(CC._areTexturesDirty && DC.texturesEnabled && lC.getCaps().standardDerivatives && this._texture && AC.d.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(CC, DC) {
          if (this._isEnabled) {
            CC.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const lC = DC.eQ();
            CC._areTexturesDirty && (lC.getCaps().standardDerivatives && this._texture && AC.d.DetailTextureEnabled && this._isEnabled ? ((0, vC.fb)(this._texture, CC, "DETAIL"), CC.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : CC.DETAIL = !1)
          } else CC.DETAIL = !1
        }
        bindForSubMesh(CC, DC) {
          if (!this._isEnabled) return;
          const lC = this._material.isFrozen;
          CC.useUbo && lC && CC.isSync || this._texture && AC.d.DetailTextureEnabled && (CC.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, vC.C)(this._texture, CC, "detail")), DC.texturesEnabled && this._texture && AC.d.DetailTextureEnabled && CC.setTexture("detailSampler", this._texture)
        }
        hasTexture(CC) {
          return this._texture === CC
        }
        getActiveTextures(CC) {
          this._texture && CC.push(this._texture)
        }
        getAnimatables(CC) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && CC.push(this._texture)
        }
        dispose(CC) {
          CC && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(CC) {
          CC.push("detailSampler")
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
      }, DC = new WeakMap, lC = new WeakMap, KC = new WeakMap, (() => {
        const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(iC[Symbol.metadata] ?? null) : void 0;
        cC = [(0, PC.z)("detailTexture"), (0, PC.e)("_markAllSubMeshesAsTexturesDirty")], hC = [(0, PC.J)()], kC = [(0, PC.J)()], QC = [(0, PC.J)()], rC = [(0, PC.J)(), (0, PC.e)("_markAllSubMeshesAsTexturesDirty")], yC = [(0, PC.J)(), (0, PC.e)("_markAllSubMeshesAsTexturesDirty")], (0, oC.g)(CC, null, cC, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: CC => "texture" in CC,
            get: CC => CC.texture,
            set: (CC, DC) => {
              CC.texture = DC
            }
          },
          metadata: DC
        }, XC, RC), (0, oC.g)(CC, null, rC, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: CC => "normalBlendMethod" in CC,
            get: CC => CC.normalBlendMethod,
            set: (CC, DC) => {
              CC.normalBlendMethod = DC
            }
          },
          metadata: DC
        }, SC, BC), (0, oC.g)(CC, null, yC, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "isEnabled" in CC,
            get: CC => CC.isEnabled,
            set: (CC, DC) => {
              CC.isEnabled = DC
            }
          },
          metadata: DC
        }, sC, ZC), (0, oC.g)(null, null, hC, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: CC => "diffuseBlendLevel" in CC,
            get: CC => CC.diffuseBlendLevel,
            set: (CC, DC) => {
              CC.diffuseBlendLevel = DC
            }
          },
          metadata: DC
        }, EC, xC), (0, oC.g)(null, null, kC, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: CC => "roughnessBlendLevel" in CC,
            get: CC => CC.roughnessBlendLevel,
            set: (CC, DC) => {
              CC.roughnessBlendLevel = DC
            }
          },
          metadata: DC
        }, nC, wC), (0, oC.g)(null, null, QC, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: CC => "bumpLevel" in CC,
            get: CC => CC.bumpLevel,
            set: (CC, DC) => {
              CC.bumpLevel = DC
            }
          },
          metadata: DC
        }, uC, jC), DC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: DC
        })
      })(), CC
    })()
  },
  42837: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      constructor(CC) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = CC, CC)
          for (const DC in CC) Object.prototype.hasOwnProperty.call(CC, DC) && this._setDefaultValue(DC)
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
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || CC, this._isDirty = !0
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
        for (const CC of Object.keys(this)) "_" !== CC[0] && this._keys.push(CC);
        if (this._externalProperties)
          for (const CC in this._externalProperties) - 1 === this._keys.indexOf(CC) && this._keys.push(CC)
      }
      isEqual(CC) {
        if (this._keys.length !== CC._keys.length) return !1;
        for (let DC = 0; DC < this._keys.length; DC++) {
          const lC = this._keys[DC];
          if (this[lC] !== CC[lC]) return !1
        }
        return !0
      }
      cloneTo(CC) {
        this._keys.length !== CC._keys.length && (CC._keys = this._keys.slice(0));
        for (let DC = 0; DC < this._keys.length; DC++) {
          const lC = this._keys[DC];
          CC[lC] = this[lC]
        }
      }
      reset() {
        for (const CC of this._keys) this._setDefaultValue(CC)
      }
      _setDefaultValue(CC) {
        const DC = this._externalProperties?.[CC]?.type ?? typeof this[CC],
          lC = this._externalProperties?.[CC]?.default;
        switch (DC) {
          case "number":
            this[CC] = lC ?? 0;
            break;
          case "string":
            this[CC] = lC ?? "";
            break;
          default:
            this[CC] = lC ?? !1
        }
      }
      toString() {
        let CC = "";
        for (let DC = 0; DC < this._keys.length; DC++) {
          const lC = this._keys[DC],
            oC = this[lC];
          switch (typeof oC) {
            case "number":
            case "string":
              CC += "#define " + lC + " " + oC + "\n";
              break;
            default:
              oC && (CC += "#define " + lC + "\n")
          }
        }
        return CC
      }
    }
  },
  42910: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      e: () => AC,
      f: () => PC
    });
    var oC, aC = lC(39144);

    function PC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const oC = DC(CC);
      if (!Number.isInteger(oC) || oC < 0 || oC > lC) throw new Error(`Invalid geometry object ID ${oC} for mesh "${CC.name}". Object IDs must be integers between 0 and 0x${lC.toString(16).toUpperCase()}.`);
      return oC
    }

    function AC(CC, DC) {
      const lC = DC(CC);
      if (!Number.isInteger(lC) || lC < 0 || lC > 255 || 0 !== lC && 0 === (63 & lC)) throw new Error(`Invalid geometry mesh-blending tag ${lC} for mesh "${CC.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return lC
    }! function(CC) {
      CC[CC.Zero = 0] = "Zero", CC[CC.One = 1] = "One", CC[CC.MaxViewZ = 2] = "MaxViewZ", CC[CC.NoClear = 3] = "NoClear"
    }(oC || (oC = {}));
    class KC {
      static CreateConfiguration(CC) {
        return KC._Configurations[CC] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: aC.d.Zero(),
          currentViewProjection: aC.d.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, KC._Configurations[CC]
      }
      static DeleteConfiguration(CC) {
        delete KC._Configurations[CC]
      }
      static GetConfiguration(CC) {
        return KC._Configurations[CC]
      }
      static _PrepareConfiguration(CC, DC, lC) {
        const oC = KC._Configurations[CC];
        oC._attachments = DC, oC._colorAttachments = lC, oC._mrtCount = DC.length;
        let aC = "#define PREPASS\n";
        for (const PC of KC.GeometryTextureDescriptions) {
          const CC = oC.defines[PC.defineIndex];
          void 0 !== CC && (aC += `#define ${PC.define}\n#define ${PC.defineIndex} ${CC}\n`)
        }
        oC.objectIdIsRedFormat && (aC += "#define PREPASS_OBJECT_ID_R8\n"), oC._defines = aC + `#define SCENE_MRT_COUNT ${DC.length}\n`
      }
      static _PrepareStringDefines(CC, DC) {
        const lC = KC._Configurations[CC];
        return !!lC?._defines && (DC.push(lC._defines), !0)
      }
      static _BindAttachmentsForEffect(CC, DC) {
        const lC = KC._Configurations[CC.currentRenderPassId];
        return !lC?._attachments || (CC.bindAttachments(DC._multiTarget ? lC._attachments : lC._colorAttachments), DC._multiTarget || void 0 !== lC.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(CC) {
        const DC = KC._Configurations[CC.currentRenderPassId];
        DC?._colorAttachments && CC.bindAttachments(DC._colorAttachments)
      }
      static _BindColorAttachments(CC) {
        const DC = KC._Configurations[CC.currentRenderPassId];
        return !DC?._colorAttachments || (CC.bindAttachments(DC._colorAttachments), void 0 !== DC.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(CC) {
        const DC = KC._Configurations[CC.currentRenderPassId];
        return !DC?._colorAttachments || void 0 !== DC.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(CC, DC) {
        const lC = KC._Configurations[CC.currentRenderPassId];
        if (!lC) return;
        const oC = CC.getAlphaMode(),
          aC = void 0 === lC.defines.PREPASS_COLOR_INDEX || 2 === oC || 1 === oC || 17 === oC;
        DC.setFloat("geometryZeroAlphaDiscard", aC ? 1 : 0)
      }
      static AddUniformsAndSamplers(CC, DC) {
        CC.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(CC, DC) {
        for (const lC of DC)
          if (lC.PU)
            for (const DC of lC.PU) DC._removeDrawWrapper(CC)
      }
      static PrepareDefines(CC, DC, lC) {
        if (!lC._arePrePassDirty) return;
        const oC = KC._Configurations[CC];
        if (!oC) return;
        lC.PREPASS = !0;
        let aC = 0;
        for (let PC = 0; PC < KC.GeometryTextureDescriptions.length; PC++) {
          const CC = KC.GeometryTextureDescriptions[PC],
            DC = CC.define,
            AC = CC.defineIndex,
            LC = oC.defines[AC];
          void 0 !== LC ? (lC[DC] = !0, lC[AC] = LC, aC++) : (lC[DC] = !1, delete lC[AC])
        }
        lC.PREPASS_OBJECT_ID_R8 = oC.objectIdIsRedFormat, lC.SCENE_MRT_COUNT = oC._mrtCount ?? aC, lC.BONES_VELOCITY_ENABLED = DC.useBones && DC.computeBonesUsingShaders && DC.skeleton && !DC.skeleton.isUsingTextureForMatrices && -1 === oC.excludedSkinnedMesh.indexOf(DC)
      }
      static Bind(CC, DC, lC, oC, aC) {
        const LC = KC._Configurations[CC];
        if (!LC) return;
        const vC = lC.YV(),
          bC = vC.eQ();
        if (LC.reverseCulling && bC.setStateCullFaceType(vC._mirroredCameraPosition ? aC.cullBackFaces : !aC.cullBackFaces), void 0 !== LC.defines.PREPASS_OBJECT_ID_INDEX) {
          const CC = LC.objectIdIsRedFormat ? 255 : 16777215;
          let oC = lC.uniqueId;
          if (LC.objectIdProvider) oC = PC(lC, LC.objectIdProvider, CC);
          else if (oC > CC) throw new Error(`Invalid geometry object ID ${oC} for mesh "${lC.name}". Object IDs must be integers between 0 and 0x${CC.toString(16).toUpperCase()}.`);
          DC.setFloat("objectId", oC)
        }
        if (void 0 !== LC.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const CC = LC.meshBlendTagProvider ? AC(lC, LC.meshBlendTagProvider) : lC.meshBlendingTag;
          DC.setInt("meshBlendTag", CC)
        }
        if (void 0 !== LC.defines.PREPASS_VELOCITY_INDEX || void 0 !== LC.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const CC = LC._currentWorldMatrices ?? (LC._currentWorldMatrices = {}),
            aC = LC._worldMatrixFrameIds ?? (LC._worldMatrixFrameIds = {});
          if (CC[lC.uniqueId] || (CC[lC.uniqueId] = oC.clone(), LC.previousWorldMatrices[lC.uniqueId] = oC.clone()), aC[lC.uniqueId] !== bC.frameId && (LC.previousWorldMatrices[lC.uniqueId].mF(CC[lC.uniqueId]), aC[lC.uniqueId] = bC.frameId), CC[lC.uniqueId].mF(oC), -1 === LC.lastUpdateFrameId ? (LC.lastUpdateFrameId = bC.frameId, LC.previousViewProjection.mF(vC.getTransformMatrix()), LC.currentViewProjection.mF(vC.getTransformMatrix())) : LC.currentViewProjection.updateFlag !== vC.getTransformMatrix().updateFlag ? (LC.lastUpdateFrameId = bC.frameId, LC.previousViewProjection.mF(LC.currentViewProjection), LC.currentViewProjection.mF(vC.getTransformMatrix())) : LC.lastUpdateFrameId !== bC.frameId && (LC.lastUpdateFrameId = bC.frameId, LC.previousViewProjection.mF(LC.currentViewProjection)), DC.setMatrix("previousWorld", LC.previousWorldMatrices[lC.uniqueId]), DC.setMatrix("previousViewProjection", LC.previousViewProjection), lC.useBones && lC.computeBonesUsingShaders && lC.skeleton) {
            const CC = lC.skeleton;
            if (!CC.isUsingTextureForMatrices || -1 === DC.getUniformIndex("boneTextureInfo")) {
              const oC = CC.getTransformMatrices(lC);
              oC && (LC.previousBones[lC.uniqueId] || (LC.previousBones[lC.uniqueId] = oC.slice()), DC.setMatrices("mPreviousBones", LC.previousBones[lC.uniqueId]), LC.previousBones[lC.uniqueId].set(oC))
            }
          }
        }
      }
    }
    KC.GeometryTextureDescriptions = [{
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
    }], KC._Configurations = {}
  },
  42899: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => hC,
      g: () => QC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(42411),
      AC = lC(42376);
    const KC = new RegExp("^([gimus]+)!");
    class LC {
      constructor(CC) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = CC, this._scene = CC.YV(), this._engine = this._scene.eQ()
      }
      _addPlugin(CC) {
        for (let oC = 0; oC < this._plugins.length; ++oC)
          if (this._plugins[oC].name === CC.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !CC.isCompatible(this._material.shaderLanguage)) throw `The plugin "${CC.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const DC = CC.getClassName();
        LC._MaterialPluginClassToMainDefine[DC] || (LC._MaterialPluginClassToMainDefine[DC] = "MATERIALPLUGIN_" + ++LC._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (CC, DC) => this._handlePluginEvent(CC, DC), this._plugins.push(CC), this._plugins.sort(((CC, DC) => CC.priority - DC.priority)), this._codeInjectionPoints = {};
        const lC = {};
        lC[LC._MaterialPluginClassToMainDefine[DC]] = {
          type: "boolean",
          default: !0
        };
        for (const oC of this._plugins) oC.collectDefines(lC), this._collectPointNames("vertex", oC.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", oC.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = lC, !0
      }
      _activatePlugin(CC) {
        -1 === this._activePlugins.indexOf(CC) && (this._activePlugins.push(CC), this._activePlugins.sort(((CC, DC) => CC.priority - DC.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), CC.registerForExtraEvents && (this._activePluginsForExtraEvents.push(CC), this._activePluginsForExtraEvents.sort(((CC, DC) => CC.priority - DC.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(CC) {
        for (let DC = 0; DC < this._plugins.length; ++DC)
          if (this._plugins[DC].name === CC) return this._plugins[DC];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(CC) {
        let DC = !0;
        for (const lC of this._activePlugins) DC = DC && lC.isReadyForSubMesh(CC.defines, this._scene, this._engine, CC.subMesh);
        CC.isReadyForSubMesh = DC
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(CC) {
        for (const DC of this._activePlugins) DC.prepareDefinesBeforeAttributes(CC.defines, this._scene, CC.mesh)
      }
      _handlePluginEventPrepareDefines(CC) {
        for (const DC of this._activePlugins) DC.prepareDefines(CC.defines, this._scene, CC.mesh)
      }
      _handlePluginEventHardBindForSubMesh(CC) {
        for (const DC of this._activePluginsForExtraEvents) DC.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, CC.subMesh)
      }
      _handlePluginEventBindForSubMesh(CC) {
        for (const DC of this._activePlugins) DC.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, CC.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(CC) {
        let DC = !1;
        for (const lC of this._activePluginsForExtraEvents)
          if (DC = lC.hasRenderTargetTextures(), DC) break;
        CC.hasRenderTargetTextures = DC
      }
      _handlePluginEventFillRenderTargetTextures(CC) {
        for (const DC of this._activePluginsForExtraEvents) DC.fillRenderTargetTextures(CC.renderTargets)
      }
      _handlePluginEvent(CC, DC) {
        switch (CC) {
          case 512: {
            const CC = DC;
            for (const DC of this._activePlugins) DC.getActiveTextures(CC.activeTextures);
            break
          }
          case 256: {
            const CC = DC;
            for (const DC of this._activePlugins) DC.getAnimatables(CC.animatables);
            break
          }
          case 1024: {
            const CC = DC;
            let lC = !1;
            for (const DC of this._activePlugins)
              if (lC = DC.hasTexture(CC.texture), lC) break;
            CC.hasTexture = lC;
            break
          }
          case 2: {
            const CC = DC;
            for (const DC of this._plugins) DC.dispose(CC.forceDisposeTextures);
            break
          }
          case 4:
            DC.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const CC = DC;
            for (const DC of this._activePlugins) CC.fallbackRank = DC.addFallbacks(CC.defines, CC.fallbacks, CC.fallbackRank), DC.getAttributes(CC.attributes, this._scene, CC.mesh);
            this._uniformList.length > 0 && CC.uniforms.push(...this._uniformList), this._samplerList.length > 0 && CC.samplers.push(...this._samplerList), this._uboList.length > 0 && CC.uniformBuffersNames.push(...this._uboList), CC.customCode = this._injectCustomCode(CC, CC.customCode);
            break
          }
          case 8: {
            const CC = DC;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const lC = 1 === this._material.shaderLanguage;
            for (const DC of this._plugins) {
              const oC = DC.getUniforms(this._material.shaderLanguage);
              if (oC) {
                if (oC.ubo)
                  for (const DC of oC.ubo) {
                    if (DC.size && DC.type) {
                      const oC = DC.arraySize ?? 0;
                      if (CC.ubo.addUniform(DC.name, DC.size, oC), lC) {
                        let CC;
                        switch (DC.type) {
                          case "mat4":
                            CC = "mat4x4f";
                            break;
                          case "float":
                            CC = "f32";
                            break;
                          default:
                            CC = `${DC.type}f`
                        }
                        this._uboDeclaration += oC > 0 ? `uniform ${DC.name}: array<${CC}, ${oC}>;\n` : `uniform ${DC.name}: ${CC};\n`
                      } else this._uboDeclaration += `${DC.type} ${DC.name}${oC>0?`[${oC}]`:""};\n`
                    }
                    this._uniformList.push(DC.name)
                  }
                oC.vertex && (this._vertexDeclaration += oC.vertex + "\n"), oC.fragment && (this._fragmentDeclaration += oC.fragment + "\n"), oC.externalUniforms && this._uniformList.push(...oC.externalUniforms)
              }
              DC.getSamplers(this._samplerList), DC.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(CC, DC) {
        if (DC)
          for (const lC in DC) this._codeInjectionPoints[CC] || (this._codeInjectionPoints[CC] = {}), this._codeInjectionPoints[CC][lC] = !0
      }
      _injectCustomCode(CC, DC) {
        return (lC, oC) => {
          DC && (oC = DC(lC, oC)), this._uboDeclaration && (oC = oC.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (oC = oC.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (oC = oC.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const aC = this._codeInjectionPoints?.[lC];
          if (!aC) return oC;
          let LC = null;
          for (let DC in aC) {
            let aC = "";
            for (const oC of this._activePlugins) {
              const KC = this._material.shaderLanguage;
              let vC = oC.getCustomCode(lC, KC)?.[DC];
              vC && (oC.resolveIncludes && (null === LC && (LC = {
                defines: [],
                indexParameters: CC.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: AC.d.GetShadersRepository(KC),
                includesShadersStore: AC.d.GetIncludesShadersStore(KC),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                FaC: this._engine.FaC,
                processCodeAfterIncludes: void 0
              }), LC.isFragment = "fragment" === lC, (0, PC.m)(vC, LC, (CC => vC = CC))), aC += vC + "\n")
            }
            if (aC.length > 0)
              if ("!" === DC.charAt(0)) {
                DC = DC.substring(1);
                let CC = "g";
                if ("!" === DC.charAt(0)) CC = "", DC = DC.substring(1);
                else {
                  const lC = KC.exec(DC);
                  lC && lC.length >= 2 && (CC = lC[1], DC = DC.substring(CC.length + 1))
                }
                CC.indexOf("g") < 0 && (CC += "g");
                const lC = new RegExp(DC, CC);
                let PC = lC.exec(oC);
                for (; null !== PC;) {
                  const {
                    index: CC
                  } = PC, DC = vC(aC, PC);
                  oC = oC.substring(0, CC) + DC + oC.substring(CC + PC[0].length), lC.lastIndex = CC + DC.length, PC = lC.exec(oC)
                }
              } else {
                const CC = "#define " + DC;
                oC = oC.replace(CC, "\n" + aC + "\n" + CC)
              }
          }
          return oC
        }
      }
    }
    LC._MaterialPluginClassToMainDefine = {}, LC._MaterialPluginCounter = 0;

    function vC(CC, DC) {
      return CC.replace(/\$(\d+)/g, ((CC, lC) => {
        const oC = Number(lC);
        return oC < DC.length ? DC[oC] : ""
      }))
    }
    var bC = lC(42557),
      cC = lC(39182);
    let hC = (() => {
        var CC;
        let DC, lC, PC, AC, KC = [],
          vC = [],
          cC = [],
          hC = [],
          kC = [],
          QC = [],
          rC = [],
          yC = [];
        return CC = class {
          isCompatible(CC) {
            return 0 === CC
          }
          _enable(CC) {
            CC && this._pluginManager._activatePlugin(this)
          }
          constructor(CC, DC, lC, aC) {
            let PC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              AC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              bC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, oC.k)(this, KC, void 0), this.priority = ((0, oC.k)(this, vC), (0, oC.k)(this, cC, 500)), this.resolveIncludes = ((0, oC.k)(this, hC), (0, oC.k)(this, kC, !1)), this.registerForExtraEvents = ((0, oC.k)(this, QC), (0, oC.k)(this, rC, !1)), this.doNotSerialize = ((0, oC.k)(this, yC), !1), this._material = CC, this.name = DC, this.priority = lC, this.resolveIncludes = bC, CC.pluginManager || (CC.pluginManager = new LC(CC), CC.DH.add((() => {
              CC.pluginManager = void 0
            }))), this._pluginDefineNames = aC, this._pluginManager = CC.pluginManager, PC && this._pluginManager._addPlugin(this), AC && this._enable(!0), this.markAllDefinesAsDirty = CC._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(CC, DC, lC, oC) {
            return !0
          }
          hardBindForSubMesh(CC, DC, lC, oC) {}
          bindForSubMesh(CC, DC, lC, oC) {}
          dispose(CC) {}
          getCustomCode(CC) {
            return null
          }
          collectDefines(CC) {
            if (this._pluginDefineNames)
              for (const DC of Object.keys(this._pluginDefineNames)) {
                if ("_" === DC[0]) continue;
                const lC = typeof this._pluginDefineNames[DC];
                CC[DC] = {
                  type: "number" === lC ? "number" : "string" === lC ? "string" : "boolean" === lC ? "boolean" : "object",
                  default: this._pluginDefineNames[DC]
                }
              }
          }
          prepareDefinesBeforeAttributes(CC, DC, lC) {}
          prepareDefines(CC, DC, lC) {}
          hasTexture(CC) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(CC) {}
          getActiveTextures(CC) {}
          getAnimatables(CC) {}
          addFallbacks(CC, DC, lC) {
            return lC
          }
          getSamplers(CC) {}
          getAttributes(CC, DC, lC) {}
          getUniformBuffersNames(CC) {}
          getUniforms() {
            return {}
          }
          copyTo(CC) {
            bC.e.Clone((() => CC), this)
          }
          serialize() {
            return bC.e.Serialize(this)
          }
          parse(CC, DC, lC) {
            bC.e.Parse((() => this), CC, DC, lC)
          }
        }, (() => {
          const LC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          DC = [(0, aC.J)()], lC = [(0, aC.J)()], PC = [(0, aC.J)()], AC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: CC => "name" in CC,
              get: CC => CC.name,
              set: (CC, DC) => {
                CC.name = DC
              }
            },
            metadata: LC
          }, KC, vC), (0, oC.g)(null, null, lC, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: CC => "priority" in CC,
              get: CC => CC.priority,
              set: (CC, DC) => {
                CC.priority = DC
              }
            },
            metadata: LC
          }, cC, hC), (0, oC.g)(null, null, PC, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: CC => "resolveIncludes" in CC,
              get: CC => CC.resolveIncludes,
              set: (CC, DC) => {
                CC.resolveIncludes = DC
              }
            },
            metadata: LC
          }, kC, QC), (0, oC.g)(null, null, AC, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: CC => "registerForExtraEvents" in CC,
              get: CC => CC.registerForExtraEvents,
              set: (CC, DC) => {
                CC.registerForExtraEvents = DC
              }
            },
            metadata: LC
          }, rC, yC), LC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: LC
          })
        })(), CC
      })(),
      kC = !1;

    function QC() {
      kC || (kC = !0, (0, cC.f)("BABYLON.MaterialPluginBase", hC))
    }
  },
  42821: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    class oC {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(CC) {
        CC.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(CC) {}
      bindForSubMesh(CC, DC, lC, oC, aC) {
        if (DC.prePassRenderer && DC.prePassRenderer.enabled && DC.prePassRenderer.currentRTisSceneRT && (-1 !== DC.prePassRenderer.getIndex(2) || -1 !== DC.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[lC.uniqueId] || (this.previousWorldMatrices[lC.uniqueId] = oC.clone()), this.previousViewProjection || (this.previousViewProjection = DC.getTransformMatrix().clone(), this.currentViewProjection = DC.getTransformMatrix().clone());
          const aC = DC.eQ();
          this.currentViewProjection.updateFlag !== DC.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = aC.frameId, this.previousViewProjection.mF(this.currentViewProjection), this.currentViewProjection.mF(DC.getTransformMatrix())) : this._lastUpdateFrameId !== aC.frameId && (this._lastUpdateFrameId = aC.frameId, this.previousViewProjection.mF(this.currentViewProjection)), CC.setMatrix("previousWorld", this.previousWorldMatrices[lC.uniqueId]), CC.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[lC.uniqueId] = oC.clone()
        }
      }
    }
  },
  42923: (CC, DC, lC) => {
    function oC(CC) {
      return class extends CC {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    lC.d(DC, {
      c: () => oC
    })
  },
  42810: (CC, DC, lC) => {
    lC.d(DC, {
      StandardMaterial: () => oC.f
    });
    var oC = lC(42814);
    (0, oC.b)()
  },
  42814: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => eC,
      f: () => MC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(42669),
      AC = lC(42644),
      KC = lC(39268),
      LC = lC(42704),
      vC = lC(42821),
      bC = lC(42828),
      cC = lC(42676),
      hC = lC(42843),
      kC = lC(42837),
      QC = lC(42890),
      rC = lC(42888),
      yC = lC(42892),
      iC = lC(42897),
      XC = lC(42880),
      RC = lC(42902),
      EC = lC(42873),
      xC = lC(42557),
      nC = lC(42905),
      wC = lC(42910),
      uC = lC(42915),
      jC = lC(42923),
      SC = lC(42930),
      BC = lC(39182),
      sC = lC(42405);
    const ZC = {
      effect: null,
      subMesh: null
    };
    class UC extends((0, jC.c)((0, uC.e)(kC.c))) {}
    class TC extends((0, bC.c)(UC)) {
      constructor(CC) {
        super(CC), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class dC extends((0, SC.d)(QC.b)) {}
    let MC = (() => {
        var CC, DC, bC, kC, uC, jC, SC, BC, sC, UC, MC, IC, eC, qC, tC, FC, JC, OC, VC, HC, WC, mC, fC, GC, gC, zC, YC, NC, pC, CD, DD, lD, oD;
        let aD, PD, AD, KD, LD, vD, bD, cD, hD, kD, QD, rD, yD, iD, XD, RD, ED, xD, nD, wD, uD, jD, SD, BD, sD, ZD, UD, TD, dD, MD, ID, eD, qD, tD, FD, JD, OD, VD, HD, WD, mD, fD, GD, gD, zD, YD, ND, pD, Cl, Dl, ll, ol, al, Pl, Al, Kl, Ll, vl, bl, cl, hl, kl, Ql, rl, yl, il, Xl, Rl, El, xl, nl, wl, ul, jl = dC,
          Sl = [],
          Bl = [],
          sl = [],
          Zl = [],
          Ul = [],
          Tl = [],
          dl = [],
          Ml = [],
          Il = [],
          el = [],
          ql = [],
          tl = [],
          Fl = [],
          Jl = [],
          Ol = [],
          Vl = [],
          Hl = [],
          Wl = [],
          ml = [],
          fl = [],
          Gl = [],
          gl = [],
          zl = [],
          Yl = [],
          Nl = [],
          pl = [],
          Co = [],
          Do = [],
          oo = [],
          ao = [],
          Po = [],
          Ao = [],
          Ko = [],
          Lo = [],
          vo = [],
          bo = [],
          co = [],
          ho = [],
          ko = [],
          Qo = [],
          ro = [],
          yo = [],
          io = [],
          Xo = [],
          Ro = [],
          Eo = [],
          xo = [],
          no = [],
          wo = [],
          uo = [],
          jo = [],
          So = [],
          Bo = [],
          so = [],
          Zo = [],
          Uo = [],
          To = [],
          Mo = [],
          Io = [],
          eo = [],
          qo = [],
          to = [],
          Fo = [],
          Jo = [],
          Oo = [],
          Vo = [],
          Ho = [],
          Wo = [],
          mo = [],
          fo = [],
          Go = [],
          go = [],
          zo = [],
          Yo = [],
          No = [],
          po = [],
          Ca = [],
          Da = [],
          la = [],
          oa = [],
          aa = [],
          Pa = [],
          Aa = [],
          Ka = [],
          La = [],
          va = [],
          ba = [],
          ca = [],
          ha = [],
          ka = [],
          Qa = [],
          ra = [],
          ya = [],
          ia = [],
          Xa = [],
          Ra = [],
          Ea = [],
          xa = [],
          na = [],
          wa = [],
          ua = [],
          ja = [],
          Sa = [],
          Ba = [],
          sa = [],
          Za = [],
          Ua = [],
          Ta = [],
          da = [],
          Ma = [],
          Ia = [],
          ea = [],
          qa = [],
          ta = [],
          Fa = [],
          Ja = [],
          Oa = [],
          Va = [],
          Ha = [],
          Wa = [],
          ma = [],
          fa = [],
          Ga = [],
          ga = [],
          za = [],
          Ya = [],
          Na = [],
          pa = [],
          CP = [],
          DP = [],
          lP = [],
          oP = [],
          aP = [],
          PP = [],
          AP = [],
          KP = [],
          LP = [],
          vP = [],
          bP = [],
          cP = [],
          hP = [],
          kP = [],
          QP = [],
          rP = [],
          yP = [],
          iP = [];
        return CC = class extends jl {
          get diffuseTexture() {
            return (0, oC.d)(this, DC, "f")
          }
          set diffuseTexture(CC) {
            (0, oC.f)(this, DC, CC, "f")
          }
          get ambientTexture() {
            return (0, oC.d)(this, bC, "f")
          }
          set ambientTexture(CC) {
            (0, oC.f)(this, bC, CC, "f")
          }
          get opacityTexture() {
            return (0, oC.d)(this, kC, "f")
          }
          set opacityTexture(CC) {
            (0, oC.f)(this, kC, CC, "f")
          }
          get reflectionTexture() {
            return (0, oC.d)(this, uC, "f")
          }
          set reflectionTexture(CC) {
            (0, oC.f)(this, uC, CC, "f")
          }
          get emissiveTexture() {
            return (0, oC.d)(this, jC, "f")
          }
          set emissiveTexture(CC) {
            (0, oC.f)(this, jC, CC, "f")
          }
          get specularTexture() {
            return (0, oC.d)(this, SC, "f")
          }
          set specularTexture(CC) {
            (0, oC.f)(this, SC, CC, "f")
          }
          get bumpTexture() {
            return (0, oC.d)(this, BC, "f")
          }
          set bumpTexture(CC) {
            (0, oC.f)(this, BC, CC, "f")
          }
          get lightmapTexture() {
            return (0, oC.d)(this, sC, "f")
          }
          set lightmapTexture(CC) {
            (0, oC.f)(this, sC, CC, "f")
          }
          get refractionTexture() {
            return (0, oC.d)(this, UC, "f")
          }
          set refractionTexture(CC) {
            (0, oC.f)(this, UC, CC, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, oC.d)(this, MC, "f")
          }
          set useAlphaFromDiffuseTexture(CC) {
            (0, oC.f)(this, MC, CC, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, oC.d)(this, IC, "f")
          }
          set useEmissiveAsIllumination(CC) {
            (0, oC.f)(this, IC, CC, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, oC.d)(this, eC, "f")
          }
          set linkEmissiveWithDiffuse(CC) {
            (0, oC.f)(this, eC, CC, "f")
          }
          get useSpecularOverAlpha() {
            return (0, oC.d)(this, qC, "f")
          }
          set useSpecularOverAlpha(CC) {
            (0, oC.f)(this, qC, CC, "f")
          }
          get useReflectionOverAlpha() {
            return (0, oC.d)(this, tC, "f")
          }
          set useReflectionOverAlpha(CC) {
            (0, oC.f)(this, tC, CC, "f")
          }
          get disableLighting() {
            return (0, oC.d)(this, FC, "f")
          }
          set disableLighting(CC) {
            (0, oC.f)(this, FC, CC, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, oC.d)(this, JC, "f")
          }
          set useObjectSpaceNormalMap(CC) {
            (0, oC.f)(this, JC, CC, "f")
          }
          get useParallax() {
            return (0, oC.d)(this, OC, "f")
          }
          set useParallax(CC) {
            (0, oC.f)(this, OC, CC, "f")
          }
          get useParallaxOcclusion() {
            return (0, oC.d)(this, VC, "f")
          }
          set useParallaxOcclusion(CC) {
            (0, oC.f)(this, VC, CC, "f")
          }
          get roughness() {
            return (0, oC.d)(this, HC, "f")
          }
          set roughness(CC) {
            (0, oC.f)(this, HC, CC, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, oC.d)(this, WC, "f")
          }
          set useLightmapAsShadowmap(CC) {
            (0, oC.f)(this, WC, CC, "f")
          }
          get diffuseFresnelParameters() {
            return (0, oC.d)(this, mC, "f")
          }
          set diffuseFresnelParameters(CC) {
            (0, oC.f)(this, mC, CC, "f")
          }
          get opacityFresnelParameters() {
            return (0, oC.d)(this, fC, "f")
          }
          set opacityFresnelParameters(CC) {
            (0, oC.f)(this, fC, CC, "f")
          }
          get reflectionFresnelParameters() {
            return (0, oC.d)(this, GC, "f")
          }
          set reflectionFresnelParameters(CC) {
            (0, oC.f)(this, GC, CC, "f")
          }
          get refractionFresnelParameters() {
            return (0, oC.d)(this, gC, "f")
          }
          set refractionFresnelParameters(CC) {
            (0, oC.f)(this, gC, CC, "f")
          }
          get emissiveFresnelParameters() {
            return (0, oC.d)(this, zC, "f")
          }
          set emissiveFresnelParameters(CC) {
            (0, oC.f)(this, zC, CC, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, oC.d)(this, YC, "f")
          }
          set useReflectionFresnelFromSpecular(CC) {
            (0, oC.f)(this, YC, CC, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, oC.d)(this, NC, "f")
          }
          set useGlossinessFromSpecularMapAlpha(CC) {
            (0, oC.f)(this, NC, CC, "f")
          }
          get maxSimultaneousLights() {
            return (0, oC.d)(this, pC, "f")
          }
          set maxSimultaneousLights(CC) {
            (0, oC.f)(this, pC, CC, "f")
          }
          get invertNormalMapX() {
            return (0, oC.d)(this, CD, "f")
          }
          set invertNormalMapX(CC) {
            (0, oC.f)(this, CD, CC, "f")
          }
          get invertNormalMapY() {
            return (0, oC.d)(this, DD, "f")
          }
          set invertNormalMapY(CC) {
            (0, oC.f)(this, DD, CC, "f")
          }
          get twoSidedLighting() {
            return (0, oC.d)(this, lD, "f")
          }
          set twoSidedLighting(CC) {
            (0, oC.f)(this, lD, CC, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, oC.d)(this, oD, "f")
          }
          set applyDecalMapAfterDetailMap(CC) {
            (0, oC.f)(this, oD, CC, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(lC, aC) {
            super(lC, aC, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || CC.ForceGLSL), this._diffuseTexture = (0, oC.k)(this, Sl, null), DC.set(this, ((0, oC.k)(this, Bl), (0, oC.k)(this, sl, void 0))), this._ambientTexture = ((0, oC.k)(this, Zl), (0, oC.k)(this, Ul, null)), bC.set(this, ((0, oC.k)(this, Tl), (0, oC.k)(this, dl, void 0))), this._opacityTexture = ((0, oC.k)(this, Ml), (0, oC.k)(this, Il, null)), kC.set(this, ((0, oC.k)(this, el), (0, oC.k)(this, ql, void 0))), this._reflectionTexture = ((0, oC.k)(this, tl), (0, oC.k)(this, Fl, null)), uC.set(this, ((0, oC.k)(this, Jl), (0, oC.k)(this, Ol, void 0))), this._emissiveTexture = ((0, oC.k)(this, Vl), (0, oC.k)(this, Hl, null)), jC.set(this, ((0, oC.k)(this, Wl), (0, oC.k)(this, ml, void 0))), this._specularTexture = ((0, oC.k)(this, fl), (0, oC.k)(this, Gl, null)), SC.set(this, ((0, oC.k)(this, gl), (0, oC.k)(this, zl, void 0))), this._bumpTexture = ((0, oC.k)(this, Yl), (0, oC.k)(this, Nl, null)), BC.set(this, ((0, oC.k)(this, pl), (0, oC.k)(this, Co, void 0))), this._lightmapTexture = ((0, oC.k)(this, Do), (0, oC.k)(this, oo, null)), sC.set(this, ((0, oC.k)(this, ao), (0, oC.k)(this, Po, void 0))), this._refractionTexture = ((0, oC.k)(this, Ao), (0, oC.k)(this, Ko, null)), UC.set(this, ((0, oC.k)(this, Lo), (0, oC.k)(this, vo, void 0))), this.ambientColor = ((0, oC.k)(this, bo), (0, oC.k)(this, co, new KC.e(0, 0, 0))), this.diffuseColor = ((0, oC.k)(this, ho), (0, oC.k)(this, ko, new KC.e(1, 1, 1))), this.specularColor = ((0, oC.k)(this, Qo), (0, oC.k)(this, ro, new KC.e(1, 1, 1))), this.emissiveColor = ((0, oC.k)(this, yo), (0, oC.k)(this, io, new KC.e(0, 0, 0))), this.specularPower = ((0, oC.k)(this, Xo), (0, oC.k)(this, Ro, 64)), this._useAlphaFromDiffuseTexture = ((0, oC.k)(this, Eo), (0, oC.k)(this, xo, !1)), MC.set(this, ((0, oC.k)(this, no), (0, oC.k)(this, wo, void 0))), this._useEmissiveAsIllumination = ((0, oC.k)(this, uo), (0, oC.k)(this, jo, !1)), IC.set(this, ((0, oC.k)(this, So), (0, oC.k)(this, Bo, void 0))), this._linkEmissiveWithDiffuse = ((0, oC.k)(this, so), (0, oC.k)(this, Zo, !1)), eC.set(this, ((0, oC.k)(this, Uo), (0, oC.k)(this, To, void 0))), this._useSpecularOverAlpha = ((0, oC.k)(this, Mo), (0, oC.k)(this, Io, !1)), qC.set(this, ((0, oC.k)(this, eo), (0, oC.k)(this, qo, void 0))), this._useReflectionOverAlpha = ((0, oC.k)(this, to), (0, oC.k)(this, Fo, !1)), tC.set(this, ((0, oC.k)(this, Jo), (0, oC.k)(this, Oo, void 0))), this._disableLighting = ((0, oC.k)(this, Vo), (0, oC.k)(this, Ho, !1)), FC.set(this, ((0, oC.k)(this, Wo), (0, oC.k)(this, mo, void 0))), this._useObjectSpaceNormalMap = ((0, oC.k)(this, fo), (0, oC.k)(this, Go, !1)), JC.set(this, ((0, oC.k)(this, go), (0, oC.k)(this, zo, void 0))), this._useParallax = ((0, oC.k)(this, Yo), (0, oC.k)(this, No, !1)), OC.set(this, ((0, oC.k)(this, po), (0, oC.k)(this, Ca, void 0))), this._useParallaxOcclusion = ((0, oC.k)(this, Da), (0, oC.k)(this, la, !1)), VC.set(this, ((0, oC.k)(this, oa), (0, oC.k)(this, aa, void 0))), this.parallaxScaleBias = ((0, oC.k)(this, Pa), (0, oC.k)(this, Aa, .05)), this._roughness = ((0, oC.k)(this, Ka), (0, oC.k)(this, La, 0)), HC.set(this, ((0, oC.k)(this, va), (0, oC.k)(this, ba, void 0))), this.indexOfRefraction = ((0, oC.k)(this, ca), (0, oC.k)(this, ha, .98)), this.invertRefractionY = ((0, oC.k)(this, ka), (0, oC.k)(this, Qa, !0)), this.alphaCutOff = ((0, oC.k)(this, ra), (0, oC.k)(this, ya, .4)), this._useLightmapAsShadowmap = ((0, oC.k)(this, ia), (0, oC.k)(this, Xa, !1)), WC.set(this, ((0, oC.k)(this, Ra), (0, oC.k)(this, Ea, void 0))), this._diffuseFresnelParameters = ((0, oC.k)(this, xa), (0, oC.k)(this, na, void 0)), mC.set(this, ((0, oC.k)(this, wa), (0, oC.k)(this, ua, void 0))), this._opacityFresnelParameters = ((0, oC.k)(this, ja), (0, oC.k)(this, Sa, void 0)), fC.set(this, ((0, oC.k)(this, Ba), (0, oC.k)(this, sa, void 0))), this._reflectionFresnelParameters = ((0, oC.k)(this, Za), (0, oC.k)(this, Ua, void 0)), GC.set(this, ((0, oC.k)(this, Ta), (0, oC.k)(this, da, void 0))), this._refractionFresnelParameters = ((0, oC.k)(this, Ma), (0, oC.k)(this, Ia, void 0)), gC.set(this, ((0, oC.k)(this, ea), (0, oC.k)(this, qa, void 0))), this._emissiveFresnelParameters = ((0, oC.k)(this, ta), (0, oC.k)(this, Fa, void 0)), zC.set(this, ((0, oC.k)(this, Ja), (0, oC.k)(this, Oa, void 0))), this._useReflectionFresnelFromSpecular = ((0, oC.k)(this, Va), (0, oC.k)(this, Ha, !1)), YC.set(this, ((0, oC.k)(this, Wa), (0, oC.k)(this, ma, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, oC.k)(this, fa), (0, oC.k)(this, Ga, !1)), NC.set(this, ((0, oC.k)(this, ga), (0, oC.k)(this, za, void 0))), this._maxSimultaneousLights = ((0, oC.k)(this, Ya), (0, oC.k)(this, Na, 4)), pC.set(this, ((0, oC.k)(this, pa), (0, oC.k)(this, CP, void 0))), this._invertNormalMapX = ((0, oC.k)(this, DP), (0, oC.k)(this, lP, !1)), CD.set(this, ((0, oC.k)(this, oP), (0, oC.k)(this, aP, void 0))), this._invertNormalMapY = ((0, oC.k)(this, PP), (0, oC.k)(this, AP, !1)), DD.set(this, ((0, oC.k)(this, KP), (0, oC.k)(this, LP, void 0))), this._twoSidedLighting = ((0, oC.k)(this, vP), (0, oC.k)(this, bP, !1)), lD.set(this, ((0, oC.k)(this, cP), (0, oC.k)(this, hP, void 0))), this._applyDecalMapAfterDetailMap = ((0, oC.k)(this, kP), (0, oC.k)(this, QP, !1)), oD.set(this, ((0, oC.k)(this, rP), (0, oC.k)(this, yP, void 0))), this._vertexPullingMetadata = ((0, oC.k)(this, iP), null), this._renderTargets = new PC.f(16), this._globalAmbientColor = new KC.e(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new iC.b(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new vC.b, this.getRenderTargetTextures = () => (this._renderTargets.reset(), CC.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), CC.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(CC.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(CC.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === hC.b.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== hC.b.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(DC, lC) {
            let oC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const aC = lC._drawWrapper;
            if (aC.effect && this.isFrozen && aC._wasPreviouslyReady && aC._wasPreviouslyUsingInstances === oC) return !0;
            lC.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), lC.materialDefines = new TC(this._eventInfo.defineNames));
            const PC = this.YV(),
              AC = lC.materialDefines;
            if (this._isReadyForSubMesh(lC)) return !0;
            const KC = PC.eQ();
            if (AC._needNormals = (0, EC.cb)(PC, DC, AC, !0, this._maxSimultaneousLights, this._disableLighting), !(0, EC.b)(PC, DC, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, EC.ib)(PC, AC);
            const bC = this.needAlphaBlendingForMesh(DC) && this.YV().useOrderIndependentTransparency;
            if ((0, EC.ob)(PC, AC, this.canRenderToMRT && !bC), (0, EC.lb)(PC, AC, bC), wC.d.PrepareDefines(KC.currentRenderPassId, DC, AC), AC._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, AC._needUVs = !1;
              for (let CC = 1; CC <= 6; ++CC) AC["MAINUV" + CC] = !1;
              if (PC.texturesEnabled) {
                if (AC.DIFFUSEDIRECTUV = 0, AC.BUMPDIRECTUV = 0, AC.AMBIENTDIRECTUV = 0, AC.OPACITYDIRECTUV = 0, AC.EMISSIVEDIRECTUV = 0, AC.SPECULARDIRECTUV = 0, AC.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && CC.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, EC.fb)(this._diffuseTexture, AC, "DIFFUSE")
                } else AC.DIFFUSE = !1;
                if (this._ambientTexture && CC.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, EC.fb)(this._ambientTexture, AC, "AMBIENT")
                } else AC.AMBIENT = !1;
                if (this._opacityTexture && CC.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, EC.fb)(this._opacityTexture, AC, "OPACITY"), AC.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else AC.OPACITY = !1;
                if (this._reflectionTexture && CC.ReflectionTextureEnabled ? (AC.ROUGHNESS = this._roughness > 0, AC.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (AC.ROUGHNESS = !1, AC.REFLECTIONOVERALPHA = !1), !(0, EC._)(PC, this._reflectionTexture, AC)) return !1;
                if (this._emissiveTexture && CC.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, EC.fb)(this._emissiveTexture, AC, "EMISSIVE")
                } else AC.EMISSIVE = !1;
                if (this._lightmapTexture && CC.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, EC.fb)(this._lightmapTexture, AC, "LIGHTMAP"), AC.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, AC.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else AC.LIGHTMAP = !1;
                if (this._specularTexture && CC.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, EC.fb)(this._specularTexture, AC, "SPECULAR"), AC.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else AC.SPECULAR = !1;
                if (PC.eQ().getCaps().standardDerivatives && this._bumpTexture && CC.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, EC.fb)(this._bumpTexture, AC, "BUMP"), AC.PARALLAX = this._useParallax, AC.PARALLAX_RHS = PC.useRightHandedSystem, AC.PARALLAXOCCLUSION = this._useParallaxOcclusion, AC.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else AC.BUMP = !1, AC.PARALLAX = !1, AC.PARALLAX_RHS = !1, AC.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && CC.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  AC._needUVs = !0, AC.REFRACTION = !0, AC.REFRACTIONMAP_3D = this._refractionTexture.isCube, AC.RGBDREFRACTION = this._refractionTexture.isRGBD, AC.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else AC.REFRACTION = !1;
                AC.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else AC.DIFFUSE = !1, AC.AMBIENT = !1, AC.OPACITY = !1, AC.REFLECTION = !1, AC.EMISSIVE = !1, AC.LIGHTMAP = !1, AC.BUMP = !1, AC.REFRACTION = !1;
              AC.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), AC.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, AC.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, AC.SPECULAROVERALPHA = this._useSpecularOverAlpha, AC.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, AC.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, AC.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(DC), AC.TEXTURE_REPETITION_MODE = KC.version > 1 || KC.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = AC, this._eventInfo.subMesh = lC, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (AC._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(AC), AC.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, AC.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (AC._areFresnelDirty && (CC.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (AC.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, AC.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, AC.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, AC.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, AC.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, AC.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, AC._needNormals = !0, AC.FRESNEL = !0) : AC.FRESNEL = !1), AC.AREALIGHTUSED || AC.CLUSTLIGHT_BATCH)
              for (let CC = 0; CC < DC.lightSources.length; CC++)
                if (!DC.lightSources[CC]._isReady()) return !1;
            (0, EC.gb)(DC, PC, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(DC), AC, this._applyDecalMapAfterDetailMap, this._useVertexPulling, lC.getRenderingMesh(), this._isVertexOutputInvariant), (0, EC.Y)(PC, KC, this, AC, oC, null, lC.getRenderingMesh().hasThinInstances), this._eventInfo.defines = AC, this._eventInfo.mesh = DC, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, EC.W)(DC, AC, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let hC = !1;
            if (AC.isDirty) {
              const oC = AC._areLightsDisposed;
              AC.markAsProcessed();
              const aC = new yC.b;
              AC.REFLECTION && aC.addFallback(0, "REFLECTION"), AC.SPECULAR && aC.addFallback(0, "SPECULAR"), AC.BUMP && aC.addFallback(0, "BUMP"), AC.PARALLAX && aC.addFallback(1, "PARALLAX"), AC.PARALLAX_RHS && aC.addFallback(1, "PARALLAX_RHS"), AC.PARALLAXOCCLUSION && aC.addFallback(0, "PARALLAXOCCLUSION"), AC.SPECULAROVERALPHA && aC.addFallback(0, "SPECULAROVERALPHA"), AC.FOG && aC.addFallback(1, "FOG"), AC.POINTSIZE && aC.addFallback(0, "POINTSIZE"), AC.LOGARITHMICDEPTH && aC.addFallback(0, "LOGARITHMICDEPTH"), (0, EC.D)(AC, aC, this._maxSimultaneousLights), AC.SPECULARTERM && aC.addFallback(0, "SPECULARTERM"), AC.DIFFUSEFRESNEL && aC.addFallback(1, "DIFFUSEFRESNEL"), AC.OPACITYFRESNEL && aC.addFallback(2, "OPACITYFRESNEL"), AC.REFLECTIONFRESNEL && aC.addFallback(3, "REFLECTIONFRESNEL"), AC.EMISSIVEFRESNEL && aC.addFallback(4, "EMISSIVEFRESNEL"), AC.FRESNEL && aC.addFallback(4, "FRESNEL"), AC.MULTIVIEW && aC.addFallback(0, "MULTIVIEW");
              const bC = [LC.l.PositionKind];
              AC.NORMAL && bC.push(LC.l.NormalKind), AC.TANGENT && bC.push(LC.l.TangentKind);
              for (let CC = 1; CC <= 6; ++CC) AC["UV" + CC] && bC.push(`uv${1===CC?"":CC}`);
              AC.VERTEXCOLOR && bC.push(LC.l.ColorKind), (0, EC.K)(bC, DC, AC, aC), (0, EC.O)(bC, AC), (0, EC.Q)(bC, DC, AC), (0, EC.G)(bC, DC, AC);
              let kC = "default";
              const QC = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                rC = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, EC.rb)(QC, rC, !1);
              const iC = ["Material", "Scene", "Mesh"],
                xC = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: AC.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = aC, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = AC, this._eventInfo.uniforms = QC, this._eventInfo.attributes = bC, this._eventInfo.samplers = rC, this._eventInfo.uniformBuffersNames = iC, this._eventInfo.customCode = void 0, this._eventInfo.mesh = DC, this._eventInfo.indexParameters = xC, this._callbackPluginEventGeneric(128, this._eventInfo), wC.d.AddUniformsAndSamplers(QC, rC), vC.b.AddUniforms(QC), vC.b.AddSamplers(rC), cC.e && (cC.e.PrepareUniforms(QC, AC), cC.e.PrepareSamplers(rC, AC)), (0, EC.tb)({
                  uniformsNames: QC,
                  uniformBuffersNames: iC,
                  samplers: rC,
                  defines: AC,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, XC.b)(QC), this._useVertexPulling) {
                const CC = lC.getRenderingMesh(),
                  DC = CC?.geometry;
                DC && (this._vertexPullingMetadata = (0, RC.h)(DC), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((CC, DC) => {
                  QC.push(`vp_${DC}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const nC = {};
              this.customShaderNameResolve && (kC = this.customShaderNameResolve(kC, QC, iC, rC, AC, bC, nC));
              const uC = AC.toString(),
                jC = lC.effect,
                SC = PC.eQ().createEffect(kC, {
                  attributes: bC,
                  uniformsNames: QC,
                  uniformBuffersNames: iC,
                  samplers: rC,
                  defines: uC,
                  fallbacks: aC,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: xC,
                  processFinalCode: nC.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: AC.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: CC._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, KC);
              if (this._eventInfo.customCode = void 0, SC)
                if (this._onEffectCreatedObservable && (ZC.effect = SC, ZC.subMesh = lC, this._onEffectCreatedObservable.notifyObservers(ZC)), this.allowShaderHotSwapping && jC && !SC.isReady()) {
                  if (AC.markAsUnprocessed(), hC = this.isFrozen, oC) return AC._areLightsDisposed = !0, !1
                } else PC.resetCachedMaterial(), lC.setEffect(SC, AC, this._materialContext)
            }
            return !(!lC.effect || !lC.effect.isReady()) && (AC._renderId = PC.getRenderId(), aC._wasPreviouslyReady = !hC, aC._wasPreviouslyUsingInstances = oC, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const CC = this._uniformBuffer;
            CC.addUniform("diffuseLeftColor", 4), CC.addUniform("diffuseRightColor", 4), CC.addUniform("opacityParts", 4), CC.addUniform("reflectionLeftColor", 4), CC.addUniform("reflectionRightColor", 4), CC.addUniform("refractionLeftColor", 4), CC.addUniform("refractionRightColor", 4), CC.addUniform("emissiveLeftColor", 4), CC.addUniform("emissiveRightColor", 4), CC.addUniform("vDiffuseInfos", 2), CC.addUniform("vAmbientInfos", 2), CC.addUniform("vOpacityInfos", 2), CC.addUniform("vEmissiveInfos", 2), CC.addUniform("vLightmapInfos", 2), CC.addUniform("vSpecularInfos", 2), CC.addUniform("vBumpInfos", 3), CC.addUniform("diffuseMatrix", 16), CC.addUniform("ambientMatrix", 16), CC.addUniform("opacityMatrix", 16), CC.addUniform("emissiveMatrix", 16), CC.addUniform("lightmapMatrix", 16), CC.addUniform("specularMatrix", 16), CC.addUniform("bumpMatrix", 16), CC.addUniform("vTangentSpaceParams", 2), CC.addUniform("pointSize", 1), CC.addUniform("alphaCutOff", 1), CC.addUniform("refractionMatrix", 16), CC.addUniform("vRefractionInfos", 4), CC.addUniform("vRefractionPosition", 3), CC.addUniform("vRefractionSize", 3), CC.addUniform("vSpecularColor", 4), CC.addUniform("vEmissiveColor", 3), CC.addUniform("vDiffuseColor", 4), CC.addUniform("vAmbientColor", 3), CC.addUniform("cameraInfo", 4), CC.addUniform("vTextureRepetitionHexTilingParams", 4), (0, EC.qb)(CC, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(DC, lC, oC) {
            const aC = this.YV(),
              PC = oC.materialDefines;
            if (!PC) return;
            const LC = oC.effect;
            if (!LC) return;
            this._activeEffect = LC, lC.getMeshUniformBuffer().bindToEffect(LC, "Mesh"), lC.transferToEffect(DC), this._uniformBuffer.bindToEffect(LC, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, aC, lC, DC, this.isFrozen), wC.d.Bind(aC.eQ().currentRenderPassId, this._activeEffect, lC, DC, this);
            const vC = aC.activeCamera;
            vC ? this._uniformBuffer.updateFloat4("cameraInfo", vC.minZ, vC.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const bC = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", bC[0], bC[1], bC[2], bC[3]), this._eventInfo.subMesh = oC, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), PC.OBJECTSPACE_NORMALMAP && (DC.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const cC = this._mustRebind(aC, LC, oC, lC.visibility),
              hC = aC.eQ()._features.needToAlwaysBindUniformBuffers;
            (0, EC.f)(lC, LC), this._vertexPullingMetadata && (0, RC.d)(LC, this._vertexPullingMetadata);
            const kC = this._uniformBuffer;
            if (cC) {
              if (this.bindViewProjection(LC), !kC.useUbo || !this.isFrozen || !kC.isSync || oC._drawWrapper._forceRebindOnNextCall) {
                if (CC.FresnelEnabled && PC.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (kC.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), kC.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const CC = KC.j.Color3[0];
                    CC.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), kC.updateColor4("opacityParts", CC, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (kC.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), kC.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (kC.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), kC.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (kC.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), kC.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (PC.ALPHATEST && kC.updateFloat("alphaCutOff", this.alphaCutOff), aC.texturesEnabled && (this._diffuseTexture && CC.DiffuseTextureEnabled && (kC.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, EC.C)(this._diffuseTexture, kC, "diffuse")), this._ambientTexture && CC.AmbientTextureEnabled && (kC.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, EC.C)(this._ambientTexture, kC, "ambient")), this._opacityTexture && CC.OpacityTextureEnabled && (kC.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, EC.C)(this._opacityTexture, kC, "opacity")), (0, EC.l)(aC, PC, kC, KC.e.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && CC.ReflectionTextureEnabled || kC.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && CC.EmissiveTextureEnabled && (kC.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, EC.C)(this._emissiveTexture, kC, "emissive")), this._lightmapTexture && CC.LightmapTextureEnabled && (kC.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, EC.C)(this._lightmapTexture, kC, "lightmap")), this._specularTexture && CC.SpecularTextureEnabled && (kC.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, EC.C)(this._specularTexture, kC, "specular")), this._bumpTexture && aC.eQ().getCaps().standardDerivatives && CC.BumpTextureEnabled && (kC.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, EC.C)(this._bumpTexture, kC, "bump"), aC._mirroredCameraPosition ? kC.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : kC.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && CC.RefractionTextureEnabled)) {
                  let CC = 1;
                  if (this._refractionTexture.isCube || (kC.QDC("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (CC = this._refractionTexture.depth)), kC.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, CC, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const CC = this._refractionTexture;
                    kC.updateVector3("vRefractionPosition", CC.boundingBoxPosition), kC.updateVector3("vRefractionSize", CC.boundingBoxSize)
                  }
                }
                this.pointsCloud && kC.updateFloat("pointSize", this.pointSize), kC.updateColor4("vSpecularColor", this.specularColor, this.specularPower), kC.updateColor3("vEmissiveColor", CC.EmissiveTextureEnabled ? this.emissiveColor : KC.e.BlackReadOnly), kC.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), aC.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), kC.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              aC.texturesEnabled && (this._diffuseTexture && CC.DiffuseTextureEnabled && LC.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && CC.AmbientTextureEnabled && LC.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && CC.OpacityTextureEnabled && LC.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && CC.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? LC.setTexture("reflectionCubeSampler", this._reflectionTexture) : LC.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && CC.EmissiveTextureEnabled && LC.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && CC.LightmapTextureEnabled && LC.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && CC.SpecularTextureEnabled && LC.setTexture("specularSampler", this._specularTexture), this._bumpTexture && aC.eQ().getCaps().standardDerivatives && CC.BumpTextureEnabled && LC.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && CC.RefractionTextureEnabled && (this._refractionTexture.isCube ? LC.setTexture("refractionCubeSampler", this._refractionTexture) : LC.setTexture("refraction2DSampler", this._refractionTexture))), this.YV().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(lC) && this.YV().depthPeelingRenderer.bind(LC), this._eventInfo.subMesh = oC, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, XC.c)(LC, this, aC), this.bindEyePosition(LC)
            } else hC && (this._needToBindSceneUbo = !0);
            !cC && this.isFrozen && !hC || !aC.lightsEnabled || this._disableLighting || (0, EC.r)(aC, lC, LC, PC, this._maxSimultaneousLights), !cC && this.isFrozen || ((aC.fogEnabled && lC.applyFog && aC.fogMode !== AC.e.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || lC.receiveShadows || PC.PREPASS || PC.CLUSTLIGHT_BATCH) && this.bindView(LC), (0, EC.i)(aC, lC, LC), PC.NUM_MORPH_INFLUENCERS && (0, EC.v)(lC, LC), PC.BAKED_VERTEX_ANIMATION_TEXTURE && lC.bakedVertexAnimationManager?.bind(LC, PC.INSTANCES), this.useLogarithmicDepth && (0, EC.u)(PC, LC, aC), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(lC, this._activeEffect, oC), kC.update()
          }
          _canBindRunFollower(DC, lC, oC, aC, PC) {
            const AC = DC.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === CC.prototype.isReadyForSubMesh && this.bindForSubMesh === CC.prototype.bindForSubMesh && this._mustRebind === QC.b.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !lC._features.needToAlwaysBindUniformBuffers && !(AC && AC.enabled && AC.currentRTisSceneRT) && !wC.d._Configurations[lC.currentRenderPassId] && !aC.materialDefines?.OBJECTSPACE_NORMALMAP && !oC.skeleton && !PC._bonesComputationForcedToCPU
          }
          _bindRunFollower(CC, DC, lC, oC) {
            this._activeEffect = oC, DC.getMeshUniformBuffer().bindToEffect(oC, "Mesh"), DC.transferToEffect(CC);
            const aC = this._uniformBuffer;
            aC.bindToEffect(oC, "Material");
            const PC = this._scene.activeCamera;
            PC ? aC.updateFloat4("cameraInfo", PC.minZ, PC.maxZ, 0, 0) : aC.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const AC = this.textureRepetitionHexTilingParams;
            aC.updateFloat4("vTextureRepetitionHexTilingParams", AC[0], AC[1], AC[2], AC[3]), this._afterBind(DC, oC, lC), aC.update()
          }
          getAnimatables() {
            const CC = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && CC.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && CC.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && CC.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && CC.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && CC.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && CC.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && CC.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && CC.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && CC.push(this._refractionTexture), CC
          }
          getActiveTextures() {
            const CC = super.getActiveTextures();
            return this._diffuseTexture && CC.push(this._diffuseTexture), this._ambientTexture && CC.push(this._ambientTexture), this._opacityTexture && CC.push(this._opacityTexture), this._reflectionTexture && CC.push(this._reflectionTexture), this._emissiveTexture && CC.push(this._emissiveTexture), this._specularTexture && CC.push(this._specularTexture), this._bumpTexture && CC.push(this._bumpTexture), this._lightmapTexture && CC.push(this._lightmapTexture), this._refractionTexture && CC.push(this._refractionTexture), CC
          }
          hasTexture(CC) {
            return !!super.hasTexture(CC) || (this._diffuseTexture === CC || (this._ambientTexture === CC || (this._opacityTexture === CC || (this._reflectionTexture === CC || (this._emissiveTexture === CC || (this._specularTexture === CC || (this._bumpTexture === CC || (this._lightmapTexture === CC || this._refractionTexture === CC))))))))
          }
          dispose(CC, DC) {
            DC && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(CC, DC)
          }
          clone(DC) {
            let lC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const aC = xC.e.Clone((() => new CC(DC, this.YV())), this, {
              cloneTexturesOnlyOnce: lC
            });
            return aC.name = DC, aC.id = DC, this.stencil.copyTo(aC.stencil), this._clonePlugins(aC, oC), aC
          }
          static Parse(DC, lC, oC) {
            const aC = xC.e.Parse((() => new CC(DC.name, lC)), DC, lC, oC);
            return DC.stencil && aC.stencil.parse(DC.stencil, lC, oC), hC.b._ParsePlugins(DC, aC, lC, oC), aC
          }
          static get DiffuseTextureEnabled() {
            return rC.d.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(CC) {
            rC.d.DiffuseTextureEnabled = CC
          }
          static get DetailTextureEnabled() {
            return rC.d.DetailTextureEnabled
          }
          static set DetailTextureEnabled(CC) {
            rC.d.DetailTextureEnabled = CC
          }
          static get AmbientTextureEnabled() {
            return rC.d.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(CC) {
            rC.d.AmbientTextureEnabled = CC
          }
          static get OpacityTextureEnabled() {
            return rC.d.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(CC) {
            rC.d.OpacityTextureEnabled = CC
          }
          static get ReflectionTextureEnabled() {
            return rC.d.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(CC) {
            rC.d.ReflectionTextureEnabled = CC
          }
          static get EmissiveTextureEnabled() {
            return rC.d.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(CC) {
            rC.d.EmissiveTextureEnabled = CC
          }
          static get SpecularTextureEnabled() {
            return rC.d.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(CC) {
            rC.d.SpecularTextureEnabled = CC
          }
          static get BumpTextureEnabled() {
            return rC.d.BumpTextureEnabled
          }
          static set BumpTextureEnabled(CC) {
            rC.d.BumpTextureEnabled = CC
          }
          static get LightmapTextureEnabled() {
            return rC.d.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(CC) {
            rC.d.LightmapTextureEnabled = CC
          }
          static get RefractionTextureEnabled() {
            return rC.d.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(CC) {
            rC.d.RefractionTextureEnabled = CC
          }
          static get ColorGradingTextureEnabled() {
            return rC.d.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(CC) {
            rC.d.ColorGradingTextureEnabled = CC
          }
          static get FresnelEnabled() {
            return rC.d.FresnelEnabled
          }
          static set FresnelEnabled(CC) {
            rC.d.FresnelEnabled = CC
          }
        }, DC = new WeakMap, bC = new WeakMap, kC = new WeakMap, uC = new WeakMap, jC = new WeakMap, SC = new WeakMap, BC = new WeakMap, sC = new WeakMap, UC = new WeakMap, MC = new WeakMap, IC = new WeakMap, eC = new WeakMap, qC = new WeakMap, tC = new WeakMap, FC = new WeakMap, JC = new WeakMap, OC = new WeakMap, VC = new WeakMap, HC = new WeakMap, WC = new WeakMap, mC = new WeakMap, fC = new WeakMap, GC = new WeakMap, gC = new WeakMap, zC = new WeakMap, YC = new WeakMap, NC = new WeakMap, pC = new WeakMap, CD = new WeakMap, DD = new WeakMap, lD = new WeakMap, oD = new WeakMap, (() => {
          const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(jl[Symbol.metadata] ?? null) : void 0;
          aD = [(0, aC.z)("diffuseTexture")], PD = [(0, aC.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], AD = [(0, aC.z)("ambientTexture")], KD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], LD = [(0, aC.z)("opacityTexture")], vD = [(0, aC.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], bD = [(0, aC.z)("reflectionTexture")], cD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], hD = [(0, aC.z)("emissiveTexture")], kD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], QD = [(0, aC.z)("specularTexture")], rD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], yD = [(0, aC.z)("bumpTexture")], iD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], XD = [(0, aC.z)("lightmapTexture")], RD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], ED = [(0, aC.z)("refractionTexture")], xD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], nD = [(0, aC.l)("ambient")], wD = [(0, aC.l)("diffuse")], uD = [(0, aC.l)("specular")], jD = [(0, aC.l)("emissive")], SD = [(0, aC.J)()], BD = [(0, aC.J)("useAlphaFromDiffuseTexture")], sD = [() => ({
            init(CC) {
              return void 0 === CC && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = CC), CC
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(CC) {
              this._useAlphaFromDiffuseTexture = CC
            }
          })], ZD = [(0, aC.J)("useEmissiveAsIllumination")], UD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], TD = [(0, aC.J)("linkEmissiveWithDiffuse")], dD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], MD = [(0, aC.J)("useSpecularOverAlpha")], ID = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], eD = [(0, aC.J)("useReflectionOverAlpha")], qD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], tD = [(0, aC.J)("disableLighting")], FD = [(0, aC.e)("_markAllSubMeshesAsLightsDirty")], JD = [(0, aC.J)("useObjectSpaceNormalMap")], OD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], VD = [(0, aC.J)("useParallax")], HD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], WD = [(0, aC.J)("useParallaxOcclusion")], mD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], fD = [(0, aC.J)()], GD = [(0, aC.J)("roughness")], gD = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], zD = [(0, aC.J)()], YD = [(0, aC.J)()], ND = [(0, aC.J)()], pD = [(0, aC.J)("useLightmapAsShadowmap")], Cl = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], Dl = [(0, aC.s)("diffuseFresnelParameters")], ll = [(0, aC.e)("_markAllSubMeshesAsFresnelDirty")], ol = [(0, aC.s)("opacityFresnelParameters")], al = [(0, aC.e)("_markAllSubMeshesAsFresnelAndMiscDirty")], Pl = [(0, aC.s)("reflectionFresnelParameters")], Al = [(0, aC.e)("_markAllSubMeshesAsFresnelDirty")], Kl = [(0, aC.s)("refractionFresnelParameters")], Ll = [(0, aC.e)("_markAllSubMeshesAsFresnelDirty")], vl = [(0, aC.s)("emissiveFresnelParameters")], bl = [(0, aC.e)("_markAllSubMeshesAsFresnelDirty")], cl = [(0, aC.J)("useReflectionFresnelFromSpecular")], hl = [(0, aC.e)("_markAllSubMeshesAsFresnelDirty")], kl = [(0, aC.J)("useGlossinessFromSpecularMapAlpha")], Ql = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], rl = [(0, aC.J)("maxSimultaneousLights")], yl = [(0, aC.e)("_markAllSubMeshesAsLightsDirty")], il = [(0, aC.J)("invertNormalMapX")], Xl = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], Rl = [(0, aC.J)("invertNormalMapY")], El = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], xl = [(0, aC.J)("twoSidedLighting")], nl = [(0, aC.e)("_markAllSubMeshesAsTexturesDirty")], wl = [(0, aC.J)("applyDecalMapAfterDetailMap")], ul = [(0, aC.e)("_markAllSubMeshesAsMiscDirty")], (0, oC.g)(CC, null, PD, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "diffuseTexture" in CC,
              get: CC => CC.diffuseTexture,
              set: (CC, DC) => {
                CC.diffuseTexture = DC
              }
            },
            metadata: DC
          }, sl, Zl), (0, oC.g)(CC, null, KD, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "ambientTexture" in CC,
              get: CC => CC.ambientTexture,
              set: (CC, DC) => {
                CC.ambientTexture = DC
              }
            },
            metadata: DC
          }, dl, Ml), (0, oC.g)(CC, null, vD, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "opacityTexture" in CC,
              get: CC => CC.opacityTexture,
              set: (CC, DC) => {
                CC.opacityTexture = DC
              }
            },
            metadata: DC
          }, ql, tl), (0, oC.g)(CC, null, cD, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "reflectionTexture" in CC,
              get: CC => CC.reflectionTexture,
              set: (CC, DC) => {
                CC.reflectionTexture = DC
              }
            },
            metadata: DC
          }, Ol, Vl), (0, oC.g)(CC, null, kD, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "emissiveTexture" in CC,
              get: CC => CC.emissiveTexture,
              set: (CC, DC) => {
                CC.emissiveTexture = DC
              }
            },
            metadata: DC
          }, ml, fl), (0, oC.g)(CC, null, rD, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "specularTexture" in CC,
              get: CC => CC.specularTexture,
              set: (CC, DC) => {
                CC.specularTexture = DC
              }
            },
            metadata: DC
          }, zl, Yl), (0, oC.g)(CC, null, iD, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "bumpTexture" in CC,
              get: CC => CC.bumpTexture,
              set: (CC, DC) => {
                CC.bumpTexture = DC
              }
            },
            metadata: DC
          }, Co, Do), (0, oC.g)(CC, null, RD, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "lightmapTexture" in CC,
              get: CC => CC.lightmapTexture,
              set: (CC, DC) => {
                CC.lightmapTexture = DC
              }
            },
            metadata: DC
          }, Po, Ao), (0, oC.g)(CC, null, xD, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "refractionTexture" in CC,
              get: CC => CC.refractionTexture,
              set: (CC, DC) => {
                CC.refractionTexture = DC
              }
            },
            metadata: DC
          }, vo, bo), (0, oC.g)(CC, null, sD, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "useAlphaFromDiffuseTexture" in CC,
              get: CC => CC.useAlphaFromDiffuseTexture,
              set: (CC, DC) => {
                CC.useAlphaFromDiffuseTexture = DC
              }
            },
            metadata: DC
          }, wo, uo), (0, oC.g)(CC, null, UD, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: CC => "useEmissiveAsIllumination" in CC,
              get: CC => CC.useEmissiveAsIllumination,
              set: (CC, DC) => {
                CC.useEmissiveAsIllumination = DC
              }
            },
            metadata: DC
          }, Bo, so), (0, oC.g)(CC, null, dD, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: CC => "linkEmissiveWithDiffuse" in CC,
              get: CC => CC.linkEmissiveWithDiffuse,
              set: (CC, DC) => {
                CC.linkEmissiveWithDiffuse = DC
              }
            },
            metadata: DC
          }, To, Mo), (0, oC.g)(CC, null, ID, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: CC => "useSpecularOverAlpha" in CC,
              get: CC => CC.useSpecularOverAlpha,
              set: (CC, DC) => {
                CC.useSpecularOverAlpha = DC
              }
            },
            metadata: DC
          }, qo, to), (0, oC.g)(CC, null, qD, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: CC => "useReflectionOverAlpha" in CC,
              get: CC => CC.useReflectionOverAlpha,
              set: (CC, DC) => {
                CC.useReflectionOverAlpha = DC
              }
            },
            metadata: DC
          }, Oo, Vo), (0, oC.g)(CC, null, FD, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: CC => "disableLighting" in CC,
              get: CC => CC.disableLighting,
              set: (CC, DC) => {
                CC.disableLighting = DC
              }
            },
            metadata: DC
          }, mo, fo), (0, oC.g)(CC, null, OD, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: CC => "useObjectSpaceNormalMap" in CC,
              get: CC => CC.useObjectSpaceNormalMap,
              set: (CC, DC) => {
                CC.useObjectSpaceNormalMap = DC
              }
            },
            metadata: DC
          }, zo, Yo), (0, oC.g)(CC, null, HD, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: CC => "useParallax" in CC,
              get: CC => CC.useParallax,
              set: (CC, DC) => {
                CC.useParallax = DC
              }
            },
            metadata: DC
          }, Ca, Da), (0, oC.g)(CC, null, mD, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: CC => "useParallaxOcclusion" in CC,
              get: CC => CC.useParallaxOcclusion,
              set: (CC, DC) => {
                CC.useParallaxOcclusion = DC
              }
            },
            metadata: DC
          }, aa, Pa), (0, oC.g)(CC, null, gD, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: CC => "roughness" in CC,
              get: CC => CC.roughness,
              set: (CC, DC) => {
                CC.roughness = DC
              }
            },
            metadata: DC
          }, ba, ca), (0, oC.g)(CC, null, Cl, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: CC => "useLightmapAsShadowmap" in CC,
              get: CC => CC.useLightmapAsShadowmap,
              set: (CC, DC) => {
                CC.useLightmapAsShadowmap = DC
              }
            },
            metadata: DC
          }, Ea, xa), (0, oC.g)(CC, null, ll, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: CC => "diffuseFresnelParameters" in CC,
              get: CC => CC.diffuseFresnelParameters,
              set: (CC, DC) => {
                CC.diffuseFresnelParameters = DC
              }
            },
            metadata: DC
          }, ua, ja), (0, oC.g)(CC, null, al, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: CC => "opacityFresnelParameters" in CC,
              get: CC => CC.opacityFresnelParameters,
              set: (CC, DC) => {
                CC.opacityFresnelParameters = DC
              }
            },
            metadata: DC
          }, sa, Za), (0, oC.g)(CC, null, Al, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: CC => "reflectionFresnelParameters" in CC,
              get: CC => CC.reflectionFresnelParameters,
              set: (CC, DC) => {
                CC.reflectionFresnelParameters = DC
              }
            },
            metadata: DC
          }, da, Ma), (0, oC.g)(CC, null, Ll, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: CC => "refractionFresnelParameters" in CC,
              get: CC => CC.refractionFresnelParameters,
              set: (CC, DC) => {
                CC.refractionFresnelParameters = DC
              }
            },
            metadata: DC
          }, qa, ta), (0, oC.g)(CC, null, bl, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: CC => "emissiveFresnelParameters" in CC,
              get: CC => CC.emissiveFresnelParameters,
              set: (CC, DC) => {
                CC.emissiveFresnelParameters = DC
              }
            },
            metadata: DC
          }, Oa, Va), (0, oC.g)(CC, null, hl, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: CC => "useReflectionFresnelFromSpecular" in CC,
              get: CC => CC.useReflectionFresnelFromSpecular,
              set: (CC, DC) => {
                CC.useReflectionFresnelFromSpecular = DC
              }
            },
            metadata: DC
          }, ma, fa), (0, oC.g)(CC, null, Ql, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: CC => "useGlossinessFromSpecularMapAlpha" in CC,
              get: CC => CC.useGlossinessFromSpecularMapAlpha,
              set: (CC, DC) => {
                CC.useGlossinessFromSpecularMapAlpha = DC
              }
            },
            metadata: DC
          }, za, Ya), (0, oC.g)(CC, null, yl, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: CC => "maxSimultaneousLights" in CC,
              get: CC => CC.maxSimultaneousLights,
              set: (CC, DC) => {
                CC.maxSimultaneousLights = DC
              }
            },
            metadata: DC
          }, CP, DP), (0, oC.g)(CC, null, Xl, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: CC => "invertNormalMapX" in CC,
              get: CC => CC.invertNormalMapX,
              set: (CC, DC) => {
                CC.invertNormalMapX = DC
              }
            },
            metadata: DC
          }, aP, PP), (0, oC.g)(CC, null, El, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: CC => "invertNormalMapY" in CC,
              get: CC => CC.invertNormalMapY,
              set: (CC, DC) => {
                CC.invertNormalMapY = DC
              }
            },
            metadata: DC
          }, LP, vP), (0, oC.g)(CC, null, nl, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: CC => "twoSidedLighting" in CC,
              get: CC => CC.twoSidedLighting,
              set: (CC, DC) => {
                CC.twoSidedLighting = DC
              }
            },
            metadata: DC
          }, hP, kP), (0, oC.g)(CC, null, ul, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: CC => "applyDecalMapAfterDetailMap" in CC,
              get: CC => CC.applyDecalMapAfterDetailMap,
              set: (CC, DC) => {
                CC.applyDecalMapAfterDetailMap = DC
              }
            },
            metadata: DC
          }, yP, iP), (0, oC.g)(null, null, aD, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "_diffuseTexture" in CC,
              get: CC => CC._diffuseTexture,
              set: (CC, DC) => {
                CC._diffuseTexture = DC
              }
            },
            metadata: DC
          }, Sl, Bl), (0, oC.g)(null, null, AD, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "_ambientTexture" in CC,
              get: CC => CC._ambientTexture,
              set: (CC, DC) => {
                CC._ambientTexture = DC
              }
            },
            metadata: DC
          }, Ul, Tl), (0, oC.g)(null, null, LD, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "_opacityTexture" in CC,
              get: CC => CC._opacityTexture,
              set: (CC, DC) => {
                CC._opacityTexture = DC
              }
            },
            metadata: DC
          }, Il, el), (0, oC.g)(null, null, bD, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "_reflectionTexture" in CC,
              get: CC => CC._reflectionTexture,
              set: (CC, DC) => {
                CC._reflectionTexture = DC
              }
            },
            metadata: DC
          }, Fl, Jl), (0, oC.g)(null, null, hD, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "_emissiveTexture" in CC,
              get: CC => CC._emissiveTexture,
              set: (CC, DC) => {
                CC._emissiveTexture = DC
              }
            },
            metadata: DC
          }, Hl, Wl), (0, oC.g)(null, null, QD, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "_specularTexture" in CC,
              get: CC => CC._specularTexture,
              set: (CC, DC) => {
                CC._specularTexture = DC
              }
            },
            metadata: DC
          }, Gl, gl), (0, oC.g)(null, null, yD, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "_bumpTexture" in CC,
              get: CC => CC._bumpTexture,
              set: (CC, DC) => {
                CC._bumpTexture = DC
              }
            },
            metadata: DC
          }, Nl, pl), (0, oC.g)(null, null, XD, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "_lightmapTexture" in CC,
              get: CC => CC._lightmapTexture,
              set: (CC, DC) => {
                CC._lightmapTexture = DC
              }
            },
            metadata: DC
          }, oo, ao), (0, oC.g)(null, null, ED, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "_refractionTexture" in CC,
              get: CC => CC._refractionTexture,
              set: (CC, DC) => {
                CC._refractionTexture = DC
              }
            },
            metadata: DC
          }, Ko, Lo), (0, oC.g)(null, null, nD, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "ambientColor" in CC,
              get: CC => CC.ambientColor,
              set: (CC, DC) => {
                CC.ambientColor = DC
              }
            },
            metadata: DC
          }, co, ho), (0, oC.g)(null, null, wD, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "diffuseColor" in CC,
              get: CC => CC.diffuseColor,
              set: (CC, DC) => {
                CC.diffuseColor = DC
              }
            },
            metadata: DC
          }, ko, Qo), (0, oC.g)(null, null, uD, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "specularColor" in CC,
              get: CC => CC.specularColor,
              set: (CC, DC) => {
                CC.specularColor = DC
              }
            },
            metadata: DC
          }, ro, yo), (0, oC.g)(null, null, jD, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "emissiveColor" in CC,
              get: CC => CC.emissiveColor,
              set: (CC, DC) => {
                CC.emissiveColor = DC
              }
            },
            metadata: DC
          }, io, Xo), (0, oC.g)(null, null, SD, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: CC => "specularPower" in CC,
              get: CC => CC.specularPower,
              set: (CC, DC) => {
                CC.specularPower = DC
              }
            },
            metadata: DC
          }, Ro, Eo), (0, oC.g)(null, null, BD, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "_useAlphaFromDiffuseTexture" in CC,
              get: CC => CC._useAlphaFromDiffuseTexture,
              set: (CC, DC) => {
                CC._useAlphaFromDiffuseTexture = DC
              }
            },
            metadata: DC
          }, xo, no), (0, oC.g)(null, null, ZD, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: CC => "_useEmissiveAsIllumination" in CC,
              get: CC => CC._useEmissiveAsIllumination,
              set: (CC, DC) => {
                CC._useEmissiveAsIllumination = DC
              }
            },
            metadata: DC
          }, jo, So), (0, oC.g)(null, null, TD, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: CC => "_linkEmissiveWithDiffuse" in CC,
              get: CC => CC._linkEmissiveWithDiffuse,
              set: (CC, DC) => {
                CC._linkEmissiveWithDiffuse = DC
              }
            },
            metadata: DC
          }, Zo, Uo), (0, oC.g)(null, null, MD, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: CC => "_useSpecularOverAlpha" in CC,
              get: CC => CC._useSpecularOverAlpha,
              set: (CC, DC) => {
                CC._useSpecularOverAlpha = DC
              }
            },
            metadata: DC
          }, Io, eo), (0, oC.g)(null, null, eD, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: CC => "_useReflectionOverAlpha" in CC,
              get: CC => CC._useReflectionOverAlpha,
              set: (CC, DC) => {
                CC._useReflectionOverAlpha = DC
              }
            },
            metadata: DC
          }, Fo, Jo), (0, oC.g)(null, null, tD, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: CC => "_disableLighting" in CC,
              get: CC => CC._disableLighting,
              set: (CC, DC) => {
                CC._disableLighting = DC
              }
            },
            metadata: DC
          }, Ho, Wo), (0, oC.g)(null, null, JD, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: CC => "_useObjectSpaceNormalMap" in CC,
              get: CC => CC._useObjectSpaceNormalMap,
              set: (CC, DC) => {
                CC._useObjectSpaceNormalMap = DC
              }
            },
            metadata: DC
          }, Go, go), (0, oC.g)(null, null, VD, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: CC => "_useParallax" in CC,
              get: CC => CC._useParallax,
              set: (CC, DC) => {
                CC._useParallax = DC
              }
            },
            metadata: DC
          }, No, po), (0, oC.g)(null, null, WD, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: CC => "_useParallaxOcclusion" in CC,
              get: CC => CC._useParallaxOcclusion,
              set: (CC, DC) => {
                CC._useParallaxOcclusion = DC
              }
            },
            metadata: DC
          }, la, oa), (0, oC.g)(null, null, fD, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: CC => "parallaxScaleBias" in CC,
              get: CC => CC.parallaxScaleBias,
              set: (CC, DC) => {
                CC.parallaxScaleBias = DC
              }
            },
            metadata: DC
          }, Aa, Ka), (0, oC.g)(null, null, GD, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: CC => "_roughness" in CC,
              get: CC => CC._roughness,
              set: (CC, DC) => {
                CC._roughness = DC
              }
            },
            metadata: DC
          }, La, va), (0, oC.g)(null, null, zD, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: CC => "indexOfRefraction" in CC,
              get: CC => CC.indexOfRefraction,
              set: (CC, DC) => {
                CC.indexOfRefraction = DC
              }
            },
            metadata: DC
          }, ha, ka), (0, oC.g)(null, null, YD, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: CC => "invertRefractionY" in CC,
              get: CC => CC.invertRefractionY,
              set: (CC, DC) => {
                CC.invertRefractionY = DC
              }
            },
            metadata: DC
          }, Qa, ra), (0, oC.g)(null, null, ND, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: CC => "alphaCutOff" in CC,
              get: CC => CC.alphaCutOff,
              set: (CC, DC) => {
                CC.alphaCutOff = DC
              }
            },
            metadata: DC
          }, ya, ia), (0, oC.g)(null, null, pD, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: CC => "_useLightmapAsShadowmap" in CC,
              get: CC => CC._useLightmapAsShadowmap,
              set: (CC, DC) => {
                CC._useLightmapAsShadowmap = DC
              }
            },
            metadata: DC
          }, Xa, Ra), (0, oC.g)(null, null, Dl, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: CC => "_diffuseFresnelParameters" in CC,
              get: CC => CC._diffuseFresnelParameters,
              set: (CC, DC) => {
                CC._diffuseFresnelParameters = DC
              }
            },
            metadata: DC
          }, na, wa), (0, oC.g)(null, null, ol, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: CC => "_opacityFresnelParameters" in CC,
              get: CC => CC._opacityFresnelParameters,
              set: (CC, DC) => {
                CC._opacityFresnelParameters = DC
              }
            },
            metadata: DC
          }, Sa, Ba), (0, oC.g)(null, null, Pl, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: CC => "_reflectionFresnelParameters" in CC,
              get: CC => CC._reflectionFresnelParameters,
              set: (CC, DC) => {
                CC._reflectionFresnelParameters = DC
              }
            },
            metadata: DC
          }, Ua, Ta), (0, oC.g)(null, null, Kl, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: CC => "_refractionFresnelParameters" in CC,
              get: CC => CC._refractionFresnelParameters,
              set: (CC, DC) => {
                CC._refractionFresnelParameters = DC
              }
            },
            metadata: DC
          }, Ia, ea), (0, oC.g)(null, null, vl, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: CC => "_emissiveFresnelParameters" in CC,
              get: CC => CC._emissiveFresnelParameters,
              set: (CC, DC) => {
                CC._emissiveFresnelParameters = DC
              }
            },
            metadata: DC
          }, Fa, Ja), (0, oC.g)(null, null, cl, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: CC => "_useReflectionFresnelFromSpecular" in CC,
              get: CC => CC._useReflectionFresnelFromSpecular,
              set: (CC, DC) => {
                CC._useReflectionFresnelFromSpecular = DC
              }
            },
            metadata: DC
          }, Ha, Wa), (0, oC.g)(null, null, kl, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: CC => "_useGlossinessFromSpecularMapAlpha" in CC,
              get: CC => CC._useGlossinessFromSpecularMapAlpha,
              set: (CC, DC) => {
                CC._useGlossinessFromSpecularMapAlpha = DC
              }
            },
            metadata: DC
          }, Ga, ga), (0, oC.g)(null, null, rl, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: CC => "_maxSimultaneousLights" in CC,
              get: CC => CC._maxSimultaneousLights,
              set: (CC, DC) => {
                CC._maxSimultaneousLights = DC
              }
            },
            metadata: DC
          }, Na, pa), (0, oC.g)(null, null, il, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: CC => "_invertNormalMapX" in CC,
              get: CC => CC._invertNormalMapX,
              set: (CC, DC) => {
                CC._invertNormalMapX = DC
              }
            },
            metadata: DC
          }, lP, oP), (0, oC.g)(null, null, Rl, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: CC => "_invertNormalMapY" in CC,
              get: CC => CC._invertNormalMapY,
              set: (CC, DC) => {
                CC._invertNormalMapY = DC
              }
            },
            metadata: DC
          }, AP, KP), (0, oC.g)(null, null, xl, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: CC => "_twoSidedLighting" in CC,
              get: CC => CC._twoSidedLighting,
              set: (CC, DC) => {
                CC._twoSidedLighting = DC
              }
            },
            metadata: DC
          }, bP, cP), (0, oC.g)(null, null, wl, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: CC => "_applyDecalMapAfterDetailMap" in CC,
              get: CC => CC._applyDecalMapAfterDetailMap,
              set: (CC, DC) => {
                CC._applyDecalMapAfterDetailMap = DC
              }
            },
            metadata: DC
          }, QP, rP), DC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: DC
          })
        })(), CC.ForceGLSL = !1, CC._ShaderLoader = new nC.d((() => [Promise.all([lC.e(641), lC.e(640)]).then((() => lC(54744))), Promise.all([lC.e(646), lC.e(642), lC.e(655), lC.e(645)]).then((() => lC(54902)))]), (() => [Promise.all([lC.e(662), lC.e(657)]).then((() => lC(55043))), Promise.all([lC.e(663), lC.e(673), lC.e(659)]).then((() => lC(55250)))])), CC
      })(),
      IC = !1;

    function eC() {
      IC || (IC = !0, (0, cC.f)(), (0, BC.f)("BABYLON.StandardMaterial", MC), AC.e.DefaultMaterialFactory = CC => new MC("default material", CC))
    }
    Object.getOwnPropertyDescriptor(MC.prototype, "decalMap") || Object.defineProperty(MC.prototype, "decalMap", (0, sC.h)("StandardMaterial", "decalMap"))
  },
  42915: (CC, DC, lC) => {
    function oC(CC) {
      return class extends CC {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    lC.d(DC, {
      e: () => oC
    })
  },
  42905: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      constructor(CC, DC) {
        this._webGL = {
          load: CC,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: DC,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(CC) {
        const DC = 1 === CC ? this._webGPU : this._webGL;
        return DC.loaded ? void 0 : async () => {
          await this._loadAsync(DC)
        }
      }
      async _loadAsync(CC) {
        if (CC.loaded) return;
        let DC = CC.loadPromise;
        const lC = null === DC;
        lC && (DC = Promise.all(CC.load()), CC.loadPromise = DC);
        let oC = !1;
        try {
          await DC, oC = !0
        } finally {
          lC && this._completeLoad(CC, oC)
        }
      }
      _completeLoad(CC, DC) {
        CC.loaded = DC, CC.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);