export const id = 297;
export const ids = [297];
export const modules = {
  42209: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(41812);

    function qt(tt) {
      return class extends tt {
        constructor() {
          super(...arguments);
          const tt = new.target;
          if (!tt[Symbol.metadata]) {
            const jt = Object.getPrototypeOf(tt)?.[Symbol.metadata];
            tt[Symbol.metadata] = jt ? Object.create(jt) : {}
          }
          const jt = (0, dt.c)(tt[Symbol.metadata]);
          jt._imageProcessingConfiguration || (jt._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(tt) {
          this._attachImageProcessingConfiguration(tt), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(tt) {
          tt !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !tt && this.Hx ? this._imageProcessingConfiguration = this.Hx().imageProcessingConfiguration : tt && (this._imageProcessingConfiguration = tt), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(tt) {
          this.imageProcessingConfiguration.colorCurvesEnabled = tt
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(tt) {
          this.imageProcessingConfiguration.colorGradingEnabled = tt
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(tt) {
          this._imageProcessingConfiguration.toneMappingEnabled = tt
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(tt) {
          this._imageProcessingConfiguration.exposure = tt
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(tt) {
          this._imageProcessingConfiguration.contrast = tt
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(tt) {
          this._imageProcessingConfiguration.colorGradingTexture = tt
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(tt) {
          this._imageProcessingConfiguration.colorCurves = tt
        }
      }
    }
  },
  42088: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      e: () => qt
    });
    var dt = bt(42096);

    function qt(tt) {
      return class extends tt {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class Kt extends dt.d {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  42168: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Vt
    });
    var dt = bt(41802),
      qt = bt(42101),
      Kt = bt(41805),
      Wt = bt(42153),
      Dt = bt(42096),
      Qt = bt(42170),
      Ct = bt(42136);
    class Jt extends Dt.d {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let Vt = (() => {
      var tt, jt, bt, Dt;
      let Vt, pt, It, Tt, nt, ot, rt = Qt.e,
        it = [],
        Rt = [],
        zt = [],
        lt = [],
        Bt = [],
        Yt = [],
        Nt = [],
        vt = [],
        Ot = [],
        St = [],
        Mt = [],
        Ht = [];
      return tt = class extends rt {
        get texture() {
          return (0, dt.c)(this, jt, "f")
        }
        set texture(tt) {
          (0, dt.e)(this, jt, tt, "f")
        }
        get normalBlendMethod() {
          return (0, dt.c)(this, bt, "f")
        }
        set normalBlendMethod(tt) {
          (0, dt.e)(this, bt, tt, "f")
        }
        get isEnabled() {
          return (0, dt.c)(this, Dt, "f")
        }
        set isEnabled(tt) {
          (0, dt.e)(this, Dt, tt, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(tt) {
          let Kt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(tt, "DetailMap", 140, new Jt, Kt), this._texture = null, jt.set(this, (0, dt.l)(this, it, void 0)), this.diffuseBlendLevel = ((0, dt.l)(this, Rt), (0, dt.l)(this, zt, 1)), this.roughnessBlendLevel = ((0, dt.l)(this, lt), (0, dt.l)(this, Bt, 1)), this.bumpLevel = ((0, dt.l)(this, Yt), (0, dt.l)(this, Nt, 1)), this._normalBlendMethod = ((0, dt.l)(this, vt), qt.e.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), bt.set(this, (0, dt.l)(this, Ot, void 0)), this._isEnabled = ((0, dt.l)(this, St), !1), Dt.set(this, (0, dt.l)(this, Mt, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, dt.l)(this, Ht), this._internalMarkAllSubMeshesAsTexturesDirty = tt._dirtyCallbacks[1]
        }
        isReadyForSubMesh(tt, jt, bt) {
          return !this._isEnabled || !(tt._areTexturesDirty && jt.texturesEnabled && bt.getCaps().standardDerivatives && this._texture && Wt.c.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(tt, jt) {
          if (this._isEnabled) {
            tt.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const bt = jt.HI();
            tt._areTexturesDirty && (bt.getCaps().standardDerivatives && this._texture && Wt.c.DetailTextureEnabled && this._isEnabled ? ((0, Ct.U)(this._texture, tt, "DETAIL"), tt.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : tt.DETAIL = !1)
          } else tt.DETAIL = !1
        }
        bindForSubMesh(tt, jt) {
          if (!this._isEnabled) return;
          const bt = this._material.isFrozen;
          tt.useUbo && bt && tt.isSync || this._texture && Wt.c.DetailTextureEnabled && (tt.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, Ct.x)(this._texture, tt, "detail")), jt.texturesEnabled && this._texture && Wt.c.DetailTextureEnabled && tt.setTexture("detailSampler", this._texture)
        }
        hasTexture(tt) {
          return this._texture === tt
        }
        getActiveTextures(tt) {
          this._texture && tt.push(this._texture)
        }
        getAnimatables(tt) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && tt.push(this._texture)
        }
        dispose(tt) {
          tt && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(tt) {
          tt.push("detailSampler")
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
      }, jt = new WeakMap, bt = new WeakMap, Dt = new WeakMap, (() => {
        const jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(rt[Symbol.metadata] ?? null) : void 0;
        Vt = [(0, Kt.D)("detailTexture"), (0, Kt.f)("_markAllSubMeshesAsTexturesDirty")], pt = [(0, Kt.J)()], It = [(0, Kt.J)()], Tt = [(0, Kt.J)()], nt = [(0, Kt.J)(), (0, Kt.f)("_markAllSubMeshesAsTexturesDirty")], ot = [(0, Kt.J)(), (0, Kt.f)("_markAllSubMeshesAsTexturesDirty")], (0, dt.i)(tt, null, Vt, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: tt => "texture" in tt,
            get: tt => tt.texture,
            set: (tt, jt) => {
              tt.texture = jt
            }
          },
          metadata: jt
        }, it, Rt), (0, dt.i)(tt, null, nt, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: tt => "normalBlendMethod" in tt,
            get: tt => tt.normalBlendMethod,
            set: (tt, jt) => {
              tt.normalBlendMethod = jt
            }
          },
          metadata: jt
        }, Ot, St), (0, dt.i)(tt, null, ot, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isEnabled" in tt,
            get: tt => tt.isEnabled,
            set: (tt, jt) => {
              tt.isEnabled = jt
            }
          },
          metadata: jt
        }, Mt, Ht), (0, dt.i)(null, null, pt, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: tt => "diffuseBlendLevel" in tt,
            get: tt => tt.diffuseBlendLevel,
            set: (tt, jt) => {
              tt.diffuseBlendLevel = jt
            }
          },
          metadata: jt
        }, zt, lt), (0, dt.i)(null, null, It, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: tt => "roughnessBlendLevel" in tt,
            get: tt => tt.roughnessBlendLevel,
            set: (tt, jt) => {
              tt.roughnessBlendLevel = jt
            }
          },
          metadata: jt
        }, Bt, Yt), (0, dt.i)(null, null, Tt, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: tt => "bumpLevel" in tt,
            get: tt => tt.bumpLevel,
            set: (tt, jt) => {
              tt.bumpLevel = jt
            }
          },
          metadata: jt
        }, Nt, vt), jt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jt
        })
      })(), tt
    })()
  },
  42096: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      constructor(tt) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = tt, tt)
          for (const jt in tt) Object.prototype.hasOwnProperty.call(tt, jt) && this._setDefaultValue(jt)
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
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || tt, this._isDirty = !0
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
        for (const tt of Object.keys(this)) "_" !== tt[0] && this._keys.push(tt);
        if (this._externalProperties)
          for (const tt in this._externalProperties) - 1 === this._keys.indexOf(tt) && this._keys.push(tt)
      }
      isEqual(tt) {
        if (this._keys.length !== tt._keys.length) return !1;
        for (let jt = 0; jt < this._keys.length; jt++) {
          const bt = this._keys[jt];
          if (this[bt] !== tt[bt]) return !1
        }
        return !0
      }
      cloneTo(tt) {
        this._keys.length !== tt._keys.length && (tt._keys = this._keys.slice(0));
        for (let jt = 0; jt < this._keys.length; jt++) {
          const bt = this._keys[jt];
          tt[bt] = this[bt]
        }
      }
      reset() {
        for (const tt of this._keys) this._setDefaultValue(tt)
      }
      _setDefaultValue(tt) {
        const jt = this._externalProperties?.[tt]?.type ?? typeof this[tt],
          bt = this._externalProperties?.[tt]?.default;
        switch (jt) {
          case "number":
            this[tt] = bt ?? 0;
            break;
          case "string":
            this[tt] = bt ?? "";
            break;
          default:
            this[tt] = bt ?? !1
        }
      }
      toString() {
        let tt = "";
        for (let jt = 0; jt < this._keys.length; jt++) {
          const bt = this._keys[jt],
            dt = this[bt];
          switch (typeof dt) {
            case "number":
            case "string":
              tt += "#define " + bt + " " + dt + "\n";
              break;
            default:
              dt && (tt += "#define " + bt + "\n")
          }
        }
        return tt
      }
    }
  },
  42187: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Dt,
      i: () => Wt,
      m: () => Kt
    });
    var dt, qt = bt(38548);

    function Kt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const dt = jt(tt);
      if (!Number.isInteger(dt) || dt < 0 || dt > bt) throw new Error(`Invalid geometry object ID ${dt} for mesh "${tt.name}". Object IDs must be integers between 0 and 0x${bt.toString(16).toUpperCase()}.`);
      return dt
    }

    function Wt(tt, jt) {
      const bt = jt(tt);
      if (!Number.isInteger(bt) || bt < 0 || bt > 255 || 0 !== bt && 0 === (63 & bt)) throw new Error(`Invalid geometry mesh-blending tag ${bt} for mesh "${tt.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return bt
    }! function(tt) {
      tt[tt.Zero = 0] = "Zero", tt[tt.One = 1] = "One", tt[tt.MaxViewZ = 2] = "MaxViewZ", tt[tt.NoClear = 3] = "NoClear"
    }(dt || (dt = {}));
    class Dt {
      static CreateConfiguration(tt) {
        return Dt._Configurations[tt] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: qt.c.Zero(),
          currentViewProjection: qt.c.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, Dt._Configurations[tt]
      }
      static DeleteConfiguration(tt) {
        delete Dt._Configurations[tt]
      }
      static GetConfiguration(tt) {
        return Dt._Configurations[tt]
      }
      static _PrepareConfiguration(tt, jt, bt) {
        const dt = Dt._Configurations[tt];
        dt._attachments = jt, dt._colorAttachments = bt, dt._mrtCount = jt.length;
        let qt = "#define PREPASS\n";
        for (const Kt of Dt.GeometryTextureDescriptions) {
          const tt = dt.defines[Kt.defineIndex];
          void 0 !== tt && (qt += `#define ${Kt.define}\n#define ${Kt.defineIndex} ${tt}\n`)
        }
        dt.objectIdIsRedFormat && (qt += "#define PREPASS_OBJECT_ID_R8\n"), dt._defines = qt + `#define SCENE_MRT_COUNT ${jt.length}\n`
      }
      static _PrepareStringDefines(tt, jt) {
        const bt = Dt._Configurations[tt];
        return !!bt?._defines && (jt.push(bt._defines), !0)
      }
      static _BindAttachmentsForEffect(tt, jt) {
        const bt = Dt._Configurations[tt.currentRenderPassId];
        return !bt?._attachments || (tt.bindAttachments(jt._multiTarget ? bt._attachments : bt._colorAttachments), jt._multiTarget || void 0 !== bt.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(tt) {
        const jt = Dt._Configurations[tt.currentRenderPassId];
        jt?._colorAttachments && tt.bindAttachments(jt._colorAttachments)
      }
      static _BindColorAttachments(tt) {
        const jt = Dt._Configurations[tt.currentRenderPassId];
        return !jt?._colorAttachments || (tt.bindAttachments(jt._colorAttachments), void 0 !== jt.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(tt) {
        const jt = Dt._Configurations[tt.currentRenderPassId];
        return !jt?._colorAttachments || void 0 !== jt.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(tt, jt) {
        const bt = Dt._Configurations[tt.currentRenderPassId];
        if (!bt) return;
        const dt = tt.getAlphaMode(),
          qt = void 0 === bt.defines.PREPASS_COLOR_INDEX || 2 === dt || 1 === dt || 17 === dt;
        jt.setFloat("geometryZeroAlphaDiscard", qt ? 1 : 0)
      }
      static AddUniformsAndSamplers(tt, jt) {
        tt.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(tt, jt) {
        for (const bt of jt)
          if (bt.kN)
            for (const jt of bt.kN) jt._removeDrawWrapper(tt)
      }
      static PrepareDefines(tt, jt, bt) {
        if (!bt._arePrePassDirty) return;
        const dt = Dt._Configurations[tt];
        if (!dt) return;
        bt.PREPASS = !0;
        let qt = 0;
        for (let Kt = 0; Kt < Dt.GeometryTextureDescriptions.length; Kt++) {
          const tt = Dt.GeometryTextureDescriptions[Kt],
            jt = tt.define,
            Wt = tt.defineIndex,
            Qt = dt.defines[Wt];
          void 0 !== Qt ? (bt[jt] = !0, bt[Wt] = Qt, qt++) : (bt[jt] = !1, delete bt[Wt])
        }
        bt.PREPASS_OBJECT_ID_R8 = dt.objectIdIsRedFormat, bt.SCENE_MRT_COUNT = dt._mrtCount ?? qt, bt.BONES_VELOCITY_ENABLED = jt.useBones && jt.computeBonesUsingShaders && jt.skeleton && !jt.skeleton.isUsingTextureForMatrices && -1 === dt.excludedSkinnedMesh.indexOf(jt)
      }
      static Bind(tt, jt, bt, dt, qt) {
        const Qt = Dt._Configurations[tt];
        if (!Qt) return;
        const Ct = bt.Hx(),
          Jt = Ct.HI();
        if (Qt.reverseCulling && Jt.setStateCullFaceType(Ct._mirroredCameraPosition ? qt.cullBackFaces : !qt.cullBackFaces), void 0 !== Qt.defines.PREPASS_OBJECT_ID_INDEX) {
          const tt = Qt.objectIdIsRedFormat ? 255 : 16777215;
          let dt = bt.uniqueId;
          if (Qt.objectIdProvider) dt = Kt(bt, Qt.objectIdProvider, tt);
          else if (dt > tt) throw new Error(`Invalid geometry object ID ${dt} for mesh "${bt.name}". Object IDs must be integers between 0 and 0x${tt.toString(16).toUpperCase()}.`);
          jt.setFloat("objectId", dt)
        }
        if (void 0 !== Qt.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const tt = Qt.meshBlendTagProvider ? Wt(bt, Qt.meshBlendTagProvider) : bt.meshBlendingTag;
          jt.setInt("meshBlendTag", tt)
        }
        if (void 0 !== Qt.defines.PREPASS_VELOCITY_INDEX || void 0 !== Qt.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const tt = Qt._currentWorldMatrices ?? (Qt._currentWorldMatrices = {}),
            qt = Qt._worldMatrixFrameIds ?? (Qt._worldMatrixFrameIds = {});
          if (tt[bt.uniqueId] || (tt[bt.uniqueId] = dt.clone(), Qt.previousWorldMatrices[bt.uniqueId] = dt.clone()), qt[bt.uniqueId] !== Jt.frameId && (Qt.previousWorldMatrices[bt.uniqueId].Tm(tt[bt.uniqueId]), qt[bt.uniqueId] = Jt.frameId), tt[bt.uniqueId].Tm(dt), -1 === Qt.lastUpdateFrameId ? (Qt.lastUpdateFrameId = Jt.frameId, Qt.previousViewProjection.Tm(Ct.getTransformMatrix()), Qt.currentViewProjection.Tm(Ct.getTransformMatrix())) : Qt.currentViewProjection.updateFlag !== Ct.getTransformMatrix().updateFlag ? (Qt.lastUpdateFrameId = Jt.frameId, Qt.previousViewProjection.Tm(Qt.currentViewProjection), Qt.currentViewProjection.Tm(Ct.getTransformMatrix())) : Qt.lastUpdateFrameId !== Jt.frameId && (Qt.lastUpdateFrameId = Jt.frameId, Qt.previousViewProjection.Tm(Qt.currentViewProjection)), jt.setMatrix("previousWorld", Qt.previousWorldMatrices[bt.uniqueId]), jt.setMatrix("previousViewProjection", Qt.previousViewProjection), bt.useBones && bt.computeBonesUsingShaders && bt.skeleton) {
            const tt = bt.skeleton;
            if (!tt.isUsingTextureForMatrices || -1 === jt.getUniformIndex("boneTextureInfo")) {
              const dt = tt.getTransformMatrices(bt);
              dt && (Qt.previousBones[bt.uniqueId] || (Qt.previousBones[bt.uniqueId] = dt.slice()), jt.setMatrices("mPreviousBones", Qt.previousBones[bt.uniqueId]), Qt.previousBones[bt.uniqueId].set(dt))
            }
          }
        }
      }
    }
    Dt.GeometryTextureDescriptions = [{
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
    }], Dt._Configurations = {}
  },
  42170: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => pt,
      f: () => Tt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(41711),
      Wt = bt(41674);
    const Dt = new RegExp("^([gimus]+)!");
    class Qt {
      constructor(tt) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = tt, this._scene = tt.Hx(), this._engine = this._scene.HI()
      }
      _addPlugin(tt) {
        for (let dt = 0; dt < this._plugins.length; ++dt)
          if (this._plugins[dt].name === tt.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !tt.isCompatible(this._material.shaderLanguage)) throw `The plugin "${tt.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const jt = tt.getClassName();
        Qt._MaterialPluginClassToMainDefine[jt] || (Qt._MaterialPluginClassToMainDefine[jt] = "MATERIALPLUGIN_" + ++Qt._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (tt, jt) => this._handlePluginEvent(tt, jt), this._plugins.push(tt), this._plugins.sort(((tt, jt) => tt.priority - jt.priority)), this._codeInjectionPoints = {};
        const bt = {};
        bt[Qt._MaterialPluginClassToMainDefine[jt]] = {
          type: "boolean",
          default: !0
        };
        for (const dt of this._plugins) dt.collectDefines(bt), this._collectPointNames("vertex", dt.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", dt.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = bt, !0
      }
      _activatePlugin(tt) {
        -1 === this._activePlugins.indexOf(tt) && (this._activePlugins.push(tt), this._activePlugins.sort(((tt, jt) => tt.priority - jt.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), tt.registerForExtraEvents && (this._activePluginsForExtraEvents.push(tt), this._activePluginsForExtraEvents.sort(((tt, jt) => tt.priority - jt.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(tt) {
        for (let jt = 0; jt < this._plugins.length; ++jt)
          if (this._plugins[jt].name === tt) return this._plugins[jt];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(tt) {
        let jt = !0;
        for (const bt of this._activePlugins) jt = jt && bt.isReadyForSubMesh(tt.defines, this._scene, this._engine, tt.subMesh);
        tt.isReadyForSubMesh = jt
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(tt) {
        for (const jt of this._activePlugins) jt.prepareDefinesBeforeAttributes(tt.defines, this._scene, tt.mesh)
      }
      _handlePluginEventPrepareDefines(tt) {
        for (const jt of this._activePlugins) jt.prepareDefines(tt.defines, this._scene, tt.mesh)
      }
      _handlePluginEventHardBindForSubMesh(tt) {
        for (const jt of this._activePluginsForExtraEvents) jt.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, tt.subMesh)
      }
      _handlePluginEventBindForSubMesh(tt) {
        for (const jt of this._activePlugins) jt.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, tt.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(tt) {
        let jt = !1;
        for (const bt of this._activePluginsForExtraEvents)
          if (jt = bt.hasRenderTargetTextures(), jt) break;
        tt.hasRenderTargetTextures = jt
      }
      _handlePluginEventFillRenderTargetTextures(tt) {
        for (const jt of this._activePluginsForExtraEvents) jt.fillRenderTargetTextures(tt.renderTargets)
      }
      _handlePluginEvent(tt, jt) {
        switch (tt) {
          case 512: {
            const tt = jt;
            for (const jt of this._activePlugins) jt.getActiveTextures(tt.activeTextures);
            break
          }
          case 256: {
            const tt = jt;
            for (const jt of this._activePlugins) jt.getAnimatables(tt.animatables);
            break
          }
          case 1024: {
            const tt = jt;
            let bt = !1;
            for (const jt of this._activePlugins)
              if (bt = jt.hasTexture(tt.texture), bt) break;
            tt.hasTexture = bt;
            break
          }
          case 2: {
            const tt = jt;
            for (const jt of this._plugins) jt.dispose(tt.forceDisposeTextures);
            break
          }
          case 4:
            jt.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const tt = jt;
            for (const jt of this._activePlugins) tt.fallbackRank = jt.addFallbacks(tt.defines, tt.fallbacks, tt.fallbackRank), jt.getAttributes(tt.attributes, this._scene, tt.mesh);
            this._uniformList.length > 0 && tt.uniforms.push(...this._uniformList), this._samplerList.length > 0 && tt.samplers.push(...this._samplerList), this._uboList.length > 0 && tt.uniformBuffersNames.push(...this._uboList), tt.customCode = this._injectCustomCode(tt, tt.customCode);
            break
          }
          case 8: {
            const tt = jt;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const bt = 1 === this._material.shaderLanguage;
            for (const jt of this._plugins) {
              const dt = jt.getUniforms(this._material.shaderLanguage);
              if (dt) {
                if (dt.ubo)
                  for (const jt of dt.ubo) {
                    if (jt.size && jt.type) {
                      const dt = jt.arraySize ?? 0;
                      if (tt.ubo.addUniform(jt.name, jt.size, dt), bt) {
                        let tt;
                        switch (jt.type) {
                          case "mat4":
                            tt = "mat4x4f";
                            break;
                          case "float":
                            tt = "f32";
                            break;
                          default:
                            tt = `${jt.type}f`
                        }
                        this._uboDeclaration += dt > 0 ? `uniform ${jt.name}: array<${tt}, ${dt}>;\n` : `uniform ${jt.name}: ${tt};\n`
                      } else this._uboDeclaration += `${jt.type} ${jt.name}${dt>0?`[${dt}]`:""};\n`
                    }
                    this._uniformList.push(jt.name)
                  }
                dt.vertex && (this._vertexDeclaration += dt.vertex + "\n"), dt.fragment && (this._fragmentDeclaration += dt.fragment + "\n"), dt.externalUniforms && this._uniformList.push(...dt.externalUniforms)
              }
              jt.getSamplers(this._samplerList), jt.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(tt, jt) {
        if (jt)
          for (const bt in jt) this._codeInjectionPoints[tt] || (this._codeInjectionPoints[tt] = {}), this._codeInjectionPoints[tt][bt] = !0
      }
      _injectCustomCode(tt, jt) {
        return (bt, dt) => {
          jt && (dt = jt(bt, dt)), this._uboDeclaration && (dt = dt.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (dt = dt.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (dt = dt.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const qt = this._codeInjectionPoints?.[bt];
          if (!qt) return dt;
          let Qt = null;
          for (let jt in qt) {
            let qt = "";
            for (const dt of this._activePlugins) {
              const Dt = this._material.shaderLanguage;
              let Ct = dt.getCustomCode(bt, Dt)?.[jt];
              Ct && (dt.resolveIncludes && (null === Qt && (Qt = {
                defines: [],
                indexParameters: tt.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: Wt.b.GetShadersRepository(Dt),
                includesShadersStore: Wt.b.GetIncludesShadersStore(Dt),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                Pqt: this._engine.Pqt,
                processCodeAfterIncludes: void 0
              }), Qt.isFragment = "fragment" === bt, (0, Kt.f)(Ct, Qt, (tt => Ct = tt))), qt += Ct + "\n")
            }
            if (qt.length > 0)
              if ("!" === jt.charAt(0)) {
                jt = jt.substring(1);
                let tt = "g";
                if ("!" === jt.charAt(0)) tt = "", jt = jt.substring(1);
                else {
                  const bt = Dt.exec(jt);
                  bt && bt.length >= 2 && (tt = bt[1], jt = jt.substring(tt.length + 1))
                }
                tt.indexOf("g") < 0 && (tt += "g");
                const bt = new RegExp(jt, tt);
                let Kt = bt.exec(dt);
                for (; null !== Kt;) {
                  const {
                    index: tt
                  } = Kt, jt = Ct(qt, Kt);
                  dt = dt.substring(0, tt) + jt + dt.substring(tt + Kt[0].length), bt.lastIndex = tt + jt.length, Kt = bt.exec(dt)
                }
              } else {
                const tt = "#define " + jt;
                dt = dt.replace(tt, "\n" + qt + "\n" + tt)
              }
          }
          return dt
        }
      }
    }
    Qt._MaterialPluginClassToMainDefine = {}, Qt._MaterialPluginCounter = 0;

    function Ct(tt, jt) {
      return tt.replace(/\$(\d+)/g, ((tt, bt) => {
        const dt = Number(bt);
        return dt < jt.length ? jt[dt] : ""
      }))
    }
    var Jt = bt(41818),
      Vt = bt(38591);
    let pt = (() => {
        var tt;
        let jt, bt, Kt, Wt, Dt = [],
          Ct = [],
          Vt = [],
          pt = [],
          It = [],
          Tt = [],
          nt = [],
          ot = [];
        return tt = class {
          isCompatible(tt) {
            return 0 === tt
          }
          _enable(tt) {
            tt && this._pluginManager._activatePlugin(this)
          }
          constructor(tt, jt, bt, qt) {
            let Kt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              Wt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              Jt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, dt.l)(this, Dt, void 0), this.priority = ((0, dt.l)(this, Ct), (0, dt.l)(this, Vt, 500)), this.resolveIncludes = ((0, dt.l)(this, pt), (0, dt.l)(this, It, !1)), this.registerForExtraEvents = ((0, dt.l)(this, Tt), (0, dt.l)(this, nt, !1)), this.doNotSerialize = ((0, dt.l)(this, ot), !1), this._material = tt, this.name = jt, this.priority = bt, this.resolveIncludes = Jt, tt.pluginManager || (tt.pluginManager = new Qt(tt), tt.Zx.add((() => {
              tt.pluginManager = void 0
            }))), this._pluginDefineNames = qt, this._pluginManager = tt.pluginManager, Kt && this._pluginManager._addPlugin(this), Wt && this._enable(!0), this.markAllDefinesAsDirty = tt._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(tt, jt, bt, dt) {
            return !0
          }
          hardBindForSubMesh(tt, jt, bt, dt) {}
          bindForSubMesh(tt, jt, bt, dt) {}
          dispose(tt) {}
          getCustomCode(tt) {
            return null
          }
          collectDefines(tt) {
            if (this._pluginDefineNames)
              for (const jt of Object.keys(this._pluginDefineNames)) {
                if ("_" === jt[0]) continue;
                const bt = typeof this._pluginDefineNames[jt];
                tt[jt] = {
                  type: "number" === bt ? "number" : "string" === bt ? "string" : "boolean" === bt ? "boolean" : "object",
                  default: this._pluginDefineNames[jt]
                }
              }
          }
          prepareDefinesBeforeAttributes(tt, jt, bt) {}
          prepareDefines(tt, jt, bt) {}
          hasTexture(tt) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(tt) {}
          getActiveTextures(tt) {}
          getAnimatables(tt) {}
          addFallbacks(tt, jt, bt) {
            return bt
          }
          getSamplers(tt) {}
          getAttributes(tt, jt, bt) {}
          getUniformBuffersNames(tt) {}
          getUniforms() {
            return {}
          }
          copyTo(tt) {
            Jt.e.Clone((() => tt), this)
          }
          serialize() {
            return Jt.e.Serialize(this)
          }
          parse(tt, jt, bt) {
            Jt.e.Parse((() => this), tt, jt, bt)
          }
        }, (() => {
          const Qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          jt = [(0, qt.J)()], bt = [(0, qt.J)()], Kt = [(0, qt.J)()], Wt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: tt => "name" in tt,
              get: tt => tt.name,
              set: (tt, jt) => {
                tt.name = jt
              }
            },
            metadata: Qt
          }, Dt, Ct), (0, dt.i)(null, null, bt, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: tt => "priority" in tt,
              get: tt => tt.priority,
              set: (tt, jt) => {
                tt.priority = jt
              }
            },
            metadata: Qt
          }, Vt, pt), (0, dt.i)(null, null, Kt, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: tt => "resolveIncludes" in tt,
              get: tt => tt.resolveIncludes,
              set: (tt, jt) => {
                tt.resolveIncludes = jt
              }
            },
            metadata: Qt
          }, It, Tt), (0, dt.i)(null, null, Wt, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: tt => "registerForExtraEvents" in tt,
              get: tt => tt.registerForExtraEvents,
              set: (tt, jt) => {
                tt.registerForExtraEvents = jt
              }
            },
            metadata: Qt
          }, nt, ot), Qt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qt
          })
        })(), tt
      })(),
      It = !1;

    function Tt() {
      It || (It = !0, (0, Vt.g)("BABYLON.MaterialPluginBase", pt))
    }
  },
  42082: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    class dt {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(tt) {
        tt.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(tt) {}
      bindForSubMesh(tt, jt, bt, dt, qt) {
        if (jt.prePassRenderer && jt.prePassRenderer.enabled && jt.prePassRenderer.currentRTisSceneRT && (-1 !== jt.prePassRenderer.getIndex(2) || -1 !== jt.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[bt.uniqueId] || (this.previousWorldMatrices[bt.uniqueId] = dt.clone()), this.previousViewProjection || (this.previousViewProjection = jt.getTransformMatrix().clone(), this.currentViewProjection = jt.getTransformMatrix().clone());
          const qt = jt.HI();
          this.currentViewProjection.updateFlag !== jt.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = qt.frameId, this.previousViewProjection.Tm(this.currentViewProjection), this.currentViewProjection.Tm(jt.getTransformMatrix())) : this._lastUpdateFrameId !== qt.frameId && (this._lastUpdateFrameId = qt.frameId, this.previousViewProjection.Tm(this.currentViewProjection)), tt.setMatrix("previousWorld", this.previousWorldMatrices[bt.uniqueId]), tt.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[bt.uniqueId] = dt.clone()
        }
      }
    }
  },
  42202: (tt, jt, bt) => {
    function dt(tt) {
      return class extends tt {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    bt.d(jt, {
      b: () => dt
    })
  },
  42075: (tt, jt, bt) => {
    bt.d(jt, {
      StandardMaterial: () => dt.h
    });
    var dt = bt(42078);
    (0, dt.e)()
  },
  42078: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Gt,
      h: () => et
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(41921),
      Wt = bt(41904),
      Dt = bt(38663),
      Qt = bt(41955),
      Ct = bt(42082),
      Jt = bt(42088),
      Vt = bt(41929),
      pt = bt(42101),
      It = bt(42096),
      Tt = bt(42159),
      nt = bt(42153),
      ot = bt(42162),
      rt = bt(42168),
      it = bt(42144),
      Rt = bt(42175),
      zt = bt(42136),
      lt = bt(41818),
      Bt = bt(42180),
      Yt = bt(42187),
      Nt = bt(42194),
      vt = bt(42202),
      Ot = bt(42209),
      St = bt(38591),
      Mt = bt(41707);
    const Ht = {
      effect: null,
      subMesh: null
    };
    class ct extends((0, vt.b)((0, Nt.d)(It.d))) {}
    class st extends((0, Jt.e)(ct)) {
      constructor(tt) {
        super(tt), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class mt extends((0, Ot.d)(Tt.c)) {}
    let et = (() => {
        var tt, jt, Jt, It, Nt, vt, Ot, St, Mt, ct, et, Ut, Gt, xt, ht, Zt, Pt, ut, gt, Xt, Et, Ft, yt, Lt, kt, ft, wt, At, tj, jj, bj, dj, qj;
        let Kj, Wj, Dj, aj, Qj, Cj, Jj, Vj, pj, Ij, Tj, nj, oj, rj, ij, Rj, zj, lj, Bj, Yj, Nj, vj, Oj, Sj, Mj, Hj, cj, sj, mj, ej, Uj, Gj, xj, hj, Zj, Pj, uj, gj, Xj, Ej, Fj, yj, Lj, kj, fj, wj, Aj, tb, jb, bb, db, qb, Kb, Wb, Db, ab, Qb, Cb, Jb, Vb, pb, Ib, Tb, nb, ob, rb, ib, Rb, zb, lb, Bb, Yb, Nb, vb = mt,
          Ob = [],
          Sb = [],
          Mb = [],
          Hb = [],
          cb = [],
          sb = [],
          mb = [],
          eb = [],
          Ub = [],
          Gb = [],
          xb = [],
          hb = [],
          Zb = [],
          Pb = [],
          ub = [],
          gb = [],
          Xb = [],
          Eb = [],
          Fb = [],
          yb = [],
          Lb = [],
          kb = [],
          fb = [],
          wb = [],
          Ab = [],
          td = [],
          jd = [],
          bd = [],
          dd = [],
          qd = [],
          Kd = [],
          Wd = [],
          Dd = [],
          Qd = [],
          Cd = [],
          Jd = [],
          Vd = [],
          pd = [],
          Id = [],
          Td = [],
          nd = [],
          od = [],
          rd = [],
          Rd = [],
          zd = [],
          ld = [],
          Bd = [],
          Yd = [],
          Nd = [],
          vd = [],
          Od = [],
          Sd = [],
          Md = [],
          Hd = [],
          cd = [],
          sd = [],
          md = [],
          ed = [],
          Ud = [],
          Gd = [],
          xd = [],
          hd = [],
          Zd = [],
          Pd = [],
          ud = [],
          gd = [],
          Xd = [],
          Ed = [],
          Fd = [],
          yd = [],
          Ld = [],
          kd = [],
          fd = [],
          wd = [],
          Ad = [],
          tq = [],
          jq = [],
          bq = [],
          dq = [],
          qq = [],
          Kq = [],
          Wq = [],
          Dq = [],
          aq = [],
          Qq = [],
          Cq = [],
          Jq = [],
          Vq = [],
          pq = [],
          Iq = [],
          Tq = [],
          nq = [],
          oq = [],
          rq = [],
          iq = [],
          Rq = [],
          zq = [],
          lq = [],
          Bq = [],
          Yq = [],
          Nq = [],
          vq = [],
          Oq = [],
          Sq = [],
          Mq = [],
          Hq = [],
          cq = [],
          sq = [],
          mq = [],
          eq = [],
          Uq = [],
          Gq = [],
          xq = [],
          hq = [],
          Zq = [],
          Pq = [],
          uq = [],
          gq = [],
          Xq = [],
          Eq = [],
          Fq = [],
          yq = [],
          Lq = [],
          kq = [],
          fq = [],
          wq = [],
          Aq = [],
          tK = [],
          jK = [],
          bK = [],
          dK = [],
          qK = [],
          KK = [],
          WK = [],
          DK = [],
          aK = [],
          QK = [],
          CK = [],
          JK = [],
          VK = [],
          pK = [],
          IK = [],
          TK = [],
          nK = [],
          oK = [],
          rK = [];
        return tt = class extends vb {
          get diffuseTexture() {
            return (0, dt.c)(this, jt, "f")
          }
          set diffuseTexture(tt) {
            (0, dt.e)(this, jt, tt, "f")
          }
          get ambientTexture() {
            return (0, dt.c)(this, Jt, "f")
          }
          set ambientTexture(tt) {
            (0, dt.e)(this, Jt, tt, "f")
          }
          get opacityTexture() {
            return (0, dt.c)(this, It, "f")
          }
          set opacityTexture(tt) {
            (0, dt.e)(this, It, tt, "f")
          }
          get reflectionTexture() {
            return (0, dt.c)(this, Nt, "f")
          }
          set reflectionTexture(tt) {
            (0, dt.e)(this, Nt, tt, "f")
          }
          get emissiveTexture() {
            return (0, dt.c)(this, vt, "f")
          }
          set emissiveTexture(tt) {
            (0, dt.e)(this, vt, tt, "f")
          }
          get specularTexture() {
            return (0, dt.c)(this, Ot, "f")
          }
          set specularTexture(tt) {
            (0, dt.e)(this, Ot, tt, "f")
          }
          get bumpTexture() {
            return (0, dt.c)(this, St, "f")
          }
          set bumpTexture(tt) {
            (0, dt.e)(this, St, tt, "f")
          }
          get lightmapTexture() {
            return (0, dt.c)(this, Mt, "f")
          }
          set lightmapTexture(tt) {
            (0, dt.e)(this, Mt, tt, "f")
          }
          get refractionTexture() {
            return (0, dt.c)(this, ct, "f")
          }
          set refractionTexture(tt) {
            (0, dt.e)(this, ct, tt, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, dt.c)(this, et, "f")
          }
          set useAlphaFromDiffuseTexture(tt) {
            (0, dt.e)(this, et, tt, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, dt.c)(this, Ut, "f")
          }
          set useEmissiveAsIllumination(tt) {
            (0, dt.e)(this, Ut, tt, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, dt.c)(this, Gt, "f")
          }
          set linkEmissiveWithDiffuse(tt) {
            (0, dt.e)(this, Gt, tt, "f")
          }
          get useSpecularOverAlpha() {
            return (0, dt.c)(this, xt, "f")
          }
          set useSpecularOverAlpha(tt) {
            (0, dt.e)(this, xt, tt, "f")
          }
          get useReflectionOverAlpha() {
            return (0, dt.c)(this, ht, "f")
          }
          set useReflectionOverAlpha(tt) {
            (0, dt.e)(this, ht, tt, "f")
          }
          get disableLighting() {
            return (0, dt.c)(this, Zt, "f")
          }
          set disableLighting(tt) {
            (0, dt.e)(this, Zt, tt, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, dt.c)(this, Pt, "f")
          }
          set useObjectSpaceNormalMap(tt) {
            (0, dt.e)(this, Pt, tt, "f")
          }
          get useParallax() {
            return (0, dt.c)(this, ut, "f")
          }
          set useParallax(tt) {
            (0, dt.e)(this, ut, tt, "f")
          }
          get useParallaxOcclusion() {
            return (0, dt.c)(this, gt, "f")
          }
          set useParallaxOcclusion(tt) {
            (0, dt.e)(this, gt, tt, "f")
          }
          get roughness() {
            return (0, dt.c)(this, Xt, "f")
          }
          set roughness(tt) {
            (0, dt.e)(this, Xt, tt, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, dt.c)(this, Et, "f")
          }
          set useLightmapAsShadowmap(tt) {
            (0, dt.e)(this, Et, tt, "f")
          }
          get diffuseFresnelParameters() {
            return (0, dt.c)(this, Ft, "f")
          }
          set diffuseFresnelParameters(tt) {
            (0, dt.e)(this, Ft, tt, "f")
          }
          get opacityFresnelParameters() {
            return (0, dt.c)(this, yt, "f")
          }
          set opacityFresnelParameters(tt) {
            (0, dt.e)(this, yt, tt, "f")
          }
          get reflectionFresnelParameters() {
            return (0, dt.c)(this, Lt, "f")
          }
          set reflectionFresnelParameters(tt) {
            (0, dt.e)(this, Lt, tt, "f")
          }
          get refractionFresnelParameters() {
            return (0, dt.c)(this, kt, "f")
          }
          set refractionFresnelParameters(tt) {
            (0, dt.e)(this, kt, tt, "f")
          }
          get emissiveFresnelParameters() {
            return (0, dt.c)(this, ft, "f")
          }
          set emissiveFresnelParameters(tt) {
            (0, dt.e)(this, ft, tt, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, dt.c)(this, wt, "f")
          }
          set useReflectionFresnelFromSpecular(tt) {
            (0, dt.e)(this, wt, tt, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, dt.c)(this, At, "f")
          }
          set useGlossinessFromSpecularMapAlpha(tt) {
            (0, dt.e)(this, At, tt, "f")
          }
          get maxSimultaneousLights() {
            return (0, dt.c)(this, tj, "f")
          }
          set maxSimultaneousLights(tt) {
            (0, dt.e)(this, tj, tt, "f")
          }
          get invertNormalMapX() {
            return (0, dt.c)(this, jj, "f")
          }
          set invertNormalMapX(tt) {
            (0, dt.e)(this, jj, tt, "f")
          }
          get invertNormalMapY() {
            return (0, dt.c)(this, bj, "f")
          }
          set invertNormalMapY(tt) {
            (0, dt.e)(this, bj, tt, "f")
          }
          get twoSidedLighting() {
            return (0, dt.c)(this, dj, "f")
          }
          set twoSidedLighting(tt) {
            (0, dt.e)(this, dj, tt, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, dt.c)(this, qj, "f")
          }
          set applyDecalMapAfterDetailMap(tt) {
            (0, dt.e)(this, qj, tt, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(bt, qt) {
            super(bt, qt, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || tt.ForceGLSL), this._diffuseTexture = (0, dt.l)(this, Ob, null), jt.set(this, ((0, dt.l)(this, Sb), (0, dt.l)(this, Mb, void 0))), this._ambientTexture = ((0, dt.l)(this, Hb), (0, dt.l)(this, cb, null)), Jt.set(this, ((0, dt.l)(this, sb), (0, dt.l)(this, mb, void 0))), this._opacityTexture = ((0, dt.l)(this, eb), (0, dt.l)(this, Ub, null)), It.set(this, ((0, dt.l)(this, Gb), (0, dt.l)(this, xb, void 0))), this._reflectionTexture = ((0, dt.l)(this, hb), (0, dt.l)(this, Zb, null)), Nt.set(this, ((0, dt.l)(this, Pb), (0, dt.l)(this, ub, void 0))), this._emissiveTexture = ((0, dt.l)(this, gb), (0, dt.l)(this, Xb, null)), vt.set(this, ((0, dt.l)(this, Eb), (0, dt.l)(this, Fb, void 0))), this._specularTexture = ((0, dt.l)(this, yb), (0, dt.l)(this, Lb, null)), Ot.set(this, ((0, dt.l)(this, kb), (0, dt.l)(this, fb, void 0))), this._bumpTexture = ((0, dt.l)(this, wb), (0, dt.l)(this, Ab, null)), St.set(this, ((0, dt.l)(this, td), (0, dt.l)(this, jd, void 0))), this._lightmapTexture = ((0, dt.l)(this, bd), (0, dt.l)(this, dd, null)), Mt.set(this, ((0, dt.l)(this, qd), (0, dt.l)(this, Kd, void 0))), this._refractionTexture = ((0, dt.l)(this, Wd), (0, dt.l)(this, Dd, null)), ct.set(this, ((0, dt.l)(this, Qd), (0, dt.l)(this, Cd, void 0))), this.ambientColor = ((0, dt.l)(this, Jd), (0, dt.l)(this, Vd, new Dt.b(0, 0, 0))), this.diffuseColor = ((0, dt.l)(this, pd), (0, dt.l)(this, Id, new Dt.b(1, 1, 1))), this.specularColor = ((0, dt.l)(this, Td), (0, dt.l)(this, nd, new Dt.b(1, 1, 1))), this.emissiveColor = ((0, dt.l)(this, od), (0, dt.l)(this, rd, new Dt.b(0, 0, 0))), this.specularPower = ((0, dt.l)(this, Rd), (0, dt.l)(this, zd, 64)), this._useAlphaFromDiffuseTexture = ((0, dt.l)(this, ld), (0, dt.l)(this, Bd, !1)), et.set(this, ((0, dt.l)(this, Yd), (0, dt.l)(this, Nd, void 0))), this._useEmissiveAsIllumination = ((0, dt.l)(this, vd), (0, dt.l)(this, Od, !1)), Ut.set(this, ((0, dt.l)(this, Sd), (0, dt.l)(this, Md, void 0))), this._linkEmissiveWithDiffuse = ((0, dt.l)(this, Hd), (0, dt.l)(this, cd, !1)), Gt.set(this, ((0, dt.l)(this, sd), (0, dt.l)(this, md, void 0))), this._useSpecularOverAlpha = ((0, dt.l)(this, ed), (0, dt.l)(this, Ud, !1)), xt.set(this, ((0, dt.l)(this, Gd), (0, dt.l)(this, xd, void 0))), this._useReflectionOverAlpha = ((0, dt.l)(this, hd), (0, dt.l)(this, Zd, !1)), ht.set(this, ((0, dt.l)(this, Pd), (0, dt.l)(this, ud, void 0))), this._disableLighting = ((0, dt.l)(this, gd), (0, dt.l)(this, Xd, !1)), Zt.set(this, ((0, dt.l)(this, Ed), (0, dt.l)(this, Fd, void 0))), this._useObjectSpaceNormalMap = ((0, dt.l)(this, yd), (0, dt.l)(this, Ld, !1)), Pt.set(this, ((0, dt.l)(this, kd), (0, dt.l)(this, fd, void 0))), this._useParallax = ((0, dt.l)(this, wd), (0, dt.l)(this, Ad, !1)), ut.set(this, ((0, dt.l)(this, tq), (0, dt.l)(this, jq, void 0))), this._useParallaxOcclusion = ((0, dt.l)(this, bq), (0, dt.l)(this, dq, !1)), gt.set(this, ((0, dt.l)(this, qq), (0, dt.l)(this, Kq, void 0))), this.parallaxScaleBias = ((0, dt.l)(this, Wq), (0, dt.l)(this, Dq, .05)), this._roughness = ((0, dt.l)(this, aq), (0, dt.l)(this, Qq, 0)), Xt.set(this, ((0, dt.l)(this, Cq), (0, dt.l)(this, Jq, void 0))), this.indexOfRefraction = ((0, dt.l)(this, Vq), (0, dt.l)(this, pq, .98)), this.invertRefractionY = ((0, dt.l)(this, Iq), (0, dt.l)(this, Tq, !0)), this.alphaCutOff = ((0, dt.l)(this, nq), (0, dt.l)(this, oq, .4)), this._useLightmapAsShadowmap = ((0, dt.l)(this, rq), (0, dt.l)(this, iq, !1)), Et.set(this, ((0, dt.l)(this, Rq), (0, dt.l)(this, zq, void 0))), this._diffuseFresnelParameters = ((0, dt.l)(this, lq), (0, dt.l)(this, Bq, void 0)), Ft.set(this, ((0, dt.l)(this, Yq), (0, dt.l)(this, Nq, void 0))), this._opacityFresnelParameters = ((0, dt.l)(this, vq), (0, dt.l)(this, Oq, void 0)), yt.set(this, ((0, dt.l)(this, Sq), (0, dt.l)(this, Mq, void 0))), this._reflectionFresnelParameters = ((0, dt.l)(this, Hq), (0, dt.l)(this, cq, void 0)), Lt.set(this, ((0, dt.l)(this, sq), (0, dt.l)(this, mq, void 0))), this._refractionFresnelParameters = ((0, dt.l)(this, eq), (0, dt.l)(this, Uq, void 0)), kt.set(this, ((0, dt.l)(this, Gq), (0, dt.l)(this, xq, void 0))), this._emissiveFresnelParameters = ((0, dt.l)(this, hq), (0, dt.l)(this, Zq, void 0)), ft.set(this, ((0, dt.l)(this, Pq), (0, dt.l)(this, uq, void 0))), this._useReflectionFresnelFromSpecular = ((0, dt.l)(this, gq), (0, dt.l)(this, Xq, !1)), wt.set(this, ((0, dt.l)(this, Eq), (0, dt.l)(this, Fq, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, dt.l)(this, yq), (0, dt.l)(this, Lq, !1)), At.set(this, ((0, dt.l)(this, kq), (0, dt.l)(this, fq, void 0))), this._maxSimultaneousLights = ((0, dt.l)(this, wq), (0, dt.l)(this, Aq, 4)), tj.set(this, ((0, dt.l)(this, tK), (0, dt.l)(this, jK, void 0))), this._invertNormalMapX = ((0, dt.l)(this, bK), (0, dt.l)(this, dK, !1)), jj.set(this, ((0, dt.l)(this, qK), (0, dt.l)(this, KK, void 0))), this._invertNormalMapY = ((0, dt.l)(this, WK), (0, dt.l)(this, DK, !1)), bj.set(this, ((0, dt.l)(this, aK), (0, dt.l)(this, QK, void 0))), this._twoSidedLighting = ((0, dt.l)(this, CK), (0, dt.l)(this, JK, !1)), dj.set(this, ((0, dt.l)(this, VK), (0, dt.l)(this, pK, void 0))), this._applyDecalMapAfterDetailMap = ((0, dt.l)(this, IK), (0, dt.l)(this, TK, !1)), qj.set(this, ((0, dt.l)(this, nK), (0, dt.l)(this, oK, void 0))), this._vertexPullingMetadata = ((0, dt.l)(this, rK), null), this._renderTargets = new Kt.g(16), this._globalAmbientColor = new Dt.b(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new rt.d(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new Ct.e, this.getRenderTargetTextures = () => (this._renderTargets.reset(), tt.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), tt.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(tt.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(tt.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === pt.e.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== pt.e.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(jt, bt) {
            let dt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const qt = bt._drawWrapper;
            if (qt.effect && this.isFrozen && qt._wasPreviouslyReady && qt._wasPreviouslyUsingInstances === dt) return !0;
            bt.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), bt.materialDefines = new st(this._eventInfo.defineNames));
            const Kt = this.Hx(),
              Wt = bt.materialDefines;
            if (this._isReadyForSubMesh(bt)) return !0;
            const Dt = Kt.HI();
            if (Wt._needNormals = (0, zt.Q)(Kt, jt, Wt, !0, this._maxSimultaneousLights, this._disableLighting), !(0, zt.e)(Kt, jt, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, zt.$)(Kt, Wt);
            const Jt = this.needAlphaBlendingForMesh(jt) && this.Hx().useOrderIndependentTransparency;
            if ((0, zt.db)(Kt, Wt, this.canRenderToMRT && !Jt), (0, zt.ab)(Kt, Wt, Jt), Yt.e.PrepareDefines(Dt.currentRenderPassId, jt, Wt), Wt._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Wt._needUVs = !1;
              for (let tt = 1; tt <= 6; ++tt) Wt["MAINUV" + tt] = !1;
              if (Kt.texturesEnabled) {
                if (Wt.DIFFUSEDIRECTUV = 0, Wt.BUMPDIRECTUV = 0, Wt.AMBIENTDIRECTUV = 0, Wt.OPACITYDIRECTUV = 0, Wt.EMISSIVEDIRECTUV = 0, Wt.SPECULARDIRECTUV = 0, Wt.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && tt.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, zt.U)(this._diffuseTexture, Wt, "DIFFUSE")
                } else Wt.DIFFUSE = !1;
                if (this._ambientTexture && tt.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, zt.U)(this._ambientTexture, Wt, "AMBIENT")
                } else Wt.AMBIENT = !1;
                if (this._opacityTexture && tt.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, zt.U)(this._opacityTexture, Wt, "OPACITY"), Wt.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else Wt.OPACITY = !1;
                if (this._reflectionTexture && tt.ReflectionTextureEnabled ? (Wt.ROUGHNESS = this._roughness > 0, Wt.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (Wt.ROUGHNESS = !1, Wt.REFLECTIONOVERALPHA = !1), !(0, zt.P)(Kt, this._reflectionTexture, Wt)) return !1;
                if (this._emissiveTexture && tt.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, zt.U)(this._emissiveTexture, Wt, "EMISSIVE")
                } else Wt.EMISSIVE = !1;
                if (this._lightmapTexture && tt.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, zt.U)(this._lightmapTexture, Wt, "LIGHTMAP"), Wt.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Wt.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else Wt.LIGHTMAP = !1;
                if (this._specularTexture && tt.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, zt.U)(this._specularTexture, Wt, "SPECULAR"), Wt.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else Wt.SPECULAR = !1;
                if (Kt.HI().getCaps().standardDerivatives && this._bumpTexture && tt.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, zt.U)(this._bumpTexture, Wt, "BUMP"), Wt.PARALLAX = this._useParallax, Wt.PARALLAX_RHS = Kt.useRightHandedSystem, Wt.PARALLAXOCCLUSION = this._useParallaxOcclusion, Wt.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else Wt.BUMP = !1, Wt.PARALLAX = !1, Wt.PARALLAX_RHS = !1, Wt.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && tt.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  Wt._needUVs = !0, Wt.REFRACTION = !0, Wt.REFRACTIONMAP_3D = this._refractionTexture.isCube, Wt.RGBDREFRACTION = this._refractionTexture.isRGBD, Wt.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else Wt.REFRACTION = !1;
                Wt.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else Wt.DIFFUSE = !1, Wt.AMBIENT = !1, Wt.OPACITY = !1, Wt.REFLECTION = !1, Wt.EMISSIVE = !1, Wt.LIGHTMAP = !1, Wt.BUMP = !1, Wt.REFRACTION = !1;
              Wt.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), Wt.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, Wt.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, Wt.SPECULAROVERALPHA = this._useSpecularOverAlpha, Wt.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Wt.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, Wt.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(jt), Wt.TEXTURE_REPETITION_MODE = Dt.version > 1 || Dt.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Wt, this._eventInfo.subMesh = bt, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Wt._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(Wt), Wt.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, Wt.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (Wt._areFresnelDirty && (tt.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (Wt.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, Wt.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, Wt.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, Wt.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, Wt.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, Wt.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, Wt._needNormals = !0, Wt.FRESNEL = !0) : Wt.FRESNEL = !1), Wt.AREALIGHTUSED || Wt.CLUSTLIGHT_BATCH)
              for (let tt = 0; tt < jt.lightSources.length; tt++)
                if (!jt.lightSources[tt]._isReady()) return !1;
            (0, zt.X)(jt, Kt, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(jt), Wt, this._applyDecalMapAfterDetailMap, this._useVertexPulling, bt.getRenderingMesh(), this._isVertexOutputInvariant), (0, zt.N)(Kt, Dt, this, Wt, dt, null, bt.getRenderingMesh().hasThinInstances), this._eventInfo.defines = Wt, this._eventInfo.mesh = jt, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, zt.L)(jt, Wt, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let pt = !1;
            if (Wt.isDirty) {
              const dt = Wt._areLightsDisposed;
              Wt.markAsProcessed();
              const qt = new ot.b;
              Wt.REFLECTION && qt.addFallback(0, "REFLECTION"), Wt.SPECULAR && qt.addFallback(0, "SPECULAR"), Wt.BUMP && qt.addFallback(0, "BUMP"), Wt.PARALLAX && qt.addFallback(1, "PARALLAX"), Wt.PARALLAX_RHS && qt.addFallback(1, "PARALLAX_RHS"), Wt.PARALLAXOCCLUSION && qt.addFallback(0, "PARALLAXOCCLUSION"), Wt.SPECULAROVERALPHA && qt.addFallback(0, "SPECULAROVERALPHA"), Wt.FOG && qt.addFallback(1, "FOG"), Wt.POINTSIZE && qt.addFallback(0, "POINTSIZE"), Wt.LOGARITHMICDEPTH && qt.addFallback(0, "LOGARITHMICDEPTH"), (0, zt.y)(Wt, qt, this._maxSimultaneousLights), Wt.SPECULARTERM && qt.addFallback(0, "SPECULARTERM"), Wt.DIFFUSEFRESNEL && qt.addFallback(1, "DIFFUSEFRESNEL"), Wt.OPACITYFRESNEL && qt.addFallback(2, "OPACITYFRESNEL"), Wt.REFLECTIONFRESNEL && qt.addFallback(3, "REFLECTIONFRESNEL"), Wt.EMISSIVEFRESNEL && qt.addFallback(4, "EMISSIVEFRESNEL"), Wt.FRESNEL && qt.addFallback(4, "FRESNEL"), Wt.MULTIVIEW && qt.addFallback(0, "MULTIVIEW");
              const Jt = [Qt.m.PositionKind];
              Wt.NORMAL && Jt.push(Qt.m.NormalKind), Wt.TANGENT && Jt.push(Qt.m.TangentKind);
              for (let tt = 1; tt <= 6; ++tt) Wt["UV" + tt] && Jt.push(`uv${1===tt?"":tt}`);
              Wt.VERTEXCOLOR && Jt.push(Qt.m.ColorKind), (0, zt.C)(Jt, jt, Wt, qt), (0, zt.G)(Jt, Wt), (0, zt.H)(Jt, jt, Wt), (0, zt.z)(Jt, jt, Wt);
              let It = "default";
              const Tt = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                nt = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, zt.gb)(Tt, nt, !1);
              const rt = ["Material", "Scene", "Mesh"],
                lt = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: Wt.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = qt, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = Wt, this._eventInfo.uniforms = Tt, this._eventInfo.attributes = Jt, this._eventInfo.samplers = nt, this._eventInfo.uniformBuffersNames = rt, this._eventInfo.customCode = void 0, this._eventInfo.mesh = jt, this._eventInfo.indexParameters = lt, this._callbackPluginEventGeneric(128, this._eventInfo), Yt.e.AddUniformsAndSamplers(Tt, nt), Ct.e.AddUniforms(Tt), Ct.e.AddSamplers(nt), Vt.e && (Vt.e.PrepareUniforms(Tt, Wt), Vt.e.PrepareSamplers(nt, Wt)), (0, zt.hb)({
                  uniformsNames: Tt,
                  uniformBuffersNames: rt,
                  samplers: nt,
                  defines: Wt,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, it.d)(Tt), this._useVertexPulling) {
                const tt = bt.getRenderingMesh(),
                  jt = tt?.geometry;
                jt && (this._vertexPullingMetadata = (0, Rt.d)(jt), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((tt, jt) => {
                  Tt.push(`vp_${jt}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const Bt = {};
              this.customShaderNameResolve && (It = this.customShaderNameResolve(It, Tt, rt, nt, Wt, Jt, Bt));
              const Nt = Wt.toString(),
                vt = bt.effect,
                Ot = Kt.HI().createEffect(It, {
                  attributes: Jt,
                  uniformsNames: Tt,
                  uniformBuffersNames: rt,
                  samplers: nt,
                  defines: Nt,
                  fallbacks: qt,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: lt,
                  processFinalCode: Bt.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: Wt.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: tt._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, Dt);
              if (this._eventInfo.customCode = void 0, Ot)
                if (this._onEffectCreatedObservable && (Ht.effect = Ot, Ht.subMesh = bt, this._onEffectCreatedObservable.notifyObservers(Ht)), this.allowShaderHotSwapping && vt && !Ot.isReady()) {
                  if (Wt.markAsUnprocessed(), pt = this.isFrozen, dt) return Wt._areLightsDisposed = !0, !1
                } else Kt.resetCachedMaterial(), bt.setEffect(Ot, Wt, this._materialContext)
            }
            return !(!bt.effect || !bt.effect.isReady()) && (Wt._renderId = Kt.getRenderId(), qt._wasPreviouslyReady = !pt, qt._wasPreviouslyUsingInstances = dt, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const tt = this._uniformBuffer;
            tt.addUniform("diffuseLeftColor", 4), tt.addUniform("diffuseRightColor", 4), tt.addUniform("opacityParts", 4), tt.addUniform("reflectionLeftColor", 4), tt.addUniform("reflectionRightColor", 4), tt.addUniform("refractionLeftColor", 4), tt.addUniform("refractionRightColor", 4), tt.addUniform("emissiveLeftColor", 4), tt.addUniform("emissiveRightColor", 4), tt.addUniform("vDiffuseInfos", 2), tt.addUniform("vAmbientInfos", 2), tt.addUniform("vOpacityInfos", 2), tt.addUniform("vEmissiveInfos", 2), tt.addUniform("vLightmapInfos", 2), tt.addUniform("vSpecularInfos", 2), tt.addUniform("vBumpInfos", 3), tt.addUniform("diffuseMatrix", 16), tt.addUniform("ambientMatrix", 16), tt.addUniform("opacityMatrix", 16), tt.addUniform("emissiveMatrix", 16), tt.addUniform("lightmapMatrix", 16), tt.addUniform("specularMatrix", 16), tt.addUniform("bumpMatrix", 16), tt.addUniform("vTangentSpaceParams", 2), tt.addUniform("pointSize", 1), tt.addUniform("alphaCutOff", 1), tt.addUniform("refractionMatrix", 16), tt.addUniform("vRefractionInfos", 4), tt.addUniform("vRefractionPosition", 3), tt.addUniform("vRefractionSize", 3), tt.addUniform("vSpecularColor", 4), tt.addUniform("vEmissiveColor", 3), tt.addUniform("vDiffuseColor", 4), tt.addUniform("vAmbientColor", 3), tt.addUniform("cameraInfo", 4), tt.addUniform("vTextureRepetitionHexTilingParams", 4), (0, zt.fb)(tt, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(jt, bt, dt) {
            const qt = this.Hx(),
              Kt = dt.materialDefines;
            if (!Kt) return;
            const Qt = dt.effect;
            if (!Qt) return;
            this._activeEffect = Qt, bt.getMeshUniformBuffer().bindToEffect(Qt, "Mesh"), bt.transferToEffect(jt), this._uniformBuffer.bindToEffect(Qt, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, qt, bt, jt, this.isFrozen), Yt.e.Bind(qt.HI().currentRenderPassId, this._activeEffect, bt, jt, this);
            const Ct = qt.activeCamera;
            Ct ? this._uniformBuffer.updateFloat4("cameraInfo", Ct.minZ, Ct.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Jt = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Jt[0], Jt[1], Jt[2], Jt[3]), this._eventInfo.subMesh = dt, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Kt.OBJECTSPACE_NORMALMAP && (jt.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Vt = this._mustRebind(qt, Qt, dt, bt.visibility),
              pt = qt.HI()._features.needToAlwaysBindUniformBuffers;
            (0, zt.g)(bt, Qt), this._vertexPullingMetadata && (0, Rt.b)(Qt, this._vertexPullingMetadata);
            const It = this._uniformBuffer;
            if (Vt) {
              if (this.bindViewProjection(Qt), !It.useUbo || !this.isFrozen || !It.isSync || dt._drawWrapper._forceRebindOnNextCall) {
                if (tt.FresnelEnabled && Kt.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (It.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), It.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const tt = Dt.i.Color3[0];
                    tt.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), It.updateColor4("opacityParts", tt, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (It.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), It.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (It.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), It.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (It.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), It.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (Kt.ALPHATEST && It.updateFloat("alphaCutOff", this.alphaCutOff), qt.texturesEnabled && (this._diffuseTexture && tt.DiffuseTextureEnabled && (It.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, zt.x)(this._diffuseTexture, It, "diffuse")), this._ambientTexture && tt.AmbientTextureEnabled && (It.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, zt.x)(this._ambientTexture, It, "ambient")), this._opacityTexture && tt.OpacityTextureEnabled && (It.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, zt.x)(this._opacityTexture, It, "opacity")), (0, zt.l)(qt, Kt, It, Dt.b.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && tt.ReflectionTextureEnabled || It.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && tt.EmissiveTextureEnabled && (It.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, zt.x)(this._emissiveTexture, It, "emissive")), this._lightmapTexture && tt.LightmapTextureEnabled && (It.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, zt.x)(this._lightmapTexture, It, "lightmap")), this._specularTexture && tt.SpecularTextureEnabled && (It.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, zt.x)(this._specularTexture, It, "specular")), this._bumpTexture && qt.HI().getCaps().standardDerivatives && tt.BumpTextureEnabled && (It.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, zt.x)(this._bumpTexture, It, "bump"), qt._mirroredCameraPosition ? It.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : It.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && tt.RefractionTextureEnabled)) {
                  let tt = 1;
                  if (this._refractionTexture.isCube || (It.ajt("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (tt = this._refractionTexture.depth)), It.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, tt, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const tt = this._refractionTexture;
                    It.updateVector3("vRefractionPosition", tt.boundingBoxPosition), It.updateVector3("vRefractionSize", tt.boundingBoxSize)
                  }
                }
                this.pointsCloud && It.updateFloat("pointSize", this.pointSize), It.updateColor4("vSpecularColor", this.specularColor, this.specularPower), It.updateColor3("vEmissiveColor", tt.EmissiveTextureEnabled ? this.emissiveColor : Dt.b.BlackReadOnly), It.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), qt.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), It.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              qt.texturesEnabled && (this._diffuseTexture && tt.DiffuseTextureEnabled && Qt.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && tt.AmbientTextureEnabled && Qt.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && tt.OpacityTextureEnabled && Qt.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && tt.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? Qt.setTexture("reflectionCubeSampler", this._reflectionTexture) : Qt.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && tt.EmissiveTextureEnabled && Qt.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && tt.LightmapTextureEnabled && Qt.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && tt.SpecularTextureEnabled && Qt.setTexture("specularSampler", this._specularTexture), this._bumpTexture && qt.HI().getCaps().standardDerivatives && tt.BumpTextureEnabled && Qt.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && tt.RefractionTextureEnabled && (this._refractionTexture.isCube ? Qt.setTexture("refractionCubeSampler", this._refractionTexture) : Qt.setTexture("refraction2DSampler", this._refractionTexture))), this.Hx().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(bt) && this.Hx().depthPeelingRenderer.bind(Qt), this._eventInfo.subMesh = dt, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, it.g)(Qt, this, qt), this.bindEyePosition(Qt)
            } else pt && (this._needToBindSceneUbo = !0);
            !Vt && this.isFrozen && !pt || !qt.lightsEnabled || this._disableLighting || (0, zt.r)(qt, bt, Qt, Kt, this._maxSimultaneousLights), !Vt && this.isFrozen || ((qt.fogEnabled && bt.applyFog && qt.fogMode !== Wt.f.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || bt.receiveShadows || Kt.PREPASS || Kt.CLUSTLIGHT_BATCH) && this.bindView(Qt), (0, zt.k)(qt, bt, Qt), Kt.NUM_MORPH_INFLUENCERS && (0, zt.u)(bt, Qt), Kt.BAKED_VERTEX_ANIMATION_TEXTURE && bt.bakedVertexAnimationManager?.bind(Qt, Kt.INSTANCES), this.useLogarithmicDepth && (0, zt.s)(Kt, Qt, qt), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(bt, this._activeEffect, dt), It.update()
          }
          _canBindRunFollower(jt, bt, dt, qt, Kt) {
            const Wt = jt.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === tt.prototype.isReadyForSubMesh && this.bindForSubMesh === tt.prototype.bindForSubMesh && this._mustRebind === Tt.c.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !bt._features.needToAlwaysBindUniformBuffers && !(Wt && Wt.enabled && Wt.currentRTisSceneRT) && !Yt.e._Configurations[bt.currentRenderPassId] && !qt.materialDefines?.OBJECTSPACE_NORMALMAP && !dt.skeleton && !Kt._bonesComputationForcedToCPU
          }
          _bindRunFollower(tt, jt, bt, dt) {
            this._activeEffect = dt, jt.getMeshUniformBuffer().bindToEffect(dt, "Mesh"), jt.transferToEffect(tt);
            const qt = this._uniformBuffer;
            qt.bindToEffect(dt, "Material");
            const Kt = this._scene.activeCamera;
            Kt ? qt.updateFloat4("cameraInfo", Kt.minZ, Kt.maxZ, 0, 0) : qt.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Wt = this.textureRepetitionHexTilingParams;
            qt.updateFloat4("vTextureRepetitionHexTilingParams", Wt[0], Wt[1], Wt[2], Wt[3]), this._afterBind(jt, dt, bt), qt.update()
          }
          getAnimatables() {
            const tt = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && tt.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && tt.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && tt.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && tt.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && tt.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && tt.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && tt.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && tt.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && tt.push(this._refractionTexture), tt
          }
          getActiveTextures() {
            const tt = super.getActiveTextures();
            return this._diffuseTexture && tt.push(this._diffuseTexture), this._ambientTexture && tt.push(this._ambientTexture), this._opacityTexture && tt.push(this._opacityTexture), this._reflectionTexture && tt.push(this._reflectionTexture), this._emissiveTexture && tt.push(this._emissiveTexture), this._specularTexture && tt.push(this._specularTexture), this._bumpTexture && tt.push(this._bumpTexture), this._lightmapTexture && tt.push(this._lightmapTexture), this._refractionTexture && tt.push(this._refractionTexture), tt
          }
          hasTexture(tt) {
            return !!super.hasTexture(tt) || (this._diffuseTexture === tt || (this._ambientTexture === tt || (this._opacityTexture === tt || (this._reflectionTexture === tt || (this._emissiveTexture === tt || (this._specularTexture === tt || (this._bumpTexture === tt || (this._lightmapTexture === tt || this._refractionTexture === tt))))))))
          }
          dispose(tt, jt) {
            jt && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(tt, jt)
          }
          clone(jt) {
            let bt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const qt = lt.e.Clone((() => new tt(jt, this.Hx())), this, {
              cloneTexturesOnlyOnce: bt
            });
            return qt.name = jt, qt.id = jt, this.stencil.copyTo(qt.stencil), this._clonePlugins(qt, dt), qt
          }
          static Parse(jt, bt, dt) {
            const qt = lt.e.Parse((() => new tt(jt.name, bt)), jt, bt, dt);
            return jt.stencil && qt.stencil.parse(jt.stencil, bt, dt), pt.e._ParsePlugins(jt, qt, bt, dt), qt
          }
          static get DiffuseTextureEnabled() {
            return nt.c.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(tt) {
            nt.c.DiffuseTextureEnabled = tt
          }
          static get DetailTextureEnabled() {
            return nt.c.DetailTextureEnabled
          }
          static set DetailTextureEnabled(tt) {
            nt.c.DetailTextureEnabled = tt
          }
          static get AmbientTextureEnabled() {
            return nt.c.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(tt) {
            nt.c.AmbientTextureEnabled = tt
          }
          static get OpacityTextureEnabled() {
            return nt.c.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(tt) {
            nt.c.OpacityTextureEnabled = tt
          }
          static get ReflectionTextureEnabled() {
            return nt.c.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(tt) {
            nt.c.ReflectionTextureEnabled = tt
          }
          static get EmissiveTextureEnabled() {
            return nt.c.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(tt) {
            nt.c.EmissiveTextureEnabled = tt
          }
          static get SpecularTextureEnabled() {
            return nt.c.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(tt) {
            nt.c.SpecularTextureEnabled = tt
          }
          static get BumpTextureEnabled() {
            return nt.c.BumpTextureEnabled
          }
          static set BumpTextureEnabled(tt) {
            nt.c.BumpTextureEnabled = tt
          }
          static get LightmapTextureEnabled() {
            return nt.c.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(tt) {
            nt.c.LightmapTextureEnabled = tt
          }
          static get RefractionTextureEnabled() {
            return nt.c.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(tt) {
            nt.c.RefractionTextureEnabled = tt
          }
          static get ColorGradingTextureEnabled() {
            return nt.c.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(tt) {
            nt.c.ColorGradingTextureEnabled = tt
          }
          static get FresnelEnabled() {
            return nt.c.FresnelEnabled
          }
          static set FresnelEnabled(tt) {
            nt.c.FresnelEnabled = tt
          }
        }, jt = new WeakMap, Jt = new WeakMap, It = new WeakMap, Nt = new WeakMap, vt = new WeakMap, Ot = new WeakMap, St = new WeakMap, Mt = new WeakMap, ct = new WeakMap, et = new WeakMap, Ut = new WeakMap, Gt = new WeakMap, xt = new WeakMap, ht = new WeakMap, Zt = new WeakMap, Pt = new WeakMap, ut = new WeakMap, gt = new WeakMap, Xt = new WeakMap, Et = new WeakMap, Ft = new WeakMap, yt = new WeakMap, Lt = new WeakMap, kt = new WeakMap, ft = new WeakMap, wt = new WeakMap, At = new WeakMap, tj = new WeakMap, jj = new WeakMap, bj = new WeakMap, dj = new WeakMap, qj = new WeakMap, (() => {
          const jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(vb[Symbol.metadata] ?? null) : void 0;
          Kj = [(0, qt.D)("diffuseTexture")], Wj = [(0, qt.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], Dj = [(0, qt.D)("ambientTexture")], aj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], Qj = [(0, qt.D)("opacityTexture")], Cj = [(0, qt.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], Jj = [(0, qt.D)("reflectionTexture")], Vj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], pj = [(0, qt.D)("emissiveTexture")], Ij = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], Tj = [(0, qt.D)("specularTexture")], nj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], oj = [(0, qt.D)("bumpTexture")], rj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], ij = [(0, qt.D)("lightmapTexture")], Rj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], zj = [(0, qt.D)("refractionTexture")], lj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], Bj = [(0, qt.n)("ambient")], Yj = [(0, qt.n)("diffuse")], Nj = [(0, qt.n)("specular")], vj = [(0, qt.n)("emissive")], Oj = [(0, qt.J)()], Sj = [(0, qt.J)("useAlphaFromDiffuseTexture")], Mj = [() => ({
            init(tt) {
              return void 0 === tt && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = tt), tt
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(tt) {
              this._useAlphaFromDiffuseTexture = tt
            }
          })], Hj = [(0, qt.J)("useEmissiveAsIllumination")], cj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], sj = [(0, qt.J)("linkEmissiveWithDiffuse")], mj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], ej = [(0, qt.J)("useSpecularOverAlpha")], Uj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], Gj = [(0, qt.J)("useReflectionOverAlpha")], xj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], hj = [(0, qt.J)("disableLighting")], Zj = [(0, qt.f)("_markAllSubMeshesAsLightsDirty")], Pj = [(0, qt.J)("useObjectSpaceNormalMap")], uj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], gj = [(0, qt.J)("useParallax")], Xj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], Ej = [(0, qt.J)("useParallaxOcclusion")], Fj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], yj = [(0, qt.J)()], Lj = [(0, qt.J)("roughness")], kj = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], fj = [(0, qt.J)()], wj = [(0, qt.J)()], Aj = [(0, qt.J)()], tb = [(0, qt.J)("useLightmapAsShadowmap")], jb = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], bb = [(0, qt.q)("diffuseFresnelParameters")], db = [(0, qt.f)("_markAllSubMeshesAsFresnelDirty")], qb = [(0, qt.q)("opacityFresnelParameters")], Kb = [(0, qt.f)("_markAllSubMeshesAsFresnelAndMiscDirty")], Wb = [(0, qt.q)("reflectionFresnelParameters")], Db = [(0, qt.f)("_markAllSubMeshesAsFresnelDirty")], ab = [(0, qt.q)("refractionFresnelParameters")], Qb = [(0, qt.f)("_markAllSubMeshesAsFresnelDirty")], Cb = [(0, qt.q)("emissiveFresnelParameters")], Jb = [(0, qt.f)("_markAllSubMeshesAsFresnelDirty")], Vb = [(0, qt.J)("useReflectionFresnelFromSpecular")], pb = [(0, qt.f)("_markAllSubMeshesAsFresnelDirty")], Ib = [(0, qt.J)("useGlossinessFromSpecularMapAlpha")], Tb = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], nb = [(0, qt.J)("maxSimultaneousLights")], ob = [(0, qt.f)("_markAllSubMeshesAsLightsDirty")], rb = [(0, qt.J)("invertNormalMapX")], ib = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], Rb = [(0, qt.J)("invertNormalMapY")], zb = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], lb = [(0, qt.J)("twoSidedLighting")], Bb = [(0, qt.f)("_markAllSubMeshesAsTexturesDirty")], Yb = [(0, qt.J)("applyDecalMapAfterDetailMap")], Nb = [(0, qt.f)("_markAllSubMeshesAsMiscDirty")], (0, dt.i)(tt, null, Wj, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "diffuseTexture" in tt,
              get: tt => tt.diffuseTexture,
              set: (tt, jt) => {
                tt.diffuseTexture = jt
              }
            },
            metadata: jt
          }, Mb, Hb), (0, dt.i)(tt, null, aj, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "ambientTexture" in tt,
              get: tt => tt.ambientTexture,
              set: (tt, jt) => {
                tt.ambientTexture = jt
              }
            },
            metadata: jt
          }, mb, eb), (0, dt.i)(tt, null, Cj, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "opacityTexture" in tt,
              get: tt => tt.opacityTexture,
              set: (tt, jt) => {
                tt.opacityTexture = jt
              }
            },
            metadata: jt
          }, xb, hb), (0, dt.i)(tt, null, Vj, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "reflectionTexture" in tt,
              get: tt => tt.reflectionTexture,
              set: (tt, jt) => {
                tt.reflectionTexture = jt
              }
            },
            metadata: jt
          }, ub, gb), (0, dt.i)(tt, null, Ij, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "emissiveTexture" in tt,
              get: tt => tt.emissiveTexture,
              set: (tt, jt) => {
                tt.emissiveTexture = jt
              }
            },
            metadata: jt
          }, Fb, yb), (0, dt.i)(tt, null, nj, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularTexture" in tt,
              get: tt => tt.specularTexture,
              set: (tt, jt) => {
                tt.specularTexture = jt
              }
            },
            metadata: jt
          }, fb, wb), (0, dt.i)(tt, null, rj, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "bumpTexture" in tt,
              get: tt => tt.bumpTexture,
              set: (tt, jt) => {
                tt.bumpTexture = jt
              }
            },
            metadata: jt
          }, jd, bd), (0, dt.i)(tt, null, Rj, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "lightmapTexture" in tt,
              get: tt => tt.lightmapTexture,
              set: (tt, jt) => {
                tt.lightmapTexture = jt
              }
            },
            metadata: jt
          }, Kd, Wd), (0, dt.i)(tt, null, lj, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "refractionTexture" in tt,
              get: tt => tt.refractionTexture,
              set: (tt, jt) => {
                tt.refractionTexture = jt
              }
            },
            metadata: jt
          }, Cd, Jd), (0, dt.i)(tt, null, Mj, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "useAlphaFromDiffuseTexture" in tt,
              get: tt => tt.useAlphaFromDiffuseTexture,
              set: (tt, jt) => {
                tt.useAlphaFromDiffuseTexture = jt
              }
            },
            metadata: jt
          }, Nd, vd), (0, dt.i)(tt, null, cj, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: tt => "useEmissiveAsIllumination" in tt,
              get: tt => tt.useEmissiveAsIllumination,
              set: (tt, jt) => {
                tt.useEmissiveAsIllumination = jt
              }
            },
            metadata: jt
          }, Md, Hd), (0, dt.i)(tt, null, mj, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: tt => "linkEmissiveWithDiffuse" in tt,
              get: tt => tt.linkEmissiveWithDiffuse,
              set: (tt, jt) => {
                tt.linkEmissiveWithDiffuse = jt
              }
            },
            metadata: jt
          }, md, ed), (0, dt.i)(tt, null, Uj, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "useSpecularOverAlpha" in tt,
              get: tt => tt.useSpecularOverAlpha,
              set: (tt, jt) => {
                tt.useSpecularOverAlpha = jt
              }
            },
            metadata: jt
          }, xd, hd), (0, dt.i)(tt, null, xj, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "useReflectionOverAlpha" in tt,
              get: tt => tt.useReflectionOverAlpha,
              set: (tt, jt) => {
                tt.useReflectionOverAlpha = jt
              }
            },
            metadata: jt
          }, ud, gd), (0, dt.i)(tt, null, Zj, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: tt => "disableLighting" in tt,
              get: tt => tt.disableLighting,
              set: (tt, jt) => {
                tt.disableLighting = jt
              }
            },
            metadata: jt
          }, Fd, yd), (0, dt.i)(tt, null, uj, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: tt => "useObjectSpaceNormalMap" in tt,
              get: tt => tt.useObjectSpaceNormalMap,
              set: (tt, jt) => {
                tt.useObjectSpaceNormalMap = jt
              }
            },
            metadata: jt
          }, fd, wd), (0, dt.i)(tt, null, Xj, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: tt => "useParallax" in tt,
              get: tt => tt.useParallax,
              set: (tt, jt) => {
                tt.useParallax = jt
              }
            },
            metadata: jt
          }, jq, bq), (0, dt.i)(tt, null, Fj, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: tt => "useParallaxOcclusion" in tt,
              get: tt => tt.useParallaxOcclusion,
              set: (tt, jt) => {
                tt.useParallaxOcclusion = jt
              }
            },
            metadata: jt
          }, Kq, Wq), (0, dt.i)(tt, null, kj, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: tt => "roughness" in tt,
              get: tt => tt.roughness,
              set: (tt, jt) => {
                tt.roughness = jt
              }
            },
            metadata: jt
          }, Jq, Vq), (0, dt.i)(tt, null, jb, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: tt => "useLightmapAsShadowmap" in tt,
              get: tt => tt.useLightmapAsShadowmap,
              set: (tt, jt) => {
                tt.useLightmapAsShadowmap = jt
              }
            },
            metadata: jt
          }, zq, lq), (0, dt.i)(tt, null, db, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "diffuseFresnelParameters" in tt,
              get: tt => tt.diffuseFresnelParameters,
              set: (tt, jt) => {
                tt.diffuseFresnelParameters = jt
              }
            },
            metadata: jt
          }, Nq, vq), (0, dt.i)(tt, null, Kb, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "opacityFresnelParameters" in tt,
              get: tt => tt.opacityFresnelParameters,
              set: (tt, jt) => {
                tt.opacityFresnelParameters = jt
              }
            },
            metadata: jt
          }, Mq, Hq), (0, dt.i)(tt, null, Db, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "reflectionFresnelParameters" in tt,
              get: tt => tt.reflectionFresnelParameters,
              set: (tt, jt) => {
                tt.reflectionFresnelParameters = jt
              }
            },
            metadata: jt
          }, mq, eq), (0, dt.i)(tt, null, Qb, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "refractionFresnelParameters" in tt,
              get: tt => tt.refractionFresnelParameters,
              set: (tt, jt) => {
                tt.refractionFresnelParameters = jt
              }
            },
            metadata: jt
          }, xq, hq), (0, dt.i)(tt, null, Jb, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "emissiveFresnelParameters" in tt,
              get: tt => tt.emissiveFresnelParameters,
              set: (tt, jt) => {
                tt.emissiveFresnelParameters = jt
              }
            },
            metadata: jt
          }, uq, gq), (0, dt.i)(tt, null, pb, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: tt => "useReflectionFresnelFromSpecular" in tt,
              get: tt => tt.useReflectionFresnelFromSpecular,
              set: (tt, jt) => {
                tt.useReflectionFresnelFromSpecular = jt
              }
            },
            metadata: jt
          }, Fq, yq), (0, dt.i)(tt, null, Tb, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "useGlossinessFromSpecularMapAlpha" in tt,
              get: tt => tt.useGlossinessFromSpecularMapAlpha,
              set: (tt, jt) => {
                tt.useGlossinessFromSpecularMapAlpha = jt
              }
            },
            metadata: jt
          }, fq, wq), (0, dt.i)(tt, null, ob, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: tt => "maxSimultaneousLights" in tt,
              get: tt => tt.maxSimultaneousLights,
              set: (tt, jt) => {
                tt.maxSimultaneousLights = jt
              }
            },
            metadata: jt
          }, jK, bK), (0, dt.i)(tt, null, ib, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: tt => "invertNormalMapX" in tt,
              get: tt => tt.invertNormalMapX,
              set: (tt, jt) => {
                tt.invertNormalMapX = jt
              }
            },
            metadata: jt
          }, KK, WK), (0, dt.i)(tt, null, zb, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: tt => "invertNormalMapY" in tt,
              get: tt => tt.invertNormalMapY,
              set: (tt, jt) => {
                tt.invertNormalMapY = jt
              }
            },
            metadata: jt
          }, QK, CK), (0, dt.i)(tt, null, Bb, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: tt => "twoSidedLighting" in tt,
              get: tt => tt.twoSidedLighting,
              set: (tt, jt) => {
                tt.twoSidedLighting = jt
              }
            },
            metadata: jt
          }, pK, IK), (0, dt.i)(tt, null, Nb, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: tt => "applyDecalMapAfterDetailMap" in tt,
              get: tt => tt.applyDecalMapAfterDetailMap,
              set: (tt, jt) => {
                tt.applyDecalMapAfterDetailMap = jt
              }
            },
            metadata: jt
          }, oK, rK), (0, dt.i)(null, null, Kj, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_diffuseTexture" in tt,
              get: tt => tt._diffuseTexture,
              set: (tt, jt) => {
                tt._diffuseTexture = jt
              }
            },
            metadata: jt
          }, Ob, Sb), (0, dt.i)(null, null, Dj, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_ambientTexture" in tt,
              get: tt => tt._ambientTexture,
              set: (tt, jt) => {
                tt._ambientTexture = jt
              }
            },
            metadata: jt
          }, cb, sb), (0, dt.i)(null, null, Qj, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_opacityTexture" in tt,
              get: tt => tt._opacityTexture,
              set: (tt, jt) => {
                tt._opacityTexture = jt
              }
            },
            metadata: jt
          }, Ub, Gb), (0, dt.i)(null, null, Jj, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_reflectionTexture" in tt,
              get: tt => tt._reflectionTexture,
              set: (tt, jt) => {
                tt._reflectionTexture = jt
              }
            },
            metadata: jt
          }, Zb, Pb), (0, dt.i)(null, null, pj, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_emissiveTexture" in tt,
              get: tt => tt._emissiveTexture,
              set: (tt, jt) => {
                tt._emissiveTexture = jt
              }
            },
            metadata: jt
          }, Xb, Eb), (0, dt.i)(null, null, Tj, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_specularTexture" in tt,
              get: tt => tt._specularTexture,
              set: (tt, jt) => {
                tt._specularTexture = jt
              }
            },
            metadata: jt
          }, Lb, kb), (0, dt.i)(null, null, oj, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_bumpTexture" in tt,
              get: tt => tt._bumpTexture,
              set: (tt, jt) => {
                tt._bumpTexture = jt
              }
            },
            metadata: jt
          }, Ab, td), (0, dt.i)(null, null, ij, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_lightmapTexture" in tt,
              get: tt => tt._lightmapTexture,
              set: (tt, jt) => {
                tt._lightmapTexture = jt
              }
            },
            metadata: jt
          }, dd, qd), (0, dt.i)(null, null, zj, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_refractionTexture" in tt,
              get: tt => tt._refractionTexture,
              set: (tt, jt) => {
                tt._refractionTexture = jt
              }
            },
            metadata: jt
          }, Dd, Qd), (0, dt.i)(null, null, Bj, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "ambientColor" in tt,
              get: tt => tt.ambientColor,
              set: (tt, jt) => {
                tt.ambientColor = jt
              }
            },
            metadata: jt
          }, Vd, pd), (0, dt.i)(null, null, Yj, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "diffuseColor" in tt,
              get: tt => tt.diffuseColor,
              set: (tt, jt) => {
                tt.diffuseColor = jt
              }
            },
            metadata: jt
          }, Id, Td), (0, dt.i)(null, null, Nj, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularColor" in tt,
              get: tt => tt.specularColor,
              set: (tt, jt) => {
                tt.specularColor = jt
              }
            },
            metadata: jt
          }, nd, od), (0, dt.i)(null, null, vj, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "emissiveColor" in tt,
              get: tt => tt.emissiveColor,
              set: (tt, jt) => {
                tt.emissiveColor = jt
              }
            },
            metadata: jt
          }, rd, Rd), (0, dt.i)(null, null, Oj, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularPower" in tt,
              get: tt => tt.specularPower,
              set: (tt, jt) => {
                tt.specularPower = jt
              }
            },
            metadata: jt
          }, zd, ld), (0, dt.i)(null, null, Sj, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useAlphaFromDiffuseTexture" in tt,
              get: tt => tt._useAlphaFromDiffuseTexture,
              set: (tt, jt) => {
                tt._useAlphaFromDiffuseTexture = jt
              }
            },
            metadata: jt
          }, Bd, Yd), (0, dt.i)(null, null, Hj, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useEmissiveAsIllumination" in tt,
              get: tt => tt._useEmissiveAsIllumination,
              set: (tt, jt) => {
                tt._useEmissiveAsIllumination = jt
              }
            },
            metadata: jt
          }, Od, Sd), (0, dt.i)(null, null, sj, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: tt => "_linkEmissiveWithDiffuse" in tt,
              get: tt => tt._linkEmissiveWithDiffuse,
              set: (tt, jt) => {
                tt._linkEmissiveWithDiffuse = jt
              }
            },
            metadata: jt
          }, cd, sd), (0, dt.i)(null, null, ej, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useSpecularOverAlpha" in tt,
              get: tt => tt._useSpecularOverAlpha,
              set: (tt, jt) => {
                tt._useSpecularOverAlpha = jt
              }
            },
            metadata: jt
          }, Ud, Gd), (0, dt.i)(null, null, Gj, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useReflectionOverAlpha" in tt,
              get: tt => tt._useReflectionOverAlpha,
              set: (tt, jt) => {
                tt._useReflectionOverAlpha = jt
              }
            },
            metadata: jt
          }, Zd, Pd), (0, dt.i)(null, null, hj, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: tt => "_disableLighting" in tt,
              get: tt => tt._disableLighting,
              set: (tt, jt) => {
                tt._disableLighting = jt
              }
            },
            metadata: jt
          }, Xd, Ed), (0, dt.i)(null, null, Pj, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useObjectSpaceNormalMap" in tt,
              get: tt => tt._useObjectSpaceNormalMap,
              set: (tt, jt) => {
                tt._useObjectSpaceNormalMap = jt
              }
            },
            metadata: jt
          }, Ld, kd), (0, dt.i)(null, null, gj, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useParallax" in tt,
              get: tt => tt._useParallax,
              set: (tt, jt) => {
                tt._useParallax = jt
              }
            },
            metadata: jt
          }, Ad, tq), (0, dt.i)(null, null, Ej, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useParallaxOcclusion" in tt,
              get: tt => tt._useParallaxOcclusion,
              set: (tt, jt) => {
                tt._useParallaxOcclusion = jt
              }
            },
            metadata: jt
          }, dq, qq), (0, dt.i)(null, null, yj, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: tt => "parallaxScaleBias" in tt,
              get: tt => tt.parallaxScaleBias,
              set: (tt, jt) => {
                tt.parallaxScaleBias = jt
              }
            },
            metadata: jt
          }, Dq, aq), (0, dt.i)(null, null, Lj, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: tt => "_roughness" in tt,
              get: tt => tt._roughness,
              set: (tt, jt) => {
                tt._roughness = jt
              }
            },
            metadata: jt
          }, Qq, Cq), (0, dt.i)(null, null, fj, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: tt => "indexOfRefraction" in tt,
              get: tt => tt.indexOfRefraction,
              set: (tt, jt) => {
                tt.indexOfRefraction = jt
              }
            },
            metadata: jt
          }, pq, Iq), (0, dt.i)(null, null, wj, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: tt => "invertRefractionY" in tt,
              get: tt => tt.invertRefractionY,
              set: (tt, jt) => {
                tt.invertRefractionY = jt
              }
            },
            metadata: jt
          }, Tq, nq), (0, dt.i)(null, null, Aj, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: tt => "alphaCutOff" in tt,
              get: tt => tt.alphaCutOff,
              set: (tt, jt) => {
                tt.alphaCutOff = jt
              }
            },
            metadata: jt
          }, oq, rq), (0, dt.i)(null, null, tb, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useLightmapAsShadowmap" in tt,
              get: tt => tt._useLightmapAsShadowmap,
              set: (tt, jt) => {
                tt._useLightmapAsShadowmap = jt
              }
            },
            metadata: jt
          }, iq, Rq), (0, dt.i)(null, null, bb, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "_diffuseFresnelParameters" in tt,
              get: tt => tt._diffuseFresnelParameters,
              set: (tt, jt) => {
                tt._diffuseFresnelParameters = jt
              }
            },
            metadata: jt
          }, Bq, Yq), (0, dt.i)(null, null, qb, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "_opacityFresnelParameters" in tt,
              get: tt => tt._opacityFresnelParameters,
              set: (tt, jt) => {
                tt._opacityFresnelParameters = jt
              }
            },
            metadata: jt
          }, Oq, Sq), (0, dt.i)(null, null, Wb, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "_reflectionFresnelParameters" in tt,
              get: tt => tt._reflectionFresnelParameters,
              set: (tt, jt) => {
                tt._reflectionFresnelParameters = jt
              }
            },
            metadata: jt
          }, cq, sq), (0, dt.i)(null, null, ab, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "_refractionFresnelParameters" in tt,
              get: tt => tt._refractionFresnelParameters,
              set: (tt, jt) => {
                tt._refractionFresnelParameters = jt
              }
            },
            metadata: jt
          }, Uq, Gq), (0, dt.i)(null, null, Cb, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: tt => "_emissiveFresnelParameters" in tt,
              get: tt => tt._emissiveFresnelParameters,
              set: (tt, jt) => {
                tt._emissiveFresnelParameters = jt
              }
            },
            metadata: jt
          }, Zq, Pq), (0, dt.i)(null, null, Vb, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useReflectionFresnelFromSpecular" in tt,
              get: tt => tt._useReflectionFresnelFromSpecular,
              set: (tt, jt) => {
                tt._useReflectionFresnelFromSpecular = jt
              }
            },
            metadata: jt
          }, Xq, Eq), (0, dt.i)(null, null, Ib, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "_useGlossinessFromSpecularMapAlpha" in tt,
              get: tt => tt._useGlossinessFromSpecularMapAlpha,
              set: (tt, jt) => {
                tt._useGlossinessFromSpecularMapAlpha = jt
              }
            },
            metadata: jt
          }, Lq, kq), (0, dt.i)(null, null, nb, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: tt => "_maxSimultaneousLights" in tt,
              get: tt => tt._maxSimultaneousLights,
              set: (tt, jt) => {
                tt._maxSimultaneousLights = jt
              }
            },
            metadata: jt
          }, Aq, tK), (0, dt.i)(null, null, rb, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: tt => "_invertNormalMapX" in tt,
              get: tt => tt._invertNormalMapX,
              set: (tt, jt) => {
                tt._invertNormalMapX = jt
              }
            },
            metadata: jt
          }, dK, qK), (0, dt.i)(null, null, Rb, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: tt => "_invertNormalMapY" in tt,
              get: tt => tt._invertNormalMapY,
              set: (tt, jt) => {
                tt._invertNormalMapY = jt
              }
            },
            metadata: jt
          }, DK, aK), (0, dt.i)(null, null, lb, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: tt => "_twoSidedLighting" in tt,
              get: tt => tt._twoSidedLighting,
              set: (tt, jt) => {
                tt._twoSidedLighting = jt
              }
            },
            metadata: jt
          }, JK, VK), (0, dt.i)(null, null, Yb, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: tt => "_applyDecalMapAfterDetailMap" in tt,
              get: tt => tt._applyDecalMapAfterDetailMap,
              set: (tt, jt) => {
                tt._applyDecalMapAfterDetailMap = jt
              }
            },
            metadata: jt
          }, TK, nK), jt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: jt
          })
        })(), tt.ForceGLSL = !1, tt._ShaderLoader = new Bt.e((() => [Promise.all([bt.e(636), bt.e(635)]).then((() => bt(54253))), Promise.all([bt.e(641), bt.e(637), bt.e(650), bt.e(640)]).then((() => bt(54457)))]), (() => [Promise.all([bt.e(657), bt.e(652)]).then((() => bt(54605))), Promise.all([bt.e(658), bt.e(668), bt.e(654)]).then((() => bt(54800)))])), tt
      })(),
      Ut = !1;

    function Gt() {
      Ut || (Ut = !0, (0, Vt.h)(), (0, St.g)("BABYLON.StandardMaterial", et), Wt.f.DefaultMaterialFactory = tt => new et("default material", tt))
    }
    Object.getOwnPropertyDescriptor(et.prototype, "decalMap") || Object.defineProperty(et.prototype, "decalMap", (0, Mt.f)("StandardMaterial", "decalMap"))
  },
  42194: (tt, jt, bt) => {
    function dt(tt) {
      return class extends tt {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  42180: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    class dt {
      constructor(tt, jt) {
        this._webGL = {
          load: tt,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: jt,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(tt) {
        const jt = 1 === tt ? this._webGPU : this._webGL;
        return jt.loaded ? void 0 : async () => {
          await this._loadAsync(jt)
        }
      }
      async _loadAsync(tt) {
        if (tt.loaded) return;
        let jt = tt.loadPromise;
        const bt = null === jt;
        bt && (jt = Promise.all(tt.load()), tt.loadPromise = jt);
        let dt = !1;
        try {
          await jt, dt = !0
        } finally {
          bt && this._completeLoad(tt, dt)
        }
      }
      _completeLoad(tt, jt) {
        tt.loaded = jt, tt.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);