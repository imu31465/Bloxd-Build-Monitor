export const id = 297;
export const ids = [297];
export const modules = {
  42356: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ
    });
    var eJ = cJ(41955);

    function sJ(JJ) {
      return class extends JJ {
        constructor() {
          super(...arguments);
          const JJ = new.target;
          if (!JJ[Symbol.metadata]) {
            const ZJ = Object.getPrototypeOf(JJ)?.[Symbol.metadata];
            JJ[Symbol.metadata] = ZJ ? Object.create(ZJ) : {}
          }
          const ZJ = (0, eJ.b)(JJ[Symbol.metadata]);
          ZJ._imageProcessingConfiguration || (ZJ._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(JJ) {
          this._attachImageProcessingConfiguration(JJ), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(JJ) {
          JJ !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !JJ && this.rM ? this._imageProcessingConfiguration = this.rM().imageProcessingConfiguration : JJ && (this._imageProcessingConfiguration = JJ), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(JJ) {
          this.imageProcessingConfiguration.colorCurvesEnabled = JJ
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(JJ) {
          this.imageProcessingConfiguration.colorGradingEnabled = JJ
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(JJ) {
          this._imageProcessingConfiguration.toneMappingEnabled = JJ
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(JJ) {
          this._imageProcessingConfiguration.exposure = JJ
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(JJ) {
          this._imageProcessingConfiguration.contrast = JJ
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(JJ) {
          this._imageProcessingConfiguration.colorGradingTexture = JJ
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(JJ) {
          this._imageProcessingConfiguration.colorCurves = JJ
        }
      }
    }
  },
  42234: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      h: () => sJ
    });
    var eJ = cJ(42237);

    function sJ(JJ) {
      return class extends JJ {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class nJ extends eJ.c {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  42323: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => hJ
    });
    var eJ = cJ(41949),
      sJ = cJ(42243),
      nJ = cJ(41952),
      WJ = cJ(42302),
      PJ = cJ(42237),
      xJ = cJ(42328),
      FJ = cJ(42295);
    class iJ extends PJ.c {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let hJ = (() => {
      var JJ, ZJ, cJ, PJ;
      let hJ, SJ, RJ, CJ, tJ, gJ, pJ = xJ.d,
        qJ = [],
        jJ = [],
        IJ = [],
        wJ = [],
        LJ = [],
        AJ = [],
        bJ = [],
        EJ = [],
        HJ = [],
        aJ = [],
        vJ = [],
        zJ = [];
      return JJ = class extends pJ {
        get texture() {
          return (0, eJ.c)(this, ZJ, "f")
        }
        set texture(JJ) {
          (0, eJ.e)(this, ZJ, JJ, "f")
        }
        get normalBlendMethod() {
          return (0, eJ.c)(this, cJ, "f")
        }
        set normalBlendMethod(JJ) {
          (0, eJ.e)(this, cJ, JJ, "f")
        }
        get isEnabled() {
          return (0, eJ.c)(this, PJ, "f")
        }
        set isEnabled(JJ) {
          (0, eJ.e)(this, PJ, JJ, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(JJ) {
          let nJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(JJ, "DetailMap", 140, new iJ, nJ), this._texture = null, ZJ.set(this, (0, eJ.i)(this, qJ, void 0)), this.diffuseBlendLevel = ((0, eJ.i)(this, jJ), (0, eJ.i)(this, IJ, 1)), this.roughnessBlendLevel = ((0, eJ.i)(this, wJ), (0, eJ.i)(this, LJ, 1)), this.bumpLevel = ((0, eJ.i)(this, AJ), (0, eJ.i)(this, bJ, 1)), this._normalBlendMethod = ((0, eJ.i)(this, EJ), sJ.b.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), cJ.set(this, (0, eJ.i)(this, HJ, void 0)), this._isEnabled = ((0, eJ.i)(this, aJ), !1), PJ.set(this, (0, eJ.i)(this, vJ, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, eJ.i)(this, zJ), this._internalMarkAllSubMeshesAsTexturesDirty = JJ._dirtyCallbacks[1]
        }
        isReadyForSubMesh(JJ, ZJ, cJ) {
          return !this._isEnabled || !(JJ._areTexturesDirty && ZJ.texturesEnabled && cJ.getCaps().standardDerivatives && this._texture && WJ.e.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(JJ, ZJ) {
          if (this._isEnabled) {
            JJ.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const cJ = ZJ.TC();
            JJ._areTexturesDirty && (cJ.getCaps().standardDerivatives && this._texture && WJ.e.DetailTextureEnabled && this._isEnabled ? ((0, FJ.T)(this._texture, JJ, "DETAIL"), JJ.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : JJ.DETAIL = !1)
          } else JJ.DETAIL = !1
        }
        bindForSubMesh(JJ, ZJ) {
          if (!this._isEnabled) return;
          const cJ = this._material.isFrozen;
          JJ.useUbo && cJ && JJ.isSync || this._texture && WJ.e.DetailTextureEnabled && (JJ.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, FJ.v)(this._texture, JJ, "detail")), ZJ.texturesEnabled && this._texture && WJ.e.DetailTextureEnabled && JJ.setTexture("detailSampler", this._texture)
        }
        hasTexture(JJ) {
          return this._texture === JJ
        }
        getActiveTextures(JJ) {
          this._texture && JJ.push(this._texture)
        }
        getAnimatables(JJ) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && JJ.push(this._texture)
        }
        dispose(JJ) {
          JJ && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(JJ) {
          JJ.push("detailSampler")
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
      }, ZJ = new WeakMap, cJ = new WeakMap, PJ = new WeakMap, (() => {
        const ZJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(pJ[Symbol.metadata] ?? null) : void 0;
        hJ = [(0, nJ.A)("detailTexture"), (0, nJ.f)("_markAllSubMeshesAsTexturesDirty")], SJ = [(0, nJ.I)()], RJ = [(0, nJ.I)()], CJ = [(0, nJ.I)()], tJ = [(0, nJ.I)(), (0, nJ.f)("_markAllSubMeshesAsTexturesDirty")], gJ = [(0, nJ.I)(), (0, nJ.f)("_markAllSubMeshesAsTexturesDirty")], (0, eJ.h)(JJ, null, hJ, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: JJ => "texture" in JJ,
            get: JJ => JJ.texture,
            set: (JJ, ZJ) => {
              JJ.texture = ZJ
            }
          },
          metadata: ZJ
        }, qJ, jJ), (0, eJ.h)(JJ, null, tJ, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: JJ => "normalBlendMethod" in JJ,
            get: JJ => JJ.normalBlendMethod,
            set: (JJ, ZJ) => {
              JJ.normalBlendMethod = ZJ
            }
          },
          metadata: ZJ
        }, HJ, aJ), (0, eJ.h)(JJ, null, gJ, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isEnabled" in JJ,
            get: JJ => JJ.isEnabled,
            set: (JJ, ZJ) => {
              JJ.isEnabled = ZJ
            }
          },
          metadata: ZJ
        }, vJ, zJ), (0, eJ.h)(null, null, SJ, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: JJ => "diffuseBlendLevel" in JJ,
            get: JJ => JJ.diffuseBlendLevel,
            set: (JJ, ZJ) => {
              JJ.diffuseBlendLevel = ZJ
            }
          },
          metadata: ZJ
        }, IJ, wJ), (0, eJ.h)(null, null, RJ, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: JJ => "roughnessBlendLevel" in JJ,
            get: JJ => JJ.roughnessBlendLevel,
            set: (JJ, ZJ) => {
              JJ.roughnessBlendLevel = ZJ
            }
          },
          metadata: ZJ
        }, LJ, AJ), (0, eJ.h)(null, null, CJ, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: JJ => "bumpLevel" in JJ,
            get: JJ => JJ.bumpLevel,
            set: (JJ, ZJ) => {
              JJ.bumpLevel = ZJ
            }
          },
          metadata: ZJ
        }, bJ, EJ), ZJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ZJ
        })
      })(), JJ
    })()
  },
  42237: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      constructor(JJ) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = JJ, JJ)
          for (const ZJ in JJ) Object.prototype.hasOwnProperty.call(JJ, ZJ) && this._setDefaultValue(ZJ)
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
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || JJ, this._isDirty = !0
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
        for (const JJ of Object.keys(this)) "_" !== JJ[0] && this._keys.push(JJ);
        if (this._externalProperties)
          for (const JJ in this._externalProperties) - 1 === this._keys.indexOf(JJ) && this._keys.push(JJ)
      }
      isEqual(JJ) {
        if (this._keys.length !== JJ._keys.length) return !1;
        for (let ZJ = 0; ZJ < this._keys.length; ZJ++) {
          const cJ = this._keys[ZJ];
          if (this[cJ] !== JJ[cJ]) return !1
        }
        return !0
      }
      cloneTo(JJ) {
        this._keys.length !== JJ._keys.length && (JJ._keys = this._keys.slice(0));
        for (let ZJ = 0; ZJ < this._keys.length; ZJ++) {
          const cJ = this._keys[ZJ];
          JJ[cJ] = this[cJ]
        }
      }
      reset() {
        for (const JJ of this._keys) this._setDefaultValue(JJ)
      }
      _setDefaultValue(JJ) {
        const ZJ = this._externalProperties?.[JJ]?.type ?? typeof this[JJ],
          cJ = this._externalProperties?.[JJ]?.default;
        switch (ZJ) {
          case "number":
            this[JJ] = cJ ?? 0;
            break;
          case "string":
            this[JJ] = cJ ?? "";
            break;
          default:
            this[JJ] = cJ ?? !1
        }
      }
      toString() {
        let JJ = "";
        for (let ZJ = 0; ZJ < this._keys.length; ZJ++) {
          const cJ = this._keys[ZJ],
            eJ = this[cJ];
          switch (typeof eJ) {
            case "number":
            case "string":
              JJ += "#define " + cJ + " " + eJ + "\n";
              break;
            default:
              eJ && (JJ += "#define " + cJ + "\n")
          }
        }
        return JJ
      }
    }
  },
  42345: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      e: () => WJ,
      i: () => nJ
    });
    var eJ, sJ = cJ(38579);

    function nJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const eJ = ZJ(JJ);
      if (!Number.isInteger(eJ) || eJ < 0 || eJ > cJ) throw new Error(`Invalid geometry object ID ${eJ} for mesh "${JJ.name}". Object IDs must be integers between 0 and 0x${cJ.toString(16).toUpperCase()}.`);
      return eJ
    }

    function WJ(JJ, ZJ) {
      const cJ = ZJ(JJ);
      if (!Number.isInteger(cJ) || cJ < 0 || cJ > 255 || 0 !== cJ && 0 === (63 & cJ)) throw new Error(`Invalid geometry mesh-blending tag ${cJ} for mesh "${JJ.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return cJ
    }! function(JJ) {
      JJ[JJ.Zero = 0] = "Zero", JJ[JJ.One = 1] = "One", JJ[JJ.MaxViewZ = 2] = "MaxViewZ", JJ[JJ.NoClear = 3] = "NoClear"
    }(eJ || (eJ = {}));
    class PJ {
      static CreateConfiguration(JJ) {
        return PJ._Configurations[JJ] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: sJ.e.Zero(),
          currentViewProjection: sJ.e.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, PJ._Configurations[JJ]
      }
      static DeleteConfiguration(JJ) {
        delete PJ._Configurations[JJ]
      }
      static GetConfiguration(JJ) {
        return PJ._Configurations[JJ]
      }
      static _PrepareConfiguration(JJ, ZJ, cJ) {
        const eJ = PJ._Configurations[JJ];
        eJ._attachments = ZJ, eJ._colorAttachments = cJ, eJ._mrtCount = ZJ.length;
        let sJ = "#define PREPASS\n";
        for (const nJ of PJ.GeometryTextureDescriptions) {
          const JJ = eJ.defines[nJ.defineIndex];
          void 0 !== JJ && (sJ += `#define ${nJ.define}\n#define ${nJ.defineIndex} ${JJ}\n`)
        }
        eJ.objectIdIsRedFormat && (sJ += "#define PREPASS_OBJECT_ID_R8\n"), eJ._defines = sJ + `#define SCENE_MRT_COUNT ${ZJ.length}\n`
      }
      static _PrepareStringDefines(JJ, ZJ) {
        const cJ = PJ._Configurations[JJ];
        return !!cJ?._defines && (ZJ.push(cJ._defines), !0)
      }
      static _BindAttachmentsForEffect(JJ, ZJ) {
        const cJ = PJ._Configurations[JJ.currentRenderPassId];
        return !cJ?._attachments || (JJ.bindAttachments(ZJ._multiTarget ? cJ._attachments : cJ._colorAttachments), ZJ._multiTarget || void 0 !== cJ.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(JJ) {
        const ZJ = PJ._Configurations[JJ.currentRenderPassId];
        ZJ?._colorAttachments && JJ.bindAttachments(ZJ._colorAttachments)
      }
      static _BindColorAttachments(JJ) {
        const ZJ = PJ._Configurations[JJ.currentRenderPassId];
        return !ZJ?._colorAttachments || (JJ.bindAttachments(ZJ._colorAttachments), void 0 !== ZJ.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(JJ) {
        const ZJ = PJ._Configurations[JJ.currentRenderPassId];
        return !ZJ?._colorAttachments || void 0 !== ZJ.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(JJ, ZJ) {
        const cJ = PJ._Configurations[JJ.currentRenderPassId];
        if (!cJ) return;
        const eJ = JJ.getAlphaMode(),
          sJ = void 0 === cJ.defines.PREPASS_COLOR_INDEX || 2 === eJ || 1 === eJ || 17 === eJ;
        ZJ.setFloat("geometryZeroAlphaDiscard", sJ ? 1 : 0)
      }
      static AddUniformsAndSamplers(JJ, ZJ) {
        JJ.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(JJ, ZJ) {
        for (const cJ of ZJ)
          if (cJ.TE)
            for (const ZJ of cJ.TE) ZJ._removeDrawWrapper(JJ)
      }
      static PrepareDefines(JJ, ZJ, cJ) {
        if (!cJ._arePrePassDirty) return;
        const eJ = PJ._Configurations[JJ];
        if (!eJ) return;
        cJ.PREPASS = !0;
        let sJ = 0;
        for (let nJ = 0; nJ < PJ.GeometryTextureDescriptions.length; nJ++) {
          const JJ = PJ.GeometryTextureDescriptions[nJ],
            ZJ = JJ.define,
            WJ = JJ.defineIndex,
            xJ = eJ.defines[WJ];
          void 0 !== xJ ? (cJ[ZJ] = !0, cJ[WJ] = xJ, sJ++) : (cJ[ZJ] = !1, delete cJ[WJ])
        }
        cJ.PREPASS_OBJECT_ID_R8 = eJ.objectIdIsRedFormat, cJ.SCENE_MRT_COUNT = eJ._mrtCount ?? sJ, cJ.BONES_VELOCITY_ENABLED = ZJ.useBones && ZJ.computeBonesUsingShaders && ZJ.skeleton && !ZJ.skeleton.isUsingTextureForMatrices && -1 === eJ.excludedSkinnedMesh.indexOf(ZJ)
      }
      static Bind(JJ, ZJ, cJ, eJ, sJ) {
        const xJ = PJ._Configurations[JJ];
        if (!xJ) return;
        const FJ = cJ.rM(),
          iJ = FJ.TC();
        if (xJ.reverseCulling && iJ.setStateCullFaceType(FJ._mirroredCameraPosition ? sJ.cullBackFaces : !sJ.cullBackFaces), void 0 !== xJ.defines.PREPASS_OBJECT_ID_INDEX) {
          const JJ = xJ.objectIdIsRedFormat ? 255 : 16777215;
          let eJ = cJ.uniqueId;
          if (xJ.objectIdProvider) eJ = nJ(cJ, xJ.objectIdProvider, JJ);
          else if (eJ > JJ) throw new Error(`Invalid geometry object ID ${eJ} for mesh "${cJ.name}". Object IDs must be integers between 0 and 0x${JJ.toString(16).toUpperCase()}.`);
          ZJ.setFloat("objectId", eJ)
        }
        if (void 0 !== xJ.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const JJ = xJ.meshBlendTagProvider ? WJ(cJ, xJ.meshBlendTagProvider) : cJ.meshBlendingTag;
          ZJ.setInt("meshBlendTag", JJ)
        }
        if (void 0 !== xJ.defines.PREPASS_VELOCITY_INDEX || void 0 !== xJ.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const JJ = xJ._currentWorldMatrices ?? (xJ._currentWorldMatrices = {}),
            sJ = xJ._worldMatrixFrameIds ?? (xJ._worldMatrixFrameIds = {});
          if (JJ[cJ.uniqueId] || (JJ[cJ.uniqueId] = eJ.clone(), xJ.previousWorldMatrices[cJ.uniqueId] = eJ.clone()), sJ[cJ.uniqueId] !== iJ.frameId && (xJ.previousWorldMatrices[cJ.uniqueId].yV(JJ[cJ.uniqueId]), sJ[cJ.uniqueId] = iJ.frameId), JJ[cJ.uniqueId].yV(eJ), -1 === xJ.lastUpdateFrameId ? (xJ.lastUpdateFrameId = iJ.frameId, xJ.previousViewProjection.yV(FJ.getTransformMatrix()), xJ.currentViewProjection.yV(FJ.getTransformMatrix())) : xJ.currentViewProjection.updateFlag !== FJ.getTransformMatrix().updateFlag ? (xJ.lastUpdateFrameId = iJ.frameId, xJ.previousViewProjection.yV(xJ.currentViewProjection), xJ.currentViewProjection.yV(FJ.getTransformMatrix())) : xJ.lastUpdateFrameId !== iJ.frameId && (xJ.lastUpdateFrameId = iJ.frameId, xJ.previousViewProjection.yV(xJ.currentViewProjection)), ZJ.setMatrix("previousWorld", xJ.previousWorldMatrices[cJ.uniqueId]), ZJ.setMatrix("previousViewProjection", xJ.previousViewProjection), cJ.useBones && cJ.computeBonesUsingShaders && cJ.skeleton) {
            const JJ = cJ.skeleton;
            if (!JJ.isUsingTextureForMatrices || -1 === ZJ.getUniformIndex("boneTextureInfo")) {
              const eJ = JJ.getTransformMatrices(cJ);
              eJ && (xJ.previousBones[cJ.uniqueId] || (xJ.previousBones[cJ.uniqueId] = eJ.slice()), ZJ.setMatrices("mPreviousBones", xJ.previousBones[cJ.uniqueId]), xJ.previousBones[cJ.uniqueId].set(eJ))
            }
          }
        }
      }
    }
    PJ.GeometryTextureDescriptions = [{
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
    }], PJ._Configurations = {}
  },
  42328: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => SJ,
      g: () => CJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(41843),
      WJ = cJ(41811);
    const PJ = new RegExp("^([gimus]+)!");
    class xJ {
      constructor(JJ) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = JJ, this._scene = JJ.rM(), this._engine = this._scene.TC()
      }
      _addPlugin(JJ) {
        for (let eJ = 0; eJ < this._plugins.length; ++eJ)
          if (this._plugins[eJ].name === JJ.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !JJ.isCompatible(this._material.shaderLanguage)) throw `The plugin "${JJ.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const ZJ = JJ.getClassName();
        xJ._MaterialPluginClassToMainDefine[ZJ] || (xJ._MaterialPluginClassToMainDefine[ZJ] = "MATERIALPLUGIN_" + ++xJ._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (JJ, ZJ) => this._handlePluginEvent(JJ, ZJ), this._plugins.push(JJ), this._plugins.sort(((JJ, ZJ) => JJ.priority - ZJ.priority)), this._codeInjectionPoints = {};
        const cJ = {};
        cJ[xJ._MaterialPluginClassToMainDefine[ZJ]] = {
          type: "boolean",
          default: !0
        };
        for (const eJ of this._plugins) eJ.collectDefines(cJ), this._collectPointNames("vertex", eJ.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", eJ.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = cJ, !0
      }
      _activatePlugin(JJ) {
        -1 === this._activePlugins.indexOf(JJ) && (this._activePlugins.push(JJ), this._activePlugins.sort(((JJ, ZJ) => JJ.priority - ZJ.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), JJ.registerForExtraEvents && (this._activePluginsForExtraEvents.push(JJ), this._activePluginsForExtraEvents.sort(((JJ, ZJ) => JJ.priority - ZJ.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(JJ) {
        for (let ZJ = 0; ZJ < this._plugins.length; ++ZJ)
          if (this._plugins[ZJ].name === JJ) return this._plugins[ZJ];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(JJ) {
        let ZJ = !0;
        for (const cJ of this._activePlugins) ZJ = ZJ && cJ.isReadyForSubMesh(JJ.defines, this._scene, this._engine, JJ.subMesh);
        JJ.isReadyForSubMesh = ZJ
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(JJ) {
        for (const ZJ of this._activePlugins) ZJ.prepareDefinesBeforeAttributes(JJ.defines, this._scene, JJ.mesh)
      }
      _handlePluginEventPrepareDefines(JJ) {
        for (const ZJ of this._activePlugins) ZJ.prepareDefines(JJ.defines, this._scene, JJ.mesh)
      }
      _handlePluginEventHardBindForSubMesh(JJ) {
        for (const ZJ of this._activePluginsForExtraEvents) ZJ.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, JJ.subMesh)
      }
      _handlePluginEventBindForSubMesh(JJ) {
        for (const ZJ of this._activePlugins) ZJ.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, JJ.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(JJ) {
        let ZJ = !1;
        for (const cJ of this._activePluginsForExtraEvents)
          if (ZJ = cJ.hasRenderTargetTextures(), ZJ) break;
        JJ.hasRenderTargetTextures = ZJ
      }
      _handlePluginEventFillRenderTargetTextures(JJ) {
        for (const ZJ of this._activePluginsForExtraEvents) ZJ.fillRenderTargetTextures(JJ.renderTargets)
      }
      _handlePluginEvent(JJ, ZJ) {
        switch (JJ) {
          case 512: {
            const JJ = ZJ;
            for (const ZJ of this._activePlugins) ZJ.getActiveTextures(JJ.activeTextures);
            break
          }
          case 256: {
            const JJ = ZJ;
            for (const ZJ of this._activePlugins) ZJ.getAnimatables(JJ.animatables);
            break
          }
          case 1024: {
            const JJ = ZJ;
            let cJ = !1;
            for (const ZJ of this._activePlugins)
              if (cJ = ZJ.hasTexture(JJ.texture), cJ) break;
            JJ.hasTexture = cJ;
            break
          }
          case 2: {
            const JJ = ZJ;
            for (const ZJ of this._plugins) ZJ.dispose(JJ.forceDisposeTextures);
            break
          }
          case 4:
            ZJ.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const JJ = ZJ;
            for (const ZJ of this._activePlugins) JJ.fallbackRank = ZJ.addFallbacks(JJ.defines, JJ.fallbacks, JJ.fallbackRank), ZJ.getAttributes(JJ.attributes, this._scene, JJ.mesh);
            this._uniformList.length > 0 && JJ.uniforms.push(...this._uniformList), this._samplerList.length > 0 && JJ.samplers.push(...this._samplerList), this._uboList.length > 0 && JJ.uniformBuffersNames.push(...this._uboList), JJ.customCode = this._injectCustomCode(JJ, JJ.customCode);
            break
          }
          case 8: {
            const JJ = ZJ;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const cJ = 1 === this._material.shaderLanguage;
            for (const ZJ of this._plugins) {
              const eJ = ZJ.getUniforms(this._material.shaderLanguage);
              if (eJ) {
                if (eJ.ubo)
                  for (const ZJ of eJ.ubo) {
                    if (ZJ.size && ZJ.type) {
                      const eJ = ZJ.arraySize ?? 0;
                      if (JJ.ubo.addUniform(ZJ.name, ZJ.size, eJ), cJ) {
                        let JJ;
                        switch (ZJ.type) {
                          case "mat4":
                            JJ = "mat4x4f";
                            break;
                          case "float":
                            JJ = "f32";
                            break;
                          default:
                            JJ = `${ZJ.type}f`
                        }
                        this._uboDeclaration += eJ > 0 ? `uniform ${ZJ.name}: array<${JJ}, ${eJ}>;\n` : `uniform ${ZJ.name}: ${JJ};\n`
                      } else this._uboDeclaration += `${ZJ.type} ${ZJ.name}${eJ>0?`[${eJ}]`:""};\n`
                    }
                    this._uniformList.push(ZJ.name)
                  }
                eJ.vertex && (this._vertexDeclaration += eJ.vertex + "\n"), eJ.fragment && (this._fragmentDeclaration += eJ.fragment + "\n"), eJ.externalUniforms && this._uniformList.push(...eJ.externalUniforms)
              }
              ZJ.getSamplers(this._samplerList), ZJ.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(JJ, ZJ) {
        if (ZJ)
          for (const cJ in ZJ) this._codeInjectionPoints[JJ] || (this._codeInjectionPoints[JJ] = {}), this._codeInjectionPoints[JJ][cJ] = !0
      }
      _injectCustomCode(JJ, ZJ) {
        return (cJ, eJ) => {
          ZJ && (eJ = ZJ(cJ, eJ)), this._uboDeclaration && (eJ = eJ.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (eJ = eJ.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (eJ = eJ.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const sJ = this._codeInjectionPoints?.[cJ];
          if (!sJ) return eJ;
          let xJ = null;
          for (let ZJ in sJ) {
            let sJ = "";
            for (const eJ of this._activePlugins) {
              const PJ = this._material.shaderLanguage;
              let FJ = eJ.getCustomCode(cJ, PJ)?.[ZJ];
              FJ && (eJ.resolveIncludes && (null === xJ && (xJ = {
                defines: [],
                indexParameters: JJ.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: WJ.c.GetShadersRepository(PJ),
                includesShadersStore: WJ.c.GetIncludesShadersStore(PJ),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                YeJ: this._engine.YeJ,
                processCodeAfterIncludes: void 0
              }), xJ.isFragment = "fragment" === cJ, (0, nJ.k)(FJ, xJ, (JJ => FJ = JJ))), sJ += FJ + "\n")
            }
            if (sJ.length > 0)
              if ("!" === ZJ.charAt(0)) {
                ZJ = ZJ.substring(1);
                let JJ = "g";
                if ("!" === ZJ.charAt(0)) JJ = "", ZJ = ZJ.substring(1);
                else {
                  const cJ = PJ.exec(ZJ);
                  cJ && cJ.length >= 2 && (JJ = cJ[1], ZJ = ZJ.substring(JJ.length + 1))
                }
                JJ.indexOf("g") < 0 && (JJ += "g");
                const cJ = new RegExp(ZJ, JJ);
                let nJ = cJ.exec(eJ);
                for (; null !== nJ;) {
                  const {
                    index: JJ
                  } = nJ, ZJ = FJ(sJ, nJ);
                  eJ = eJ.substring(0, JJ) + ZJ + eJ.substring(JJ + nJ[0].length), cJ.lastIndex = JJ + ZJ.length, nJ = cJ.exec(eJ)
                }
              } else {
                const JJ = "#define " + ZJ;
                eJ = eJ.replace(JJ, "\n" + sJ + "\n" + JJ)
              }
          }
          return eJ
        }
      }
    }
    xJ._MaterialPluginClassToMainDefine = {}, xJ._MaterialPluginCounter = 0;

    function FJ(JJ, ZJ) {
      return JJ.replace(/\$(\d+)/g, ((JJ, cJ) => {
        const eJ = Number(cJ);
        return eJ < ZJ.length ? ZJ[eJ] : ""
      }))
    }
    var iJ = cJ(41968),
      hJ = cJ(38627);
    let SJ = (() => {
        var JJ;
        let ZJ, cJ, nJ, WJ, PJ = [],
          FJ = [],
          hJ = [],
          SJ = [],
          RJ = [],
          CJ = [],
          tJ = [],
          gJ = [];
        return JJ = class {
          isCompatible(JJ) {
            return 0 === JJ
          }
          _enable(JJ) {
            JJ && this._pluginManager._activatePlugin(this)
          }
          constructor(JJ, ZJ, cJ, sJ) {
            let nJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              WJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              iJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, eJ.i)(this, PJ, void 0), this.priority = ((0, eJ.i)(this, FJ), (0, eJ.i)(this, hJ, 500)), this.resolveIncludes = ((0, eJ.i)(this, SJ), (0, eJ.i)(this, RJ, !1)), this.registerForExtraEvents = ((0, eJ.i)(this, CJ), (0, eJ.i)(this, tJ, !1)), this.doNotSerialize = ((0, eJ.i)(this, gJ), !1), this._material = JJ, this.name = ZJ, this.priority = cJ, this.resolveIncludes = iJ, JJ.pluginManager || (JJ.pluginManager = new xJ(JJ), JJ.XM.add((() => {
              JJ.pluginManager = void 0
            }))), this._pluginDefineNames = sJ, this._pluginManager = JJ.pluginManager, nJ && this._pluginManager._addPlugin(this), WJ && this._enable(!0), this.markAllDefinesAsDirty = JJ._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(JJ, ZJ, cJ, eJ) {
            return !0
          }
          hardBindForSubMesh(JJ, ZJ, cJ, eJ) {}
          bindForSubMesh(JJ, ZJ, cJ, eJ) {}
          dispose(JJ) {}
          getCustomCode(JJ) {
            return null
          }
          collectDefines(JJ) {
            if (this._pluginDefineNames)
              for (const ZJ of Object.keys(this._pluginDefineNames)) {
                if ("_" === ZJ[0]) continue;
                const cJ = typeof this._pluginDefineNames[ZJ];
                JJ[ZJ] = {
                  type: "number" === cJ ? "number" : "string" === cJ ? "string" : "boolean" === cJ ? "boolean" : "object",
                  default: this._pluginDefineNames[ZJ]
                }
              }
          }
          prepareDefinesBeforeAttributes(JJ, ZJ, cJ) {}
          prepareDefines(JJ, ZJ, cJ) {}
          hasTexture(JJ) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(JJ) {}
          getActiveTextures(JJ) {}
          getAnimatables(JJ) {}
          addFallbacks(JJ, ZJ, cJ) {
            return cJ
          }
          getSamplers(JJ) {}
          getAttributes(JJ, ZJ, cJ) {}
          getUniformBuffersNames(JJ) {}
          getUniforms() {
            return {}
          }
          copyTo(JJ) {
            iJ.e.Clone((() => JJ), this)
          }
          serialize() {
            return iJ.e.Serialize(this)
          }
          parse(JJ, ZJ, cJ) {
            iJ.e.Parse((() => this), JJ, ZJ, cJ)
          }
        }, (() => {
          const xJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], nJ = [(0, sJ.I)()], WJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: JJ => "name" in JJ,
              get: JJ => JJ.name,
              set: (JJ, ZJ) => {
                JJ.name = ZJ
              }
            },
            metadata: xJ
          }, PJ, FJ), (0, eJ.h)(null, null, cJ, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: JJ => "priority" in JJ,
              get: JJ => JJ.priority,
              set: (JJ, ZJ) => {
                JJ.priority = ZJ
              }
            },
            metadata: xJ
          }, hJ, SJ), (0, eJ.h)(null, null, nJ, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: JJ => "resolveIncludes" in JJ,
              get: JJ => JJ.resolveIncludes,
              set: (JJ, ZJ) => {
                JJ.resolveIncludes = ZJ
              }
            },
            metadata: xJ
          }, RJ, CJ), (0, eJ.h)(null, null, WJ, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: JJ => "registerForExtraEvents" in JJ,
              get: JJ => JJ.registerForExtraEvents,
              set: (JJ, ZJ) => {
                JJ.registerForExtraEvents = ZJ
              }
            },
            metadata: xJ
          }, tJ, gJ), xJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xJ
          })
        })(), JJ
      })(),
      RJ = !1;

    function CJ() {
      RJ || (RJ = !0, (0, hJ.f)("BABYLON.MaterialPluginBase", SJ))
    }
  },
  42232: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(JJ) {
        JJ.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(JJ) {}
      bindForSubMesh(JJ, ZJ, cJ, eJ, sJ) {
        if (ZJ.prePassRenderer && ZJ.prePassRenderer.enabled && ZJ.prePassRenderer.currentRTisSceneRT && (-1 !== ZJ.prePassRenderer.getIndex(2) || -1 !== ZJ.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[cJ.uniqueId] || (this.previousWorldMatrices[cJ.uniqueId] = eJ.clone()), this.previousViewProjection || (this.previousViewProjection = ZJ.getTransformMatrix().clone(), this.currentViewProjection = ZJ.getTransformMatrix().clone());
          const sJ = ZJ.TC();
          this.currentViewProjection.updateFlag !== ZJ.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = sJ.frameId, this.previousViewProjection.yV(this.currentViewProjection), this.currentViewProjection.yV(ZJ.getTransformMatrix())) : this._lastUpdateFrameId !== sJ.frameId && (this._lastUpdateFrameId = sJ.frameId, this.previousViewProjection.yV(this.currentViewProjection)), JJ.setMatrix("previousWorld", this.previousWorldMatrices[cJ.uniqueId]), JJ.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[cJ.uniqueId] = eJ.clone()
        }
      }
    }
  },
  42349: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return class extends JJ {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    cJ.d(ZJ, {
      e: () => eJ
    })
  },
  42221: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      StandardMaterial: () => eJ.e
    });
    var eJ = cJ(42227);
    (0, eJ.d)()
  },
  42227: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => MJ,
      e: () => kJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(42058),
      WJ = cJ(42035),
      PJ = cJ(38702),
      xJ = cJ(42085),
      FJ = cJ(42232),
      iJ = cJ(42234),
      hJ = cJ(42062),
      SJ = cJ(42243),
      RJ = cJ(42237),
      CJ = cJ(42308),
      tJ = cJ(42302),
      gJ = cJ(42314),
      pJ = cJ(42323),
      qJ = cJ(42298),
      jJ = cJ(42334),
      IJ = cJ(42295),
      wJ = cJ(41968),
      LJ = cJ(42340),
      AJ = cJ(42345),
      bJ = cJ(42347),
      EJ = cJ(42349),
      HJ = cJ(42356),
      aJ = cJ(38627),
      vJ = cJ(41835);
    const zJ = {
      effect: null,
      subMesh: null
    };
    class QJ extends((0, EJ.e)((0, bJ.c)(RJ.c))) {}
    class VJ extends((0, iJ.h)(QJ)) {
      constructor(JJ) {
        super(JJ), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class GJ extends((0, HJ.d)(CJ.c)) {}
    let kJ = (() => {
        var JJ, ZJ, iJ, RJ, bJ, EJ, HJ, aJ, vJ, QJ, kJ, dJ, MJ, YJ, uJ, OJ, KJ, lJ, NJ, yJ, DJ, BJ, rJ, mJ, fJ, XJ, UJ, TJ, oJ, JZ, ZZ, cZ, eZ;
        let sZ, nZ, WZ, PZ, xZ, FZ, iZ, hZ, SZ, RZ, CZ, tZ, gZ, pZ, qZ, jZ, IZ, wZ, LZ, AZ, bZ, EZ, HZ, aZ, vZ, zZ, QZ, VZ, GZ, kZ, dZ, MZ, YZ, uZ, OZ, KZ, lZ, NZ, yZ, DZ, BZ, rZ, mZ, fZ, XZ, UZ, TZ, oZ, Jc, Zc, cc, ec, sc, nc, Wc, Pc, xc, Fc, ic, hc, Sc, Rc, Cc, tc, gc, pc, qc, jc, Ic, wc, Lc, Ac, bc, Ec = GJ,
          Hc = [],
          ac = [],
          vc = [],
          zc = [],
          Qc = [],
          Vc = [],
          Gc = [],
          kc = [],
          dc = [],
          Mc = [],
          Yc = [],
          uc = [],
          Oc = [],
          Kc = [],
          lc = [],
          Nc = [],
          yc = [],
          Dc = [],
          Bc = [],
          rc = [],
          mc = [],
          fc = [],
          Xc = [],
          Uc = [],
          Tc = [],
          oc = [],
          Je = [],
          Ze = [],
          ce = [],
          ee = [],
          se = [],
          ne = [],
          We = [],
          Pe = [],
          xe = [],
          Fe = [],
          ie = [],
          he = [],
          Se = [],
          Re = [],
          Ce = [],
          te = [],
          ge = [],
          pe = [],
          qe = [],
          je = [],
          Ie = [],
          we = [],
          Le = [],
          Ae = [],
          be = [],
          Ee = [],
          He = [],
          ae = [],
          ve = [],
          ze = [],
          Qe = [],
          Ve = [],
          Ge = [],
          ke = [],
          de = [],
          Me = [],
          Ye = [],
          ue = [],
          Oe = [],
          Ke = [],
          le = [],
          Ne = [],
          ye = [],
          De = [],
          Be = [],
          re = [],
          me = [],
          fe = [],
          Xe = [],
          Ue = [],
          Te = [],
          oe = [],
          Zs = [],
          cs = [],
          es = [],
          ss = [],
          ns = [],
          Ws = [],
          Ps = [],
          xs = [],
          Fs = [],
          is = [],
          hs = [],
          Ss = [],
          Rs = [],
          Cs = [],
          ts = [],
          gs = [],
          ps = [],
          qs = [],
          Is = [],
          ws = [],
          Ls = [],
          As = [],
          bs = [],
          Es = [],
          Hs = [],
          as = [],
          vs = [],
          zs = [],
          Qs = [],
          Vs = [],
          Gs = [],
          ks = [],
          ds = [],
          Ms = [],
          Ys = [],
          us = [],
          Os = [],
          Ks = [],
          ls = [],
          Ns = [],
          ys = [],
          Ds = [],
          Bs = [],
          rs = [],
          ms = [],
          fs = [],
          Xs = [],
          Us = [],
          Ts = [],
          os = [],
          Jn = [],
          Zn = [],
          cn = [],
          en = [],
          sn = [],
          nn = [],
          Wn = [],
          Pn = [],
          xn = [],
          Fn = [],
          hn = [],
          Sn = [],
          Rn = [],
          Cn = [],
          tn = [],
          gn = [],
          pn = [],
          qn = [];
        return JJ = class extends Ec {
          get diffuseTexture() {
            return (0, eJ.c)(this, ZJ, "f")
          }
          set diffuseTexture(JJ) {
            (0, eJ.e)(this, ZJ, JJ, "f")
          }
          get ambientTexture() {
            return (0, eJ.c)(this, iJ, "f")
          }
          set ambientTexture(JJ) {
            (0, eJ.e)(this, iJ, JJ, "f")
          }
          get opacityTexture() {
            return (0, eJ.c)(this, RJ, "f")
          }
          set opacityTexture(JJ) {
            (0, eJ.e)(this, RJ, JJ, "f")
          }
          get reflectionTexture() {
            return (0, eJ.c)(this, bJ, "f")
          }
          set reflectionTexture(JJ) {
            (0, eJ.e)(this, bJ, JJ, "f")
          }
          get emissiveTexture() {
            return (0, eJ.c)(this, EJ, "f")
          }
          set emissiveTexture(JJ) {
            (0, eJ.e)(this, EJ, JJ, "f")
          }
          get specularTexture() {
            return (0, eJ.c)(this, HJ, "f")
          }
          set specularTexture(JJ) {
            (0, eJ.e)(this, HJ, JJ, "f")
          }
          get bumpTexture() {
            return (0, eJ.c)(this, aJ, "f")
          }
          set bumpTexture(JJ) {
            (0, eJ.e)(this, aJ, JJ, "f")
          }
          get lightmapTexture() {
            return (0, eJ.c)(this, vJ, "f")
          }
          set lightmapTexture(JJ) {
            (0, eJ.e)(this, vJ, JJ, "f")
          }
          get refractionTexture() {
            return (0, eJ.c)(this, QJ, "f")
          }
          set refractionTexture(JJ) {
            (0, eJ.e)(this, QJ, JJ, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, eJ.c)(this, kJ, "f")
          }
          set useAlphaFromDiffuseTexture(JJ) {
            (0, eJ.e)(this, kJ, JJ, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, eJ.c)(this, dJ, "f")
          }
          set useEmissiveAsIllumination(JJ) {
            (0, eJ.e)(this, dJ, JJ, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, eJ.c)(this, MJ, "f")
          }
          set linkEmissiveWithDiffuse(JJ) {
            (0, eJ.e)(this, MJ, JJ, "f")
          }
          get useSpecularOverAlpha() {
            return (0, eJ.c)(this, YJ, "f")
          }
          set useSpecularOverAlpha(JJ) {
            (0, eJ.e)(this, YJ, JJ, "f")
          }
          get useReflectionOverAlpha() {
            return (0, eJ.c)(this, uJ, "f")
          }
          set useReflectionOverAlpha(JJ) {
            (0, eJ.e)(this, uJ, JJ, "f")
          }
          get disableLighting() {
            return (0, eJ.c)(this, OJ, "f")
          }
          set disableLighting(JJ) {
            (0, eJ.e)(this, OJ, JJ, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, eJ.c)(this, KJ, "f")
          }
          set useObjectSpaceNormalMap(JJ) {
            (0, eJ.e)(this, KJ, JJ, "f")
          }
          get useParallax() {
            return (0, eJ.c)(this, lJ, "f")
          }
          set useParallax(JJ) {
            (0, eJ.e)(this, lJ, JJ, "f")
          }
          get useParallaxOcclusion() {
            return (0, eJ.c)(this, NJ, "f")
          }
          set useParallaxOcclusion(JJ) {
            (0, eJ.e)(this, NJ, JJ, "f")
          }
          get roughness() {
            return (0, eJ.c)(this, yJ, "f")
          }
          set roughness(JJ) {
            (0, eJ.e)(this, yJ, JJ, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, eJ.c)(this, DJ, "f")
          }
          set useLightmapAsShadowmap(JJ) {
            (0, eJ.e)(this, DJ, JJ, "f")
          }
          get diffuseFresnelParameters() {
            return (0, eJ.c)(this, BJ, "f")
          }
          set diffuseFresnelParameters(JJ) {
            (0, eJ.e)(this, BJ, JJ, "f")
          }
          get opacityFresnelParameters() {
            return (0, eJ.c)(this, rJ, "f")
          }
          set opacityFresnelParameters(JJ) {
            (0, eJ.e)(this, rJ, JJ, "f")
          }
          get reflectionFresnelParameters() {
            return (0, eJ.c)(this, mJ, "f")
          }
          set reflectionFresnelParameters(JJ) {
            (0, eJ.e)(this, mJ, JJ, "f")
          }
          get refractionFresnelParameters() {
            return (0, eJ.c)(this, fJ, "f")
          }
          set refractionFresnelParameters(JJ) {
            (0, eJ.e)(this, fJ, JJ, "f")
          }
          get emissiveFresnelParameters() {
            return (0, eJ.c)(this, XJ, "f")
          }
          set emissiveFresnelParameters(JJ) {
            (0, eJ.e)(this, XJ, JJ, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, eJ.c)(this, UJ, "f")
          }
          set useReflectionFresnelFromSpecular(JJ) {
            (0, eJ.e)(this, UJ, JJ, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, eJ.c)(this, TJ, "f")
          }
          set useGlossinessFromSpecularMapAlpha(JJ) {
            (0, eJ.e)(this, TJ, JJ, "f")
          }
          get maxSimultaneousLights() {
            return (0, eJ.c)(this, oJ, "f")
          }
          set maxSimultaneousLights(JJ) {
            (0, eJ.e)(this, oJ, JJ, "f")
          }
          get invertNormalMapX() {
            return (0, eJ.c)(this, JZ, "f")
          }
          set invertNormalMapX(JJ) {
            (0, eJ.e)(this, JZ, JJ, "f")
          }
          get invertNormalMapY() {
            return (0, eJ.c)(this, ZZ, "f")
          }
          set invertNormalMapY(JJ) {
            (0, eJ.e)(this, ZZ, JJ, "f")
          }
          get twoSidedLighting() {
            return (0, eJ.c)(this, cZ, "f")
          }
          set twoSidedLighting(JJ) {
            (0, eJ.e)(this, cZ, JJ, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, eJ.c)(this, eZ, "f")
          }
          set applyDecalMapAfterDetailMap(JJ) {
            (0, eJ.e)(this, eZ, JJ, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(cJ, sJ) {
            super(cJ, sJ, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || JJ.ForceGLSL), this._diffuseTexture = (0, eJ.i)(this, Hc, null), ZJ.set(this, ((0, eJ.i)(this, ac), (0, eJ.i)(this, vc, void 0))), this._ambientTexture = ((0, eJ.i)(this, zc), (0, eJ.i)(this, Qc, null)), iJ.set(this, ((0, eJ.i)(this, Vc), (0, eJ.i)(this, Gc, void 0))), this._opacityTexture = ((0, eJ.i)(this, kc), (0, eJ.i)(this, dc, null)), RJ.set(this, ((0, eJ.i)(this, Mc), (0, eJ.i)(this, Yc, void 0))), this._reflectionTexture = ((0, eJ.i)(this, uc), (0, eJ.i)(this, Oc, null)), bJ.set(this, ((0, eJ.i)(this, Kc), (0, eJ.i)(this, lc, void 0))), this._emissiveTexture = ((0, eJ.i)(this, Nc), (0, eJ.i)(this, yc, null)), EJ.set(this, ((0, eJ.i)(this, Dc), (0, eJ.i)(this, Bc, void 0))), this._specularTexture = ((0, eJ.i)(this, rc), (0, eJ.i)(this, mc, null)), HJ.set(this, ((0, eJ.i)(this, fc), (0, eJ.i)(this, Xc, void 0))), this._bumpTexture = ((0, eJ.i)(this, Uc), (0, eJ.i)(this, Tc, null)), aJ.set(this, ((0, eJ.i)(this, oc), (0, eJ.i)(this, Je, void 0))), this._lightmapTexture = ((0, eJ.i)(this, Ze), (0, eJ.i)(this, ce, null)), vJ.set(this, ((0, eJ.i)(this, ee), (0, eJ.i)(this, se, void 0))), this._refractionTexture = ((0, eJ.i)(this, ne), (0, eJ.i)(this, We, null)), QJ.set(this, ((0, eJ.i)(this, Pe), (0, eJ.i)(this, xe, void 0))), this.ambientColor = ((0, eJ.i)(this, Fe), (0, eJ.i)(this, ie, new PJ.b(0, 0, 0))), this.diffuseColor = ((0, eJ.i)(this, he), (0, eJ.i)(this, Se, new PJ.b(1, 1, 1))), this.specularColor = ((0, eJ.i)(this, Re), (0, eJ.i)(this, Ce, new PJ.b(1, 1, 1))), this.emissiveColor = ((0, eJ.i)(this, te), (0, eJ.i)(this, ge, new PJ.b(0, 0, 0))), this.specularPower = ((0, eJ.i)(this, pe), (0, eJ.i)(this, qe, 64)), this._useAlphaFromDiffuseTexture = ((0, eJ.i)(this, je), (0, eJ.i)(this, Ie, !1)), kJ.set(this, ((0, eJ.i)(this, we), (0, eJ.i)(this, Le, void 0))), this._useEmissiveAsIllumination = ((0, eJ.i)(this, Ae), (0, eJ.i)(this, be, !1)), dJ.set(this, ((0, eJ.i)(this, Ee), (0, eJ.i)(this, He, void 0))), this._linkEmissiveWithDiffuse = ((0, eJ.i)(this, ae), (0, eJ.i)(this, ve, !1)), MJ.set(this, ((0, eJ.i)(this, ze), (0, eJ.i)(this, Qe, void 0))), this._useSpecularOverAlpha = ((0, eJ.i)(this, Ve), (0, eJ.i)(this, Ge, !1)), YJ.set(this, ((0, eJ.i)(this, ke), (0, eJ.i)(this, de, void 0))), this._useReflectionOverAlpha = ((0, eJ.i)(this, Me), (0, eJ.i)(this, Ye, !1)), uJ.set(this, ((0, eJ.i)(this, ue), (0, eJ.i)(this, Oe, void 0))), this._disableLighting = ((0, eJ.i)(this, Ke), (0, eJ.i)(this, le, !1)), OJ.set(this, ((0, eJ.i)(this, Ne), (0, eJ.i)(this, ye, void 0))), this._useObjectSpaceNormalMap = ((0, eJ.i)(this, De), (0, eJ.i)(this, Be, !1)), KJ.set(this, ((0, eJ.i)(this, re), (0, eJ.i)(this, me, void 0))), this._useParallax = ((0, eJ.i)(this, fe), (0, eJ.i)(this, Xe, !1)), lJ.set(this, ((0, eJ.i)(this, Ue), (0, eJ.i)(this, Te, void 0))), this._useParallaxOcclusion = ((0, eJ.i)(this, oe), (0, eJ.i)(this, Zs, !1)), NJ.set(this, ((0, eJ.i)(this, cs), (0, eJ.i)(this, es, void 0))), this.parallaxScaleBias = ((0, eJ.i)(this, ss), (0, eJ.i)(this, ns, .05)), this._roughness = ((0, eJ.i)(this, Ws), (0, eJ.i)(this, Ps, 0)), yJ.set(this, ((0, eJ.i)(this, xs), (0, eJ.i)(this, Fs, void 0))), this.indexOfRefraction = ((0, eJ.i)(this, is), (0, eJ.i)(this, hs, .98)), this.invertRefractionY = ((0, eJ.i)(this, Ss), (0, eJ.i)(this, Rs, !0)), this.alphaCutOff = ((0, eJ.i)(this, Cs), (0, eJ.i)(this, ts, .4)), this._useLightmapAsShadowmap = ((0, eJ.i)(this, gs), (0, eJ.i)(this, ps, !1)), DJ.set(this, ((0, eJ.i)(this, qs), (0, eJ.i)(this, Is, void 0))), this._diffuseFresnelParameters = ((0, eJ.i)(this, ws), (0, eJ.i)(this, Ls, void 0)), BJ.set(this, ((0, eJ.i)(this, As), (0, eJ.i)(this, bs, void 0))), this._opacityFresnelParameters = ((0, eJ.i)(this, Es), (0, eJ.i)(this, Hs, void 0)), rJ.set(this, ((0, eJ.i)(this, as), (0, eJ.i)(this, vs, void 0))), this._reflectionFresnelParameters = ((0, eJ.i)(this, zs), (0, eJ.i)(this, Qs, void 0)), mJ.set(this, ((0, eJ.i)(this, Vs), (0, eJ.i)(this, Gs, void 0))), this._refractionFresnelParameters = ((0, eJ.i)(this, ks), (0, eJ.i)(this, ds, void 0)), fJ.set(this, ((0, eJ.i)(this, Ms), (0, eJ.i)(this, Ys, void 0))), this._emissiveFresnelParameters = ((0, eJ.i)(this, us), (0, eJ.i)(this, Os, void 0)), XJ.set(this, ((0, eJ.i)(this, Ks), (0, eJ.i)(this, ls, void 0))), this._useReflectionFresnelFromSpecular = ((0, eJ.i)(this, Ns), (0, eJ.i)(this, ys, !1)), UJ.set(this, ((0, eJ.i)(this, Ds), (0, eJ.i)(this, Bs, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, eJ.i)(this, rs), (0, eJ.i)(this, ms, !1)), TJ.set(this, ((0, eJ.i)(this, fs), (0, eJ.i)(this, Xs, void 0))), this._maxSimultaneousLights = ((0, eJ.i)(this, Us), (0, eJ.i)(this, Ts, 4)), oJ.set(this, ((0, eJ.i)(this, os), (0, eJ.i)(this, Jn, void 0))), this._invertNormalMapX = ((0, eJ.i)(this, Zn), (0, eJ.i)(this, cn, !1)), JZ.set(this, ((0, eJ.i)(this, en), (0, eJ.i)(this, sn, void 0))), this._invertNormalMapY = ((0, eJ.i)(this, nn), (0, eJ.i)(this, Wn, !1)), ZZ.set(this, ((0, eJ.i)(this, Pn), (0, eJ.i)(this, xn, void 0))), this._twoSidedLighting = ((0, eJ.i)(this, Fn), (0, eJ.i)(this, hn, !1)), cZ.set(this, ((0, eJ.i)(this, Sn), (0, eJ.i)(this, Rn, void 0))), this._applyDecalMapAfterDetailMap = ((0, eJ.i)(this, Cn), (0, eJ.i)(this, tn, !1)), eZ.set(this, ((0, eJ.i)(this, gn), (0, eJ.i)(this, pn, void 0))), this._vertexPullingMetadata = ((0, eJ.i)(this, qn), null), this._renderTargets = new nJ.e(16), this._globalAmbientColor = new PJ.b(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new pJ.d(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new FJ.c, this.getRenderTargetTextures = () => (this._renderTargets.reset(), JJ.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), JJ.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(JJ.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(JJ.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === SJ.b.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== SJ.b.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(ZJ, cJ) {
            let eJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const sJ = cJ._drawWrapper;
            if (sJ.effect && this.isFrozen && sJ._wasPreviouslyReady && sJ._wasPreviouslyUsingInstances === eJ) return !0;
            cJ.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), cJ.materialDefines = new VJ(this._eventInfo.defineNames));
            const nJ = this.rM(),
              WJ = cJ.materialDefines;
            if (this._isReadyForSubMesh(cJ)) return !0;
            const PJ = nJ.TC();
            if (WJ._needNormals = (0, IJ.S)(nJ, ZJ, WJ, !0, this._maxSimultaneousLights, this._disableLighting), !(0, IJ.c)(nJ, ZJ, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, IJ.Z)(nJ, WJ);
            const iJ = this.needAlphaBlendingForMesh(ZJ) && this.rM().useOrderIndependentTransparency;
            if ((0, IJ.ab)(nJ, WJ, this.canRenderToMRT && !iJ), (0, IJ.$)(nJ, WJ, iJ), AJ.b.PrepareDefines(PJ.currentRenderPassId, ZJ, WJ), WJ._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, WJ._needUVs = !1;
              for (let JJ = 1; JJ <= 6; ++JJ) WJ["MAINUV" + JJ] = !1;
              if (nJ.texturesEnabled) {
                if (WJ.DIFFUSEDIRECTUV = 0, WJ.BUMPDIRECTUV = 0, WJ.AMBIENTDIRECTUV = 0, WJ.OPACITYDIRECTUV = 0, WJ.EMISSIVEDIRECTUV = 0, WJ.SPECULARDIRECTUV = 0, WJ.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && JJ.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, IJ.T)(this._diffuseTexture, WJ, "DIFFUSE")
                } else WJ.DIFFUSE = !1;
                if (this._ambientTexture && JJ.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, IJ.T)(this._ambientTexture, WJ, "AMBIENT")
                } else WJ.AMBIENT = !1;
                if (this._opacityTexture && JJ.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, IJ.T)(this._opacityTexture, WJ, "OPACITY"), WJ.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else WJ.OPACITY = !1;
                if (this._reflectionTexture && JJ.ReflectionTextureEnabled ? (WJ.ROUGHNESS = this._roughness > 0, WJ.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (WJ.ROUGHNESS = !1, WJ.REFLECTIONOVERALPHA = !1), !(0, IJ.R)(nJ, this._reflectionTexture, WJ)) return !1;
                if (this._emissiveTexture && JJ.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, IJ.T)(this._emissiveTexture, WJ, "EMISSIVE")
                } else WJ.EMISSIVE = !1;
                if (this._lightmapTexture && JJ.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, IJ.T)(this._lightmapTexture, WJ, "LIGHTMAP"), WJ.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, WJ.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else WJ.LIGHTMAP = !1;
                if (this._specularTexture && JJ.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, IJ.T)(this._specularTexture, WJ, "SPECULAR"), WJ.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else WJ.SPECULAR = !1;
                if (nJ.TC().getCaps().standardDerivatives && this._bumpTexture && JJ.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, IJ.T)(this._bumpTexture, WJ, "BUMP"), WJ.PARALLAX = this._useParallax, WJ.PARALLAX_RHS = nJ.useRightHandedSystem, WJ.PARALLAXOCCLUSION = this._useParallaxOcclusion, WJ.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else WJ.BUMP = !1, WJ.PARALLAX = !1, WJ.PARALLAX_RHS = !1, WJ.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && JJ.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  WJ._needUVs = !0, WJ.REFRACTION = !0, WJ.REFRACTIONMAP_3D = this._refractionTexture.isCube, WJ.RGBDREFRACTION = this._refractionTexture.isRGBD, WJ.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else WJ.REFRACTION = !1;
                WJ.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else WJ.DIFFUSE = !1, WJ.AMBIENT = !1, WJ.OPACITY = !1, WJ.REFLECTION = !1, WJ.EMISSIVE = !1, WJ.LIGHTMAP = !1, WJ.BUMP = !1, WJ.REFRACTION = !1;
              WJ.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), WJ.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, WJ.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, WJ.SPECULAROVERALPHA = this._useSpecularOverAlpha, WJ.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, WJ.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, WJ.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(ZJ), WJ.TEXTURE_REPETITION_MODE = PJ.version > 1 || PJ.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = WJ, this._eventInfo.subMesh = cJ, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (WJ._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(WJ), WJ.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, WJ.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (WJ._areFresnelDirty && (JJ.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (WJ.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, WJ.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, WJ.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, WJ.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, WJ.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, WJ.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, WJ._needNormals = !0, WJ.FRESNEL = !0) : WJ.FRESNEL = !1), WJ.AREALIGHTUSED || WJ.CLUSTLIGHT_BATCH)
              for (let JJ = 0; JJ < ZJ.lightSources.length; JJ++)
                if (!ZJ.lightSources[JJ]._isReady()) return !1;
            (0, IJ.W)(ZJ, nJ, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(ZJ), WJ, this._applyDecalMapAfterDetailMap, this._useVertexPulling, cJ.getRenderingMesh(), this._isVertexOutputInvariant), (0, IJ.P)(nJ, PJ, this, WJ, eJ, null, cJ.getRenderingMesh().hasThinInstances), this._eventInfo.defines = WJ, this._eventInfo.mesh = ZJ, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, IJ.N)(ZJ, WJ, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let SJ = !1;
            if (WJ.isDirty) {
              const eJ = WJ._areLightsDisposed;
              WJ.markAsProcessed();
              const sJ = new gJ.e;
              WJ.REFLECTION && sJ.addFallback(0, "REFLECTION"), WJ.SPECULAR && sJ.addFallback(0, "SPECULAR"), WJ.BUMP && sJ.addFallback(0, "BUMP"), WJ.PARALLAX && sJ.addFallback(1, "PARALLAX"), WJ.PARALLAX_RHS && sJ.addFallback(1, "PARALLAX_RHS"), WJ.PARALLAXOCCLUSION && sJ.addFallback(0, "PARALLAXOCCLUSION"), WJ.SPECULAROVERALPHA && sJ.addFallback(0, "SPECULAROVERALPHA"), WJ.FOG && sJ.addFallback(1, "FOG"), WJ.POINTSIZE && sJ.addFallback(0, "POINTSIZE"), WJ.LOGARITHMICDEPTH && sJ.addFallback(0, "LOGARITHMICDEPTH"), (0, IJ.z)(WJ, sJ, this._maxSimultaneousLights), WJ.SPECULARTERM && sJ.addFallback(0, "SPECULARTERM"), WJ.DIFFUSEFRESNEL && sJ.addFallback(1, "DIFFUSEFRESNEL"), WJ.OPACITYFRESNEL && sJ.addFallback(2, "OPACITYFRESNEL"), WJ.REFLECTIONFRESNEL && sJ.addFallback(3, "REFLECTIONFRESNEL"), WJ.EMISSIVEFRESNEL && sJ.addFallback(4, "EMISSIVEFRESNEL"), WJ.FRESNEL && sJ.addFallback(4, "FRESNEL"), WJ.MULTIVIEW && sJ.addFallback(0, "MULTIVIEW");
              const iJ = [xJ.j.PositionKind];
              WJ.NORMAL && iJ.push(xJ.j.NormalKind), WJ.TANGENT && iJ.push(xJ.j.TangentKind);
              for (let JJ = 1; JJ <= 6; ++JJ) WJ["UV" + JJ] && iJ.push(`uv${1===JJ?"":JJ}`);
              WJ.VERTEXCOLOR && iJ.push(xJ.j.ColorKind), (0, IJ.B)(iJ, ZJ, WJ, sJ), (0, IJ.F)(iJ, WJ), (0, IJ.H)(iJ, ZJ, WJ), (0, IJ.A)(iJ, ZJ, WJ);
              let RJ = "default";
              const CJ = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                tJ = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, IJ.gb)(CJ, tJ, !1);
              const pJ = ["Material", "Scene", "Mesh"],
                wJ = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: WJ.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = sJ, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = WJ, this._eventInfo.uniforms = CJ, this._eventInfo.attributes = iJ, this._eventInfo.samplers = tJ, this._eventInfo.uniformBuffersNames = pJ, this._eventInfo.customCode = void 0, this._eventInfo.mesh = ZJ, this._eventInfo.indexParameters = wJ, this._callbackPluginEventGeneric(128, this._eventInfo), AJ.b.AddUniformsAndSamplers(CJ, tJ), FJ.c.AddUniforms(CJ), FJ.c.AddSamplers(tJ), hJ.e && (hJ.e.PrepareUniforms(CJ, WJ), hJ.e.PrepareSamplers(tJ, WJ)), (0, IJ.hb)({
                  uniformsNames: CJ,
                  uniformBuffersNames: pJ,
                  samplers: tJ,
                  defines: WJ,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, qJ.c)(CJ), this._useVertexPulling) {
                const JJ = cJ.getRenderingMesh(),
                  ZJ = JJ?.geometry;
                ZJ && (this._vertexPullingMetadata = (0, jJ.f)(ZJ), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((JJ, ZJ) => {
                  CJ.push(`vp_${ZJ}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const LJ = {};
              this.customShaderNameResolve && (RJ = this.customShaderNameResolve(RJ, CJ, pJ, tJ, WJ, iJ, LJ));
              const bJ = WJ.toString(),
                EJ = cJ.effect,
                HJ = nJ.TC().createEffect(RJ, {
                  attributes: iJ,
                  uniformsNames: CJ,
                  uniformBuffersNames: pJ,
                  samplers: tJ,
                  defines: bJ,
                  fallbacks: sJ,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: wJ,
                  processFinalCode: LJ.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: WJ.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: JJ._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, PJ);
              if (this._eventInfo.customCode = void 0, HJ)
                if (this._onEffectCreatedObservable && (zJ.effect = HJ, zJ.subMesh = cJ, this._onEffectCreatedObservable.notifyObservers(zJ)), this.allowShaderHotSwapping && EJ && !HJ.isReady()) {
                  if (WJ.markAsUnprocessed(), SJ = this.isFrozen, eJ) return WJ._areLightsDisposed = !0, !1
                } else nJ.resetCachedMaterial(), cJ.setEffect(HJ, WJ, this._materialContext)
            }
            return !(!cJ.effect || !cJ.effect.isReady()) && (WJ._renderId = nJ.getRenderId(), sJ._wasPreviouslyReady = !SJ, sJ._wasPreviouslyUsingInstances = eJ, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const JJ = this._uniformBuffer;
            JJ.addUniform("diffuseLeftColor", 4), JJ.addUniform("diffuseRightColor", 4), JJ.addUniform("opacityParts", 4), JJ.addUniform("reflectionLeftColor", 4), JJ.addUniform("reflectionRightColor", 4), JJ.addUniform("refractionLeftColor", 4), JJ.addUniform("refractionRightColor", 4), JJ.addUniform("emissiveLeftColor", 4), JJ.addUniform("emissiveRightColor", 4), JJ.addUniform("vDiffuseInfos", 2), JJ.addUniform("vAmbientInfos", 2), JJ.addUniform("vOpacityInfos", 2), JJ.addUniform("vEmissiveInfos", 2), JJ.addUniform("vLightmapInfos", 2), JJ.addUniform("vSpecularInfos", 2), JJ.addUniform("vBumpInfos", 3), JJ.addUniform("diffuseMatrix", 16), JJ.addUniform("ambientMatrix", 16), JJ.addUniform("opacityMatrix", 16), JJ.addUniform("emissiveMatrix", 16), JJ.addUniform("lightmapMatrix", 16), JJ.addUniform("specularMatrix", 16), JJ.addUniform("bumpMatrix", 16), JJ.addUniform("vTangentSpaceParams", 2), JJ.addUniform("pointSize", 1), JJ.addUniform("alphaCutOff", 1), JJ.addUniform("refractionMatrix", 16), JJ.addUniform("vRefractionInfos", 4), JJ.addUniform("vRefractionPosition", 3), JJ.addUniform("vRefractionSize", 3), JJ.addUniform("vSpecularColor", 4), JJ.addUniform("vEmissiveColor", 3), JJ.addUniform("vDiffuseColor", 4), JJ.addUniform("vAmbientColor", 3), JJ.addUniform("cameraInfo", 4), JJ.addUniform("vTextureRepetitionHexTilingParams", 4), (0, IJ.db)(JJ, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(ZJ, cJ, eJ) {
            const sJ = this.rM(),
              nJ = eJ.materialDefines;
            if (!nJ) return;
            const xJ = eJ.effect;
            if (!xJ) return;
            this._activeEffect = xJ, cJ.getMeshUniformBuffer().bindToEffect(xJ, "Mesh"), cJ.transferToEffect(ZJ), this._uniformBuffer.bindToEffect(xJ, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, sJ, cJ, ZJ, this.isFrozen), AJ.b.Bind(sJ.TC().currentRenderPassId, this._activeEffect, cJ, ZJ, this);
            const FJ = sJ.activeCamera;
            FJ ? this._uniformBuffer.updateFloat4("cameraInfo", FJ.minZ, FJ.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const iJ = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", iJ[0], iJ[1], iJ[2], iJ[3]), this._eventInfo.subMesh = eJ, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), nJ.OBJECTSPACE_NORMALMAP && (ZJ.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const hJ = this._mustRebind(sJ, xJ, eJ, cJ.visibility),
              SJ = sJ.TC()._features.needToAlwaysBindUniformBuffers;
            (0, IJ.f)(cJ, xJ), this._vertexPullingMetadata && (0, jJ.d)(xJ, this._vertexPullingMetadata);
            const RJ = this._uniformBuffer;
            if (hJ) {
              if (this.bindViewProjection(xJ), !RJ.useUbo || !this.isFrozen || !RJ.isSync || eJ._drawWrapper._forceRebindOnNextCall) {
                if (JJ.FresnelEnabled && nJ.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (RJ.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), RJ.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const JJ = PJ.k.Color3[0];
                    JJ.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), RJ.updateColor4("opacityParts", JJ, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (RJ.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), RJ.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (RJ.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), RJ.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (RJ.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), RJ.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (nJ.ALPHATEST && RJ.updateFloat("alphaCutOff", this.alphaCutOff), sJ.texturesEnabled && (this._diffuseTexture && JJ.DiffuseTextureEnabled && (RJ.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, IJ.v)(this._diffuseTexture, RJ, "diffuse")), this._ambientTexture && JJ.AmbientTextureEnabled && (RJ.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, IJ.v)(this._ambientTexture, RJ, "ambient")), this._opacityTexture && JJ.OpacityTextureEnabled && (RJ.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, IJ.v)(this._opacityTexture, RJ, "opacity")), (0, IJ.l)(sJ, nJ, RJ, PJ.b.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && JJ.ReflectionTextureEnabled || RJ.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && JJ.EmissiveTextureEnabled && (RJ.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, IJ.v)(this._emissiveTexture, RJ, "emissive")), this._lightmapTexture && JJ.LightmapTextureEnabled && (RJ.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, IJ.v)(this._lightmapTexture, RJ, "lightmap")), this._specularTexture && JJ.SpecularTextureEnabled && (RJ.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, IJ.v)(this._specularTexture, RJ, "specular")), this._bumpTexture && sJ.TC().getCaps().standardDerivatives && JJ.BumpTextureEnabled && (RJ.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, IJ.v)(this._bumpTexture, RJ, "bump"), sJ._mirroredCameraPosition ? RJ.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : RJ.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && JJ.RefractionTextureEnabled)) {
                  let JJ = 1;
                  if (this._refractionTexture.isCube || (RJ.pJJ("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (JJ = this._refractionTexture.depth)), RJ.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, JJ, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const JJ = this._refractionTexture;
                    RJ.updateVector3("vRefractionPosition", JJ.boundingBoxPosition), RJ.updateVector3("vRefractionSize", JJ.boundingBoxSize)
                  }
                }
                this.pointsCloud && RJ.updateFloat("pointSize", this.pointSize), RJ.updateColor4("vSpecularColor", this.specularColor, this.specularPower), RJ.updateColor3("vEmissiveColor", JJ.EmissiveTextureEnabled ? this.emissiveColor : PJ.b.BlackReadOnly), RJ.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), sJ.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), RJ.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              sJ.texturesEnabled && (this._diffuseTexture && JJ.DiffuseTextureEnabled && xJ.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && JJ.AmbientTextureEnabled && xJ.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && JJ.OpacityTextureEnabled && xJ.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && JJ.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? xJ.setTexture("reflectionCubeSampler", this._reflectionTexture) : xJ.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && JJ.EmissiveTextureEnabled && xJ.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && JJ.LightmapTextureEnabled && xJ.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && JJ.SpecularTextureEnabled && xJ.setTexture("specularSampler", this._specularTexture), this._bumpTexture && sJ.TC().getCaps().standardDerivatives && JJ.BumpTextureEnabled && xJ.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && JJ.RefractionTextureEnabled && (this._refractionTexture.isCube ? xJ.setTexture("refractionCubeSampler", this._refractionTexture) : xJ.setTexture("refraction2DSampler", this._refractionTexture))), this.rM().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(cJ) && this.rM().depthPeelingRenderer.bind(xJ), this._eventInfo.subMesh = eJ, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, qJ.g)(xJ, this, sJ), this.bindEyePosition(xJ)
            } else SJ && (this._needToBindSceneUbo = !0);
            !hJ && this.isFrozen && !SJ || !sJ.lightsEnabled || this._disableLighting || (0, IJ.p)(sJ, cJ, xJ, nJ, this._maxSimultaneousLights), !hJ && this.isFrozen || ((sJ.fogEnabled && cJ.applyFog && sJ.fogMode !== WJ.h.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || cJ.receiveShadows || nJ.PREPASS || nJ.CLUSTLIGHT_BATCH) && this.bindView(xJ), (0, IJ.h)(sJ, cJ, xJ), nJ.NUM_MORPH_INFLUENCERS && (0, IJ.t)(cJ, xJ), nJ.BAKED_VERTEX_ANIMATION_TEXTURE && cJ.bakedVertexAnimationManager?.bind(xJ, nJ.INSTANCES), this.useLogarithmicDepth && (0, IJ.s)(nJ, xJ, sJ), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(cJ, this._activeEffect, eJ), RJ.update()
          }
          _canBindRunFollower(ZJ, cJ, eJ, sJ, nJ) {
            const WJ = ZJ.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === JJ.prototype.isReadyForSubMesh && this.bindForSubMesh === JJ.prototype.bindForSubMesh && this._mustRebind === CJ.c.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !cJ._features.needToAlwaysBindUniformBuffers && !(WJ && WJ.enabled && WJ.currentRTisSceneRT) && !AJ.b._Configurations[cJ.currentRenderPassId] && !sJ.materialDefines?.OBJECTSPACE_NORMALMAP && !eJ.skeleton && !nJ._bonesComputationForcedToCPU
          }
          _bindRunFollower(JJ, ZJ, cJ, eJ) {
            this._activeEffect = eJ, ZJ.getMeshUniformBuffer().bindToEffect(eJ, "Mesh"), ZJ.transferToEffect(JJ);
            const sJ = this._uniformBuffer;
            sJ.bindToEffect(eJ, "Material");
            const nJ = this._scene.activeCamera;
            nJ ? sJ.updateFloat4("cameraInfo", nJ.minZ, nJ.maxZ, 0, 0) : sJ.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const WJ = this.textureRepetitionHexTilingParams;
            sJ.updateFloat4("vTextureRepetitionHexTilingParams", WJ[0], WJ[1], WJ[2], WJ[3]), this._afterBind(ZJ, eJ, cJ), sJ.update()
          }
          getAnimatables() {
            const JJ = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && JJ.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && JJ.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && JJ.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && JJ.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && JJ.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && JJ.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && JJ.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && JJ.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && JJ.push(this._refractionTexture), JJ
          }
          getActiveTextures() {
            const JJ = super.getActiveTextures();
            return this._diffuseTexture && JJ.push(this._diffuseTexture), this._ambientTexture && JJ.push(this._ambientTexture), this._opacityTexture && JJ.push(this._opacityTexture), this._reflectionTexture && JJ.push(this._reflectionTexture), this._emissiveTexture && JJ.push(this._emissiveTexture), this._specularTexture && JJ.push(this._specularTexture), this._bumpTexture && JJ.push(this._bumpTexture), this._lightmapTexture && JJ.push(this._lightmapTexture), this._refractionTexture && JJ.push(this._refractionTexture), JJ
          }
          hasTexture(JJ) {
            return !!super.hasTexture(JJ) || (this._diffuseTexture === JJ || (this._ambientTexture === JJ || (this._opacityTexture === JJ || (this._reflectionTexture === JJ || (this._emissiveTexture === JJ || (this._specularTexture === JJ || (this._bumpTexture === JJ || (this._lightmapTexture === JJ || this._refractionTexture === JJ))))))))
          }
          dispose(JJ, ZJ) {
            ZJ && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(JJ, ZJ)
          }
          clone(ZJ) {
            let cJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const sJ = wJ.e.Clone((() => new JJ(ZJ, this.rM())), this, {
              cloneTexturesOnlyOnce: cJ
            });
            return sJ.name = ZJ, sJ.id = ZJ, this.stencil.copyTo(sJ.stencil), this._clonePlugins(sJ, eJ), sJ
          }
          static Parse(ZJ, cJ, eJ) {
            const sJ = wJ.e.Parse((() => new JJ(ZJ.name, cJ)), ZJ, cJ, eJ);
            return ZJ.stencil && sJ.stencil.parse(ZJ.stencil, cJ, eJ), SJ.b._ParsePlugins(ZJ, sJ, cJ, eJ), sJ
          }
          static get DiffuseTextureEnabled() {
            return tJ.e.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(JJ) {
            tJ.e.DiffuseTextureEnabled = JJ
          }
          static get DetailTextureEnabled() {
            return tJ.e.DetailTextureEnabled
          }
          static set DetailTextureEnabled(JJ) {
            tJ.e.DetailTextureEnabled = JJ
          }
          static get AmbientTextureEnabled() {
            return tJ.e.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(JJ) {
            tJ.e.AmbientTextureEnabled = JJ
          }
          static get OpacityTextureEnabled() {
            return tJ.e.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(JJ) {
            tJ.e.OpacityTextureEnabled = JJ
          }
          static get ReflectionTextureEnabled() {
            return tJ.e.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(JJ) {
            tJ.e.ReflectionTextureEnabled = JJ
          }
          static get EmissiveTextureEnabled() {
            return tJ.e.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(JJ) {
            tJ.e.EmissiveTextureEnabled = JJ
          }
          static get SpecularTextureEnabled() {
            return tJ.e.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(JJ) {
            tJ.e.SpecularTextureEnabled = JJ
          }
          static get BumpTextureEnabled() {
            return tJ.e.BumpTextureEnabled
          }
          static set BumpTextureEnabled(JJ) {
            tJ.e.BumpTextureEnabled = JJ
          }
          static get LightmapTextureEnabled() {
            return tJ.e.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(JJ) {
            tJ.e.LightmapTextureEnabled = JJ
          }
          static get RefractionTextureEnabled() {
            return tJ.e.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(JJ) {
            tJ.e.RefractionTextureEnabled = JJ
          }
          static get ColorGradingTextureEnabled() {
            return tJ.e.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(JJ) {
            tJ.e.ColorGradingTextureEnabled = JJ
          }
          static get FresnelEnabled() {
            return tJ.e.FresnelEnabled
          }
          static set FresnelEnabled(JJ) {
            tJ.e.FresnelEnabled = JJ
          }
        }, ZJ = new WeakMap, iJ = new WeakMap, RJ = new WeakMap, bJ = new WeakMap, EJ = new WeakMap, HJ = new WeakMap, aJ = new WeakMap, vJ = new WeakMap, QJ = new WeakMap, kJ = new WeakMap, dJ = new WeakMap, MJ = new WeakMap, YJ = new WeakMap, uJ = new WeakMap, OJ = new WeakMap, KJ = new WeakMap, lJ = new WeakMap, NJ = new WeakMap, yJ = new WeakMap, DJ = new WeakMap, BJ = new WeakMap, rJ = new WeakMap, mJ = new WeakMap, fJ = new WeakMap, XJ = new WeakMap, UJ = new WeakMap, TJ = new WeakMap, oJ = new WeakMap, JZ = new WeakMap, ZZ = new WeakMap, cZ = new WeakMap, eZ = new WeakMap, (() => {
          const ZJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ec[Symbol.metadata] ?? null) : void 0;
          sZ = [(0, sJ.A)("diffuseTexture")], nZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], WZ = [(0, sJ.A)("ambientTexture")], PZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], xZ = [(0, sJ.A)("opacityTexture")], FZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], iZ = [(0, sJ.A)("reflectionTexture")], hZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], SZ = [(0, sJ.A)("emissiveTexture")], RZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], CZ = [(0, sJ.A)("specularTexture")], tZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], gZ = [(0, sJ.A)("bumpTexture")], pZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], qZ = [(0, sJ.A)("lightmapTexture")], jZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], IZ = [(0, sJ.A)("refractionTexture")], wZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], LZ = [(0, sJ.l)("ambient")], AZ = [(0, sJ.l)("diffuse")], bZ = [(0, sJ.l)("specular")], EZ = [(0, sJ.l)("emissive")], HZ = [(0, sJ.I)()], aZ = [(0, sJ.I)("useAlphaFromDiffuseTexture")], vZ = [() => ({
            init(JJ) {
              return void 0 === JJ && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = JJ), JJ
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(JJ) {
              this._useAlphaFromDiffuseTexture = JJ
            }
          })], zZ = [(0, sJ.I)("useEmissiveAsIllumination")], QZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], VZ = [(0, sJ.I)("linkEmissiveWithDiffuse")], GZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], kZ = [(0, sJ.I)("useSpecularOverAlpha")], dZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], MZ = [(0, sJ.I)("useReflectionOverAlpha")], YZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], uZ = [(0, sJ.I)("disableLighting")], OZ = [(0, sJ.f)("_markAllSubMeshesAsLightsDirty")], KZ = [(0, sJ.I)("useObjectSpaceNormalMap")], lZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], NZ = [(0, sJ.I)("useParallax")], yZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], DZ = [(0, sJ.I)("useParallaxOcclusion")], BZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], rZ = [(0, sJ.I)()], mZ = [(0, sJ.I)("roughness")], fZ = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], XZ = [(0, sJ.I)()], UZ = [(0, sJ.I)()], TZ = [(0, sJ.I)()], oZ = [(0, sJ.I)("useLightmapAsShadowmap")], Jc = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], Zc = [(0, sJ.p)("diffuseFresnelParameters")], cc = [(0, sJ.f)("_markAllSubMeshesAsFresnelDirty")], ec = [(0, sJ.p)("opacityFresnelParameters")], sc = [(0, sJ.f)("_markAllSubMeshesAsFresnelAndMiscDirty")], nc = [(0, sJ.p)("reflectionFresnelParameters")], Wc = [(0, sJ.f)("_markAllSubMeshesAsFresnelDirty")], Pc = [(0, sJ.p)("refractionFresnelParameters")], xc = [(0, sJ.f)("_markAllSubMeshesAsFresnelDirty")], Fc = [(0, sJ.p)("emissiveFresnelParameters")], ic = [(0, sJ.f)("_markAllSubMeshesAsFresnelDirty")], hc = [(0, sJ.I)("useReflectionFresnelFromSpecular")], Sc = [(0, sJ.f)("_markAllSubMeshesAsFresnelDirty")], Rc = [(0, sJ.I)("useGlossinessFromSpecularMapAlpha")], Cc = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], tc = [(0, sJ.I)("maxSimultaneousLights")], gc = [(0, sJ.f)("_markAllSubMeshesAsLightsDirty")], pc = [(0, sJ.I)("invertNormalMapX")], qc = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], jc = [(0, sJ.I)("invertNormalMapY")], Ic = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], wc = [(0, sJ.I)("twoSidedLighting")], Lc = [(0, sJ.f)("_markAllSubMeshesAsTexturesDirty")], Ac = [(0, sJ.I)("applyDecalMapAfterDetailMap")], bc = [(0, sJ.f)("_markAllSubMeshesAsMiscDirty")], (0, eJ.h)(JJ, null, nZ, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "diffuseTexture" in JJ,
              get: JJ => JJ.diffuseTexture,
              set: (JJ, ZJ) => {
                JJ.diffuseTexture = ZJ
              }
            },
            metadata: ZJ
          }, vc, zc), (0, eJ.h)(JJ, null, PZ, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "ambientTexture" in JJ,
              get: JJ => JJ.ambientTexture,
              set: (JJ, ZJ) => {
                JJ.ambientTexture = ZJ
              }
            },
            metadata: ZJ
          }, Gc, kc), (0, eJ.h)(JJ, null, FZ, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "opacityTexture" in JJ,
              get: JJ => JJ.opacityTexture,
              set: (JJ, ZJ) => {
                JJ.opacityTexture = ZJ
              }
            },
            metadata: ZJ
          }, Yc, uc), (0, eJ.h)(JJ, null, hZ, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "reflectionTexture" in JJ,
              get: JJ => JJ.reflectionTexture,
              set: (JJ, ZJ) => {
                JJ.reflectionTexture = ZJ
              }
            },
            metadata: ZJ
          }, lc, Nc), (0, eJ.h)(JJ, null, RZ, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "emissiveTexture" in JJ,
              get: JJ => JJ.emissiveTexture,
              set: (JJ, ZJ) => {
                JJ.emissiveTexture = ZJ
              }
            },
            metadata: ZJ
          }, Bc, rc), (0, eJ.h)(JJ, null, tZ, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "specularTexture" in JJ,
              get: JJ => JJ.specularTexture,
              set: (JJ, ZJ) => {
                JJ.specularTexture = ZJ
              }
            },
            metadata: ZJ
          }, Xc, Uc), (0, eJ.h)(JJ, null, pZ, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "bumpTexture" in JJ,
              get: JJ => JJ.bumpTexture,
              set: (JJ, ZJ) => {
                JJ.bumpTexture = ZJ
              }
            },
            metadata: ZJ
          }, Je, Ze), (0, eJ.h)(JJ, null, jZ, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "lightmapTexture" in JJ,
              get: JJ => JJ.lightmapTexture,
              set: (JJ, ZJ) => {
                JJ.lightmapTexture = ZJ
              }
            },
            metadata: ZJ
          }, se, ne), (0, eJ.h)(JJ, null, wZ, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "refractionTexture" in JJ,
              get: JJ => JJ.refractionTexture,
              set: (JJ, ZJ) => {
                JJ.refractionTexture = ZJ
              }
            },
            metadata: ZJ
          }, xe, Fe), (0, eJ.h)(JJ, null, vZ, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useAlphaFromDiffuseTexture" in JJ,
              get: JJ => JJ.useAlphaFromDiffuseTexture,
              set: (JJ, ZJ) => {
                JJ.useAlphaFromDiffuseTexture = ZJ
              }
            },
            metadata: ZJ
          }, Le, Ae), (0, eJ.h)(JJ, null, QZ, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useEmissiveAsIllumination" in JJ,
              get: JJ => JJ.useEmissiveAsIllumination,
              set: (JJ, ZJ) => {
                JJ.useEmissiveAsIllumination = ZJ
              }
            },
            metadata: ZJ
          }, He, ae), (0, eJ.h)(JJ, null, GZ, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: JJ => "linkEmissiveWithDiffuse" in JJ,
              get: JJ => JJ.linkEmissiveWithDiffuse,
              set: (JJ, ZJ) => {
                JJ.linkEmissiveWithDiffuse = ZJ
              }
            },
            metadata: ZJ
          }, Qe, Ve), (0, eJ.h)(JJ, null, dZ, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useSpecularOverAlpha" in JJ,
              get: JJ => JJ.useSpecularOverAlpha,
              set: (JJ, ZJ) => {
                JJ.useSpecularOverAlpha = ZJ
              }
            },
            metadata: ZJ
          }, de, Me), (0, eJ.h)(JJ, null, YZ, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useReflectionOverAlpha" in JJ,
              get: JJ => JJ.useReflectionOverAlpha,
              set: (JJ, ZJ) => {
                JJ.useReflectionOverAlpha = ZJ
              }
            },
            metadata: ZJ
          }, Oe, Ke), (0, eJ.h)(JJ, null, OZ, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: JJ => "disableLighting" in JJ,
              get: JJ => JJ.disableLighting,
              set: (JJ, ZJ) => {
                JJ.disableLighting = ZJ
              }
            },
            metadata: ZJ
          }, ye, De), (0, eJ.h)(JJ, null, lZ, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useObjectSpaceNormalMap" in JJ,
              get: JJ => JJ.useObjectSpaceNormalMap,
              set: (JJ, ZJ) => {
                JJ.useObjectSpaceNormalMap = ZJ
              }
            },
            metadata: ZJ
          }, me, fe), (0, eJ.h)(JJ, null, yZ, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useParallax" in JJ,
              get: JJ => JJ.useParallax,
              set: (JJ, ZJ) => {
                JJ.useParallax = ZJ
              }
            },
            metadata: ZJ
          }, Te, oe), (0, eJ.h)(JJ, null, BZ, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useParallaxOcclusion" in JJ,
              get: JJ => JJ.useParallaxOcclusion,
              set: (JJ, ZJ) => {
                JJ.useParallaxOcclusion = ZJ
              }
            },
            metadata: ZJ
          }, es, ss), (0, eJ.h)(JJ, null, fZ, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: JJ => "roughness" in JJ,
              get: JJ => JJ.roughness,
              set: (JJ, ZJ) => {
                JJ.roughness = ZJ
              }
            },
            metadata: ZJ
          }, Fs, is), (0, eJ.h)(JJ, null, Jc, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useLightmapAsShadowmap" in JJ,
              get: JJ => JJ.useLightmapAsShadowmap,
              set: (JJ, ZJ) => {
                JJ.useLightmapAsShadowmap = ZJ
              }
            },
            metadata: ZJ
          }, Is, ws), (0, eJ.h)(JJ, null, cc, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: JJ => "diffuseFresnelParameters" in JJ,
              get: JJ => JJ.diffuseFresnelParameters,
              set: (JJ, ZJ) => {
                JJ.diffuseFresnelParameters = ZJ
              }
            },
            metadata: ZJ
          }, bs, Es), (0, eJ.h)(JJ, null, sc, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: JJ => "opacityFresnelParameters" in JJ,
              get: JJ => JJ.opacityFresnelParameters,
              set: (JJ, ZJ) => {
                JJ.opacityFresnelParameters = ZJ
              }
            },
            metadata: ZJ
          }, vs, zs), (0, eJ.h)(JJ, null, Wc, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: JJ => "reflectionFresnelParameters" in JJ,
              get: JJ => JJ.reflectionFresnelParameters,
              set: (JJ, ZJ) => {
                JJ.reflectionFresnelParameters = ZJ
              }
            },
            metadata: ZJ
          }, Gs, ks), (0, eJ.h)(JJ, null, xc, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: JJ => "refractionFresnelParameters" in JJ,
              get: JJ => JJ.refractionFresnelParameters,
              set: (JJ, ZJ) => {
                JJ.refractionFresnelParameters = ZJ
              }
            },
            metadata: ZJ
          }, Ys, us), (0, eJ.h)(JJ, null, ic, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: JJ => "emissiveFresnelParameters" in JJ,
              get: JJ => JJ.emissiveFresnelParameters,
              set: (JJ, ZJ) => {
                JJ.emissiveFresnelParameters = ZJ
              }
            },
            metadata: ZJ
          }, ls, Ns), (0, eJ.h)(JJ, null, Sc, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useReflectionFresnelFromSpecular" in JJ,
              get: JJ => JJ.useReflectionFresnelFromSpecular,
              set: (JJ, ZJ) => {
                JJ.useReflectionFresnelFromSpecular = ZJ
              }
            },
            metadata: ZJ
          }, Bs, rs), (0, eJ.h)(JJ, null, Cc, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useGlossinessFromSpecularMapAlpha" in JJ,
              get: JJ => JJ.useGlossinessFromSpecularMapAlpha,
              set: (JJ, ZJ) => {
                JJ.useGlossinessFromSpecularMapAlpha = ZJ
              }
            },
            metadata: ZJ
          }, Xs, Us), (0, eJ.h)(JJ, null, gc, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: JJ => "maxSimultaneousLights" in JJ,
              get: JJ => JJ.maxSimultaneousLights,
              set: (JJ, ZJ) => {
                JJ.maxSimultaneousLights = ZJ
              }
            },
            metadata: ZJ
          }, Jn, Zn), (0, eJ.h)(JJ, null, qc, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: JJ => "invertNormalMapX" in JJ,
              get: JJ => JJ.invertNormalMapX,
              set: (JJ, ZJ) => {
                JJ.invertNormalMapX = ZJ
              }
            },
            metadata: ZJ
          }, sn, nn), (0, eJ.h)(JJ, null, Ic, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: JJ => "invertNormalMapY" in JJ,
              get: JJ => JJ.invertNormalMapY,
              set: (JJ, ZJ) => {
                JJ.invertNormalMapY = ZJ
              }
            },
            metadata: ZJ
          }, xn, Fn), (0, eJ.h)(JJ, null, Lc, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: JJ => "twoSidedLighting" in JJ,
              get: JJ => JJ.twoSidedLighting,
              set: (JJ, ZJ) => {
                JJ.twoSidedLighting = ZJ
              }
            },
            metadata: ZJ
          }, Rn, Cn), (0, eJ.h)(JJ, null, bc, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: JJ => "applyDecalMapAfterDetailMap" in JJ,
              get: JJ => JJ.applyDecalMapAfterDetailMap,
              set: (JJ, ZJ) => {
                JJ.applyDecalMapAfterDetailMap = ZJ
              }
            },
            metadata: ZJ
          }, pn, qn), (0, eJ.h)(null, null, sZ, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_diffuseTexture" in JJ,
              get: JJ => JJ._diffuseTexture,
              set: (JJ, ZJ) => {
                JJ._diffuseTexture = ZJ
              }
            },
            metadata: ZJ
          }, Hc, ac), (0, eJ.h)(null, null, WZ, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_ambientTexture" in JJ,
              get: JJ => JJ._ambientTexture,
              set: (JJ, ZJ) => {
                JJ._ambientTexture = ZJ
              }
            },
            metadata: ZJ
          }, Qc, Vc), (0, eJ.h)(null, null, xZ, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_opacityTexture" in JJ,
              get: JJ => JJ._opacityTexture,
              set: (JJ, ZJ) => {
                JJ._opacityTexture = ZJ
              }
            },
            metadata: ZJ
          }, dc, Mc), (0, eJ.h)(null, null, iZ, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_reflectionTexture" in JJ,
              get: JJ => JJ._reflectionTexture,
              set: (JJ, ZJ) => {
                JJ._reflectionTexture = ZJ
              }
            },
            metadata: ZJ
          }, Oc, Kc), (0, eJ.h)(null, null, SZ, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_emissiveTexture" in JJ,
              get: JJ => JJ._emissiveTexture,
              set: (JJ, ZJ) => {
                JJ._emissiveTexture = ZJ
              }
            },
            metadata: ZJ
          }, yc, Dc), (0, eJ.h)(null, null, CZ, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_specularTexture" in JJ,
              get: JJ => JJ._specularTexture,
              set: (JJ, ZJ) => {
                JJ._specularTexture = ZJ
              }
            },
            metadata: ZJ
          }, mc, fc), (0, eJ.h)(null, null, gZ, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_bumpTexture" in JJ,
              get: JJ => JJ._bumpTexture,
              set: (JJ, ZJ) => {
                JJ._bumpTexture = ZJ
              }
            },
            metadata: ZJ
          }, Tc, oc), (0, eJ.h)(null, null, qZ, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_lightmapTexture" in JJ,
              get: JJ => JJ._lightmapTexture,
              set: (JJ, ZJ) => {
                JJ._lightmapTexture = ZJ
              }
            },
            metadata: ZJ
          }, ce, ee), (0, eJ.h)(null, null, IZ, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_refractionTexture" in JJ,
              get: JJ => JJ._refractionTexture,
              set: (JJ, ZJ) => {
                JJ._refractionTexture = ZJ
              }
            },
            metadata: ZJ
          }, We, Pe), (0, eJ.h)(null, null, LZ, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "ambientColor" in JJ,
              get: JJ => JJ.ambientColor,
              set: (JJ, ZJ) => {
                JJ.ambientColor = ZJ
              }
            },
            metadata: ZJ
          }, ie, he), (0, eJ.h)(null, null, AZ, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "diffuseColor" in JJ,
              get: JJ => JJ.diffuseColor,
              set: (JJ, ZJ) => {
                JJ.diffuseColor = ZJ
              }
            },
            metadata: ZJ
          }, Se, Re), (0, eJ.h)(null, null, bZ, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "specularColor" in JJ,
              get: JJ => JJ.specularColor,
              set: (JJ, ZJ) => {
                JJ.specularColor = ZJ
              }
            },
            metadata: ZJ
          }, Ce, te), (0, eJ.h)(null, null, EZ, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "emissiveColor" in JJ,
              get: JJ => JJ.emissiveColor,
              set: (JJ, ZJ) => {
                JJ.emissiveColor = ZJ
              }
            },
            metadata: ZJ
          }, ge, pe), (0, eJ.h)(null, null, HZ, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: JJ => "specularPower" in JJ,
              get: JJ => JJ.specularPower,
              set: (JJ, ZJ) => {
                JJ.specularPower = ZJ
              }
            },
            metadata: ZJ
          }, qe, je), (0, eJ.h)(null, null, aZ, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_useAlphaFromDiffuseTexture" in JJ,
              get: JJ => JJ._useAlphaFromDiffuseTexture,
              set: (JJ, ZJ) => {
                JJ._useAlphaFromDiffuseTexture = ZJ
              }
            },
            metadata: ZJ
          }, Ie, we), (0, eJ.h)(null, null, zZ, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_useEmissiveAsIllumination" in JJ,
              get: JJ => JJ._useEmissiveAsIllumination,
              set: (JJ, ZJ) => {
                JJ._useEmissiveAsIllumination = ZJ
              }
            },
            metadata: ZJ
          }, be, Ee), (0, eJ.h)(null, null, VZ, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_linkEmissiveWithDiffuse" in JJ,
              get: JJ => JJ._linkEmissiveWithDiffuse,
              set: (JJ, ZJ) => {
                JJ._linkEmissiveWithDiffuse = ZJ
              }
            },
            metadata: ZJ
          }, ve, ze), (0, eJ.h)(null, null, kZ, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_useSpecularOverAlpha" in JJ,
              get: JJ => JJ._useSpecularOverAlpha,
              set: (JJ, ZJ) => {
                JJ._useSpecularOverAlpha = ZJ
              }
            },
            metadata: ZJ
          }, Ge, ke), (0, eJ.h)(null, null, MZ, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_useReflectionOverAlpha" in JJ,
              get: JJ => JJ._useReflectionOverAlpha,
              set: (JJ, ZJ) => {
                JJ._useReflectionOverAlpha = ZJ
              }
            },
            metadata: ZJ
          }, Ye, ue), (0, eJ.h)(null, null, uZ, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_disableLighting" in JJ,
              get: JJ => JJ._disableLighting,
              set: (JJ, ZJ) => {
                JJ._disableLighting = ZJ
              }
            },
            metadata: ZJ
          }, le, Ne), (0, eJ.h)(null, null, KZ, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_useObjectSpaceNormalMap" in JJ,
              get: JJ => JJ._useObjectSpaceNormalMap,
              set: (JJ, ZJ) => {
                JJ._useObjectSpaceNormalMap = ZJ
              }
            },
            metadata: ZJ
          }, Be, re), (0, eJ.h)(null, null, NZ, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_useParallax" in JJ,
              get: JJ => JJ._useParallax,
              set: (JJ, ZJ) => {
                JJ._useParallax = ZJ
              }
            },
            metadata: ZJ
          }, Xe, Ue), (0, eJ.h)(null, null, DZ, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_useParallaxOcclusion" in JJ,
              get: JJ => JJ._useParallaxOcclusion,
              set: (JJ, ZJ) => {
                JJ._useParallaxOcclusion = ZJ
              }
            },
            metadata: ZJ
          }, Zs, cs), (0, eJ.h)(null, null, rZ, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: JJ => "parallaxScaleBias" in JJ,
              get: JJ => JJ.parallaxScaleBias,
              set: (JJ, ZJ) => {
                JJ.parallaxScaleBias = ZJ
              }
            },
            metadata: ZJ
          }, ns, Ws), (0, eJ.h)(null, null, mZ, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_roughness" in JJ,
              get: JJ => JJ._roughness,
              set: (JJ, ZJ) => {
                JJ._roughness = ZJ
              }
            },
            metadata: ZJ
          }, Ps, xs), (0, eJ.h)(null, null, XZ, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: JJ => "indexOfRefraction" in JJ,
              get: JJ => JJ.indexOfRefraction,
              set: (JJ, ZJ) => {
                JJ.indexOfRefraction = ZJ
              }
            },
            metadata: ZJ
          }, hs, Ss), (0, eJ.h)(null, null, UZ, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: JJ => "invertRefractionY" in JJ,
              get: JJ => JJ.invertRefractionY,
              set: (JJ, ZJ) => {
                JJ.invertRefractionY = ZJ
              }
            },
            metadata: ZJ
          }, Rs, Cs), (0, eJ.h)(null, null, TZ, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: JJ => "alphaCutOff" in JJ,
              get: JJ => JJ.alphaCutOff,
              set: (JJ, ZJ) => {
                JJ.alphaCutOff = ZJ
              }
            },
            metadata: ZJ
          }, ts, gs), (0, eJ.h)(null, null, oZ, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_useLightmapAsShadowmap" in JJ,
              get: JJ => JJ._useLightmapAsShadowmap,
              set: (JJ, ZJ) => {
                JJ._useLightmapAsShadowmap = ZJ
              }
            },
            metadata: ZJ
          }, ps, qs), (0, eJ.h)(null, null, Zc, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_diffuseFresnelParameters" in JJ,
              get: JJ => JJ._diffuseFresnelParameters,
              set: (JJ, ZJ) => {
                JJ._diffuseFresnelParameters = ZJ
              }
            },
            metadata: ZJ
          }, Ls, As), (0, eJ.h)(null, null, ec, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_opacityFresnelParameters" in JJ,
              get: JJ => JJ._opacityFresnelParameters,
              set: (JJ, ZJ) => {
                JJ._opacityFresnelParameters = ZJ
              }
            },
            metadata: ZJ
          }, Hs, as), (0, eJ.h)(null, null, nc, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_reflectionFresnelParameters" in JJ,
              get: JJ => JJ._reflectionFresnelParameters,
              set: (JJ, ZJ) => {
                JJ._reflectionFresnelParameters = ZJ
              }
            },
            metadata: ZJ
          }, Qs, Vs), (0, eJ.h)(null, null, Pc, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_refractionFresnelParameters" in JJ,
              get: JJ => JJ._refractionFresnelParameters,
              set: (JJ, ZJ) => {
                JJ._refractionFresnelParameters = ZJ
              }
            },
            metadata: ZJ
          }, ds, Ms), (0, eJ.h)(null, null, Fc, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_emissiveFresnelParameters" in JJ,
              get: JJ => JJ._emissiveFresnelParameters,
              set: (JJ, ZJ) => {
                JJ._emissiveFresnelParameters = ZJ
              }
            },
            metadata: ZJ
          }, Os, Ks), (0, eJ.h)(null, null, hc, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_useReflectionFresnelFromSpecular" in JJ,
              get: JJ => JJ._useReflectionFresnelFromSpecular,
              set: (JJ, ZJ) => {
                JJ._useReflectionFresnelFromSpecular = ZJ
              }
            },
            metadata: ZJ
          }, ys, Ds), (0, eJ.h)(null, null, Rc, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_useGlossinessFromSpecularMapAlpha" in JJ,
              get: JJ => JJ._useGlossinessFromSpecularMapAlpha,
              set: (JJ, ZJ) => {
                JJ._useGlossinessFromSpecularMapAlpha = ZJ
              }
            },
            metadata: ZJ
          }, ms, fs), (0, eJ.h)(null, null, tc, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_maxSimultaneousLights" in JJ,
              get: JJ => JJ._maxSimultaneousLights,
              set: (JJ, ZJ) => {
                JJ._maxSimultaneousLights = ZJ
              }
            },
            metadata: ZJ
          }, Ts, os), (0, eJ.h)(null, null, pc, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_invertNormalMapX" in JJ,
              get: JJ => JJ._invertNormalMapX,
              set: (JJ, ZJ) => {
                JJ._invertNormalMapX = ZJ
              }
            },
            metadata: ZJ
          }, cn, en), (0, eJ.h)(null, null, jc, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_invertNormalMapY" in JJ,
              get: JJ => JJ._invertNormalMapY,
              set: (JJ, ZJ) => {
                JJ._invertNormalMapY = ZJ
              }
            },
            metadata: ZJ
          }, Wn, Pn), (0, eJ.h)(null, null, wc, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_twoSidedLighting" in JJ,
              get: JJ => JJ._twoSidedLighting,
              set: (JJ, ZJ) => {
                JJ._twoSidedLighting = ZJ
              }
            },
            metadata: ZJ
          }, hn, Sn), (0, eJ.h)(null, null, Ac, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_applyDecalMapAfterDetailMap" in JJ,
              get: JJ => JJ._applyDecalMapAfterDetailMap,
              set: (JJ, ZJ) => {
                JJ._applyDecalMapAfterDetailMap = ZJ
              }
            },
            metadata: ZJ
          }, tn, gn), ZJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ZJ
          })
        })(), JJ.ForceGLSL = !1, JJ._ShaderLoader = new LJ.d((() => [Promise.all([cJ.e(636), cJ.e(635)]).then((() => cJ(54468))), Promise.all([cJ.e(641), cJ.e(637), cJ.e(650), cJ.e(640)]).then((() => cJ(54659)))]), (() => [Promise.all([cJ.e(657), cJ.e(652)]).then((() => cJ(54809))), Promise.all([cJ.e(658), cJ.e(668), cJ.e(654)]).then((() => cJ(55049)))])), JJ
      })(),
      dJ = !1;

    function MJ() {
      dJ || (dJ = !0, (0, hJ.g)(), (0, aJ.f)("BABYLON.StandardMaterial", kJ), WJ.h.DefaultMaterialFactory = JJ => new kJ("default material", JJ))
    }
    Object.getOwnPropertyDescriptor(kJ.prototype, "decalMap") || Object.defineProperty(kJ.prototype, "decalMap", (0, vJ.f)("StandardMaterial", "decalMap"))
  },
  42347: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return class extends JJ {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  },
  42340: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ
    });
    class eJ {
      constructor(JJ, ZJ) {
        this._webGL = {
          load: JJ,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: ZJ,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(JJ) {
        const ZJ = 1 === JJ ? this._webGPU : this._webGL;
        return ZJ.loaded ? void 0 : async () => {
          await this._loadAsync(ZJ)
        }
      }
      async _loadAsync(JJ) {
        if (JJ.loaded) return;
        let ZJ = JJ.loadPromise;
        const cJ = null === ZJ;
        cJ && (ZJ = Promise.all(JJ.load()), JJ.loadPromise = ZJ);
        let eJ = !1;
        try {
          await ZJ, eJ = !0
        } finally {
          cJ && this._completeLoad(JJ, eJ)
        }
      }
      _completeLoad(JJ, ZJ) {
        JJ.loaded = ZJ, JJ.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);