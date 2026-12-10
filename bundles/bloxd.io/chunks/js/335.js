export const id = 335;
export const ids = [335];
export const modules = {
  45163: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(44787);

    function ON(NN) {
      return class extends NN {
        constructor() {
          super(...arguments);
          const NN = new.target;
          if (!NN[Symbol.metadata]) {
            const nN = Object.getPrototypeOf(NN)?.[Symbol.metadata];
            NN[Symbol.metadata] = nN ? Object.create(nN) : {}
          }
          const nN = (0, tN.b)(NN[Symbol.metadata]);
          nN._imageProcessingConfiguration || (nN._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(NN) {
          this._attachImageProcessingConfiguration(NN), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(NN) {
          NN !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !NN && this.UW ? this._imageProcessingConfiguration = this.UW().imageProcessingConfiguration : NN && (this._imageProcessingConfiguration = NN), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(NN) {
          this.imageProcessingConfiguration.colorCurvesEnabled = NN
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(NN) {
          this.imageProcessingConfiguration.colorGradingEnabled = NN
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(NN) {
          this._imageProcessingConfiguration.toneMappingEnabled = NN
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(NN) {
          this._imageProcessingConfiguration.exposure = NN
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(NN) {
          this._imageProcessingConfiguration.contrast = NN
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(NN) {
          this._imageProcessingConfiguration.colorGradingTexture = NN
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(NN) {
          this._imageProcessingConfiguration.colorCurves = NN
        }
      }
    }
  },
  45058: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      f: () => ON
    });
    var tN = eN(45061);

    function ON(NN) {
      return class extends NN {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class VN extends tN.d {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  45128: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN
    });
    var tN = eN(44781),
      ON = eN(45063),
      VN = eN(44785),
      uN = eN(45114),
      KN = eN(45061),
      HN = eN(45132),
      FN = eN(45104);
    class fN extends KN.d {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let rN = (() => {
      var NN, nN, eN, KN;
      let rN, dN, LN, BN, jN, TN, hN = HN.b,
        RN = [],
        XN = [],
        YN = [],
        gN = [],
        JN = [],
        iN = [],
        wN = [],
        ZN = [],
        bN = [],
        GN = [],
        sN = [],
        cN = [];
      return NN = class extends hN {
        get texture() {
          return (0, tN.b)(this, nN, "f")
        }
        set texture(NN) {
          (0, tN.f)(this, nN, NN, "f")
        }
        get normalBlendMethod() {
          return (0, tN.b)(this, eN, "f")
        }
        set normalBlendMethod(NN) {
          (0, tN.f)(this, eN, NN, "f")
        }
        get isEnabled() {
          return (0, tN.b)(this, KN, "f")
        }
        set isEnabled(NN) {
          (0, tN.f)(this, KN, NN, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(NN) {
          let VN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(NN, "DetailMap", 140, new fN, VN), this._texture = null, nN.set(this, (0, tN.m)(this, RN, void 0)), this.diffuseBlendLevel = ((0, tN.m)(this, XN), (0, tN.m)(this, YN, 1)), this.roughnessBlendLevel = ((0, tN.m)(this, gN), (0, tN.m)(this, JN, 1)), this.bumpLevel = ((0, tN.m)(this, iN), (0, tN.m)(this, wN, 1)), this._normalBlendMethod = ((0, tN.m)(this, ZN), ON.c.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), eN.set(this, (0, tN.m)(this, bN, void 0)), this._isEnabled = ((0, tN.m)(this, GN), !1), KN.set(this, (0, tN.m)(this, sN, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, tN.m)(this, cN), this._internalMarkAllSubMeshesAsTexturesDirty = NN._dirtyCallbacks[1]
        }
        isReadyForSubMesh(NN, nN, eN) {
          return !this._isEnabled || !(NN._areTexturesDirty && nN.texturesEnabled && eN.getCaps().standardDerivatives && this._texture && uN.d.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(NN, nN) {
          if (this._isEnabled) {
            NN.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const eN = nN.zB();
            NN._areTexturesDirty && (eN.getCaps().standardDerivatives && this._texture && uN.d.DetailTextureEnabled && this._isEnabled ? ((0, FN.gb)(this._texture, NN, "DETAIL"), NN.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : NN.DETAIL = !1)
          } else NN.DETAIL = !1
        }
        bindForSubMesh(NN, nN) {
          if (!this._isEnabled) return;
          const eN = this._material.isFrozen;
          NN.useUbo && eN && NN.isSync || this._texture && uN.d.DetailTextureEnabled && (NN.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, FN.E)(this._texture, NN, "detail")), nN.texturesEnabled && this._texture && uN.d.DetailTextureEnabled && NN.setTexture("detailSampler", this._texture)
        }
        hasTexture(NN) {
          return this._texture === NN
        }
        getActiveTextures(NN) {
          this._texture && NN.push(this._texture)
        }
        getAnimatables(NN) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && NN.push(this._texture)
        }
        dispose(NN) {
          NN && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(NN) {
          NN.push("detailSampler")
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
      }, nN = new WeakMap, eN = new WeakMap, KN = new WeakMap, (() => {
        const nN = "function" === typeof Symbol && Symbol.metadata ? Object.create(hN[Symbol.metadata] ?? null) : void 0;
        rN = [(0, VN.u)("detailTexture"), (0, VN.c)("_markAllSubMeshesAsTexturesDirty")], dN = [(0, VN.A)()], LN = [(0, VN.A)()], BN = [(0, VN.A)()], jN = [(0, VN.A)(), (0, VN.c)("_markAllSubMeshesAsTexturesDirty")], TN = [(0, VN.A)(), (0, VN.c)("_markAllSubMeshesAsTexturesDirty")], (0, tN.i)(NN, null, rN, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: NN => "texture" in NN,
            get: NN => NN.texture,
            set: (NN, nN) => {
              NN.texture = nN
            }
          },
          metadata: nN
        }, RN, XN), (0, tN.i)(NN, null, jN, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: NN => "normalBlendMethod" in NN,
            get: NN => NN.normalBlendMethod,
            set: (NN, nN) => {
              NN.normalBlendMethod = nN
            }
          },
          metadata: nN
        }, bN, GN), (0, tN.i)(NN, null, TN, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "isEnabled" in NN,
            get: NN => NN.isEnabled,
            set: (NN, nN) => {
              NN.isEnabled = nN
            }
          },
          metadata: nN
        }, sN, cN), (0, tN.i)(null, null, dN, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: NN => "diffuseBlendLevel" in NN,
            get: NN => NN.diffuseBlendLevel,
            set: (NN, nN) => {
              NN.diffuseBlendLevel = nN
            }
          },
          metadata: nN
        }, YN, gN), (0, tN.i)(null, null, LN, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: NN => "roughnessBlendLevel" in NN,
            get: NN => NN.roughnessBlendLevel,
            set: (NN, nN) => {
              NN.roughnessBlendLevel = nN
            }
          },
          metadata: nN
        }, JN, iN), (0, tN.i)(null, null, BN, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: NN => "bumpLevel" in NN,
            get: NN => NN.bumpLevel,
            set: (NN, nN) => {
              NN.bumpLevel = nN
            }
          },
          metadata: nN
        }, wN, ZN), nN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nN
        })
      })(), NN
    })()
  },
  45061: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    class tN {
      constructor(NN) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = NN, NN)
          for (const nN in NN) Object.prototype.hasOwnProperty.call(NN, nN) && this._setDefaultValue(nN)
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
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || NN, this._isDirty = !0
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
        for (const NN of Object.keys(this)) "_" !== NN[0] && this._keys.push(NN);
        if (this._externalProperties)
          for (const NN in this._externalProperties) - 1 === this._keys.indexOf(NN) && this._keys.push(NN)
      }
      isEqual(NN) {
        if (this._keys.length !== NN._keys.length) return !1;
        for (let nN = 0; nN < this._keys.length; nN++) {
          const eN = this._keys[nN];
          if (this[eN] !== NN[eN]) return !1
        }
        return !0
      }
      cloneTo(NN) {
        this._keys.length !== NN._keys.length && (NN._keys = this._keys.slice(0));
        for (let nN = 0; nN < this._keys.length; nN++) {
          const eN = this._keys[nN];
          NN[eN] = this[eN]
        }
      }
      reset() {
        for (const NN of this._keys) this._setDefaultValue(NN)
      }
      _setDefaultValue(NN) {
        const nN = this._externalProperties?.[NN]?.type ?? typeof this[NN],
          eN = this._externalProperties?.[NN]?.default;
        switch (nN) {
          case "number":
            this[NN] = eN ?? 0;
            break;
          case "string":
            this[NN] = eN ?? "";
            break;
          default:
            this[NN] = eN ?? !1
        }
      }
      toString() {
        let NN = "";
        for (let nN = 0; nN < this._keys.length; nN++) {
          const eN = this._keys[nN],
            tN = this[eN];
          switch (typeof tN) {
            case "number":
            case "string":
              NN += "#define " + eN + " " + tN + "\n";
              break;
            default:
              tN && (NN += "#define " + eN + "\n")
          }
        }
        return NN
      }
    }
  },
  45142: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      e: () => uN,
      i: () => VN
    });
    var tN, ON = eN(41256);

    function VN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const tN = nN(NN);
      if (!Number.isInteger(tN) || tN < 0 || tN > eN) throw new Error(`Invalid geometry object ID ${tN} for mesh "${NN.name}". Object IDs must be integers between 0 and 0x${eN.toString(16).toUpperCase()}.`);
      return tN
    }

    function uN(NN, nN) {
      const eN = nN(NN);
      if (!Number.isInteger(eN) || eN < 0 || eN > 255 || 0 !== eN && 0 === (63 & eN)) throw new Error(`Invalid geometry mesh-blending tag ${eN} for mesh "${NN.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return eN
    }! function(NN) {
      NN[NN.Zero = 0] = "Zero", NN[NN.One = 1] = "One", NN[NN.MaxViewZ = 2] = "MaxViewZ", NN[NN.NoClear = 3] = "NoClear"
    }(tN || (tN = {}));
    class KN {
      static CreateConfiguration(NN) {
        return KN._Configurations[NN] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: ON.d.Zero(),
          currentViewProjection: ON.d.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, KN._Configurations[NN]
      }
      static DeleteConfiguration(NN) {
        delete KN._Configurations[NN]
      }
      static GetConfiguration(NN) {
        return KN._Configurations[NN]
      }
      static _PrepareConfiguration(NN, nN, eN) {
        const tN = KN._Configurations[NN];
        tN._attachments = nN, tN._colorAttachments = eN, tN._mrtCount = nN.length;
        let ON = "#define PREPASS\n";
        for (const VN of KN.GeometryTextureDescriptions) {
          const NN = tN.defines[VN.defineIndex];
          void 0 !== NN && (ON += `#define ${VN.define}\n#define ${VN.defineIndex} ${NN}\n`)
        }
        tN.objectIdIsRedFormat && (ON += "#define PREPASS_OBJECT_ID_R8\n"), tN._defines = ON + `#define SCENE_MRT_COUNT ${nN.length}\n`
      }
      static _PrepareStringDefines(NN, nN) {
        const eN = KN._Configurations[NN];
        return !!eN?._defines && (nN.push(eN._defines), !0)
      }
      static _BindAttachmentsForEffect(NN, nN) {
        const eN = KN._Configurations[NN.currentRenderPassId];
        return !eN?._attachments || (NN.bindAttachments(nN._multiTarget ? eN._attachments : eN._colorAttachments), nN._multiTarget || void 0 !== eN.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(NN) {
        const nN = KN._Configurations[NN.currentRenderPassId];
        nN?._colorAttachments && NN.bindAttachments(nN._colorAttachments)
      }
      static _BindColorAttachments(NN) {
        const nN = KN._Configurations[NN.currentRenderPassId];
        return !nN?._colorAttachments || (NN.bindAttachments(nN._colorAttachments), void 0 !== nN.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(NN) {
        const nN = KN._Configurations[NN.currentRenderPassId];
        return !nN?._colorAttachments || void 0 !== nN.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(NN, nN) {
        const eN = KN._Configurations[NN.currentRenderPassId];
        if (!eN) return;
        const tN = NN.getAlphaMode(),
          ON = void 0 === eN.defines.PREPASS_COLOR_INDEX || 2 === tN || 1 === tN || 17 === tN;
        nN.setFloat("geometryZeroAlphaDiscard", ON ? 1 : 0)
      }
      static AddUniformsAndSamplers(NN, nN) {
        NN.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(NN, nN) {
        for (const eN of nN)
          if (eN.vy)
            for (const nN of eN.vy) nN._removeDrawWrapper(NN)
      }
      static PrepareDefines(NN, nN, eN) {
        if (!eN._arePrePassDirty) return;
        const tN = KN._Configurations[NN];
        if (!tN) return;
        eN.PREPASS = !0;
        let ON = 0;
        for (let VN = 0; VN < KN.GeometryTextureDescriptions.length; VN++) {
          const NN = KN.GeometryTextureDescriptions[VN],
            nN = NN.define,
            uN = NN.defineIndex,
            HN = tN.defines[uN];
          void 0 !== HN ? (eN[nN] = !0, eN[uN] = HN, ON++) : (eN[nN] = !1, delete eN[uN])
        }
        eN.PREPASS_OBJECT_ID_R8 = tN.objectIdIsRedFormat, eN.SCENE_MRT_COUNT = tN._mrtCount ?? ON, eN.BONES_VELOCITY_ENABLED = nN.useBones && nN.computeBonesUsingShaders && nN.skeleton && !nN.skeleton.isUsingTextureForMatrices && -1 === tN.excludedSkinnedMesh.indexOf(nN)
      }
      static Bind(NN, nN, eN, tN, ON) {
        const HN = KN._Configurations[NN];
        if (!HN) return;
        const FN = eN.UW(),
          fN = FN.zB();
        if (HN.reverseCulling && fN.setStateCullFaceType(FN._mirroredCameraPosition ? ON.cullBackFaces : !ON.cullBackFaces), void 0 !== HN.defines.PREPASS_OBJECT_ID_INDEX) {
          const NN = HN.objectIdIsRedFormat ? 255 : 16777215;
          let tN = eN.uniqueId;
          if (HN.objectIdProvider) tN = VN(eN, HN.objectIdProvider, NN);
          else if (tN > NN) throw new Error(`Invalid geometry object ID ${tN} for mesh "${eN.name}". Object IDs must be integers between 0 and 0x${NN.toString(16).toUpperCase()}.`);
          nN.setFloat("objectId", tN)
        }
        if (void 0 !== HN.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const NN = HN.meshBlendTagProvider ? uN(eN, HN.meshBlendTagProvider) : eN.meshBlendingTag;
          nN.setInt("meshBlendTag", NN)
        }
        if (void 0 !== HN.defines.PREPASS_VELOCITY_INDEX || void 0 !== HN.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const NN = HN._currentWorldMatrices ?? (HN._currentWorldMatrices = {}),
            ON = HN._worldMatrixFrameIds ?? (HN._worldMatrixFrameIds = {});
          if (NN[eN.uniqueId] || (NN[eN.uniqueId] = tN.clone(), HN.previousWorldMatrices[eN.uniqueId] = tN.clone()), ON[eN.uniqueId] !== fN.frameId && (HN.previousWorldMatrices[eN.uniqueId].bS(NN[eN.uniqueId]), ON[eN.uniqueId] = fN.frameId), NN[eN.uniqueId].bS(tN), -1 === HN.lastUpdateFrameId ? (HN.lastUpdateFrameId = fN.frameId, HN.previousViewProjection.bS(FN.getTransformMatrix()), HN.currentViewProjection.bS(FN.getTransformMatrix())) : HN.currentViewProjection.updateFlag !== FN.getTransformMatrix().updateFlag ? (HN.lastUpdateFrameId = fN.frameId, HN.previousViewProjection.bS(HN.currentViewProjection), HN.currentViewProjection.bS(FN.getTransformMatrix())) : HN.lastUpdateFrameId !== fN.frameId && (HN.lastUpdateFrameId = fN.frameId, HN.previousViewProjection.bS(HN.currentViewProjection)), nN.setMatrix("previousWorld", HN.previousWorldMatrices[eN.uniqueId]), nN.setMatrix("previousViewProjection", HN.previousViewProjection), eN.useBones && eN.computeBonesUsingShaders && eN.skeleton) {
            const NN = eN.skeleton;
            if (!NN.isUsingTextureForMatrices || -1 === nN.getUniformIndex("boneTextureInfo")) {
              const tN = NN.getTransformMatrices(eN);
              tN && (HN.previousBones[eN.uniqueId] || (HN.previousBones[eN.uniqueId] = tN.slice()), nN.setMatrices("mPreviousBones", HN.previousBones[eN.uniqueId]), HN.previousBones[eN.uniqueId].set(tN))
            }
          }
        }
      }
    }
    KN.GeometryTextureDescriptions = [{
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
    }], KN._Configurations = {}
  },
  45132: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => dN,
      d: () => BN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(44661),
      uN = eN(44633);
    const KN = new RegExp("^([gimus]+)!");
    class HN {
      constructor(NN) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = NN, this._scene = NN.UW(), this._engine = this._scene.zB()
      }
      _addPlugin(NN) {
        for (let tN = 0; tN < this._plugins.length; ++tN)
          if (this._plugins[tN].name === NN.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !NN.isCompatible(this._material.shaderLanguage)) throw `The plugin "${NN.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const nN = NN.getClassName();
        HN._MaterialPluginClassToMainDefine[nN] || (HN._MaterialPluginClassToMainDefine[nN] = "MATERIALPLUGIN_" + ++HN._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (NN, nN) => this._handlePluginEvent(NN, nN), this._plugins.push(NN), this._plugins.sort(((NN, nN) => NN.priority - nN.priority)), this._codeInjectionPoints = {};
        const eN = {};
        eN[HN._MaterialPluginClassToMainDefine[nN]] = {
          type: "boolean",
          default: !0
        };
        for (const tN of this._plugins) tN.collectDefines(eN), this._collectPointNames("vertex", tN.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", tN.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = eN, !0
      }
      _activatePlugin(NN) {
        -1 === this._activePlugins.indexOf(NN) && (this._activePlugins.push(NN), this._activePlugins.sort(((NN, nN) => NN.priority - nN.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), NN.registerForExtraEvents && (this._activePluginsForExtraEvents.push(NN), this._activePluginsForExtraEvents.sort(((NN, nN) => NN.priority - nN.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(NN) {
        for (let nN = 0; nN < this._plugins.length; ++nN)
          if (this._plugins[nN].name === NN) return this._plugins[nN];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(NN) {
        let nN = !0;
        for (const eN of this._activePlugins) nN = nN && eN.isReadyForSubMesh(NN.defines, this._scene, this._engine, NN.subMesh);
        NN.isReadyForSubMesh = nN
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(NN) {
        for (const nN of this._activePlugins) nN.prepareDefinesBeforeAttributes(NN.defines, this._scene, NN.mesh)
      }
      _handlePluginEventPrepareDefines(NN) {
        for (const nN of this._activePlugins) nN.prepareDefines(NN.defines, this._scene, NN.mesh)
      }
      _handlePluginEventHardBindForSubMesh(NN) {
        for (const nN of this._activePluginsForExtraEvents) nN.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, NN.subMesh)
      }
      _handlePluginEventBindForSubMesh(NN) {
        for (const nN of this._activePlugins) nN.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, NN.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(NN) {
        let nN = !1;
        for (const eN of this._activePluginsForExtraEvents)
          if (nN = eN.hasRenderTargetTextures(), nN) break;
        NN.hasRenderTargetTextures = nN
      }
      _handlePluginEventFillRenderTargetTextures(NN) {
        for (const nN of this._activePluginsForExtraEvents) nN.fillRenderTargetTextures(NN.renderTargets)
      }
      _handlePluginEvent(NN, nN) {
        switch (NN) {
          case 512: {
            const NN = nN;
            for (const nN of this._activePlugins) nN.getActiveTextures(NN.activeTextures);
            break
          }
          case 256: {
            const NN = nN;
            for (const nN of this._activePlugins) nN.getAnimatables(NN.animatables);
            break
          }
          case 1024: {
            const NN = nN;
            let eN = !1;
            for (const nN of this._activePlugins)
              if (eN = nN.hasTexture(NN.texture), eN) break;
            NN.hasTexture = eN;
            break
          }
          case 2: {
            const NN = nN;
            for (const nN of this._plugins) nN.dispose(NN.forceDisposeTextures);
            break
          }
          case 4:
            nN.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const NN = nN;
            for (const nN of this._activePlugins) NN.fallbackRank = nN.addFallbacks(NN.defines, NN.fallbacks, NN.fallbackRank), nN.getAttributes(NN.attributes, this._scene, NN.mesh);
            this._uniformList.length > 0 && NN.uniforms.push(...this._uniformList), this._samplerList.length > 0 && NN.samplers.push(...this._samplerList), this._uboList.length > 0 && NN.uniformBuffersNames.push(...this._uboList), NN.customCode = this._injectCustomCode(NN, NN.customCode);
            break
          }
          case 8: {
            const NN = nN;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const eN = 1 === this._material.shaderLanguage;
            for (const nN of this._plugins) {
              const tN = nN.getUniforms(this._material.shaderLanguage);
              if (tN) {
                if (tN.ubo)
                  for (const nN of tN.ubo) {
                    if (nN.size && nN.type) {
                      const tN = nN.arraySize ?? 0;
                      if (NN.ubo.addUniform(nN.name, nN.size, tN), eN) {
                        let NN;
                        switch (nN.type) {
                          case "mat4":
                            NN = "mat4x4f";
                            break;
                          case "float":
                            NN = "f32";
                            break;
                          default:
                            NN = `${nN.type}f`
                        }
                        this._uboDeclaration += tN > 0 ? `uniform ${nN.name}: array<${NN}, ${tN}>;\n` : `uniform ${nN.name}: ${NN};\n`
                      } else this._uboDeclaration += `${nN.type} ${nN.name}${tN>0?`[${tN}]`:""};\n`
                    }
                    this._uniformList.push(nN.name)
                  }
                tN.vertex && (this._vertexDeclaration += tN.vertex + "\n"), tN.fragment && (this._fragmentDeclaration += tN.fragment + "\n"), tN.externalUniforms && this._uniformList.push(...tN.externalUniforms)
              }
              nN.getSamplers(this._samplerList), nN.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(NN, nN) {
        if (nN)
          for (const eN in nN) this._codeInjectionPoints[NN] || (this._codeInjectionPoints[NN] = {}), this._codeInjectionPoints[NN][eN] = !0
      }
      _injectCustomCode(NN, nN) {
        return (eN, tN) => {
          nN && (tN = nN(eN, tN)), this._uboDeclaration && (tN = tN.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (tN = tN.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (tN = tN.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const ON = this._codeInjectionPoints?.[eN];
          if (!ON) return tN;
          let HN = null;
          for (let nN in ON) {
            let ON = "";
            for (const tN of this._activePlugins) {
              const KN = this._material.shaderLanguage;
              let FN = tN.getCustomCode(eN, KN)?.[nN];
              FN && (tN.resolveIncludes && (null === HN && (HN = {
                defines: [],
                indexParameters: NN.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: uN.d.GetShadersRepository(KN),
                includesShadersStore: uN.d.GetIncludesShadersStore(KN),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                PuN: this._engine.PuN,
                processCodeAfterIncludes: void 0
              }), HN.isFragment = "fragment" === eN, (0, VN.g)(FN, HN, (NN => FN = NN))), ON += FN + "\n")
            }
            if (ON.length > 0)
              if ("!" === nN.charAt(0)) {
                nN = nN.substring(1);
                let NN = "g";
                if ("!" === nN.charAt(0)) NN = "", nN = nN.substring(1);
                else {
                  const eN = KN.exec(nN);
                  eN && eN.length >= 2 && (NN = eN[1], nN = nN.substring(NN.length + 1))
                }
                NN.indexOf("g") < 0 && (NN += "g");
                const eN = new RegExp(nN, NN);
                let VN = eN.exec(tN);
                for (; null !== VN;) {
                  const {
                    index: NN
                  } = VN, nN = FN(ON, VN);
                  tN = tN.substring(0, NN) + nN + tN.substring(NN + VN[0].length), eN.lastIndex = NN + nN.length, VN = eN.exec(tN)
                }
              } else {
                const NN = "#define " + nN;
                tN = tN.replace(NN, "\n" + ON + "\n" + NN)
              }
          }
          return tN
        }
      }
    }
    HN._MaterialPluginClassToMainDefine = {}, HN._MaterialPluginCounter = 0;

    function FN(NN, nN) {
      return NN.replace(/\$(\d+)/g, ((NN, eN) => {
        const tN = Number(eN);
        return tN < nN.length ? nN[tN] : ""
      }))
    }
    var fN = eN(44795),
      rN = eN(41304);
    let dN = (() => {
        var NN;
        let nN, eN, VN, uN, KN = [],
          FN = [],
          rN = [],
          dN = [],
          LN = [],
          BN = [],
          jN = [],
          TN = [];
        return NN = class {
          isCompatible(NN) {
            return 0 === NN
          }
          _enable(NN) {
            NN && this._pluginManager._activatePlugin(this)
          }
          constructor(NN, nN, eN, ON) {
            let VN = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              uN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              fN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, tN.m)(this, KN, void 0), this.priority = ((0, tN.m)(this, FN), (0, tN.m)(this, rN, 500)), this.resolveIncludes = ((0, tN.m)(this, dN), (0, tN.m)(this, LN, !1)), this.registerForExtraEvents = ((0, tN.m)(this, BN), (0, tN.m)(this, jN, !1)), this.doNotSerialize = ((0, tN.m)(this, TN), !1), this._material = NN, this.name = nN, this.priority = eN, this.resolveIncludes = fN, NN.pluginManager || (NN.pluginManager = new HN(NN), NN.xW.add((() => {
              NN.pluginManager = void 0
            }))), this._pluginDefineNames = ON, this._pluginManager = NN.pluginManager, VN && this._pluginManager._addPlugin(this), uN && this._enable(!0), this.markAllDefinesAsDirty = NN._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(NN, nN, eN, tN) {
            return !0
          }
          hardBindForSubMesh(NN, nN, eN, tN) {}
          bindForSubMesh(NN, nN, eN, tN) {}
          dispose(NN) {}
          getCustomCode(NN) {
            return null
          }
          collectDefines(NN) {
            if (this._pluginDefineNames)
              for (const nN of Object.keys(this._pluginDefineNames)) {
                if ("_" === nN[0]) continue;
                const eN = typeof this._pluginDefineNames[nN];
                NN[nN] = {
                  type: "number" === eN ? "number" : "string" === eN ? "string" : "boolean" === eN ? "boolean" : "object",
                  default: this._pluginDefineNames[nN]
                }
              }
          }
          prepareDefinesBeforeAttributes(NN, nN, eN) {}
          prepareDefines(NN, nN, eN) {}
          hasTexture(NN) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(NN) {}
          getActiveTextures(NN) {}
          getAnimatables(NN) {}
          addFallbacks(NN, nN, eN) {
            return eN
          }
          getSamplers(NN) {}
          getAttributes(NN, nN, eN) {}
          getUniformBuffersNames(NN) {}
          getUniforms() {
            return {}
          }
          copyTo(NN) {
            fN.b.Clone((() => NN), this)
          }
          serialize() {
            return fN.b.Serialize(this)
          }
          parse(NN, nN, eN) {
            fN.b.Parse((() => this), NN, nN, eN)
          }
        }, (() => {
          const HN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          nN = [(0, ON.A)()], eN = [(0, ON.A)()], VN = [(0, ON.A)()], uN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: NN => "name" in NN,
              get: NN => NN.name,
              set: (NN, nN) => {
                NN.name = nN
              }
            },
            metadata: HN
          }, KN, FN), (0, tN.i)(null, null, eN, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: NN => "priority" in NN,
              get: NN => NN.priority,
              set: (NN, nN) => {
                NN.priority = nN
              }
            },
            metadata: HN
          }, rN, dN), (0, tN.i)(null, null, VN, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: NN => "resolveIncludes" in NN,
              get: NN => NN.resolveIncludes,
              set: (NN, nN) => {
                NN.resolveIncludes = nN
              }
            },
            metadata: HN
          }, LN, BN), (0, tN.i)(null, null, uN, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: NN => "registerForExtraEvents" in NN,
              get: NN => NN.registerForExtraEvents,
              set: (NN, nN) => {
                NN.registerForExtraEvents = nN
              }
            },
            metadata: HN
          }, jN, TN), HN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: HN
          })
        })(), NN
      })(),
      LN = !1;

    function BN() {
      LN || (LN = !0, (0, rN.e)("BABYLON.MaterialPluginBase", dN))
    }
  },
  45052: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(NN) {
        NN.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(NN) {}
      bindForSubMesh(NN, nN, eN, tN, ON) {
        if (nN.prePassRenderer && nN.prePassRenderer.enabled && nN.prePassRenderer.currentRTisSceneRT && (-1 !== nN.prePassRenderer.getIndex(2) || -1 !== nN.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[eN.uniqueId] || (this.previousWorldMatrices[eN.uniqueId] = tN.clone()), this.previousViewProjection || (this.previousViewProjection = nN.getTransformMatrix().clone(), this.currentViewProjection = nN.getTransformMatrix().clone());
          const ON = nN.zB();
          this.currentViewProjection.updateFlag !== nN.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = ON.frameId, this.previousViewProjection.bS(this.currentViewProjection), this.currentViewProjection.bS(nN.getTransformMatrix())) : this._lastUpdateFrameId !== ON.frameId && (this._lastUpdateFrameId = ON.frameId, this.previousViewProjection.bS(this.currentViewProjection)), NN.setMatrix("previousWorld", this.previousWorldMatrices[eN.uniqueId]), NN.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[eN.uniqueId] = tN.clone()
        }
      }
    }
  },
  45154: (NN, nN, eN) => {
    function tN(NN) {
      return class extends NN {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    eN.d(nN, {
      e: () => tN
    })
  },
  45038: (NN, nN, eN) => {
    eN.d(nN, {
      StandardMaterial: () => tN.g
    });
    var tN = eN(45044);
    (0, tN.e)()
  },
  45044: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => pN,
      g: () => MN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(44880),
      uN = eN(44867),
      KN = eN(41365),
      HN = eN(44917),
      FN = eN(45052),
      fN = eN(45058),
      rN = eN(44883),
      dN = eN(45063),
      LN = eN(45061),
      BN = eN(45120),
      jN = eN(45114),
      TN = eN(45126),
      hN = eN(45128),
      RN = eN(45110),
      XN = eN(45135),
      YN = eN(45104),
      gN = eN(44795),
      JN = eN(45140),
      iN = eN(45142),
      wN = eN(45151),
      ZN = eN(45154),
      bN = eN(45163),
      GN = eN(41304),
      sN = eN(44658);
    const cN = {
      effect: null,
      subMesh: null
    };
    class oN extends((0, ZN.e)((0, wN.b)(LN.d))) {}
    class yN extends((0, fN.f)(oN)) {
      constructor(NN) {
        super(NN), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class CN extends((0, bN.e)(BN.d)) {}
    let MN = (() => {
        var NN, nN, fN, LN, wN, ZN, bN, GN, sN, oN, MN, DN, pN, vN, IN, SN, kN, UN, QN, lN, xN, aN, PN, EN, mN, WN, zN, qN, AN, Nn, nn, en, tn;
        let On, Vn, un, Kn, Hn, Fn, fn, rn, dn, Ln, Bn, jn, Tn, hn, Rn, Xn, Yn, gn, Jn, wn, Zn, bn, Gn, sn, cn, yn, Cn, Mn, Dn, pn, vn, In, Sn, kn, Un, Qn, xn, an, Pn, En, mn, Wn, zn, qn, An, Ne, ne, ee, te, Oe, Ve, ue, Ke, He, Fe, fe, re, de, Le, Be, je, Te, he, Re, Xe, Ye, ge, Je, ie, we, Ze, be, Ge, se = CN,
          ce = [],
          oe = [],
          ye = [],
          Ce = [],
          Me = [],
          De = [],
          pe = [],
          ve = [],
          Ie = [],
          Se = [],
          ke = [],
          Ue = [],
          Qe = [],
          le = [],
          xe = [],
          ae = [],
          Pe = [],
          Ee = [],
          me = [],
          We = [],
          ze = [],
          qe = [],
          Ae = [],
          Nt = [],
          nt = [],
          et = [],
          tt = [],
          Ot = [],
          Vt = [],
          ut = [],
          Kt = [],
          Ht = [],
          Ft = [],
          ft = [],
          rt = [],
          dt = [],
          Lt = [],
          Bt = [],
          jt = [],
          Tt = [],
          ht = [],
          Rt = [],
          Xt = [],
          Yt = [],
          gt = [],
          Jt = [],
          it = [],
          wt = [],
          Zt = [],
          bt = [],
          Gt = [],
          st = [],
          ct = [],
          ot = [],
          yt = [],
          Ct = [],
          Mt = [],
          Dt = [],
          pt = [],
          vt = [],
          It = [],
          St = [],
          kt = [],
          Ut = [],
          Qt = [],
          lt = [],
          xt = [],
          Pt = [],
          Et = [],
          mt = [],
          Wt = [],
          zt = [],
          qt = [],
          At = [],
          NO = [],
          nO = [],
          eO = [],
          tO = [],
          OO = [],
          VO = [],
          uO = [],
          KO = [],
          HO = [],
          FO = [],
          fO = [],
          rO = [],
          dO = [],
          LO = [],
          BO = [],
          jO = [],
          TO = [],
          hO = [],
          RO = [],
          XO = [],
          YO = [],
          gO = [],
          JO = [],
          iO = [],
          wO = [],
          ZO = [],
          bO = [],
          GO = [],
          sO = [],
          cO = [],
          oO = [],
          yO = [],
          CO = [],
          MO = [],
          DO = [],
          pO = [],
          vO = [],
          IO = [],
          SO = [],
          kO = [],
          UO = [],
          QO = [],
          lO = [],
          xO = [],
          aO = [],
          PO = [],
          EO = [],
          mO = [],
          WO = [],
          zO = [],
          qO = [],
          AO = [],
          NV = [],
          nV = [],
          eV = [],
          tV = [],
          OV = [],
          VV = [],
          uV = [],
          KV = [],
          HV = [],
          FV = [],
          fV = [],
          rV = [],
          dV = [],
          LV = [],
          BV = [],
          jV = [],
          TV = [],
          hV = [],
          RV = [],
          XV = [];
        return NN = class extends se {
          get diffuseTexture() {
            return (0, tN.b)(this, nN, "f")
          }
          set diffuseTexture(NN) {
            (0, tN.f)(this, nN, NN, "f")
          }
          get ambientTexture() {
            return (0, tN.b)(this, fN, "f")
          }
          set ambientTexture(NN) {
            (0, tN.f)(this, fN, NN, "f")
          }
          get opacityTexture() {
            return (0, tN.b)(this, LN, "f")
          }
          set opacityTexture(NN) {
            (0, tN.f)(this, LN, NN, "f")
          }
          get reflectionTexture() {
            return (0, tN.b)(this, wN, "f")
          }
          set reflectionTexture(NN) {
            (0, tN.f)(this, wN, NN, "f")
          }
          get emissiveTexture() {
            return (0, tN.b)(this, ZN, "f")
          }
          set emissiveTexture(NN) {
            (0, tN.f)(this, ZN, NN, "f")
          }
          get specularTexture() {
            return (0, tN.b)(this, bN, "f")
          }
          set specularTexture(NN) {
            (0, tN.f)(this, bN, NN, "f")
          }
          get bumpTexture() {
            return (0, tN.b)(this, GN, "f")
          }
          set bumpTexture(NN) {
            (0, tN.f)(this, GN, NN, "f")
          }
          get lightmapTexture() {
            return (0, tN.b)(this, sN, "f")
          }
          set lightmapTexture(NN) {
            (0, tN.f)(this, sN, NN, "f")
          }
          get refractionTexture() {
            return (0, tN.b)(this, oN, "f")
          }
          set refractionTexture(NN) {
            (0, tN.f)(this, oN, NN, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, tN.b)(this, MN, "f")
          }
          set useAlphaFromDiffuseTexture(NN) {
            (0, tN.f)(this, MN, NN, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, tN.b)(this, DN, "f")
          }
          set useEmissiveAsIllumination(NN) {
            (0, tN.f)(this, DN, NN, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, tN.b)(this, pN, "f")
          }
          set linkEmissiveWithDiffuse(NN) {
            (0, tN.f)(this, pN, NN, "f")
          }
          get useSpecularOverAlpha() {
            return (0, tN.b)(this, vN, "f")
          }
          set useSpecularOverAlpha(NN) {
            (0, tN.f)(this, vN, NN, "f")
          }
          get useReflectionOverAlpha() {
            return (0, tN.b)(this, IN, "f")
          }
          set useReflectionOverAlpha(NN) {
            (0, tN.f)(this, IN, NN, "f")
          }
          get disableLighting() {
            return (0, tN.b)(this, SN, "f")
          }
          set disableLighting(NN) {
            (0, tN.f)(this, SN, NN, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, tN.b)(this, kN, "f")
          }
          set useObjectSpaceNormalMap(NN) {
            (0, tN.f)(this, kN, NN, "f")
          }
          get useParallax() {
            return (0, tN.b)(this, UN, "f")
          }
          set useParallax(NN) {
            (0, tN.f)(this, UN, NN, "f")
          }
          get useParallaxOcclusion() {
            return (0, tN.b)(this, QN, "f")
          }
          set useParallaxOcclusion(NN) {
            (0, tN.f)(this, QN, NN, "f")
          }
          get roughness() {
            return (0, tN.b)(this, lN, "f")
          }
          set roughness(NN) {
            (0, tN.f)(this, lN, NN, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, tN.b)(this, xN, "f")
          }
          set useLightmapAsShadowmap(NN) {
            (0, tN.f)(this, xN, NN, "f")
          }
          get diffuseFresnelParameters() {
            return (0, tN.b)(this, aN, "f")
          }
          set diffuseFresnelParameters(NN) {
            (0, tN.f)(this, aN, NN, "f")
          }
          get opacityFresnelParameters() {
            return (0, tN.b)(this, PN, "f")
          }
          set opacityFresnelParameters(NN) {
            (0, tN.f)(this, PN, NN, "f")
          }
          get reflectionFresnelParameters() {
            return (0, tN.b)(this, EN, "f")
          }
          set reflectionFresnelParameters(NN) {
            (0, tN.f)(this, EN, NN, "f")
          }
          get refractionFresnelParameters() {
            return (0, tN.b)(this, mN, "f")
          }
          set refractionFresnelParameters(NN) {
            (0, tN.f)(this, mN, NN, "f")
          }
          get emissiveFresnelParameters() {
            return (0, tN.b)(this, WN, "f")
          }
          set emissiveFresnelParameters(NN) {
            (0, tN.f)(this, WN, NN, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, tN.b)(this, zN, "f")
          }
          set useReflectionFresnelFromSpecular(NN) {
            (0, tN.f)(this, zN, NN, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, tN.b)(this, qN, "f")
          }
          set useGlossinessFromSpecularMapAlpha(NN) {
            (0, tN.f)(this, qN, NN, "f")
          }
          get maxSimultaneousLights() {
            return (0, tN.b)(this, AN, "f")
          }
          set maxSimultaneousLights(NN) {
            (0, tN.f)(this, AN, NN, "f")
          }
          get invertNormalMapX() {
            return (0, tN.b)(this, Nn, "f")
          }
          set invertNormalMapX(NN) {
            (0, tN.f)(this, Nn, NN, "f")
          }
          get invertNormalMapY() {
            return (0, tN.b)(this, nn, "f")
          }
          set invertNormalMapY(NN) {
            (0, tN.f)(this, nn, NN, "f")
          }
          get twoSidedLighting() {
            return (0, tN.b)(this, en, "f")
          }
          set twoSidedLighting(NN) {
            (0, tN.f)(this, en, NN, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, tN.b)(this, tn, "f")
          }
          set applyDecalMapAfterDetailMap(NN) {
            (0, tN.f)(this, tn, NN, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(eN, ON) {
            super(eN, ON, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || NN.ForceGLSL), this._diffuseTexture = (0, tN.m)(this, ce, null), nN.set(this, ((0, tN.m)(this, oe), (0, tN.m)(this, ye, void 0))), this._ambientTexture = ((0, tN.m)(this, Ce), (0, tN.m)(this, Me, null)), fN.set(this, ((0, tN.m)(this, De), (0, tN.m)(this, pe, void 0))), this._opacityTexture = ((0, tN.m)(this, ve), (0, tN.m)(this, Ie, null)), LN.set(this, ((0, tN.m)(this, Se), (0, tN.m)(this, ke, void 0))), this._reflectionTexture = ((0, tN.m)(this, Ue), (0, tN.m)(this, Qe, null)), wN.set(this, ((0, tN.m)(this, le), (0, tN.m)(this, xe, void 0))), this._emissiveTexture = ((0, tN.m)(this, ae), (0, tN.m)(this, Pe, null)), ZN.set(this, ((0, tN.m)(this, Ee), (0, tN.m)(this, me, void 0))), this._specularTexture = ((0, tN.m)(this, We), (0, tN.m)(this, ze, null)), bN.set(this, ((0, tN.m)(this, qe), (0, tN.m)(this, Ae, void 0))), this._bumpTexture = ((0, tN.m)(this, Nt), (0, tN.m)(this, nt, null)), GN.set(this, ((0, tN.m)(this, et), (0, tN.m)(this, tt, void 0))), this._lightmapTexture = ((0, tN.m)(this, Ot), (0, tN.m)(this, Vt, null)), sN.set(this, ((0, tN.m)(this, ut), (0, tN.m)(this, Kt, void 0))), this._refractionTexture = ((0, tN.m)(this, Ht), (0, tN.m)(this, Ft, null)), oN.set(this, ((0, tN.m)(this, ft), (0, tN.m)(this, rt, void 0))), this.ambientColor = ((0, tN.m)(this, dt), (0, tN.m)(this, Lt, new KN.d(0, 0, 0))), this.diffuseColor = ((0, tN.m)(this, Bt), (0, tN.m)(this, jt, new KN.d(1, 1, 1))), this.specularColor = ((0, tN.m)(this, Tt), (0, tN.m)(this, ht, new KN.d(1, 1, 1))), this.emissiveColor = ((0, tN.m)(this, Rt), (0, tN.m)(this, Xt, new KN.d(0, 0, 0))), this.specularPower = ((0, tN.m)(this, Yt), (0, tN.m)(this, gt, 64)), this._useAlphaFromDiffuseTexture = ((0, tN.m)(this, Jt), (0, tN.m)(this, it, !1)), MN.set(this, ((0, tN.m)(this, wt), (0, tN.m)(this, Zt, void 0))), this._useEmissiveAsIllumination = ((0, tN.m)(this, bt), (0, tN.m)(this, Gt, !1)), DN.set(this, ((0, tN.m)(this, st), (0, tN.m)(this, ct, void 0))), this._linkEmissiveWithDiffuse = ((0, tN.m)(this, ot), (0, tN.m)(this, yt, !1)), pN.set(this, ((0, tN.m)(this, Ct), (0, tN.m)(this, Mt, void 0))), this._useSpecularOverAlpha = ((0, tN.m)(this, Dt), (0, tN.m)(this, pt, !1)), vN.set(this, ((0, tN.m)(this, vt), (0, tN.m)(this, It, void 0))), this._useReflectionOverAlpha = ((0, tN.m)(this, St), (0, tN.m)(this, kt, !1)), IN.set(this, ((0, tN.m)(this, Ut), (0, tN.m)(this, Qt, void 0))), this._disableLighting = ((0, tN.m)(this, lt), (0, tN.m)(this, xt, !1)), SN.set(this, ((0, tN.m)(this, Pt), (0, tN.m)(this, Et, void 0))), this._useObjectSpaceNormalMap = ((0, tN.m)(this, mt), (0, tN.m)(this, Wt, !1)), kN.set(this, ((0, tN.m)(this, zt), (0, tN.m)(this, qt, void 0))), this._useParallax = ((0, tN.m)(this, At), (0, tN.m)(this, NO, !1)), UN.set(this, ((0, tN.m)(this, nO), (0, tN.m)(this, eO, void 0))), this._useParallaxOcclusion = ((0, tN.m)(this, tO), (0, tN.m)(this, OO, !1)), QN.set(this, ((0, tN.m)(this, VO), (0, tN.m)(this, uO, void 0))), this.parallaxScaleBias = ((0, tN.m)(this, KO), (0, tN.m)(this, HO, .05)), this._roughness = ((0, tN.m)(this, FO), (0, tN.m)(this, fO, 0)), lN.set(this, ((0, tN.m)(this, rO), (0, tN.m)(this, dO, void 0))), this.indexOfRefraction = ((0, tN.m)(this, LO), (0, tN.m)(this, BO, .98)), this.invertRefractionY = ((0, tN.m)(this, jO), (0, tN.m)(this, TO, !0)), this.alphaCutOff = ((0, tN.m)(this, hO), (0, tN.m)(this, RO, .4)), this._useLightmapAsShadowmap = ((0, tN.m)(this, XO), (0, tN.m)(this, YO, !1)), xN.set(this, ((0, tN.m)(this, gO), (0, tN.m)(this, JO, void 0))), this._diffuseFresnelParameters = ((0, tN.m)(this, iO), (0, tN.m)(this, wO, void 0)), aN.set(this, ((0, tN.m)(this, ZO), (0, tN.m)(this, bO, void 0))), this._opacityFresnelParameters = ((0, tN.m)(this, GO), (0, tN.m)(this, sO, void 0)), PN.set(this, ((0, tN.m)(this, cO), (0, tN.m)(this, oO, void 0))), this._reflectionFresnelParameters = ((0, tN.m)(this, yO), (0, tN.m)(this, CO, void 0)), EN.set(this, ((0, tN.m)(this, MO), (0, tN.m)(this, DO, void 0))), this._refractionFresnelParameters = ((0, tN.m)(this, pO), (0, tN.m)(this, vO, void 0)), mN.set(this, ((0, tN.m)(this, IO), (0, tN.m)(this, SO, void 0))), this._emissiveFresnelParameters = ((0, tN.m)(this, kO), (0, tN.m)(this, UO, void 0)), WN.set(this, ((0, tN.m)(this, QO), (0, tN.m)(this, lO, void 0))), this._useReflectionFresnelFromSpecular = ((0, tN.m)(this, xO), (0, tN.m)(this, aO, !1)), zN.set(this, ((0, tN.m)(this, PO), (0, tN.m)(this, EO, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, tN.m)(this, mO), (0, tN.m)(this, WO, !1)), qN.set(this, ((0, tN.m)(this, zO), (0, tN.m)(this, qO, void 0))), this._maxSimultaneousLights = ((0, tN.m)(this, AO), (0, tN.m)(this, NV, 4)), AN.set(this, ((0, tN.m)(this, nV), (0, tN.m)(this, eV, void 0))), this._invertNormalMapX = ((0, tN.m)(this, tV), (0, tN.m)(this, OV, !1)), Nn.set(this, ((0, tN.m)(this, VV), (0, tN.m)(this, uV, void 0))), this._invertNormalMapY = ((0, tN.m)(this, KV), (0, tN.m)(this, HV, !1)), nn.set(this, ((0, tN.m)(this, FV), (0, tN.m)(this, fV, void 0))), this._twoSidedLighting = ((0, tN.m)(this, rV), (0, tN.m)(this, dV, !1)), en.set(this, ((0, tN.m)(this, LV), (0, tN.m)(this, BV, void 0))), this._applyDecalMapAfterDetailMap = ((0, tN.m)(this, jV), (0, tN.m)(this, TV, !1)), tn.set(this, ((0, tN.m)(this, hV), (0, tN.m)(this, RV, void 0))), this._vertexPullingMetadata = ((0, tN.m)(this, XV), null), this._renderTargets = new VN.e(16), this._globalAmbientColor = new KN.d(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new hN.c(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new FN.c, this.getRenderTargetTextures = () => (this._renderTargets.reset(), NN.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), NN.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(NN.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(NN.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === dN.c.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== dN.c.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(nN, eN) {
            let tN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const ON = eN._drawWrapper;
            if (ON.effect && this.isFrozen && ON._wasPreviouslyReady && ON._wasPreviouslyUsingInstances === tN) return !0;
            eN.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), eN.materialDefines = new yN(this._eventInfo.defineNames));
            const VN = this.UW(),
              uN = eN.materialDefines;
            if (this._isReadyForSubMesh(eN)) return !0;
            const KN = VN.zB();
            if (uN._needNormals = (0, YN.cb)(VN, nN, uN, !0, this._maxSimultaneousLights, this._disableLighting), !(0, YN.c)(VN, nN, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, YN.kb)(VN, uN);
            const fN = this.needAlphaBlendingForMesh(nN) && this.UW().useOrderIndependentTransparency;
            if ((0, YN.ob)(VN, uN, this.canRenderToMRT && !fN), (0, YN.lb)(VN, uN, fN), iN.c.PrepareDefines(KN.currentRenderPassId, nN, uN), uN._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, uN._needUVs = !1;
              for (let NN = 1; NN <= 6; ++NN) uN["MAINUV" + NN] = !1;
              if (VN.texturesEnabled) {
                if (uN.DIFFUSEDIRECTUV = 0, uN.BUMPDIRECTUV = 0, uN.AMBIENTDIRECTUV = 0, uN.OPACITYDIRECTUV = 0, uN.EMISSIVEDIRECTUV = 0, uN.SPECULARDIRECTUV = 0, uN.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && NN.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, YN.gb)(this._diffuseTexture, uN, "DIFFUSE")
                } else uN.DIFFUSE = !1;
                if (this._ambientTexture && NN.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, YN.gb)(this._ambientTexture, uN, "AMBIENT")
                } else uN.AMBIENT = !1;
                if (this._opacityTexture && NN.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, YN.gb)(this._opacityTexture, uN, "OPACITY"), uN.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else uN.OPACITY = !1;
                if (this._reflectionTexture && NN.ReflectionTextureEnabled ? (uN.ROUGHNESS = this._roughness > 0, uN.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (uN.ROUGHNESS = !1, uN.REFLECTIONOVERALPHA = !1), !(0, YN.$)(VN, this._reflectionTexture, uN)) return !1;
                if (this._emissiveTexture && NN.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, YN.gb)(this._emissiveTexture, uN, "EMISSIVE")
                } else uN.EMISSIVE = !1;
                if (this._lightmapTexture && NN.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, YN.gb)(this._lightmapTexture, uN, "LIGHTMAP"), uN.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, uN.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else uN.LIGHTMAP = !1;
                if (this._specularTexture && NN.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, YN.gb)(this._specularTexture, uN, "SPECULAR"), uN.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else uN.SPECULAR = !1;
                if (VN.zB().getCaps().standardDerivatives && this._bumpTexture && NN.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, YN.gb)(this._bumpTexture, uN, "BUMP"), uN.PARALLAX = this._useParallax, uN.PARALLAX_RHS = VN.useRightHandedSystem, uN.PARALLAXOCCLUSION = this._useParallaxOcclusion, uN.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else uN.BUMP = !1, uN.PARALLAX = !1, uN.PARALLAX_RHS = !1, uN.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && NN.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  uN._needUVs = !0, uN.REFRACTION = !0, uN.REFRACTIONMAP_3D = this._refractionTexture.isCube, uN.RGBDREFRACTION = this._refractionTexture.isRGBD, uN.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else uN.REFRACTION = !1;
                uN.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else uN.DIFFUSE = !1, uN.AMBIENT = !1, uN.OPACITY = !1, uN.REFLECTION = !1, uN.EMISSIVE = !1, uN.LIGHTMAP = !1, uN.BUMP = !1, uN.REFRACTION = !1;
              uN.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), uN.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, uN.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, uN.SPECULAROVERALPHA = this._useSpecularOverAlpha, uN.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, uN.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, uN.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(nN), uN.TEXTURE_REPETITION_MODE = KN.version > 1 || KN.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = uN, this._eventInfo.subMesh = eN, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (uN._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(uN), uN.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, uN.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (uN._areFresnelDirty && (NN.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (uN.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, uN.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, uN.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, uN.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, uN.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, uN.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, uN._needNormals = !0, uN.FRESNEL = !0) : uN.FRESNEL = !1), uN.AREALIGHTUSED || uN.CLUSTLIGHT_BATCH)
              for (let NN = 0; NN < nN.lightSources.length; NN++)
                if (!nN.lightSources[NN]._isReady()) return !1;
            (0, YN.ib)(nN, VN, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(nN), uN, this._applyDecalMapAfterDetailMap, this._useVertexPulling, eN.getRenderingMesh(), this._isVertexOutputInvariant), (0, YN.X)(VN, KN, this, uN, tN, null, eN.getRenderingMesh().hasThinInstances), this._eventInfo.defines = uN, this._eventInfo.mesh = nN, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, YN.T)(nN, uN, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let dN = !1;
            if (uN.isDirty) {
              const tN = uN._areLightsDisposed;
              uN.markAsProcessed();
              const ON = new TN.b;
              uN.REFLECTION && ON.addFallback(0, "REFLECTION"), uN.SPECULAR && ON.addFallback(0, "SPECULAR"), uN.BUMP && ON.addFallback(0, "BUMP"), uN.PARALLAX && ON.addFallback(1, "PARALLAX"), uN.PARALLAX_RHS && ON.addFallback(1, "PARALLAX_RHS"), uN.PARALLAXOCCLUSION && ON.addFallback(0, "PARALLAXOCCLUSION"), uN.SPECULAROVERALPHA && ON.addFallback(0, "SPECULAROVERALPHA"), uN.FOG && ON.addFallback(1, "FOG"), uN.POINTSIZE && ON.addFallback(0, "POINTSIZE"), uN.LOGARITHMICDEPTH && ON.addFallback(0, "LOGARITHMICDEPTH"), (0, YN.G)(uN, ON, this._maxSimultaneousLights), uN.SPECULARTERM && ON.addFallback(0, "SPECULARTERM"), uN.DIFFUSEFRESNEL && ON.addFallback(1, "DIFFUSEFRESNEL"), uN.OPACITYFRESNEL && ON.addFallback(2, "OPACITYFRESNEL"), uN.REFLECTIONFRESNEL && ON.addFallback(3, "REFLECTIONFRESNEL"), uN.EMISSIVEFRESNEL && ON.addFallback(4, "EMISSIVEFRESNEL"), uN.FRESNEL && ON.addFallback(4, "FRESNEL"), uN.MULTIVIEW && ON.addFallback(0, "MULTIVIEW");
              const fN = [HN.i.PositionKind];
              uN.NORMAL && fN.push(HN.i.NormalKind), uN.TANGENT && fN.push(HN.i.TangentKind);
              for (let NN = 1; NN <= 6; ++NN) uN["UV" + NN] && fN.push(`uv${1===NN?"":NN}`);
              uN.VERTEXCOLOR && fN.push(HN.i.ColorKind), (0, YN.L)(fN, nN, uN, ON), (0, YN.O)(fN, uN), (0, YN.P)(fN, nN, uN), (0, YN.H)(fN, nN, uN);
              let LN = "default";
              const BN = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                jN = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, YN.sb)(BN, jN, !1);
              const hN = ["Material", "Scene", "Mesh"],
                gN = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: uN.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = ON, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = uN, this._eventInfo.uniforms = BN, this._eventInfo.attributes = fN, this._eventInfo.samplers = jN, this._eventInfo.uniformBuffersNames = hN, this._eventInfo.customCode = void 0, this._eventInfo.mesh = nN, this._eventInfo.indexParameters = gN, this._callbackPluginEventGeneric(128, this._eventInfo), iN.c.AddUniformsAndSamplers(BN, jN), FN.c.AddUniforms(BN), FN.c.AddSamplers(jN), rN.b && (rN.b.PrepareUniforms(BN, uN), rN.b.PrepareSamplers(jN, uN)), (0, YN.tb)({
                  uniformsNames: BN,
                  uniformBuffersNames: hN,
                  samplers: jN,
                  defines: uN,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, RN.b)(BN), this._useVertexPulling) {
                const NN = eN.getRenderingMesh(),
                  nN = NN?.geometry;
                nN && (this._vertexPullingMetadata = (0, XN.f)(nN), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((NN, nN) => {
                  BN.push(`vp_${nN}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const JN = {};
              this.customShaderNameResolve && (LN = this.customShaderNameResolve(LN, BN, hN, jN, uN, fN, JN));
              const wN = uN.toString(),
                ZN = eN.effect,
                bN = VN.zB().createEffect(LN, {
                  attributes: fN,
                  uniformsNames: BN,
                  uniformBuffersNames: hN,
                  samplers: jN,
                  defines: wN,
                  fallbacks: ON,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: gN,
                  processFinalCode: JN.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: uN.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: NN._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, KN);
              if (this._eventInfo.customCode = void 0, bN)
                if (this._onEffectCreatedObservable && (cN.effect = bN, cN.subMesh = eN, this._onEffectCreatedObservable.notifyObservers(cN)), this.allowShaderHotSwapping && ZN && !bN.isReady()) {
                  if (uN.markAsUnprocessed(), dN = this.isFrozen, tN) return uN._areLightsDisposed = !0, !1
                } else VN.resetCachedMaterial(), eN.setEffect(bN, uN, this._materialContext)
            }
            return !(!eN.effect || !eN.effect.isReady()) && (uN._renderId = VN.getRenderId(), ON._wasPreviouslyReady = !dN, ON._wasPreviouslyUsingInstances = tN, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const NN = this._uniformBuffer;
            NN.addUniform("diffuseLeftColor", 4), NN.addUniform("diffuseRightColor", 4), NN.addUniform("opacityParts", 4), NN.addUniform("reflectionLeftColor", 4), NN.addUniform("reflectionRightColor", 4), NN.addUniform("refractionLeftColor", 4), NN.addUniform("refractionRightColor", 4), NN.addUniform("emissiveLeftColor", 4), NN.addUniform("emissiveRightColor", 4), NN.addUniform("vDiffuseInfos", 2), NN.addUniform("vAmbientInfos", 2), NN.addUniform("vOpacityInfos", 2), NN.addUniform("vEmissiveInfos", 2), NN.addUniform("vLightmapInfos", 2), NN.addUniform("vSpecularInfos", 2), NN.addUniform("vBumpInfos", 3), NN.addUniform("diffuseMatrix", 16), NN.addUniform("ambientMatrix", 16), NN.addUniform("opacityMatrix", 16), NN.addUniform("emissiveMatrix", 16), NN.addUniform("lightmapMatrix", 16), NN.addUniform("specularMatrix", 16), NN.addUniform("bumpMatrix", 16), NN.addUniform("vTangentSpaceParams", 2), NN.addUniform("pointSize", 1), NN.addUniform("alphaCutOff", 1), NN.addUniform("refractionMatrix", 16), NN.addUniform("vRefractionInfos", 4), NN.addUniform("vRefractionPosition", 3), NN.addUniform("vRefractionSize", 3), NN.addUniform("vSpecularColor", 4), NN.addUniform("vEmissiveColor", 3), NN.addUniform("vDiffuseColor", 4), NN.addUniform("vAmbientColor", 3), NN.addUniform("cameraInfo", 4), NN.addUniform("vTextureRepetitionHexTilingParams", 4), (0, YN.qb)(NN, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(nN, eN, tN) {
            const ON = this.UW(),
              VN = tN.materialDefines;
            if (!VN) return;
            const HN = tN.effect;
            if (!HN) return;
            this._activeEffect = HN, eN.getMeshUniformBuffer().bindToEffect(HN, "Mesh"), eN.transferToEffect(nN), this._uniformBuffer.bindToEffect(HN, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, ON, eN, nN, this.isFrozen), iN.c.Bind(ON.zB().currentRenderPassId, this._activeEffect, eN, nN, this);
            const FN = ON.activeCamera;
            FN ? this._uniformBuffer.updateFloat4("cameraInfo", FN.minZ, FN.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const fN = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", fN[0], fN[1], fN[2], fN[3]), this._eventInfo.subMesh = tN, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), VN.OBJECTSPACE_NORMALMAP && (nN.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const rN = this._mustRebind(ON, HN, tN, eN.visibility),
              dN = ON.zB()._features.needToAlwaysBindUniformBuffers;
            (0, YN.f)(eN, HN), this._vertexPullingMetadata && (0, XN.c)(HN, this._vertexPullingMetadata);
            const LN = this._uniformBuffer;
            if (rN) {
              if (this.bindViewProjection(HN), !LN.useUbo || !this.isFrozen || !LN.isSync || tN._drawWrapper._forceRebindOnNextCall) {
                if (NN.FresnelEnabled && VN.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (LN.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), LN.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const NN = KN.l.Color3[0];
                    NN.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), LN.updateColor4("opacityParts", NN, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (LN.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), LN.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (LN.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), LN.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (LN.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), LN.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (VN.ALPHATEST && LN.updateFloat("alphaCutOff", this.alphaCutOff), ON.texturesEnabled && (this._diffuseTexture && NN.DiffuseTextureEnabled && (LN.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, YN.E)(this._diffuseTexture, LN, "diffuse")), this._ambientTexture && NN.AmbientTextureEnabled && (LN.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, YN.E)(this._ambientTexture, LN, "ambient")), this._opacityTexture && NN.OpacityTextureEnabled && (LN.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, YN.E)(this._opacityTexture, LN, "opacity")), (0, YN.l)(ON, VN, LN, KN.d.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && NN.ReflectionTextureEnabled || LN.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && NN.EmissiveTextureEnabled && (LN.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, YN.E)(this._emissiveTexture, LN, "emissive")), this._lightmapTexture && NN.LightmapTextureEnabled && (LN.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, YN.E)(this._lightmapTexture, LN, "lightmap")), this._specularTexture && NN.SpecularTextureEnabled && (LN.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, YN.E)(this._specularTexture, LN, "specular")), this._bumpTexture && ON.zB().getCaps().standardDerivatives && NN.BumpTextureEnabled && (LN.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, YN.E)(this._bumpTexture, LN, "bump"), ON._mirroredCameraPosition ? LN.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : LN.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && NN.RefractionTextureEnabled)) {
                  let NN = 1;
                  if (this._refractionTexture.isCube || (LN.OtN("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (NN = this._refractionTexture.depth)), LN.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, NN, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const NN = this._refractionTexture;
                    LN.updateVector3("vRefractionPosition", NN.boundingBoxPosition), LN.updateVector3("vRefractionSize", NN.boundingBoxSize)
                  }
                }
                this.pointsCloud && LN.updateFloat("pointSize", this.pointSize), LN.updateColor4("vSpecularColor", this.specularColor, this.specularPower), LN.updateColor3("vEmissiveColor", NN.EmissiveTextureEnabled ? this.emissiveColor : KN.d.BlackReadOnly), LN.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), ON.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), LN.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              ON.texturesEnabled && (this._diffuseTexture && NN.DiffuseTextureEnabled && HN.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && NN.AmbientTextureEnabled && HN.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && NN.OpacityTextureEnabled && HN.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && NN.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? HN.setTexture("reflectionCubeSampler", this._reflectionTexture) : HN.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && NN.EmissiveTextureEnabled && HN.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && NN.LightmapTextureEnabled && HN.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && NN.SpecularTextureEnabled && HN.setTexture("specularSampler", this._specularTexture), this._bumpTexture && ON.zB().getCaps().standardDerivatives && NN.BumpTextureEnabled && HN.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && NN.RefractionTextureEnabled && (this._refractionTexture.isCube ? HN.setTexture("refractionCubeSampler", this._refractionTexture) : HN.setTexture("refraction2DSampler", this._refractionTexture))), this.UW().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(eN) && this.UW().depthPeelingRenderer.bind(HN), this._eventInfo.subMesh = tN, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, RN.d)(HN, this, ON), this.bindEyePosition(HN)
            } else dN && (this._needToBindSceneUbo = !0);
            !rN && this.isFrozen && !dN || !ON.lightsEnabled || this._disableLighting || (0, YN.t)(ON, eN, HN, VN, this._maxSimultaneousLights), !rN && this.isFrozen || ((ON.fogEnabled && eN.applyFog && ON.fogMode !== uN.h.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || eN.receiveShadows || VN.PREPASS || VN.CLUSTLIGHT_BATCH) && this.bindView(HN), (0, YN.j)(ON, eN, HN), VN.NUM_MORPH_INFLUENCERS && (0, YN.y)(eN, HN), VN.BAKED_VERTEX_ANIMATION_TEXTURE && eN.bakedVertexAnimationManager?.bind(HN, VN.INSTANCES), this.useLogarithmicDepth && (0, YN.x)(VN, HN, ON), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(eN, this._activeEffect, tN), LN.update()
          }
          _canBindRunFollower(nN, eN, tN, ON, VN) {
            const uN = nN.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === NN.prototype.isReadyForSubMesh && this.bindForSubMesh === NN.prototype.bindForSubMesh && this._mustRebind === BN.d.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !eN._features.needToAlwaysBindUniformBuffers && !(uN && uN.enabled && uN.currentRTisSceneRT) && !iN.c._Configurations[eN.currentRenderPassId] && !ON.materialDefines?.OBJECTSPACE_NORMALMAP && !tN.skeleton && !VN._bonesComputationForcedToCPU
          }
          _bindRunFollower(NN, nN, eN, tN) {
            this._activeEffect = tN, nN.getMeshUniformBuffer().bindToEffect(tN, "Mesh"), nN.transferToEffect(NN);
            const ON = this._uniformBuffer;
            ON.bindToEffect(tN, "Material");
            const VN = this._scene.activeCamera;
            VN ? ON.updateFloat4("cameraInfo", VN.minZ, VN.maxZ, 0, 0) : ON.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const uN = this.textureRepetitionHexTilingParams;
            ON.updateFloat4("vTextureRepetitionHexTilingParams", uN[0], uN[1], uN[2], uN[3]), this._afterBind(nN, tN, eN), ON.update()
          }
          getAnimatables() {
            const NN = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && NN.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && NN.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && NN.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && NN.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && NN.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && NN.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && NN.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && NN.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && NN.push(this._refractionTexture), NN
          }
          getActiveTextures() {
            const NN = super.getActiveTextures();
            return this._diffuseTexture && NN.push(this._diffuseTexture), this._ambientTexture && NN.push(this._ambientTexture), this._opacityTexture && NN.push(this._opacityTexture), this._reflectionTexture && NN.push(this._reflectionTexture), this._emissiveTexture && NN.push(this._emissiveTexture), this._specularTexture && NN.push(this._specularTexture), this._bumpTexture && NN.push(this._bumpTexture), this._lightmapTexture && NN.push(this._lightmapTexture), this._refractionTexture && NN.push(this._refractionTexture), NN
          }
          hasTexture(NN) {
            return !!super.hasTexture(NN) || (this._diffuseTexture === NN || (this._ambientTexture === NN || (this._opacityTexture === NN || (this._reflectionTexture === NN || (this._emissiveTexture === NN || (this._specularTexture === NN || (this._bumpTexture === NN || (this._lightmapTexture === NN || this._refractionTexture === NN))))))))
          }
          dispose(NN, nN) {
            nN && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(NN, nN)
          }
          clone(nN) {
            let eN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const ON = gN.b.Clone((() => new NN(nN, this.UW())), this, {
              cloneTexturesOnlyOnce: eN
            });
            return ON.name = nN, ON.id = nN, this.stencil.copyTo(ON.stencil), this._clonePlugins(ON, tN), ON
          }
          static Parse(nN, eN, tN) {
            const ON = gN.b.Parse((() => new NN(nN.name, eN)), nN, eN, tN);
            return nN.stencil && ON.stencil.parse(nN.stencil, eN, tN), dN.c._ParsePlugins(nN, ON, eN, tN), ON
          }
          static get DiffuseTextureEnabled() {
            return jN.d.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(NN) {
            jN.d.DiffuseTextureEnabled = NN
          }
          static get DetailTextureEnabled() {
            return jN.d.DetailTextureEnabled
          }
          static set DetailTextureEnabled(NN) {
            jN.d.DetailTextureEnabled = NN
          }
          static get AmbientTextureEnabled() {
            return jN.d.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(NN) {
            jN.d.AmbientTextureEnabled = NN
          }
          static get OpacityTextureEnabled() {
            return jN.d.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(NN) {
            jN.d.OpacityTextureEnabled = NN
          }
          static get ReflectionTextureEnabled() {
            return jN.d.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(NN) {
            jN.d.ReflectionTextureEnabled = NN
          }
          static get EmissiveTextureEnabled() {
            return jN.d.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(NN) {
            jN.d.EmissiveTextureEnabled = NN
          }
          static get SpecularTextureEnabled() {
            return jN.d.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(NN) {
            jN.d.SpecularTextureEnabled = NN
          }
          static get BumpTextureEnabled() {
            return jN.d.BumpTextureEnabled
          }
          static set BumpTextureEnabled(NN) {
            jN.d.BumpTextureEnabled = NN
          }
          static get LightmapTextureEnabled() {
            return jN.d.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(NN) {
            jN.d.LightmapTextureEnabled = NN
          }
          static get RefractionTextureEnabled() {
            return jN.d.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(NN) {
            jN.d.RefractionTextureEnabled = NN
          }
          static get ColorGradingTextureEnabled() {
            return jN.d.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(NN) {
            jN.d.ColorGradingTextureEnabled = NN
          }
          static get FresnelEnabled() {
            return jN.d.FresnelEnabled
          }
          static set FresnelEnabled(NN) {
            jN.d.FresnelEnabled = NN
          }
        }, nN = new WeakMap, fN = new WeakMap, LN = new WeakMap, wN = new WeakMap, ZN = new WeakMap, bN = new WeakMap, GN = new WeakMap, sN = new WeakMap, oN = new WeakMap, MN = new WeakMap, DN = new WeakMap, pN = new WeakMap, vN = new WeakMap, IN = new WeakMap, SN = new WeakMap, kN = new WeakMap, UN = new WeakMap, QN = new WeakMap, lN = new WeakMap, xN = new WeakMap, aN = new WeakMap, PN = new WeakMap, EN = new WeakMap, mN = new WeakMap, WN = new WeakMap, zN = new WeakMap, qN = new WeakMap, AN = new WeakMap, Nn = new WeakMap, nn = new WeakMap, en = new WeakMap, tn = new WeakMap, (() => {
          const nN = "function" === typeof Symbol && Symbol.metadata ? Object.create(se[Symbol.metadata] ?? null) : void 0;
          On = [(0, ON.u)("diffuseTexture")], Vn = [(0, ON.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], un = [(0, ON.u)("ambientTexture")], Kn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], Hn = [(0, ON.u)("opacityTexture")], Fn = [(0, ON.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], fn = [(0, ON.u)("reflectionTexture")], rn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], dn = [(0, ON.u)("emissiveTexture")], Ln = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], Bn = [(0, ON.u)("specularTexture")], jn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], Tn = [(0, ON.u)("bumpTexture")], hn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], Rn = [(0, ON.u)("lightmapTexture")], Xn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], Yn = [(0, ON.u)("refractionTexture")], gn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], Jn = [(0, ON.h)("ambient")], wn = [(0, ON.h)("diffuse")], Zn = [(0, ON.h)("specular")], bn = [(0, ON.h)("emissive")], Gn = [(0, ON.A)()], sn = [(0, ON.A)("useAlphaFromDiffuseTexture")], cn = [() => ({
            init(NN) {
              return void 0 === NN && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = NN), NN
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(NN) {
              this._useAlphaFromDiffuseTexture = NN
            }
          })], yn = [(0, ON.A)("useEmissiveAsIllumination")], Cn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], Mn = [(0, ON.A)("linkEmissiveWithDiffuse")], Dn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], pn = [(0, ON.A)("useSpecularOverAlpha")], vn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], In = [(0, ON.A)("useReflectionOverAlpha")], Sn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], kn = [(0, ON.A)("disableLighting")], Un = [(0, ON.c)("_markAllSubMeshesAsLightsDirty")], Qn = [(0, ON.A)("useObjectSpaceNormalMap")], xn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], an = [(0, ON.A)("useParallax")], Pn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], En = [(0, ON.A)("useParallaxOcclusion")], mn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], Wn = [(0, ON.A)()], zn = [(0, ON.A)("roughness")], qn = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], An = [(0, ON.A)()], Ne = [(0, ON.A)()], ne = [(0, ON.A)()], ee = [(0, ON.A)("useLightmapAsShadowmap")], te = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], Oe = [(0, ON.k)("diffuseFresnelParameters")], Ve = [(0, ON.c)("_markAllSubMeshesAsFresnelDirty")], ue = [(0, ON.k)("opacityFresnelParameters")], Ke = [(0, ON.c)("_markAllSubMeshesAsFresnelAndMiscDirty")], He = [(0, ON.k)("reflectionFresnelParameters")], Fe = [(0, ON.c)("_markAllSubMeshesAsFresnelDirty")], fe = [(0, ON.k)("refractionFresnelParameters")], re = [(0, ON.c)("_markAllSubMeshesAsFresnelDirty")], de = [(0, ON.k)("emissiveFresnelParameters")], Le = [(0, ON.c)("_markAllSubMeshesAsFresnelDirty")], Be = [(0, ON.A)("useReflectionFresnelFromSpecular")], je = [(0, ON.c)("_markAllSubMeshesAsFresnelDirty")], Te = [(0, ON.A)("useGlossinessFromSpecularMapAlpha")], he = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], Re = [(0, ON.A)("maxSimultaneousLights")], Xe = [(0, ON.c)("_markAllSubMeshesAsLightsDirty")], Ye = [(0, ON.A)("invertNormalMapX")], ge = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], Je = [(0, ON.A)("invertNormalMapY")], ie = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], we = [(0, ON.A)("twoSidedLighting")], Ze = [(0, ON.c)("_markAllSubMeshesAsTexturesDirty")], be = [(0, ON.A)("applyDecalMapAfterDetailMap")], Ge = [(0, ON.c)("_markAllSubMeshesAsMiscDirty")], (0, tN.i)(NN, null, Vn, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "diffuseTexture" in NN,
              get: NN => NN.diffuseTexture,
              set: (NN, nN) => {
                NN.diffuseTexture = nN
              }
            },
            metadata: nN
          }, ye, Ce), (0, tN.i)(NN, null, Kn, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "ambientTexture" in NN,
              get: NN => NN.ambientTexture,
              set: (NN, nN) => {
                NN.ambientTexture = nN
              }
            },
            metadata: nN
          }, pe, ve), (0, tN.i)(NN, null, Fn, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "opacityTexture" in NN,
              get: NN => NN.opacityTexture,
              set: (NN, nN) => {
                NN.opacityTexture = nN
              }
            },
            metadata: nN
          }, ke, Ue), (0, tN.i)(NN, null, rn, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "reflectionTexture" in NN,
              get: NN => NN.reflectionTexture,
              set: (NN, nN) => {
                NN.reflectionTexture = nN
              }
            },
            metadata: nN
          }, xe, ae), (0, tN.i)(NN, null, Ln, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "emissiveTexture" in NN,
              get: NN => NN.emissiveTexture,
              set: (NN, nN) => {
                NN.emissiveTexture = nN
              }
            },
            metadata: nN
          }, me, We), (0, tN.i)(NN, null, jn, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "specularTexture" in NN,
              get: NN => NN.specularTexture,
              set: (NN, nN) => {
                NN.specularTexture = nN
              }
            },
            metadata: nN
          }, Ae, Nt), (0, tN.i)(NN, null, hn, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "bumpTexture" in NN,
              get: NN => NN.bumpTexture,
              set: (NN, nN) => {
                NN.bumpTexture = nN
              }
            },
            metadata: nN
          }, tt, Ot), (0, tN.i)(NN, null, Xn, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "lightmapTexture" in NN,
              get: NN => NN.lightmapTexture,
              set: (NN, nN) => {
                NN.lightmapTexture = nN
              }
            },
            metadata: nN
          }, Kt, Ht), (0, tN.i)(NN, null, gn, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "refractionTexture" in NN,
              get: NN => NN.refractionTexture,
              set: (NN, nN) => {
                NN.refractionTexture = nN
              }
            },
            metadata: nN
          }, rt, dt), (0, tN.i)(NN, null, cn, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "useAlphaFromDiffuseTexture" in NN,
              get: NN => NN.useAlphaFromDiffuseTexture,
              set: (NN, nN) => {
                NN.useAlphaFromDiffuseTexture = nN
              }
            },
            metadata: nN
          }, Zt, bt), (0, tN.i)(NN, null, Cn, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: NN => "useEmissiveAsIllumination" in NN,
              get: NN => NN.useEmissiveAsIllumination,
              set: (NN, nN) => {
                NN.useEmissiveAsIllumination = nN
              }
            },
            metadata: nN
          }, ct, ot), (0, tN.i)(NN, null, Dn, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: NN => "linkEmissiveWithDiffuse" in NN,
              get: NN => NN.linkEmissiveWithDiffuse,
              set: (NN, nN) => {
                NN.linkEmissiveWithDiffuse = nN
              }
            },
            metadata: nN
          }, Mt, Dt), (0, tN.i)(NN, null, vn, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: NN => "useSpecularOverAlpha" in NN,
              get: NN => NN.useSpecularOverAlpha,
              set: (NN, nN) => {
                NN.useSpecularOverAlpha = nN
              }
            },
            metadata: nN
          }, It, St), (0, tN.i)(NN, null, Sn, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: NN => "useReflectionOverAlpha" in NN,
              get: NN => NN.useReflectionOverAlpha,
              set: (NN, nN) => {
                NN.useReflectionOverAlpha = nN
              }
            },
            metadata: nN
          }, Qt, lt), (0, tN.i)(NN, null, Un, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: NN => "disableLighting" in NN,
              get: NN => NN.disableLighting,
              set: (NN, nN) => {
                NN.disableLighting = nN
              }
            },
            metadata: nN
          }, Et, mt), (0, tN.i)(NN, null, xn, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: NN => "useObjectSpaceNormalMap" in NN,
              get: NN => NN.useObjectSpaceNormalMap,
              set: (NN, nN) => {
                NN.useObjectSpaceNormalMap = nN
              }
            },
            metadata: nN
          }, qt, At), (0, tN.i)(NN, null, Pn, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: NN => "useParallax" in NN,
              get: NN => NN.useParallax,
              set: (NN, nN) => {
                NN.useParallax = nN
              }
            },
            metadata: nN
          }, eO, tO), (0, tN.i)(NN, null, mn, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: NN => "useParallaxOcclusion" in NN,
              get: NN => NN.useParallaxOcclusion,
              set: (NN, nN) => {
                NN.useParallaxOcclusion = nN
              }
            },
            metadata: nN
          }, uO, KO), (0, tN.i)(NN, null, qn, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: NN => "roughness" in NN,
              get: NN => NN.roughness,
              set: (NN, nN) => {
                NN.roughness = nN
              }
            },
            metadata: nN
          }, dO, LO), (0, tN.i)(NN, null, te, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: NN => "useLightmapAsShadowmap" in NN,
              get: NN => NN.useLightmapAsShadowmap,
              set: (NN, nN) => {
                NN.useLightmapAsShadowmap = nN
              }
            },
            metadata: nN
          }, JO, iO), (0, tN.i)(NN, null, Ve, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: NN => "diffuseFresnelParameters" in NN,
              get: NN => NN.diffuseFresnelParameters,
              set: (NN, nN) => {
                NN.diffuseFresnelParameters = nN
              }
            },
            metadata: nN
          }, bO, GO), (0, tN.i)(NN, null, Ke, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: NN => "opacityFresnelParameters" in NN,
              get: NN => NN.opacityFresnelParameters,
              set: (NN, nN) => {
                NN.opacityFresnelParameters = nN
              }
            },
            metadata: nN
          }, oO, yO), (0, tN.i)(NN, null, Fe, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: NN => "reflectionFresnelParameters" in NN,
              get: NN => NN.reflectionFresnelParameters,
              set: (NN, nN) => {
                NN.reflectionFresnelParameters = nN
              }
            },
            metadata: nN
          }, DO, pO), (0, tN.i)(NN, null, re, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: NN => "refractionFresnelParameters" in NN,
              get: NN => NN.refractionFresnelParameters,
              set: (NN, nN) => {
                NN.refractionFresnelParameters = nN
              }
            },
            metadata: nN
          }, SO, kO), (0, tN.i)(NN, null, Le, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: NN => "emissiveFresnelParameters" in NN,
              get: NN => NN.emissiveFresnelParameters,
              set: (NN, nN) => {
                NN.emissiveFresnelParameters = nN
              }
            },
            metadata: nN
          }, lO, xO), (0, tN.i)(NN, null, je, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: NN => "useReflectionFresnelFromSpecular" in NN,
              get: NN => NN.useReflectionFresnelFromSpecular,
              set: (NN, nN) => {
                NN.useReflectionFresnelFromSpecular = nN
              }
            },
            metadata: nN
          }, EO, mO), (0, tN.i)(NN, null, he, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: NN => "useGlossinessFromSpecularMapAlpha" in NN,
              get: NN => NN.useGlossinessFromSpecularMapAlpha,
              set: (NN, nN) => {
                NN.useGlossinessFromSpecularMapAlpha = nN
              }
            },
            metadata: nN
          }, qO, AO), (0, tN.i)(NN, null, Xe, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: NN => "maxSimultaneousLights" in NN,
              get: NN => NN.maxSimultaneousLights,
              set: (NN, nN) => {
                NN.maxSimultaneousLights = nN
              }
            },
            metadata: nN
          }, eV, tV), (0, tN.i)(NN, null, ge, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: NN => "invertNormalMapX" in NN,
              get: NN => NN.invertNormalMapX,
              set: (NN, nN) => {
                NN.invertNormalMapX = nN
              }
            },
            metadata: nN
          }, uV, KV), (0, tN.i)(NN, null, ie, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: NN => "invertNormalMapY" in NN,
              get: NN => NN.invertNormalMapY,
              set: (NN, nN) => {
                NN.invertNormalMapY = nN
              }
            },
            metadata: nN
          }, fV, rV), (0, tN.i)(NN, null, Ze, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: NN => "twoSidedLighting" in NN,
              get: NN => NN.twoSidedLighting,
              set: (NN, nN) => {
                NN.twoSidedLighting = nN
              }
            },
            metadata: nN
          }, BV, jV), (0, tN.i)(NN, null, Ge, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: NN => "applyDecalMapAfterDetailMap" in NN,
              get: NN => NN.applyDecalMapAfterDetailMap,
              set: (NN, nN) => {
                NN.applyDecalMapAfterDetailMap = nN
              }
            },
            metadata: nN
          }, RV, XV), (0, tN.i)(null, null, On, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "_diffuseTexture" in NN,
              get: NN => NN._diffuseTexture,
              set: (NN, nN) => {
                NN._diffuseTexture = nN
              }
            },
            metadata: nN
          }, ce, oe), (0, tN.i)(null, null, un, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "_ambientTexture" in NN,
              get: NN => NN._ambientTexture,
              set: (NN, nN) => {
                NN._ambientTexture = nN
              }
            },
            metadata: nN
          }, Me, De), (0, tN.i)(null, null, Hn, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "_opacityTexture" in NN,
              get: NN => NN._opacityTexture,
              set: (NN, nN) => {
                NN._opacityTexture = nN
              }
            },
            metadata: nN
          }, Ie, Se), (0, tN.i)(null, null, fn, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "_reflectionTexture" in NN,
              get: NN => NN._reflectionTexture,
              set: (NN, nN) => {
                NN._reflectionTexture = nN
              }
            },
            metadata: nN
          }, Qe, le), (0, tN.i)(null, null, dn, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "_emissiveTexture" in NN,
              get: NN => NN._emissiveTexture,
              set: (NN, nN) => {
                NN._emissiveTexture = nN
              }
            },
            metadata: nN
          }, Pe, Ee), (0, tN.i)(null, null, Bn, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "_specularTexture" in NN,
              get: NN => NN._specularTexture,
              set: (NN, nN) => {
                NN._specularTexture = nN
              }
            },
            metadata: nN
          }, ze, qe), (0, tN.i)(null, null, Tn, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "_bumpTexture" in NN,
              get: NN => NN._bumpTexture,
              set: (NN, nN) => {
                NN._bumpTexture = nN
              }
            },
            metadata: nN
          }, nt, et), (0, tN.i)(null, null, Rn, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "_lightmapTexture" in NN,
              get: NN => NN._lightmapTexture,
              set: (NN, nN) => {
                NN._lightmapTexture = nN
              }
            },
            metadata: nN
          }, Vt, ut), (0, tN.i)(null, null, Yn, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "_refractionTexture" in NN,
              get: NN => NN._refractionTexture,
              set: (NN, nN) => {
                NN._refractionTexture = nN
              }
            },
            metadata: nN
          }, Ft, ft), (0, tN.i)(null, null, Jn, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "ambientColor" in NN,
              get: NN => NN.ambientColor,
              set: (NN, nN) => {
                NN.ambientColor = nN
              }
            },
            metadata: nN
          }, Lt, Bt), (0, tN.i)(null, null, wn, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "diffuseColor" in NN,
              get: NN => NN.diffuseColor,
              set: (NN, nN) => {
                NN.diffuseColor = nN
              }
            },
            metadata: nN
          }, jt, Tt), (0, tN.i)(null, null, Zn, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "specularColor" in NN,
              get: NN => NN.specularColor,
              set: (NN, nN) => {
                NN.specularColor = nN
              }
            },
            metadata: nN
          }, ht, Rt), (0, tN.i)(null, null, bn, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "emissiveColor" in NN,
              get: NN => NN.emissiveColor,
              set: (NN, nN) => {
                NN.emissiveColor = nN
              }
            },
            metadata: nN
          }, Xt, Yt), (0, tN.i)(null, null, Gn, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: NN => "specularPower" in NN,
              get: NN => NN.specularPower,
              set: (NN, nN) => {
                NN.specularPower = nN
              }
            },
            metadata: nN
          }, gt, Jt), (0, tN.i)(null, null, sn, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: NN => "_useAlphaFromDiffuseTexture" in NN,
              get: NN => NN._useAlphaFromDiffuseTexture,
              set: (NN, nN) => {
                NN._useAlphaFromDiffuseTexture = nN
              }
            },
            metadata: nN
          }, it, wt), (0, tN.i)(null, null, yn, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: NN => "_useEmissiveAsIllumination" in NN,
              get: NN => NN._useEmissiveAsIllumination,
              set: (NN, nN) => {
                NN._useEmissiveAsIllumination = nN
              }
            },
            metadata: nN
          }, Gt, st), (0, tN.i)(null, null, Mn, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: NN => "_linkEmissiveWithDiffuse" in NN,
              get: NN => NN._linkEmissiveWithDiffuse,
              set: (NN, nN) => {
                NN._linkEmissiveWithDiffuse = nN
              }
            },
            metadata: nN
          }, yt, Ct), (0, tN.i)(null, null, pn, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: NN => "_useSpecularOverAlpha" in NN,
              get: NN => NN._useSpecularOverAlpha,
              set: (NN, nN) => {
                NN._useSpecularOverAlpha = nN
              }
            },
            metadata: nN
          }, pt, vt), (0, tN.i)(null, null, In, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: NN => "_useReflectionOverAlpha" in NN,
              get: NN => NN._useReflectionOverAlpha,
              set: (NN, nN) => {
                NN._useReflectionOverAlpha = nN
              }
            },
            metadata: nN
          }, kt, Ut), (0, tN.i)(null, null, kn, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: NN => "_disableLighting" in NN,
              get: NN => NN._disableLighting,
              set: (NN, nN) => {
                NN._disableLighting = nN
              }
            },
            metadata: nN
          }, xt, Pt), (0, tN.i)(null, null, Qn, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: NN => "_useObjectSpaceNormalMap" in NN,
              get: NN => NN._useObjectSpaceNormalMap,
              set: (NN, nN) => {
                NN._useObjectSpaceNormalMap = nN
              }
            },
            metadata: nN
          }, Wt, zt), (0, tN.i)(null, null, an, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: NN => "_useParallax" in NN,
              get: NN => NN._useParallax,
              set: (NN, nN) => {
                NN._useParallax = nN
              }
            },
            metadata: nN
          }, NO, nO), (0, tN.i)(null, null, En, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: NN => "_useParallaxOcclusion" in NN,
              get: NN => NN._useParallaxOcclusion,
              set: (NN, nN) => {
                NN._useParallaxOcclusion = nN
              }
            },
            metadata: nN
          }, OO, VO), (0, tN.i)(null, null, Wn, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: NN => "parallaxScaleBias" in NN,
              get: NN => NN.parallaxScaleBias,
              set: (NN, nN) => {
                NN.parallaxScaleBias = nN
              }
            },
            metadata: nN
          }, HO, FO), (0, tN.i)(null, null, zn, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: NN => "_roughness" in NN,
              get: NN => NN._roughness,
              set: (NN, nN) => {
                NN._roughness = nN
              }
            },
            metadata: nN
          }, fO, rO), (0, tN.i)(null, null, An, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: NN => "indexOfRefraction" in NN,
              get: NN => NN.indexOfRefraction,
              set: (NN, nN) => {
                NN.indexOfRefraction = nN
              }
            },
            metadata: nN
          }, BO, jO), (0, tN.i)(null, null, Ne, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: NN => "invertRefractionY" in NN,
              get: NN => NN.invertRefractionY,
              set: (NN, nN) => {
                NN.invertRefractionY = nN
              }
            },
            metadata: nN
          }, TO, hO), (0, tN.i)(null, null, ne, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: NN => "alphaCutOff" in NN,
              get: NN => NN.alphaCutOff,
              set: (NN, nN) => {
                NN.alphaCutOff = nN
              }
            },
            metadata: nN
          }, RO, XO), (0, tN.i)(null, null, ee, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: NN => "_useLightmapAsShadowmap" in NN,
              get: NN => NN._useLightmapAsShadowmap,
              set: (NN, nN) => {
                NN._useLightmapAsShadowmap = nN
              }
            },
            metadata: nN
          }, YO, gO), (0, tN.i)(null, null, Oe, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: NN => "_diffuseFresnelParameters" in NN,
              get: NN => NN._diffuseFresnelParameters,
              set: (NN, nN) => {
                NN._diffuseFresnelParameters = nN
              }
            },
            metadata: nN
          }, wO, ZO), (0, tN.i)(null, null, ue, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: NN => "_opacityFresnelParameters" in NN,
              get: NN => NN._opacityFresnelParameters,
              set: (NN, nN) => {
                NN._opacityFresnelParameters = nN
              }
            },
            metadata: nN
          }, sO, cO), (0, tN.i)(null, null, He, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: NN => "_reflectionFresnelParameters" in NN,
              get: NN => NN._reflectionFresnelParameters,
              set: (NN, nN) => {
                NN._reflectionFresnelParameters = nN
              }
            },
            metadata: nN
          }, CO, MO), (0, tN.i)(null, null, fe, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: NN => "_refractionFresnelParameters" in NN,
              get: NN => NN._refractionFresnelParameters,
              set: (NN, nN) => {
                NN._refractionFresnelParameters = nN
              }
            },
            metadata: nN
          }, vO, IO), (0, tN.i)(null, null, de, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: NN => "_emissiveFresnelParameters" in NN,
              get: NN => NN._emissiveFresnelParameters,
              set: (NN, nN) => {
                NN._emissiveFresnelParameters = nN
              }
            },
            metadata: nN
          }, UO, QO), (0, tN.i)(null, null, Be, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: NN => "_useReflectionFresnelFromSpecular" in NN,
              get: NN => NN._useReflectionFresnelFromSpecular,
              set: (NN, nN) => {
                NN._useReflectionFresnelFromSpecular = nN
              }
            },
            metadata: nN
          }, aO, PO), (0, tN.i)(null, null, Te, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: NN => "_useGlossinessFromSpecularMapAlpha" in NN,
              get: NN => NN._useGlossinessFromSpecularMapAlpha,
              set: (NN, nN) => {
                NN._useGlossinessFromSpecularMapAlpha = nN
              }
            },
            metadata: nN
          }, WO, zO), (0, tN.i)(null, null, Re, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: NN => "_maxSimultaneousLights" in NN,
              get: NN => NN._maxSimultaneousLights,
              set: (NN, nN) => {
                NN._maxSimultaneousLights = nN
              }
            },
            metadata: nN
          }, NV, nV), (0, tN.i)(null, null, Ye, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: NN => "_invertNormalMapX" in NN,
              get: NN => NN._invertNormalMapX,
              set: (NN, nN) => {
                NN._invertNormalMapX = nN
              }
            },
            metadata: nN
          }, OV, VV), (0, tN.i)(null, null, Je, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: NN => "_invertNormalMapY" in NN,
              get: NN => NN._invertNormalMapY,
              set: (NN, nN) => {
                NN._invertNormalMapY = nN
              }
            },
            metadata: nN
          }, HV, FV), (0, tN.i)(null, null, we, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: NN => "_twoSidedLighting" in NN,
              get: NN => NN._twoSidedLighting,
              set: (NN, nN) => {
                NN._twoSidedLighting = nN
              }
            },
            metadata: nN
          }, dV, LV), (0, tN.i)(null, null, be, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: NN => "_applyDecalMapAfterDetailMap" in NN,
              get: NN => NN._applyDecalMapAfterDetailMap,
              set: (NN, nN) => {
                NN._applyDecalMapAfterDetailMap = nN
              }
            },
            metadata: nN
          }, TV, hV), nN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nN
          })
        })(), NN.ForceGLSL = !1, NN._ShaderLoader = new JN.c((() => [Promise.all([eN.e(683), eN.e(682)]).then((() => eN(58095))), Promise.all([eN.e(688), eN.e(684), eN.e(697), eN.e(687)]).then((() => eN(58284)))]), (() => [Promise.all([eN.e(704), eN.e(699)]).then((() => eN(58436))), Promise.all([eN.e(705), eN.e(715), eN.e(701)]).then((() => eN(58645)))])), NN
      })(),
      DN = !1;

    function pN() {
      DN || (DN = !0, (0, rN.f)(), (0, GN.e)("BABYLON.StandardMaterial", MN), uN.h.DefaultMaterialFactory = NN => new MN("default material", NN))
    }
    Object.getOwnPropertyDescriptor(MN.prototype, "decalMap") || Object.defineProperty(MN.prototype, "decalMap", (0, sN.g)("StandardMaterial", "decalMap"))
  },
  45151: (NN, nN, eN) => {
    function tN(NN) {
      return class extends NN {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    eN.d(nN, {
      b: () => tN
    })
  },
  45140: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      constructor(NN, nN) {
        this._webGL = {
          load: NN,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: nN,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(NN) {
        const nN = 1 === NN ? this._webGPU : this._webGL;
        return nN.loaded ? void 0 : async () => {
          await this._loadAsync(nN)
        }
      }
      async _loadAsync(NN) {
        if (NN.loaded) return;
        let nN = NN.loadPromise;
        const eN = null === nN;
        eN && (nN = Promise.all(NN.load()), NN.loadPromise = nN);
        let tN = !1;
        try {
          await nN, tN = !0
        } finally {
          eN && this._completeLoad(NN, tN)
        }
      }
      _completeLoad(NN, nN) {
        NN.loaded = nN, NN.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);