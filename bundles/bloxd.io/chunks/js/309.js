export const id = 309;
export const ids = [309];
export const modules = {
  43397: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(43023);

    function fe(ee) {
      return class extends ee {
        constructor() {
          super(...arguments);
          const ee = new.target;
          if (!ee[Symbol.metadata]) {
            const Me = Object.getPrototypeOf(ee)?.[Symbol.metadata];
            ee[Symbol.metadata] = Me ? Object.create(Me) : {}
          }
          const Me = (0, Be.b)(ee[Symbol.metadata]);
          Me._imageProcessingConfiguration || (Me._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(ee) {
          this._attachImageProcessingConfiguration(ee), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(ee) {
          ee !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !ee && this.oW ? this._imageProcessingConfiguration = this.oW().imageProcessingConfiguration : ee && (this._imageProcessingConfiguration = ee), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(ee) {
          this.imageProcessingConfiguration.colorCurvesEnabled = ee
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(ee) {
          this.imageProcessingConfiguration.colorGradingEnabled = ee
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(ee) {
          this._imageProcessingConfiguration.toneMappingEnabled = ee
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(ee) {
          this._imageProcessingConfiguration.exposure = ee
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(ee) {
          this._imageProcessingConfiguration.contrast = ee
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(ee) {
          this._imageProcessingConfiguration.colorGradingTexture = ee
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(ee) {
          this._imageProcessingConfiguration.colorCurves = ee
        }
      }
    }
  },
  43289: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      e: () => fe
    });
    var Be = Pe(43295);

    function fe(ee) {
      return class extends ee {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class Ee extends Be.b {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  43363: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ke
    });
    var Be = Pe(43010),
      fe = Pe(43297),
      Ee = Pe(43017),
      Ne = Pe(43347),
      Qe = Pe(43295),
      Fe = Pe(43365),
      ge = Pe(43331);
    class Ue extends Qe.b {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let Ke = (() => {
      var ee, Me, Pe, Qe;
      let Ke, ke, ie, de, me, Oe, Re = Fe.d,
        ue = [],
        Ze = [],
        Se = [],
        re = [],
        Ie = [],
        De = [],
        be = [],
        ve = [],
        ne = [],
        Ae = [],
        ae = [],
        oe = [];
      return ee = class extends Re {
        get texture() {
          return (0, Be.d)(this, Me, "f")
        }
        set texture(ee) {
          (0, Be.g)(this, Me, ee, "f")
        }
        get normalBlendMethod() {
          return (0, Be.d)(this, Pe, "f")
        }
        set normalBlendMethod(ee) {
          (0, Be.g)(this, Pe, ee, "f")
        }
        get isEnabled() {
          return (0, Be.d)(this, Qe, "f")
        }
        set isEnabled(ee) {
          (0, Be.g)(this, Qe, ee, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ee) {
          let Ee = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ee, "DetailMap", 140, new Ue, Ee), this._texture = null, Me.set(this, (0, Be.m)(this, ue, void 0)), this.diffuseBlendLevel = ((0, Be.m)(this, Ze), (0, Be.m)(this, Se, 1)), this.roughnessBlendLevel = ((0, Be.m)(this, re), (0, Be.m)(this, Ie, 1)), this.bumpLevel = ((0, Be.m)(this, De), (0, Be.m)(this, be, 1)), this._normalBlendMethod = ((0, Be.m)(this, ve), fe.b.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), Pe.set(this, (0, Be.m)(this, ne, void 0)), this._isEnabled = ((0, Be.m)(this, Ae), !1), Qe.set(this, (0, Be.m)(this, ae, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Be.m)(this, oe), this._internalMarkAllSubMeshesAsTexturesDirty = ee._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ee, Me, Pe) {
          return !this._isEnabled || !(ee._areTexturesDirty && Me.texturesEnabled && Pe.getCaps().standardDerivatives && this._texture && Ne.e.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(ee, Me) {
          if (this._isEnabled) {
            ee.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const Pe = Me.xd();
            ee._areTexturesDirty && (Pe.getCaps().standardDerivatives && this._texture && Ne.e.DetailTextureEnabled && this._isEnabled ? ((0, ge.ab)(this._texture, ee, "DETAIL"), ee.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : ee.DETAIL = !1)
          } else ee.DETAIL = !1
        }
        bindForSubMesh(ee, Me) {
          if (!this._isEnabled) return;
          const Pe = this._material.isFrozen;
          ee.useUbo && Pe && ee.isSync || this._texture && Ne.e.DetailTextureEnabled && (ee.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, ge.y)(this._texture, ee, "detail")), Me.texturesEnabled && this._texture && Ne.e.DetailTextureEnabled && ee.setTexture("detailSampler", this._texture)
        }
        hasTexture(ee) {
          return this._texture === ee
        }
        getActiveTextures(ee) {
          this._texture && ee.push(this._texture)
        }
        getAnimatables(ee) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && ee.push(this._texture)
        }
        dispose(ee) {
          ee && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(ee) {
          ee.push("detailSampler")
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
      }, Me = new WeakMap, Pe = new WeakMap, Qe = new WeakMap, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(Re[Symbol.metadata] ?? null) : void 0;
        Ke = [(0, Ee.A)("detailTexture"), (0, Ee.g)("_markAllSubMeshesAsTexturesDirty")], ke = [(0, Ee.L)()], ie = [(0, Ee.L)()], de = [(0, Ee.L)()], me = [(0, Ee.L)(), (0, Ee.g)("_markAllSubMeshesAsTexturesDirty")], Oe = [(0, Ee.L)(), (0, Ee.g)("_markAllSubMeshesAsTexturesDirty")], (0, Be.j)(ee, null, Ke, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ee => "texture" in ee,
            get: ee => ee.texture,
            set: (ee, Me) => {
              ee.texture = Me
            }
          },
          metadata: Me
        }, ue, Ze), (0, Be.j)(ee, null, me, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: ee => "normalBlendMethod" in ee,
            get: ee => ee.normalBlendMethod,
            set: (ee, Me) => {
              ee.normalBlendMethod = Me
            }
          },
          metadata: Me
        }, ne, Ae), (0, Be.j)(ee, null, Oe, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isEnabled" in ee,
            get: ee => ee.isEnabled,
            set: (ee, Me) => {
              ee.isEnabled = Me
            }
          },
          metadata: Me
        }, ae, oe), (0, Be.j)(null, null, ke, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ee => "diffuseBlendLevel" in ee,
            get: ee => ee.diffuseBlendLevel,
            set: (ee, Me) => {
              ee.diffuseBlendLevel = Me
            }
          },
          metadata: Me
        }, Se, re), (0, Be.j)(null, null, ie, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ee => "roughnessBlendLevel" in ee,
            get: ee => ee.roughnessBlendLevel,
            set: (ee, Me) => {
              ee.roughnessBlendLevel = Me
            }
          },
          metadata: Me
        }, Ie, De), (0, Be.j)(null, null, de, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: ee => "bumpLevel" in ee,
            get: ee => ee.bumpLevel,
            set: (ee, Me) => {
              ee.bumpLevel = Me
            }
          },
          metadata: Me
        }, be, ve), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })(), ee
    })()
  },
  43295: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      constructor(ee) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = ee, ee)
          for (const Me in ee) Object.prototype.hasOwnProperty.call(ee, Me) && this._setDefaultValue(Me)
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
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || ee, this._isDirty = !0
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
        for (const ee of Object.keys(this)) "_" !== ee[0] && this._keys.push(ee);
        if (this._externalProperties)
          for (const ee in this._externalProperties) - 1 === this._keys.indexOf(ee) && this._keys.push(ee)
      }
      isEqual(ee) {
        if (this._keys.length !== ee._keys.length) return !1;
        for (let Me = 0; Me < this._keys.length; Me++) {
          const Pe = this._keys[Me];
          if (this[Pe] !== ee[Pe]) return !1
        }
        return !0
      }
      cloneTo(ee) {
        this._keys.length !== ee._keys.length && (ee._keys = this._keys.slice(0));
        for (let Me = 0; Me < this._keys.length; Me++) {
          const Pe = this._keys[Me];
          ee[Pe] = this[Pe]
        }
      }
      reset() {
        for (const ee of this._keys) this._setDefaultValue(ee)
      }
      _setDefaultValue(ee) {
        const Me = this._externalProperties?.[ee]?.type ?? typeof this[ee],
          Pe = this._externalProperties?.[ee]?.default;
        switch (Me) {
          case "number":
            this[ee] = Pe ?? 0;
            break;
          case "string":
            this[ee] = Pe ?? "";
            break;
          default:
            this[ee] = Pe ?? !1
        }
      }
      toString() {
        let ee = "";
        for (let Me = 0; Me < this._keys.length; Me++) {
          const Pe = this._keys[Me],
            Be = this[Pe];
          switch (typeof Be) {
            case "number":
            case "string":
              ee += "#define " + Pe + " " + Be + "\n";
              break;
            default:
              Be && (ee += "#define " + Pe + "\n")
          }
        }
        return ee
      }
    }
  },
  43385: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      d: () => Ne,
      e: () => Ee
    });
    var Be, fe = Pe(39549);

    function Ee(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const Be = Me(ee);
      if (!Number.isInteger(Be) || Be < 0 || Be > Pe) throw new Error(`Invalid geometry object ID ${Be} for mesh "${ee.name}". Object IDs must be integers between 0 and 0x${Pe.toString(16).toUpperCase()}.`);
      return Be
    }

    function Ne(ee, Me) {
      const Pe = Me(ee);
      if (!Number.isInteger(Pe) || Pe < 0 || Pe > 255 || 0 !== Pe && 0 === (63 & Pe)) throw new Error(`Invalid geometry mesh-blending tag ${Pe} for mesh "${ee.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return Pe
    }! function(ee) {
      ee[ee.Zero = 0] = "Zero", ee[ee.One = 1] = "One", ee[ee.MaxViewZ = 2] = "MaxViewZ", ee[ee.NoClear = 3] = "NoClear"
    }(Be || (Be = {}));
    class Qe {
      static CreateConfiguration(ee) {
        return Qe._Configurations[ee] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: fe.e.Zero(),
          currentViewProjection: fe.e.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, Qe._Configurations[ee]
      }
      static DeleteConfiguration(ee) {
        delete Qe._Configurations[ee]
      }
      static GetConfiguration(ee) {
        return Qe._Configurations[ee]
      }
      static _PrepareConfiguration(ee, Me, Pe) {
        const Be = Qe._Configurations[ee];
        Be._attachments = Me, Be._colorAttachments = Pe, Be._mrtCount = Me.length;
        let fe = "#define PREPASS\n";
        for (const Ee of Qe.GeometryTextureDescriptions) {
          const ee = Be.defines[Ee.defineIndex];
          void 0 !== ee && (fe += `#define ${Ee.define}\n#define ${Ee.defineIndex} ${ee}\n`)
        }
        Be.objectIdIsRedFormat && (fe += "#define PREPASS_OBJECT_ID_R8\n"), Be._defines = fe + `#define SCENE_MRT_COUNT ${Me.length}\n`
      }
      static _PrepareStringDefines(ee, Me) {
        const Pe = Qe._Configurations[ee];
        return !!Pe?._defines && (Me.push(Pe._defines), !0)
      }
      static _BindAttachmentsForEffect(ee, Me) {
        const Pe = Qe._Configurations[ee.currentRenderPassId];
        return !Pe?._attachments || (ee.bindAttachments(Me._multiTarget ? Pe._attachments : Pe._colorAttachments), Me._multiTarget || void 0 !== Pe.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(ee) {
        const Me = Qe._Configurations[ee.currentRenderPassId];
        Me?._colorAttachments && ee.bindAttachments(Me._colorAttachments)
      }
      static _BindColorAttachments(ee) {
        const Me = Qe._Configurations[ee.currentRenderPassId];
        return !Me?._colorAttachments || (ee.bindAttachments(Me._colorAttachments), void 0 !== Me.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(ee) {
        const Me = Qe._Configurations[ee.currentRenderPassId];
        return !Me?._colorAttachments || void 0 !== Me.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(ee, Me) {
        const Pe = Qe._Configurations[ee.currentRenderPassId];
        if (!Pe) return;
        const Be = ee.getAlphaMode(),
          fe = void 0 === Pe.defines.PREPASS_COLOR_INDEX || 2 === Be || 1 === Be || 17 === Be;
        Me.setFloat("geometryZeroAlphaDiscard", fe ? 1 : 0)
      }
      static AddUniformsAndSamplers(ee, Me) {
        ee.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(ee, Me) {
        for (const Pe of Me)
          if (Pe.aJ)
            for (const Me of Pe.aJ) Me._removeDrawWrapper(ee)
      }
      static PrepareDefines(ee, Me, Pe) {
        if (!Pe._arePrePassDirty) return;
        const Be = Qe._Configurations[ee];
        if (!Be) return;
        Pe.PREPASS = !0;
        let fe = 0;
        for (let Ee = 0; Ee < Qe.GeometryTextureDescriptions.length; Ee++) {
          const ee = Qe.GeometryTextureDescriptions[Ee],
            Me = ee.define,
            Ne = ee.defineIndex,
            Fe = Be.defines[Ne];
          void 0 !== Fe ? (Pe[Me] = !0, Pe[Ne] = Fe, fe++) : (Pe[Me] = !1, delete Pe[Ne])
        }
        Pe.PREPASS_OBJECT_ID_R8 = Be.objectIdIsRedFormat, Pe.SCENE_MRT_COUNT = Be._mrtCount ?? fe, Pe.BONES_VELOCITY_ENABLED = Me.useBones && Me.computeBonesUsingShaders && Me.skeleton && !Me.skeleton.isUsingTextureForMatrices && -1 === Be.excludedSkinnedMesh.indexOf(Me)
      }
      static Bind(ee, Me, Pe, Be, fe) {
        const Fe = Qe._Configurations[ee];
        if (!Fe) return;
        const ge = Pe.oW(),
          Ue = ge.xd();
        if (Fe.reverseCulling && Ue.setStateCullFaceType(ge._mirroredCameraPosition ? fe.cullBackFaces : !fe.cullBackFaces), void 0 !== Fe.defines.PREPASS_OBJECT_ID_INDEX) {
          const ee = Fe.objectIdIsRedFormat ? 255 : 16777215;
          let Be = Pe.uniqueId;
          if (Fe.objectIdProvider) Be = Ee(Pe, Fe.objectIdProvider, ee);
          else if (Be > ee) throw new Error(`Invalid geometry object ID ${Be} for mesh "${Pe.name}". Object IDs must be integers between 0 and 0x${ee.toString(16).toUpperCase()}.`);
          Me.setFloat("objectId", Be)
        }
        if (void 0 !== Fe.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const ee = Fe.meshBlendTagProvider ? Ne(Pe, Fe.meshBlendTagProvider) : Pe.meshBlendingTag;
          Me.setInt("meshBlendTag", ee)
        }
        if (void 0 !== Fe.defines.PREPASS_VELOCITY_INDEX || void 0 !== Fe.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const ee = Fe._currentWorldMatrices ?? (Fe._currentWorldMatrices = {}),
            fe = Fe._worldMatrixFrameIds ?? (Fe._worldMatrixFrameIds = {});
          if (ee[Pe.uniqueId] || (ee[Pe.uniqueId] = Be.clone(), Fe.previousWorldMatrices[Pe.uniqueId] = Be.clone()), fe[Pe.uniqueId] !== Ue.frameId && (Fe.previousWorldMatrices[Pe.uniqueId].tV(ee[Pe.uniqueId]), fe[Pe.uniqueId] = Ue.frameId), ee[Pe.uniqueId].tV(Be), -1 === Fe.lastUpdateFrameId ? (Fe.lastUpdateFrameId = Ue.frameId, Fe.previousViewProjection.tV(ge.getTransformMatrix()), Fe.currentViewProjection.tV(ge.getTransformMatrix())) : Fe.currentViewProjection.updateFlag !== ge.getTransformMatrix().updateFlag ? (Fe.lastUpdateFrameId = Ue.frameId, Fe.previousViewProjection.tV(Fe.currentViewProjection), Fe.currentViewProjection.tV(ge.getTransformMatrix())) : Fe.lastUpdateFrameId !== Ue.frameId && (Fe.lastUpdateFrameId = Ue.frameId, Fe.previousViewProjection.tV(Fe.currentViewProjection)), Me.setMatrix("previousWorld", Fe.previousWorldMatrices[Pe.uniqueId]), Me.setMatrix("previousViewProjection", Fe.previousViewProjection), Pe.useBones && Pe.computeBonesUsingShaders && Pe.skeleton) {
            const ee = Pe.skeleton;
            if (!ee.isUsingTextureForMatrices || -1 === Me.getUniformIndex("boneTextureInfo")) {
              const Be = ee.getTransformMatrices(Pe);
              Be && (Fe.previousBones[Pe.uniqueId] || (Fe.previousBones[Pe.uniqueId] = Be.slice()), Me.setMatrices("mPreviousBones", Fe.previousBones[Pe.uniqueId]), Fe.previousBones[Pe.uniqueId].set(Be))
            }
          }
        }
      }
    }
    Qe.GeometryTextureDescriptions = [{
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
    }], Qe._Configurations = {}
  },
  43365: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ke,
      e: () => de
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(42900),
      Ne = Pe(42872);
    const Qe = new RegExp("^([gimus]+)!");
    class Fe {
      constructor(ee) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = ee, this._scene = ee.oW(), this._engine = this._scene.xd()
      }
      _addPlugin(ee) {
        for (let Be = 0; Be < this._plugins.length; ++Be)
          if (this._plugins[Be].name === ee.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ee.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ee.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const Me = ee.getClassName();
        Fe._MaterialPluginClassToMainDefine[Me] || (Fe._MaterialPluginClassToMainDefine[Me] = "MATERIALPLUGIN_" + ++Fe._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (ee, Me) => this._handlePluginEvent(ee, Me), this._plugins.push(ee), this._plugins.sort(((ee, Me) => ee.priority - Me.priority)), this._codeInjectionPoints = {};
        const Pe = {};
        Pe[Fe._MaterialPluginClassToMainDefine[Me]] = {
          type: "boolean",
          default: !0
        };
        for (const Be of this._plugins) Be.collectDefines(Pe), this._collectPointNames("vertex", Be.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", Be.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = Pe, !0
      }
      _activatePlugin(ee) {
        -1 === this._activePlugins.indexOf(ee) && (this._activePlugins.push(ee), this._activePlugins.sort(((ee, Me) => ee.priority - Me.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), ee.registerForExtraEvents && (this._activePluginsForExtraEvents.push(ee), this._activePluginsForExtraEvents.sort(((ee, Me) => ee.priority - Me.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(ee) {
        for (let Me = 0; Me < this._plugins.length; ++Me)
          if (this._plugins[Me].name === ee) return this._plugins[Me];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(ee) {
        let Me = !0;
        for (const Pe of this._activePlugins) Me = Me && Pe.isReadyForSubMesh(ee.defines, this._scene, this._engine, ee.subMesh);
        ee.isReadyForSubMesh = Me
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(ee) {
        for (const Me of this._activePlugins) Me.prepareDefinesBeforeAttributes(ee.defines, this._scene, ee.mesh)
      }
      _handlePluginEventPrepareDefines(ee) {
        for (const Me of this._activePlugins) Me.prepareDefines(ee.defines, this._scene, ee.mesh)
      }
      _handlePluginEventHardBindForSubMesh(ee) {
        for (const Me of this._activePluginsForExtraEvents) Me.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ee.subMesh)
      }
      _handlePluginEventBindForSubMesh(ee) {
        for (const Me of this._activePlugins) Me.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ee.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(ee) {
        let Me = !1;
        for (const Pe of this._activePluginsForExtraEvents)
          if (Me = Pe.hasRenderTargetTextures(), Me) break;
        ee.hasRenderTargetTextures = Me
      }
      _handlePluginEventFillRenderTargetTextures(ee) {
        for (const Me of this._activePluginsForExtraEvents) Me.fillRenderTargetTextures(ee.renderTargets)
      }
      _handlePluginEvent(ee, Me) {
        switch (ee) {
          case 512: {
            const ee = Me;
            for (const Me of this._activePlugins) Me.getActiveTextures(ee.activeTextures);
            break
          }
          case 256: {
            const ee = Me;
            for (const Me of this._activePlugins) Me.getAnimatables(ee.animatables);
            break
          }
          case 1024: {
            const ee = Me;
            let Pe = !1;
            for (const Me of this._activePlugins)
              if (Pe = Me.hasTexture(ee.texture), Pe) break;
            ee.hasTexture = Pe;
            break
          }
          case 2: {
            const ee = Me;
            for (const Me of this._plugins) Me.dispose(ee.forceDisposeTextures);
            break
          }
          case 4:
            Me.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const ee = Me;
            for (const Me of this._activePlugins) ee.fallbackRank = Me.addFallbacks(ee.defines, ee.fallbacks, ee.fallbackRank), Me.getAttributes(ee.attributes, this._scene, ee.mesh);
            this._uniformList.length > 0 && ee.uniforms.push(...this._uniformList), this._samplerList.length > 0 && ee.samplers.push(...this._samplerList), this._uboList.length > 0 && ee.uniformBuffersNames.push(...this._uboList), ee.customCode = this._injectCustomCode(ee, ee.customCode);
            break
          }
          case 8: {
            const ee = Me;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const Pe = 1 === this._material.shaderLanguage;
            for (const Me of this._plugins) {
              const Be = Me.getUniforms(this._material.shaderLanguage);
              if (Be) {
                if (Be.ubo)
                  for (const Me of Be.ubo) {
                    if (Me.size && Me.type) {
                      const Be = Me.arraySize ?? 0;
                      if (ee.ubo.addUniform(Me.name, Me.size, Be), Pe) {
                        let ee;
                        switch (Me.type) {
                          case "mat4":
                            ee = "mat4x4f";
                            break;
                          case "float":
                            ee = "f32";
                            break;
                          default:
                            ee = `${Me.type}f`
                        }
                        this._uboDeclaration += Be > 0 ? `uniform ${Me.name}: array<${ee}, ${Be}>;\n` : `uniform ${Me.name}: ${ee};\n`
                      } else this._uboDeclaration += `${Me.type} ${Me.name}${Be>0?`[${Be}]`:""};\n`
                    }
                    this._uniformList.push(Me.name)
                  }
                Be.vertex && (this._vertexDeclaration += Be.vertex + "\n"), Be.fragment && (this._fragmentDeclaration += Be.fragment + "\n"), Be.externalUniforms && this._uniformList.push(...Be.externalUniforms)
              }
              Me.getSamplers(this._samplerList), Me.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(ee, Me) {
        if (Me)
          for (const Pe in Me) this._codeInjectionPoints[ee] || (this._codeInjectionPoints[ee] = {}), this._codeInjectionPoints[ee][Pe] = !0
      }
      _injectCustomCode(ee, Me) {
        return (Pe, Be) => {
          Me && (Be = Me(Pe, Be)), this._uboDeclaration && (Be = Be.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (Be = Be.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (Be = Be.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const fe = this._codeInjectionPoints?.[Pe];
          if (!fe) return Be;
          let Fe = null;
          for (let Me in fe) {
            let fe = "";
            for (const Be of this._activePlugins) {
              const Qe = this._material.shaderLanguage;
              let ge = Be.getCustomCode(Pe, Qe)?.[Me];
              ge && (Be.resolveIncludes && (null === Fe && (Fe = {
                defines: [],
                indexParameters: ee.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: Ne.d.GetShadersRepository(Qe),
                includesShadersStore: Ne.d.GetIncludesShadersStore(Qe),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                XEe: this._engine.XEe,
                processCodeAfterIncludes: void 0
              }), Fe.isFragment = "fragment" === Pe, (0, Ee.e)(ge, Fe, (ee => ge = ee))), fe += ge + "\n")
            }
            if (fe.length > 0)
              if ("!" === Me.charAt(0)) {
                Me = Me.substring(1);
                let ee = "g";
                if ("!" === Me.charAt(0)) ee = "", Me = Me.substring(1);
                else {
                  const Pe = Qe.exec(Me);
                  Pe && Pe.length >= 2 && (ee = Pe[1], Me = Me.substring(ee.length + 1))
                }
                ee.indexOf("g") < 0 && (ee += "g");
                const Pe = new RegExp(Me, ee);
                let Ee = Pe.exec(Be);
                for (; null !== Ee;) {
                  const {
                    index: ee
                  } = Ee, Me = ge(fe, Ee);
                  Be = Be.substring(0, ee) + Me + Be.substring(ee + Ee[0].length), Pe.lastIndex = ee + Me.length, Ee = Pe.exec(Be)
                }
              } else {
                const ee = "#define " + Me;
                Be = Be.replace(ee, "\n" + fe + "\n" + ee)
              }
          }
          return Be
        }
      }
    }
    Fe._MaterialPluginClassToMainDefine = {}, Fe._MaterialPluginCounter = 0;

    function ge(ee, Me) {
      return ee.replace(/\$(\d+)/g, ((ee, Pe) => {
        const Be = Number(Pe);
        return Be < Me.length ? Me[Be] : ""
      }))
    }
    var Ue = Pe(43032),
      Ke = Pe(39593);
    let ke = (() => {
        var ee;
        let Me, Pe, Ee, Ne, Qe = [],
          ge = [],
          Ke = [],
          ke = [],
          ie = [],
          de = [],
          me = [],
          Oe = [];
        return ee = class {
          isCompatible(ee) {
            return 0 === ee
          }
          _enable(ee) {
            ee && this._pluginManager._activatePlugin(this)
          }
          constructor(ee, Me, Pe, fe) {
            let Ee = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              Ue = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, Be.m)(this, Qe, void 0), this.priority = ((0, Be.m)(this, ge), (0, Be.m)(this, Ke, 500)), this.resolveIncludes = ((0, Be.m)(this, ke), (0, Be.m)(this, ie, !1)), this.registerForExtraEvents = ((0, Be.m)(this, de), (0, Be.m)(this, me, !1)), this.doNotSerialize = ((0, Be.m)(this, Oe), !1), this._material = ee, this.name = Me, this.priority = Pe, this.resolveIncludes = Ue, ee.pluginManager || (ee.pluginManager = new Fe(ee), ee.zW.add((() => {
              ee.pluginManager = void 0
            }))), this._pluginDefineNames = fe, this._pluginManager = ee.pluginManager, Ee && this._pluginManager._addPlugin(this), Ne && this._enable(!0), this.markAllDefinesAsDirty = ee._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(ee, Me, Pe, Be) {
            return !0
          }
          hardBindForSubMesh(ee, Me, Pe, Be) {}
          bindForSubMesh(ee, Me, Pe, Be) {}
          dispose(ee) {}
          getCustomCode(ee) {
            return null
          }
          collectDefines(ee) {
            if (this._pluginDefineNames)
              for (const Me of Object.keys(this._pluginDefineNames)) {
                if ("_" === Me[0]) continue;
                const Pe = typeof this._pluginDefineNames[Me];
                ee[Me] = {
                  type: "number" === Pe ? "number" : "string" === Pe ? "string" : "boolean" === Pe ? "boolean" : "object",
                  default: this._pluginDefineNames[Me]
                }
              }
          }
          prepareDefinesBeforeAttributes(ee, Me, Pe) {}
          prepareDefines(ee, Me, Pe) {}
          hasTexture(ee) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(ee) {}
          getActiveTextures(ee) {}
          getAnimatables(ee) {}
          addFallbacks(ee, Me, Pe) {
            return Pe
          }
          getSamplers(ee) {}
          getAttributes(ee, Me, Pe) {}
          getUniformBuffersNames(ee) {}
          getUniforms() {
            return {}
          }
          copyTo(ee) {
            Ue.e.Clone((() => ee), this)
          }
          serialize() {
            return Ue.e.Serialize(this)
          }
          parse(ee, Me, Pe) {
            Ue.e.Parse((() => this), ee, Me, Pe)
          }
        }, (() => {
          const Fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Ee = [(0, fe.L)()], Ne = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ee => "name" in ee,
              get: ee => ee.name,
              set: (ee, Me) => {
                ee.name = Me
              }
            },
            metadata: Fe
          }, Qe, ge), (0, Be.j)(null, null, Pe, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: ee => "priority" in ee,
              get: ee => ee.priority,
              set: (ee, Me) => {
                ee.priority = Me
              }
            },
            metadata: Fe
          }, Ke, ke), (0, Be.j)(null, null, Ee, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: ee => "resolveIncludes" in ee,
              get: ee => ee.resolveIncludes,
              set: (ee, Me) => {
                ee.resolveIncludes = Me
              }
            },
            metadata: Fe
          }, ie, de), (0, Be.j)(null, null, Ne, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: ee => "registerForExtraEvents" in ee,
              get: ee => ee.registerForExtraEvents,
              set: (ee, Me) => {
                ee.registerForExtraEvents = Me
              }
            },
            metadata: Fe
          }, me, Oe), Fe && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Fe
          })
        })(), ee
      })(),
      ie = !1;

    function de() {
      ie || (ie = !0, (0, Ke.h)("BABYLON.MaterialPluginBase", ke))
    }
  },
  43283: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(ee) {
        ee.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(ee) {}
      bindForSubMesh(ee, Me, Pe, Be, fe) {
        if (Me.prePassRenderer && Me.prePassRenderer.enabled && Me.prePassRenderer.currentRTisSceneRT && (-1 !== Me.prePassRenderer.getIndex(2) || -1 !== Me.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[Pe.uniqueId] || (this.previousWorldMatrices[Pe.uniqueId] = Be.clone()), this.previousViewProjection || (this.previousViewProjection = Me.getTransformMatrix().clone(), this.currentViewProjection = Me.getTransformMatrix().clone());
          const fe = Me.xd();
          this.currentViewProjection.updateFlag !== Me.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = fe.frameId, this.previousViewProjection.tV(this.currentViewProjection), this.currentViewProjection.tV(Me.getTransformMatrix())) : this._lastUpdateFrameId !== fe.frameId && (this._lastUpdateFrameId = fe.frameId, this.previousViewProjection.tV(this.currentViewProjection)), ee.setMatrix("previousWorld", this.previousWorldMatrices[Pe.uniqueId]), ee.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[Pe.uniqueId] = Be.clone()
        }
      }
    }
  },
  43395: (ee, Me, Pe) => {
    function Be(ee) {
      return class extends ee {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    Pe.d(Me, {
      d: () => Be
    })
  },
  43273: (ee, Me, Pe) => {
    Pe.d(Me, {
      StandardMaterial: () => Be.h
    });
    var Be = Pe(43277);
    (0, Be.d)()
  },
  43277: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ve,
      h: () => le
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(43112),
      Ne = Pe(43100),
      Qe = Pe(39674),
      Fe = Pe(43146),
      ge = Pe(43283),
      Ue = Pe(43289),
      Ke = Pe(43115),
      ke = Pe(43297),
      ie = Pe(43295),
      de = Pe(43356),
      me = Pe(43347),
      Oe = Pe(43360),
      Re = Pe(43363),
      ue = Pe(43338),
      Ze = Pe(43371),
      Se = Pe(43331),
      re = Pe(43032),
      Ie = Pe(43378),
      De = Pe(43385),
      be = Pe(43387),
      ve = Pe(43395),
      ne = Pe(43397),
      Ae = Pe(39593),
      ae = Pe(42895);
    const oe = {
      effect: null,
      subMesh: null
    };
    class we extends((0, ve.d)((0, be.b)(ie.b))) {}
    class Je extends((0, Ue.e)(we)) {
      constructor(ee) {
        super(ee), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class Xe extends((0, ne.d)(de.e)) {}
    let le = (() => {
        var ee, Me, Ue, ie, be, ve, ne, Ae, ae, we, le, Ge, Ve, ye, Le, Ce, We, Ye, Te, xe, He, qe, ze, pe, ce, je, se, he, te, eM, MM, PM, BM;
        let fM, EM, NM, QM, FM, gM, UM, KM, kM, iM, dM, mM, OM, RM, uM, ZM, SM, rM, IM, DM, bM, vM, nM, AM, aM, oM, wM, JM, XM, lM, GM, VM, yM, LM, CM, WM, YM, TM, xM, HM, qM, zM, pM, cM, jM, sM, hM, tM, eP, MP, PP, BP, fP, EP, NP, QP, FP, gP, UP, KP, kP, iP, dP, mP, OP, RP, uP, ZP, SP, rP, IP, DP, bP, vP = Xe,
          nP = [],
          AP = [],
          aP = [],
          oP = [],
          wP = [],
          JP = [],
          XP = [],
          lP = [],
          GP = [],
          VP = [],
          yP = [],
          LP = [],
          CP = [],
          WP = [],
          YP = [],
          TP = [],
          xP = [],
          HP = [],
          qP = [],
          zP = [],
          pP = [],
          cP = [],
          jP = [],
          sP = [],
          hP = [],
          tP = [],
          eB = [],
          MB = [],
          PB = [],
          BB = [],
          fB = [],
          EB = [],
          NB = [],
          QB = [],
          FB = [],
          gB = [],
          UB = [],
          KB = [],
          kB = [],
          iB = [],
          dB = [],
          mB = [],
          OB = [],
          RB = [],
          uB = [],
          ZB = [],
          SB = [],
          rB = [],
          IB = [],
          DB = [],
          bB = [],
          vB = [],
          nB = [],
          AB = [],
          aB = [],
          oB = [],
          wB = [],
          JB = [],
          XB = [],
          lB = [],
          GB = [],
          VB = [],
          yB = [],
          LB = [],
          CB = [],
          WB = [],
          YB = [],
          TB = [],
          xB = [],
          HB = [],
          qB = [],
          zB = [],
          pB = [],
          cB = [],
          jB = [],
          sB = [],
          hB = [],
          tB = [],
          ef = [],
          Mf = [],
          Pf = [],
          Bf = [],
          ff = [],
          Ef = [],
          Nf = [],
          Qf = [],
          Ff = [],
          gf = [],
          Uf = [],
          Kf = [],
          kf = [],
          df = [],
          mf = [],
          Of = [],
          Rf = [],
          uf = [],
          Zf = [],
          Sf = [],
          rf = [],
          If = [],
          Df = [],
          bf = [],
          vf = [],
          nf = [],
          Af = [],
          af = [],
          of = [],
          wf = [],
          Jf = [],
          Xf = [],
          lf = [],
          Gf = [],
          Vf = [],
          yf = [],
          Lf = [],
          Cf = [],
          Wf = [],
          Yf = [],
          Tf = [],
          xf = [],
          Hf = [],
          qf = [],
          zf = [],
          pf = [],
          jf = [],
          sf = [],
          hf = [],
          tf = [],
          eE = [],
          ME = [],
          PE = [],
          BE = [],
          fE = [],
          EE = [],
          NE = [],
          QE = [],
          FE = [],
          gE = [],
          UE = [],
          KE = [],
          kE = [],
          iE = [],
          dE = [],
          mE = [],
          OE = [],
          RE = [];
        return ee = class extends vP {
          get diffuseTexture() {
            return (0, Be.d)(this, Me, "f")
          }
          set diffuseTexture(ee) {
            (0, Be.g)(this, Me, ee, "f")
          }
          get ambientTexture() {
            return (0, Be.d)(this, Ue, "f")
          }
          set ambientTexture(ee) {
            (0, Be.g)(this, Ue, ee, "f")
          }
          get opacityTexture() {
            return (0, Be.d)(this, ie, "f")
          }
          set opacityTexture(ee) {
            (0, Be.g)(this, ie, ee, "f")
          }
          get reflectionTexture() {
            return (0, Be.d)(this, be, "f")
          }
          set reflectionTexture(ee) {
            (0, Be.g)(this, be, ee, "f")
          }
          get emissiveTexture() {
            return (0, Be.d)(this, ve, "f")
          }
          set emissiveTexture(ee) {
            (0, Be.g)(this, ve, ee, "f")
          }
          get specularTexture() {
            return (0, Be.d)(this, ne, "f")
          }
          set specularTexture(ee) {
            (0, Be.g)(this, ne, ee, "f")
          }
          get bumpTexture() {
            return (0, Be.d)(this, Ae, "f")
          }
          set bumpTexture(ee) {
            (0, Be.g)(this, Ae, ee, "f")
          }
          get lightmapTexture() {
            return (0, Be.d)(this, ae, "f")
          }
          set lightmapTexture(ee) {
            (0, Be.g)(this, ae, ee, "f")
          }
          get refractionTexture() {
            return (0, Be.d)(this, we, "f")
          }
          set refractionTexture(ee) {
            (0, Be.g)(this, we, ee, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, Be.d)(this, le, "f")
          }
          set useAlphaFromDiffuseTexture(ee) {
            (0, Be.g)(this, le, ee, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, Be.d)(this, Ge, "f")
          }
          set useEmissiveAsIllumination(ee) {
            (0, Be.g)(this, Ge, ee, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, Be.d)(this, Ve, "f")
          }
          set linkEmissiveWithDiffuse(ee) {
            (0, Be.g)(this, Ve, ee, "f")
          }
          get useSpecularOverAlpha() {
            return (0, Be.d)(this, ye, "f")
          }
          set useSpecularOverAlpha(ee) {
            (0, Be.g)(this, ye, ee, "f")
          }
          get useReflectionOverAlpha() {
            return (0, Be.d)(this, Le, "f")
          }
          set useReflectionOverAlpha(ee) {
            (0, Be.g)(this, Le, ee, "f")
          }
          get disableLighting() {
            return (0, Be.d)(this, Ce, "f")
          }
          set disableLighting(ee) {
            (0, Be.g)(this, Ce, ee, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, Be.d)(this, We, "f")
          }
          set useObjectSpaceNormalMap(ee) {
            (0, Be.g)(this, We, ee, "f")
          }
          get useParallax() {
            return (0, Be.d)(this, Ye, "f")
          }
          set useParallax(ee) {
            (0, Be.g)(this, Ye, ee, "f")
          }
          get useParallaxOcclusion() {
            return (0, Be.d)(this, Te, "f")
          }
          set useParallaxOcclusion(ee) {
            (0, Be.g)(this, Te, ee, "f")
          }
          get roughness() {
            return (0, Be.d)(this, xe, "f")
          }
          set roughness(ee) {
            (0, Be.g)(this, xe, ee, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, Be.d)(this, He, "f")
          }
          set useLightmapAsShadowmap(ee) {
            (0, Be.g)(this, He, ee, "f")
          }
          get diffuseFresnelParameters() {
            return (0, Be.d)(this, qe, "f")
          }
          set diffuseFresnelParameters(ee) {
            (0, Be.g)(this, qe, ee, "f")
          }
          get opacityFresnelParameters() {
            return (0, Be.d)(this, ze, "f")
          }
          set opacityFresnelParameters(ee) {
            (0, Be.g)(this, ze, ee, "f")
          }
          get reflectionFresnelParameters() {
            return (0, Be.d)(this, pe, "f")
          }
          set reflectionFresnelParameters(ee) {
            (0, Be.g)(this, pe, ee, "f")
          }
          get refractionFresnelParameters() {
            return (0, Be.d)(this, ce, "f")
          }
          set refractionFresnelParameters(ee) {
            (0, Be.g)(this, ce, ee, "f")
          }
          get emissiveFresnelParameters() {
            return (0, Be.d)(this, je, "f")
          }
          set emissiveFresnelParameters(ee) {
            (0, Be.g)(this, je, ee, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, Be.d)(this, se, "f")
          }
          set useReflectionFresnelFromSpecular(ee) {
            (0, Be.g)(this, se, ee, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, Be.d)(this, he, "f")
          }
          set useGlossinessFromSpecularMapAlpha(ee) {
            (0, Be.g)(this, he, ee, "f")
          }
          get maxSimultaneousLights() {
            return (0, Be.d)(this, te, "f")
          }
          set maxSimultaneousLights(ee) {
            (0, Be.g)(this, te, ee, "f")
          }
          get invertNormalMapX() {
            return (0, Be.d)(this, eM, "f")
          }
          set invertNormalMapX(ee) {
            (0, Be.g)(this, eM, ee, "f")
          }
          get invertNormalMapY() {
            return (0, Be.d)(this, MM, "f")
          }
          set invertNormalMapY(ee) {
            (0, Be.g)(this, MM, ee, "f")
          }
          get twoSidedLighting() {
            return (0, Be.d)(this, PM, "f")
          }
          set twoSidedLighting(ee) {
            (0, Be.g)(this, PM, ee, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, Be.d)(this, BM, "f")
          }
          set applyDecalMapAfterDetailMap(ee) {
            (0, Be.g)(this, BM, ee, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(Pe, fe) {
            super(Pe, fe, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ee.ForceGLSL), this._diffuseTexture = (0, Be.m)(this, nP, null), Me.set(this, ((0, Be.m)(this, AP), (0, Be.m)(this, aP, void 0))), this._ambientTexture = ((0, Be.m)(this, oP), (0, Be.m)(this, wP, null)), Ue.set(this, ((0, Be.m)(this, JP), (0, Be.m)(this, XP, void 0))), this._opacityTexture = ((0, Be.m)(this, lP), (0, Be.m)(this, GP, null)), ie.set(this, ((0, Be.m)(this, VP), (0, Be.m)(this, yP, void 0))), this._reflectionTexture = ((0, Be.m)(this, LP), (0, Be.m)(this, CP, null)), be.set(this, ((0, Be.m)(this, WP), (0, Be.m)(this, YP, void 0))), this._emissiveTexture = ((0, Be.m)(this, TP), (0, Be.m)(this, xP, null)), ve.set(this, ((0, Be.m)(this, HP), (0, Be.m)(this, qP, void 0))), this._specularTexture = ((0, Be.m)(this, zP), (0, Be.m)(this, pP, null)), ne.set(this, ((0, Be.m)(this, cP), (0, Be.m)(this, jP, void 0))), this._bumpTexture = ((0, Be.m)(this, sP), (0, Be.m)(this, hP, null)), Ae.set(this, ((0, Be.m)(this, tP), (0, Be.m)(this, eB, void 0))), this._lightmapTexture = ((0, Be.m)(this, MB), (0, Be.m)(this, PB, null)), ae.set(this, ((0, Be.m)(this, BB), (0, Be.m)(this, fB, void 0))), this._refractionTexture = ((0, Be.m)(this, EB), (0, Be.m)(this, NB, null)), we.set(this, ((0, Be.m)(this, QB), (0, Be.m)(this, FB, void 0))), this.ambientColor = ((0, Be.m)(this, gB), (0, Be.m)(this, UB, new Qe.b(0, 0, 0))), this.diffuseColor = ((0, Be.m)(this, KB), (0, Be.m)(this, kB, new Qe.b(1, 1, 1))), this.specularColor = ((0, Be.m)(this, iB), (0, Be.m)(this, dB, new Qe.b(1, 1, 1))), this.emissiveColor = ((0, Be.m)(this, mB), (0, Be.m)(this, OB, new Qe.b(0, 0, 0))), this.specularPower = ((0, Be.m)(this, RB), (0, Be.m)(this, uB, 64)), this._useAlphaFromDiffuseTexture = ((0, Be.m)(this, ZB), (0, Be.m)(this, SB, !1)), le.set(this, ((0, Be.m)(this, rB), (0, Be.m)(this, IB, void 0))), this._useEmissiveAsIllumination = ((0, Be.m)(this, DB), (0, Be.m)(this, bB, !1)), Ge.set(this, ((0, Be.m)(this, vB), (0, Be.m)(this, nB, void 0))), this._linkEmissiveWithDiffuse = ((0, Be.m)(this, AB), (0, Be.m)(this, aB, !1)), Ve.set(this, ((0, Be.m)(this, oB), (0, Be.m)(this, wB, void 0))), this._useSpecularOverAlpha = ((0, Be.m)(this, JB), (0, Be.m)(this, XB, !1)), ye.set(this, ((0, Be.m)(this, lB), (0, Be.m)(this, GB, void 0))), this._useReflectionOverAlpha = ((0, Be.m)(this, VB), (0, Be.m)(this, yB, !1)), Le.set(this, ((0, Be.m)(this, LB), (0, Be.m)(this, CB, void 0))), this._disableLighting = ((0, Be.m)(this, WB), (0, Be.m)(this, YB, !1)), Ce.set(this, ((0, Be.m)(this, TB), (0, Be.m)(this, xB, void 0))), this._useObjectSpaceNormalMap = ((0, Be.m)(this, HB), (0, Be.m)(this, qB, !1)), We.set(this, ((0, Be.m)(this, zB), (0, Be.m)(this, pB, void 0))), this._useParallax = ((0, Be.m)(this, cB), (0, Be.m)(this, jB, !1)), Ye.set(this, ((0, Be.m)(this, sB), (0, Be.m)(this, hB, void 0))), this._useParallaxOcclusion = ((0, Be.m)(this, tB), (0, Be.m)(this, ef, !1)), Te.set(this, ((0, Be.m)(this, Mf), (0, Be.m)(this, Pf, void 0))), this.parallaxScaleBias = ((0, Be.m)(this, Bf), (0, Be.m)(this, ff, .05)), this._roughness = ((0, Be.m)(this, Ef), (0, Be.m)(this, Nf, 0)), xe.set(this, ((0, Be.m)(this, Qf), (0, Be.m)(this, Ff, void 0))), this.indexOfRefraction = ((0, Be.m)(this, gf), (0, Be.m)(this, Uf, .98)), this.invertRefractionY = ((0, Be.m)(this, Kf), (0, Be.m)(this, kf, !0)), this.alphaCutOff = ((0, Be.m)(this, df), (0, Be.m)(this, mf, .4)), this._useLightmapAsShadowmap = ((0, Be.m)(this, Of), (0, Be.m)(this, Rf, !1)), He.set(this, ((0, Be.m)(this, uf), (0, Be.m)(this, Zf, void 0))), this._diffuseFresnelParameters = ((0, Be.m)(this, Sf), (0, Be.m)(this, rf, void 0)), qe.set(this, ((0, Be.m)(this, If), (0, Be.m)(this, Df, void 0))), this._opacityFresnelParameters = ((0, Be.m)(this, bf), (0, Be.m)(this, vf, void 0)), ze.set(this, ((0, Be.m)(this, nf), (0, Be.m)(this, Af, void 0))), this._reflectionFresnelParameters = ((0, Be.m)(this, af), (0, Be.m)(this, of, void 0)), pe.set(this, ((0, Be.m)(this, wf), (0, Be.m)(this, Jf, void 0))), this._refractionFresnelParameters = ((0, Be.m)(this, Xf), (0, Be.m)(this, lf, void 0)), ce.set(this, ((0, Be.m)(this, Gf), (0, Be.m)(this, Vf, void 0))), this._emissiveFresnelParameters = ((0, Be.m)(this, yf), (0, Be.m)(this, Lf, void 0)), je.set(this, ((0, Be.m)(this, Cf), (0, Be.m)(this, Wf, void 0))), this._useReflectionFresnelFromSpecular = ((0, Be.m)(this, Yf), (0, Be.m)(this, Tf, !1)), se.set(this, ((0, Be.m)(this, xf), (0, Be.m)(this, Hf, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, Be.m)(this, qf), (0, Be.m)(this, zf, !1)), he.set(this, ((0, Be.m)(this, pf), (0, Be.m)(this, jf, void 0))), this._maxSimultaneousLights = ((0, Be.m)(this, sf), (0, Be.m)(this, hf, 4)), te.set(this, ((0, Be.m)(this, tf), (0, Be.m)(this, eE, void 0))), this._invertNormalMapX = ((0, Be.m)(this, ME), (0, Be.m)(this, PE, !1)), eM.set(this, ((0, Be.m)(this, BE), (0, Be.m)(this, fE, void 0))), this._invertNormalMapY = ((0, Be.m)(this, EE), (0, Be.m)(this, NE, !1)), MM.set(this, ((0, Be.m)(this, QE), (0, Be.m)(this, FE, void 0))), this._twoSidedLighting = ((0, Be.m)(this, gE), (0, Be.m)(this, UE, !1)), PM.set(this, ((0, Be.m)(this, KE), (0, Be.m)(this, kE, void 0))), this._applyDecalMapAfterDetailMap = ((0, Be.m)(this, iE), (0, Be.m)(this, dE, !1)), BM.set(this, ((0, Be.m)(this, mE), (0, Be.m)(this, OE, void 0))), this._vertexPullingMetadata = ((0, Be.m)(this, RE), null), this._renderTargets = new Ee.g(16), this._globalAmbientColor = new Qe.b(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new Re.d(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new ge.d, this.getRenderTargetTextures = () => (this._renderTargets.reset(), ee.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), ee.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(ee.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(ee.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === ke.b.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== ke.b.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(Me, Pe) {
            let Be = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const fe = Pe._drawWrapper;
            if (fe.effect && this.isFrozen && fe._wasPreviouslyReady && fe._wasPreviouslyUsingInstances === Be) return !0;
            Pe.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Pe.materialDefines = new Je(this._eventInfo.defineNames));
            const Ee = this.oW(),
              Ne = Pe.materialDefines;
            if (this._isReadyForSubMesh(Pe)) return !0;
            const Qe = Ee.xd();
            if (Ne._needNormals = (0, Se.Y)(Ee, Me, Ne, !0, this._maxSimultaneousLights, this._disableLighting), !(0, Se.e)(Ee, Me, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, Se.eb)(Ee, Ne);
            const Ue = this.needAlphaBlendingForMesh(Me) && this.oW().useOrderIndependentTransparency;
            if ((0, Se.kb)(Ee, Ne, this.canRenderToMRT && !Ue), (0, Se.hb)(Ee, Ne, Ue), De.b.PrepareDefines(Qe.currentRenderPassId, Me, Ne), Ne._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ne._needUVs = !1;
              for (let ee = 1; ee <= 6; ++ee) Ne["MAINUV" + ee] = !1;
              if (Ee.texturesEnabled) {
                if (Ne.DIFFUSEDIRECTUV = 0, Ne.BUMPDIRECTUV = 0, Ne.AMBIENTDIRECTUV = 0, Ne.OPACITYDIRECTUV = 0, Ne.EMISSIVEDIRECTUV = 0, Ne.SPECULARDIRECTUV = 0, Ne.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && ee.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, Se.ab)(this._diffuseTexture, Ne, "DIFFUSE")
                } else Ne.DIFFUSE = !1;
                if (this._ambientTexture && ee.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, Se.ab)(this._ambientTexture, Ne, "AMBIENT")
                } else Ne.AMBIENT = !1;
                if (this._opacityTexture && ee.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, Se.ab)(this._opacityTexture, Ne, "OPACITY"), Ne.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else Ne.OPACITY = !1;
                if (this._reflectionTexture && ee.ReflectionTextureEnabled ? (Ne.ROUGHNESS = this._roughness > 0, Ne.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (Ne.ROUGHNESS = !1, Ne.REFLECTIONOVERALPHA = !1), !(0, Se.V)(Ee, this._reflectionTexture, Ne)) return !1;
                if (this._emissiveTexture && ee.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, Se.ab)(this._emissiveTexture, Ne, "EMISSIVE")
                } else Ne.EMISSIVE = !1;
                if (this._lightmapTexture && ee.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, Se.ab)(this._lightmapTexture, Ne, "LIGHTMAP"), Ne.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Ne.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else Ne.LIGHTMAP = !1;
                if (this._specularTexture && ee.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, Se.ab)(this._specularTexture, Ne, "SPECULAR"), Ne.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else Ne.SPECULAR = !1;
                if (Ee.xd().getCaps().standardDerivatives && this._bumpTexture && ee.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, Se.ab)(this._bumpTexture, Ne, "BUMP"), Ne.PARALLAX = this._useParallax, Ne.PARALLAX_RHS = Ee.useRightHandedSystem, Ne.PARALLAXOCCLUSION = this._useParallaxOcclusion, Ne.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else Ne.BUMP = !1, Ne.PARALLAX = !1, Ne.PARALLAX_RHS = !1, Ne.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && ee.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  Ne._needUVs = !0, Ne.REFRACTION = !0, Ne.REFRACTIONMAP_3D = this._refractionTexture.isCube, Ne.RGBDREFRACTION = this._refractionTexture.isRGBD, Ne.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else Ne.REFRACTION = !1;
                Ne.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else Ne.DIFFUSE = !1, Ne.AMBIENT = !1, Ne.OPACITY = !1, Ne.REFLECTION = !1, Ne.EMISSIVE = !1, Ne.LIGHTMAP = !1, Ne.BUMP = !1, Ne.REFRACTION = !1;
              Ne.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), Ne.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, Ne.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, Ne.SPECULAROVERALPHA = this._useSpecularOverAlpha, Ne.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Ne.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, Ne.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(Me), Ne.TEXTURE_REPETITION_MODE = Qe.version > 1 || Qe.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Ne, this._eventInfo.subMesh = Pe, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Ne._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(Ne), Ne.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, Ne.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (Ne._areFresnelDirty && (ee.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (Ne.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, Ne.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, Ne.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, Ne.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, Ne.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, Ne.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, Ne._needNormals = !0, Ne.FRESNEL = !0) : Ne.FRESNEL = !1), Ne.AREALIGHTUSED || Ne.CLUSTLIGHT_BATCH)
              for (let ee = 0; ee < Me.lightSources.length; ee++)
                if (!Me.lightSources[ee]._isReady()) return !1;
            (0, Se.db)(Me, Ee, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Me), Ne, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Pe.getRenderingMesh(), this._isVertexOutputInvariant), (0, Se.U)(Ee, Qe, this, Ne, Be, null, Pe.getRenderingMesh().hasThinInstances), this._eventInfo.defines = Ne, this._eventInfo.mesh = Me, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Se.R)(Me, Ne, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let ke = !1;
            if (Ne.isDirty) {
              const Be = Ne._areLightsDisposed;
              Ne.markAsProcessed();
              const fe = new Oe.d;
              Ne.REFLECTION && fe.addFallback(0, "REFLECTION"), Ne.SPECULAR && fe.addFallback(0, "SPECULAR"), Ne.BUMP && fe.addFallback(0, "BUMP"), Ne.PARALLAX && fe.addFallback(1, "PARALLAX"), Ne.PARALLAX_RHS && fe.addFallback(1, "PARALLAX_RHS"), Ne.PARALLAXOCCLUSION && fe.addFallback(0, "PARALLAXOCCLUSION"), Ne.SPECULAROVERALPHA && fe.addFallback(0, "SPECULAROVERALPHA"), Ne.FOG && fe.addFallback(1, "FOG"), Ne.POINTSIZE && fe.addFallback(0, "POINTSIZE"), Ne.LOGARITHMICDEPTH && fe.addFallback(0, "LOGARITHMICDEPTH"), (0, Se.B)(Ne, fe, this._maxSimultaneousLights), Ne.SPECULARTERM && fe.addFallback(0, "SPECULARTERM"), Ne.DIFFUSEFRESNEL && fe.addFallback(1, "DIFFUSEFRESNEL"), Ne.OPACITYFRESNEL && fe.addFallback(2, "OPACITYFRESNEL"), Ne.REFLECTIONFRESNEL && fe.addFallback(3, "REFLECTIONFRESNEL"), Ne.EMISSIVEFRESNEL && fe.addFallback(4, "EMISSIVEFRESNEL"), Ne.FRESNEL && fe.addFallback(4, "FRESNEL"), Ne.MULTIVIEW && fe.addFallback(0, "MULTIVIEW");
              const Ue = [Fe.k.PositionKind];
              Ne.NORMAL && Ue.push(Fe.k.NormalKind), Ne.TANGENT && Ue.push(Fe.k.TangentKind);
              for (let ee = 1; ee <= 6; ++ee) Ne["UV" + ee] && Ue.push(`uv${1===ee?"":ee}`);
              Ne.VERTEXCOLOR && Ue.push(Fe.k.ColorKind), (0, Se.H)(Ue, Me, Ne, fe), (0, Se.I)(Ue, Ne), (0, Se.K)(Ue, Me, Ne), (0, Se.E)(Ue, Me, Ne);
              let ie = "default";
              const de = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                me = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, Se.pb)(de, me, !1);
              const Re = ["Material", "Scene", "Mesh"],
                re = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: Ne.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = fe, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = Ne, this._eventInfo.uniforms = de, this._eventInfo.attributes = Ue, this._eventInfo.samplers = me, this._eventInfo.uniformBuffersNames = Re, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Me, this._eventInfo.indexParameters = re, this._callbackPluginEventGeneric(128, this._eventInfo), De.b.AddUniformsAndSamplers(de, me), ge.d.AddUniforms(de), ge.d.AddSamplers(me), Ke.e && (Ke.e.PrepareUniforms(de, Ne), Ke.e.PrepareSamplers(me, Ne)), (0, Se.rb)({
                  uniformsNames: de,
                  uniformBuffersNames: Re,
                  samplers: me,
                  defines: Ne,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, ue.d)(de), this._useVertexPulling) {
                const ee = Pe.getRenderingMesh(),
                  Me = ee?.geometry;
                Me && (this._vertexPullingMetadata = (0, Ze.c)(Me), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ee, Me) => {
                  de.push(`vp_${Me}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const Ie = {};
              this.customShaderNameResolve && (ie = this.customShaderNameResolve(ie, de, Re, me, Ne, Ue, Ie));
              const be = Ne.toString(),
                ve = Pe.effect,
                ne = Ee.xd().createEffect(ie, {
                  attributes: Ue,
                  uniformsNames: de,
                  uniformBuffersNames: Re,
                  samplers: me,
                  defines: be,
                  fallbacks: fe,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: re,
                  processFinalCode: Ie.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: Ne.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: ee._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, Qe);
              if (this._eventInfo.customCode = void 0, ne)
                if (this._onEffectCreatedObservable && (oe.effect = ne, oe.subMesh = Pe, this._onEffectCreatedObservable.notifyObservers(oe)), this.allowShaderHotSwapping && ve && !ne.isReady()) {
                  if (Ne.markAsUnprocessed(), ke = this.isFrozen, Be) return Ne._areLightsDisposed = !0, !1
                } else Ee.resetCachedMaterial(), Pe.setEffect(ne, Ne, this._materialContext)
            }
            return !(!Pe.effect || !Pe.effect.isReady()) && (Ne._renderId = Ee.getRenderId(), fe._wasPreviouslyReady = !ke, fe._wasPreviouslyUsingInstances = Be, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ee = this._uniformBuffer;
            ee.addUniform("diffuseLeftColor", 4), ee.addUniform("diffuseRightColor", 4), ee.addUniform("opacityParts", 4), ee.addUniform("reflectionLeftColor", 4), ee.addUniform("reflectionRightColor", 4), ee.addUniform("refractionLeftColor", 4), ee.addUniform("refractionRightColor", 4), ee.addUniform("emissiveLeftColor", 4), ee.addUniform("emissiveRightColor", 4), ee.addUniform("vDiffuseInfos", 2), ee.addUniform("vAmbientInfos", 2), ee.addUniform("vOpacityInfos", 2), ee.addUniform("vEmissiveInfos", 2), ee.addUniform("vLightmapInfos", 2), ee.addUniform("vSpecularInfos", 2), ee.addUniform("vBumpInfos", 3), ee.addUniform("diffuseMatrix", 16), ee.addUniform("ambientMatrix", 16), ee.addUniform("opacityMatrix", 16), ee.addUniform("emissiveMatrix", 16), ee.addUniform("lightmapMatrix", 16), ee.addUniform("specularMatrix", 16), ee.addUniform("bumpMatrix", 16), ee.addUniform("vTangentSpaceParams", 2), ee.addUniform("pointSize", 1), ee.addUniform("alphaCutOff", 1), ee.addUniform("refractionMatrix", 16), ee.addUniform("vRefractionInfos", 4), ee.addUniform("vRefractionPosition", 3), ee.addUniform("vRefractionSize", 3), ee.addUniform("vSpecularColor", 4), ee.addUniform("vEmissiveColor", 3), ee.addUniform("vDiffuseColor", 4), ee.addUniform("vAmbientColor", 3), ee.addUniform("cameraInfo", 4), ee.addUniform("vTextureRepetitionHexTilingParams", 4), (0, Se.ob)(ee, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(Me, Pe, Be) {
            const fe = this.oW(),
              Ee = Be.materialDefines;
            if (!Ee) return;
            const Fe = Be.effect;
            if (!Fe) return;
            this._activeEffect = Fe, Pe.getMeshUniformBuffer().bindToEffect(Fe, "Mesh"), Pe.transferToEffect(Me), this._uniformBuffer.bindToEffect(Fe, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, fe, Pe, Me, this.isFrozen), De.b.Bind(fe.xd().currentRenderPassId, this._activeEffect, Pe, Me, this);
            const ge = fe.activeCamera;
            ge ? this._uniformBuffer.updateFloat4("cameraInfo", ge.minZ, ge.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Ue = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Ue[0], Ue[1], Ue[2], Ue[3]), this._eventInfo.subMesh = Be, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Ee.OBJECTSPACE_NORMALMAP && (Me.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Ke = this._mustRebind(fe, Fe, Be, Pe.visibility),
              ke = fe.xd()._features.needToAlwaysBindUniformBuffers;
            (0, Se.h)(Pe, Fe), this._vertexPullingMetadata && (0, Ze.b)(Fe, this._vertexPullingMetadata);
            const ie = this._uniformBuffer;
            if (Ke) {
              if (this.bindViewProjection(Fe), !ie.useUbo || !this.isFrozen || !ie.isSync || Be._drawWrapper._forceRebindOnNextCall) {
                if (ee.FresnelEnabled && Ee.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (ie.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), ie.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const ee = Qe.h.Color3[0];
                    ee.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), ie.updateColor4("opacityParts", ee, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (ie.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), ie.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (ie.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), ie.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (ie.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), ie.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (Ee.ALPHATEST && ie.updateFloat("alphaCutOff", this.alphaCutOff), fe.texturesEnabled && (this._diffuseTexture && ee.DiffuseTextureEnabled && (ie.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, Se.y)(this._diffuseTexture, ie, "diffuse")), this._ambientTexture && ee.AmbientTextureEnabled && (ie.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, Se.y)(this._ambientTexture, ie, "ambient")), this._opacityTexture && ee.OpacityTextureEnabled && (ie.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, Se.y)(this._opacityTexture, ie, "opacity")), (0, Se.l)(fe, Ee, ie, Qe.b.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && ee.ReflectionTextureEnabled || ie.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && ee.EmissiveTextureEnabled && (ie.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, Se.y)(this._emissiveTexture, ie, "emissive")), this._lightmapTexture && ee.LightmapTextureEnabled && (ie.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, Se.y)(this._lightmapTexture, ie, "lightmap")), this._specularTexture && ee.SpecularTextureEnabled && (ie.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, Se.y)(this._specularTexture, ie, "specular")), this._bumpTexture && fe.xd().getCaps().standardDerivatives && ee.BumpTextureEnabled && (ie.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, Se.y)(this._bumpTexture, ie, "bump"), fe._mirroredCameraPosition ? ie.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : ie.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && ee.RefractionTextureEnabled)) {
                  let ee = 1;
                  if (this._refractionTexture.isCube || (ie.pMe("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (ee = this._refractionTexture.depth)), ie.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, ee, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const ee = this._refractionTexture;
                    ie.updateVector3("vRefractionPosition", ee.boundingBoxPosition), ie.updateVector3("vRefractionSize", ee.boundingBoxSize)
                  }
                }
                this.pointsCloud && ie.updateFloat("pointSize", this.pointSize), ie.updateColor4("vSpecularColor", this.specularColor, this.specularPower), ie.updateColor3("vEmissiveColor", ee.EmissiveTextureEnabled ? this.emissiveColor : Qe.b.BlackReadOnly), ie.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), fe.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), ie.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              fe.texturesEnabled && (this._diffuseTexture && ee.DiffuseTextureEnabled && Fe.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ee.AmbientTextureEnabled && Fe.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ee.OpacityTextureEnabled && Fe.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && ee.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? Fe.setTexture("reflectionCubeSampler", this._reflectionTexture) : Fe.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && ee.EmissiveTextureEnabled && Fe.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && ee.LightmapTextureEnabled && Fe.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && ee.SpecularTextureEnabled && Fe.setTexture("specularSampler", this._specularTexture), this._bumpTexture && fe.xd().getCaps().standardDerivatives && ee.BumpTextureEnabled && Fe.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && ee.RefractionTextureEnabled && (this._refractionTexture.isCube ? Fe.setTexture("refractionCubeSampler", this._refractionTexture) : Fe.setTexture("refraction2DSampler", this._refractionTexture))), this.oW().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Pe) && this.oW().depthPeelingRenderer.bind(Fe), this._eventInfo.subMesh = Be, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, ue.e)(Fe, this, fe), this.bindEyePosition(Fe)
            } else ke && (this._needToBindSceneUbo = !0);
            !Ke && this.isFrozen && !ke || !fe.lightsEnabled || this._disableLighting || (0, Se.o)(fe, Pe, Fe, Ee, this._maxSimultaneousLights), !Ke && this.isFrozen || ((fe.fogEnabled && Pe.applyFog && fe.fogMode !== Ne.d.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || Pe.receiveShadows || Ee.PREPASS || Ee.CLUSTLIGHT_BATCH) && this.bindView(Fe), (0, Se.j)(fe, Pe, Fe), Ee.NUM_MORPH_INFLUENCERS && (0, Se.t)(Pe, Fe), Ee.BAKED_VERTEX_ANIMATION_TEXTURE && Pe.bakedVertexAnimationManager?.bind(Fe, Ee.INSTANCES), this.useLogarithmicDepth && (0, Se.r)(Ee, Fe, fe), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(Pe, this._activeEffect, Be), ie.update()
          }
          _canBindRunFollower(Me, Pe, Be, fe, Ee) {
            const Ne = Me.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ee.prototype.isReadyForSubMesh && this.bindForSubMesh === ee.prototype.bindForSubMesh && this._mustRebind === de.e.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !Pe._features.needToAlwaysBindUniformBuffers && !(Ne && Ne.enabled && Ne.currentRTisSceneRT) && !De.b._Configurations[Pe.currentRenderPassId] && !fe.materialDefines?.OBJECTSPACE_NORMALMAP && !Be.skeleton && !Ee._bonesComputationForcedToCPU
          }
          _bindRunFollower(ee, Me, Pe, Be) {
            this._activeEffect = Be, Me.getMeshUniformBuffer().bindToEffect(Be, "Mesh"), Me.transferToEffect(ee);
            const fe = this._uniformBuffer;
            fe.bindToEffect(Be, "Material");
            const Ee = this._scene.activeCamera;
            Ee ? fe.updateFloat4("cameraInfo", Ee.minZ, Ee.maxZ, 0, 0) : fe.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Ne = this.textureRepetitionHexTilingParams;
            fe.updateFloat4("vTextureRepetitionHexTilingParams", Ne[0], Ne[1], Ne[2], Ne[3]), this._afterBind(Me, Be, Pe), fe.update()
          }
          getAnimatables() {
            const ee = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && ee.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && ee.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && ee.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && ee.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && ee.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && ee.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && ee.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && ee.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && ee.push(this._refractionTexture), ee
          }
          getActiveTextures() {
            const ee = super.getActiveTextures();
            return this._diffuseTexture && ee.push(this._diffuseTexture), this._ambientTexture && ee.push(this._ambientTexture), this._opacityTexture && ee.push(this._opacityTexture), this._reflectionTexture && ee.push(this._reflectionTexture), this._emissiveTexture && ee.push(this._emissiveTexture), this._specularTexture && ee.push(this._specularTexture), this._bumpTexture && ee.push(this._bumpTexture), this._lightmapTexture && ee.push(this._lightmapTexture), this._refractionTexture && ee.push(this._refractionTexture), ee
          }
          hasTexture(ee) {
            return !!super.hasTexture(ee) || (this._diffuseTexture === ee || (this._ambientTexture === ee || (this._opacityTexture === ee || (this._reflectionTexture === ee || (this._emissiveTexture === ee || (this._specularTexture === ee || (this._bumpTexture === ee || (this._lightmapTexture === ee || this._refractionTexture === ee))))))))
          }
          dispose(ee, Me) {
            Me && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ee, Me)
          }
          clone(Me) {
            let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const fe = re.e.Clone((() => new ee(Me, this.oW())), this, {
              cloneTexturesOnlyOnce: Pe
            });
            return fe.name = Me, fe.id = Me, this.stencil.copyTo(fe.stencil), this._clonePlugins(fe, Be), fe
          }
          static Parse(Me, Pe, Be) {
            const fe = re.e.Parse((() => new ee(Me.name, Pe)), Me, Pe, Be);
            return Me.stencil && fe.stencil.parse(Me.stencil, Pe, Be), ke.b._ParsePlugins(Me, fe, Pe, Be), fe
          }
          static get DiffuseTextureEnabled() {
            return me.e.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(ee) {
            me.e.DiffuseTextureEnabled = ee
          }
          static get DetailTextureEnabled() {
            return me.e.DetailTextureEnabled
          }
          static set DetailTextureEnabled(ee) {
            me.e.DetailTextureEnabled = ee
          }
          static get AmbientTextureEnabled() {
            return me.e.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(ee) {
            me.e.AmbientTextureEnabled = ee
          }
          static get OpacityTextureEnabled() {
            return me.e.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(ee) {
            me.e.OpacityTextureEnabled = ee
          }
          static get ReflectionTextureEnabled() {
            return me.e.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(ee) {
            me.e.ReflectionTextureEnabled = ee
          }
          static get EmissiveTextureEnabled() {
            return me.e.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(ee) {
            me.e.EmissiveTextureEnabled = ee
          }
          static get SpecularTextureEnabled() {
            return me.e.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(ee) {
            me.e.SpecularTextureEnabled = ee
          }
          static get BumpTextureEnabled() {
            return me.e.BumpTextureEnabled
          }
          static set BumpTextureEnabled(ee) {
            me.e.BumpTextureEnabled = ee
          }
          static get LightmapTextureEnabled() {
            return me.e.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(ee) {
            me.e.LightmapTextureEnabled = ee
          }
          static get RefractionTextureEnabled() {
            return me.e.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(ee) {
            me.e.RefractionTextureEnabled = ee
          }
          static get ColorGradingTextureEnabled() {
            return me.e.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(ee) {
            me.e.ColorGradingTextureEnabled = ee
          }
          static get FresnelEnabled() {
            return me.e.FresnelEnabled
          }
          static set FresnelEnabled(ee) {
            me.e.FresnelEnabled = ee
          }
        }, Me = new WeakMap, Ue = new WeakMap, ie = new WeakMap, be = new WeakMap, ve = new WeakMap, ne = new WeakMap, Ae = new WeakMap, ae = new WeakMap, we = new WeakMap, le = new WeakMap, Ge = new WeakMap, Ve = new WeakMap, ye = new WeakMap, Le = new WeakMap, Ce = new WeakMap, We = new WeakMap, Ye = new WeakMap, Te = new WeakMap, xe = new WeakMap, He = new WeakMap, qe = new WeakMap, ze = new WeakMap, pe = new WeakMap, ce = new WeakMap, je = new WeakMap, se = new WeakMap, he = new WeakMap, te = new WeakMap, eM = new WeakMap, MM = new WeakMap, PM = new WeakMap, BM = new WeakMap, (() => {
          const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(vP[Symbol.metadata] ?? null) : void 0;
          fM = [(0, fe.A)("diffuseTexture")], EM = [(0, fe.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], NM = [(0, fe.A)("ambientTexture")], QM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], FM = [(0, fe.A)("opacityTexture")], gM = [(0, fe.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], UM = [(0, fe.A)("reflectionTexture")], KM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], kM = [(0, fe.A)("emissiveTexture")], iM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], dM = [(0, fe.A)("specularTexture")], mM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], OM = [(0, fe.A)("bumpTexture")], RM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], uM = [(0, fe.A)("lightmapTexture")], ZM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], SM = [(0, fe.A)("refractionTexture")], rM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], IM = [(0, fe.l)("ambient")], DM = [(0, fe.l)("diffuse")], bM = [(0, fe.l)("specular")], vM = [(0, fe.l)("emissive")], nM = [(0, fe.L)()], AM = [(0, fe.L)("useAlphaFromDiffuseTexture")], aM = [() => ({
            init(ee) {
              return void 0 === ee && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = ee), ee
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(ee) {
              this._useAlphaFromDiffuseTexture = ee
            }
          })], oM = [(0, fe.L)("useEmissiveAsIllumination")], wM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], JM = [(0, fe.L)("linkEmissiveWithDiffuse")], XM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], lM = [(0, fe.L)("useSpecularOverAlpha")], GM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], VM = [(0, fe.L)("useReflectionOverAlpha")], yM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], LM = [(0, fe.L)("disableLighting")], CM = [(0, fe.g)("_markAllSubMeshesAsLightsDirty")], WM = [(0, fe.L)("useObjectSpaceNormalMap")], YM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], TM = [(0, fe.L)("useParallax")], xM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], HM = [(0, fe.L)("useParallaxOcclusion")], qM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], zM = [(0, fe.L)()], pM = [(0, fe.L)("roughness")], cM = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], jM = [(0, fe.L)()], sM = [(0, fe.L)()], hM = [(0, fe.L)()], tM = [(0, fe.L)("useLightmapAsShadowmap")], eP = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], MP = [(0, fe.o)("diffuseFresnelParameters")], PP = [(0, fe.g)("_markAllSubMeshesAsFresnelDirty")], BP = [(0, fe.o)("opacityFresnelParameters")], fP = [(0, fe.g)("_markAllSubMeshesAsFresnelAndMiscDirty")], EP = [(0, fe.o)("reflectionFresnelParameters")], NP = [(0, fe.g)("_markAllSubMeshesAsFresnelDirty")], QP = [(0, fe.o)("refractionFresnelParameters")], FP = [(0, fe.g)("_markAllSubMeshesAsFresnelDirty")], gP = [(0, fe.o)("emissiveFresnelParameters")], UP = [(0, fe.g)("_markAllSubMeshesAsFresnelDirty")], KP = [(0, fe.L)("useReflectionFresnelFromSpecular")], kP = [(0, fe.g)("_markAllSubMeshesAsFresnelDirty")], iP = [(0, fe.L)("useGlossinessFromSpecularMapAlpha")], dP = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], mP = [(0, fe.L)("maxSimultaneousLights")], OP = [(0, fe.g)("_markAllSubMeshesAsLightsDirty")], RP = [(0, fe.L)("invertNormalMapX")], uP = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], ZP = [(0, fe.L)("invertNormalMapY")], SP = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], rP = [(0, fe.L)("twoSidedLighting")], IP = [(0, fe.g)("_markAllSubMeshesAsTexturesDirty")], DP = [(0, fe.L)("applyDecalMapAfterDetailMap")], bP = [(0, fe.g)("_markAllSubMeshesAsMiscDirty")], (0, Be.j)(ee, null, EM, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "diffuseTexture" in ee,
              get: ee => ee.diffuseTexture,
              set: (ee, Me) => {
                ee.diffuseTexture = Me
              }
            },
            metadata: Me
          }, aP, oP), (0, Be.j)(ee, null, QM, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "ambientTexture" in ee,
              get: ee => ee.ambientTexture,
              set: (ee, Me) => {
                ee.ambientTexture = Me
              }
            },
            metadata: Me
          }, XP, lP), (0, Be.j)(ee, null, gM, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "opacityTexture" in ee,
              get: ee => ee.opacityTexture,
              set: (ee, Me) => {
                ee.opacityTexture = Me
              }
            },
            metadata: Me
          }, yP, LP), (0, Be.j)(ee, null, KM, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "reflectionTexture" in ee,
              get: ee => ee.reflectionTexture,
              set: (ee, Me) => {
                ee.reflectionTexture = Me
              }
            },
            metadata: Me
          }, YP, TP), (0, Be.j)(ee, null, iM, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "emissiveTexture" in ee,
              get: ee => ee.emissiveTexture,
              set: (ee, Me) => {
                ee.emissiveTexture = Me
              }
            },
            metadata: Me
          }, qP, zP), (0, Be.j)(ee, null, mM, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularTexture" in ee,
              get: ee => ee.specularTexture,
              set: (ee, Me) => {
                ee.specularTexture = Me
              }
            },
            metadata: Me
          }, jP, sP), (0, Be.j)(ee, null, RM, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "bumpTexture" in ee,
              get: ee => ee.bumpTexture,
              set: (ee, Me) => {
                ee.bumpTexture = Me
              }
            },
            metadata: Me
          }, eB, MB), (0, Be.j)(ee, null, ZM, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "lightmapTexture" in ee,
              get: ee => ee.lightmapTexture,
              set: (ee, Me) => {
                ee.lightmapTexture = Me
              }
            },
            metadata: Me
          }, fB, EB), (0, Be.j)(ee, null, rM, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "refractionTexture" in ee,
              get: ee => ee.refractionTexture,
              set: (ee, Me) => {
                ee.refractionTexture = Me
              }
            },
            metadata: Me
          }, FB, gB), (0, Be.j)(ee, null, aM, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "useAlphaFromDiffuseTexture" in ee,
              get: ee => ee.useAlphaFromDiffuseTexture,
              set: (ee, Me) => {
                ee.useAlphaFromDiffuseTexture = Me
              }
            },
            metadata: Me
          }, IB, DB), (0, Be.j)(ee, null, wM, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ee => "useEmissiveAsIllumination" in ee,
              get: ee => ee.useEmissiveAsIllumination,
              set: (ee, Me) => {
                ee.useEmissiveAsIllumination = Me
              }
            },
            metadata: Me
          }, nB, AB), (0, Be.j)(ee, null, XM, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ee => "linkEmissiveWithDiffuse" in ee,
              get: ee => ee.linkEmissiveWithDiffuse,
              set: (ee, Me) => {
                ee.linkEmissiveWithDiffuse = Me
              }
            },
            metadata: Me
          }, wB, JB), (0, Be.j)(ee, null, GM, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "useSpecularOverAlpha" in ee,
              get: ee => ee.useSpecularOverAlpha,
              set: (ee, Me) => {
                ee.useSpecularOverAlpha = Me
              }
            },
            metadata: Me
          }, GB, VB), (0, Be.j)(ee, null, yM, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "useReflectionOverAlpha" in ee,
              get: ee => ee.useReflectionOverAlpha,
              set: (ee, Me) => {
                ee.useReflectionOverAlpha = Me
              }
            },
            metadata: Me
          }, CB, WB), (0, Be.j)(ee, null, CM, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ee => "disableLighting" in ee,
              get: ee => ee.disableLighting,
              set: (ee, Me) => {
                ee.disableLighting = Me
              }
            },
            metadata: Me
          }, xB, HB), (0, Be.j)(ee, null, YM, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ee => "useObjectSpaceNormalMap" in ee,
              get: ee => ee.useObjectSpaceNormalMap,
              set: (ee, Me) => {
                ee.useObjectSpaceNormalMap = Me
              }
            },
            metadata: Me
          }, pB, cB), (0, Be.j)(ee, null, xM, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ee => "useParallax" in ee,
              get: ee => ee.useParallax,
              set: (ee, Me) => {
                ee.useParallax = Me
              }
            },
            metadata: Me
          }, hB, tB), (0, Be.j)(ee, null, qM, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ee => "useParallaxOcclusion" in ee,
              get: ee => ee.useParallaxOcclusion,
              set: (ee, Me) => {
                ee.useParallaxOcclusion = Me
              }
            },
            metadata: Me
          }, Pf, Bf), (0, Be.j)(ee, null, cM, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: ee => "roughness" in ee,
              get: ee => ee.roughness,
              set: (ee, Me) => {
                ee.roughness = Me
              }
            },
            metadata: Me
          }, Ff, gf), (0, Be.j)(ee, null, eP, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ee => "useLightmapAsShadowmap" in ee,
              get: ee => ee.useLightmapAsShadowmap,
              set: (ee, Me) => {
                ee.useLightmapAsShadowmap = Me
              }
            },
            metadata: Me
          }, Zf, Sf), (0, Be.j)(ee, null, PP, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "diffuseFresnelParameters" in ee,
              get: ee => ee.diffuseFresnelParameters,
              set: (ee, Me) => {
                ee.diffuseFresnelParameters = Me
              }
            },
            metadata: Me
          }, Df, bf), (0, Be.j)(ee, null, fP, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "opacityFresnelParameters" in ee,
              get: ee => ee.opacityFresnelParameters,
              set: (ee, Me) => {
                ee.opacityFresnelParameters = Me
              }
            },
            metadata: Me
          }, Af, af), (0, Be.j)(ee, null, NP, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "reflectionFresnelParameters" in ee,
              get: ee => ee.reflectionFresnelParameters,
              set: (ee, Me) => {
                ee.reflectionFresnelParameters = Me
              }
            },
            metadata: Me
          }, Jf, Xf), (0, Be.j)(ee, null, FP, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "refractionFresnelParameters" in ee,
              get: ee => ee.refractionFresnelParameters,
              set: (ee, Me) => {
                ee.refractionFresnelParameters = Me
              }
            },
            metadata: Me
          }, Vf, yf), (0, Be.j)(ee, null, UP, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "emissiveFresnelParameters" in ee,
              get: ee => ee.emissiveFresnelParameters,
              set: (ee, Me) => {
                ee.emissiveFresnelParameters = Me
              }
            },
            metadata: Me
          }, Wf, Yf), (0, Be.j)(ee, null, kP, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ee => "useReflectionFresnelFromSpecular" in ee,
              get: ee => ee.useReflectionFresnelFromSpecular,
              set: (ee, Me) => {
                ee.useReflectionFresnelFromSpecular = Me
              }
            },
            metadata: Me
          }, Hf, qf), (0, Be.j)(ee, null, dP, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "useGlossinessFromSpecularMapAlpha" in ee,
              get: ee => ee.useGlossinessFromSpecularMapAlpha,
              set: (ee, Me) => {
                ee.useGlossinessFromSpecularMapAlpha = Me
              }
            },
            metadata: Me
          }, jf, sf), (0, Be.j)(ee, null, OP, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ee => "maxSimultaneousLights" in ee,
              get: ee => ee.maxSimultaneousLights,
              set: (ee, Me) => {
                ee.maxSimultaneousLights = Me
              }
            },
            metadata: Me
          }, eE, ME), (0, Be.j)(ee, null, uP, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ee => "invertNormalMapX" in ee,
              get: ee => ee.invertNormalMapX,
              set: (ee, Me) => {
                ee.invertNormalMapX = Me
              }
            },
            metadata: Me
          }, fE, EE), (0, Be.j)(ee, null, SP, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ee => "invertNormalMapY" in ee,
              get: ee => ee.invertNormalMapY,
              set: (ee, Me) => {
                ee.invertNormalMapY = Me
              }
            },
            metadata: Me
          }, FE, gE), (0, Be.j)(ee, null, IP, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ee => "twoSidedLighting" in ee,
              get: ee => ee.twoSidedLighting,
              set: (ee, Me) => {
                ee.twoSidedLighting = Me
              }
            },
            metadata: Me
          }, kE, iE), (0, Be.j)(ee, null, bP, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ee => "applyDecalMapAfterDetailMap" in ee,
              get: ee => ee.applyDecalMapAfterDetailMap,
              set: (ee, Me) => {
                ee.applyDecalMapAfterDetailMap = Me
              }
            },
            metadata: Me
          }, OE, RE), (0, Be.j)(null, null, fM, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_diffuseTexture" in ee,
              get: ee => ee._diffuseTexture,
              set: (ee, Me) => {
                ee._diffuseTexture = Me
              }
            },
            metadata: Me
          }, nP, AP), (0, Be.j)(null, null, NM, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_ambientTexture" in ee,
              get: ee => ee._ambientTexture,
              set: (ee, Me) => {
                ee._ambientTexture = Me
              }
            },
            metadata: Me
          }, wP, JP), (0, Be.j)(null, null, FM, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_opacityTexture" in ee,
              get: ee => ee._opacityTexture,
              set: (ee, Me) => {
                ee._opacityTexture = Me
              }
            },
            metadata: Me
          }, GP, VP), (0, Be.j)(null, null, UM, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_reflectionTexture" in ee,
              get: ee => ee._reflectionTexture,
              set: (ee, Me) => {
                ee._reflectionTexture = Me
              }
            },
            metadata: Me
          }, CP, WP), (0, Be.j)(null, null, kM, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_emissiveTexture" in ee,
              get: ee => ee._emissiveTexture,
              set: (ee, Me) => {
                ee._emissiveTexture = Me
              }
            },
            metadata: Me
          }, xP, HP), (0, Be.j)(null, null, dM, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_specularTexture" in ee,
              get: ee => ee._specularTexture,
              set: (ee, Me) => {
                ee._specularTexture = Me
              }
            },
            metadata: Me
          }, pP, cP), (0, Be.j)(null, null, OM, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_bumpTexture" in ee,
              get: ee => ee._bumpTexture,
              set: (ee, Me) => {
                ee._bumpTexture = Me
              }
            },
            metadata: Me
          }, hP, tP), (0, Be.j)(null, null, uM, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_lightmapTexture" in ee,
              get: ee => ee._lightmapTexture,
              set: (ee, Me) => {
                ee._lightmapTexture = Me
              }
            },
            metadata: Me
          }, PB, BB), (0, Be.j)(null, null, SM, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_refractionTexture" in ee,
              get: ee => ee._refractionTexture,
              set: (ee, Me) => {
                ee._refractionTexture = Me
              }
            },
            metadata: Me
          }, NB, QB), (0, Be.j)(null, null, IM, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "ambientColor" in ee,
              get: ee => ee.ambientColor,
              set: (ee, Me) => {
                ee.ambientColor = Me
              }
            },
            metadata: Me
          }, UB, KB), (0, Be.j)(null, null, DM, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "diffuseColor" in ee,
              get: ee => ee.diffuseColor,
              set: (ee, Me) => {
                ee.diffuseColor = Me
              }
            },
            metadata: Me
          }, kB, iB), (0, Be.j)(null, null, bM, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularColor" in ee,
              get: ee => ee.specularColor,
              set: (ee, Me) => {
                ee.specularColor = Me
              }
            },
            metadata: Me
          }, dB, mB), (0, Be.j)(null, null, vM, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "emissiveColor" in ee,
              get: ee => ee.emissiveColor,
              set: (ee, Me) => {
                ee.emissiveColor = Me
              }
            },
            metadata: Me
          }, OB, RB), (0, Be.j)(null, null, nM, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularPower" in ee,
              get: ee => ee.specularPower,
              set: (ee, Me) => {
                ee.specularPower = Me
              }
            },
            metadata: Me
          }, uB, ZB), (0, Be.j)(null, null, AM, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useAlphaFromDiffuseTexture" in ee,
              get: ee => ee._useAlphaFromDiffuseTexture,
              set: (ee, Me) => {
                ee._useAlphaFromDiffuseTexture = Me
              }
            },
            metadata: Me
          }, SB, rB), (0, Be.j)(null, null, oM, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useEmissiveAsIllumination" in ee,
              get: ee => ee._useEmissiveAsIllumination,
              set: (ee, Me) => {
                ee._useEmissiveAsIllumination = Me
              }
            },
            metadata: Me
          }, bB, vB), (0, Be.j)(null, null, JM, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ee => "_linkEmissiveWithDiffuse" in ee,
              get: ee => ee._linkEmissiveWithDiffuse,
              set: (ee, Me) => {
                ee._linkEmissiveWithDiffuse = Me
              }
            },
            metadata: Me
          }, aB, oB), (0, Be.j)(null, null, lM, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useSpecularOverAlpha" in ee,
              get: ee => ee._useSpecularOverAlpha,
              set: (ee, Me) => {
                ee._useSpecularOverAlpha = Me
              }
            },
            metadata: Me
          }, XB, lB), (0, Be.j)(null, null, VM, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useReflectionOverAlpha" in ee,
              get: ee => ee._useReflectionOverAlpha,
              set: (ee, Me) => {
                ee._useReflectionOverAlpha = Me
              }
            },
            metadata: Me
          }, yB, LB), (0, Be.j)(null, null, LM, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ee => "_disableLighting" in ee,
              get: ee => ee._disableLighting,
              set: (ee, Me) => {
                ee._disableLighting = Me
              }
            },
            metadata: Me
          }, YB, TB), (0, Be.j)(null, null, WM, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useObjectSpaceNormalMap" in ee,
              get: ee => ee._useObjectSpaceNormalMap,
              set: (ee, Me) => {
                ee._useObjectSpaceNormalMap = Me
              }
            },
            metadata: Me
          }, qB, zB), (0, Be.j)(null, null, TM, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useParallax" in ee,
              get: ee => ee._useParallax,
              set: (ee, Me) => {
                ee._useParallax = Me
              }
            },
            metadata: Me
          }, jB, sB), (0, Be.j)(null, null, HM, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useParallaxOcclusion" in ee,
              get: ee => ee._useParallaxOcclusion,
              set: (ee, Me) => {
                ee._useParallaxOcclusion = Me
              }
            },
            metadata: Me
          }, ef, Mf), (0, Be.j)(null, null, zM, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ee => "parallaxScaleBias" in ee,
              get: ee => ee.parallaxScaleBias,
              set: (ee, Me) => {
                ee.parallaxScaleBias = Me
              }
            },
            metadata: Me
          }, ff, Ef), (0, Be.j)(null, null, pM, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: ee => "_roughness" in ee,
              get: ee => ee._roughness,
              set: (ee, Me) => {
                ee._roughness = Me
              }
            },
            metadata: Me
          }, Nf, Qf), (0, Be.j)(null, null, jM, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: ee => "indexOfRefraction" in ee,
              get: ee => ee.indexOfRefraction,
              set: (ee, Me) => {
                ee.indexOfRefraction = Me
              }
            },
            metadata: Me
          }, Uf, Kf), (0, Be.j)(null, null, sM, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: ee => "invertRefractionY" in ee,
              get: ee => ee.invertRefractionY,
              set: (ee, Me) => {
                ee.invertRefractionY = Me
              }
            },
            metadata: Me
          }, kf, df), (0, Be.j)(null, null, hM, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ee => "alphaCutOff" in ee,
              get: ee => ee.alphaCutOff,
              set: (ee, Me) => {
                ee.alphaCutOff = Me
              }
            },
            metadata: Me
          }, mf, Of), (0, Be.j)(null, null, tM, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useLightmapAsShadowmap" in ee,
              get: ee => ee._useLightmapAsShadowmap,
              set: (ee, Me) => {
                ee._useLightmapAsShadowmap = Me
              }
            },
            metadata: Me
          }, Rf, uf), (0, Be.j)(null, null, MP, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "_diffuseFresnelParameters" in ee,
              get: ee => ee._diffuseFresnelParameters,
              set: (ee, Me) => {
                ee._diffuseFresnelParameters = Me
              }
            },
            metadata: Me
          }, rf, If), (0, Be.j)(null, null, BP, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "_opacityFresnelParameters" in ee,
              get: ee => ee._opacityFresnelParameters,
              set: (ee, Me) => {
                ee._opacityFresnelParameters = Me
              }
            },
            metadata: Me
          }, vf, nf), (0, Be.j)(null, null, EP, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "_reflectionFresnelParameters" in ee,
              get: ee => ee._reflectionFresnelParameters,
              set: (ee, Me) => {
                ee._reflectionFresnelParameters = Me
              }
            },
            metadata: Me
          }, of, wf), (0, Be.j)(null, null, QP, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "_refractionFresnelParameters" in ee,
              get: ee => ee._refractionFresnelParameters,
              set: (ee, Me) => {
                ee._refractionFresnelParameters = Me
              }
            },
            metadata: Me
          }, lf, Gf), (0, Be.j)(null, null, gP, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "_emissiveFresnelParameters" in ee,
              get: ee => ee._emissiveFresnelParameters,
              set: (ee, Me) => {
                ee._emissiveFresnelParameters = Me
              }
            },
            metadata: Me
          }, Lf, Cf), (0, Be.j)(null, null, KP, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useReflectionFresnelFromSpecular" in ee,
              get: ee => ee._useReflectionFresnelFromSpecular,
              set: (ee, Me) => {
                ee._useReflectionFresnelFromSpecular = Me
              }
            },
            metadata: Me
          }, Tf, xf), (0, Be.j)(null, null, iP, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useGlossinessFromSpecularMapAlpha" in ee,
              get: ee => ee._useGlossinessFromSpecularMapAlpha,
              set: (ee, Me) => {
                ee._useGlossinessFromSpecularMapAlpha = Me
              }
            },
            metadata: Me
          }, zf, pf), (0, Be.j)(null, null, mP, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ee => "_maxSimultaneousLights" in ee,
              get: ee => ee._maxSimultaneousLights,
              set: (ee, Me) => {
                ee._maxSimultaneousLights = Me
              }
            },
            metadata: Me
          }, hf, tf), (0, Be.j)(null, null, RP, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ee => "_invertNormalMapX" in ee,
              get: ee => ee._invertNormalMapX,
              set: (ee, Me) => {
                ee._invertNormalMapX = Me
              }
            },
            metadata: Me
          }, PE, BE), (0, Be.j)(null, null, ZP, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ee => "_invertNormalMapY" in ee,
              get: ee => ee._invertNormalMapY,
              set: (ee, Me) => {
                ee._invertNormalMapY = Me
              }
            },
            metadata: Me
          }, NE, QE), (0, Be.j)(null, null, rP, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ee => "_twoSidedLighting" in ee,
              get: ee => ee._twoSidedLighting,
              set: (ee, Me) => {
                ee._twoSidedLighting = Me
              }
            },
            metadata: Me
          }, UE, KE), (0, Be.j)(null, null, DP, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ee => "_applyDecalMapAfterDetailMap" in ee,
              get: ee => ee._applyDecalMapAfterDetailMap,
              set: (ee, Me) => {
                ee._applyDecalMapAfterDetailMap = Me
              }
            },
            metadata: Me
          }, dE, mE), Me && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Me
          })
        })(), ee.ForceGLSL = !1, ee._ShaderLoader = new Ie.b((() => [Promise.all([Pe.e(651), Pe.e(650)]).then((() => Pe(55538))), Promise.all([Pe.e(656), Pe.e(652), Pe.e(665), Pe.e(655)]).then((() => Pe(55737)))]), (() => [Promise.all([Pe.e(672), Pe.e(667)]).then((() => Pe(55908))), Promise.all([Pe.e(673), Pe.e(683), Pe.e(669)]).then((() => Pe(56107)))])), ee
      })(),
      Ge = !1;

    function Ve() {
      Ge || (Ge = !0, (0, Ke.g)(), (0, Ae.h)("BABYLON.StandardMaterial", le), Ne.d.DefaultMaterialFactory = ee => new le("default material", ee))
    }
    Object.getOwnPropertyDescriptor(le.prototype, "decalMap") || Object.defineProperty(le.prototype, "decalMap", (0, ae.f)("StandardMaterial", "decalMap"))
  },
  43387: (ee, Me, Pe) => {
    function Be(ee) {
      return class extends ee {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    Pe.d(Me, {
      b: () => Be
    })
  },
  43378: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      constructor(ee, Me) {
        this._webGL = {
          load: ee,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: Me,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(ee) {
        const Me = 1 === ee ? this._webGPU : this._webGL;
        return Me.loaded ? void 0 : async () => {
          await this._loadAsync(Me)
        }
      }
      async _loadAsync(ee) {
        if (ee.loaded) return;
        let Me = ee.loadPromise;
        const Pe = null === Me;
        Pe && (Me = Promise.all(ee.load()), ee.loadPromise = Me);
        let Be = !1;
        try {
          await Me, Be = !0
        } finally {
          Pe && this._completeLoad(ee, Be)
        }
      }
      _completeLoad(ee, Me) {
        ee.loaded = Me, ee.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);