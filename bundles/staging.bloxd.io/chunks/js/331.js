export const id = 331;
export const ids = [331];
export const modules = {
  44826: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(44424);

    function Me(ee) {
      return class extends ee {
        constructor() {
          super(...arguments);
          const ee = new.target;
          if (!ee[Symbol.metadata]) {
            const Qe = Object.getPrototypeOf(ee)?.[Symbol.metadata];
            ee[Symbol.metadata] = Qe ? Object.create(Qe) : {}
          }
          const Qe = (0, le.c)(ee[Symbol.metadata]);
          Qe._imageProcessingConfiguration || (Qe._imageProcessingConfiguration = {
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
          ee !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !ee && this.yE ? this._imageProcessingConfiguration = this.yE().imageProcessingConfiguration : ee && (this._imageProcessingConfiguration = ee), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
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
  44697: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      g: () => Me
    });
    var le = je(44701);

    function Me(ee) {
      return class extends ee {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class ae extends le.b {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  44778: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke
    });
    var le = je(44416),
      Me = je(44709),
      ae = je(44419),
      Re = je(44762),
      ne = je(44701),
      Ye = je(44786),
      re = je(44748);
    class oe extends ne.b {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let Ke = (() => {
      var ee, Qe, je, ne;
      let Ke, ie, Ae, we, fe, Ne, Pe = Ye.c,
        me = [],
        pe = [],
        ce = [],
        ve = [],
        Se = [],
        he = [],
        Ge = [],
        Fe = [],
        ge = [],
        te = [],
        Be = [],
        ze = [];
      return ee = class extends Pe {
        get texture() {
          return (0, le.b)(this, Qe, "f")
        }
        set texture(ee) {
          (0, le.d)(this, Qe, ee, "f")
        }
        get normalBlendMethod() {
          return (0, le.b)(this, je, "f")
        }
        set normalBlendMethod(ee) {
          (0, le.d)(this, je, ee, "f")
        }
        get isEnabled() {
          return (0, le.b)(this, ne, "f")
        }
        set isEnabled(ee) {
          (0, le.d)(this, ne, ee, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ee) {
          let ae = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ee, "DetailMap", 140, new oe, ae), this._texture = null, Qe.set(this, (0, le.k)(this, me, void 0)), this.diffuseBlendLevel = ((0, le.k)(this, pe), (0, le.k)(this, ce, 1)), this.roughnessBlendLevel = ((0, le.k)(this, ve), (0, le.k)(this, Se, 1)), this.bumpLevel = ((0, le.k)(this, he), (0, le.k)(this, Ge, 1)), this._normalBlendMethod = ((0, le.k)(this, Fe), Me.b.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), je.set(this, (0, le.k)(this, ge, void 0)), this._isEnabled = ((0, le.k)(this, te), !1), ne.set(this, (0, le.k)(this, Be, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, le.k)(this, ze), this._internalMarkAllSubMeshesAsTexturesDirty = ee._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ee, Qe, je) {
          return !this._isEnabled || !(ee._areTexturesDirty && Qe.texturesEnabled && je.getCaps().standardDerivatives && this._texture && Re.e.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(ee, Qe) {
          if (this._isEnabled) {
            ee.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const je = Qe.Dw();
            ee._areTexturesDirty && (je.getCaps().standardDerivatives && this._texture && Re.e.DetailTextureEnabled && this._isEnabled ? ((0, re.R)(this._texture, ee, "DETAIL"), ee.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : ee.DETAIL = !1)
          } else ee.DETAIL = !1
        }
        bindForSubMesh(ee, Qe) {
          if (!this._isEnabled) return;
          const je = this._material.isFrozen;
          ee.useUbo && je && ee.isSync || this._texture && Re.e.DetailTextureEnabled && (ee.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, re.s)(this._texture, ee, "detail")), Qe.texturesEnabled && this._texture && Re.e.DetailTextureEnabled && ee.setTexture("detailSampler", this._texture)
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
      }, Qe = new WeakMap, je = new WeakMap, ne = new WeakMap, (() => {
        const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(Pe[Symbol.metadata] ?? null) : void 0;
        Ke = [(0, ae.B)("detailTexture"), (0, ae.d)("_markAllSubMeshesAsTexturesDirty")], ie = [(0, ae.J)()], Ae = [(0, ae.J)()], we = [(0, ae.J)()], fe = [(0, ae.J)(), (0, ae.d)("_markAllSubMeshesAsTexturesDirty")], Ne = [(0, ae.J)(), (0, ae.d)("_markAllSubMeshesAsTexturesDirty")], (0, le.h)(ee, null, Ke, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ee => "texture" in ee,
            get: ee => ee.texture,
            set: (ee, Qe) => {
              ee.texture = Qe
            }
          },
          metadata: Qe
        }, me, pe), (0, le.h)(ee, null, fe, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: ee => "normalBlendMethod" in ee,
            get: ee => ee.normalBlendMethod,
            set: (ee, Qe) => {
              ee.normalBlendMethod = Qe
            }
          },
          metadata: Qe
        }, ge, te), (0, le.h)(ee, null, Ne, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isEnabled" in ee,
            get: ee => ee.isEnabled,
            set: (ee, Qe) => {
              ee.isEnabled = Qe
            }
          },
          metadata: Qe
        }, Be, ze), (0, le.h)(null, null, ie, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ee => "diffuseBlendLevel" in ee,
            get: ee => ee.diffuseBlendLevel,
            set: (ee, Qe) => {
              ee.diffuseBlendLevel = Qe
            }
          },
          metadata: Qe
        }, ce, ve), (0, le.h)(null, null, Ae, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: ee => "roughnessBlendLevel" in ee,
            get: ee => ee.roughnessBlendLevel,
            set: (ee, Qe) => {
              ee.roughnessBlendLevel = Qe
            }
          },
          metadata: Qe
        }, Se, he), (0, le.h)(null, null, we, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: ee => "bumpLevel" in ee,
            get: ee => ee.bumpLevel,
            set: (ee, Qe) => {
              ee.bumpLevel = Qe
            }
          },
          metadata: Qe
        }, Ge, Fe), Qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qe
        })
      })(), ee
    })()
  },
  44701: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor(ee) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = ee, ee)
          for (const Qe in ee) Object.prototype.hasOwnProperty.call(ee, Qe) && this._setDefaultValue(Qe)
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
        for (let Qe = 0; Qe < this._keys.length; Qe++) {
          const je = this._keys[Qe];
          if (this[je] !== ee[je]) return !1
        }
        return !0
      }
      cloneTo(ee) {
        this._keys.length !== ee._keys.length && (ee._keys = this._keys.slice(0));
        for (let Qe = 0; Qe < this._keys.length; Qe++) {
          const je = this._keys[Qe];
          ee[je] = this[je]
        }
      }
      reset() {
        for (const ee of this._keys) this._setDefaultValue(ee)
      }
      _setDefaultValue(ee) {
        const Qe = this._externalProperties?.[ee]?.type ?? typeof this[ee],
          je = this._externalProperties?.[ee]?.default;
        switch (Qe) {
          case "number":
            this[ee] = je ?? 0;
            break;
          case "string":
            this[ee] = je ?? "";
            break;
          default:
            this[ee] = je ?? !1
        }
      }
      toString() {
        let ee = "";
        for (let Qe = 0; Qe < this._keys.length; Qe++) {
          const je = this._keys[Qe],
            le = this[je];
          switch (typeof le) {
            case "number":
            case "string":
              ee += "#define " + je + " " + le + "\n";
              break;
            default:
              le && (ee += "#define " + je + "\n")
          }
        }
        return ee
      }
    }
  },
  44801: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne,
      c: () => Re,
      d: () => ae
    });
    var le, Me = je(40916);

    function ae(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const le = Qe(ee);
      if (!Number.isInteger(le) || le < 0 || le > je) throw new Error(`Invalid geometry object ID ${le} for mesh "${ee.name}". Object IDs must be integers between 0 and 0x${je.toString(16).toUpperCase()}.`);
      return le
    }

    function Re(ee, Qe) {
      const je = Qe(ee);
      if (!Number.isInteger(je) || je < 0 || je > 255 || 0 !== je && 0 === (63 & je)) throw new Error(`Invalid geometry mesh-blending tag ${je} for mesh "${ee.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return je
    }! function(ee) {
      ee[ee.Zero = 0] = "Zero", ee[ee.One = 1] = "One", ee[ee.MaxViewZ = 2] = "MaxViewZ", ee[ee.NoClear = 3] = "NoClear"
    }(le || (le = {}));
    class ne {
      static CreateConfiguration(ee) {
        return ne._Configurations[ee] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: Me.b.Zero(),
          currentViewProjection: Me.b.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, ne._Configurations[ee]
      }
      static DeleteConfiguration(ee) {
        delete ne._Configurations[ee]
      }
      static GetConfiguration(ee) {
        return ne._Configurations[ee]
      }
      static _PrepareConfiguration(ee, Qe, je) {
        const le = ne._Configurations[ee];
        le._attachments = Qe, le._colorAttachments = je, le._mrtCount = Qe.length;
        let Me = "#define PREPASS\n";
        for (const ae of ne.GeometryTextureDescriptions) {
          const ee = le.defines[ae.defineIndex];
          void 0 !== ee && (Me += `#define ${ae.define}\n#define ${ae.defineIndex} ${ee}\n`)
        }
        le.objectIdIsRedFormat && (Me += "#define PREPASS_OBJECT_ID_R8\n"), le._defines = Me + `#define SCENE_MRT_COUNT ${Qe.length}\n`
      }
      static _PrepareStringDefines(ee, Qe) {
        const je = ne._Configurations[ee];
        return !!je?._defines && (Qe.push(je._defines), !0)
      }
      static _BindAttachmentsForEffect(ee, Qe) {
        const je = ne._Configurations[ee.currentRenderPassId];
        return !je?._attachments || (ee.bindAttachments(Qe._multiTarget ? je._attachments : je._colorAttachments), Qe._multiTarget || void 0 !== je.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(ee) {
        const Qe = ne._Configurations[ee.currentRenderPassId];
        Qe?._colorAttachments && ee.bindAttachments(Qe._colorAttachments)
      }
      static _BindColorAttachments(ee) {
        const Qe = ne._Configurations[ee.currentRenderPassId];
        return !Qe?._colorAttachments || (ee.bindAttachments(Qe._colorAttachments), void 0 !== Qe.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(ee) {
        const Qe = ne._Configurations[ee.currentRenderPassId];
        return !Qe?._colorAttachments || void 0 !== Qe.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(ee, Qe) {
        const je = ne._Configurations[ee.currentRenderPassId];
        if (!je) return;
        const le = ee.getAlphaMode(),
          Me = void 0 === je.defines.PREPASS_COLOR_INDEX || 2 === le || 1 === le || 17 === le;
        Qe.setFloat("geometryZeroAlphaDiscard", Me ? 1 : 0)
      }
      static AddUniformsAndSamplers(ee, Qe) {
        ee.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(ee, Qe) {
        for (const je of Qe)
          if (je.fT)
            for (const Qe of je.fT) Qe._removeDrawWrapper(ee)
      }
      static PrepareDefines(ee, Qe, je) {
        if (!je._arePrePassDirty) return;
        const le = ne._Configurations[ee];
        if (!le) return;
        je.PREPASS = !0;
        let Me = 0;
        for (let ae = 0; ae < ne.GeometryTextureDescriptions.length; ae++) {
          const ee = ne.GeometryTextureDescriptions[ae],
            Qe = ee.define,
            Re = ee.defineIndex,
            Ye = le.defines[Re];
          void 0 !== Ye ? (je[Qe] = !0, je[Re] = Ye, Me++) : (je[Qe] = !1, delete je[Re])
        }
        je.PREPASS_OBJECT_ID_R8 = le.objectIdIsRedFormat, je.SCENE_MRT_COUNT = le._mrtCount ?? Me, je.BONES_VELOCITY_ENABLED = Qe.useBones && Qe.computeBonesUsingShaders && Qe.skeleton && !Qe.skeleton.isUsingTextureForMatrices && -1 === le.excludedSkinnedMesh.indexOf(Qe)
      }
      static Bind(ee, Qe, je, le, Me) {
        const Ye = ne._Configurations[ee];
        if (!Ye) return;
        const re = je.yE(),
          oe = re.Dw();
        if (Ye.reverseCulling && oe.setStateCullFaceType(re._mirroredCameraPosition ? Me.cullBackFaces : !Me.cullBackFaces), void 0 !== Ye.defines.PREPASS_OBJECT_ID_INDEX) {
          const ee = Ye.objectIdIsRedFormat ? 255 : 16777215;
          let le = je.uniqueId;
          if (Ye.objectIdProvider) le = ae(je, Ye.objectIdProvider, ee);
          else if (le > ee) throw new Error(`Invalid geometry object ID ${le} for mesh "${je.name}". Object IDs must be integers between 0 and 0x${ee.toString(16).toUpperCase()}.`);
          Qe.setFloat("objectId", le)
        }
        if (void 0 !== Ye.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const ee = Ye.meshBlendTagProvider ? Re(je, Ye.meshBlendTagProvider) : je.meshBlendingTag;
          Qe.setInt("meshBlendTag", ee)
        }
        if (void 0 !== Ye.defines.PREPASS_VELOCITY_INDEX || void 0 !== Ye.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const ee = Ye._currentWorldMatrices ?? (Ye._currentWorldMatrices = {}),
            Me = Ye._worldMatrixFrameIds ?? (Ye._worldMatrixFrameIds = {});
          if (ee[je.uniqueId] || (ee[je.uniqueId] = le.clone(), Ye.previousWorldMatrices[je.uniqueId] = le.clone()), Me[je.uniqueId] !== oe.frameId && (Ye.previousWorldMatrices[je.uniqueId].fC(ee[je.uniqueId]), Me[je.uniqueId] = oe.frameId), ee[je.uniqueId].fC(le), -1 === Ye.lastUpdateFrameId ? (Ye.lastUpdateFrameId = oe.frameId, Ye.previousViewProjection.fC(re.getTransformMatrix()), Ye.currentViewProjection.fC(re.getTransformMatrix())) : Ye.currentViewProjection.updateFlag !== re.getTransformMatrix().updateFlag ? (Ye.lastUpdateFrameId = oe.frameId, Ye.previousViewProjection.fC(Ye.currentViewProjection), Ye.currentViewProjection.fC(re.getTransformMatrix())) : Ye.lastUpdateFrameId !== oe.frameId && (Ye.lastUpdateFrameId = oe.frameId, Ye.previousViewProjection.fC(Ye.currentViewProjection)), Qe.setMatrix("previousWorld", Ye.previousWorldMatrices[je.uniqueId]), Qe.setMatrix("previousViewProjection", Ye.previousViewProjection), je.useBones && je.computeBonesUsingShaders && je.skeleton) {
            const ee = je.skeleton;
            if (!ee.isUsingTextureForMatrices || -1 === Qe.getUniformIndex("boneTextureInfo")) {
              const le = ee.getTransformMatrices(je);
              le && (Ye.previousBones[je.uniqueId] || (Ye.previousBones[je.uniqueId] = le.slice()), Qe.setMatrices("mPreviousBones", Ye.previousBones[je.uniqueId]), Ye.previousBones[je.uniqueId].set(le))
            }
          }
        }
      }
    }
    ne.GeometryTextureDescriptions = [{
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
    }], ne._Configurations = {}
  },
  44786: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ie,
      g: () => we
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(44315),
      Re = je(44284);
    const ne = new RegExp("^([gimus]+)!");
    class Ye {
      constructor(ee) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = ee, this._scene = ee.yE(), this._engine = this._scene.Dw()
      }
      _addPlugin(ee) {
        for (let le = 0; le < this._plugins.length; ++le)
          if (this._plugins[le].name === ee.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ee.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ee.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const Qe = ee.getClassName();
        Ye._MaterialPluginClassToMainDefine[Qe] || (Ye._MaterialPluginClassToMainDefine[Qe] = "MATERIALPLUGIN_" + ++Ye._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (ee, Qe) => this._handlePluginEvent(ee, Qe), this._plugins.push(ee), this._plugins.sort(((ee, Qe) => ee.priority - Qe.priority)), this._codeInjectionPoints = {};
        const je = {};
        je[Ye._MaterialPluginClassToMainDefine[Qe]] = {
          type: "boolean",
          default: !0
        };
        for (const le of this._plugins) le.collectDefines(je), this._collectPointNames("vertex", le.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", le.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = je, !0
      }
      _activatePlugin(ee) {
        -1 === this._activePlugins.indexOf(ee) && (this._activePlugins.push(ee), this._activePlugins.sort(((ee, Qe) => ee.priority - Qe.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), ee.registerForExtraEvents && (this._activePluginsForExtraEvents.push(ee), this._activePluginsForExtraEvents.sort(((ee, Qe) => ee.priority - Qe.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(ee) {
        for (let Qe = 0; Qe < this._plugins.length; ++Qe)
          if (this._plugins[Qe].name === ee) return this._plugins[Qe];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(ee) {
        let Qe = !0;
        for (const je of this._activePlugins) Qe = Qe && je.isReadyForSubMesh(ee.defines, this._scene, this._engine, ee.subMesh);
        ee.isReadyForSubMesh = Qe
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(ee) {
        for (const Qe of this._activePlugins) Qe.prepareDefinesBeforeAttributes(ee.defines, this._scene, ee.mesh)
      }
      _handlePluginEventPrepareDefines(ee) {
        for (const Qe of this._activePlugins) Qe.prepareDefines(ee.defines, this._scene, ee.mesh)
      }
      _handlePluginEventHardBindForSubMesh(ee) {
        for (const Qe of this._activePluginsForExtraEvents) Qe.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ee.subMesh)
      }
      _handlePluginEventBindForSubMesh(ee) {
        for (const Qe of this._activePlugins) Qe.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, ee.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(ee) {
        let Qe = !1;
        for (const je of this._activePluginsForExtraEvents)
          if (Qe = je.hasRenderTargetTextures(), Qe) break;
        ee.hasRenderTargetTextures = Qe
      }
      _handlePluginEventFillRenderTargetTextures(ee) {
        for (const Qe of this._activePluginsForExtraEvents) Qe.fillRenderTargetTextures(ee.renderTargets)
      }
      _handlePluginEvent(ee, Qe) {
        switch (ee) {
          case 512: {
            const ee = Qe;
            for (const Qe of this._activePlugins) Qe.getActiveTextures(ee.activeTextures);
            break
          }
          case 256: {
            const ee = Qe;
            for (const Qe of this._activePlugins) Qe.getAnimatables(ee.animatables);
            break
          }
          case 1024: {
            const ee = Qe;
            let je = !1;
            for (const Qe of this._activePlugins)
              if (je = Qe.hasTexture(ee.texture), je) break;
            ee.hasTexture = je;
            break
          }
          case 2: {
            const ee = Qe;
            for (const Qe of this._plugins) Qe.dispose(ee.forceDisposeTextures);
            break
          }
          case 4:
            Qe.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const ee = Qe;
            for (const Qe of this._activePlugins) ee.fallbackRank = Qe.addFallbacks(ee.defines, ee.fallbacks, ee.fallbackRank), Qe.getAttributes(ee.attributes, this._scene, ee.mesh);
            this._uniformList.length > 0 && ee.uniforms.push(...this._uniformList), this._samplerList.length > 0 && ee.samplers.push(...this._samplerList), this._uboList.length > 0 && ee.uniformBuffersNames.push(...this._uboList), ee.customCode = this._injectCustomCode(ee, ee.customCode);
            break
          }
          case 8: {
            const ee = Qe;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const je = 1 === this._material.shaderLanguage;
            for (const Qe of this._plugins) {
              const le = Qe.getUniforms(this._material.shaderLanguage);
              if (le) {
                if (le.ubo)
                  for (const Qe of le.ubo) {
                    if (Qe.size && Qe.type) {
                      const le = Qe.arraySize ?? 0;
                      if (ee.ubo.addUniform(Qe.name, Qe.size, le), je) {
                        let ee;
                        switch (Qe.type) {
                          case "mat4":
                            ee = "mat4x4f";
                            break;
                          case "float":
                            ee = "f32";
                            break;
                          default:
                            ee = `${Qe.type}f`
                        }
                        this._uboDeclaration += le > 0 ? `uniform ${Qe.name}: array<${ee}, ${le}>;\n` : `uniform ${Qe.name}: ${ee};\n`
                      } else this._uboDeclaration += `${Qe.type} ${Qe.name}${le>0?`[${le}]`:""};\n`
                    }
                    this._uniformList.push(Qe.name)
                  }
                le.vertex && (this._vertexDeclaration += le.vertex + "\n"), le.fragment && (this._fragmentDeclaration += le.fragment + "\n"), le.externalUniforms && this._uniformList.push(...le.externalUniforms)
              }
              Qe.getSamplers(this._samplerList), Qe.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(ee, Qe) {
        if (Qe)
          for (const je in Qe) this._codeInjectionPoints[ee] || (this._codeInjectionPoints[ee] = {}), this._codeInjectionPoints[ee][je] = !0
      }
      _injectCustomCode(ee, Qe) {
        return (je, le) => {
          Qe && (le = Qe(je, le)), this._uboDeclaration && (le = le.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (le = le.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (le = le.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const Me = this._codeInjectionPoints?.[je];
          if (!Me) return le;
          let Ye = null;
          for (let Qe in Me) {
            let Me = "";
            for (const le of this._activePlugins) {
              const ne = this._material.shaderLanguage;
              let re = le.getCustomCode(je, ne)?.[Qe];
              re && (le.resolveIncludes && (null === Ye && (Ye = {
                defines: [],
                indexParameters: ee.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: Re.d.GetShadersRepository(ne),
                includesShadersStore: Re.d.GetIncludesShadersStore(ne),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                kRe: this._engine.kRe,
                processCodeAfterIncludes: void 0
              }), Ye.isFragment = "fragment" === je, (0, ae.g)(re, Ye, (ee => re = ee))), Me += re + "\n")
            }
            if (Me.length > 0)
              if ("!" === Qe.charAt(0)) {
                Qe = Qe.substring(1);
                let ee = "g";
                if ("!" === Qe.charAt(0)) ee = "", Qe = Qe.substring(1);
                else {
                  const je = ne.exec(Qe);
                  je && je.length >= 2 && (ee = je[1], Qe = Qe.substring(ee.length + 1))
                }
                ee.indexOf("g") < 0 && (ee += "g");
                const je = new RegExp(Qe, ee);
                let ae = je.exec(le);
                for (; null !== ae;) {
                  const {
                    index: ee
                  } = ae, Qe = re(Me, ae);
                  le = le.substring(0, ee) + Qe + le.substring(ee + ae[0].length), je.lastIndex = ee + Qe.length, ae = je.exec(le)
                }
              } else {
                const ee = "#define " + Qe;
                le = le.replace(ee, "\n" + Me + "\n" + ee)
              }
          }
          return le
        }
      }
    }
    Ye._MaterialPluginClassToMainDefine = {}, Ye._MaterialPluginCounter = 0;

    function re(ee, Qe) {
      return ee.replace(/\$(\d+)/g, ((ee, je) => {
        const le = Number(je);
        return le < Qe.length ? Qe[le] : ""
      }))
    }
    var oe = je(44441),
      Ke = je(40959);
    let ie = (() => {
        var ee;
        let Qe, je, ae, Re, ne = [],
          re = [],
          Ke = [],
          ie = [],
          Ae = [],
          we = [],
          fe = [],
          Ne = [];
        return ee = class {
          isCompatible(ee) {
            return 0 === ee
          }
          _enable(ee) {
            ee && this._pluginManager._activatePlugin(this)
          }
          constructor(ee, Qe, je, Me) {
            let ae = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              Re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              oe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, le.k)(this, ne, void 0), this.priority = ((0, le.k)(this, re), (0, le.k)(this, Ke, 500)), this.resolveIncludes = ((0, le.k)(this, ie), (0, le.k)(this, Ae, !1)), this.registerForExtraEvents = ((0, le.k)(this, we), (0, le.k)(this, fe, !1)), this.doNotSerialize = ((0, le.k)(this, Ne), !1), this._material = ee, this.name = Qe, this.priority = je, this.resolveIncludes = oe, ee.pluginManager || (ee.pluginManager = new Ye(ee), ee.sE.add((() => {
              ee.pluginManager = void 0
            }))), this._pluginDefineNames = Me, this._pluginManager = ee.pluginManager, ae && this._pluginManager._addPlugin(this), Re && this._enable(!0), this.markAllDefinesAsDirty = ee._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(ee, Qe, je, le) {
            return !0
          }
          hardBindForSubMesh(ee, Qe, je, le) {}
          bindForSubMesh(ee, Qe, je, le) {}
          dispose(ee) {}
          getCustomCode(ee) {
            return null
          }
          collectDefines(ee) {
            if (this._pluginDefineNames)
              for (const Qe of Object.keys(this._pluginDefineNames)) {
                if ("_" === Qe[0]) continue;
                const je = typeof this._pluginDefineNames[Qe];
                ee[Qe] = {
                  type: "number" === je ? "number" : "string" === je ? "string" : "boolean" === je ? "boolean" : "object",
                  default: this._pluginDefineNames[Qe]
                }
              }
          }
          prepareDefinesBeforeAttributes(ee, Qe, je) {}
          prepareDefines(ee, Qe, je) {}
          hasTexture(ee) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(ee) {}
          getActiveTextures(ee) {}
          getAnimatables(ee) {}
          addFallbacks(ee, Qe, je) {
            return je
          }
          getSamplers(ee) {}
          getAttributes(ee, Qe, je) {}
          getUniformBuffersNames(ee) {}
          getUniforms() {
            return {}
          }
          copyTo(ee) {
            oe.c.Clone((() => ee), this)
          }
          serialize() {
            return oe.c.Serialize(this)
          }
          parse(ee, Qe, je) {
            oe.c.Parse((() => this), ee, Qe, je)
          }
        }, (() => {
          const Ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qe = [(0, Me.J)()], je = [(0, Me.J)()], ae = [(0, Me.J)()], Re = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ee => "name" in ee,
              get: ee => ee.name,
              set: (ee, Qe) => {
                ee.name = Qe
              }
            },
            metadata: Ye
          }, ne, re), (0, le.h)(null, null, je, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: ee => "priority" in ee,
              get: ee => ee.priority,
              set: (ee, Qe) => {
                ee.priority = Qe
              }
            },
            metadata: Ye
          }, Ke, ie), (0, le.h)(null, null, ae, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: ee => "resolveIncludes" in ee,
              get: ee => ee.resolveIncludes,
              set: (ee, Qe) => {
                ee.resolveIncludes = Qe
              }
            },
            metadata: Ye
          }, Ae, we), (0, le.h)(null, null, Re, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: ee => "registerForExtraEvents" in ee,
              get: ee => ee.registerForExtraEvents,
              set: (ee, Qe) => {
                ee.registerForExtraEvents = Qe
              }
            },
            metadata: Ye
          }, fe, Ne), Ye && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ye
          })
        })(), ee
      })(),
      Ae = !1;

    function we() {
      Ae || (Ae = !0, (0, Ke.e)("BABYLON.MaterialPluginBase", ie))
    }
  },
  44693: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(ee) {
        ee.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(ee) {}
      bindForSubMesh(ee, Qe, je, le, Me) {
        if (Qe.prePassRenderer && Qe.prePassRenderer.enabled && Qe.prePassRenderer.currentRTisSceneRT && (-1 !== Qe.prePassRenderer.getIndex(2) || -1 !== Qe.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[je.uniqueId] || (this.previousWorldMatrices[je.uniqueId] = le.clone()), this.previousViewProjection || (this.previousViewProjection = Qe.getTransformMatrix().clone(), this.currentViewProjection = Qe.getTransformMatrix().clone());
          const Me = Qe.Dw();
          this.currentViewProjection.updateFlag !== Qe.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = Me.frameId, this.previousViewProjection.fC(this.currentViewProjection), this.currentViewProjection.fC(Qe.getTransformMatrix())) : this._lastUpdateFrameId !== Me.frameId && (this._lastUpdateFrameId = Me.frameId, this.previousViewProjection.fC(this.currentViewProjection)), ee.setMatrix("previousWorld", this.previousWorldMatrices[je.uniqueId]), ee.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[je.uniqueId] = le.clone()
        }
      }
    }
  },
  44819: (ee, Qe, je) => {
    function le(ee) {
      return class extends ee {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    je.d(Qe, {
      e: () => le
    })
  },
  44687: (ee, Qe, je) => {
    je.d(Qe, {
      StandardMaterial: () => le.f
    });
    var le = je(44690);
    (0, le.d)()
  },
  44690: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => We,
      f: () => qe
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(44532),
      Re = je(44513),
      ne = je(41046),
      Ye = je(44558),
      re = je(44693),
      oe = je(44697),
      Ke = je(44538),
      ie = je(44709),
      Ae = je(44701),
      we = je(44764),
      fe = je(44762),
      Ne = je(44770),
      Pe = je(44778),
      me = je(44756),
      pe = je(44788),
      ce = je(44748),
      ve = je(44441),
      Se = je(44794),
      he = je(44801),
      Ge = je(44810),
      Fe = je(44819),
      ge = je(44826),
      te = je(40959),
      Be = je(44307);
    const ze = {
      effect: null,
      subMesh: null
    };
    class Le extends((0, Fe.e)((0, Ge.c)(Ae.b))) {}
    class Te extends((0, oe.g)(Le)) {
      constructor(ee) {
        super(ee), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class Ue extends((0, ge.e)(we.e)) {}
    let qe = (() => {
        var ee, Qe, oe, Ae, Ge, Fe, ge, te, Be, Le, qe, Je, We, Ce, ye, Ie, He, se, be, de, ke, Oe, Xe, xe, Ee, Ve, ue, Ze, De, eQ, QQ, jQ, lQ;
        let MQ, aQ, RQ, nQ, YQ, rQ, oQ, KQ, iQ, AQ, wQ, fQ, NQ, PQ, mQ, pQ, cQ, vQ, SQ, hQ, GQ, FQ, gQ, tQ, BQ, zQ, LQ, TQ, UQ, qQ, JQ, WQ, CQ, yQ, IQ, HQ, sQ, bQ, dQ, kQ, OQ, XQ, xQ, EQ, VQ, uQ, ZQ, DQ, ej, Qj, jj, lj, Mj, aj, Rj, nj, Yj, rj, oj, Kj, ij, Aj, wj, fj, Nj, Pj, mj, pj, cj, vj, Sj, hj, Gj, Fj = Ue,
          gj = [],
          tj = [],
          Bj = [],
          zj = [],
          Lj = [],
          Tj = [],
          Uj = [],
          qj = [],
          Jj = [],
          Wj = [],
          Cj = [],
          yj = [],
          Ij = [],
          Hj = [],
          sj = [],
          bj = [],
          dj = [],
          kj = [],
          Oj = [],
          Xj = [],
          xj = [],
          Ej = [],
          Vj = [],
          uj = [],
          Zj = [],
          Dj = [],
          el = [],
          Ql = [],
          jl = [],
          ll = [],
          Ml = [],
          al = [],
          Rl = [],
          nl = [],
          Yl = [],
          rl = [],
          ol = [],
          Kl = [],
          il = [],
          Al = [],
          wl = [],
          fl = [],
          Nl = [],
          Pl = [],
          ml = [],
          pl = [],
          cl = [],
          vl = [],
          Sl = [],
          hl = [],
          Gl = [],
          Fl = [],
          gl = [],
          tl = [],
          Bl = [],
          zl = [],
          Ll = [],
          Tl = [],
          Ul = [],
          ql = [],
          Jl = [],
          Wl = [],
          Cl = [],
          yl = [],
          Il = [],
          Hl = [],
          sl = [],
          bl = [],
          dl = [],
          kl = [],
          Ol = [],
          Xl = [],
          xl = [],
          El = [],
          Vl = [],
          ul = [],
          Zl = [],
          Dl = [],
          eM = [],
          QM = [],
          jM = [],
          lM = [],
          MM = [],
          aM = [],
          RM = [],
          nM = [],
          YM = [],
          rM = [],
          oM = [],
          KM = [],
          iM = [],
          AM = [],
          wM = [],
          fM = [],
          NM = [],
          PM = [],
          mM = [],
          pM = [],
          cM = [],
          vM = [],
          SM = [],
          hM = [],
          GM = [],
          FM = [],
          gM = [],
          tM = [],
          BM = [],
          zM = [],
          LM = [],
          TM = [],
          UM = [],
          qM = [],
          JM = [],
          WM = [],
          CM = [],
          yM = [],
          IM = [],
          HM = [],
          sM = [],
          bM = [],
          dM = [],
          kM = [],
          OM = [],
          XM = [],
          xM = [],
          EM = [],
          VM = [],
          uM = [],
          ZM = [],
          DM = [],
          ea = [],
          Qa = [],
          ja = [],
          la = [],
          Ma = [],
          aa = [],
          Ra = [],
          na = [],
          Ya = [],
          ra = [],
          oa = [],
          Ka = [],
          ia = [],
          Aa = [],
          wa = [],
          fa = [];
        return ee = class extends Fj {
          get diffuseTexture() {
            return (0, le.b)(this, Qe, "f")
          }
          set diffuseTexture(ee) {
            (0, le.d)(this, Qe, ee, "f")
          }
          get ambientTexture() {
            return (0, le.b)(this, oe, "f")
          }
          set ambientTexture(ee) {
            (0, le.d)(this, oe, ee, "f")
          }
          get opacityTexture() {
            return (0, le.b)(this, Ae, "f")
          }
          set opacityTexture(ee) {
            (0, le.d)(this, Ae, ee, "f")
          }
          get reflectionTexture() {
            return (0, le.b)(this, Ge, "f")
          }
          set reflectionTexture(ee) {
            (0, le.d)(this, Ge, ee, "f")
          }
          get emissiveTexture() {
            return (0, le.b)(this, Fe, "f")
          }
          set emissiveTexture(ee) {
            (0, le.d)(this, Fe, ee, "f")
          }
          get specularTexture() {
            return (0, le.b)(this, ge, "f")
          }
          set specularTexture(ee) {
            (0, le.d)(this, ge, ee, "f")
          }
          get bumpTexture() {
            return (0, le.b)(this, te, "f")
          }
          set bumpTexture(ee) {
            (0, le.d)(this, te, ee, "f")
          }
          get lightmapTexture() {
            return (0, le.b)(this, Be, "f")
          }
          set lightmapTexture(ee) {
            (0, le.d)(this, Be, ee, "f")
          }
          get refractionTexture() {
            return (0, le.b)(this, Le, "f")
          }
          set refractionTexture(ee) {
            (0, le.d)(this, Le, ee, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, le.b)(this, qe, "f")
          }
          set useAlphaFromDiffuseTexture(ee) {
            (0, le.d)(this, qe, ee, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, le.b)(this, Je, "f")
          }
          set useEmissiveAsIllumination(ee) {
            (0, le.d)(this, Je, ee, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, le.b)(this, We, "f")
          }
          set linkEmissiveWithDiffuse(ee) {
            (0, le.d)(this, We, ee, "f")
          }
          get useSpecularOverAlpha() {
            return (0, le.b)(this, Ce, "f")
          }
          set useSpecularOverAlpha(ee) {
            (0, le.d)(this, Ce, ee, "f")
          }
          get useReflectionOverAlpha() {
            return (0, le.b)(this, ye, "f")
          }
          set useReflectionOverAlpha(ee) {
            (0, le.d)(this, ye, ee, "f")
          }
          get disableLighting() {
            return (0, le.b)(this, Ie, "f")
          }
          set disableLighting(ee) {
            (0, le.d)(this, Ie, ee, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, le.b)(this, He, "f")
          }
          set useObjectSpaceNormalMap(ee) {
            (0, le.d)(this, He, ee, "f")
          }
          get useParallax() {
            return (0, le.b)(this, se, "f")
          }
          set useParallax(ee) {
            (0, le.d)(this, se, ee, "f")
          }
          get useParallaxOcclusion() {
            return (0, le.b)(this, be, "f")
          }
          set useParallaxOcclusion(ee) {
            (0, le.d)(this, be, ee, "f")
          }
          get roughness() {
            return (0, le.b)(this, de, "f")
          }
          set roughness(ee) {
            (0, le.d)(this, de, ee, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, le.b)(this, ke, "f")
          }
          set useLightmapAsShadowmap(ee) {
            (0, le.d)(this, ke, ee, "f")
          }
          get diffuseFresnelParameters() {
            return (0, le.b)(this, Oe, "f")
          }
          set diffuseFresnelParameters(ee) {
            (0, le.d)(this, Oe, ee, "f")
          }
          get opacityFresnelParameters() {
            return (0, le.b)(this, Xe, "f")
          }
          set opacityFresnelParameters(ee) {
            (0, le.d)(this, Xe, ee, "f")
          }
          get reflectionFresnelParameters() {
            return (0, le.b)(this, xe, "f")
          }
          set reflectionFresnelParameters(ee) {
            (0, le.d)(this, xe, ee, "f")
          }
          get refractionFresnelParameters() {
            return (0, le.b)(this, Ee, "f")
          }
          set refractionFresnelParameters(ee) {
            (0, le.d)(this, Ee, ee, "f")
          }
          get emissiveFresnelParameters() {
            return (0, le.b)(this, Ve, "f")
          }
          set emissiveFresnelParameters(ee) {
            (0, le.d)(this, Ve, ee, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, le.b)(this, ue, "f")
          }
          set useReflectionFresnelFromSpecular(ee) {
            (0, le.d)(this, ue, ee, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, le.b)(this, Ze, "f")
          }
          set useGlossinessFromSpecularMapAlpha(ee) {
            (0, le.d)(this, Ze, ee, "f")
          }
          get maxSimultaneousLights() {
            return (0, le.b)(this, De, "f")
          }
          set maxSimultaneousLights(ee) {
            (0, le.d)(this, De, ee, "f")
          }
          get invertNormalMapX() {
            return (0, le.b)(this, eQ, "f")
          }
          set invertNormalMapX(ee) {
            (0, le.d)(this, eQ, ee, "f")
          }
          get invertNormalMapY() {
            return (0, le.b)(this, QQ, "f")
          }
          set invertNormalMapY(ee) {
            (0, le.d)(this, QQ, ee, "f")
          }
          get twoSidedLighting() {
            return (0, le.b)(this, jQ, "f")
          }
          set twoSidedLighting(ee) {
            (0, le.d)(this, jQ, ee, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, le.b)(this, lQ, "f")
          }
          set applyDecalMapAfterDetailMap(ee) {
            (0, le.d)(this, lQ, ee, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(je, Me) {
            super(je, Me, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ee.ForceGLSL), this._diffuseTexture = (0, le.k)(this, gj, null), Qe.set(this, ((0, le.k)(this, tj), (0, le.k)(this, Bj, void 0))), this._ambientTexture = ((0, le.k)(this, zj), (0, le.k)(this, Lj, null)), oe.set(this, ((0, le.k)(this, Tj), (0, le.k)(this, Uj, void 0))), this._opacityTexture = ((0, le.k)(this, qj), (0, le.k)(this, Jj, null)), Ae.set(this, ((0, le.k)(this, Wj), (0, le.k)(this, Cj, void 0))), this._reflectionTexture = ((0, le.k)(this, yj), (0, le.k)(this, Ij, null)), Ge.set(this, ((0, le.k)(this, Hj), (0, le.k)(this, sj, void 0))), this._emissiveTexture = ((0, le.k)(this, bj), (0, le.k)(this, dj, null)), Fe.set(this, ((0, le.k)(this, kj), (0, le.k)(this, Oj, void 0))), this._specularTexture = ((0, le.k)(this, Xj), (0, le.k)(this, xj, null)), ge.set(this, ((0, le.k)(this, Ej), (0, le.k)(this, Vj, void 0))), this._bumpTexture = ((0, le.k)(this, uj), (0, le.k)(this, Zj, null)), te.set(this, ((0, le.k)(this, Dj), (0, le.k)(this, el, void 0))), this._lightmapTexture = ((0, le.k)(this, Ql), (0, le.k)(this, jl, null)), Be.set(this, ((0, le.k)(this, ll), (0, le.k)(this, Ml, void 0))), this._refractionTexture = ((0, le.k)(this, al), (0, le.k)(this, Rl, null)), Le.set(this, ((0, le.k)(this, nl), (0, le.k)(this, Yl, void 0))), this.ambientColor = ((0, le.k)(this, rl), (0, le.k)(this, ol, new ne.d(0, 0, 0))), this.diffuseColor = ((0, le.k)(this, Kl), (0, le.k)(this, il, new ne.d(1, 1, 1))), this.specularColor = ((0, le.k)(this, Al), (0, le.k)(this, wl, new ne.d(1, 1, 1))), this.emissiveColor = ((0, le.k)(this, fl), (0, le.k)(this, Nl, new ne.d(0, 0, 0))), this.specularPower = ((0, le.k)(this, Pl), (0, le.k)(this, ml, 64)), this._useAlphaFromDiffuseTexture = ((0, le.k)(this, pl), (0, le.k)(this, cl, !1)), qe.set(this, ((0, le.k)(this, vl), (0, le.k)(this, Sl, void 0))), this._useEmissiveAsIllumination = ((0, le.k)(this, hl), (0, le.k)(this, Gl, !1)), Je.set(this, ((0, le.k)(this, Fl), (0, le.k)(this, gl, void 0))), this._linkEmissiveWithDiffuse = ((0, le.k)(this, tl), (0, le.k)(this, Bl, !1)), We.set(this, ((0, le.k)(this, zl), (0, le.k)(this, Ll, void 0))), this._useSpecularOverAlpha = ((0, le.k)(this, Tl), (0, le.k)(this, Ul, !1)), Ce.set(this, ((0, le.k)(this, ql), (0, le.k)(this, Jl, void 0))), this._useReflectionOverAlpha = ((0, le.k)(this, Wl), (0, le.k)(this, Cl, !1)), ye.set(this, ((0, le.k)(this, yl), (0, le.k)(this, Il, void 0))), this._disableLighting = ((0, le.k)(this, Hl), (0, le.k)(this, sl, !1)), Ie.set(this, ((0, le.k)(this, bl), (0, le.k)(this, dl, void 0))), this._useObjectSpaceNormalMap = ((0, le.k)(this, kl), (0, le.k)(this, Ol, !1)), He.set(this, ((0, le.k)(this, Xl), (0, le.k)(this, xl, void 0))), this._useParallax = ((0, le.k)(this, El), (0, le.k)(this, Vl, !1)), se.set(this, ((0, le.k)(this, ul), (0, le.k)(this, Zl, void 0))), this._useParallaxOcclusion = ((0, le.k)(this, Dl), (0, le.k)(this, eM, !1)), be.set(this, ((0, le.k)(this, QM), (0, le.k)(this, jM, void 0))), this.parallaxScaleBias = ((0, le.k)(this, lM), (0, le.k)(this, MM, .05)), this._roughness = ((0, le.k)(this, aM), (0, le.k)(this, RM, 0)), de.set(this, ((0, le.k)(this, nM), (0, le.k)(this, YM, void 0))), this.indexOfRefraction = ((0, le.k)(this, rM), (0, le.k)(this, oM, .98)), this.invertRefractionY = ((0, le.k)(this, KM), (0, le.k)(this, iM, !0)), this.alphaCutOff = ((0, le.k)(this, AM), (0, le.k)(this, wM, .4)), this._useLightmapAsShadowmap = ((0, le.k)(this, fM), (0, le.k)(this, NM, !1)), ke.set(this, ((0, le.k)(this, PM), (0, le.k)(this, mM, void 0))), this._diffuseFresnelParameters = ((0, le.k)(this, pM), (0, le.k)(this, cM, void 0)), Oe.set(this, ((0, le.k)(this, vM), (0, le.k)(this, SM, void 0))), this._opacityFresnelParameters = ((0, le.k)(this, hM), (0, le.k)(this, GM, void 0)), Xe.set(this, ((0, le.k)(this, FM), (0, le.k)(this, gM, void 0))), this._reflectionFresnelParameters = ((0, le.k)(this, tM), (0, le.k)(this, BM, void 0)), xe.set(this, ((0, le.k)(this, zM), (0, le.k)(this, LM, void 0))), this._refractionFresnelParameters = ((0, le.k)(this, TM), (0, le.k)(this, UM, void 0)), Ee.set(this, ((0, le.k)(this, qM), (0, le.k)(this, JM, void 0))), this._emissiveFresnelParameters = ((0, le.k)(this, WM), (0, le.k)(this, CM, void 0)), Ve.set(this, ((0, le.k)(this, yM), (0, le.k)(this, IM, void 0))), this._useReflectionFresnelFromSpecular = ((0, le.k)(this, HM), (0, le.k)(this, sM, !1)), ue.set(this, ((0, le.k)(this, bM), (0, le.k)(this, dM, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, le.k)(this, kM), (0, le.k)(this, OM, !1)), Ze.set(this, ((0, le.k)(this, XM), (0, le.k)(this, xM, void 0))), this._maxSimultaneousLights = ((0, le.k)(this, EM), (0, le.k)(this, VM, 4)), De.set(this, ((0, le.k)(this, uM), (0, le.k)(this, ZM, void 0))), this._invertNormalMapX = ((0, le.k)(this, DM), (0, le.k)(this, ea, !1)), eQ.set(this, ((0, le.k)(this, Qa), (0, le.k)(this, ja, void 0))), this._invertNormalMapY = ((0, le.k)(this, la), (0, le.k)(this, Ma, !1)), QQ.set(this, ((0, le.k)(this, aa), (0, le.k)(this, Ra, void 0))), this._twoSidedLighting = ((0, le.k)(this, na), (0, le.k)(this, Ya, !1)), jQ.set(this, ((0, le.k)(this, ra), (0, le.k)(this, oa, void 0))), this._applyDecalMapAfterDetailMap = ((0, le.k)(this, Ka), (0, le.k)(this, ia, !1)), lQ.set(this, ((0, le.k)(this, Aa), (0, le.k)(this, wa, void 0))), this._vertexPullingMetadata = ((0, le.k)(this, fa), null), this._renderTargets = new ae.i(16), this._globalAmbientColor = new ne.d(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new Pe.b(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new re.b, this.getRenderTargetTextures = () => (this._renderTargets.reset(), ee.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), ee.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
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
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === ie.b.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== ie.b.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(Qe, je) {
            let le = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const Me = je._drawWrapper;
            if (Me.effect && this.isFrozen && Me._wasPreviouslyReady && Me._wasPreviouslyUsingInstances === le) return !0;
            je.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), je.materialDefines = new Te(this._eventInfo.defineNames));
            const ae = this.yE(),
              Re = je.materialDefines;
            if (this._isReadyForSubMesh(je)) return !0;
            const ne = ae.Dw();
            if (Re._needNormals = (0, ce.Q)(ae, Qe, Re, !0, this._maxSimultaneousLights, this._disableLighting), !(0, ce.c)(ae, Qe, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, ce.X)(ae, Re);
            const oe = this.needAlphaBlendingForMesh(Qe) && this.yE().useOrderIndependentTransparency;
            if ((0, ce.ab)(ae, Re, this.canRenderToMRT && !oe), (0, ce._)(ae, Re, oe), he.b.PrepareDefines(ne.currentRenderPassId, Qe, Re), Re._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Re._needUVs = !1;
              for (let ee = 1; ee <= 6; ++ee) Re["MAINUV" + ee] = !1;
              if (ae.texturesEnabled) {
                if (Re.DIFFUSEDIRECTUV = 0, Re.BUMPDIRECTUV = 0, Re.AMBIENTDIRECTUV = 0, Re.OPACITYDIRECTUV = 0, Re.EMISSIVEDIRECTUV = 0, Re.SPECULARDIRECTUV = 0, Re.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && ee.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, ce.R)(this._diffuseTexture, Re, "DIFFUSE")
                } else Re.DIFFUSE = !1;
                if (this._ambientTexture && ee.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, ce.R)(this._ambientTexture, Re, "AMBIENT")
                } else Re.AMBIENT = !1;
                if (this._opacityTexture && ee.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, ce.R)(this._opacityTexture, Re, "OPACITY"), Re.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else Re.OPACITY = !1;
                if (this._reflectionTexture && ee.ReflectionTextureEnabled ? (Re.ROUGHNESS = this._roughness > 0, Re.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (Re.ROUGHNESS = !1, Re.REFLECTIONOVERALPHA = !1), !(0, ce.O)(ae, this._reflectionTexture, Re)) return !1;
                if (this._emissiveTexture && ee.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, ce.R)(this._emissiveTexture, Re, "EMISSIVE")
                } else Re.EMISSIVE = !1;
                if (this._lightmapTexture && ee.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, ce.R)(this._lightmapTexture, Re, "LIGHTMAP"), Re.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Re.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else Re.LIGHTMAP = !1;
                if (this._specularTexture && ee.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, ce.R)(this._specularTexture, Re, "SPECULAR"), Re.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else Re.SPECULAR = !1;
                if (ae.Dw().getCaps().standardDerivatives && this._bumpTexture && ee.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, ce.R)(this._bumpTexture, Re, "BUMP"), Re.PARALLAX = this._useParallax, Re.PARALLAX_RHS = ae.useRightHandedSystem, Re.PARALLAXOCCLUSION = this._useParallaxOcclusion, Re.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else Re.BUMP = !1, Re.PARALLAX = !1, Re.PARALLAX_RHS = !1, Re.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && ee.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  Re._needUVs = !0, Re.REFRACTION = !0, Re.REFRACTIONMAP_3D = this._refractionTexture.isCube, Re.RGBDREFRACTION = this._refractionTexture.isRGBD, Re.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else Re.REFRACTION = !1;
                Re.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else Re.DIFFUSE = !1, Re.AMBIENT = !1, Re.OPACITY = !1, Re.REFLECTION = !1, Re.EMISSIVE = !1, Re.LIGHTMAP = !1, Re.BUMP = !1, Re.REFRACTION = !1;
              Re.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), Re.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, Re.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, Re.SPECULAROVERALPHA = this._useSpecularOverAlpha, Re.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Re.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, Re.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(Qe), Re.TEXTURE_REPETITION_MODE = ne.version > 1 || ne.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Re, this._eventInfo.subMesh = je, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Re._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(Re), Re.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, Re.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (Re._areFresnelDirty && (ee.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (Re.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, Re.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, Re.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, Re.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, Re.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, Re.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, Re._needNormals = !0, Re.FRESNEL = !0) : Re.FRESNEL = !1), Re.AREALIGHTUSED || Re.CLUSTLIGHT_BATCH)
              for (let ee = 0; ee < Qe.lightSources.length; ee++)
                if (!Qe.lightSources[ee]._isReady()) return !1;
            (0, ce.V)(Qe, ae, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Qe), Re, this._applyDecalMapAfterDetailMap, this._useVertexPulling, je.getRenderingMesh(), this._isVertexOutputInvariant), (0, ce.N)(ae, ne, this, Re, le, null, je.getRenderingMesh().hasThinInstances), this._eventInfo.defines = Re, this._eventInfo.mesh = Qe, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, ce.L)(Qe, Re, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let ie = !1;
            if (Re.isDirty) {
              const le = Re._areLightsDisposed;
              Re.markAsProcessed();
              const Me = new Ne.c;
              Re.REFLECTION && Me.addFallback(0, "REFLECTION"), Re.SPECULAR && Me.addFallback(0, "SPECULAR"), Re.BUMP && Me.addFallback(0, "BUMP"), Re.PARALLAX && Me.addFallback(1, "PARALLAX"), Re.PARALLAX_RHS && Me.addFallback(1, "PARALLAX_RHS"), Re.PARALLAXOCCLUSION && Me.addFallback(0, "PARALLAXOCCLUSION"), Re.SPECULAROVERALPHA && Me.addFallback(0, "SPECULAROVERALPHA"), Re.FOG && Me.addFallback(1, "FOG"), Re.POINTSIZE && Me.addFallback(0, "POINTSIZE"), Re.LOGARITHMICDEPTH && Me.addFallback(0, "LOGARITHMICDEPTH"), (0, ce.w)(Re, Me, this._maxSimultaneousLights), Re.SPECULARTERM && Me.addFallback(0, "SPECULARTERM"), Re.DIFFUSEFRESNEL && Me.addFallback(1, "DIFFUSEFRESNEL"), Re.OPACITYFRESNEL && Me.addFallback(2, "OPACITYFRESNEL"), Re.REFLECTIONFRESNEL && Me.addFallback(3, "REFLECTIONFRESNEL"), Re.EMISSIVEFRESNEL && Me.addFallback(4, "EMISSIVEFRESNEL"), Re.FRESNEL && Me.addFallback(4, "FRESNEL"), Re.MULTIVIEW && Me.addFallback(0, "MULTIVIEW");
              const oe = [Ye.m.PositionKind];
              Re.NORMAL && oe.push(Ye.m.NormalKind), Re.TANGENT && oe.push(Ye.m.TangentKind);
              for (let ee = 1; ee <= 6; ++ee) Re["UV" + ee] && oe.push(`uv${1===ee?"":ee}`);
              Re.VERTEXCOLOR && oe.push(Ye.m.ColorKind), (0, ce.A)(oe, Qe, Re, Me), (0, ce.B)(oe, Re), (0, ce.D)(oe, Qe, Re), (0, ce.z)(oe, Qe, Re);
              let Ae = "default";
              const we = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                fe = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, ce.fb)(we, fe, !1);
              const Pe = ["Material", "Scene", "Mesh"],
                ve = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: Re.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = Me, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = Re, this._eventInfo.uniforms = we, this._eventInfo.attributes = oe, this._eventInfo.samplers = fe, this._eventInfo.uniformBuffersNames = Pe, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Qe, this._eventInfo.indexParameters = ve, this._callbackPluginEventGeneric(128, this._eventInfo), he.b.AddUniformsAndSamplers(we, fe), re.b.AddUniforms(we), re.b.AddSamplers(fe), Ke.c && (Ke.c.PrepareUniforms(we, Re), Ke.c.PrepareSamplers(fe, Re)), (0, ce.ib)({
                  uniformsNames: we,
                  uniformBuffersNames: Pe,
                  samplers: fe,
                  defines: Re,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, me.d)(we), this._useVertexPulling) {
                const ee = je.getRenderingMesh(),
                  Qe = ee?.geometry;
                Qe && (this._vertexPullingMetadata = (0, pe.f)(Qe), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ee, Qe) => {
                  we.push(`vp_${Qe}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const Se = {};
              this.customShaderNameResolve && (Ae = this.customShaderNameResolve(Ae, we, Pe, fe, Re, oe, Se));
              const Ge = Re.toString(),
                Fe = je.effect,
                ge = ae.Dw().createEffect(Ae, {
                  attributes: oe,
                  uniformsNames: we,
                  uniformBuffersNames: Pe,
                  samplers: fe,
                  defines: Ge,
                  fallbacks: Me,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: ve,
                  processFinalCode: Se.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: Re.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: ee._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, ne);
              if (this._eventInfo.customCode = void 0, ge)
                if (this._onEffectCreatedObservable && (ze.effect = ge, ze.subMesh = je, this._onEffectCreatedObservable.notifyObservers(ze)), this.allowShaderHotSwapping && Fe && !ge.isReady()) {
                  if (Re.markAsUnprocessed(), ie = this.isFrozen, le) return Re._areLightsDisposed = !0, !1
                } else ae.resetCachedMaterial(), je.setEffect(ge, Re, this._materialContext)
            }
            return !(!je.effect || !je.effect.isReady()) && (Re._renderId = ae.getRenderId(), Me._wasPreviouslyReady = !ie, Me._wasPreviouslyUsingInstances = le, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ee = this._uniformBuffer;
            ee.addUniform("diffuseLeftColor", 4), ee.addUniform("diffuseRightColor", 4), ee.addUniform("opacityParts", 4), ee.addUniform("reflectionLeftColor", 4), ee.addUniform("reflectionRightColor", 4), ee.addUniform("refractionLeftColor", 4), ee.addUniform("refractionRightColor", 4), ee.addUniform("emissiveLeftColor", 4), ee.addUniform("emissiveRightColor", 4), ee.addUniform("vDiffuseInfos", 2), ee.addUniform("vAmbientInfos", 2), ee.addUniform("vOpacityInfos", 2), ee.addUniform("vEmissiveInfos", 2), ee.addUniform("vLightmapInfos", 2), ee.addUniform("vSpecularInfos", 2), ee.addUniform("vBumpInfos", 3), ee.addUniform("diffuseMatrix", 16), ee.addUniform("ambientMatrix", 16), ee.addUniform("opacityMatrix", 16), ee.addUniform("emissiveMatrix", 16), ee.addUniform("lightmapMatrix", 16), ee.addUniform("specularMatrix", 16), ee.addUniform("bumpMatrix", 16), ee.addUniform("vTangentSpaceParams", 2), ee.addUniform("pointSize", 1), ee.addUniform("alphaCutOff", 1), ee.addUniform("refractionMatrix", 16), ee.addUniform("vRefractionInfos", 4), ee.addUniform("vRefractionPosition", 3), ee.addUniform("vRefractionSize", 3), ee.addUniform("vSpecularColor", 4), ee.addUniform("vEmissiveColor", 3), ee.addUniform("vDiffuseColor", 4), ee.addUniform("vAmbientColor", 3), ee.addUniform("cameraInfo", 4), ee.addUniform("vTextureRepetitionHexTilingParams", 4), (0, ce.bb)(ee, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(Qe, je, le) {
            const Me = this.yE(),
              ae = le.materialDefines;
            if (!ae) return;
            const Ye = le.effect;
            if (!Ye) return;
            this._activeEffect = Ye, je.getMeshUniformBuffer().bindToEffect(Ye, "Mesh"), je.transferToEffect(Qe), this._uniformBuffer.bindToEffect(Ye, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Me, je, Qe, this.isFrozen), he.b.Bind(Me.Dw().currentRenderPassId, this._activeEffect, je, Qe, this);
            const re = Me.activeCamera;
            re ? this._uniformBuffer.updateFloat4("cameraInfo", re.minZ, re.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const oe = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", oe[0], oe[1], oe[2], oe[3]), this._eventInfo.subMesh = le, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), ae.OBJECTSPACE_NORMALMAP && (Qe.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Ke = this._mustRebind(Me, Ye, le, je.visibility),
              ie = Me.Dw()._features.needToAlwaysBindUniformBuffers;
            (0, ce.d)(je, Ye), this._vertexPullingMetadata && (0, pe.d)(Ye, this._vertexPullingMetadata);
            const Ae = this._uniformBuffer;
            if (Ke) {
              if (this.bindViewProjection(Ye), !Ae.useUbo || !this.isFrozen || !Ae.isSync || le._drawWrapper._forceRebindOnNextCall) {
                if (ee.FresnelEnabled && ae.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (Ae.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), Ae.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const ee = ne.m.Color3[0];
                    ee.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), Ae.updateColor4("opacityParts", ee, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (Ae.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), Ae.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (Ae.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), Ae.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (Ae.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), Ae.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (ae.ALPHATEST && Ae.updateFloat("alphaCutOff", this.alphaCutOff), Me.texturesEnabled && (this._diffuseTexture && ee.DiffuseTextureEnabled && (Ae.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, ce.s)(this._diffuseTexture, Ae, "diffuse")), this._ambientTexture && ee.AmbientTextureEnabled && (Ae.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, ce.s)(this._ambientTexture, Ae, "ambient")), this._opacityTexture && ee.OpacityTextureEnabled && (Ae.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, ce.s)(this._opacityTexture, Ae, "opacity")), (0, ce.i)(Me, ae, Ae, ne.d.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && ee.ReflectionTextureEnabled || Ae.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && ee.EmissiveTextureEnabled && (Ae.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, ce.s)(this._emissiveTexture, Ae, "emissive")), this._lightmapTexture && ee.LightmapTextureEnabled && (Ae.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, ce.s)(this._lightmapTexture, Ae, "lightmap")), this._specularTexture && ee.SpecularTextureEnabled && (Ae.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, ce.s)(this._specularTexture, Ae, "specular")), this._bumpTexture && Me.Dw().getCaps().standardDerivatives && ee.BumpTextureEnabled && (Ae.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, ce.s)(this._bumpTexture, Ae, "bump"), Me._mirroredCameraPosition ? Ae.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Ae.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && ee.RefractionTextureEnabled)) {
                  let ee = 1;
                  if (this._refractionTexture.isCube || (Ae.Zje("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (ee = this._refractionTexture.depth)), Ae.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, ee, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const ee = this._refractionTexture;
                    Ae.updateVector3("vRefractionPosition", ee.boundingBoxPosition), Ae.updateVector3("vRefractionSize", ee.boundingBoxSize)
                  }
                }
                this.pointsCloud && Ae.updateFloat("pointSize", this.pointSize), Ae.updateColor4("vSpecularColor", this.specularColor, this.specularPower), Ae.updateColor3("vEmissiveColor", ee.EmissiveTextureEnabled ? this.emissiveColor : ne.d.BlackReadOnly), Ae.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), Me.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), Ae.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              Me.texturesEnabled && (this._diffuseTexture && ee.DiffuseTextureEnabled && Ye.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ee.AmbientTextureEnabled && Ye.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ee.OpacityTextureEnabled && Ye.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && ee.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? Ye.setTexture("reflectionCubeSampler", this._reflectionTexture) : Ye.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && ee.EmissiveTextureEnabled && Ye.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && ee.LightmapTextureEnabled && Ye.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && ee.SpecularTextureEnabled && Ye.setTexture("specularSampler", this._specularTexture), this._bumpTexture && Me.Dw().getCaps().standardDerivatives && ee.BumpTextureEnabled && Ye.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && ee.RefractionTextureEnabled && (this._refractionTexture.isCube ? Ye.setTexture("refractionCubeSampler", this._refractionTexture) : Ye.setTexture("refraction2DSampler", this._refractionTexture))), this.yE().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(je) && this.yE().depthPeelingRenderer.bind(Ye), this._eventInfo.subMesh = le, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, me.h)(Ye, this, Me), this.bindEyePosition(Ye)
            } else ie && (this._needToBindSceneUbo = !0);
            !Ke && this.isFrozen && !ie || !Me.lightsEnabled || this._disableLighting || (0, ce.l)(Me, je, Ye, ae, this._maxSimultaneousLights), !Ke && this.isFrozen || ((Me.fogEnabled && je.applyFog && Me.fogMode !== Re.i.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || je.receiveShadows || ae.PREPASS || ae.CLUSTLIGHT_BATCH) && this.bindView(Ye), (0, ce.f)(Me, je, Ye), ae.NUM_MORPH_INFLUENCERS && (0, ce.q)(je, Ye), ae.BAKED_VERTEX_ANIMATION_TEXTURE && je.bakedVertexAnimationManager?.bind(Ye, ae.INSTANCES), this.useLogarithmicDepth && (0, ce.m)(ae, Ye, Me), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(je, this._activeEffect, le), Ae.update()
          }
          _canBindRunFollower(Qe, je, le, Me, ae) {
            const Re = Qe.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ee.prototype.isReadyForSubMesh && this.bindForSubMesh === ee.prototype.bindForSubMesh && this._mustRebind === we.e.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !je._features.needToAlwaysBindUniformBuffers && !(Re && Re.enabled && Re.currentRTisSceneRT) && !he.b._Configurations[je.currentRenderPassId] && !Me.materialDefines?.OBJECTSPACE_NORMALMAP && !le.skeleton && !ae._bonesComputationForcedToCPU
          }
          _bindRunFollower(ee, Qe, je, le) {
            this._activeEffect = le, Qe.getMeshUniformBuffer().bindToEffect(le, "Mesh"), Qe.transferToEffect(ee);
            const Me = this._uniformBuffer;
            Me.bindToEffect(le, "Material");
            const ae = this._scene.activeCamera;
            ae ? Me.updateFloat4("cameraInfo", ae.minZ, ae.maxZ, 0, 0) : Me.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Re = this.textureRepetitionHexTilingParams;
            Me.updateFloat4("vTextureRepetitionHexTilingParams", Re[0], Re[1], Re[2], Re[3]), this._afterBind(Qe, le, je), Me.update()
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
          dispose(ee, Qe) {
            Qe && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ee, Qe)
          }
          clone(Qe) {
            let je = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const Me = ve.c.Clone((() => new ee(Qe, this.yE())), this, {
              cloneTexturesOnlyOnce: je
            });
            return Me.name = Qe, Me.id = Qe, this.stencil.copyTo(Me.stencil), this._clonePlugins(Me, le), Me
          }
          static Parse(Qe, je, le) {
            const Me = ve.c.Parse((() => new ee(Qe.name, je)), Qe, je, le);
            return Qe.stencil && Me.stencil.parse(Qe.stencil, je, le), ie.b._ParsePlugins(Qe, Me, je, le), Me
          }
          static get DiffuseTextureEnabled() {
            return fe.e.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(ee) {
            fe.e.DiffuseTextureEnabled = ee
          }
          static get DetailTextureEnabled() {
            return fe.e.DetailTextureEnabled
          }
          static set DetailTextureEnabled(ee) {
            fe.e.DetailTextureEnabled = ee
          }
          static get AmbientTextureEnabled() {
            return fe.e.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(ee) {
            fe.e.AmbientTextureEnabled = ee
          }
          static get OpacityTextureEnabled() {
            return fe.e.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(ee) {
            fe.e.OpacityTextureEnabled = ee
          }
          static get ReflectionTextureEnabled() {
            return fe.e.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(ee) {
            fe.e.ReflectionTextureEnabled = ee
          }
          static get EmissiveTextureEnabled() {
            return fe.e.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(ee) {
            fe.e.EmissiveTextureEnabled = ee
          }
          static get SpecularTextureEnabled() {
            return fe.e.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(ee) {
            fe.e.SpecularTextureEnabled = ee
          }
          static get BumpTextureEnabled() {
            return fe.e.BumpTextureEnabled
          }
          static set BumpTextureEnabled(ee) {
            fe.e.BumpTextureEnabled = ee
          }
          static get LightmapTextureEnabled() {
            return fe.e.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(ee) {
            fe.e.LightmapTextureEnabled = ee
          }
          static get RefractionTextureEnabled() {
            return fe.e.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(ee) {
            fe.e.RefractionTextureEnabled = ee
          }
          static get ColorGradingTextureEnabled() {
            return fe.e.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(ee) {
            fe.e.ColorGradingTextureEnabled = ee
          }
          static get FresnelEnabled() {
            return fe.e.FresnelEnabled
          }
          static set FresnelEnabled(ee) {
            fe.e.FresnelEnabled = ee
          }
        }, Qe = new WeakMap, oe = new WeakMap, Ae = new WeakMap, Ge = new WeakMap, Fe = new WeakMap, ge = new WeakMap, te = new WeakMap, Be = new WeakMap, Le = new WeakMap, qe = new WeakMap, Je = new WeakMap, We = new WeakMap, Ce = new WeakMap, ye = new WeakMap, Ie = new WeakMap, He = new WeakMap, se = new WeakMap, be = new WeakMap, de = new WeakMap, ke = new WeakMap, Oe = new WeakMap, Xe = new WeakMap, xe = new WeakMap, Ee = new WeakMap, Ve = new WeakMap, ue = new WeakMap, Ze = new WeakMap, De = new WeakMap, eQ = new WeakMap, QQ = new WeakMap, jQ = new WeakMap, lQ = new WeakMap, (() => {
          const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fj[Symbol.metadata] ?? null) : void 0;
          MQ = [(0, Me.B)("diffuseTexture")], aQ = [(0, Me.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], RQ = [(0, Me.B)("ambientTexture")], nQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], YQ = [(0, Me.B)("opacityTexture")], rQ = [(0, Me.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], oQ = [(0, Me.B)("reflectionTexture")], KQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], iQ = [(0, Me.B)("emissiveTexture")], AQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], wQ = [(0, Me.B)("specularTexture")], fQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], NQ = [(0, Me.B)("bumpTexture")], PQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], mQ = [(0, Me.B)("lightmapTexture")], pQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], cQ = [(0, Me.B)("refractionTexture")], vQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], SQ = [(0, Me.l)("ambient")], hQ = [(0, Me.l)("diffuse")], GQ = [(0, Me.l)("specular")], FQ = [(0, Me.l)("emissive")], gQ = [(0, Me.J)()], tQ = [(0, Me.J)("useAlphaFromDiffuseTexture")], BQ = [() => ({
            init(ee) {
              return void 0 === ee && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = ee), ee
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(ee) {
              this._useAlphaFromDiffuseTexture = ee
            }
          })], zQ = [(0, Me.J)("useEmissiveAsIllumination")], LQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], TQ = [(0, Me.J)("linkEmissiveWithDiffuse")], UQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], qQ = [(0, Me.J)("useSpecularOverAlpha")], JQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], WQ = [(0, Me.J)("useReflectionOverAlpha")], CQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], yQ = [(0, Me.J)("disableLighting")], IQ = [(0, Me.d)("_markAllSubMeshesAsLightsDirty")], HQ = [(0, Me.J)("useObjectSpaceNormalMap")], sQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], bQ = [(0, Me.J)("useParallax")], dQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], kQ = [(0, Me.J)("useParallaxOcclusion")], OQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], XQ = [(0, Me.J)()], xQ = [(0, Me.J)("roughness")], EQ = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], VQ = [(0, Me.J)()], uQ = [(0, Me.J)()], ZQ = [(0, Me.J)()], DQ = [(0, Me.J)("useLightmapAsShadowmap")], ej = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], Qj = [(0, Me.q)("diffuseFresnelParameters")], jj = [(0, Me.d)("_markAllSubMeshesAsFresnelDirty")], lj = [(0, Me.q)("opacityFresnelParameters")], Mj = [(0, Me.d)("_markAllSubMeshesAsFresnelAndMiscDirty")], aj = [(0, Me.q)("reflectionFresnelParameters")], Rj = [(0, Me.d)("_markAllSubMeshesAsFresnelDirty")], nj = [(0, Me.q)("refractionFresnelParameters")], Yj = [(0, Me.d)("_markAllSubMeshesAsFresnelDirty")], rj = [(0, Me.q)("emissiveFresnelParameters")], oj = [(0, Me.d)("_markAllSubMeshesAsFresnelDirty")], Kj = [(0, Me.J)("useReflectionFresnelFromSpecular")], ij = [(0, Me.d)("_markAllSubMeshesAsFresnelDirty")], Aj = [(0, Me.J)("useGlossinessFromSpecularMapAlpha")], wj = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], fj = [(0, Me.J)("maxSimultaneousLights")], Nj = [(0, Me.d)("_markAllSubMeshesAsLightsDirty")], Pj = [(0, Me.J)("invertNormalMapX")], mj = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], pj = [(0, Me.J)("invertNormalMapY")], cj = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], vj = [(0, Me.J)("twoSidedLighting")], Sj = [(0, Me.d)("_markAllSubMeshesAsTexturesDirty")], hj = [(0, Me.J)("applyDecalMapAfterDetailMap")], Gj = [(0, Me.d)("_markAllSubMeshesAsMiscDirty")], (0, le.h)(ee, null, aQ, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "diffuseTexture" in ee,
              get: ee => ee.diffuseTexture,
              set: (ee, Qe) => {
                ee.diffuseTexture = Qe
              }
            },
            metadata: Qe
          }, Bj, zj), (0, le.h)(ee, null, nQ, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "ambientTexture" in ee,
              get: ee => ee.ambientTexture,
              set: (ee, Qe) => {
                ee.ambientTexture = Qe
              }
            },
            metadata: Qe
          }, Uj, qj), (0, le.h)(ee, null, rQ, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "opacityTexture" in ee,
              get: ee => ee.opacityTexture,
              set: (ee, Qe) => {
                ee.opacityTexture = Qe
              }
            },
            metadata: Qe
          }, Cj, yj), (0, le.h)(ee, null, KQ, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "reflectionTexture" in ee,
              get: ee => ee.reflectionTexture,
              set: (ee, Qe) => {
                ee.reflectionTexture = Qe
              }
            },
            metadata: Qe
          }, sj, bj), (0, le.h)(ee, null, AQ, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "emissiveTexture" in ee,
              get: ee => ee.emissiveTexture,
              set: (ee, Qe) => {
                ee.emissiveTexture = Qe
              }
            },
            metadata: Qe
          }, Oj, Xj), (0, le.h)(ee, null, fQ, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularTexture" in ee,
              get: ee => ee.specularTexture,
              set: (ee, Qe) => {
                ee.specularTexture = Qe
              }
            },
            metadata: Qe
          }, Vj, uj), (0, le.h)(ee, null, PQ, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "bumpTexture" in ee,
              get: ee => ee.bumpTexture,
              set: (ee, Qe) => {
                ee.bumpTexture = Qe
              }
            },
            metadata: Qe
          }, el, Ql), (0, le.h)(ee, null, pQ, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "lightmapTexture" in ee,
              get: ee => ee.lightmapTexture,
              set: (ee, Qe) => {
                ee.lightmapTexture = Qe
              }
            },
            metadata: Qe
          }, Ml, al), (0, le.h)(ee, null, vQ, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "refractionTexture" in ee,
              get: ee => ee.refractionTexture,
              set: (ee, Qe) => {
                ee.refractionTexture = Qe
              }
            },
            metadata: Qe
          }, Yl, rl), (0, le.h)(ee, null, BQ, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "useAlphaFromDiffuseTexture" in ee,
              get: ee => ee.useAlphaFromDiffuseTexture,
              set: (ee, Qe) => {
                ee.useAlphaFromDiffuseTexture = Qe
              }
            },
            metadata: Qe
          }, Sl, hl), (0, le.h)(ee, null, LQ, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ee => "useEmissiveAsIllumination" in ee,
              get: ee => ee.useEmissiveAsIllumination,
              set: (ee, Qe) => {
                ee.useEmissiveAsIllumination = Qe
              }
            },
            metadata: Qe
          }, gl, tl), (0, le.h)(ee, null, UQ, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ee => "linkEmissiveWithDiffuse" in ee,
              get: ee => ee.linkEmissiveWithDiffuse,
              set: (ee, Qe) => {
                ee.linkEmissiveWithDiffuse = Qe
              }
            },
            metadata: Qe
          }, Ll, Tl), (0, le.h)(ee, null, JQ, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "useSpecularOverAlpha" in ee,
              get: ee => ee.useSpecularOverAlpha,
              set: (ee, Qe) => {
                ee.useSpecularOverAlpha = Qe
              }
            },
            metadata: Qe
          }, Jl, Wl), (0, le.h)(ee, null, CQ, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "useReflectionOverAlpha" in ee,
              get: ee => ee.useReflectionOverAlpha,
              set: (ee, Qe) => {
                ee.useReflectionOverAlpha = Qe
              }
            },
            metadata: Qe
          }, Il, Hl), (0, le.h)(ee, null, IQ, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ee => "disableLighting" in ee,
              get: ee => ee.disableLighting,
              set: (ee, Qe) => {
                ee.disableLighting = Qe
              }
            },
            metadata: Qe
          }, dl, kl), (0, le.h)(ee, null, sQ, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ee => "useObjectSpaceNormalMap" in ee,
              get: ee => ee.useObjectSpaceNormalMap,
              set: (ee, Qe) => {
                ee.useObjectSpaceNormalMap = Qe
              }
            },
            metadata: Qe
          }, xl, El), (0, le.h)(ee, null, dQ, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ee => "useParallax" in ee,
              get: ee => ee.useParallax,
              set: (ee, Qe) => {
                ee.useParallax = Qe
              }
            },
            metadata: Qe
          }, Zl, Dl), (0, le.h)(ee, null, OQ, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ee => "useParallaxOcclusion" in ee,
              get: ee => ee.useParallaxOcclusion,
              set: (ee, Qe) => {
                ee.useParallaxOcclusion = Qe
              }
            },
            metadata: Qe
          }, jM, lM), (0, le.h)(ee, null, EQ, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: ee => "roughness" in ee,
              get: ee => ee.roughness,
              set: (ee, Qe) => {
                ee.roughness = Qe
              }
            },
            metadata: Qe
          }, YM, rM), (0, le.h)(ee, null, ej, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ee => "useLightmapAsShadowmap" in ee,
              get: ee => ee.useLightmapAsShadowmap,
              set: (ee, Qe) => {
                ee.useLightmapAsShadowmap = Qe
              }
            },
            metadata: Qe
          }, mM, pM), (0, le.h)(ee, null, jj, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "diffuseFresnelParameters" in ee,
              get: ee => ee.diffuseFresnelParameters,
              set: (ee, Qe) => {
                ee.diffuseFresnelParameters = Qe
              }
            },
            metadata: Qe
          }, SM, hM), (0, le.h)(ee, null, Mj, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "opacityFresnelParameters" in ee,
              get: ee => ee.opacityFresnelParameters,
              set: (ee, Qe) => {
                ee.opacityFresnelParameters = Qe
              }
            },
            metadata: Qe
          }, gM, tM), (0, le.h)(ee, null, Rj, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "reflectionFresnelParameters" in ee,
              get: ee => ee.reflectionFresnelParameters,
              set: (ee, Qe) => {
                ee.reflectionFresnelParameters = Qe
              }
            },
            metadata: Qe
          }, LM, TM), (0, le.h)(ee, null, Yj, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "refractionFresnelParameters" in ee,
              get: ee => ee.refractionFresnelParameters,
              set: (ee, Qe) => {
                ee.refractionFresnelParameters = Qe
              }
            },
            metadata: Qe
          }, JM, WM), (0, le.h)(ee, null, oj, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "emissiveFresnelParameters" in ee,
              get: ee => ee.emissiveFresnelParameters,
              set: (ee, Qe) => {
                ee.emissiveFresnelParameters = Qe
              }
            },
            metadata: Qe
          }, IM, HM), (0, le.h)(ee, null, ij, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ee => "useReflectionFresnelFromSpecular" in ee,
              get: ee => ee.useReflectionFresnelFromSpecular,
              set: (ee, Qe) => {
                ee.useReflectionFresnelFromSpecular = Qe
              }
            },
            metadata: Qe
          }, dM, kM), (0, le.h)(ee, null, wj, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "useGlossinessFromSpecularMapAlpha" in ee,
              get: ee => ee.useGlossinessFromSpecularMapAlpha,
              set: (ee, Qe) => {
                ee.useGlossinessFromSpecularMapAlpha = Qe
              }
            },
            metadata: Qe
          }, xM, EM), (0, le.h)(ee, null, Nj, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ee => "maxSimultaneousLights" in ee,
              get: ee => ee.maxSimultaneousLights,
              set: (ee, Qe) => {
                ee.maxSimultaneousLights = Qe
              }
            },
            metadata: Qe
          }, ZM, DM), (0, le.h)(ee, null, mj, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ee => "invertNormalMapX" in ee,
              get: ee => ee.invertNormalMapX,
              set: (ee, Qe) => {
                ee.invertNormalMapX = Qe
              }
            },
            metadata: Qe
          }, ja, la), (0, le.h)(ee, null, cj, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ee => "invertNormalMapY" in ee,
              get: ee => ee.invertNormalMapY,
              set: (ee, Qe) => {
                ee.invertNormalMapY = Qe
              }
            },
            metadata: Qe
          }, Ra, na), (0, le.h)(ee, null, Sj, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ee => "twoSidedLighting" in ee,
              get: ee => ee.twoSidedLighting,
              set: (ee, Qe) => {
                ee.twoSidedLighting = Qe
              }
            },
            metadata: Qe
          }, oa, Ka), (0, le.h)(ee, null, Gj, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ee => "applyDecalMapAfterDetailMap" in ee,
              get: ee => ee.applyDecalMapAfterDetailMap,
              set: (ee, Qe) => {
                ee.applyDecalMapAfterDetailMap = Qe
              }
            },
            metadata: Qe
          }, wa, fa), (0, le.h)(null, null, MQ, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_diffuseTexture" in ee,
              get: ee => ee._diffuseTexture,
              set: (ee, Qe) => {
                ee._diffuseTexture = Qe
              }
            },
            metadata: Qe
          }, gj, tj), (0, le.h)(null, null, RQ, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_ambientTexture" in ee,
              get: ee => ee._ambientTexture,
              set: (ee, Qe) => {
                ee._ambientTexture = Qe
              }
            },
            metadata: Qe
          }, Lj, Tj), (0, le.h)(null, null, YQ, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_opacityTexture" in ee,
              get: ee => ee._opacityTexture,
              set: (ee, Qe) => {
                ee._opacityTexture = Qe
              }
            },
            metadata: Qe
          }, Jj, Wj), (0, le.h)(null, null, oQ, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_reflectionTexture" in ee,
              get: ee => ee._reflectionTexture,
              set: (ee, Qe) => {
                ee._reflectionTexture = Qe
              }
            },
            metadata: Qe
          }, Ij, Hj), (0, le.h)(null, null, iQ, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_emissiveTexture" in ee,
              get: ee => ee._emissiveTexture,
              set: (ee, Qe) => {
                ee._emissiveTexture = Qe
              }
            },
            metadata: Qe
          }, dj, kj), (0, le.h)(null, null, wQ, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_specularTexture" in ee,
              get: ee => ee._specularTexture,
              set: (ee, Qe) => {
                ee._specularTexture = Qe
              }
            },
            metadata: Qe
          }, xj, Ej), (0, le.h)(null, null, NQ, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_bumpTexture" in ee,
              get: ee => ee._bumpTexture,
              set: (ee, Qe) => {
                ee._bumpTexture = Qe
              }
            },
            metadata: Qe
          }, Zj, Dj), (0, le.h)(null, null, mQ, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_lightmapTexture" in ee,
              get: ee => ee._lightmapTexture,
              set: (ee, Qe) => {
                ee._lightmapTexture = Qe
              }
            },
            metadata: Qe
          }, jl, ll), (0, le.h)(null, null, cQ, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_refractionTexture" in ee,
              get: ee => ee._refractionTexture,
              set: (ee, Qe) => {
                ee._refractionTexture = Qe
              }
            },
            metadata: Qe
          }, Rl, nl), (0, le.h)(null, null, SQ, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "ambientColor" in ee,
              get: ee => ee.ambientColor,
              set: (ee, Qe) => {
                ee.ambientColor = Qe
              }
            },
            metadata: Qe
          }, ol, Kl), (0, le.h)(null, null, hQ, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "diffuseColor" in ee,
              get: ee => ee.diffuseColor,
              set: (ee, Qe) => {
                ee.diffuseColor = Qe
              }
            },
            metadata: Qe
          }, il, Al), (0, le.h)(null, null, GQ, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularColor" in ee,
              get: ee => ee.specularColor,
              set: (ee, Qe) => {
                ee.specularColor = Qe
              }
            },
            metadata: Qe
          }, wl, fl), (0, le.h)(null, null, FQ, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "emissiveColor" in ee,
              get: ee => ee.emissiveColor,
              set: (ee, Qe) => {
                ee.emissiveColor = Qe
              }
            },
            metadata: Qe
          }, Nl, Pl), (0, le.h)(null, null, gQ, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularPower" in ee,
              get: ee => ee.specularPower,
              set: (ee, Qe) => {
                ee.specularPower = Qe
              }
            },
            metadata: Qe
          }, ml, pl), (0, le.h)(null, null, tQ, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useAlphaFromDiffuseTexture" in ee,
              get: ee => ee._useAlphaFromDiffuseTexture,
              set: (ee, Qe) => {
                ee._useAlphaFromDiffuseTexture = Qe
              }
            },
            metadata: Qe
          }, cl, vl), (0, le.h)(null, null, zQ, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useEmissiveAsIllumination" in ee,
              get: ee => ee._useEmissiveAsIllumination,
              set: (ee, Qe) => {
                ee._useEmissiveAsIllumination = Qe
              }
            },
            metadata: Qe
          }, Gl, Fl), (0, le.h)(null, null, TQ, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: ee => "_linkEmissiveWithDiffuse" in ee,
              get: ee => ee._linkEmissiveWithDiffuse,
              set: (ee, Qe) => {
                ee._linkEmissiveWithDiffuse = Qe
              }
            },
            metadata: Qe
          }, Bl, zl), (0, le.h)(null, null, qQ, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useSpecularOverAlpha" in ee,
              get: ee => ee._useSpecularOverAlpha,
              set: (ee, Qe) => {
                ee._useSpecularOverAlpha = Qe
              }
            },
            metadata: Qe
          }, Ul, ql), (0, le.h)(null, null, WQ, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useReflectionOverAlpha" in ee,
              get: ee => ee._useReflectionOverAlpha,
              set: (ee, Qe) => {
                ee._useReflectionOverAlpha = Qe
              }
            },
            metadata: Qe
          }, Cl, yl), (0, le.h)(null, null, yQ, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ee => "_disableLighting" in ee,
              get: ee => ee._disableLighting,
              set: (ee, Qe) => {
                ee._disableLighting = Qe
              }
            },
            metadata: Qe
          }, sl, bl), (0, le.h)(null, null, HQ, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useObjectSpaceNormalMap" in ee,
              get: ee => ee._useObjectSpaceNormalMap,
              set: (ee, Qe) => {
                ee._useObjectSpaceNormalMap = Qe
              }
            },
            metadata: Qe
          }, Ol, Xl), (0, le.h)(null, null, bQ, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useParallax" in ee,
              get: ee => ee._useParallax,
              set: (ee, Qe) => {
                ee._useParallax = Qe
              }
            },
            metadata: Qe
          }, Vl, ul), (0, le.h)(null, null, kQ, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useParallaxOcclusion" in ee,
              get: ee => ee._useParallaxOcclusion,
              set: (ee, Qe) => {
                ee._useParallaxOcclusion = Qe
              }
            },
            metadata: Qe
          }, eM, QM), (0, le.h)(null, null, XQ, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ee => "parallaxScaleBias" in ee,
              get: ee => ee.parallaxScaleBias,
              set: (ee, Qe) => {
                ee.parallaxScaleBias = Qe
              }
            },
            metadata: Qe
          }, MM, aM), (0, le.h)(null, null, xQ, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: ee => "_roughness" in ee,
              get: ee => ee._roughness,
              set: (ee, Qe) => {
                ee._roughness = Qe
              }
            },
            metadata: Qe
          }, RM, nM), (0, le.h)(null, null, VQ, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: ee => "indexOfRefraction" in ee,
              get: ee => ee.indexOfRefraction,
              set: (ee, Qe) => {
                ee.indexOfRefraction = Qe
              }
            },
            metadata: Qe
          }, oM, KM), (0, le.h)(null, null, uQ, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: ee => "invertRefractionY" in ee,
              get: ee => ee.invertRefractionY,
              set: (ee, Qe) => {
                ee.invertRefractionY = Qe
              }
            },
            metadata: Qe
          }, iM, AM), (0, le.h)(null, null, ZQ, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ee => "alphaCutOff" in ee,
              get: ee => ee.alphaCutOff,
              set: (ee, Qe) => {
                ee.alphaCutOff = Qe
              }
            },
            metadata: Qe
          }, wM, fM), (0, le.h)(null, null, DQ, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useLightmapAsShadowmap" in ee,
              get: ee => ee._useLightmapAsShadowmap,
              set: (ee, Qe) => {
                ee._useLightmapAsShadowmap = Qe
              }
            },
            metadata: Qe
          }, NM, PM), (0, le.h)(null, null, Qj, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "_diffuseFresnelParameters" in ee,
              get: ee => ee._diffuseFresnelParameters,
              set: (ee, Qe) => {
                ee._diffuseFresnelParameters = Qe
              }
            },
            metadata: Qe
          }, cM, vM), (0, le.h)(null, null, lj, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "_opacityFresnelParameters" in ee,
              get: ee => ee._opacityFresnelParameters,
              set: (ee, Qe) => {
                ee._opacityFresnelParameters = Qe
              }
            },
            metadata: Qe
          }, GM, FM), (0, le.h)(null, null, aj, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "_reflectionFresnelParameters" in ee,
              get: ee => ee._reflectionFresnelParameters,
              set: (ee, Qe) => {
                ee._reflectionFresnelParameters = Qe
              }
            },
            metadata: Qe
          }, BM, zM), (0, le.h)(null, null, nj, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "_refractionFresnelParameters" in ee,
              get: ee => ee._refractionFresnelParameters,
              set: (ee, Qe) => {
                ee._refractionFresnelParameters = Qe
              }
            },
            metadata: Qe
          }, UM, qM), (0, le.h)(null, null, rj, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: ee => "_emissiveFresnelParameters" in ee,
              get: ee => ee._emissiveFresnelParameters,
              set: (ee, Qe) => {
                ee._emissiveFresnelParameters = Qe
              }
            },
            metadata: Qe
          }, CM, yM), (0, le.h)(null, null, Kj, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useReflectionFresnelFromSpecular" in ee,
              get: ee => ee._useReflectionFresnelFromSpecular,
              set: (ee, Qe) => {
                ee._useReflectionFresnelFromSpecular = Qe
              }
            },
            metadata: Qe
          }, sM, bM), (0, le.h)(null, null, Aj, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "_useGlossinessFromSpecularMapAlpha" in ee,
              get: ee => ee._useGlossinessFromSpecularMapAlpha,
              set: (ee, Qe) => {
                ee._useGlossinessFromSpecularMapAlpha = Qe
              }
            },
            metadata: Qe
          }, OM, XM), (0, le.h)(null, null, fj, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ee => "_maxSimultaneousLights" in ee,
              get: ee => ee._maxSimultaneousLights,
              set: (ee, Qe) => {
                ee._maxSimultaneousLights = Qe
              }
            },
            metadata: Qe
          }, VM, uM), (0, le.h)(null, null, Pj, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ee => "_invertNormalMapX" in ee,
              get: ee => ee._invertNormalMapX,
              set: (ee, Qe) => {
                ee._invertNormalMapX = Qe
              }
            },
            metadata: Qe
          }, ea, Qa), (0, le.h)(null, null, pj, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ee => "_invertNormalMapY" in ee,
              get: ee => ee._invertNormalMapY,
              set: (ee, Qe) => {
                ee._invertNormalMapY = Qe
              }
            },
            metadata: Qe
          }, Ma, aa), (0, le.h)(null, null, vj, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ee => "_twoSidedLighting" in ee,
              get: ee => ee._twoSidedLighting,
              set: (ee, Qe) => {
                ee._twoSidedLighting = Qe
              }
            },
            metadata: Qe
          }, Ya, ra), (0, le.h)(null, null, hj, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ee => "_applyDecalMapAfterDetailMap" in ee,
              get: ee => ee._applyDecalMapAfterDetailMap,
              set: (ee, Qe) => {
                ee._applyDecalMapAfterDetailMap = Qe
              }
            },
            metadata: Qe
          }, ia, Aa), Qe && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qe
          })
        })(), ee.ForceGLSL = !1, ee._ShaderLoader = new Se.e((() => [Promise.all([je.e(679), je.e(678)]).then((() => je(57677))), Promise.all([je.e(684), je.e(680), je.e(693), je.e(683)]).then((() => je(57876)))]), (() => [Promise.all([je.e(700), je.e(695)]).then((() => je(58013))), Promise.all([je.e(701), je.e(711), je.e(697)]).then((() => je(58185)))])), ee
      })(),
      Je = !1;

    function We() {
      Je || (Je = !0, (0, Ke.e)(), (0, te.e)("BABYLON.StandardMaterial", qe), Re.i.DefaultMaterialFactory = ee => new qe("default material", ee))
    }
    Object.getOwnPropertyDescriptor(qe.prototype, "decalMap") || Object.defineProperty(qe.prototype, "decalMap", (0, Be.h)("StandardMaterial", "decalMap"))
  },
  44810: (ee, Qe, je) => {
    function le(ee) {
      return class extends ee {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    je.d(Qe, {
      c: () => le
    })
  },
  44794: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    class le {
      constructor(ee, Qe) {
        this._webGL = {
          load: ee,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: Qe,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(ee) {
        const Qe = 1 === ee ? this._webGPU : this._webGL;
        return Qe.loaded ? void 0 : async () => {
          await this._loadAsync(Qe)
        }
      }
      async _loadAsync(ee) {
        if (ee.loaded) return;
        let Qe = ee.loadPromise;
        const je = null === Qe;
        je && (Qe = Promise.all(ee.load()), ee.loadPromise = Qe);
        let le = !1;
        try {
          await Qe, le = !0
        } finally {
          je && this._completeLoad(ee, le)
        }
      }
      _completeLoad(ee, Qe) {
        ee.loaded = Qe, ee.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);