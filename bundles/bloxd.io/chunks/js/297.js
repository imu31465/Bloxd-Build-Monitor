export const id = 297;
export const ids = [297];
export const modules = {
  42366: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(41981);

    function aX(XX) {
      return class extends XX {
        constructor() {
          super(...arguments);
          const XX = new.target;
          if (!XX[Symbol.metadata]) {
            const RX = Object.getPrototypeOf(XX)?.[Symbol.metadata];
            XX[Symbol.metadata] = RX ? Object.create(RX) : {}
          }
          const RX = (0, fX.b)(XX[Symbol.metadata]);
          RX._imageProcessingConfiguration || (RX._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(XX) {
          this._attachImageProcessingConfiguration(XX), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(XX) {
          XX !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !XX && this.Bx ? this._imageProcessingConfiguration = this.Bx().imageProcessingConfiguration : XX && (this._imageProcessingConfiguration = XX), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(XX) {
          this.imageProcessingConfiguration.colorCurvesEnabled = XX
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(XX) {
          this.imageProcessingConfiguration.colorGradingEnabled = XX
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(XX) {
          this._imageProcessingConfiguration.toneMappingEnabled = XX
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(XX) {
          this._imageProcessingConfiguration.exposure = XX
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(XX) {
          this._imageProcessingConfiguration.contrast = XX
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(XX) {
          this._imageProcessingConfiguration.colorGradingTexture = XX
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(XX) {
          this._imageProcessingConfiguration.colorCurves = XX
        }
      }
    }
  },
  42254: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      e: () => aX
    });
    var fX = CX(42256);

    function aX(XX) {
      return class extends XX {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class nX extends fX.c {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  42330: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => dX
    });
    var fX = CX(41969),
      aX = CX(42258),
      nX = CX(41975),
      AX = CX(42308),
      oX = CX(42256),
      iX = CX(42336),
      LX = CX(42297);
    class cX extends oX.c {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let dX = (() => {
      var XX, RX, CX, oX;
      let dX, hX, PX, GX, NX, eX, bX = iX.d,
        QX = [],
        TX = [],
        uX = [],
        jX = [],
        SX = [],
        zX = [],
        WX = [],
        ZX = [],
        JX = [],
        pX = [],
        BX = [],
        VX = [];
      return XX = class extends bX {
        get texture() {
          return (0, fX.b)(this, RX, "f")
        }
        set texture(XX) {
          (0, fX.f)(this, RX, XX, "f")
        }
        get normalBlendMethod() {
          return (0, fX.b)(this, CX, "f")
        }
        set normalBlendMethod(XX) {
          (0, fX.f)(this, CX, XX, "f")
        }
        get isEnabled() {
          return (0, fX.b)(this, oX, "f")
        }
        set isEnabled(XX) {
          (0, fX.f)(this, oX, XX, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(XX) {
          let nX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(XX, "DetailMap", 140, new cX, nX), this._texture = null, RX.set(this, (0, fX.k)(this, QX, void 0)), this.diffuseBlendLevel = ((0, fX.k)(this, TX), (0, fX.k)(this, uX, 1)), this.roughnessBlendLevel = ((0, fX.k)(this, jX), (0, fX.k)(this, SX, 1)), this.bumpLevel = ((0, fX.k)(this, zX), (0, fX.k)(this, WX, 1)), this._normalBlendMethod = ((0, fX.k)(this, ZX), aX.e.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), CX.set(this, (0, fX.k)(this, JX, void 0)), this._isEnabled = ((0, fX.k)(this, pX), !1), oX.set(this, (0, fX.k)(this, BX, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, fX.k)(this, VX), this._internalMarkAllSubMeshesAsTexturesDirty = XX._dirtyCallbacks[1]
        }
        isReadyForSubMesh(XX, RX, CX) {
          return !this._isEnabled || !(XX._areTexturesDirty && RX.texturesEnabled && CX.getCaps().standardDerivatives && this._texture && AX.d.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(XX, RX) {
          if (this._isEnabled) {
            XX.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const CX = RX.gG();
            XX._areTexturesDirty && (CX.getCaps().standardDerivatives && this._texture && AX.d.DetailTextureEnabled && this._isEnabled ? ((0, LX.bb)(this._texture, XX, "DETAIL"), XX.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : XX.DETAIL = !1)
          } else XX.DETAIL = !1
        }
        bindForSubMesh(XX, RX) {
          if (!this._isEnabled) return;
          const CX = this._material.isFrozen;
          XX.useUbo && CX && XX.isSync || this._texture && AX.d.DetailTextureEnabled && (XX.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, LX.w)(this._texture, XX, "detail")), RX.texturesEnabled && this._texture && AX.d.DetailTextureEnabled && XX.setTexture("detailSampler", this._texture)
        }
        hasTexture(XX) {
          return this._texture === XX
        }
        getActiveTextures(XX) {
          this._texture && XX.push(this._texture)
        }
        getAnimatables(XX) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && XX.push(this._texture)
        }
        dispose(XX) {
          XX && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(XX) {
          XX.push("detailSampler")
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
      }, RX = new WeakMap, CX = new WeakMap, oX = new WeakMap, (() => {
        const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(bX[Symbol.metadata] ?? null) : void 0;
        dX = [(0, nX.C)("detailTexture"), (0, nX.f)("_markAllSubMeshesAsTexturesDirty")], hX = [(0, nX.H)()], PX = [(0, nX.H)()], GX = [(0, nX.H)()], NX = [(0, nX.H)(), (0, nX.f)("_markAllSubMeshesAsTexturesDirty")], eX = [(0, nX.H)(), (0, nX.f)("_markAllSubMeshesAsTexturesDirty")], (0, fX.j)(XX, null, dX, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: XX => "texture" in XX,
            get: XX => XX.texture,
            set: (XX, RX) => {
              XX.texture = RX
            }
          },
          metadata: RX
        }, QX, TX), (0, fX.j)(XX, null, NX, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: XX => "normalBlendMethod" in XX,
            get: XX => XX.normalBlendMethod,
            set: (XX, RX) => {
              XX.normalBlendMethod = RX
            }
          },
          metadata: RX
        }, JX, pX), (0, fX.j)(XX, null, eX, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "isEnabled" in XX,
            get: XX => XX.isEnabled,
            set: (XX, RX) => {
              XX.isEnabled = RX
            }
          },
          metadata: RX
        }, BX, VX), (0, fX.j)(null, null, hX, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: XX => "diffuseBlendLevel" in XX,
            get: XX => XX.diffuseBlendLevel,
            set: (XX, RX) => {
              XX.diffuseBlendLevel = RX
            }
          },
          metadata: RX
        }, uX, jX), (0, fX.j)(null, null, PX, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: XX => "roughnessBlendLevel" in XX,
            get: XX => XX.roughnessBlendLevel,
            set: (XX, RX) => {
              XX.roughnessBlendLevel = RX
            }
          },
          metadata: RX
        }, SX, zX), (0, fX.j)(null, null, GX, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: XX => "bumpLevel" in XX,
            get: XX => XX.bumpLevel,
            set: (XX, RX) => {
              XX.bumpLevel = RX
            }
          },
          metadata: RX
        }, WX, ZX), RX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RX
        })
      })(), XX
    })()
  },
  42256: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    class fX {
      constructor(XX) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = XX, XX)
          for (const RX in XX) Object.prototype.hasOwnProperty.call(XX, RX) && this._setDefaultValue(RX)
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
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || XX, this._isDirty = !0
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
        for (const XX of Object.keys(this)) "_" !== XX[0] && this._keys.push(XX);
        if (this._externalProperties)
          for (const XX in this._externalProperties) - 1 === this._keys.indexOf(XX) && this._keys.push(XX)
      }
      isEqual(XX) {
        if (this._keys.length !== XX._keys.length) return !1;
        for (let RX = 0; RX < this._keys.length; RX++) {
          const CX = this._keys[RX];
          if (this[CX] !== XX[CX]) return !1
        }
        return !0
      }
      cloneTo(XX) {
        this._keys.length !== XX._keys.length && (XX._keys = this._keys.slice(0));
        for (let RX = 0; RX < this._keys.length; RX++) {
          const CX = this._keys[RX];
          XX[CX] = this[CX]
        }
      }
      reset() {
        for (const XX of this._keys) this._setDefaultValue(XX)
      }
      _setDefaultValue(XX) {
        const RX = this._externalProperties?.[XX]?.type ?? typeof this[XX],
          CX = this._externalProperties?.[XX]?.default;
        switch (RX) {
          case "number":
            this[XX] = CX ?? 0;
            break;
          case "string":
            this[XX] = CX ?? "";
            break;
          default:
            this[XX] = CX ?? !1
        }
      }
      toString() {
        let XX = "";
        for (let RX = 0; RX < this._keys.length; RX++) {
          const CX = this._keys[RX],
            fX = this[CX];
          switch (typeof fX) {
            case "number":
            case "string":
              XX += "#define " + CX + " " + fX + "\n";
              break;
            default:
              fX && (XX += "#define " + CX + "\n")
          }
        }
        return XX
      }
    }
  },
  42343: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      f: () => AX,
      i: () => nX
    });
    var fX, aX = CX(38547);

    function nX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const fX = RX(XX);
      if (!Number.isInteger(fX) || fX < 0 || fX > CX) throw new Error(`Invalid geometry object ID ${fX} for mesh "${XX.name}". Object IDs must be integers between 0 and 0x${CX.toString(16).toUpperCase()}.`);
      return fX
    }

    function AX(XX, RX) {
      const CX = RX(XX);
      if (!Number.isInteger(CX) || CX < 0 || CX > 255 || 0 !== CX && 0 === (63 & CX)) throw new Error(`Invalid geometry mesh-blending tag ${CX} for mesh "${XX.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return CX
    }! function(XX) {
      XX[XX.Zero = 0] = "Zero", XX[XX.One = 1] = "One", XX[XX.MaxViewZ = 2] = "MaxViewZ", XX[XX.NoClear = 3] = "NoClear"
    }(fX || (fX = {}));
    class oX {
      static CreateConfiguration(XX) {
        return oX._Configurations[XX] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: aX.b.Zero(),
          currentViewProjection: aX.b.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, oX._Configurations[XX]
      }
      static DeleteConfiguration(XX) {
        delete oX._Configurations[XX]
      }
      static GetConfiguration(XX) {
        return oX._Configurations[XX]
      }
      static _PrepareConfiguration(XX, RX, CX) {
        const fX = oX._Configurations[XX];
        fX._attachments = RX, fX._colorAttachments = CX, fX._mrtCount = RX.length;
        let aX = "#define PREPASS\n";
        for (const nX of oX.GeometryTextureDescriptions) {
          const XX = fX.defines[nX.defineIndex];
          void 0 !== XX && (aX += `#define ${nX.define}\n#define ${nX.defineIndex} ${XX}\n`)
        }
        fX.objectIdIsRedFormat && (aX += "#define PREPASS_OBJECT_ID_R8\n"), fX._defines = aX + `#define SCENE_MRT_COUNT ${RX.length}\n`
      }
      static _PrepareStringDefines(XX, RX) {
        const CX = oX._Configurations[XX];
        return !!CX?._defines && (RX.push(CX._defines), !0)
      }
      static _BindAttachmentsForEffect(XX, RX) {
        const CX = oX._Configurations[XX.currentRenderPassId];
        return !CX?._attachments || (XX.bindAttachments(RX._multiTarget ? CX._attachments : CX._colorAttachments), RX._multiTarget || void 0 !== CX.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(XX) {
        const RX = oX._Configurations[XX.currentRenderPassId];
        RX?._colorAttachments && XX.bindAttachments(RX._colorAttachments)
      }
      static _BindColorAttachments(XX) {
        const RX = oX._Configurations[XX.currentRenderPassId];
        return !RX?._colorAttachments || (XX.bindAttachments(RX._colorAttachments), void 0 !== RX.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(XX) {
        const RX = oX._Configurations[XX.currentRenderPassId];
        return !RX?._colorAttachments || void 0 !== RX.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(XX, RX) {
        const CX = oX._Configurations[XX.currentRenderPassId];
        if (!CX) return;
        const fX = XX.getAlphaMode(),
          aX = void 0 === CX.defines.PREPASS_COLOR_INDEX || 2 === fX || 1 === fX || 17 === fX;
        RX.setFloat("geometryZeroAlphaDiscard", aX ? 1 : 0)
      }
      static AddUniformsAndSamplers(XX, RX) {
        XX.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(XX, RX) {
        for (const CX of RX)
          if (CX.yJ)
            for (const RX of CX.yJ) RX._removeDrawWrapper(XX)
      }
      static PrepareDefines(XX, RX, CX) {
        if (!CX._arePrePassDirty) return;
        const fX = oX._Configurations[XX];
        if (!fX) return;
        CX.PREPASS = !0;
        let aX = 0;
        for (let nX = 0; nX < oX.GeometryTextureDescriptions.length; nX++) {
          const XX = oX.GeometryTextureDescriptions[nX],
            RX = XX.define,
            AX = XX.defineIndex,
            iX = fX.defines[AX];
          void 0 !== iX ? (CX[RX] = !0, CX[AX] = iX, aX++) : (CX[RX] = !1, delete CX[AX])
        }
        CX.PREPASS_OBJECT_ID_R8 = fX.objectIdIsRedFormat, CX.SCENE_MRT_COUNT = fX._mrtCount ?? aX, CX.BONES_VELOCITY_ENABLED = RX.useBones && RX.computeBonesUsingShaders && RX.skeleton && !RX.skeleton.isUsingTextureForMatrices && -1 === fX.excludedSkinnedMesh.indexOf(RX)
      }
      static Bind(XX, RX, CX, fX, aX) {
        const iX = oX._Configurations[XX];
        if (!iX) return;
        const LX = CX.Bx(),
          cX = LX.gG();
        if (iX.reverseCulling && cX.setStateCullFaceType(LX._mirroredCameraPosition ? aX.cullBackFaces : !aX.cullBackFaces), void 0 !== iX.defines.PREPASS_OBJECT_ID_INDEX) {
          const XX = iX.objectIdIsRedFormat ? 255 : 16777215;
          let fX = CX.uniqueId;
          if (iX.objectIdProvider) fX = nX(CX, iX.objectIdProvider, XX);
          else if (fX > XX) throw new Error(`Invalid geometry object ID ${fX} for mesh "${CX.name}". Object IDs must be integers between 0 and 0x${XX.toString(16).toUpperCase()}.`);
          RX.setFloat("objectId", fX)
        }
        if (void 0 !== iX.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const XX = iX.meshBlendTagProvider ? AX(CX, iX.meshBlendTagProvider) : CX.meshBlendingTag;
          RX.setInt("meshBlendTag", XX)
        }
        if (void 0 !== iX.defines.PREPASS_VELOCITY_INDEX || void 0 !== iX.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const XX = iX._currentWorldMatrices ?? (iX._currentWorldMatrices = {}),
            aX = iX._worldMatrixFrameIds ?? (iX._worldMatrixFrameIds = {});
          if (XX[CX.uniqueId] || (XX[CX.uniqueId] = fX.clone(), iX.previousWorldMatrices[CX.uniqueId] = fX.clone()), aX[CX.uniqueId] !== cX.frameId && (iX.previousWorldMatrices[CX.uniqueId].YV(XX[CX.uniqueId]), aX[CX.uniqueId] = cX.frameId), XX[CX.uniqueId].YV(fX), -1 === iX.lastUpdateFrameId ? (iX.lastUpdateFrameId = cX.frameId, iX.previousViewProjection.YV(LX.getTransformMatrix()), iX.currentViewProjection.YV(LX.getTransformMatrix())) : iX.currentViewProjection.updateFlag !== LX.getTransformMatrix().updateFlag ? (iX.lastUpdateFrameId = cX.frameId, iX.previousViewProjection.YV(iX.currentViewProjection), iX.currentViewProjection.YV(LX.getTransformMatrix())) : iX.lastUpdateFrameId !== cX.frameId && (iX.lastUpdateFrameId = cX.frameId, iX.previousViewProjection.YV(iX.currentViewProjection)), RX.setMatrix("previousWorld", iX.previousWorldMatrices[CX.uniqueId]), RX.setMatrix("previousViewProjection", iX.previousViewProjection), CX.useBones && CX.computeBonesUsingShaders && CX.skeleton) {
            const XX = CX.skeleton;
            if (!XX.isUsingTextureForMatrices || -1 === RX.getUniformIndex("boneTextureInfo")) {
              const fX = XX.getTransformMatrices(CX);
              fX && (iX.previousBones[CX.uniqueId] || (iX.previousBones[CX.uniqueId] = fX.slice()), RX.setMatrices("mPreviousBones", iX.previousBones[CX.uniqueId]), iX.previousBones[CX.uniqueId].set(fX))
            }
          }
        }
      }
    }
    oX.GeometryTextureDescriptions = [{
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
    }], oX._Configurations = {}
  },
  42336: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => hX,
      f: () => GX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(41868),
      AX = CX(41826);
    const oX = new RegExp("^([gimus]+)!");
    class iX {
      constructor(XX) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = XX, this._scene = XX.Bx(), this._engine = this._scene.gG()
      }
      _addPlugin(XX) {
        for (let fX = 0; fX < this._plugins.length; ++fX)
          if (this._plugins[fX].name === XX.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !XX.isCompatible(this._material.shaderLanguage)) throw `The plugin "${XX.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const RX = XX.getClassName();
        iX._MaterialPluginClassToMainDefine[RX] || (iX._MaterialPluginClassToMainDefine[RX] = "MATERIALPLUGIN_" + ++iX._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (XX, RX) => this._handlePluginEvent(XX, RX), this._plugins.push(XX), this._plugins.sort(((XX, RX) => XX.priority - RX.priority)), this._codeInjectionPoints = {};
        const CX = {};
        CX[iX._MaterialPluginClassToMainDefine[RX]] = {
          type: "boolean",
          default: !0
        };
        for (const fX of this._plugins) fX.collectDefines(CX), this._collectPointNames("vertex", fX.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", fX.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = CX, !0
      }
      _activatePlugin(XX) {
        -1 === this._activePlugins.indexOf(XX) && (this._activePlugins.push(XX), this._activePlugins.sort(((XX, RX) => XX.priority - RX.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), XX.registerForExtraEvents && (this._activePluginsForExtraEvents.push(XX), this._activePluginsForExtraEvents.sort(((XX, RX) => XX.priority - RX.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(XX) {
        for (let RX = 0; RX < this._plugins.length; ++RX)
          if (this._plugins[RX].name === XX) return this._plugins[RX];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(XX) {
        let RX = !0;
        for (const CX of this._activePlugins) RX = RX && CX.isReadyForSubMesh(XX.defines, this._scene, this._engine, XX.subMesh);
        XX.isReadyForSubMesh = RX
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(XX) {
        for (const RX of this._activePlugins) RX.prepareDefinesBeforeAttributes(XX.defines, this._scene, XX.mesh)
      }
      _handlePluginEventPrepareDefines(XX) {
        for (const RX of this._activePlugins) RX.prepareDefines(XX.defines, this._scene, XX.mesh)
      }
      _handlePluginEventHardBindForSubMesh(XX) {
        for (const RX of this._activePluginsForExtraEvents) RX.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, XX.subMesh)
      }
      _handlePluginEventBindForSubMesh(XX) {
        for (const RX of this._activePlugins) RX.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, XX.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(XX) {
        let RX = !1;
        for (const CX of this._activePluginsForExtraEvents)
          if (RX = CX.hasRenderTargetTextures(), RX) break;
        XX.hasRenderTargetTextures = RX
      }
      _handlePluginEventFillRenderTargetTextures(XX) {
        for (const RX of this._activePluginsForExtraEvents) RX.fillRenderTargetTextures(XX.renderTargets)
      }
      _handlePluginEvent(XX, RX) {
        switch (XX) {
          case 512: {
            const XX = RX;
            for (const RX of this._activePlugins) RX.getActiveTextures(XX.activeTextures);
            break
          }
          case 256: {
            const XX = RX;
            for (const RX of this._activePlugins) RX.getAnimatables(XX.animatables);
            break
          }
          case 1024: {
            const XX = RX;
            let CX = !1;
            for (const RX of this._activePlugins)
              if (CX = RX.hasTexture(XX.texture), CX) break;
            XX.hasTexture = CX;
            break
          }
          case 2: {
            const XX = RX;
            for (const RX of this._plugins) RX.dispose(XX.forceDisposeTextures);
            break
          }
          case 4:
            RX.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const XX = RX;
            for (const RX of this._activePlugins) XX.fallbackRank = RX.addFallbacks(XX.defines, XX.fallbacks, XX.fallbackRank), RX.getAttributes(XX.attributes, this._scene, XX.mesh);
            this._uniformList.length > 0 && XX.uniforms.push(...this._uniformList), this._samplerList.length > 0 && XX.samplers.push(...this._samplerList), this._uboList.length > 0 && XX.uniformBuffersNames.push(...this._uboList), XX.customCode = this._injectCustomCode(XX, XX.customCode);
            break
          }
          case 8: {
            const XX = RX;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const CX = 1 === this._material.shaderLanguage;
            for (const RX of this._plugins) {
              const fX = RX.getUniforms(this._material.shaderLanguage);
              if (fX) {
                if (fX.ubo)
                  for (const RX of fX.ubo) {
                    if (RX.size && RX.type) {
                      const fX = RX.arraySize ?? 0;
                      if (XX.ubo.addUniform(RX.name, RX.size, fX), CX) {
                        let XX;
                        switch (RX.type) {
                          case "mat4":
                            XX = "mat4x4f";
                            break;
                          case "float":
                            XX = "f32";
                            break;
                          default:
                            XX = `${RX.type}f`
                        }
                        this._uboDeclaration += fX > 0 ? `uniform ${RX.name}: array<${XX}, ${fX}>;\n` : `uniform ${RX.name}: ${XX};\n`
                      } else this._uboDeclaration += `${RX.type} ${RX.name}${fX>0?`[${fX}]`:""};\n`
                    }
                    this._uniformList.push(RX.name)
                  }
                fX.vertex && (this._vertexDeclaration += fX.vertex + "\n"), fX.fragment && (this._fragmentDeclaration += fX.fragment + "\n"), fX.externalUniforms && this._uniformList.push(...fX.externalUniforms)
              }
              RX.getSamplers(this._samplerList), RX.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(XX, RX) {
        if (RX)
          for (const CX in RX) this._codeInjectionPoints[XX] || (this._codeInjectionPoints[XX] = {}), this._codeInjectionPoints[XX][CX] = !0
      }
      _injectCustomCode(XX, RX) {
        return (CX, fX) => {
          RX && (fX = RX(CX, fX)), this._uboDeclaration && (fX = fX.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (fX = fX.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (fX = fX.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const aX = this._codeInjectionPoints?.[CX];
          if (!aX) return fX;
          let iX = null;
          for (let RX in aX) {
            let aX = "";
            for (const fX of this._activePlugins) {
              const oX = this._material.shaderLanguage;
              let LX = fX.getCustomCode(CX, oX)?.[RX];
              LX && (fX.resolveIncludes && (null === iX && (iX = {
                defines: [],
                indexParameters: XX.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: AX.d.GetShadersRepository(oX),
                includesShadersStore: AX.d.GetIncludesShadersStore(oX),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                bfX: this._engine.bfX,
                processCodeAfterIncludes: void 0
              }), iX.isFragment = "fragment" === CX, (0, nX.h)(LX, iX, (XX => LX = XX))), aX += LX + "\n")
            }
            if (aX.length > 0)
              if ("!" === RX.charAt(0)) {
                RX = RX.substring(1);
                let XX = "g";
                if ("!" === RX.charAt(0)) XX = "", RX = RX.substring(1);
                else {
                  const CX = oX.exec(RX);
                  CX && CX.length >= 2 && (XX = CX[1], RX = RX.substring(XX.length + 1))
                }
                XX.indexOf("g") < 0 && (XX += "g");
                const CX = new RegExp(RX, XX);
                let nX = CX.exec(fX);
                for (; null !== nX;) {
                  const {
                    index: XX
                  } = nX, RX = LX(aX, nX);
                  fX = fX.substring(0, XX) + RX + fX.substring(XX + nX[0].length), CX.lastIndex = XX + RX.length, nX = CX.exec(fX)
                }
              } else {
                const XX = "#define " + RX;
                fX = fX.replace(XX, "\n" + aX + "\n" + XX)
              }
          }
          return fX
        }
      }
    }
    iX._MaterialPluginClassToMainDefine = {}, iX._MaterialPluginCounter = 0;

    function LX(XX, RX) {
      return XX.replace(/\$(\d+)/g, ((XX, CX) => {
        const fX = Number(CX);
        return fX < RX.length ? RX[fX] : ""
      }))
    }
    var cX = CX(41994),
      dX = CX(38593);
    let hX = (() => {
        var XX;
        let RX, CX, nX, AX, oX = [],
          LX = [],
          dX = [],
          hX = [],
          PX = [],
          GX = [],
          NX = [],
          eX = [];
        return XX = class {
          isCompatible(XX) {
            return 0 === XX
          }
          _enable(XX) {
            XX && this._pluginManager._activatePlugin(this)
          }
          constructor(XX, RX, CX, aX) {
            let nX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              AX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              cX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, fX.k)(this, oX, void 0), this.priority = ((0, fX.k)(this, LX), (0, fX.k)(this, dX, 500)), this.resolveIncludes = ((0, fX.k)(this, hX), (0, fX.k)(this, PX, !1)), this.registerForExtraEvents = ((0, fX.k)(this, GX), (0, fX.k)(this, NX, !1)), this.doNotSerialize = ((0, fX.k)(this, eX), !1), this._material = XX, this.name = RX, this.priority = CX, this.resolveIncludes = cX, XX.pluginManager || (XX.pluginManager = new iX(XX), XX.vx.add((() => {
              XX.pluginManager = void 0
            }))), this._pluginDefineNames = aX, this._pluginManager = XX.pluginManager, nX && this._pluginManager._addPlugin(this), AX && this._enable(!0), this.markAllDefinesAsDirty = XX._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(XX, RX, CX, fX) {
            return !0
          }
          hardBindForSubMesh(XX, RX, CX, fX) {}
          bindForSubMesh(XX, RX, CX, fX) {}
          dispose(XX) {}
          getCustomCode(XX) {
            return null
          }
          collectDefines(XX) {
            if (this._pluginDefineNames)
              for (const RX of Object.keys(this._pluginDefineNames)) {
                if ("_" === RX[0]) continue;
                const CX = typeof this._pluginDefineNames[RX];
                XX[RX] = {
                  type: "number" === CX ? "number" : "string" === CX ? "string" : "boolean" === CX ? "boolean" : "object",
                  default: this._pluginDefineNames[RX]
                }
              }
          }
          prepareDefinesBeforeAttributes(XX, RX, CX) {}
          prepareDefines(XX, RX, CX) {}
          hasTexture(XX) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(XX) {}
          getActiveTextures(XX) {}
          getAnimatables(XX) {}
          addFallbacks(XX, RX, CX) {
            return CX
          }
          getSamplers(XX) {}
          getAttributes(XX, RX, CX) {}
          getUniformBuffersNames(XX) {}
          getUniforms() {
            return {}
          }
          copyTo(XX) {
            cX.d.Clone((() => XX), this)
          }
          serialize() {
            return cX.d.Serialize(this)
          }
          parse(XX, RX, CX) {
            cX.d.Parse((() => this), XX, RX, CX)
          }
        }, (() => {
          const iX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RX = [(0, aX.H)()], CX = [(0, aX.H)()], nX = [(0, aX.H)()], AX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: XX => "name" in XX,
              get: XX => XX.name,
              set: (XX, RX) => {
                XX.name = RX
              }
            },
            metadata: iX
          }, oX, LX), (0, fX.j)(null, null, CX, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: XX => "priority" in XX,
              get: XX => XX.priority,
              set: (XX, RX) => {
                XX.priority = RX
              }
            },
            metadata: iX
          }, dX, hX), (0, fX.j)(null, null, nX, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: XX => "resolveIncludes" in XX,
              get: XX => XX.resolveIncludes,
              set: (XX, RX) => {
                XX.resolveIncludes = RX
              }
            },
            metadata: iX
          }, PX, GX), (0, fX.j)(null, null, AX, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: XX => "registerForExtraEvents" in XX,
              get: XX => XX.registerForExtraEvents,
              set: (XX, RX) => {
                XX.registerForExtraEvents = RX
              }
            },
            metadata: iX
          }, NX, eX), iX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iX
          })
        })(), XX
      })(),
      PX = !1;

    function GX() {
      PX || (PX = !0, (0, dX.f)("BABYLON.MaterialPluginBase", hX))
    }
  },
  42246: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    class fX {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(XX) {
        XX.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(XX) {}
      bindForSubMesh(XX, RX, CX, fX, aX) {
        if (RX.prePassRenderer && RX.prePassRenderer.enabled && RX.prePassRenderer.currentRTisSceneRT && (-1 !== RX.prePassRenderer.getIndex(2) || -1 !== RX.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[CX.uniqueId] || (this.previousWorldMatrices[CX.uniqueId] = fX.clone()), this.previousViewProjection || (this.previousViewProjection = RX.getTransformMatrix().clone(), this.currentViewProjection = RX.getTransformMatrix().clone());
          const aX = RX.gG();
          this.currentViewProjection.updateFlag !== RX.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = aX.frameId, this.previousViewProjection.YV(this.currentViewProjection), this.currentViewProjection.YV(RX.getTransformMatrix())) : this._lastUpdateFrameId !== aX.frameId && (this._lastUpdateFrameId = aX.frameId, this.previousViewProjection.YV(this.currentViewProjection)), XX.setMatrix("previousWorld", this.previousWorldMatrices[CX.uniqueId]), XX.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[CX.uniqueId] = fX.clone()
        }
      }
    }
  },
  42361: (XX, RX, CX) => {
    function fX(XX) {
      return class extends XX {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    CX.d(RX, {
      b: () => fX
    })
  },
  42231: (XX, RX, CX) => {
    CX.d(RX, {
      StandardMaterial: () => fX.f
    });
    var fX = CX(42239);
    (0, fX.c)()
  },
  42239: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => kX,
      f: () => xX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(42074),
      AX = CX(42062),
      oX = CX(38664),
      iX = CX(42111),
      LX = CX(42246),
      cX = CX(42254),
      dX = CX(42079),
      hX = CX(42258),
      PX = CX(42256),
      GX = CX(42316),
      NX = CX(42308),
      eX = CX(42322),
      bX = CX(42330),
      QX = CX(42302),
      TX = CX(42339),
      uX = CX(42297),
      jX = CX(41994),
      SX = CX(42341),
      zX = CX(42343),
      WX = CX(42352),
      ZX = CX(42361),
      JX = CX(42366),
      pX = CX(38593),
      BX = CX(41861);
    const VX = {
      effect: null,
      subMesh: null
    };
    class MX extends((0, ZX.b)((0, WX.c)(PX.c))) {}
    class UX extends((0, cX.e)(MX)) {
      constructor(XX) {
        super(XX), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class FX extends((0, JX.c)(GX.d)) {}
    let xX = (() => {
        var XX, RX, cX, PX, WX, ZX, JX, pX, BX, MX, xX, yX, kX, mX, vX, KX, qX, lX, YX, DX, IX, wX, HX, sX, OX, gX, EX, tX, rX, XR, RR, CR, fR;
        let aR, nR, AR, oR, iR, LR, cR, dR, hR, PR, GR, NR, eR, bR, QR, TR, uR, jR, SR, zR, WR, ZR, JR, pR, BR, VR, MR, UR, FR, xR, yR, kR, mR, vR, KR, qR, lR, YR, DR, IR, wR, HR, sR, OR, gR, ER, tR, rR, XC, RC, CC, fC, aC, nC, AC, oC, iC, LC, cC, dC, hC, PC, GC, NC, eC, bC, QC, TC, uC, jC, SC, zC, WC, ZC = FX,
          JC = [],
          pC = [],
          BC = [],
          VC = [],
          MC = [],
          UC = [],
          FC = [],
          xC = [],
          yC = [],
          kC = [],
          mC = [],
          vC = [],
          KC = [],
          qC = [],
          lC = [],
          YC = [],
          DC = [],
          IC = [],
          wC = [],
          HC = [],
          sC = [],
          OC = [],
          gC = [],
          EC = [],
          tC = [],
          rC = [],
          Xf = [],
          Rf = [],
          Cf = [],
          ff = [],
          af = [],
          nf = [],
          Af = [],
          of = [],
          Lf = [],
          df = [],
          hf = [],
          Pf = [],
          Gf = [],
          Nf = [],
          ef = [],
          bf = [],
          Qf = [],
          Tf = [],
          uf = [],
          jf = [],
          Sf = [],
          zf = [],
          Wf = [],
          Zf = [],
          Jf = [],
          pf = [],
          Bf = [],
          Vf = [],
          Mf = [],
          Uf = [],
          Ff = [],
          xf = [],
          yf = [],
          kf = [],
          mf = [],
          vf = [],
          Kf = [],
          qf = [],
          lf = [],
          Yf = [],
          Df = [],
          If = [],
          wf = [],
          Hf = [],
          sf = [],
          Of = [],
          gf = [],
          Ef = [],
          tf = [],
          rf = [],
          Xa = [],
          Ra = [],
          Ca = [],
          fa = [],
          aa = [],
          na = [],
          Aa = [],
          oa = [],
          ia = [],
          La = [],
          ca = [],
          da = [],
          ha = [],
          Pa = [],
          Ga = [],
          Na = [],
          ea = [],
          ba = [],
          Qa = [],
          Ta = [],
          ua = [],
          ja = [],
          Sa = [],
          za = [],
          Wa = [],
          Za = [],
          Ja = [],
          pa = [],
          Ba = [],
          Va = [],
          Ma = [],
          Ua = [],
          Fa = [],
          xa = [],
          ya = [],
          ka = [],
          ma = [],
          va = [],
          Ka = [],
          qa = [],
          la = [],
          Ya = [],
          Da = [],
          Ia = [],
          wa = [],
          Ha = [],
          sa = [],
          Oa = [],
          ga = [],
          Ea = [],
          ta = [],
          ra = [],
          Xn = [],
          Rn = [],
          Cn = [],
          fn = [],
          an = [],
          nn = [],
          An = [],
          Ln = [],
          cn = [],
          dn = [],
          hn = [],
          Pn = [],
          Gn = [],
          Nn = [],
          en = [],
          bn = [],
          Qn = [],
          Tn = [];
        return XX = class extends ZC {
          get diffuseTexture() {
            return (0, fX.b)(this, RX, "f")
          }
          set diffuseTexture(XX) {
            (0, fX.f)(this, RX, XX, "f")
          }
          get ambientTexture() {
            return (0, fX.b)(this, cX, "f")
          }
          set ambientTexture(XX) {
            (0, fX.f)(this, cX, XX, "f")
          }
          get opacityTexture() {
            return (0, fX.b)(this, PX, "f")
          }
          set opacityTexture(XX) {
            (0, fX.f)(this, PX, XX, "f")
          }
          get reflectionTexture() {
            return (0, fX.b)(this, WX, "f")
          }
          set reflectionTexture(XX) {
            (0, fX.f)(this, WX, XX, "f")
          }
          get emissiveTexture() {
            return (0, fX.b)(this, ZX, "f")
          }
          set emissiveTexture(XX) {
            (0, fX.f)(this, ZX, XX, "f")
          }
          get specularTexture() {
            return (0, fX.b)(this, JX, "f")
          }
          set specularTexture(XX) {
            (0, fX.f)(this, JX, XX, "f")
          }
          get bumpTexture() {
            return (0, fX.b)(this, pX, "f")
          }
          set bumpTexture(XX) {
            (0, fX.f)(this, pX, XX, "f")
          }
          get lightmapTexture() {
            return (0, fX.b)(this, BX, "f")
          }
          set lightmapTexture(XX) {
            (0, fX.f)(this, BX, XX, "f")
          }
          get refractionTexture() {
            return (0, fX.b)(this, MX, "f")
          }
          set refractionTexture(XX) {
            (0, fX.f)(this, MX, XX, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, fX.b)(this, xX, "f")
          }
          set useAlphaFromDiffuseTexture(XX) {
            (0, fX.f)(this, xX, XX, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, fX.b)(this, yX, "f")
          }
          set useEmissiveAsIllumination(XX) {
            (0, fX.f)(this, yX, XX, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, fX.b)(this, kX, "f")
          }
          set linkEmissiveWithDiffuse(XX) {
            (0, fX.f)(this, kX, XX, "f")
          }
          get useSpecularOverAlpha() {
            return (0, fX.b)(this, mX, "f")
          }
          set useSpecularOverAlpha(XX) {
            (0, fX.f)(this, mX, XX, "f")
          }
          get useReflectionOverAlpha() {
            return (0, fX.b)(this, vX, "f")
          }
          set useReflectionOverAlpha(XX) {
            (0, fX.f)(this, vX, XX, "f")
          }
          get disableLighting() {
            return (0, fX.b)(this, KX, "f")
          }
          set disableLighting(XX) {
            (0, fX.f)(this, KX, XX, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, fX.b)(this, qX, "f")
          }
          set useObjectSpaceNormalMap(XX) {
            (0, fX.f)(this, qX, XX, "f")
          }
          get useParallax() {
            return (0, fX.b)(this, lX, "f")
          }
          set useParallax(XX) {
            (0, fX.f)(this, lX, XX, "f")
          }
          get useParallaxOcclusion() {
            return (0, fX.b)(this, YX, "f")
          }
          set useParallaxOcclusion(XX) {
            (0, fX.f)(this, YX, XX, "f")
          }
          get roughness() {
            return (0, fX.b)(this, DX, "f")
          }
          set roughness(XX) {
            (0, fX.f)(this, DX, XX, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, fX.b)(this, IX, "f")
          }
          set useLightmapAsShadowmap(XX) {
            (0, fX.f)(this, IX, XX, "f")
          }
          get diffuseFresnelParameters() {
            return (0, fX.b)(this, wX, "f")
          }
          set diffuseFresnelParameters(XX) {
            (0, fX.f)(this, wX, XX, "f")
          }
          get opacityFresnelParameters() {
            return (0, fX.b)(this, HX, "f")
          }
          set opacityFresnelParameters(XX) {
            (0, fX.f)(this, HX, XX, "f")
          }
          get reflectionFresnelParameters() {
            return (0, fX.b)(this, sX, "f")
          }
          set reflectionFresnelParameters(XX) {
            (0, fX.f)(this, sX, XX, "f")
          }
          get refractionFresnelParameters() {
            return (0, fX.b)(this, OX, "f")
          }
          set refractionFresnelParameters(XX) {
            (0, fX.f)(this, OX, XX, "f")
          }
          get emissiveFresnelParameters() {
            return (0, fX.b)(this, gX, "f")
          }
          set emissiveFresnelParameters(XX) {
            (0, fX.f)(this, gX, XX, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, fX.b)(this, EX, "f")
          }
          set useReflectionFresnelFromSpecular(XX) {
            (0, fX.f)(this, EX, XX, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, fX.b)(this, tX, "f")
          }
          set useGlossinessFromSpecularMapAlpha(XX) {
            (0, fX.f)(this, tX, XX, "f")
          }
          get maxSimultaneousLights() {
            return (0, fX.b)(this, rX, "f")
          }
          set maxSimultaneousLights(XX) {
            (0, fX.f)(this, rX, XX, "f")
          }
          get invertNormalMapX() {
            return (0, fX.b)(this, XR, "f")
          }
          set invertNormalMapX(XX) {
            (0, fX.f)(this, XR, XX, "f")
          }
          get invertNormalMapY() {
            return (0, fX.b)(this, RR, "f")
          }
          set invertNormalMapY(XX) {
            (0, fX.f)(this, RR, XX, "f")
          }
          get twoSidedLighting() {
            return (0, fX.b)(this, CR, "f")
          }
          set twoSidedLighting(XX) {
            (0, fX.f)(this, CR, XX, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, fX.b)(this, fR, "f")
          }
          set applyDecalMapAfterDetailMap(XX) {
            (0, fX.f)(this, fR, XX, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(CX, aX) {
            super(CX, aX, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || XX.ForceGLSL), this._diffuseTexture = (0, fX.k)(this, JC, null), RX.set(this, ((0, fX.k)(this, pC), (0, fX.k)(this, BC, void 0))), this._ambientTexture = ((0, fX.k)(this, VC), (0, fX.k)(this, MC, null)), cX.set(this, ((0, fX.k)(this, UC), (0, fX.k)(this, FC, void 0))), this._opacityTexture = ((0, fX.k)(this, xC), (0, fX.k)(this, yC, null)), PX.set(this, ((0, fX.k)(this, kC), (0, fX.k)(this, mC, void 0))), this._reflectionTexture = ((0, fX.k)(this, vC), (0, fX.k)(this, KC, null)), WX.set(this, ((0, fX.k)(this, qC), (0, fX.k)(this, lC, void 0))), this._emissiveTexture = ((0, fX.k)(this, YC), (0, fX.k)(this, DC, null)), ZX.set(this, ((0, fX.k)(this, IC), (0, fX.k)(this, wC, void 0))), this._specularTexture = ((0, fX.k)(this, HC), (0, fX.k)(this, sC, null)), JX.set(this, ((0, fX.k)(this, OC), (0, fX.k)(this, gC, void 0))), this._bumpTexture = ((0, fX.k)(this, EC), (0, fX.k)(this, tC, null)), pX.set(this, ((0, fX.k)(this, rC), (0, fX.k)(this, Xf, void 0))), this._lightmapTexture = ((0, fX.k)(this, Rf), (0, fX.k)(this, Cf, null)), BX.set(this, ((0, fX.k)(this, ff), (0, fX.k)(this, af, void 0))), this._refractionTexture = ((0, fX.k)(this, nf), (0, fX.k)(this, Af, null)), MX.set(this, ((0, fX.k)(this, of), (0, fX.k)(this, Lf, void 0))), this.ambientColor = ((0, fX.k)(this, df), (0, fX.k)(this, hf, new oX.b(0, 0, 0))), this.diffuseColor = ((0, fX.k)(this, Pf), (0, fX.k)(this, Gf, new oX.b(1, 1, 1))), this.specularColor = ((0, fX.k)(this, Nf), (0, fX.k)(this, ef, new oX.b(1, 1, 1))), this.emissiveColor = ((0, fX.k)(this, bf), (0, fX.k)(this, Qf, new oX.b(0, 0, 0))), this.specularPower = ((0, fX.k)(this, Tf), (0, fX.k)(this, uf, 64)), this._useAlphaFromDiffuseTexture = ((0, fX.k)(this, jf), (0, fX.k)(this, Sf, !1)), xX.set(this, ((0, fX.k)(this, zf), (0, fX.k)(this, Wf, void 0))), this._useEmissiveAsIllumination = ((0, fX.k)(this, Zf), (0, fX.k)(this, Jf, !1)), yX.set(this, ((0, fX.k)(this, pf), (0, fX.k)(this, Bf, void 0))), this._linkEmissiveWithDiffuse = ((0, fX.k)(this, Vf), (0, fX.k)(this, Mf, !1)), kX.set(this, ((0, fX.k)(this, Uf), (0, fX.k)(this, Ff, void 0))), this._useSpecularOverAlpha = ((0, fX.k)(this, xf), (0, fX.k)(this, yf, !1)), mX.set(this, ((0, fX.k)(this, kf), (0, fX.k)(this, mf, void 0))), this._useReflectionOverAlpha = ((0, fX.k)(this, vf), (0, fX.k)(this, Kf, !1)), vX.set(this, ((0, fX.k)(this, qf), (0, fX.k)(this, lf, void 0))), this._disableLighting = ((0, fX.k)(this, Yf), (0, fX.k)(this, Df, !1)), KX.set(this, ((0, fX.k)(this, If), (0, fX.k)(this, wf, void 0))), this._useObjectSpaceNormalMap = ((0, fX.k)(this, Hf), (0, fX.k)(this, sf, !1)), qX.set(this, ((0, fX.k)(this, Of), (0, fX.k)(this, gf, void 0))), this._useParallax = ((0, fX.k)(this, Ef), (0, fX.k)(this, tf, !1)), lX.set(this, ((0, fX.k)(this, rf), (0, fX.k)(this, Xa, void 0))), this._useParallaxOcclusion = ((0, fX.k)(this, Ra), (0, fX.k)(this, Ca, !1)), YX.set(this, ((0, fX.k)(this, fa), (0, fX.k)(this, aa, void 0))), this.parallaxScaleBias = ((0, fX.k)(this, na), (0, fX.k)(this, Aa, .05)), this._roughness = ((0, fX.k)(this, oa), (0, fX.k)(this, ia, 0)), DX.set(this, ((0, fX.k)(this, La), (0, fX.k)(this, ca, void 0))), this.indexOfRefraction = ((0, fX.k)(this, da), (0, fX.k)(this, ha, .98)), this.invertRefractionY = ((0, fX.k)(this, Pa), (0, fX.k)(this, Ga, !0)), this.alphaCutOff = ((0, fX.k)(this, Na), (0, fX.k)(this, ea, .4)), this._useLightmapAsShadowmap = ((0, fX.k)(this, ba), (0, fX.k)(this, Qa, !1)), IX.set(this, ((0, fX.k)(this, Ta), (0, fX.k)(this, ua, void 0))), this._diffuseFresnelParameters = ((0, fX.k)(this, ja), (0, fX.k)(this, Sa, void 0)), wX.set(this, ((0, fX.k)(this, za), (0, fX.k)(this, Wa, void 0))), this._opacityFresnelParameters = ((0, fX.k)(this, Za), (0, fX.k)(this, Ja, void 0)), HX.set(this, ((0, fX.k)(this, pa), (0, fX.k)(this, Ba, void 0))), this._reflectionFresnelParameters = ((0, fX.k)(this, Va), (0, fX.k)(this, Ma, void 0)), sX.set(this, ((0, fX.k)(this, Ua), (0, fX.k)(this, Fa, void 0))), this._refractionFresnelParameters = ((0, fX.k)(this, xa), (0, fX.k)(this, ya, void 0)), OX.set(this, ((0, fX.k)(this, ka), (0, fX.k)(this, ma, void 0))), this._emissiveFresnelParameters = ((0, fX.k)(this, va), (0, fX.k)(this, Ka, void 0)), gX.set(this, ((0, fX.k)(this, qa), (0, fX.k)(this, la, void 0))), this._useReflectionFresnelFromSpecular = ((0, fX.k)(this, Ya), (0, fX.k)(this, Da, !1)), EX.set(this, ((0, fX.k)(this, Ia), (0, fX.k)(this, wa, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, fX.k)(this, Ha), (0, fX.k)(this, sa, !1)), tX.set(this, ((0, fX.k)(this, Oa), (0, fX.k)(this, ga, void 0))), this._maxSimultaneousLights = ((0, fX.k)(this, Ea), (0, fX.k)(this, ta, 4)), rX.set(this, ((0, fX.k)(this, ra), (0, fX.k)(this, Xn, void 0))), this._invertNormalMapX = ((0, fX.k)(this, Rn), (0, fX.k)(this, Cn, !1)), XR.set(this, ((0, fX.k)(this, fn), (0, fX.k)(this, an, void 0))), this._invertNormalMapY = ((0, fX.k)(this, nn), (0, fX.k)(this, An, !1)), RR.set(this, ((0, fX.k)(this, Ln), (0, fX.k)(this, cn, void 0))), this._twoSidedLighting = ((0, fX.k)(this, dn), (0, fX.k)(this, hn, !1)), CR.set(this, ((0, fX.k)(this, Pn), (0, fX.k)(this, Gn, void 0))), this._applyDecalMapAfterDetailMap = ((0, fX.k)(this, Nn), (0, fX.k)(this, en, !1)), fR.set(this, ((0, fX.k)(this, bn), (0, fX.k)(this, Qn, void 0))), this._vertexPullingMetadata = ((0, fX.k)(this, Tn), null), this._renderTargets = new nX.h(16), this._globalAmbientColor = new oX.b(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new bX.d(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new LX.b, this.getRenderTargetTextures = () => (this._renderTargets.reset(), XX.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), XX.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(XX.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(XX.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === hX.e.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== hX.e.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(RX, CX) {
            let fX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const aX = CX._drawWrapper;
            if (aX.effect && this.isFrozen && aX._wasPreviouslyReady && aX._wasPreviouslyUsingInstances === fX) return !0;
            CX.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), CX.materialDefines = new UX(this._eventInfo.defineNames));
            const nX = this.Bx(),
              AX = CX.materialDefines;
            if (this._isReadyForSubMesh(CX)) return !0;
            const oX = nX.gG();
            if (AX._needNormals = (0, uX.Z)(nX, RX, AX, !0, this._maxSimultaneousLights, this._disableLighting), !(0, uX.c)(nX, RX, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, uX.fb)(nX, AX);
            const cX = this.needAlphaBlendingForMesh(RX) && this.Bx().useOrderIndependentTransparency;
            if ((0, uX.nb)(nX, AX, this.canRenderToMRT && !cX), (0, uX.jb)(nX, AX, cX), zX.d.PrepareDefines(oX.currentRenderPassId, RX, AX), AX._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, AX._needUVs = !1;
              for (let XX = 1; XX <= 6; ++XX) AX["MAINUV" + XX] = !1;
              if (nX.texturesEnabled) {
                if (AX.DIFFUSEDIRECTUV = 0, AX.BUMPDIRECTUV = 0, AX.AMBIENTDIRECTUV = 0, AX.OPACITYDIRECTUV = 0, AX.EMISSIVEDIRECTUV = 0, AX.SPECULARDIRECTUV = 0, AX.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && XX.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, uX.bb)(this._diffuseTexture, AX, "DIFFUSE")
                } else AX.DIFFUSE = !1;
                if (this._ambientTexture && XX.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, uX.bb)(this._ambientTexture, AX, "AMBIENT")
                } else AX.AMBIENT = !1;
                if (this._opacityTexture && XX.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, uX.bb)(this._opacityTexture, AX, "OPACITY"), AX.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else AX.OPACITY = !1;
                if (this._reflectionTexture && XX.ReflectionTextureEnabled ? (AX.ROUGHNESS = this._roughness > 0, AX.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (AX.ROUGHNESS = !1, AX.REFLECTIONOVERALPHA = !1), !(0, uX.Y)(nX, this._reflectionTexture, AX)) return !1;
                if (this._emissiveTexture && XX.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, uX.bb)(this._emissiveTexture, AX, "EMISSIVE")
                } else AX.EMISSIVE = !1;
                if (this._lightmapTexture && XX.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, uX.bb)(this._lightmapTexture, AX, "LIGHTMAP"), AX.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, AX.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else AX.LIGHTMAP = !1;
                if (this._specularTexture && XX.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, uX.bb)(this._specularTexture, AX, "SPECULAR"), AX.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else AX.SPECULAR = !1;
                if (nX.gG().getCaps().standardDerivatives && this._bumpTexture && XX.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, uX.bb)(this._bumpTexture, AX, "BUMP"), AX.PARALLAX = this._useParallax, AX.PARALLAX_RHS = nX.useRightHandedSystem, AX.PARALLAXOCCLUSION = this._useParallaxOcclusion, AX.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else AX.BUMP = !1, AX.PARALLAX = !1, AX.PARALLAX_RHS = !1, AX.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && XX.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  AX._needUVs = !0, AX.REFRACTION = !0, AX.REFRACTIONMAP_3D = this._refractionTexture.isCube, AX.RGBDREFRACTION = this._refractionTexture.isRGBD, AX.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else AX.REFRACTION = !1;
                AX.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else AX.DIFFUSE = !1, AX.AMBIENT = !1, AX.OPACITY = !1, AX.REFLECTION = !1, AX.EMISSIVE = !1, AX.LIGHTMAP = !1, AX.BUMP = !1, AX.REFRACTION = !1;
              AX.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), AX.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, AX.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, AX.SPECULAROVERALPHA = this._useSpecularOverAlpha, AX.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, AX.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, AX.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(RX), AX.TEXTURE_REPETITION_MODE = oX.version > 1 || oX.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = AX, this._eventInfo.subMesh = CX, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (AX._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(AX), AX.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, AX.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (AX._areFresnelDirty && (XX.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (AX.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, AX.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, AX.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, AX.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, AX.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, AX.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, AX._needNormals = !0, AX.FRESNEL = !0) : AX.FRESNEL = !1), AX.AREALIGHTUSED || AX.CLUSTLIGHT_BATCH)
              for (let XX = 0; XX < RX.lightSources.length; XX++)
                if (!RX.lightSources[XX]._isReady()) return !1;
            (0, uX.cb)(RX, nX, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(RX), AX, this._applyDecalMapAfterDetailMap, this._useVertexPulling, CX.getRenderingMesh(), this._isVertexOutputInvariant), (0, uX.V)(nX, oX, this, AX, fX, null, CX.getRenderingMesh().hasThinInstances), this._eventInfo.defines = AX, this._eventInfo.mesh = RX, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, uX.T)(RX, AX, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let hX = !1;
            if (AX.isDirty) {
              const fX = AX._areLightsDisposed;
              AX.markAsProcessed();
              const aX = new eX.c;
              AX.REFLECTION && aX.addFallback(0, "REFLECTION"), AX.SPECULAR && aX.addFallback(0, "SPECULAR"), AX.BUMP && aX.addFallback(0, "BUMP"), AX.PARALLAX && aX.addFallback(1, "PARALLAX"), AX.PARALLAX_RHS && aX.addFallback(1, "PARALLAX_RHS"), AX.PARALLAXOCCLUSION && aX.addFallback(0, "PARALLAXOCCLUSION"), AX.SPECULAROVERALPHA && aX.addFallback(0, "SPECULAROVERALPHA"), AX.FOG && aX.addFallback(1, "FOG"), AX.POINTSIZE && aX.addFallback(0, "POINTSIZE"), AX.LOGARITHMICDEPTH && aX.addFallback(0, "LOGARITHMICDEPTH"), (0, uX.z)(AX, aX, this._maxSimultaneousLights), AX.SPECULARTERM && aX.addFallback(0, "SPECULARTERM"), AX.DIFFUSEFRESNEL && aX.addFallback(1, "DIFFUSEFRESNEL"), AX.OPACITYFRESNEL && aX.addFallback(2, "OPACITYFRESNEL"), AX.REFLECTIONFRESNEL && aX.addFallback(3, "REFLECTIONFRESNEL"), AX.EMISSIVEFRESNEL && aX.addFallback(4, "EMISSIVEFRESNEL"), AX.FRESNEL && aX.addFallback(4, "FRESNEL"), AX.MULTIVIEW && aX.addFallback(0, "MULTIVIEW");
              const cX = [iX.i.PositionKind];
              AX.NORMAL && cX.push(iX.i.NormalKind), AX.TANGENT && cX.push(iX.i.TangentKind);
              for (let XX = 1; XX <= 6; ++XX) AX["UV" + XX] && cX.push(`uv${1===XX?"":XX}`);
              AX.VERTEXCOLOR && cX.push(iX.i.ColorKind), (0, uX.H)(cX, RX, AX, aX), (0, uX.L)(cX, AX), (0, uX.O)(cX, RX, AX), (0, uX.D)(cX, RX, AX);
              let PX = "default";
              const GX = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                NX = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, uX.sb)(GX, NX, !1);
              const bX = ["Material", "Scene", "Mesh"],
                jX = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: AX.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = aX, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = AX, this._eventInfo.uniforms = GX, this._eventInfo.attributes = cX, this._eventInfo.samplers = NX, this._eventInfo.uniformBuffersNames = bX, this._eventInfo.customCode = void 0, this._eventInfo.mesh = RX, this._eventInfo.indexParameters = jX, this._callbackPluginEventGeneric(128, this._eventInfo), zX.d.AddUniformsAndSamplers(GX, NX), LX.b.AddUniforms(GX), LX.b.AddSamplers(NX), dX.e && (dX.e.PrepareUniforms(GX, AX), dX.e.PrepareSamplers(NX, AX)), (0, uX.vb)({
                  uniformsNames: GX,
                  uniformBuffersNames: bX,
                  samplers: NX,
                  defines: AX,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, QX.d)(GX), this._useVertexPulling) {
                const XX = CX.getRenderingMesh(),
                  RX = XX?.geometry;
                RX && (this._vertexPullingMetadata = (0, TX.h)(RX), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((XX, RX) => {
                  GX.push(`vp_${RX}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const SX = {};
              this.customShaderNameResolve && (PX = this.customShaderNameResolve(PX, GX, bX, NX, AX, cX, SX));
              const WX = AX.toString(),
                ZX = CX.effect,
                JX = nX.gG().createEffect(PX, {
                  attributes: cX,
                  uniformsNames: GX,
                  uniformBuffersNames: bX,
                  samplers: NX,
                  defines: WX,
                  fallbacks: aX,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: jX,
                  processFinalCode: SX.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: AX.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: XX._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, oX);
              if (this._eventInfo.customCode = void 0, JX)
                if (this._onEffectCreatedObservable && (VX.effect = JX, VX.subMesh = CX, this._onEffectCreatedObservable.notifyObservers(VX)), this.allowShaderHotSwapping && ZX && !JX.isReady()) {
                  if (AX.markAsUnprocessed(), hX = this.isFrozen, fX) return AX._areLightsDisposed = !0, !1
                } else nX.resetCachedMaterial(), CX.setEffect(JX, AX, this._materialContext)
            }
            return !(!CX.effect || !CX.effect.isReady()) && (AX._renderId = nX.getRenderId(), aX._wasPreviouslyReady = !hX, aX._wasPreviouslyUsingInstances = fX, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const XX = this._uniformBuffer;
            XX.addUniform("diffuseLeftColor", 4), XX.addUniform("diffuseRightColor", 4), XX.addUniform("opacityParts", 4), XX.addUniform("reflectionLeftColor", 4), XX.addUniform("reflectionRightColor", 4), XX.addUniform("refractionLeftColor", 4), XX.addUniform("refractionRightColor", 4), XX.addUniform("emissiveLeftColor", 4), XX.addUniform("emissiveRightColor", 4), XX.addUniform("vDiffuseInfos", 2), XX.addUniform("vAmbientInfos", 2), XX.addUniform("vOpacityInfos", 2), XX.addUniform("vEmissiveInfos", 2), XX.addUniform("vLightmapInfos", 2), XX.addUniform("vSpecularInfos", 2), XX.addUniform("vBumpInfos", 3), XX.addUniform("diffuseMatrix", 16), XX.addUniform("ambientMatrix", 16), XX.addUniform("opacityMatrix", 16), XX.addUniform("emissiveMatrix", 16), XX.addUniform("lightmapMatrix", 16), XX.addUniform("specularMatrix", 16), XX.addUniform("bumpMatrix", 16), XX.addUniform("vTangentSpaceParams", 2), XX.addUniform("pointSize", 1), XX.addUniform("alphaCutOff", 1), XX.addUniform("refractionMatrix", 16), XX.addUniform("vRefractionInfos", 4), XX.addUniform("vRefractionPosition", 3), XX.addUniform("vRefractionSize", 3), XX.addUniform("vSpecularColor", 4), XX.addUniform("vEmissiveColor", 3), XX.addUniform("vDiffuseColor", 4), XX.addUniform("vAmbientColor", 3), XX.addUniform("cameraInfo", 4), XX.addUniform("vTextureRepetitionHexTilingParams", 4), (0, uX.pb)(XX, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(RX, CX, fX) {
            const aX = this.Bx(),
              nX = fX.materialDefines;
            if (!nX) return;
            const iX = fX.effect;
            if (!iX) return;
            this._activeEffect = iX, CX.getMeshUniformBuffer().bindToEffect(iX, "Mesh"), CX.transferToEffect(RX), this._uniformBuffer.bindToEffect(iX, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, aX, CX, RX, this.isFrozen), zX.d.Bind(aX.gG().currentRenderPassId, this._activeEffect, CX, RX, this);
            const LX = aX.activeCamera;
            LX ? this._uniformBuffer.updateFloat4("cameraInfo", LX.minZ, LX.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const cX = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", cX[0], cX[1], cX[2], cX[3]), this._eventInfo.subMesh = fX, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), nX.OBJECTSPACE_NORMALMAP && (RX.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const dX = this._mustRebind(aX, iX, fX, CX.visibility),
              hX = aX.gG()._features.needToAlwaysBindUniformBuffers;
            (0, uX.g)(CX, iX), this._vertexPullingMetadata && (0, TX.d)(iX, this._vertexPullingMetadata);
            const PX = this._uniformBuffer;
            if (dX) {
              if (this.bindViewProjection(iX), !PX.useUbo || !this.isFrozen || !PX.isSync || fX._drawWrapper._forceRebindOnNextCall) {
                if (XX.FresnelEnabled && nX.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (PX.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), PX.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const XX = oX.k.Color3[0];
                    XX.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), PX.updateColor4("opacityParts", XX, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (PX.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), PX.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (PX.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), PX.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (PX.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), PX.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (nX.ALPHATEST && PX.updateFloat("alphaCutOff", this.alphaCutOff), aX.texturesEnabled && (this._diffuseTexture && XX.DiffuseTextureEnabled && (PX.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, uX.w)(this._diffuseTexture, PX, "diffuse")), this._ambientTexture && XX.AmbientTextureEnabled && (PX.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, uX.w)(this._ambientTexture, PX, "ambient")), this._opacityTexture && XX.OpacityTextureEnabled && (PX.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, uX.w)(this._opacityTexture, PX, "opacity")), (0, uX.k)(aX, nX, PX, oX.b.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && XX.ReflectionTextureEnabled || PX.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && XX.EmissiveTextureEnabled && (PX.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, uX.w)(this._emissiveTexture, PX, "emissive")), this._lightmapTexture && XX.LightmapTextureEnabled && (PX.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, uX.w)(this._lightmapTexture, PX, "lightmap")), this._specularTexture && XX.SpecularTextureEnabled && (PX.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, uX.w)(this._specularTexture, PX, "specular")), this._bumpTexture && aX.gG().getCaps().standardDerivatives && XX.BumpTextureEnabled && (PX.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, uX.w)(this._bumpTexture, PX, "bump"), aX._mirroredCameraPosition ? PX.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : PX.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && XX.RefractionTextureEnabled)) {
                  let XX = 1;
                  if (this._refractionTexture.isCube || (PX.I9("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (XX = this._refractionTexture.depth)), PX.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, XX, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const XX = this._refractionTexture;
                    PX.updateVector3("vRefractionPosition", XX.boundingBoxPosition), PX.updateVector3("vRefractionSize", XX.boundingBoxSize)
                  }
                }
                this.pointsCloud && PX.updateFloat("pointSize", this.pointSize), PX.updateColor4("vSpecularColor", this.specularColor, this.specularPower), PX.updateColor3("vEmissiveColor", XX.EmissiveTextureEnabled ? this.emissiveColor : oX.b.BlackReadOnly), PX.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), aX.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), PX.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              aX.texturesEnabled && (this._diffuseTexture && XX.DiffuseTextureEnabled && iX.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && XX.AmbientTextureEnabled && iX.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && XX.OpacityTextureEnabled && iX.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && XX.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? iX.setTexture("reflectionCubeSampler", this._reflectionTexture) : iX.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && XX.EmissiveTextureEnabled && iX.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && XX.LightmapTextureEnabled && iX.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && XX.SpecularTextureEnabled && iX.setTexture("specularSampler", this._specularTexture), this._bumpTexture && aX.gG().getCaps().standardDerivatives && XX.BumpTextureEnabled && iX.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && XX.RefractionTextureEnabled && (this._refractionTexture.isCube ? iX.setTexture("refractionCubeSampler", this._refractionTexture) : iX.setTexture("refraction2DSampler", this._refractionTexture))), this.Bx().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(CX) && this.Bx().depthPeelingRenderer.bind(iX), this._eventInfo.subMesh = fX, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, QX.e)(iX, this, aX), this.bindEyePosition(iX)
            } else hX && (this._needToBindSceneUbo = !0);
            !dX && this.isFrozen && !hX || !aX.lightsEnabled || this._disableLighting || (0, uX.o)(aX, CX, iX, nX, this._maxSimultaneousLights), !dX && this.isFrozen || ((aX.fogEnabled && CX.applyFog && aX.fogMode !== AX.g.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || CX.receiveShadows || nX.PREPASS || nX.CLUSTLIGHT_BATCH) && this.bindView(iX), (0, uX.j)(aX, CX, iX), nX.NUM_MORPH_INFLUENCERS && (0, uX.s)(CX, iX), nX.BAKED_VERTEX_ANIMATION_TEXTURE && CX.bakedVertexAnimationManager?.bind(iX, nX.INSTANCES), this.useLogarithmicDepth && (0, uX.r)(nX, iX, aX), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(CX, this._activeEffect, fX), PX.update()
          }
          _canBindRunFollower(RX, CX, fX, aX, nX) {
            const AX = RX.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === XX.prototype.isReadyForSubMesh && this.bindForSubMesh === XX.prototype.bindForSubMesh && this._mustRebind === GX.d.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !CX._features.needToAlwaysBindUniformBuffers && !(AX && AX.enabled && AX.currentRTisSceneRT) && !zX.d._Configurations[CX.currentRenderPassId] && !aX.materialDefines?.OBJECTSPACE_NORMALMAP && !fX.skeleton && !nX._bonesComputationForcedToCPU
          }
          _bindRunFollower(XX, RX, CX, fX) {
            this._activeEffect = fX, RX.getMeshUniformBuffer().bindToEffect(fX, "Mesh"), RX.transferToEffect(XX);
            const aX = this._uniformBuffer;
            aX.bindToEffect(fX, "Material");
            const nX = this._scene.activeCamera;
            nX ? aX.updateFloat4("cameraInfo", nX.minZ, nX.maxZ, 0, 0) : aX.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const AX = this.textureRepetitionHexTilingParams;
            aX.updateFloat4("vTextureRepetitionHexTilingParams", AX[0], AX[1], AX[2], AX[3]), this._afterBind(RX, fX, CX), aX.update()
          }
          getAnimatables() {
            const XX = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && XX.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && XX.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && XX.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && XX.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && XX.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && XX.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && XX.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && XX.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && XX.push(this._refractionTexture), XX
          }
          getActiveTextures() {
            const XX = super.getActiveTextures();
            return this._diffuseTexture && XX.push(this._diffuseTexture), this._ambientTexture && XX.push(this._ambientTexture), this._opacityTexture && XX.push(this._opacityTexture), this._reflectionTexture && XX.push(this._reflectionTexture), this._emissiveTexture && XX.push(this._emissiveTexture), this._specularTexture && XX.push(this._specularTexture), this._bumpTexture && XX.push(this._bumpTexture), this._lightmapTexture && XX.push(this._lightmapTexture), this._refractionTexture && XX.push(this._refractionTexture), XX
          }
          hasTexture(XX) {
            return !!super.hasTexture(XX) || (this._diffuseTexture === XX || (this._ambientTexture === XX || (this._opacityTexture === XX || (this._reflectionTexture === XX || (this._emissiveTexture === XX || (this._specularTexture === XX || (this._bumpTexture === XX || (this._lightmapTexture === XX || this._refractionTexture === XX))))))))
          }
          dispose(XX, RX) {
            RX && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(XX, RX)
          }
          clone(RX) {
            let CX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const aX = jX.d.Clone((() => new XX(RX, this.Bx())), this, {
              cloneTexturesOnlyOnce: CX
            });
            return aX.name = RX, aX.id = RX, this.stencil.copyTo(aX.stencil), this._clonePlugins(aX, fX), aX
          }
          static Parse(RX, CX, fX) {
            const aX = jX.d.Parse((() => new XX(RX.name, CX)), RX, CX, fX);
            return RX.stencil && aX.stencil.parse(RX.stencil, CX, fX), hX.e._ParsePlugins(RX, aX, CX, fX), aX
          }
          static get DiffuseTextureEnabled() {
            return NX.d.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(XX) {
            NX.d.DiffuseTextureEnabled = XX
          }
          static get DetailTextureEnabled() {
            return NX.d.DetailTextureEnabled
          }
          static set DetailTextureEnabled(XX) {
            NX.d.DetailTextureEnabled = XX
          }
          static get AmbientTextureEnabled() {
            return NX.d.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(XX) {
            NX.d.AmbientTextureEnabled = XX
          }
          static get OpacityTextureEnabled() {
            return NX.d.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(XX) {
            NX.d.OpacityTextureEnabled = XX
          }
          static get ReflectionTextureEnabled() {
            return NX.d.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(XX) {
            NX.d.ReflectionTextureEnabled = XX
          }
          static get EmissiveTextureEnabled() {
            return NX.d.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(XX) {
            NX.d.EmissiveTextureEnabled = XX
          }
          static get SpecularTextureEnabled() {
            return NX.d.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(XX) {
            NX.d.SpecularTextureEnabled = XX
          }
          static get BumpTextureEnabled() {
            return NX.d.BumpTextureEnabled
          }
          static set BumpTextureEnabled(XX) {
            NX.d.BumpTextureEnabled = XX
          }
          static get LightmapTextureEnabled() {
            return NX.d.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(XX) {
            NX.d.LightmapTextureEnabled = XX
          }
          static get RefractionTextureEnabled() {
            return NX.d.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(XX) {
            NX.d.RefractionTextureEnabled = XX
          }
          static get ColorGradingTextureEnabled() {
            return NX.d.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(XX) {
            NX.d.ColorGradingTextureEnabled = XX
          }
          static get FresnelEnabled() {
            return NX.d.FresnelEnabled
          }
          static set FresnelEnabled(XX) {
            NX.d.FresnelEnabled = XX
          }
        }, RX = new WeakMap, cX = new WeakMap, PX = new WeakMap, WX = new WeakMap, ZX = new WeakMap, JX = new WeakMap, pX = new WeakMap, BX = new WeakMap, MX = new WeakMap, xX = new WeakMap, yX = new WeakMap, kX = new WeakMap, mX = new WeakMap, vX = new WeakMap, KX = new WeakMap, qX = new WeakMap, lX = new WeakMap, YX = new WeakMap, DX = new WeakMap, IX = new WeakMap, wX = new WeakMap, HX = new WeakMap, sX = new WeakMap, OX = new WeakMap, gX = new WeakMap, EX = new WeakMap, tX = new WeakMap, rX = new WeakMap, XR = new WeakMap, RR = new WeakMap, CR = new WeakMap, fR = new WeakMap, (() => {
          const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZC[Symbol.metadata] ?? null) : void 0;
          aR = [(0, aX.C)("diffuseTexture")], nR = [(0, aX.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], AR = [(0, aX.C)("ambientTexture")], oR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], iR = [(0, aX.C)("opacityTexture")], LR = [(0, aX.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], cR = [(0, aX.C)("reflectionTexture")], dR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], hR = [(0, aX.C)("emissiveTexture")], PR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], GR = [(0, aX.C)("specularTexture")], NR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], eR = [(0, aX.C)("bumpTexture")], bR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], QR = [(0, aX.C)("lightmapTexture")], TR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], uR = [(0, aX.C)("refractionTexture")], jR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], SR = [(0, aX.j)("ambient")], zR = [(0, aX.j)("diffuse")], WR = [(0, aX.j)("specular")], ZR = [(0, aX.j)("emissive")], JR = [(0, aX.H)()], pR = [(0, aX.H)("useAlphaFromDiffuseTexture")], BR = [() => ({
            init(XX) {
              return void 0 === XX && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = XX), XX
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(XX) {
              this._useAlphaFromDiffuseTexture = XX
            }
          })], VR = [(0, aX.H)("useEmissiveAsIllumination")], MR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], UR = [(0, aX.H)("linkEmissiveWithDiffuse")], FR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], xR = [(0, aX.H)("useSpecularOverAlpha")], yR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], kR = [(0, aX.H)("useReflectionOverAlpha")], mR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], vR = [(0, aX.H)("disableLighting")], KR = [(0, aX.f)("_markAllSubMeshesAsLightsDirty")], qR = [(0, aX.H)("useObjectSpaceNormalMap")], lR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], YR = [(0, aX.H)("useParallax")], DR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], IR = [(0, aX.H)("useParallaxOcclusion")], wR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], HR = [(0, aX.H)()], sR = [(0, aX.H)("roughness")], OR = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], gR = [(0, aX.H)()], ER = [(0, aX.H)()], tR = [(0, aX.H)()], rR = [(0, aX.H)("useLightmapAsShadowmap")], XC = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], RC = [(0, aX.o)("diffuseFresnelParameters")], CC = [(0, aX.f)("_markAllSubMeshesAsFresnelDirty")], fC = [(0, aX.o)("opacityFresnelParameters")], aC = [(0, aX.f)("_markAllSubMeshesAsFresnelAndMiscDirty")], nC = [(0, aX.o)("reflectionFresnelParameters")], AC = [(0, aX.f)("_markAllSubMeshesAsFresnelDirty")], oC = [(0, aX.o)("refractionFresnelParameters")], iC = [(0, aX.f)("_markAllSubMeshesAsFresnelDirty")], LC = [(0, aX.o)("emissiveFresnelParameters")], cC = [(0, aX.f)("_markAllSubMeshesAsFresnelDirty")], dC = [(0, aX.H)("useReflectionFresnelFromSpecular")], hC = [(0, aX.f)("_markAllSubMeshesAsFresnelDirty")], PC = [(0, aX.H)("useGlossinessFromSpecularMapAlpha")], GC = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], NC = [(0, aX.H)("maxSimultaneousLights")], eC = [(0, aX.f)("_markAllSubMeshesAsLightsDirty")], bC = [(0, aX.H)("invertNormalMapX")], QC = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], TC = [(0, aX.H)("invertNormalMapY")], uC = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], jC = [(0, aX.H)("twoSidedLighting")], SC = [(0, aX.f)("_markAllSubMeshesAsTexturesDirty")], zC = [(0, aX.H)("applyDecalMapAfterDetailMap")], WC = [(0, aX.f)("_markAllSubMeshesAsMiscDirty")], (0, fX.j)(XX, null, nR, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "diffuseTexture" in XX,
              get: XX => XX.diffuseTexture,
              set: (XX, RX) => {
                XX.diffuseTexture = RX
              }
            },
            metadata: RX
          }, BC, VC), (0, fX.j)(XX, null, oR, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "ambientTexture" in XX,
              get: XX => XX.ambientTexture,
              set: (XX, RX) => {
                XX.ambientTexture = RX
              }
            },
            metadata: RX
          }, FC, xC), (0, fX.j)(XX, null, LR, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "opacityTexture" in XX,
              get: XX => XX.opacityTexture,
              set: (XX, RX) => {
                XX.opacityTexture = RX
              }
            },
            metadata: RX
          }, mC, vC), (0, fX.j)(XX, null, dR, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "reflectionTexture" in XX,
              get: XX => XX.reflectionTexture,
              set: (XX, RX) => {
                XX.reflectionTexture = RX
              }
            },
            metadata: RX
          }, lC, YC), (0, fX.j)(XX, null, PR, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "emissiveTexture" in XX,
              get: XX => XX.emissiveTexture,
              set: (XX, RX) => {
                XX.emissiveTexture = RX
              }
            },
            metadata: RX
          }, wC, HC), (0, fX.j)(XX, null, NR, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "specularTexture" in XX,
              get: XX => XX.specularTexture,
              set: (XX, RX) => {
                XX.specularTexture = RX
              }
            },
            metadata: RX
          }, gC, EC), (0, fX.j)(XX, null, bR, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "bumpTexture" in XX,
              get: XX => XX.bumpTexture,
              set: (XX, RX) => {
                XX.bumpTexture = RX
              }
            },
            metadata: RX
          }, Xf, Rf), (0, fX.j)(XX, null, TR, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "lightmapTexture" in XX,
              get: XX => XX.lightmapTexture,
              set: (XX, RX) => {
                XX.lightmapTexture = RX
              }
            },
            metadata: RX
          }, af, nf), (0, fX.j)(XX, null, jR, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "refractionTexture" in XX,
              get: XX => XX.refractionTexture,
              set: (XX, RX) => {
                XX.refractionTexture = RX
              }
            },
            metadata: RX
          }, Lf, df), (0, fX.j)(XX, null, BR, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "useAlphaFromDiffuseTexture" in XX,
              get: XX => XX.useAlphaFromDiffuseTexture,
              set: (XX, RX) => {
                XX.useAlphaFromDiffuseTexture = RX
              }
            },
            metadata: RX
          }, Wf, Zf), (0, fX.j)(XX, null, MR, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: XX => "useEmissiveAsIllumination" in XX,
              get: XX => XX.useEmissiveAsIllumination,
              set: (XX, RX) => {
                XX.useEmissiveAsIllumination = RX
              }
            },
            metadata: RX
          }, Bf, Vf), (0, fX.j)(XX, null, FR, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: XX => "linkEmissiveWithDiffuse" in XX,
              get: XX => XX.linkEmissiveWithDiffuse,
              set: (XX, RX) => {
                XX.linkEmissiveWithDiffuse = RX
              }
            },
            metadata: RX
          }, Ff, xf), (0, fX.j)(XX, null, yR, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: XX => "useSpecularOverAlpha" in XX,
              get: XX => XX.useSpecularOverAlpha,
              set: (XX, RX) => {
                XX.useSpecularOverAlpha = RX
              }
            },
            metadata: RX
          }, mf, vf), (0, fX.j)(XX, null, mR, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: XX => "useReflectionOverAlpha" in XX,
              get: XX => XX.useReflectionOverAlpha,
              set: (XX, RX) => {
                XX.useReflectionOverAlpha = RX
              }
            },
            metadata: RX
          }, lf, Yf), (0, fX.j)(XX, null, KR, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: XX => "disableLighting" in XX,
              get: XX => XX.disableLighting,
              set: (XX, RX) => {
                XX.disableLighting = RX
              }
            },
            metadata: RX
          }, wf, Hf), (0, fX.j)(XX, null, lR, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: XX => "useObjectSpaceNormalMap" in XX,
              get: XX => XX.useObjectSpaceNormalMap,
              set: (XX, RX) => {
                XX.useObjectSpaceNormalMap = RX
              }
            },
            metadata: RX
          }, gf, Ef), (0, fX.j)(XX, null, DR, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: XX => "useParallax" in XX,
              get: XX => XX.useParallax,
              set: (XX, RX) => {
                XX.useParallax = RX
              }
            },
            metadata: RX
          }, Xa, Ra), (0, fX.j)(XX, null, wR, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: XX => "useParallaxOcclusion" in XX,
              get: XX => XX.useParallaxOcclusion,
              set: (XX, RX) => {
                XX.useParallaxOcclusion = RX
              }
            },
            metadata: RX
          }, aa, na), (0, fX.j)(XX, null, OR, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: XX => "roughness" in XX,
              get: XX => XX.roughness,
              set: (XX, RX) => {
                XX.roughness = RX
              }
            },
            metadata: RX
          }, ca, da), (0, fX.j)(XX, null, XC, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: XX => "useLightmapAsShadowmap" in XX,
              get: XX => XX.useLightmapAsShadowmap,
              set: (XX, RX) => {
                XX.useLightmapAsShadowmap = RX
              }
            },
            metadata: RX
          }, ua, ja), (0, fX.j)(XX, null, CC, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: XX => "diffuseFresnelParameters" in XX,
              get: XX => XX.diffuseFresnelParameters,
              set: (XX, RX) => {
                XX.diffuseFresnelParameters = RX
              }
            },
            metadata: RX
          }, Wa, Za), (0, fX.j)(XX, null, aC, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: XX => "opacityFresnelParameters" in XX,
              get: XX => XX.opacityFresnelParameters,
              set: (XX, RX) => {
                XX.opacityFresnelParameters = RX
              }
            },
            metadata: RX
          }, Ba, Va), (0, fX.j)(XX, null, AC, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: XX => "reflectionFresnelParameters" in XX,
              get: XX => XX.reflectionFresnelParameters,
              set: (XX, RX) => {
                XX.reflectionFresnelParameters = RX
              }
            },
            metadata: RX
          }, Fa, xa), (0, fX.j)(XX, null, iC, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: XX => "refractionFresnelParameters" in XX,
              get: XX => XX.refractionFresnelParameters,
              set: (XX, RX) => {
                XX.refractionFresnelParameters = RX
              }
            },
            metadata: RX
          }, ma, va), (0, fX.j)(XX, null, cC, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: XX => "emissiveFresnelParameters" in XX,
              get: XX => XX.emissiveFresnelParameters,
              set: (XX, RX) => {
                XX.emissiveFresnelParameters = RX
              }
            },
            metadata: RX
          }, la, Ya), (0, fX.j)(XX, null, hC, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: XX => "useReflectionFresnelFromSpecular" in XX,
              get: XX => XX.useReflectionFresnelFromSpecular,
              set: (XX, RX) => {
                XX.useReflectionFresnelFromSpecular = RX
              }
            },
            metadata: RX
          }, wa, Ha), (0, fX.j)(XX, null, GC, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: XX => "useGlossinessFromSpecularMapAlpha" in XX,
              get: XX => XX.useGlossinessFromSpecularMapAlpha,
              set: (XX, RX) => {
                XX.useGlossinessFromSpecularMapAlpha = RX
              }
            },
            metadata: RX
          }, ga, Ea), (0, fX.j)(XX, null, eC, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: XX => "maxSimultaneousLights" in XX,
              get: XX => XX.maxSimultaneousLights,
              set: (XX, RX) => {
                XX.maxSimultaneousLights = RX
              }
            },
            metadata: RX
          }, Xn, Rn), (0, fX.j)(XX, null, QC, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: XX => "invertNormalMapX" in XX,
              get: XX => XX.invertNormalMapX,
              set: (XX, RX) => {
                XX.invertNormalMapX = RX
              }
            },
            metadata: RX
          }, an, nn), (0, fX.j)(XX, null, uC, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: XX => "invertNormalMapY" in XX,
              get: XX => XX.invertNormalMapY,
              set: (XX, RX) => {
                XX.invertNormalMapY = RX
              }
            },
            metadata: RX
          }, cn, dn), (0, fX.j)(XX, null, SC, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: XX => "twoSidedLighting" in XX,
              get: XX => XX.twoSidedLighting,
              set: (XX, RX) => {
                XX.twoSidedLighting = RX
              }
            },
            metadata: RX
          }, Gn, Nn), (0, fX.j)(XX, null, WC, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: XX => "applyDecalMapAfterDetailMap" in XX,
              get: XX => XX.applyDecalMapAfterDetailMap,
              set: (XX, RX) => {
                XX.applyDecalMapAfterDetailMap = RX
              }
            },
            metadata: RX
          }, Qn, Tn), (0, fX.j)(null, null, aR, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "_diffuseTexture" in XX,
              get: XX => XX._diffuseTexture,
              set: (XX, RX) => {
                XX._diffuseTexture = RX
              }
            },
            metadata: RX
          }, JC, pC), (0, fX.j)(null, null, AR, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "_ambientTexture" in XX,
              get: XX => XX._ambientTexture,
              set: (XX, RX) => {
                XX._ambientTexture = RX
              }
            },
            metadata: RX
          }, MC, UC), (0, fX.j)(null, null, iR, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "_opacityTexture" in XX,
              get: XX => XX._opacityTexture,
              set: (XX, RX) => {
                XX._opacityTexture = RX
              }
            },
            metadata: RX
          }, yC, kC), (0, fX.j)(null, null, cR, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "_reflectionTexture" in XX,
              get: XX => XX._reflectionTexture,
              set: (XX, RX) => {
                XX._reflectionTexture = RX
              }
            },
            metadata: RX
          }, KC, qC), (0, fX.j)(null, null, hR, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "_emissiveTexture" in XX,
              get: XX => XX._emissiveTexture,
              set: (XX, RX) => {
                XX._emissiveTexture = RX
              }
            },
            metadata: RX
          }, DC, IC), (0, fX.j)(null, null, GR, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "_specularTexture" in XX,
              get: XX => XX._specularTexture,
              set: (XX, RX) => {
                XX._specularTexture = RX
              }
            },
            metadata: RX
          }, sC, OC), (0, fX.j)(null, null, eR, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "_bumpTexture" in XX,
              get: XX => XX._bumpTexture,
              set: (XX, RX) => {
                XX._bumpTexture = RX
              }
            },
            metadata: RX
          }, tC, rC), (0, fX.j)(null, null, QR, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "_lightmapTexture" in XX,
              get: XX => XX._lightmapTexture,
              set: (XX, RX) => {
                XX._lightmapTexture = RX
              }
            },
            metadata: RX
          }, Cf, ff), (0, fX.j)(null, null, uR, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "_refractionTexture" in XX,
              get: XX => XX._refractionTexture,
              set: (XX, RX) => {
                XX._refractionTexture = RX
              }
            },
            metadata: RX
          }, Af, of), (0, fX.j)(null, null, SR, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "ambientColor" in XX,
              get: XX => XX.ambientColor,
              set: (XX, RX) => {
                XX.ambientColor = RX
              }
            },
            metadata: RX
          }, hf, Pf), (0, fX.j)(null, null, zR, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "diffuseColor" in XX,
              get: XX => XX.diffuseColor,
              set: (XX, RX) => {
                XX.diffuseColor = RX
              }
            },
            metadata: RX
          }, Gf, Nf), (0, fX.j)(null, null, WR, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "specularColor" in XX,
              get: XX => XX.specularColor,
              set: (XX, RX) => {
                XX.specularColor = RX
              }
            },
            metadata: RX
          }, ef, bf), (0, fX.j)(null, null, ZR, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "emissiveColor" in XX,
              get: XX => XX.emissiveColor,
              set: (XX, RX) => {
                XX.emissiveColor = RX
              }
            },
            metadata: RX
          }, Qf, Tf), (0, fX.j)(null, null, JR, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: XX => "specularPower" in XX,
              get: XX => XX.specularPower,
              set: (XX, RX) => {
                XX.specularPower = RX
              }
            },
            metadata: RX
          }, uf, jf), (0, fX.j)(null, null, pR, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: XX => "_useAlphaFromDiffuseTexture" in XX,
              get: XX => XX._useAlphaFromDiffuseTexture,
              set: (XX, RX) => {
                XX._useAlphaFromDiffuseTexture = RX
              }
            },
            metadata: RX
          }, Sf, zf), (0, fX.j)(null, null, VR, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: XX => "_useEmissiveAsIllumination" in XX,
              get: XX => XX._useEmissiveAsIllumination,
              set: (XX, RX) => {
                XX._useEmissiveAsIllumination = RX
              }
            },
            metadata: RX
          }, Jf, pf), (0, fX.j)(null, null, UR, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: XX => "_linkEmissiveWithDiffuse" in XX,
              get: XX => XX._linkEmissiveWithDiffuse,
              set: (XX, RX) => {
                XX._linkEmissiveWithDiffuse = RX
              }
            },
            metadata: RX
          }, Mf, Uf), (0, fX.j)(null, null, xR, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: XX => "_useSpecularOverAlpha" in XX,
              get: XX => XX._useSpecularOverAlpha,
              set: (XX, RX) => {
                XX._useSpecularOverAlpha = RX
              }
            },
            metadata: RX
          }, yf, kf), (0, fX.j)(null, null, kR, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: XX => "_useReflectionOverAlpha" in XX,
              get: XX => XX._useReflectionOverAlpha,
              set: (XX, RX) => {
                XX._useReflectionOverAlpha = RX
              }
            },
            metadata: RX
          }, Kf, qf), (0, fX.j)(null, null, vR, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: XX => "_disableLighting" in XX,
              get: XX => XX._disableLighting,
              set: (XX, RX) => {
                XX._disableLighting = RX
              }
            },
            metadata: RX
          }, Df, If), (0, fX.j)(null, null, qR, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: XX => "_useObjectSpaceNormalMap" in XX,
              get: XX => XX._useObjectSpaceNormalMap,
              set: (XX, RX) => {
                XX._useObjectSpaceNormalMap = RX
              }
            },
            metadata: RX
          }, sf, Of), (0, fX.j)(null, null, YR, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: XX => "_useParallax" in XX,
              get: XX => XX._useParallax,
              set: (XX, RX) => {
                XX._useParallax = RX
              }
            },
            metadata: RX
          }, tf, rf), (0, fX.j)(null, null, IR, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: XX => "_useParallaxOcclusion" in XX,
              get: XX => XX._useParallaxOcclusion,
              set: (XX, RX) => {
                XX._useParallaxOcclusion = RX
              }
            },
            metadata: RX
          }, Ca, fa), (0, fX.j)(null, null, HR, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: XX => "parallaxScaleBias" in XX,
              get: XX => XX.parallaxScaleBias,
              set: (XX, RX) => {
                XX.parallaxScaleBias = RX
              }
            },
            metadata: RX
          }, Aa, oa), (0, fX.j)(null, null, sR, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: XX => "_roughness" in XX,
              get: XX => XX._roughness,
              set: (XX, RX) => {
                XX._roughness = RX
              }
            },
            metadata: RX
          }, ia, La), (0, fX.j)(null, null, gR, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: XX => "indexOfRefraction" in XX,
              get: XX => XX.indexOfRefraction,
              set: (XX, RX) => {
                XX.indexOfRefraction = RX
              }
            },
            metadata: RX
          }, ha, Pa), (0, fX.j)(null, null, ER, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: XX => "invertRefractionY" in XX,
              get: XX => XX.invertRefractionY,
              set: (XX, RX) => {
                XX.invertRefractionY = RX
              }
            },
            metadata: RX
          }, Ga, Na), (0, fX.j)(null, null, tR, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: XX => "alphaCutOff" in XX,
              get: XX => XX.alphaCutOff,
              set: (XX, RX) => {
                XX.alphaCutOff = RX
              }
            },
            metadata: RX
          }, ea, ba), (0, fX.j)(null, null, rR, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: XX => "_useLightmapAsShadowmap" in XX,
              get: XX => XX._useLightmapAsShadowmap,
              set: (XX, RX) => {
                XX._useLightmapAsShadowmap = RX
              }
            },
            metadata: RX
          }, Qa, Ta), (0, fX.j)(null, null, RC, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: XX => "_diffuseFresnelParameters" in XX,
              get: XX => XX._diffuseFresnelParameters,
              set: (XX, RX) => {
                XX._diffuseFresnelParameters = RX
              }
            },
            metadata: RX
          }, Sa, za), (0, fX.j)(null, null, fC, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: XX => "_opacityFresnelParameters" in XX,
              get: XX => XX._opacityFresnelParameters,
              set: (XX, RX) => {
                XX._opacityFresnelParameters = RX
              }
            },
            metadata: RX
          }, Ja, pa), (0, fX.j)(null, null, nC, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: XX => "_reflectionFresnelParameters" in XX,
              get: XX => XX._reflectionFresnelParameters,
              set: (XX, RX) => {
                XX._reflectionFresnelParameters = RX
              }
            },
            metadata: RX
          }, Ma, Ua), (0, fX.j)(null, null, oC, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: XX => "_refractionFresnelParameters" in XX,
              get: XX => XX._refractionFresnelParameters,
              set: (XX, RX) => {
                XX._refractionFresnelParameters = RX
              }
            },
            metadata: RX
          }, ya, ka), (0, fX.j)(null, null, LC, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: XX => "_emissiveFresnelParameters" in XX,
              get: XX => XX._emissiveFresnelParameters,
              set: (XX, RX) => {
                XX._emissiveFresnelParameters = RX
              }
            },
            metadata: RX
          }, Ka, qa), (0, fX.j)(null, null, dC, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: XX => "_useReflectionFresnelFromSpecular" in XX,
              get: XX => XX._useReflectionFresnelFromSpecular,
              set: (XX, RX) => {
                XX._useReflectionFresnelFromSpecular = RX
              }
            },
            metadata: RX
          }, Da, Ia), (0, fX.j)(null, null, PC, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: XX => "_useGlossinessFromSpecularMapAlpha" in XX,
              get: XX => XX._useGlossinessFromSpecularMapAlpha,
              set: (XX, RX) => {
                XX._useGlossinessFromSpecularMapAlpha = RX
              }
            },
            metadata: RX
          }, sa, Oa), (0, fX.j)(null, null, NC, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: XX => "_maxSimultaneousLights" in XX,
              get: XX => XX._maxSimultaneousLights,
              set: (XX, RX) => {
                XX._maxSimultaneousLights = RX
              }
            },
            metadata: RX
          }, ta, ra), (0, fX.j)(null, null, bC, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: XX => "_invertNormalMapX" in XX,
              get: XX => XX._invertNormalMapX,
              set: (XX, RX) => {
                XX._invertNormalMapX = RX
              }
            },
            metadata: RX
          }, Cn, fn), (0, fX.j)(null, null, TC, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: XX => "_invertNormalMapY" in XX,
              get: XX => XX._invertNormalMapY,
              set: (XX, RX) => {
                XX._invertNormalMapY = RX
              }
            },
            metadata: RX
          }, An, Ln), (0, fX.j)(null, null, jC, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: XX => "_twoSidedLighting" in XX,
              get: XX => XX._twoSidedLighting,
              set: (XX, RX) => {
                XX._twoSidedLighting = RX
              }
            },
            metadata: RX
          }, hn, Pn), (0, fX.j)(null, null, zC, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: XX => "_applyDecalMapAfterDetailMap" in XX,
              get: XX => XX._applyDecalMapAfterDetailMap,
              set: (XX, RX) => {
                XX._applyDecalMapAfterDetailMap = RX
              }
            },
            metadata: RX
          }, en, bn), RX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: RX
          })
        })(), XX.ForceGLSL = !1, XX._ShaderLoader = new SX.b((() => [Promise.all([CX.e(636), CX.e(635)]).then((() => CX(54267))), Promise.all([CX.e(641), CX.e(637), CX.e(650), CX.e(640)]).then((() => CX(54479)))]), (() => [Promise.all([CX.e(657), CX.e(652)]).then((() => CX(54629))), Promise.all([CX.e(658), CX.e(668), CX.e(654)]).then((() => CX(54800)))])), XX
      })(),
      yX = !1;

    function kX() {
      yX || (yX = !0, (0, dX.f)(), (0, pX.f)("BABYLON.StandardMaterial", xX), AX.g.DefaultMaterialFactory = XX => new xX("default material", XX))
    }
    Object.getOwnPropertyDescriptor(xX.prototype, "decalMap") || Object.defineProperty(xX.prototype, "decalMap", (0, BX.d)("StandardMaterial", "decalMap"))
  },
  42352: (XX, RX, CX) => {
    function fX(XX) {
      return class extends XX {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    CX.d(RX, {
      c: () => fX
    })
  },
  42341: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    class fX {
      constructor(XX, RX) {
        this._webGL = {
          load: XX,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: RX,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(XX) {
        const RX = 1 === XX ? this._webGPU : this._webGL;
        return RX.loaded ? void 0 : async () => {
          await this._loadAsync(RX)
        }
      }
      async _loadAsync(XX) {
        if (XX.loaded) return;
        let RX = XX.loadPromise;
        const CX = null === RX;
        CX && (RX = Promise.all(XX.load()), XX.loadPromise = RX);
        let fX = !1;
        try {
          await RX, fX = !0
        } finally {
          CX && this._completeLoad(XX, fX)
        }
      }
      _completeLoad(XX, RX) {
        XX.loaded = RX, XX.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);