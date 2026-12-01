export const id = 309;
export const ids = [309];
export const modules = {
  43177: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF
    });
    var HF = pF(42818);

    function oF(FF) {
      return class extends FF {
        constructor() {
          super(...arguments);
          const FF = new.target;
          if (!FF[Symbol.metadata]) {
            const jF = Object.getPrototypeOf(FF)?.[Symbol.metadata];
            FF[Symbol.metadata] = jF ? Object.create(jF) : {}
          }
          const jF = (0, HF.c)(FF[Symbol.metadata]);
          jF._imageProcessingConfiguration || (jF._imageProcessingConfiguration = {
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
          FF !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !FF && this.TE ? this._imageProcessingConfiguration = this.TE().imageProcessingConfiguration : FF && (this._imageProcessingConfiguration = FF), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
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
  43064: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      d: () => oF
    });
    var HF = pF(43071);

    function oF(FF) {
      return class extends FF {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class vF extends HF.d {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  43138: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => qF
    });
    var HF = pF(42813),
      oF = pF(43073),
      vF = pF(42815),
      WF = pF(43127),
      tF = pF(43071),
      KF = pF(43145),
      zF = pF(43115);
    class CF extends tF.d {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let qF = (() => {
      var FF, jF, pF, tF;
      let qF, gF, iF, lF, sF, ZF, yF = KF.d,
        JF = [],
        RF = [],
        DF = [],
        hF = [],
        bF = [],
        OF = [],
        YF = [],
        XF = [],
        QF = [],
        mF = [],
        IF = [],
        MF = [];
      return FF = class extends yF {
        get texture() {
          return (0, HF.b)(this, jF, "f")
        }
        set texture(FF) {
          (0, HF.e)(this, jF, FF, "f")
        }
        get normalBlendMethod() {
          return (0, HF.b)(this, pF, "f")
        }
        set normalBlendMethod(FF) {
          (0, HF.e)(this, pF, FF, "f")
        }
        get isEnabled() {
          return (0, HF.b)(this, tF, "f")
        }
        set isEnabled(FF) {
          (0, HF.e)(this, tF, FF, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(FF) {
          let vF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(FF, "DetailMap", 140, new CF, vF), this._texture = null, jF.set(this, (0, HF.k)(this, JF, void 0)), this.diffuseBlendLevel = ((0, HF.k)(this, RF), (0, HF.k)(this, DF, 1)), this.roughnessBlendLevel = ((0, HF.k)(this, hF), (0, HF.k)(this, bF, 1)), this.bumpLevel = ((0, HF.k)(this, OF), (0, HF.k)(this, YF, 1)), this._normalBlendMethod = ((0, HF.k)(this, XF), oF.d.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), pF.set(this, (0, HF.k)(this, QF, void 0)), this._isEnabled = ((0, HF.k)(this, mF), !1), tF.set(this, (0, HF.k)(this, IF, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, HF.k)(this, MF), this._internalMarkAllSubMeshesAsTexturesDirty = FF._dirtyCallbacks[1]
        }
        isReadyForSubMesh(FF, jF, pF) {
          return !this._isEnabled || !(FF._areTexturesDirty && jF.texturesEnabled && pF.getCaps().standardDerivatives && this._texture && WF.b.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(FF, jF) {
          if (this._isEnabled) {
            FF.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const pF = jF.Gl();
            FF._areTexturesDirty && (pF.getCaps().standardDerivatives && this._texture && WF.b.DetailTextureEnabled && this._isEnabled ? ((0, zF.X)(this._texture, FF, "DETAIL"), FF.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : FF.DETAIL = !1)
          } else FF.DETAIL = !1
        }
        bindForSubMesh(FF, jF) {
          if (!this._isEnabled) return;
          const pF = this._material.isFrozen;
          FF.useUbo && pF && FF.isSync || this._texture && WF.b.DetailTextureEnabled && (FF.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, zF.z)(this._texture, FF, "detail")), jF.texturesEnabled && this._texture && WF.b.DetailTextureEnabled && FF.setTexture("detailSampler", this._texture)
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
      }, jF = new WeakMap, pF = new WeakMap, tF = new WeakMap, (() => {
        const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(yF[Symbol.metadata] ?? null) : void 0;
        qF = [(0, vF.C)("detailTexture"), (0, vF.d)("_markAllSubMeshesAsTexturesDirty")], gF = [(0, vF.I)()], iF = [(0, vF.I)()], lF = [(0, vF.I)()], sF = [(0, vF.I)(), (0, vF.d)("_markAllSubMeshesAsTexturesDirty")], ZF = [(0, vF.I)(), (0, vF.d)("_markAllSubMeshesAsTexturesDirty")], (0, HF.i)(FF, null, qF, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: FF => "texture" in FF,
            get: FF => FF.texture,
            set: (FF, jF) => {
              FF.texture = jF
            }
          },
          metadata: jF
        }, JF, RF), (0, HF.i)(FF, null, sF, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: FF => "normalBlendMethod" in FF,
            get: FF => FF.normalBlendMethod,
            set: (FF, jF) => {
              FF.normalBlendMethod = jF
            }
          },
          metadata: jF
        }, QF, mF), (0, HF.i)(FF, null, ZF, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isEnabled" in FF,
            get: FF => FF.isEnabled,
            set: (FF, jF) => {
              FF.isEnabled = jF
            }
          },
          metadata: jF
        }, IF, MF), (0, HF.i)(null, null, gF, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: FF => "diffuseBlendLevel" in FF,
            get: FF => FF.diffuseBlendLevel,
            set: (FF, jF) => {
              FF.diffuseBlendLevel = jF
            }
          },
          metadata: jF
        }, DF, hF), (0, HF.i)(null, null, iF, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: FF => "roughnessBlendLevel" in FF,
            get: FF => FF.roughnessBlendLevel,
            set: (FF, jF) => {
              FF.roughnessBlendLevel = jF
            }
          },
          metadata: jF
        }, bF, OF), (0, HF.i)(null, null, lF, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: FF => "bumpLevel" in FF,
            get: FF => FF.bumpLevel,
            set: (FF, jF) => {
              FF.bumpLevel = jF
            }
          },
          metadata: jF
        }, YF, XF), jF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jF
        })
      })(), FF
    })()
  },
  43071: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    class HF {
      constructor(FF) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = FF, FF)
          for (const jF in FF) Object.prototype.hasOwnProperty.call(FF, jF) && this._setDefaultValue(jF)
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
        for (let jF = 0; jF < this._keys.length; jF++) {
          const pF = this._keys[jF];
          if (this[pF] !== FF[pF]) return !1
        }
        return !0
      }
      cloneTo(FF) {
        this._keys.length !== FF._keys.length && (FF._keys = this._keys.slice(0));
        for (let jF = 0; jF < this._keys.length; jF++) {
          const pF = this._keys[jF];
          FF[pF] = this[pF]
        }
      }
      reset() {
        for (const FF of this._keys) this._setDefaultValue(FF)
      }
      _setDefaultValue(FF) {
        const jF = this._externalProperties?.[FF]?.type ?? typeof this[FF],
          pF = this._externalProperties?.[FF]?.default;
        switch (jF) {
          case "number":
            this[FF] = pF ?? 0;
            break;
          case "string":
            this[FF] = pF ?? "";
            break;
          default:
            this[FF] = pF ?? !1
        }
      }
      toString() {
        let FF = "";
        for (let jF = 0; jF < this._keys.length; jF++) {
          const pF = this._keys[jF],
            HF = this[pF];
          switch (typeof HF) {
            case "number":
            case "string":
              FF += "#define " + pF + " " + HF + "\n";
              break;
            default:
              HF && (FF += "#define " + pF + "\n")
          }
        }
        return FF
      }
    }
  },
  43164: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      f: () => WF,
      i: () => vF
    });
    var HF, oF = pF(39410);

    function vF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const HF = jF(FF);
      if (!Number.isInteger(HF) || HF < 0 || HF > pF) throw new Error(`Invalid geometry object ID ${HF} for mesh "${FF.name}". Object IDs must be integers between 0 and 0x${pF.toString(16).toUpperCase()}.`);
      return HF
    }

    function WF(FF, jF) {
      const pF = jF(FF);
      if (!Number.isInteger(pF) || pF < 0 || pF > 255 || 0 !== pF && 0 === (63 & pF)) throw new Error(`Invalid geometry mesh-blending tag ${pF} for mesh "${FF.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return pF
    }! function(FF) {
      FF[FF.Zero = 0] = "Zero", FF[FF.One = 1] = "One", FF[FF.MaxViewZ = 2] = "MaxViewZ", FF[FF.NoClear = 3] = "NoClear"
    }(HF || (HF = {}));
    class tF {
      static CreateConfiguration(FF) {
        return tF._Configurations[FF] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: oF.e.Zero(),
          currentViewProjection: oF.e.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, tF._Configurations[FF]
      }
      static DeleteConfiguration(FF) {
        delete tF._Configurations[FF]
      }
      static GetConfiguration(FF) {
        return tF._Configurations[FF]
      }
      static _PrepareConfiguration(FF, jF, pF) {
        const HF = tF._Configurations[FF];
        HF._attachments = jF, HF._colorAttachments = pF, HF._mrtCount = jF.length;
        let oF = "#define PREPASS\n";
        for (const vF of tF.GeometryTextureDescriptions) {
          const FF = HF.defines[vF.defineIndex];
          void 0 !== FF && (oF += `#define ${vF.define}\n#define ${vF.defineIndex} ${FF}\n`)
        }
        HF.objectIdIsRedFormat && (oF += "#define PREPASS_OBJECT_ID_R8\n"), HF._defines = oF + `#define SCENE_MRT_COUNT ${jF.length}\n`
      }
      static _PrepareStringDefines(FF, jF) {
        const pF = tF._Configurations[FF];
        return !!pF?._defines && (jF.push(pF._defines), !0)
      }
      static _BindAttachmentsForEffect(FF, jF) {
        const pF = tF._Configurations[FF.currentRenderPassId];
        return !pF?._attachments || (FF.bindAttachments(jF._multiTarget ? pF._attachments : pF._colorAttachments), jF._multiTarget || void 0 !== pF.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(FF) {
        const jF = tF._Configurations[FF.currentRenderPassId];
        jF?._colorAttachments && FF.bindAttachments(jF._colorAttachments)
      }
      static _BindColorAttachments(FF) {
        const jF = tF._Configurations[FF.currentRenderPassId];
        return !jF?._colorAttachments || (FF.bindAttachments(jF._colorAttachments), void 0 !== jF.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(FF) {
        const jF = tF._Configurations[FF.currentRenderPassId];
        return !jF?._colorAttachments || void 0 !== jF.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(FF, jF) {
        const pF = tF._Configurations[FF.currentRenderPassId];
        if (!pF) return;
        const HF = FF.getAlphaMode(),
          oF = void 0 === pF.defines.PREPASS_COLOR_INDEX || 2 === HF || 1 === HF || 17 === HF;
        jF.setFloat("geometryZeroAlphaDiscard", oF ? 1 : 0)
      }
      static AddUniformsAndSamplers(FF, jF) {
        FF.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(FF, jF) {
        for (const pF of jF)
          if (pF.hY)
            for (const jF of pF.hY) jF._removeDrawWrapper(FF)
      }
      static PrepareDefines(FF, jF, pF) {
        if (!pF._arePrePassDirty) return;
        const HF = tF._Configurations[FF];
        if (!HF) return;
        pF.PREPASS = !0;
        let oF = 0;
        for (let vF = 0; vF < tF.GeometryTextureDescriptions.length; vF++) {
          const FF = tF.GeometryTextureDescriptions[vF],
            jF = FF.define,
            WF = FF.defineIndex,
            KF = HF.defines[WF];
          void 0 !== KF ? (pF[jF] = !0, pF[WF] = KF, oF++) : (pF[jF] = !1, delete pF[WF])
        }
        pF.PREPASS_OBJECT_ID_R8 = HF.objectIdIsRedFormat, pF.SCENE_MRT_COUNT = HF._mrtCount ?? oF, pF.BONES_VELOCITY_ENABLED = jF.useBones && jF.computeBonesUsingShaders && jF.skeleton && !jF.skeleton.isUsingTextureForMatrices && -1 === HF.excludedSkinnedMesh.indexOf(jF)
      }
      static Bind(FF, jF, pF, HF, oF) {
        const KF = tF._Configurations[FF];
        if (!KF) return;
        const zF = pF.TE(),
          CF = zF.Gl();
        if (KF.reverseCulling && CF.setStateCullFaceType(zF._mirroredCameraPosition ? oF.cullBackFaces : !oF.cullBackFaces), void 0 !== KF.defines.PREPASS_OBJECT_ID_INDEX) {
          const FF = KF.objectIdIsRedFormat ? 255 : 16777215;
          let HF = pF.uniqueId;
          if (KF.objectIdProvider) HF = vF(pF, KF.objectIdProvider, FF);
          else if (HF > FF) throw new Error(`Invalid geometry object ID ${HF} for mesh "${pF.name}". Object IDs must be integers between 0 and 0x${FF.toString(16).toUpperCase()}.`);
          jF.setFloat("objectId", HF)
        }
        if (void 0 !== KF.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const FF = KF.meshBlendTagProvider ? WF(pF, KF.meshBlendTagProvider) : pF.meshBlendingTag;
          jF.setInt("meshBlendTag", FF)
        }
        if (void 0 !== KF.defines.PREPASS_VELOCITY_INDEX || void 0 !== KF.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const FF = KF._currentWorldMatrices ?? (KF._currentWorldMatrices = {}),
            oF = KF._worldMatrixFrameIds ?? (KF._worldMatrixFrameIds = {});
          if (FF[pF.uniqueId] || (FF[pF.uniqueId] = HF.clone(), KF.previousWorldMatrices[pF.uniqueId] = HF.clone()), oF[pF.uniqueId] !== CF.frameId && (KF.previousWorldMatrices[pF.uniqueId].wT(FF[pF.uniqueId]), oF[pF.uniqueId] = CF.frameId), FF[pF.uniqueId].wT(HF), -1 === KF.lastUpdateFrameId ? (KF.lastUpdateFrameId = CF.frameId, KF.previousViewProjection.wT(zF.getTransformMatrix()), KF.currentViewProjection.wT(zF.getTransformMatrix())) : KF.currentViewProjection.updateFlag !== zF.getTransformMatrix().updateFlag ? (KF.lastUpdateFrameId = CF.frameId, KF.previousViewProjection.wT(KF.currentViewProjection), KF.currentViewProjection.wT(zF.getTransformMatrix())) : KF.lastUpdateFrameId !== CF.frameId && (KF.lastUpdateFrameId = CF.frameId, KF.previousViewProjection.wT(KF.currentViewProjection)), jF.setMatrix("previousWorld", KF.previousWorldMatrices[pF.uniqueId]), jF.setMatrix("previousViewProjection", KF.previousViewProjection), pF.useBones && pF.computeBonesUsingShaders && pF.skeleton) {
            const FF = pF.skeleton;
            if (!FF.isUsingTextureForMatrices || -1 === jF.getUniformIndex("boneTextureInfo")) {
              const HF = FF.getTransformMatrices(pF);
              HF && (KF.previousBones[pF.uniqueId] || (KF.previousBones[pF.uniqueId] = HF.slice()), jF.setMatrices("mPreviousBones", KF.previousBones[pF.uniqueId]), KF.previousBones[pF.uniqueId].set(HF))
            }
          }
        }
      }
    }
    tF.GeometryTextureDescriptions = [{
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
    }], tF._Configurations = {}
  },
  43145: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => gF,
      g: () => lF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(42699),
      WF = pF(42669);
    const tF = new RegExp("^([gimus]+)!");
    class KF {
      constructor(FF) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = FF, this._scene = FF.TE(), this._engine = this._scene.Gl()
      }
      _addPlugin(FF) {
        for (let HF = 0; HF < this._plugins.length; ++HF)
          if (this._plugins[HF].name === FF.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !FF.isCompatible(this._material.shaderLanguage)) throw `The plugin "${FF.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const jF = FF.getClassName();
        KF._MaterialPluginClassToMainDefine[jF] || (KF._MaterialPluginClassToMainDefine[jF] = "MATERIALPLUGIN_" + ++KF._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (FF, jF) => this._handlePluginEvent(FF, jF), this._plugins.push(FF), this._plugins.sort(((FF, jF) => FF.priority - jF.priority)), this._codeInjectionPoints = {};
        const pF = {};
        pF[KF._MaterialPluginClassToMainDefine[jF]] = {
          type: "boolean",
          default: !0
        };
        for (const HF of this._plugins) HF.collectDefines(pF), this._collectPointNames("vertex", HF.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", HF.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = pF, !0
      }
      _activatePlugin(FF) {
        -1 === this._activePlugins.indexOf(FF) && (this._activePlugins.push(FF), this._activePlugins.sort(((FF, jF) => FF.priority - jF.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), FF.registerForExtraEvents && (this._activePluginsForExtraEvents.push(FF), this._activePluginsForExtraEvents.sort(((FF, jF) => FF.priority - jF.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(FF) {
        for (let jF = 0; jF < this._plugins.length; ++jF)
          if (this._plugins[jF].name === FF) return this._plugins[jF];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(FF) {
        let jF = !0;
        for (const pF of this._activePlugins) jF = jF && pF.isReadyForSubMesh(FF.defines, this._scene, this._engine, FF.subMesh);
        FF.isReadyForSubMesh = jF
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(FF) {
        for (const jF of this._activePlugins) jF.prepareDefinesBeforeAttributes(FF.defines, this._scene, FF.mesh)
      }
      _handlePluginEventPrepareDefines(FF) {
        for (const jF of this._activePlugins) jF.prepareDefines(FF.defines, this._scene, FF.mesh)
      }
      _handlePluginEventHardBindForSubMesh(FF) {
        for (const jF of this._activePluginsForExtraEvents) jF.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, FF.subMesh)
      }
      _handlePluginEventBindForSubMesh(FF) {
        for (const jF of this._activePlugins) jF.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, FF.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(FF) {
        let jF = !1;
        for (const pF of this._activePluginsForExtraEvents)
          if (jF = pF.hasRenderTargetTextures(), jF) break;
        FF.hasRenderTargetTextures = jF
      }
      _handlePluginEventFillRenderTargetTextures(FF) {
        for (const jF of this._activePluginsForExtraEvents) jF.fillRenderTargetTextures(FF.renderTargets)
      }
      _handlePluginEvent(FF, jF) {
        switch (FF) {
          case 512: {
            const FF = jF;
            for (const jF of this._activePlugins) jF.getActiveTextures(FF.activeTextures);
            break
          }
          case 256: {
            const FF = jF;
            for (const jF of this._activePlugins) jF.getAnimatables(FF.animatables);
            break
          }
          case 1024: {
            const FF = jF;
            let pF = !1;
            for (const jF of this._activePlugins)
              if (pF = jF.hasTexture(FF.texture), pF) break;
            FF.hasTexture = pF;
            break
          }
          case 2: {
            const FF = jF;
            for (const jF of this._plugins) jF.dispose(FF.forceDisposeTextures);
            break
          }
          case 4:
            jF.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const FF = jF;
            for (const jF of this._activePlugins) FF.fallbackRank = jF.addFallbacks(FF.defines, FF.fallbacks, FF.fallbackRank), jF.getAttributes(FF.attributes, this._scene, FF.mesh);
            this._uniformList.length > 0 && FF.uniforms.push(...this._uniformList), this._samplerList.length > 0 && FF.samplers.push(...this._samplerList), this._uboList.length > 0 && FF.uniformBuffersNames.push(...this._uboList), FF.customCode = this._injectCustomCode(FF, FF.customCode);
            break
          }
          case 8: {
            const FF = jF;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const pF = 1 === this._material.shaderLanguage;
            for (const jF of this._plugins) {
              const HF = jF.getUniforms(this._material.shaderLanguage);
              if (HF) {
                if (HF.ubo)
                  for (const jF of HF.ubo) {
                    if (jF.size && jF.type) {
                      const HF = jF.arraySize ?? 0;
                      if (FF.ubo.addUniform(jF.name, jF.size, HF), pF) {
                        let FF;
                        switch (jF.type) {
                          case "mat4":
                            FF = "mat4x4f";
                            break;
                          case "float":
                            FF = "f32";
                            break;
                          default:
                            FF = `${jF.type}f`
                        }
                        this._uboDeclaration += HF > 0 ? `uniform ${jF.name}: array<${FF}, ${HF}>;\n` : `uniform ${jF.name}: ${FF};\n`
                      } else this._uboDeclaration += `${jF.type} ${jF.name}${HF>0?`[${HF}]`:""};\n`
                    }
                    this._uniformList.push(jF.name)
                  }
                HF.vertex && (this._vertexDeclaration += HF.vertex + "\n"), HF.fragment && (this._fragmentDeclaration += HF.fragment + "\n"), HF.externalUniforms && this._uniformList.push(...HF.externalUniforms)
              }
              jF.getSamplers(this._samplerList), jF.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(FF, jF) {
        if (jF)
          for (const pF in jF) this._codeInjectionPoints[FF] || (this._codeInjectionPoints[FF] = {}), this._codeInjectionPoints[FF][pF] = !0
      }
      _injectCustomCode(FF, jF) {
        return (pF, HF) => {
          jF && (HF = jF(pF, HF)), this._uboDeclaration && (HF = HF.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (HF = HF.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (HF = HF.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const oF = this._codeInjectionPoints?.[pF];
          if (!oF) return HF;
          let KF = null;
          for (let jF in oF) {
            let oF = "";
            for (const HF of this._activePlugins) {
              const tF = this._material.shaderLanguage;
              let zF = HF.getCustomCode(pF, tF)?.[jF];
              zF && (HF.resolveIncludes && (null === KF && (KF = {
                defines: [],
                indexParameters: FF.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: WF.c.GetShadersRepository(tF),
                includesShadersStore: WF.c.GetIncludesShadersStore(tF),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                yvF: this._engine.yvF,
                processCodeAfterIncludes: void 0
              }), KF.isFragment = "fragment" === pF, (0, vF.h)(zF, KF, (FF => zF = FF))), oF += zF + "\n")
            }
            if (oF.length > 0)
              if ("!" === jF.charAt(0)) {
                jF = jF.substring(1);
                let FF = "g";
                if ("!" === jF.charAt(0)) FF = "", jF = jF.substring(1);
                else {
                  const pF = tF.exec(jF);
                  pF && pF.length >= 2 && (FF = pF[1], jF = jF.substring(FF.length + 1))
                }
                FF.indexOf("g") < 0 && (FF += "g");
                const pF = new RegExp(jF, FF);
                let vF = pF.exec(HF);
                for (; null !== vF;) {
                  const {
                    index: FF
                  } = vF, jF = zF(oF, vF);
                  HF = HF.substring(0, FF) + jF + HF.substring(FF + vF[0].length), pF.lastIndex = FF + jF.length, vF = pF.exec(HF)
                }
              } else {
                const FF = "#define " + jF;
                HF = HF.replace(FF, "\n" + oF + "\n" + FF)
              }
          }
          return HF
        }
      }
    }
    KF._MaterialPluginClassToMainDefine = {}, KF._MaterialPluginCounter = 0;

    function zF(FF, jF) {
      return FF.replace(/\$(\d+)/g, ((FF, pF) => {
        const HF = Number(pF);
        return HF < jF.length ? jF[HF] : ""
      }))
    }
    var CF = pF(42835),
      qF = pF(39443);
    let gF = (() => {
        var FF;
        let jF, pF, vF, WF, tF = [],
          zF = [],
          qF = [],
          gF = [],
          iF = [],
          lF = [],
          sF = [],
          ZF = [];
        return FF = class {
          isCompatible(FF) {
            return 0 === FF
          }
          _enable(FF) {
            FF && this._pluginManager._activatePlugin(this)
          }
          constructor(FF, jF, pF, oF) {
            let vF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              CF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, HF.k)(this, tF, void 0), this.priority = ((0, HF.k)(this, zF), (0, HF.k)(this, qF, 500)), this.resolveIncludes = ((0, HF.k)(this, gF), (0, HF.k)(this, iF, !1)), this.registerForExtraEvents = ((0, HF.k)(this, lF), (0, HF.k)(this, sF, !1)), this.doNotSerialize = ((0, HF.k)(this, ZF), !1), this._material = FF, this.name = jF, this.priority = pF, this.resolveIncludes = CF, FF.pluginManager || (FF.pluginManager = new KF(FF), FF.aE.add((() => {
              FF.pluginManager = void 0
            }))), this._pluginDefineNames = oF, this._pluginManager = FF.pluginManager, vF && this._pluginManager._addPlugin(this), WF && this._enable(!0), this.markAllDefinesAsDirty = FF._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(FF, jF, pF, HF) {
            return !0
          }
          hardBindForSubMesh(FF, jF, pF, HF) {}
          bindForSubMesh(FF, jF, pF, HF) {}
          dispose(FF) {}
          getCustomCode(FF) {
            return null
          }
          collectDefines(FF) {
            if (this._pluginDefineNames)
              for (const jF of Object.keys(this._pluginDefineNames)) {
                if ("_" === jF[0]) continue;
                const pF = typeof this._pluginDefineNames[jF];
                FF[jF] = {
                  type: "number" === pF ? "number" : "string" === pF ? "string" : "boolean" === pF ? "boolean" : "object",
                  default: this._pluginDefineNames[jF]
                }
              }
          }
          prepareDefinesBeforeAttributes(FF, jF, pF) {}
          prepareDefines(FF, jF, pF) {}
          hasTexture(FF) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(FF) {}
          getActiveTextures(FF) {}
          getAnimatables(FF) {}
          addFallbacks(FF, jF, pF) {
            return pF
          }
          getSamplers(FF) {}
          getAttributes(FF, jF, pF) {}
          getUniformBuffersNames(FF) {}
          getUniforms() {
            return {}
          }
          copyTo(FF) {
            CF.b.Clone((() => FF), this)
          }
          serialize() {
            return CF.b.Serialize(this)
          }
          parse(FF, jF, pF) {
            CF.b.Parse((() => this), FF, jF, pF)
          }
        }, (() => {
          const KF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          jF = [(0, oF.I)()], pF = [(0, oF.I)()], vF = [(0, oF.I)()], WF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: FF => "name" in FF,
              get: FF => FF.name,
              set: (FF, jF) => {
                FF.name = jF
              }
            },
            metadata: KF
          }, tF, zF), (0, HF.i)(null, null, pF, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: FF => "priority" in FF,
              get: FF => FF.priority,
              set: (FF, jF) => {
                FF.priority = jF
              }
            },
            metadata: KF
          }, qF, gF), (0, HF.i)(null, null, vF, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: FF => "resolveIncludes" in FF,
              get: FF => FF.resolveIncludes,
              set: (FF, jF) => {
                FF.resolveIncludes = jF
              }
            },
            metadata: KF
          }, iF, lF), (0, HF.i)(null, null, WF, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: FF => "registerForExtraEvents" in FF,
              get: FF => FF.registerForExtraEvents,
              set: (FF, jF) => {
                FF.registerForExtraEvents = jF
              }
            },
            metadata: KF
          }, sF, ZF), KF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: KF
          })
        })(), FF
      })(),
      iF = !1;

    function lF() {
      iF || (iF = !0, (0, qF.d)("BABYLON.MaterialPluginBase", gF))
    }
  },
  43059: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    class HF {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(FF) {
        FF.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(FF) {}
      bindForSubMesh(FF, jF, pF, HF, oF) {
        if (jF.prePassRenderer && jF.prePassRenderer.enabled && jF.prePassRenderer.currentRTisSceneRT && (-1 !== jF.prePassRenderer.getIndex(2) || -1 !== jF.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[pF.uniqueId] || (this.previousWorldMatrices[pF.uniqueId] = HF.clone()), this.previousViewProjection || (this.previousViewProjection = jF.getTransformMatrix().clone(), this.currentViewProjection = jF.getTransformMatrix().clone());
          const oF = jF.Gl();
          this.currentViewProjection.updateFlag !== jF.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = oF.frameId, this.previousViewProjection.wT(this.currentViewProjection), this.currentViewProjection.wT(jF.getTransformMatrix())) : this._lastUpdateFrameId !== oF.frameId && (this._lastUpdateFrameId = oF.frameId, this.previousViewProjection.wT(this.currentViewProjection)), FF.setMatrix("previousWorld", this.previousWorldMatrices[pF.uniqueId]), FF.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[pF.uniqueId] = HF.clone()
        }
      }
    }
  },
  43174: (FF, jF, pF) => {
    function HF(FF) {
      return class extends FF {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    pF.d(jF, {
      c: () => HF
    })
  },
  43050: (FF, jF, pF) => {
    pF.d(jF, {
      StandardMaterial: () => HF.h
    });
    var HF = pF(43057);
    (0, HF.d)()
  },
  43057: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => VF,
      h: () => fF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(42920),
      WF = pF(42907),
      tF = pF(39509),
      KF = pF(42944),
      zF = pF(43059),
      CF = pF(43064),
      qF = pF(42922),
      gF = pF(43073),
      iF = pF(43071),
      lF = pF(43129),
      sF = pF(43127),
      ZF = pF(43131),
      yF = pF(43138),
      JF = pF(43121),
      RF = pF(43154),
      DF = pF(43115),
      hF = pF(42835),
      bF = pF(43159),
      OF = pF(43164),
      YF = pF(43172),
      XF = pF(43174),
      QF = pF(43177),
      mF = pF(39443),
      IF = pF(42697);
    const MF = {
      effect: null,
      subMesh: null
    };
    class TF extends((0, XF.c)((0, YF.e)(iF.d))) {}
    class LF extends((0, CF.d)(TF)) {
      constructor(FF) {
        super(FF), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class xF extends((0, QF.b)(lF.c)) {}
    let fF = (() => {
        var FF, jF, CF, iF, YF, XF, QF, mF, IF, TF, fF, aF, VF, EF, dF, nF, BF, AF, UF, eF, GF, SF, wF, cF, uF, rF, kF, PF, NF, Fj, jj, pj, Hj;
        let oj, vj, Wj, tj, Kj, zj, Cj, qj, gj, ij, lj, sj, Zj, yj, Jj, Rj, Dj, hj, bj, Oj, Yj, Xj, Qj, mj, Ij, Mj, Tj, Lj, xj, fj, aj, Vj, Ej, dj, nj, Bj, Aj, Uj, ej, Gj, Sj, wj, cj, uj, rj, kj, Pj, Nj, Fp, jp, pp, Hp, op, vp, Wp, tp, Kp, zp, Cp, qp, gp, ip, lp, sp, Zp, yp, Jp, Rp, Dp, hp, bp, Op, Yp, Xp = xF,
          Qp = [],
          mp = [],
          Ip = [],
          Mp = [],
          Tp = [],
          Lp = [],
          xp = [],
          fp = [],
          ap = [],
          Vp = [],
          Ep = [],
          dp = [],
          np = [],
          Bp = [],
          Ap = [],
          Up = [],
          ep = [],
          Gp = [],
          Sp = [],
          wp = [],
          cp = [],
          rp = [],
          kp = [],
          Pp = [],
          Np = [],
          FH = [],
          jH = [],
          pH = [],
          HH = [],
          oH = [],
          vH = [],
          WH = [],
          tH = [],
          KH = [],
          zH = [],
          CH = [],
          qH = [],
          gH = [],
          iH = [],
          lH = [],
          sH = [],
          ZH = [],
          yH = [],
          JH = [],
          RH = [],
          DH = [],
          hH = [],
          bH = [],
          OH = [],
          YH = [],
          XH = [],
          QH = [],
          mH = [],
          IH = [],
          MH = [],
          TH = [],
          LH = [],
          xH = [],
          fH = [],
          aH = [],
          VH = [],
          EH = [],
          dH = [],
          nH = [],
          BH = [],
          AH = [],
          UH = [],
          eH = [],
          GH = [],
          SH = [],
          wH = [],
          cH = [],
          uH = [],
          rH = [],
          kH = [],
          PH = [],
          NH = [],
          Fo = [],
          jo = [],
          po = [],
          Ho = [],
          oo = [],
          vo = [],
          Wo = [],
          to = [],
          Ko = [],
          zo = [],
          Co = [],
          qo = [],
          go = [],
          io = [],
          so = [],
          Zo = [],
          yo = [],
          Jo = [],
          Ro = [],
          Do = [],
          ho = [],
          bo = [],
          Oo = [],
          Yo = [],
          Xo = [],
          Qo = [],
          mo = [],
          Io = [],
          Mo = [],
          To = [],
          Lo = [],
          xo = [],
          fo = [],
          ao = [],
          Vo = [],
          Eo = [],
          no = [],
          Bo = [],
          Ao = [],
          Uo = [],
          eo = [],
          Go = [],
          So = [],
          wo = [],
          co = [],
          uo = [],
          ro = [],
          ko = [],
          Po = [],
          No = [],
          Fv = [],
          jv = [],
          pv = [],
          Hv = [],
          ov = [],
          vv = [],
          Wv = [],
          tv = [],
          Kv = [],
          zv = [],
          Cv = [],
          qv = [],
          gv = [],
          iv = [],
          lv = [],
          sv = [],
          Zv = [],
          yv = [],
          Jv = [];
        return FF = class extends Xp {
          get diffuseTexture() {
            return (0, HF.b)(this, jF, "f")
          }
          set diffuseTexture(FF) {
            (0, HF.e)(this, jF, FF, "f")
          }
          get ambientTexture() {
            return (0, HF.b)(this, CF, "f")
          }
          set ambientTexture(FF) {
            (0, HF.e)(this, CF, FF, "f")
          }
          get opacityTexture() {
            return (0, HF.b)(this, iF, "f")
          }
          set opacityTexture(FF) {
            (0, HF.e)(this, iF, FF, "f")
          }
          get reflectionTexture() {
            return (0, HF.b)(this, YF, "f")
          }
          set reflectionTexture(FF) {
            (0, HF.e)(this, YF, FF, "f")
          }
          get emissiveTexture() {
            return (0, HF.b)(this, XF, "f")
          }
          set emissiveTexture(FF) {
            (0, HF.e)(this, XF, FF, "f")
          }
          get specularTexture() {
            return (0, HF.b)(this, QF, "f")
          }
          set specularTexture(FF) {
            (0, HF.e)(this, QF, FF, "f")
          }
          get bumpTexture() {
            return (0, HF.b)(this, mF, "f")
          }
          set bumpTexture(FF) {
            (0, HF.e)(this, mF, FF, "f")
          }
          get lightmapTexture() {
            return (0, HF.b)(this, IF, "f")
          }
          set lightmapTexture(FF) {
            (0, HF.e)(this, IF, FF, "f")
          }
          get refractionTexture() {
            return (0, HF.b)(this, TF, "f")
          }
          set refractionTexture(FF) {
            (0, HF.e)(this, TF, FF, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, HF.b)(this, fF, "f")
          }
          set useAlphaFromDiffuseTexture(FF) {
            (0, HF.e)(this, fF, FF, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, HF.b)(this, aF, "f")
          }
          set useEmissiveAsIllumination(FF) {
            (0, HF.e)(this, aF, FF, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, HF.b)(this, VF, "f")
          }
          set linkEmissiveWithDiffuse(FF) {
            (0, HF.e)(this, VF, FF, "f")
          }
          get useSpecularOverAlpha() {
            return (0, HF.b)(this, EF, "f")
          }
          set useSpecularOverAlpha(FF) {
            (0, HF.e)(this, EF, FF, "f")
          }
          get useReflectionOverAlpha() {
            return (0, HF.b)(this, dF, "f")
          }
          set useReflectionOverAlpha(FF) {
            (0, HF.e)(this, dF, FF, "f")
          }
          get disableLighting() {
            return (0, HF.b)(this, nF, "f")
          }
          set disableLighting(FF) {
            (0, HF.e)(this, nF, FF, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, HF.b)(this, BF, "f")
          }
          set useObjectSpaceNormalMap(FF) {
            (0, HF.e)(this, BF, FF, "f")
          }
          get useParallax() {
            return (0, HF.b)(this, AF, "f")
          }
          set useParallax(FF) {
            (0, HF.e)(this, AF, FF, "f")
          }
          get useParallaxOcclusion() {
            return (0, HF.b)(this, UF, "f")
          }
          set useParallaxOcclusion(FF) {
            (0, HF.e)(this, UF, FF, "f")
          }
          get roughness() {
            return (0, HF.b)(this, eF, "f")
          }
          set roughness(FF) {
            (0, HF.e)(this, eF, FF, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, HF.b)(this, GF, "f")
          }
          set useLightmapAsShadowmap(FF) {
            (0, HF.e)(this, GF, FF, "f")
          }
          get diffuseFresnelParameters() {
            return (0, HF.b)(this, SF, "f")
          }
          set diffuseFresnelParameters(FF) {
            (0, HF.e)(this, SF, FF, "f")
          }
          get opacityFresnelParameters() {
            return (0, HF.b)(this, wF, "f")
          }
          set opacityFresnelParameters(FF) {
            (0, HF.e)(this, wF, FF, "f")
          }
          get reflectionFresnelParameters() {
            return (0, HF.b)(this, cF, "f")
          }
          set reflectionFresnelParameters(FF) {
            (0, HF.e)(this, cF, FF, "f")
          }
          get refractionFresnelParameters() {
            return (0, HF.b)(this, uF, "f")
          }
          set refractionFresnelParameters(FF) {
            (0, HF.e)(this, uF, FF, "f")
          }
          get emissiveFresnelParameters() {
            return (0, HF.b)(this, rF, "f")
          }
          set emissiveFresnelParameters(FF) {
            (0, HF.e)(this, rF, FF, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, HF.b)(this, kF, "f")
          }
          set useReflectionFresnelFromSpecular(FF) {
            (0, HF.e)(this, kF, FF, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, HF.b)(this, PF, "f")
          }
          set useGlossinessFromSpecularMapAlpha(FF) {
            (0, HF.e)(this, PF, FF, "f")
          }
          get maxSimultaneousLights() {
            return (0, HF.b)(this, NF, "f")
          }
          set maxSimultaneousLights(FF) {
            (0, HF.e)(this, NF, FF, "f")
          }
          get invertNormalMapX() {
            return (0, HF.b)(this, Fj, "f")
          }
          set invertNormalMapX(FF) {
            (0, HF.e)(this, Fj, FF, "f")
          }
          get invertNormalMapY() {
            return (0, HF.b)(this, jj, "f")
          }
          set invertNormalMapY(FF) {
            (0, HF.e)(this, jj, FF, "f")
          }
          get twoSidedLighting() {
            return (0, HF.b)(this, pj, "f")
          }
          set twoSidedLighting(FF) {
            (0, HF.e)(this, pj, FF, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, HF.b)(this, Hj, "f")
          }
          set applyDecalMapAfterDetailMap(FF) {
            (0, HF.e)(this, Hj, FF, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(pF, oF) {
            super(pF, oF, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || FF.ForceGLSL), this._diffuseTexture = (0, HF.k)(this, Qp, null), jF.set(this, ((0, HF.k)(this, mp), (0, HF.k)(this, Ip, void 0))), this._ambientTexture = ((0, HF.k)(this, Mp), (0, HF.k)(this, Tp, null)), CF.set(this, ((0, HF.k)(this, Lp), (0, HF.k)(this, xp, void 0))), this._opacityTexture = ((0, HF.k)(this, fp), (0, HF.k)(this, ap, null)), iF.set(this, ((0, HF.k)(this, Vp), (0, HF.k)(this, Ep, void 0))), this._reflectionTexture = ((0, HF.k)(this, dp), (0, HF.k)(this, np, null)), YF.set(this, ((0, HF.k)(this, Bp), (0, HF.k)(this, Ap, void 0))), this._emissiveTexture = ((0, HF.k)(this, Up), (0, HF.k)(this, ep, null)), XF.set(this, ((0, HF.k)(this, Gp), (0, HF.k)(this, Sp, void 0))), this._specularTexture = ((0, HF.k)(this, wp), (0, HF.k)(this, cp, null)), QF.set(this, ((0, HF.k)(this, rp), (0, HF.k)(this, kp, void 0))), this._bumpTexture = ((0, HF.k)(this, Pp), (0, HF.k)(this, Np, null)), mF.set(this, ((0, HF.k)(this, FH), (0, HF.k)(this, jH, void 0))), this._lightmapTexture = ((0, HF.k)(this, pH), (0, HF.k)(this, HH, null)), IF.set(this, ((0, HF.k)(this, oH), (0, HF.k)(this, vH, void 0))), this._refractionTexture = ((0, HF.k)(this, WH), (0, HF.k)(this, tH, null)), TF.set(this, ((0, HF.k)(this, KH), (0, HF.k)(this, zH, void 0))), this.ambientColor = ((0, HF.k)(this, CH), (0, HF.k)(this, qH, new tF.e(0, 0, 0))), this.diffuseColor = ((0, HF.k)(this, gH), (0, HF.k)(this, iH, new tF.e(1, 1, 1))), this.specularColor = ((0, HF.k)(this, lH), (0, HF.k)(this, sH, new tF.e(1, 1, 1))), this.emissiveColor = ((0, HF.k)(this, ZH), (0, HF.k)(this, yH, new tF.e(0, 0, 0))), this.specularPower = ((0, HF.k)(this, JH), (0, HF.k)(this, RH, 64)), this._useAlphaFromDiffuseTexture = ((0, HF.k)(this, DH), (0, HF.k)(this, hH, !1)), fF.set(this, ((0, HF.k)(this, bH), (0, HF.k)(this, OH, void 0))), this._useEmissiveAsIllumination = ((0, HF.k)(this, YH), (0, HF.k)(this, XH, !1)), aF.set(this, ((0, HF.k)(this, QH), (0, HF.k)(this, mH, void 0))), this._linkEmissiveWithDiffuse = ((0, HF.k)(this, IH), (0, HF.k)(this, MH, !1)), VF.set(this, ((0, HF.k)(this, TH), (0, HF.k)(this, LH, void 0))), this._useSpecularOverAlpha = ((0, HF.k)(this, xH), (0, HF.k)(this, fH, !1)), EF.set(this, ((0, HF.k)(this, aH), (0, HF.k)(this, VH, void 0))), this._useReflectionOverAlpha = ((0, HF.k)(this, EH), (0, HF.k)(this, dH, !1)), dF.set(this, ((0, HF.k)(this, nH), (0, HF.k)(this, BH, void 0))), this._disableLighting = ((0, HF.k)(this, AH), (0, HF.k)(this, UH, !1)), nF.set(this, ((0, HF.k)(this, eH), (0, HF.k)(this, GH, void 0))), this._useObjectSpaceNormalMap = ((0, HF.k)(this, SH), (0, HF.k)(this, wH, !1)), BF.set(this, ((0, HF.k)(this, cH), (0, HF.k)(this, uH, void 0))), this._useParallax = ((0, HF.k)(this, rH), (0, HF.k)(this, kH, !1)), AF.set(this, ((0, HF.k)(this, PH), (0, HF.k)(this, NH, void 0))), this._useParallaxOcclusion = ((0, HF.k)(this, Fo), (0, HF.k)(this, jo, !1)), UF.set(this, ((0, HF.k)(this, po), (0, HF.k)(this, Ho, void 0))), this.parallaxScaleBias = ((0, HF.k)(this, oo), (0, HF.k)(this, vo, .05)), this._roughness = ((0, HF.k)(this, Wo), (0, HF.k)(this, to, 0)), eF.set(this, ((0, HF.k)(this, Ko), (0, HF.k)(this, zo, void 0))), this.indexOfRefraction = ((0, HF.k)(this, Co), (0, HF.k)(this, qo, .98)), this.invertRefractionY = ((0, HF.k)(this, go), (0, HF.k)(this, io, !0)), this.alphaCutOff = ((0, HF.k)(this, so), (0, HF.k)(this, Zo, .4)), this._useLightmapAsShadowmap = ((0, HF.k)(this, yo), (0, HF.k)(this, Jo, !1)), GF.set(this, ((0, HF.k)(this, Ro), (0, HF.k)(this, Do, void 0))), this._diffuseFresnelParameters = ((0, HF.k)(this, ho), (0, HF.k)(this, bo, void 0)), SF.set(this, ((0, HF.k)(this, Oo), (0, HF.k)(this, Yo, void 0))), this._opacityFresnelParameters = ((0, HF.k)(this, Xo), (0, HF.k)(this, Qo, void 0)), wF.set(this, ((0, HF.k)(this, mo), (0, HF.k)(this, Io, void 0))), this._reflectionFresnelParameters = ((0, HF.k)(this, Mo), (0, HF.k)(this, To, void 0)), cF.set(this, ((0, HF.k)(this, Lo), (0, HF.k)(this, xo, void 0))), this._refractionFresnelParameters = ((0, HF.k)(this, fo), (0, HF.k)(this, ao, void 0)), uF.set(this, ((0, HF.k)(this, Vo), (0, HF.k)(this, Eo, void 0))), this._emissiveFresnelParameters = ((0, HF.k)(this, no), (0, HF.k)(this, Bo, void 0)), rF.set(this, ((0, HF.k)(this, Ao), (0, HF.k)(this, Uo, void 0))), this._useReflectionFresnelFromSpecular = ((0, HF.k)(this, eo), (0, HF.k)(this, Go, !1)), kF.set(this, ((0, HF.k)(this, So), (0, HF.k)(this, wo, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, HF.k)(this, co), (0, HF.k)(this, uo, !1)), PF.set(this, ((0, HF.k)(this, ro), (0, HF.k)(this, ko, void 0))), this._maxSimultaneousLights = ((0, HF.k)(this, Po), (0, HF.k)(this, No, 4)), NF.set(this, ((0, HF.k)(this, Fv), (0, HF.k)(this, jv, void 0))), this._invertNormalMapX = ((0, HF.k)(this, pv), (0, HF.k)(this, Hv, !1)), Fj.set(this, ((0, HF.k)(this, ov), (0, HF.k)(this, vv, void 0))), this._invertNormalMapY = ((0, HF.k)(this, Wv), (0, HF.k)(this, tv, !1)), jj.set(this, ((0, HF.k)(this, Kv), (0, HF.k)(this, zv, void 0))), this._twoSidedLighting = ((0, HF.k)(this, Cv), (0, HF.k)(this, qv, !1)), pj.set(this, ((0, HF.k)(this, gv), (0, HF.k)(this, iv, void 0))), this._applyDecalMapAfterDetailMap = ((0, HF.k)(this, lv), (0, HF.k)(this, sv, !1)), Hj.set(this, ((0, HF.k)(this, Zv), (0, HF.k)(this, yv, void 0))), this._vertexPullingMetadata = ((0, HF.k)(this, Jv), null), this._renderTargets = new vF.e(16), this._globalAmbientColor = new tF.e(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new yF.d(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new zF.d, this.getRenderTargetTextures = () => (this._renderTargets.reset(), FF.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), FF.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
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
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === gF.d.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== gF.d.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(jF, pF) {
            let HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const oF = pF._drawWrapper;
            if (oF.effect && this.isFrozen && oF._wasPreviouslyReady && oF._wasPreviouslyUsingInstances === HF) return !0;
            pF.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), pF.materialDefines = new LF(this._eventInfo.defineNames));
            const vF = this.TE(),
              WF = pF.materialDefines;
            if (this._isReadyForSubMesh(pF)) return !0;
            const tF = vF.Gl();
            if (WF._needNormals = (0, DF.W)(vF, jF, WF, !0, this._maxSimultaneousLights, this._disableLighting), !(0, DF.c)(vF, jF, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, DF.bb)(vF, WF);
            const CF = this.needAlphaBlendingForMesh(jF) && this.TE().useOrderIndependentTransparency;
            if ((0, DF.db)(vF, WF, this.canRenderToMRT && !CF), (0, DF.cb)(vF, WF, CF), OF.b.PrepareDefines(tF.currentRenderPassId, jF, WF), WF._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, WF._needUVs = !1;
              for (let FF = 1; FF <= 6; ++FF) WF["MAINUV" + FF] = !1;
              if (vF.texturesEnabled) {
                if (WF.DIFFUSEDIRECTUV = 0, WF.BUMPDIRECTUV = 0, WF.AMBIENTDIRECTUV = 0, WF.OPACITYDIRECTUV = 0, WF.EMISSIVEDIRECTUV = 0, WF.SPECULARDIRECTUV = 0, WF.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && FF.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, DF.X)(this._diffuseTexture, WF, "DIFFUSE")
                } else WF.DIFFUSE = !1;
                if (this._ambientTexture && FF.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, DF.X)(this._ambientTexture, WF, "AMBIENT")
                } else WF.AMBIENT = !1;
                if (this._opacityTexture && FF.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, DF.X)(this._opacityTexture, WF, "OPACITY"), WF.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else WF.OPACITY = !1;
                if (this._reflectionTexture && FF.ReflectionTextureEnabled ? (WF.ROUGHNESS = this._roughness > 0, WF.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (WF.ROUGHNESS = !1, WF.REFLECTIONOVERALPHA = !1), !(0, DF.S)(vF, this._reflectionTexture, WF)) return !1;
                if (this._emissiveTexture && FF.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, DF.X)(this._emissiveTexture, WF, "EMISSIVE")
                } else WF.EMISSIVE = !1;
                if (this._lightmapTexture && FF.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, DF.X)(this._lightmapTexture, WF, "LIGHTMAP"), WF.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, WF.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else WF.LIGHTMAP = !1;
                if (this._specularTexture && FF.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, DF.X)(this._specularTexture, WF, "SPECULAR"), WF.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else WF.SPECULAR = !1;
                if (vF.Gl().getCaps().standardDerivatives && this._bumpTexture && FF.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, DF.X)(this._bumpTexture, WF, "BUMP"), WF.PARALLAX = this._useParallax, WF.PARALLAX_RHS = vF.useRightHandedSystem, WF.PARALLAXOCCLUSION = this._useParallaxOcclusion, WF.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else WF.BUMP = !1, WF.PARALLAX = !1, WF.PARALLAX_RHS = !1, WF.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && FF.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  WF._needUVs = !0, WF.REFRACTION = !0, WF.REFRACTIONMAP_3D = this._refractionTexture.isCube, WF.RGBDREFRACTION = this._refractionTexture.isRGBD, WF.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else WF.REFRACTION = !1;
                WF.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else WF.DIFFUSE = !1, WF.AMBIENT = !1, WF.OPACITY = !1, WF.REFLECTION = !1, WF.EMISSIVE = !1, WF.LIGHTMAP = !1, WF.BUMP = !1, WF.REFRACTION = !1;
              WF.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), WF.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, WF.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, WF.SPECULAROVERALPHA = this._useSpecularOverAlpha, WF.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, WF.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, WF.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(jF), WF.TEXTURE_REPETITION_MODE = tF.version > 1 || tF.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = WF, this._eventInfo.subMesh = pF, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (WF._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(WF), WF.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, WF.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (WF._areFresnelDirty && (FF.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (WF.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, WF.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, WF.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, WF.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, WF.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, WF.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, WF._needNormals = !0, WF.FRESNEL = !0) : WF.FRESNEL = !1), WF.AREALIGHTUSED || WF.CLUSTLIGHT_BATCH)
              for (let FF = 0; FF < jF.lightSources.length; FF++)
                if (!jF.lightSources[FF]._isReady()) return !1;
            (0, DF.Z)(jF, vF, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(jF), WF, this._applyDecalMapAfterDetailMap, this._useVertexPulling, pF.getRenderingMesh(), this._isVertexOutputInvariant), (0, DF.Q)(vF, tF, this, WF, HF, null, pF.getRenderingMesh().hasThinInstances), this._eventInfo.defines = WF, this._eventInfo.mesh = jF, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, DF.P)(jF, WF, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let gF = !1;
            if (WF.isDirty) {
              const HF = WF._areLightsDisposed;
              WF.markAsProcessed();
              const oF = new ZF.b;
              WF.REFLECTION && oF.addFallback(0, "REFLECTION"), WF.SPECULAR && oF.addFallback(0, "SPECULAR"), WF.BUMP && oF.addFallback(0, "BUMP"), WF.PARALLAX && oF.addFallback(1, "PARALLAX"), WF.PARALLAX_RHS && oF.addFallback(1, "PARALLAX_RHS"), WF.PARALLAXOCCLUSION && oF.addFallback(0, "PARALLAXOCCLUSION"), WF.SPECULAROVERALPHA && oF.addFallback(0, "SPECULAROVERALPHA"), WF.FOG && oF.addFallback(1, "FOG"), WF.POINTSIZE && oF.addFallback(0, "POINTSIZE"), WF.LOGARITHMICDEPTH && oF.addFallback(0, "LOGARITHMICDEPTH"), (0, DF.A)(WF, oF, this._maxSimultaneousLights), WF.SPECULARTERM && oF.addFallback(0, "SPECULARTERM"), WF.DIFFUSEFRESNEL && oF.addFallback(1, "DIFFUSEFRESNEL"), WF.OPACITYFRESNEL && oF.addFallback(2, "OPACITYFRESNEL"), WF.REFLECTIONFRESNEL && oF.addFallback(3, "REFLECTIONFRESNEL"), WF.EMISSIVEFRESNEL && oF.addFallback(4, "EMISSIVEFRESNEL"), WF.FRESNEL && oF.addFallback(4, "FRESNEL"), WF.MULTIVIEW && oF.addFallback(0, "MULTIVIEW");
              const CF = [KF.j.PositionKind];
              WF.NORMAL && CF.push(KF.j.NormalKind), WF.TANGENT && CF.push(KF.j.TangentKind);
              for (let FF = 1; FF <= 6; ++FF) WF["UV" + FF] && CF.push(`uv${1===FF?"":FF}`);
              WF.VERTEXCOLOR && CF.push(KF.j.ColorKind), (0, DF.E)(CF, jF, WF, oF), (0, DF.G)(CF, WF), (0, DF.K)(CF, jF, WF), (0, DF.C)(CF, jF, WF);
              let iF = "default";
              const lF = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                sF = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, DF.gb)(lF, sF, !1);
              const yF = ["Material", "Scene", "Mesh"],
                hF = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: WF.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = oF, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = WF, this._eventInfo.uniforms = lF, this._eventInfo.attributes = CF, this._eventInfo.samplers = sF, this._eventInfo.uniformBuffersNames = yF, this._eventInfo.customCode = void 0, this._eventInfo.mesh = jF, this._eventInfo.indexParameters = hF, this._callbackPluginEventGeneric(128, this._eventInfo), OF.b.AddUniformsAndSamplers(lF, sF), zF.d.AddUniforms(lF), zF.d.AddSamplers(sF), qF.e && (qF.e.PrepareUniforms(lF, WF), qF.e.PrepareSamplers(sF, WF)), (0, DF.kb)({
                  uniformsNames: lF,
                  uniformBuffersNames: yF,
                  samplers: sF,
                  defines: WF,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, JF.d)(lF), this._useVertexPulling) {
                const FF = pF.getRenderingMesh(),
                  jF = FF?.geometry;
                jF && (this._vertexPullingMetadata = (0, RF.i)(jF), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((FF, jF) => {
                  lF.push(`vp_${jF}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const bF = {};
              this.customShaderNameResolve && (iF = this.customShaderNameResolve(iF, lF, yF, sF, WF, CF, bF));
              const YF = WF.toString(),
                XF = pF.effect,
                QF = vF.Gl().createEffect(iF, {
                  attributes: CF,
                  uniformsNames: lF,
                  uniformBuffersNames: yF,
                  samplers: sF,
                  defines: YF,
                  fallbacks: oF,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: hF,
                  processFinalCode: bF.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: WF.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: FF._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, tF);
              if (this._eventInfo.customCode = void 0, QF)
                if (this._onEffectCreatedObservable && (MF.effect = QF, MF.subMesh = pF, this._onEffectCreatedObservable.notifyObservers(MF)), this.allowShaderHotSwapping && XF && !QF.isReady()) {
                  if (WF.markAsUnprocessed(), gF = this.isFrozen, HF) return WF._areLightsDisposed = !0, !1
                } else vF.resetCachedMaterial(), pF.setEffect(QF, WF, this._materialContext)
            }
            return !(!pF.effect || !pF.effect.isReady()) && (WF._renderId = vF.getRenderId(), oF._wasPreviouslyReady = !gF, oF._wasPreviouslyUsingInstances = HF, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const FF = this._uniformBuffer;
            FF.addUniform("diffuseLeftColor", 4), FF.addUniform("diffuseRightColor", 4), FF.addUniform("opacityParts", 4), FF.addUniform("reflectionLeftColor", 4), FF.addUniform("reflectionRightColor", 4), FF.addUniform("refractionLeftColor", 4), FF.addUniform("refractionRightColor", 4), FF.addUniform("emissiveLeftColor", 4), FF.addUniform("emissiveRightColor", 4), FF.addUniform("vDiffuseInfos", 2), FF.addUniform("vAmbientInfos", 2), FF.addUniform("vOpacityInfos", 2), FF.addUniform("vEmissiveInfos", 2), FF.addUniform("vLightmapInfos", 2), FF.addUniform("vSpecularInfos", 2), FF.addUniform("vBumpInfos", 3), FF.addUniform("diffuseMatrix", 16), FF.addUniform("ambientMatrix", 16), FF.addUniform("opacityMatrix", 16), FF.addUniform("emissiveMatrix", 16), FF.addUniform("lightmapMatrix", 16), FF.addUniform("specularMatrix", 16), FF.addUniform("bumpMatrix", 16), FF.addUniform("vTangentSpaceParams", 2), FF.addUniform("pointSize", 1), FF.addUniform("alphaCutOff", 1), FF.addUniform("refractionMatrix", 16), FF.addUniform("vRefractionInfos", 4), FF.addUniform("vRefractionPosition", 3), FF.addUniform("vRefractionSize", 3), FF.addUniform("vSpecularColor", 4), FF.addUniform("vEmissiveColor", 3), FF.addUniform("vDiffuseColor", 4), FF.addUniform("vAmbientColor", 3), FF.addUniform("cameraInfo", 4), FF.addUniform("vTextureRepetitionHexTilingParams", 4), (0, DF.eb)(FF, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(jF, pF, HF) {
            const oF = this.TE(),
              vF = HF.materialDefines;
            if (!vF) return;
            const KF = HF.effect;
            if (!KF) return;
            this._activeEffect = KF, pF.getMeshUniformBuffer().bindToEffect(KF, "Mesh"), pF.transferToEffect(jF), this._uniformBuffer.bindToEffect(KF, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, oF, pF, jF, this.isFrozen), OF.b.Bind(oF.Gl().currentRenderPassId, this._activeEffect, pF, jF, this);
            const zF = oF.activeCamera;
            zF ? this._uniformBuffer.updateFloat4("cameraInfo", zF.minZ, zF.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const CF = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", CF[0], CF[1], CF[2], CF[3]), this._eventInfo.subMesh = HF, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), vF.OBJECTSPACE_NORMALMAP && (jF.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const qF = this._mustRebind(oF, KF, HF, pF.visibility),
              gF = oF.Gl()._features.needToAlwaysBindUniformBuffers;
            (0, DF.g)(pF, KF), this._vertexPullingMetadata && (0, RF.e)(KF, this._vertexPullingMetadata);
            const iF = this._uniformBuffer;
            if (qF) {
              if (this.bindViewProjection(KF), !iF.useUbo || !this.isFrozen || !iF.isSync || HF._drawWrapper._forceRebindOnNextCall) {
                if (FF.FresnelEnabled && vF.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (iF.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), iF.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const FF = tF.k.Color3[0];
                    FF.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), iF.updateColor4("opacityParts", FF, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (iF.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), iF.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (iF.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), iF.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (iF.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), iF.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (vF.ALPHATEST && iF.updateFloat("alphaCutOff", this.alphaCutOff), oF.texturesEnabled && (this._diffuseTexture && FF.DiffuseTextureEnabled && (iF.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, DF.z)(this._diffuseTexture, iF, "diffuse")), this._ambientTexture && FF.AmbientTextureEnabled && (iF.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, DF.z)(this._ambientTexture, iF, "ambient")), this._opacityTexture && FF.OpacityTextureEnabled && (iF.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, DF.z)(this._opacityTexture, iF, "opacity")), (0, DF.l)(oF, vF, iF, tF.e.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && FF.ReflectionTextureEnabled || iF.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && FF.EmissiveTextureEnabled && (iF.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, DF.z)(this._emissiveTexture, iF, "emissive")), this._lightmapTexture && FF.LightmapTextureEnabled && (iF.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, DF.z)(this._lightmapTexture, iF, "lightmap")), this._specularTexture && FF.SpecularTextureEnabled && (iF.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, DF.z)(this._specularTexture, iF, "specular")), this._bumpTexture && oF.Gl().getCaps().standardDerivatives && FF.BumpTextureEnabled && (iF.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, DF.z)(this._bumpTexture, iF, "bump"), oF._mirroredCameraPosition ? iF.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : iF.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && FF.RefractionTextureEnabled)) {
                  let FF = 1;
                  if (this._refractionTexture.isCube || (iF.djF("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (FF = this._refractionTexture.depth)), iF.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, FF, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const FF = this._refractionTexture;
                    iF.updateVector3("vRefractionPosition", FF.boundingBoxPosition), iF.updateVector3("vRefractionSize", FF.boundingBoxSize)
                  }
                }
                this.pointsCloud && iF.updateFloat("pointSize", this.pointSize), iF.updateColor4("vSpecularColor", this.specularColor, this.specularPower), iF.updateColor3("vEmissiveColor", FF.EmissiveTextureEnabled ? this.emissiveColor : tF.e.BlackReadOnly), iF.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), oF.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), iF.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              oF.texturesEnabled && (this._diffuseTexture && FF.DiffuseTextureEnabled && KF.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && FF.AmbientTextureEnabled && KF.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && FF.OpacityTextureEnabled && KF.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && FF.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? KF.setTexture("reflectionCubeSampler", this._reflectionTexture) : KF.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && FF.EmissiveTextureEnabled && KF.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && FF.LightmapTextureEnabled && KF.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && FF.SpecularTextureEnabled && KF.setTexture("specularSampler", this._specularTexture), this._bumpTexture && oF.Gl().getCaps().standardDerivatives && FF.BumpTextureEnabled && KF.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && FF.RefractionTextureEnabled && (this._refractionTexture.isCube ? KF.setTexture("refractionCubeSampler", this._refractionTexture) : KF.setTexture("refraction2DSampler", this._refractionTexture))), this.TE().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(pF) && this.TE().depthPeelingRenderer.bind(KF), this._eventInfo.subMesh = HF, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, JF.g)(KF, this, oF), this.bindEyePosition(KF)
            } else gF && (this._needToBindSceneUbo = !0);
            !qF && this.isFrozen && !gF || !oF.lightsEnabled || this._disableLighting || (0, DF.p)(oF, pF, KF, vF, this._maxSimultaneousLights), !qF && this.isFrozen || ((oF.fogEnabled && pF.applyFog && oF.fogMode !== WF.e.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || pF.receiveShadows || vF.PREPASS || vF.CLUSTLIGHT_BATCH) && this.bindView(KF), (0, DF.h)(oF, pF, KF), vF.NUM_MORPH_INFLUENCERS && (0, DF.s)(pF, KF), vF.BAKED_VERTEX_ANIMATION_TEXTURE && pF.bakedVertexAnimationManager?.bind(KF, vF.INSTANCES), this.useLogarithmicDepth && (0, DF.r)(vF, KF, oF), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(pF, this._activeEffect, HF), iF.update()
          }
          _canBindRunFollower(jF, pF, HF, oF, vF) {
            const WF = jF.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === FF.prototype.isReadyForSubMesh && this.bindForSubMesh === FF.prototype.bindForSubMesh && this._mustRebind === lF.c.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !pF._features.needToAlwaysBindUniformBuffers && !(WF && WF.enabled && WF.currentRTisSceneRT) && !OF.b._Configurations[pF.currentRenderPassId] && !oF.materialDefines?.OBJECTSPACE_NORMALMAP && !HF.skeleton && !vF._bonesComputationForcedToCPU
          }
          _bindRunFollower(FF, jF, pF, HF) {
            this._activeEffect = HF, jF.getMeshUniformBuffer().bindToEffect(HF, "Mesh"), jF.transferToEffect(FF);
            const oF = this._uniformBuffer;
            oF.bindToEffect(HF, "Material");
            const vF = this._scene.activeCamera;
            vF ? oF.updateFloat4("cameraInfo", vF.minZ, vF.maxZ, 0, 0) : oF.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const WF = this.textureRepetitionHexTilingParams;
            oF.updateFloat4("vTextureRepetitionHexTilingParams", WF[0], WF[1], WF[2], WF[3]), this._afterBind(jF, HF, pF), oF.update()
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
          dispose(FF, jF) {
            jF && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(FF, jF)
          }
          clone(jF) {
            let pF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const oF = hF.b.Clone((() => new FF(jF, this.TE())), this, {
              cloneTexturesOnlyOnce: pF
            });
            return oF.name = jF, oF.id = jF, this.stencil.copyTo(oF.stencil), this._clonePlugins(oF, HF), oF
          }
          static Parse(jF, pF, HF) {
            const oF = hF.b.Parse((() => new FF(jF.name, pF)), jF, pF, HF);
            return jF.stencil && oF.stencil.parse(jF.stencil, pF, HF), gF.d._ParsePlugins(jF, oF, pF, HF), oF
          }
          static get DiffuseTextureEnabled() {
            return sF.b.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(FF) {
            sF.b.DiffuseTextureEnabled = FF
          }
          static get DetailTextureEnabled() {
            return sF.b.DetailTextureEnabled
          }
          static set DetailTextureEnabled(FF) {
            sF.b.DetailTextureEnabled = FF
          }
          static get AmbientTextureEnabled() {
            return sF.b.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(FF) {
            sF.b.AmbientTextureEnabled = FF
          }
          static get OpacityTextureEnabled() {
            return sF.b.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(FF) {
            sF.b.OpacityTextureEnabled = FF
          }
          static get ReflectionTextureEnabled() {
            return sF.b.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(FF) {
            sF.b.ReflectionTextureEnabled = FF
          }
          static get EmissiveTextureEnabled() {
            return sF.b.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(FF) {
            sF.b.EmissiveTextureEnabled = FF
          }
          static get SpecularTextureEnabled() {
            return sF.b.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(FF) {
            sF.b.SpecularTextureEnabled = FF
          }
          static get BumpTextureEnabled() {
            return sF.b.BumpTextureEnabled
          }
          static set BumpTextureEnabled(FF) {
            sF.b.BumpTextureEnabled = FF
          }
          static get LightmapTextureEnabled() {
            return sF.b.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(FF) {
            sF.b.LightmapTextureEnabled = FF
          }
          static get RefractionTextureEnabled() {
            return sF.b.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(FF) {
            sF.b.RefractionTextureEnabled = FF
          }
          static get ColorGradingTextureEnabled() {
            return sF.b.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(FF) {
            sF.b.ColorGradingTextureEnabled = FF
          }
          static get FresnelEnabled() {
            return sF.b.FresnelEnabled
          }
          static set FresnelEnabled(FF) {
            sF.b.FresnelEnabled = FF
          }
        }, jF = new WeakMap, CF = new WeakMap, iF = new WeakMap, YF = new WeakMap, XF = new WeakMap, QF = new WeakMap, mF = new WeakMap, IF = new WeakMap, TF = new WeakMap, fF = new WeakMap, aF = new WeakMap, VF = new WeakMap, EF = new WeakMap, dF = new WeakMap, nF = new WeakMap, BF = new WeakMap, AF = new WeakMap, UF = new WeakMap, eF = new WeakMap, GF = new WeakMap, SF = new WeakMap, wF = new WeakMap, cF = new WeakMap, uF = new WeakMap, rF = new WeakMap, kF = new WeakMap, PF = new WeakMap, NF = new WeakMap, Fj = new WeakMap, jj = new WeakMap, pj = new WeakMap, Hj = new WeakMap, (() => {
          const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xp[Symbol.metadata] ?? null) : void 0;
          oj = [(0, oF.C)("diffuseTexture")], vj = [(0, oF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], Wj = [(0, oF.C)("ambientTexture")], tj = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], Kj = [(0, oF.C)("opacityTexture")], zj = [(0, oF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], Cj = [(0, oF.C)("reflectionTexture")], qj = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], gj = [(0, oF.C)("emissiveTexture")], ij = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], lj = [(0, oF.C)("specularTexture")], sj = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], Zj = [(0, oF.C)("bumpTexture")], yj = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], Jj = [(0, oF.C)("lightmapTexture")], Rj = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], Dj = [(0, oF.C)("refractionTexture")], hj = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], bj = [(0, oF.h)("ambient")], Oj = [(0, oF.h)("diffuse")], Yj = [(0, oF.h)("specular")], Xj = [(0, oF.h)("emissive")], Qj = [(0, oF.I)()], mj = [(0, oF.I)("useAlphaFromDiffuseTexture")], Ij = [() => ({
            init(FF) {
              return void 0 === FF && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = FF), FF
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(FF) {
              this._useAlphaFromDiffuseTexture = FF
            }
          })], Mj = [(0, oF.I)("useEmissiveAsIllumination")], Tj = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], Lj = [(0, oF.I)("linkEmissiveWithDiffuse")], xj = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], fj = [(0, oF.I)("useSpecularOverAlpha")], aj = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], Vj = [(0, oF.I)("useReflectionOverAlpha")], Ej = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], dj = [(0, oF.I)("disableLighting")], nj = [(0, oF.d)("_markAllSubMeshesAsLightsDirty")], Bj = [(0, oF.I)("useObjectSpaceNormalMap")], Aj = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], Uj = [(0, oF.I)("useParallax")], ej = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], Gj = [(0, oF.I)("useParallaxOcclusion")], Sj = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], wj = [(0, oF.I)()], cj = [(0, oF.I)("roughness")], uj = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], rj = [(0, oF.I)()], kj = [(0, oF.I)()], Pj = [(0, oF.I)()], Nj = [(0, oF.I)("useLightmapAsShadowmap")], Fp = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], jp = [(0, oF.o)("diffuseFresnelParameters")], pp = [(0, oF.d)("_markAllSubMeshesAsFresnelDirty")], Hp = [(0, oF.o)("opacityFresnelParameters")], op = [(0, oF.d)("_markAllSubMeshesAsFresnelAndMiscDirty")], vp = [(0, oF.o)("reflectionFresnelParameters")], Wp = [(0, oF.d)("_markAllSubMeshesAsFresnelDirty")], tp = [(0, oF.o)("refractionFresnelParameters")], Kp = [(0, oF.d)("_markAllSubMeshesAsFresnelDirty")], zp = [(0, oF.o)("emissiveFresnelParameters")], Cp = [(0, oF.d)("_markAllSubMeshesAsFresnelDirty")], qp = [(0, oF.I)("useReflectionFresnelFromSpecular")], gp = [(0, oF.d)("_markAllSubMeshesAsFresnelDirty")], ip = [(0, oF.I)("useGlossinessFromSpecularMapAlpha")], lp = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], sp = [(0, oF.I)("maxSimultaneousLights")], Zp = [(0, oF.d)("_markAllSubMeshesAsLightsDirty")], yp = [(0, oF.I)("invertNormalMapX")], Jp = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], Rp = [(0, oF.I)("invertNormalMapY")], Dp = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], hp = [(0, oF.I)("twoSidedLighting")], bp = [(0, oF.d)("_markAllSubMeshesAsTexturesDirty")], Op = [(0, oF.I)("applyDecalMapAfterDetailMap")], Yp = [(0, oF.d)("_markAllSubMeshesAsMiscDirty")], (0, HF.i)(FF, null, vj, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "diffuseTexture" in FF,
              get: FF => FF.diffuseTexture,
              set: (FF, jF) => {
                FF.diffuseTexture = jF
              }
            },
            metadata: jF
          }, Ip, Mp), (0, HF.i)(FF, null, tj, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "ambientTexture" in FF,
              get: FF => FF.ambientTexture,
              set: (FF, jF) => {
                FF.ambientTexture = jF
              }
            },
            metadata: jF
          }, xp, fp), (0, HF.i)(FF, null, zj, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "opacityTexture" in FF,
              get: FF => FF.opacityTexture,
              set: (FF, jF) => {
                FF.opacityTexture = jF
              }
            },
            metadata: jF
          }, Ep, dp), (0, HF.i)(FF, null, qj, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "reflectionTexture" in FF,
              get: FF => FF.reflectionTexture,
              set: (FF, jF) => {
                FF.reflectionTexture = jF
              }
            },
            metadata: jF
          }, Ap, Up), (0, HF.i)(FF, null, ij, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "emissiveTexture" in FF,
              get: FF => FF.emissiveTexture,
              set: (FF, jF) => {
                FF.emissiveTexture = jF
              }
            },
            metadata: jF
          }, Sp, wp), (0, HF.i)(FF, null, sj, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularTexture" in FF,
              get: FF => FF.specularTexture,
              set: (FF, jF) => {
                FF.specularTexture = jF
              }
            },
            metadata: jF
          }, kp, Pp), (0, HF.i)(FF, null, yj, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "bumpTexture" in FF,
              get: FF => FF.bumpTexture,
              set: (FF, jF) => {
                FF.bumpTexture = jF
              }
            },
            metadata: jF
          }, jH, pH), (0, HF.i)(FF, null, Rj, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "lightmapTexture" in FF,
              get: FF => FF.lightmapTexture,
              set: (FF, jF) => {
                FF.lightmapTexture = jF
              }
            },
            metadata: jF
          }, vH, WH), (0, HF.i)(FF, null, hj, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "refractionTexture" in FF,
              get: FF => FF.refractionTexture,
              set: (FF, jF) => {
                FF.refractionTexture = jF
              }
            },
            metadata: jF
          }, zH, CH), (0, HF.i)(FF, null, Ij, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "useAlphaFromDiffuseTexture" in FF,
              get: FF => FF.useAlphaFromDiffuseTexture,
              set: (FF, jF) => {
                FF.useAlphaFromDiffuseTexture = jF
              }
            },
            metadata: jF
          }, OH, YH), (0, HF.i)(FF, null, Tj, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: FF => "useEmissiveAsIllumination" in FF,
              get: FF => FF.useEmissiveAsIllumination,
              set: (FF, jF) => {
                FF.useEmissiveAsIllumination = jF
              }
            },
            metadata: jF
          }, mH, IH), (0, HF.i)(FF, null, xj, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: FF => "linkEmissiveWithDiffuse" in FF,
              get: FF => FF.linkEmissiveWithDiffuse,
              set: (FF, jF) => {
                FF.linkEmissiveWithDiffuse = jF
              }
            },
            metadata: jF
          }, LH, xH), (0, HF.i)(FF, null, aj, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "useSpecularOverAlpha" in FF,
              get: FF => FF.useSpecularOverAlpha,
              set: (FF, jF) => {
                FF.useSpecularOverAlpha = jF
              }
            },
            metadata: jF
          }, VH, EH), (0, HF.i)(FF, null, Ej, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "useReflectionOverAlpha" in FF,
              get: FF => FF.useReflectionOverAlpha,
              set: (FF, jF) => {
                FF.useReflectionOverAlpha = jF
              }
            },
            metadata: jF
          }, BH, AH), (0, HF.i)(FF, null, nj, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: FF => "disableLighting" in FF,
              get: FF => FF.disableLighting,
              set: (FF, jF) => {
                FF.disableLighting = jF
              }
            },
            metadata: jF
          }, GH, SH), (0, HF.i)(FF, null, Aj, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: FF => "useObjectSpaceNormalMap" in FF,
              get: FF => FF.useObjectSpaceNormalMap,
              set: (FF, jF) => {
                FF.useObjectSpaceNormalMap = jF
              }
            },
            metadata: jF
          }, uH, rH), (0, HF.i)(FF, null, ej, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: FF => "useParallax" in FF,
              get: FF => FF.useParallax,
              set: (FF, jF) => {
                FF.useParallax = jF
              }
            },
            metadata: jF
          }, NH, Fo), (0, HF.i)(FF, null, Sj, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: FF => "useParallaxOcclusion" in FF,
              get: FF => FF.useParallaxOcclusion,
              set: (FF, jF) => {
                FF.useParallaxOcclusion = jF
              }
            },
            metadata: jF
          }, Ho, oo), (0, HF.i)(FF, null, uj, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: FF => "roughness" in FF,
              get: FF => FF.roughness,
              set: (FF, jF) => {
                FF.roughness = jF
              }
            },
            metadata: jF
          }, zo, Co), (0, HF.i)(FF, null, Fp, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: FF => "useLightmapAsShadowmap" in FF,
              get: FF => FF.useLightmapAsShadowmap,
              set: (FF, jF) => {
                FF.useLightmapAsShadowmap = jF
              }
            },
            metadata: jF
          }, Do, ho), (0, HF.i)(FF, null, pp, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "diffuseFresnelParameters" in FF,
              get: FF => FF.diffuseFresnelParameters,
              set: (FF, jF) => {
                FF.diffuseFresnelParameters = jF
              }
            },
            metadata: jF
          }, Yo, Xo), (0, HF.i)(FF, null, op, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "opacityFresnelParameters" in FF,
              get: FF => FF.opacityFresnelParameters,
              set: (FF, jF) => {
                FF.opacityFresnelParameters = jF
              }
            },
            metadata: jF
          }, Io, Mo), (0, HF.i)(FF, null, Wp, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "reflectionFresnelParameters" in FF,
              get: FF => FF.reflectionFresnelParameters,
              set: (FF, jF) => {
                FF.reflectionFresnelParameters = jF
              }
            },
            metadata: jF
          }, xo, fo), (0, HF.i)(FF, null, Kp, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "refractionFresnelParameters" in FF,
              get: FF => FF.refractionFresnelParameters,
              set: (FF, jF) => {
                FF.refractionFresnelParameters = jF
              }
            },
            metadata: jF
          }, Eo, no), (0, HF.i)(FF, null, Cp, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "emissiveFresnelParameters" in FF,
              get: FF => FF.emissiveFresnelParameters,
              set: (FF, jF) => {
                FF.emissiveFresnelParameters = jF
              }
            },
            metadata: jF
          }, Uo, eo), (0, HF.i)(FF, null, gp, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: FF => "useReflectionFresnelFromSpecular" in FF,
              get: FF => FF.useReflectionFresnelFromSpecular,
              set: (FF, jF) => {
                FF.useReflectionFresnelFromSpecular = jF
              }
            },
            metadata: jF
          }, wo, co), (0, HF.i)(FF, null, lp, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "useGlossinessFromSpecularMapAlpha" in FF,
              get: FF => FF.useGlossinessFromSpecularMapAlpha,
              set: (FF, jF) => {
                FF.useGlossinessFromSpecularMapAlpha = jF
              }
            },
            metadata: jF
          }, ko, Po), (0, HF.i)(FF, null, Zp, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: FF => "maxSimultaneousLights" in FF,
              get: FF => FF.maxSimultaneousLights,
              set: (FF, jF) => {
                FF.maxSimultaneousLights = jF
              }
            },
            metadata: jF
          }, jv, pv), (0, HF.i)(FF, null, Jp, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: FF => "invertNormalMapX" in FF,
              get: FF => FF.invertNormalMapX,
              set: (FF, jF) => {
                FF.invertNormalMapX = jF
              }
            },
            metadata: jF
          }, vv, Wv), (0, HF.i)(FF, null, Dp, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: FF => "invertNormalMapY" in FF,
              get: FF => FF.invertNormalMapY,
              set: (FF, jF) => {
                FF.invertNormalMapY = jF
              }
            },
            metadata: jF
          }, zv, Cv), (0, HF.i)(FF, null, bp, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: FF => "twoSidedLighting" in FF,
              get: FF => FF.twoSidedLighting,
              set: (FF, jF) => {
                FF.twoSidedLighting = jF
              }
            },
            metadata: jF
          }, iv, lv), (0, HF.i)(FF, null, Yp, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: FF => "applyDecalMapAfterDetailMap" in FF,
              get: FF => FF.applyDecalMapAfterDetailMap,
              set: (FF, jF) => {
                FF.applyDecalMapAfterDetailMap = jF
              }
            },
            metadata: jF
          }, yv, Jv), (0, HF.i)(null, null, oj, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_diffuseTexture" in FF,
              get: FF => FF._diffuseTexture,
              set: (FF, jF) => {
                FF._diffuseTexture = jF
              }
            },
            metadata: jF
          }, Qp, mp), (0, HF.i)(null, null, Wj, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_ambientTexture" in FF,
              get: FF => FF._ambientTexture,
              set: (FF, jF) => {
                FF._ambientTexture = jF
              }
            },
            metadata: jF
          }, Tp, Lp), (0, HF.i)(null, null, Kj, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_opacityTexture" in FF,
              get: FF => FF._opacityTexture,
              set: (FF, jF) => {
                FF._opacityTexture = jF
              }
            },
            metadata: jF
          }, ap, Vp), (0, HF.i)(null, null, Cj, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_reflectionTexture" in FF,
              get: FF => FF._reflectionTexture,
              set: (FF, jF) => {
                FF._reflectionTexture = jF
              }
            },
            metadata: jF
          }, np, Bp), (0, HF.i)(null, null, gj, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_emissiveTexture" in FF,
              get: FF => FF._emissiveTexture,
              set: (FF, jF) => {
                FF._emissiveTexture = jF
              }
            },
            metadata: jF
          }, ep, Gp), (0, HF.i)(null, null, lj, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_specularTexture" in FF,
              get: FF => FF._specularTexture,
              set: (FF, jF) => {
                FF._specularTexture = jF
              }
            },
            metadata: jF
          }, cp, rp), (0, HF.i)(null, null, Zj, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_bumpTexture" in FF,
              get: FF => FF._bumpTexture,
              set: (FF, jF) => {
                FF._bumpTexture = jF
              }
            },
            metadata: jF
          }, Np, FH), (0, HF.i)(null, null, Jj, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_lightmapTexture" in FF,
              get: FF => FF._lightmapTexture,
              set: (FF, jF) => {
                FF._lightmapTexture = jF
              }
            },
            metadata: jF
          }, HH, oH), (0, HF.i)(null, null, Dj, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_refractionTexture" in FF,
              get: FF => FF._refractionTexture,
              set: (FF, jF) => {
                FF._refractionTexture = jF
              }
            },
            metadata: jF
          }, tH, KH), (0, HF.i)(null, null, bj, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "ambientColor" in FF,
              get: FF => FF.ambientColor,
              set: (FF, jF) => {
                FF.ambientColor = jF
              }
            },
            metadata: jF
          }, qH, gH), (0, HF.i)(null, null, Oj, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "diffuseColor" in FF,
              get: FF => FF.diffuseColor,
              set: (FF, jF) => {
                FF.diffuseColor = jF
              }
            },
            metadata: jF
          }, iH, lH), (0, HF.i)(null, null, Yj, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularColor" in FF,
              get: FF => FF.specularColor,
              set: (FF, jF) => {
                FF.specularColor = jF
              }
            },
            metadata: jF
          }, sH, ZH), (0, HF.i)(null, null, Xj, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "emissiveColor" in FF,
              get: FF => FF.emissiveColor,
              set: (FF, jF) => {
                FF.emissiveColor = jF
              }
            },
            metadata: jF
          }, yH, JH), (0, HF.i)(null, null, Qj, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularPower" in FF,
              get: FF => FF.specularPower,
              set: (FF, jF) => {
                FF.specularPower = jF
              }
            },
            metadata: jF
          }, RH, DH), (0, HF.i)(null, null, mj, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useAlphaFromDiffuseTexture" in FF,
              get: FF => FF._useAlphaFromDiffuseTexture,
              set: (FF, jF) => {
                FF._useAlphaFromDiffuseTexture = jF
              }
            },
            metadata: jF
          }, hH, bH), (0, HF.i)(null, null, Mj, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useEmissiveAsIllumination" in FF,
              get: FF => FF._useEmissiveAsIllumination,
              set: (FF, jF) => {
                FF._useEmissiveAsIllumination = jF
              }
            },
            metadata: jF
          }, XH, QH), (0, HF.i)(null, null, Lj, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: FF => "_linkEmissiveWithDiffuse" in FF,
              get: FF => FF._linkEmissiveWithDiffuse,
              set: (FF, jF) => {
                FF._linkEmissiveWithDiffuse = jF
              }
            },
            metadata: jF
          }, MH, TH), (0, HF.i)(null, null, fj, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useSpecularOverAlpha" in FF,
              get: FF => FF._useSpecularOverAlpha,
              set: (FF, jF) => {
                FF._useSpecularOverAlpha = jF
              }
            },
            metadata: jF
          }, fH, aH), (0, HF.i)(null, null, Vj, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useReflectionOverAlpha" in FF,
              get: FF => FF._useReflectionOverAlpha,
              set: (FF, jF) => {
                FF._useReflectionOverAlpha = jF
              }
            },
            metadata: jF
          }, dH, nH), (0, HF.i)(null, null, dj, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: FF => "_disableLighting" in FF,
              get: FF => FF._disableLighting,
              set: (FF, jF) => {
                FF._disableLighting = jF
              }
            },
            metadata: jF
          }, UH, eH), (0, HF.i)(null, null, Bj, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useObjectSpaceNormalMap" in FF,
              get: FF => FF._useObjectSpaceNormalMap,
              set: (FF, jF) => {
                FF._useObjectSpaceNormalMap = jF
              }
            },
            metadata: jF
          }, wH, cH), (0, HF.i)(null, null, Uj, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useParallax" in FF,
              get: FF => FF._useParallax,
              set: (FF, jF) => {
                FF._useParallax = jF
              }
            },
            metadata: jF
          }, kH, PH), (0, HF.i)(null, null, Gj, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useParallaxOcclusion" in FF,
              get: FF => FF._useParallaxOcclusion,
              set: (FF, jF) => {
                FF._useParallaxOcclusion = jF
              }
            },
            metadata: jF
          }, jo, po), (0, HF.i)(null, null, wj, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: FF => "parallaxScaleBias" in FF,
              get: FF => FF.parallaxScaleBias,
              set: (FF, jF) => {
                FF.parallaxScaleBias = jF
              }
            },
            metadata: jF
          }, vo, Wo), (0, HF.i)(null, null, cj, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: FF => "_roughness" in FF,
              get: FF => FF._roughness,
              set: (FF, jF) => {
                FF._roughness = jF
              }
            },
            metadata: jF
          }, to, Ko), (0, HF.i)(null, null, rj, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: FF => "indexOfRefraction" in FF,
              get: FF => FF.indexOfRefraction,
              set: (FF, jF) => {
                FF.indexOfRefraction = jF
              }
            },
            metadata: jF
          }, qo, go), (0, HF.i)(null, null, kj, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: FF => "invertRefractionY" in FF,
              get: FF => FF.invertRefractionY,
              set: (FF, jF) => {
                FF.invertRefractionY = jF
              }
            },
            metadata: jF
          }, io, so), (0, HF.i)(null, null, Pj, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: FF => "alphaCutOff" in FF,
              get: FF => FF.alphaCutOff,
              set: (FF, jF) => {
                FF.alphaCutOff = jF
              }
            },
            metadata: jF
          }, Zo, yo), (0, HF.i)(null, null, Nj, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useLightmapAsShadowmap" in FF,
              get: FF => FF._useLightmapAsShadowmap,
              set: (FF, jF) => {
                FF._useLightmapAsShadowmap = jF
              }
            },
            metadata: jF
          }, Jo, Ro), (0, HF.i)(null, null, jp, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "_diffuseFresnelParameters" in FF,
              get: FF => FF._diffuseFresnelParameters,
              set: (FF, jF) => {
                FF._diffuseFresnelParameters = jF
              }
            },
            metadata: jF
          }, bo, Oo), (0, HF.i)(null, null, Hp, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "_opacityFresnelParameters" in FF,
              get: FF => FF._opacityFresnelParameters,
              set: (FF, jF) => {
                FF._opacityFresnelParameters = jF
              }
            },
            metadata: jF
          }, Qo, mo), (0, HF.i)(null, null, vp, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "_reflectionFresnelParameters" in FF,
              get: FF => FF._reflectionFresnelParameters,
              set: (FF, jF) => {
                FF._reflectionFresnelParameters = jF
              }
            },
            metadata: jF
          }, To, Lo), (0, HF.i)(null, null, tp, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "_refractionFresnelParameters" in FF,
              get: FF => FF._refractionFresnelParameters,
              set: (FF, jF) => {
                FF._refractionFresnelParameters = jF
              }
            },
            metadata: jF
          }, ao, Vo), (0, HF.i)(null, null, zp, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: FF => "_emissiveFresnelParameters" in FF,
              get: FF => FF._emissiveFresnelParameters,
              set: (FF, jF) => {
                FF._emissiveFresnelParameters = jF
              }
            },
            metadata: jF
          }, Bo, Ao), (0, HF.i)(null, null, qp, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useReflectionFresnelFromSpecular" in FF,
              get: FF => FF._useReflectionFresnelFromSpecular,
              set: (FF, jF) => {
                FF._useReflectionFresnelFromSpecular = jF
              }
            },
            metadata: jF
          }, Go, So), (0, HF.i)(null, null, ip, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "_useGlossinessFromSpecularMapAlpha" in FF,
              get: FF => FF._useGlossinessFromSpecularMapAlpha,
              set: (FF, jF) => {
                FF._useGlossinessFromSpecularMapAlpha = jF
              }
            },
            metadata: jF
          }, uo, ro), (0, HF.i)(null, null, sp, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: FF => "_maxSimultaneousLights" in FF,
              get: FF => FF._maxSimultaneousLights,
              set: (FF, jF) => {
                FF._maxSimultaneousLights = jF
              }
            },
            metadata: jF
          }, No, Fv), (0, HF.i)(null, null, yp, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: FF => "_invertNormalMapX" in FF,
              get: FF => FF._invertNormalMapX,
              set: (FF, jF) => {
                FF._invertNormalMapX = jF
              }
            },
            metadata: jF
          }, Hv, ov), (0, HF.i)(null, null, Rp, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: FF => "_invertNormalMapY" in FF,
              get: FF => FF._invertNormalMapY,
              set: (FF, jF) => {
                FF._invertNormalMapY = jF
              }
            },
            metadata: jF
          }, tv, Kv), (0, HF.i)(null, null, hp, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: FF => "_twoSidedLighting" in FF,
              get: FF => FF._twoSidedLighting,
              set: (FF, jF) => {
                FF._twoSidedLighting = jF
              }
            },
            metadata: jF
          }, qv, gv), (0, HF.i)(null, null, Op, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: FF => "_applyDecalMapAfterDetailMap" in FF,
              get: FF => FF._applyDecalMapAfterDetailMap,
              set: (FF, jF) => {
                FF._applyDecalMapAfterDetailMap = jF
              }
            },
            metadata: jF
          }, sv, Zv), jF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: jF
          })
        })(), FF.ForceGLSL = !1, FF._ShaderLoader = new bF.d((() => [Promise.all([pF.e(651), pF.e(650)]).then((() => pF(55260))), Promise.all([pF.e(656), pF.e(652), pF.e(665), pF.e(655)]).then((() => pF(55459)))]), (() => [Promise.all([pF.e(672), pF.e(667)]).then((() => pF(55621))), Promise.all([pF.e(673), pF.e(683), pF.e(669)]).then((() => pF(55830)))])), FF
      })(),
      aF = !1;

    function VF() {
      aF || (aF = !0, (0, qF.g)(), (0, mF.d)("BABYLON.StandardMaterial", fF), WF.e.DefaultMaterialFactory = FF => new fF("default material", FF))
    }
    Object.getOwnPropertyDescriptor(fF.prototype, "decalMap") || Object.defineProperty(fF.prototype, "decalMap", (0, IF.h)("StandardMaterial", "decalMap"))
  },
  43172: (FF, jF, pF) => {
    function HF(FF) {
      return class extends FF {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    pF.d(jF, {
      e: () => HF
    })
  },
  43159: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    class HF {
      constructor(FF, jF) {
        this._webGL = {
          load: FF,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: jF,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(FF) {
        const jF = 1 === FF ? this._webGPU : this._webGL;
        return jF.loaded ? void 0 : async () => {
          await this._loadAsync(jF)
        }
      }
      async _loadAsync(FF) {
        if (FF.loaded) return;
        let jF = FF.loadPromise;
        const pF = null === jF;
        pF && (jF = Promise.all(FF.load()), FF.loadPromise = jF);
        let HF = !1;
        try {
          await jF, HF = !0
        } finally {
          pF && this._completeLoad(FF, HF)
        }
      }
      _completeLoad(FF, jF) {
        FF.loaded = jF, FF.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);