export const id = 329;
export const ids = [329];
export const modules = {
  44592: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(44191);

    function Vb(bb) {
      return class extends bb {
        constructor() {
          super(...arguments);
          const bb = new.target;
          if (!bb[Symbol.metadata]) {
            const Lb = Object.getPrototypeOf(bb)?.[Symbol.metadata];
            bb[Symbol.metadata] = Lb ? Object.create(Lb) : {}
          }
          const Lb = (0, Yb.e)(bb[Symbol.metadata]);
          Lb._imageProcessingConfiguration || (Lb._imageProcessingConfiguration = {
            type: 9,
            sourceName: void 0
          })
        }
        get imageProcessingConfiguration() {
          return this._imageProcessingConfiguration
        }
        set imageProcessingConfiguration(bb) {
          this._attachImageProcessingConfiguration(bb), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
        }
        _attachImageProcessingConfiguration(bb) {
          bb !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !bb && this.N_ ? this._imageProcessingConfiguration = this.N_().imageProcessingConfiguration : bb && (this._imageProcessingConfiguration = bb), this._imageProcessingConfiguration && (this._imageProcessingObserver = this._imageProcessingConfiguration.onUpdateParameters.add((() => {
            this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
          }))))
        }
        get cameraColorCurvesEnabled() {
          return this.imageProcessingConfiguration.colorCurvesEnabled
        }
        set cameraColorCurvesEnabled(bb) {
          this.imageProcessingConfiguration.colorCurvesEnabled = bb
        }
        get cameraColorGradingEnabled() {
          return this.imageProcessingConfiguration.colorGradingEnabled
        }
        set cameraColorGradingEnabled(bb) {
          this.imageProcessingConfiguration.colorGradingEnabled = bb
        }
        get cameraToneMappingEnabled() {
          return this._imageProcessingConfiguration.toneMappingEnabled
        }
        set cameraToneMappingEnabled(bb) {
          this._imageProcessingConfiguration.toneMappingEnabled = bb
        }
        get cameraExposure() {
          return this._imageProcessingConfiguration.exposure
        }
        set cameraExposure(bb) {
          this._imageProcessingConfiguration.exposure = bb
        }
        get cameraContrast() {
          return this._imageProcessingConfiguration.contrast
        }
        set cameraContrast(bb) {
          this._imageProcessingConfiguration.contrast = bb
        }
        get cameraColorGradingTexture() {
          return this._imageProcessingConfiguration.colorGradingTexture
        }
        set cameraColorGradingTexture(bb) {
          this._imageProcessingConfiguration.colorGradingTexture = bb
        }
        get cameraColorCurves() {
          return this._imageProcessingConfiguration.colorCurves
        }
        set cameraColorCurves(bb) {
          this._imageProcessingConfiguration.colorCurves = bb
        }
      }
    }
  },
  44465: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      g: () => Vb
    });
    var Yb = Qb(44473);

    function Vb(bb) {
      return class extends bb {
        constructor() {
          super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.EXPOSURE = !1
        }
      }
    }
    class Hb extends Yb.d {
      constructor() {
        super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this.SAMPLER3DGREENDEPTH = !1, this.SAMPLER3DBGRMAP = !1, this.DITHER = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.EXPOSURE = !1, this.SKIPFINALCOLORCLAMP = !1, this.rebuild()
      }
    }
  },
  44554: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Fb
    });
    var Yb = Qb(44185),
      Vb = Qb(44475),
      Hb = Qb(44189),
      Sb = Qb(44538),
      rb = Qb(44473),
      fb = Qb(44556),
      mb = Qb(44526);
    class Ab extends rb.d {
      constructor() {
        super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
      }
    }
    let Fb = (() => {
      var bb, Lb, Qb, rb;
      let Fb, wb, Xb, Gb, Tb, kb, ib = fb.c,
        ab = [],
        lb = [],
        Nb = [],
        sb = [],
        xb = [],
        zb = [],
        Pb = [],
        gb = [],
        Jb = [],
        eb = [],
        Kb = [],
        pb = [];
      return bb = class extends ib {
        get texture() {
          return (0, Yb.e)(this, Lb, "f")
        }
        set texture(bb) {
          (0, Yb.g)(this, Lb, bb, "f")
        }
        get normalBlendMethod() {
          return (0, Yb.e)(this, Qb, "f")
        }
        set normalBlendMethod(bb) {
          (0, Yb.g)(this, Qb, bb, "f")
        }
        get isEnabled() {
          return (0, Yb.e)(this, rb, "f")
        }
        set isEnabled(bb) {
          (0, Yb.g)(this, rb, bb, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(bb) {
          let Hb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(bb, "DetailMap", 140, new Ab, Hb), this._texture = null, Lb.set(this, (0, Yb.l)(this, ab, void 0)), this.diffuseBlendLevel = ((0, Yb.l)(this, lb), (0, Yb.l)(this, Nb, 1)), this.roughnessBlendLevel = ((0, Yb.l)(this, sb), (0, Yb.l)(this, xb, 1)), this.bumpLevel = ((0, Yb.l)(this, zb), (0, Yb.l)(this, Pb, 1)), this._normalBlendMethod = ((0, Yb.l)(this, gb), Vb.c.MATERIAL_NORMALBLENDMETHOD_WHITEOUT), Qb.set(this, (0, Yb.l)(this, Jb, void 0)), this._isEnabled = ((0, Yb.l)(this, eb), !1), rb.set(this, (0, Yb.l)(this, Kb, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Yb.l)(this, pb), this._internalMarkAllSubMeshesAsTexturesDirty = bb._dirtyCallbacks[1]
        }
        isReadyForSubMesh(bb, Lb, Qb) {
          return !this._isEnabled || !(bb._areTexturesDirty && Lb.texturesEnabled && Qb.getCaps().standardDerivatives && this._texture && Sb.c.DetailTextureEnabled && !this._texture.isReady())
        }
        prepareDefines(bb, Lb) {
          if (this._isEnabled) {
            bb.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
            const Qb = Lb.MG();
            bb._areTexturesDirty && (Qb.getCaps().standardDerivatives && this._texture && Sb.c.DetailTextureEnabled && this._isEnabled ? ((0, mb.db)(this._texture, bb, "DETAIL"), bb.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : bb.DETAIL = !1)
          } else bb.DETAIL = !1
        }
        bindForSubMesh(bb, Lb) {
          if (!this._isEnabled) return;
          const Qb = this._material.isFrozen;
          bb.useUbo && Qb && bb.isSync || this._texture && Sb.c.DetailTextureEnabled && (bb.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, mb.B)(this._texture, bb, "detail")), Lb.texturesEnabled && this._texture && Sb.c.DetailTextureEnabled && bb.setTexture("detailSampler", this._texture)
        }
        hasTexture(bb) {
          return this._texture === bb
        }
        getActiveTextures(bb) {
          this._texture && bb.push(this._texture)
        }
        getAnimatables(bb) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && bb.push(this._texture)
        }
        dispose(bb) {
          bb && this._texture?.dispose()
        }
        getClassName() {
          return "DetailMapConfiguration"
        }
        getSamplers(bb) {
          bb.push("detailSampler")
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
      }, Lb = new WeakMap, Qb = new WeakMap, rb = new WeakMap, (() => {
        const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(ib[Symbol.metadata] ?? null) : void 0;
        Fb = [(0, Hb.x)("detailTexture"), (0, Hb.d)("_markAllSubMeshesAsTexturesDirty")], wb = [(0, Hb.E)()], Xb = [(0, Hb.E)()], Gb = [(0, Hb.E)()], Tb = [(0, Hb.E)(), (0, Hb.d)("_markAllSubMeshesAsTexturesDirty")], kb = [(0, Hb.E)(), (0, Hb.d)("_markAllSubMeshesAsTexturesDirty")], (0, Yb.i)(bb, null, Fb, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: bb => "texture" in bb,
            get: bb => bb.texture,
            set: (bb, Lb) => {
              bb.texture = Lb
            }
          },
          metadata: Lb
        }, ab, lb), (0, Yb.i)(bb, null, Tb, {
          kind: "accessor",
          name: "normalBlendMethod",
          static: !1,
          private: !1,
          access: {
            has: bb => "normalBlendMethod" in bb,
            get: bb => bb.normalBlendMethod,
            set: (bb, Lb) => {
              bb.normalBlendMethod = Lb
            }
          },
          metadata: Lb
        }, Jb, eb), (0, Yb.i)(bb, null, kb, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "isEnabled" in bb,
            get: bb => bb.isEnabled,
            set: (bb, Lb) => {
              bb.isEnabled = Lb
            }
          },
          metadata: Lb
        }, Kb, pb), (0, Yb.i)(null, null, wb, {
          kind: "field",
          name: "diffuseBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: bb => "diffuseBlendLevel" in bb,
            get: bb => bb.diffuseBlendLevel,
            set: (bb, Lb) => {
              bb.diffuseBlendLevel = Lb
            }
          },
          metadata: Lb
        }, Nb, sb), (0, Yb.i)(null, null, Xb, {
          kind: "field",
          name: "roughnessBlendLevel",
          static: !1,
          private: !1,
          access: {
            has: bb => "roughnessBlendLevel" in bb,
            get: bb => bb.roughnessBlendLevel,
            set: (bb, Lb) => {
              bb.roughnessBlendLevel = Lb
            }
          },
          metadata: Lb
        }, xb, zb), (0, Yb.i)(null, null, Gb, {
          kind: "field",
          name: "bumpLevel",
          static: !1,
          private: !1,
          access: {
            has: bb => "bumpLevel" in bb,
            get: bb => bb.bumpLevel,
            set: (bb, Lb) => {
              bb.bumpLevel = Lb
            }
          },
          metadata: Lb
        }, Pb, gb), Lb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lb
        })
      })(), bb
    })()
  },
  44473: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      constructor(bb) {
        if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._normals = !1, this._uvs = !1, this._needNormals = !1, this._needUVs = !1, this._externalProperties = bb, bb)
          for (const Lb in bb) Object.prototype.hasOwnProperty.call(bb, Lb) && this._setDefaultValue(Lb)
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
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || bb, this._isDirty = !0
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
        for (const bb of Object.keys(this)) "_" !== bb[0] && this._keys.push(bb);
        if (this._externalProperties)
          for (const bb in this._externalProperties) - 1 === this._keys.indexOf(bb) && this._keys.push(bb)
      }
      isEqual(bb) {
        if (this._keys.length !== bb._keys.length) return !1;
        for (let Lb = 0; Lb < this._keys.length; Lb++) {
          const Qb = this._keys[Lb];
          if (this[Qb] !== bb[Qb]) return !1
        }
        return !0
      }
      cloneTo(bb) {
        this._keys.length !== bb._keys.length && (bb._keys = this._keys.slice(0));
        for (let Lb = 0; Lb < this._keys.length; Lb++) {
          const Qb = this._keys[Lb];
          bb[Qb] = this[Qb]
        }
      }
      reset() {
        for (const bb of this._keys) this._setDefaultValue(bb)
      }
      _setDefaultValue(bb) {
        const Lb = this._externalProperties?.[bb]?.type ?? typeof this[bb],
          Qb = this._externalProperties?.[bb]?.default;
        switch (Lb) {
          case "number":
            this[bb] = Qb ?? 0;
            break;
          case "string":
            this[bb] = Qb ?? "";
            break;
          default:
            this[bb] = Qb ?? !1
        }
      }
      toString() {
        let bb = "";
        for (let Lb = 0; Lb < this._keys.length; Lb++) {
          const Qb = this._keys[Lb],
            Yb = this[Qb];
          switch (typeof Yb) {
            case "number":
            case "string":
              bb += "#define " + Qb + " " + Yb + "\n";
              break;
            default:
              Yb && (bb += "#define " + Qb + "\n")
          }
        }
        return bb
      }
    }
  },
  44576: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      g: () => Sb,
      j: () => Hb
    });
    var Yb, Vb = Qb(40628);

    function Hb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
      const Yb = Lb(bb);
      if (!Number.isInteger(Yb) || Yb < 0 || Yb > Qb) throw new Error(`Invalid geometry object ID ${Yb} for mesh "${bb.name}". Object IDs must be integers between 0 and 0x${Qb.toString(16).toUpperCase()}.`);
      return Yb
    }

    function Sb(bb, Lb) {
      const Qb = Lb(bb);
      if (!Number.isInteger(Qb) || Qb < 0 || Qb > 255 || 0 !== Qb && 0 === (63 & Qb)) throw new Error(`Invalid geometry mesh-blending tag ${Qb} for mesh "${bb.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
      return Qb
    }! function(bb) {
      bb[bb.Zero = 0] = "Zero", bb[bb.One = 1] = "One", bb[bb.MaxViewZ = 2] = "MaxViewZ", bb[bb.NoClear = 3] = "NoClear"
    }(Yb || (Yb = {}));
    class rb {
      static CreateConfiguration(bb) {
        return rb._Configurations[bb] = {
          defines: {},
          previousWorldMatrices: {},
          previousViewProjection: Vb.c.Zero(),
          currentViewProjection: Vb.c.Zero(),
          previousBones: {},
          lastUpdateFrameId: -1,
          excludedSkinnedMesh: [],
          reverseCulling: !1,
          objectIdIsRedFormat: !1
        }, rb._Configurations[bb]
      }
      static DeleteConfiguration(bb) {
        delete rb._Configurations[bb]
      }
      static GetConfiguration(bb) {
        return rb._Configurations[bb]
      }
      static _PrepareConfiguration(bb, Lb, Qb) {
        const Yb = rb._Configurations[bb];
        Yb._attachments = Lb, Yb._colorAttachments = Qb, Yb._mrtCount = Lb.length;
        let Vb = "#define PREPASS\n";
        for (const Hb of rb.GeometryTextureDescriptions) {
          const bb = Yb.defines[Hb.defineIndex];
          void 0 !== bb && (Vb += `#define ${Hb.define}\n#define ${Hb.defineIndex} ${bb}\n`)
        }
        Yb.objectIdIsRedFormat && (Vb += "#define PREPASS_OBJECT_ID_R8\n"), Yb._defines = Vb + `#define SCENE_MRT_COUNT ${Lb.length}\n`
      }
      static _PrepareStringDefines(bb, Lb) {
        const Qb = rb._Configurations[bb];
        return !!Qb?._defines && (Lb.push(Qb._defines), !0)
      }
      static _BindAttachmentsForEffect(bb, Lb) {
        const Qb = rb._Configurations[bb.currentRenderPassId];
        return !Qb?._attachments || (bb.bindAttachments(Lb._multiTarget ? Qb._attachments : Qb._colorAttachments), Lb._multiTarget || void 0 !== Qb.defines.PREPASS_COLOR_INDEX)
      }
      static _RestoreAttachments(bb) {
        const Lb = rb._Configurations[bb.currentRenderPassId];
        Lb?._colorAttachments && bb.bindAttachments(Lb._colorAttachments)
      }
      static _BindColorAttachments(bb) {
        const Lb = rb._Configurations[bb.currentRenderPassId];
        return !Lb?._colorAttachments || (bb.bindAttachments(Lb._colorAttachments), void 0 !== Lb.defines.PREPASS_COLOR_INDEX)
      }
      static _IsColorAttachmentEnabled(bb) {
        const Lb = rb._Configurations[bb.currentRenderPassId];
        return !Lb?._colorAttachments || void 0 !== Lb.defines.PREPASS_COLOR_INDEX
      }
      static _BindZeroAlphaDiscard(bb, Lb) {
        const Qb = rb._Configurations[bb.currentRenderPassId];
        if (!Qb) return;
        const Yb = bb.getAlphaMode(),
          Vb = void 0 === Qb.defines.PREPASS_COLOR_INDEX || 2 === Yb || 1 === Yb || 17 === Yb;
        Lb.setFloat("geometryZeroAlphaDiscard", Vb ? 1 : 0)
      }
      static AddUniformsAndSamplers(bb, Lb) {
        bb.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
      }
      static MarkAsDirty(bb, Lb) {
        for (const Qb of Lb)
          if (Qb.bC)
            for (const Lb of Qb.bC) Lb._removeDrawWrapper(bb)
      }
      static PrepareDefines(bb, Lb, Qb) {
        if (!Qb._arePrePassDirty) return;
        const Yb = rb._Configurations[bb];
        if (!Yb) return;
        Qb.PREPASS = !0;
        let Vb = 0;
        for (let Hb = 0; Hb < rb.GeometryTextureDescriptions.length; Hb++) {
          const bb = rb.GeometryTextureDescriptions[Hb],
            Lb = bb.define,
            Sb = bb.defineIndex,
            fb = Yb.defines[Sb];
          void 0 !== fb ? (Qb[Lb] = !0, Qb[Sb] = fb, Vb++) : (Qb[Lb] = !1, delete Qb[Sb])
        }
        Qb.PREPASS_OBJECT_ID_R8 = Yb.objectIdIsRedFormat, Qb.SCENE_MRT_COUNT = Yb._mrtCount ?? Vb, Qb.BONES_VELOCITY_ENABLED = Lb.useBones && Lb.computeBonesUsingShaders && Lb.skeleton && !Lb.skeleton.isUsingTextureForMatrices && -1 === Yb.excludedSkinnedMesh.indexOf(Lb)
      }
      static Bind(bb, Lb, Qb, Yb, Vb) {
        const fb = rb._Configurations[bb];
        if (!fb) return;
        const mb = Qb.N_(),
          Ab = mb.MG();
        if (fb.reverseCulling && Ab.setStateCullFaceType(mb._mirroredCameraPosition ? Vb.cullBackFaces : !Vb.cullBackFaces), void 0 !== fb.defines.PREPASS_OBJECT_ID_INDEX) {
          const bb = fb.objectIdIsRedFormat ? 255 : 16777215;
          let Yb = Qb.uniqueId;
          if (fb.objectIdProvider) Yb = Hb(Qb, fb.objectIdProvider, bb);
          else if (Yb > bb) throw new Error(`Invalid geometry object ID ${Yb} for mesh "${Qb.name}". Object IDs must be integers between 0 and 0x${bb.toString(16).toUpperCase()}.`);
          Lb.setFloat("objectId", Yb)
        }
        if (void 0 !== fb.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
          const bb = fb.meshBlendTagProvider ? Sb(Qb, fb.meshBlendTagProvider) : Qb.meshBlendingTag;
          Lb.setInt("meshBlendTag", bb)
        }
        if (void 0 !== fb.defines.PREPASS_VELOCITY_INDEX || void 0 !== fb.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
          const bb = fb._currentWorldMatrices ?? (fb._currentWorldMatrices = {}),
            Vb = fb._worldMatrixFrameIds ?? (fb._worldMatrixFrameIds = {});
          if (bb[Qb.uniqueId] || (bb[Qb.uniqueId] = Yb.clone(), fb.previousWorldMatrices[Qb.uniqueId] = Yb.clone()), Vb[Qb.uniqueId] !== Ab.frameId && (fb.previousWorldMatrices[Qb.uniqueId].qD(bb[Qb.uniqueId]), Vb[Qb.uniqueId] = Ab.frameId), bb[Qb.uniqueId].qD(Yb), -1 === fb.lastUpdateFrameId ? (fb.lastUpdateFrameId = Ab.frameId, fb.previousViewProjection.qD(mb.getTransformMatrix()), fb.currentViewProjection.qD(mb.getTransformMatrix())) : fb.currentViewProjection.updateFlag !== mb.getTransformMatrix().updateFlag ? (fb.lastUpdateFrameId = Ab.frameId, fb.previousViewProjection.qD(fb.currentViewProjection), fb.currentViewProjection.qD(mb.getTransformMatrix())) : fb.lastUpdateFrameId !== Ab.frameId && (fb.lastUpdateFrameId = Ab.frameId, fb.previousViewProjection.qD(fb.currentViewProjection)), Lb.setMatrix("previousWorld", fb.previousWorldMatrices[Qb.uniqueId]), Lb.setMatrix("previousViewProjection", fb.previousViewProjection), Qb.useBones && Qb.computeBonesUsingShaders && Qb.skeleton) {
            const bb = Qb.skeleton;
            if (!bb.isUsingTextureForMatrices || -1 === Lb.getUniformIndex("boneTextureInfo")) {
              const Yb = bb.getTransformMatrices(Qb);
              Yb && (fb.previousBones[Qb.uniqueId] || (fb.previousBones[Qb.uniqueId] = Yb.slice()), Lb.setMatrices("mPreviousBones", fb.previousBones[Qb.uniqueId]), fb.previousBones[Qb.uniqueId].set(Yb))
            }
          }
        }
      }
    }
    rb.GeometryTextureDescriptions = [{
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
    }], rb._Configurations = {}
  },
  44556: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      g: () => Gb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(44070),
      Sb = Qb(44028);
    const rb = new RegExp("^([gimus]+)!");
    class fb {
      constructor(bb) {
        this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = bb, this._scene = bb.N_(), this._engine = this._scene.MG()
      }
      _addPlugin(bb) {
        for (let Yb = 0; Yb < this._plugins.length; ++Yb)
          if (this._plugins[Yb].name === bb.name) return !1;
        if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !bb.isCompatible(this._material.shaderLanguage)) throw `The plugin "${bb.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;
        const Lb = bb.getClassName();
        fb._MaterialPluginClassToMainDefine[Lb] || (fb._MaterialPluginClassToMainDefine[Lb] = "MATERIALPLUGIN_" + ++fb._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (bb, Lb) => this._handlePluginEvent(bb, Lb), this._plugins.push(bb), this._plugins.sort(((bb, Lb) => bb.priority - Lb.priority)), this._codeInjectionPoints = {};
        const Qb = {};
        Qb[fb._MaterialPluginClassToMainDefine[Lb]] = {
          type: "boolean",
          default: !0
        };
        for (const Yb of this._plugins) Yb.collectDefines(Qb), this._collectPointNames("vertex", Yb.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", Yb.getCustomCode("fragment", this._material.shaderLanguage));
        return this._defineNamesFromPlugins = Qb, !0
      }
      _activatePlugin(bb) {
        -1 === this._activePlugins.indexOf(bb) && (this._activePlugins.push(bb), this._activePlugins.sort(((bb, Lb) => bb.priority - Lb.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callbackPluginEventPrepareDefinesBeforeAttributes = this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this), this._material._callbackPluginEventPrepareDefines = this._handlePluginEventPrepareDefines.bind(this), this._material._callbackPluginEventBindForSubMesh = this._handlePluginEventBindForSubMesh.bind(this), bb.registerForExtraEvents && (this._activePluginsForExtraEvents.push(bb), this._activePluginsForExtraEvents.sort(((bb, Lb) => bb.priority - Lb.priority)), this._material._callbackPluginEventHasRenderTargetTextures = this._handlePluginEventHasRenderTargetTextures.bind(this), this._material._callbackPluginEventFillRenderTargetTextures = this._handlePluginEventFillRenderTargetTextures.bind(this), this._material._callbackPluginEventHardBindForSubMesh = this._handlePluginEventHardBindForSubMesh.bind(this)))
      }
      getPlugin(bb) {
        for (let Lb = 0; Lb < this._plugins.length; ++Lb)
          if (this._plugins[Lb].name === bb) return this._plugins[Lb];
        return null
      }
      _handlePluginEventIsReadyForSubMesh(bb) {
        let Lb = !0;
        for (const Qb of this._activePlugins) Lb = Lb && Qb.isReadyForSubMesh(bb.defines, this._scene, this._engine, bb.subMesh);
        bb.isReadyForSubMesh = Lb
      }
      _handlePluginEventPrepareDefinesBeforeAttributes(bb) {
        for (const Lb of this._activePlugins) Lb.prepareDefinesBeforeAttributes(bb.defines, this._scene, bb.mesh)
      }
      _handlePluginEventPrepareDefines(bb) {
        for (const Lb of this._activePlugins) Lb.prepareDefines(bb.defines, this._scene, bb.mesh)
      }
      _handlePluginEventHardBindForSubMesh(bb) {
        for (const Lb of this._activePluginsForExtraEvents) Lb.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, bb.subMesh)
      }
      _handlePluginEventBindForSubMesh(bb) {
        for (const Lb of this._activePlugins) Lb.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, bb.subMesh)
      }
      _handlePluginEventHasRenderTargetTextures(bb) {
        let Lb = !1;
        for (const Qb of this._activePluginsForExtraEvents)
          if (Lb = Qb.hasRenderTargetTextures(), Lb) break;
        bb.hasRenderTargetTextures = Lb
      }
      _handlePluginEventFillRenderTargetTextures(bb) {
        for (const Lb of this._activePluginsForExtraEvents) Lb.fillRenderTargetTextures(bb.renderTargets)
      }
      _handlePluginEvent(bb, Lb) {
        switch (bb) {
          case 512: {
            const bb = Lb;
            for (const Lb of this._activePlugins) Lb.getActiveTextures(bb.activeTextures);
            break
          }
          case 256: {
            const bb = Lb;
            for (const Lb of this._activePlugins) Lb.getAnimatables(bb.animatables);
            break
          }
          case 1024: {
            const bb = Lb;
            let Qb = !1;
            for (const Lb of this._activePlugins)
              if (Qb = Lb.hasTexture(bb.texture), Qb) break;
            bb.hasTexture = Qb;
            break
          }
          case 2: {
            const bb = Lb;
            for (const Lb of this._plugins) Lb.dispose(bb.forceDisposeTextures);
            break
          }
          case 4:
            Lb.defineNames = this._defineNamesFromPlugins;
            break;
          case 128: {
            const bb = Lb;
            for (const Lb of this._activePlugins) bb.fallbackRank = Lb.addFallbacks(bb.defines, bb.fallbacks, bb.fallbackRank), Lb.getAttributes(bb.attributes, this._scene, bb.mesh);
            this._uniformList.length > 0 && bb.uniforms.push(...this._uniformList), this._samplerList.length > 0 && bb.samplers.push(...this._samplerList), this._uboList.length > 0 && bb.uniformBuffersNames.push(...this._uboList), bb.customCode = this._injectCustomCode(bb, bb.customCode);
            break
          }
          case 8: {
            const bb = Lb;
            this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
            const Qb = 1 === this._material.shaderLanguage;
            for (const Lb of this._plugins) {
              const Yb = Lb.getUniforms(this._material.shaderLanguage);
              if (Yb) {
                if (Yb.ubo)
                  for (const Lb of Yb.ubo) {
                    if (Lb.size && Lb.type) {
                      const Yb = Lb.arraySize ?? 0;
                      if (bb.ubo.addUniform(Lb.name, Lb.size, Yb), Qb) {
                        let bb;
                        switch (Lb.type) {
                          case "mat4":
                            bb = "mat4x4f";
                            break;
                          case "float":
                            bb = "f32";
                            break;
                          default:
                            bb = `${Lb.type}f`
                        }
                        this._uboDeclaration += Yb > 0 ? `uniform ${Lb.name}: array<${bb}, ${Yb}>;\n` : `uniform ${Lb.name}: ${bb};\n`
                      } else this._uboDeclaration += `${Lb.type} ${Lb.name}${Yb>0?`[${Yb}]`:""};\n`
                    }
                    this._uniformList.push(Lb.name)
                  }
                Yb.vertex && (this._vertexDeclaration += Yb.vertex + "\n"), Yb.fragment && (this._fragmentDeclaration += Yb.fragment + "\n"), Yb.externalUniforms && this._uniformList.push(...Yb.externalUniforms)
              }
              Lb.getSamplers(this._samplerList), Lb.getUniformBuffersNames(this._uboList)
            }
            break
          }
        }
      }
      _collectPointNames(bb, Lb) {
        if (Lb)
          for (const Qb in Lb) this._codeInjectionPoints[bb] || (this._codeInjectionPoints[bb] = {}), this._codeInjectionPoints[bb][Qb] = !0
      }
      _injectCustomCode(bb, Lb) {
        return (Qb, Yb) => {
          Lb && (Yb = Lb(Qb, Yb)), this._uboDeclaration && (Yb = Yb.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (Yb = Yb.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && (Yb = Yb.replace("#define ADDITIONAL_FRAGMENT_DECLARATION", this._fragmentDeclaration));
          const Vb = this._codeInjectionPoints?.[Qb];
          if (!Vb) return Yb;
          let fb = null;
          for (let Lb in Vb) {
            let Vb = "";
            for (const Yb of this._activePlugins) {
              const rb = this._material.shaderLanguage;
              let mb = Yb.getCustomCode(Qb, rb)?.[Lb];
              mb && (Yb.resolveIncludes && (null === fb && (fb = {
                defines: [],
                indexParameters: bb.indexParameters,
                isFragment: !1,
                shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
                processor: void 0,
                supportsUniformBuffers: this._engine.supportsUniformBuffers,
                shadersRepository: Sb.e.GetShadersRepository(rb),
                includesShadersStore: Sb.e.GetIncludesShadersStore(rb),
                version: void 0,
                platformName: this._engine.shaderPlatformName,
                processingContext: void 0,
                isNDCHalfZRange: this._engine.isNDCHalfZRange,
                Irb: this._engine.Irb,
                processCodeAfterIncludes: void 0
              }), fb.isFragment = "fragment" === Qb, (0, Hb.j)(mb, fb, (bb => mb = bb))), Vb += mb + "\n")
            }
            if (Vb.length > 0)
              if ("!" === Lb.charAt(0)) {
                Lb = Lb.substring(1);
                let bb = "g";
                if ("!" === Lb.charAt(0)) bb = "", Lb = Lb.substring(1);
                else {
                  const Qb = rb.exec(Lb);
                  Qb && Qb.length >= 2 && (bb = Qb[1], Lb = Lb.substring(bb.length + 1))
                }
                bb.indexOf("g") < 0 && (bb += "g");
                const Qb = new RegExp(Lb, bb);
                let Hb = Qb.exec(Yb);
                for (; null !== Hb;) {
                  const {
                    index: bb
                  } = Hb, Lb = mb(Vb, Hb);
                  Yb = Yb.substring(0, bb) + Lb + Yb.substring(bb + Hb[0].length), Qb.lastIndex = bb + Lb.length, Hb = Qb.exec(Yb)
                }
              } else {
                const bb = "#define " + Lb;
                Yb = Yb.replace(bb, "\n" + Vb + "\n" + bb)
              }
          }
          return Yb
        }
      }
    }
    fb._MaterialPluginClassToMainDefine = {}, fb._MaterialPluginCounter = 0;

    function mb(bb, Lb) {
      return bb.replace(/\$(\d+)/g, ((bb, Qb) => {
        const Yb = Number(Qb);
        return Yb < Lb.length ? Lb[Yb] : ""
      }))
    }
    var Ab = Qb(44202),
      Fb = Qb(40674);
    let wb = (() => {
        var bb;
        let Lb, Qb, Hb, Sb, rb = [],
          mb = [],
          Fb = [],
          wb = [],
          Xb = [],
          Gb = [],
          Tb = [],
          kb = [];
        return bb = class {
          isCompatible(bb) {
            return 0 === bb
          }
          _enable(bb) {
            bb && this._pluginManager._activatePlugin(this)
          }
          constructor(bb, Lb, Qb, Vb) {
            let Hb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
              Sb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
              Ab = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
            this.name = (0, Yb.l)(this, rb, void 0), this.priority = ((0, Yb.l)(this, mb), (0, Yb.l)(this, Fb, 500)), this.resolveIncludes = ((0, Yb.l)(this, wb), (0, Yb.l)(this, Xb, !1)), this.registerForExtraEvents = ((0, Yb.l)(this, Gb), (0, Yb.l)(this, Tb, !1)), this.doNotSerialize = ((0, Yb.l)(this, kb), !1), this._material = bb, this.name = Lb, this.priority = Qb, this.resolveIncludes = Ab, bb.pluginManager || (bb.pluginManager = new fb(bb), bb.x_.add((() => {
              bb.pluginManager = void 0
            }))), this._pluginDefineNames = Vb, this._pluginManager = bb.pluginManager, Hb && this._pluginManager._addPlugin(this), Sb && this._enable(!0), this.markAllDefinesAsDirty = bb._dirtyCallbacks[127]
          }
          getClassName() {
            return "MaterialPluginBase"
          }
          isReadyForSubMesh(bb, Lb, Qb, Yb) {
            return !0
          }
          hardBindForSubMesh(bb, Lb, Qb, Yb) {}
          bindForSubMesh(bb, Lb, Qb, Yb) {}
          dispose(bb) {}
          getCustomCode(bb) {
            return null
          }
          collectDefines(bb) {
            if (this._pluginDefineNames)
              for (const Lb of Object.keys(this._pluginDefineNames)) {
                if ("_" === Lb[0]) continue;
                const Qb = typeof this._pluginDefineNames[Lb];
                bb[Lb] = {
                  type: "number" === Qb ? "number" : "string" === Qb ? "string" : "boolean" === Qb ? "boolean" : "object",
                  default: this._pluginDefineNames[Lb]
                }
              }
          }
          prepareDefinesBeforeAttributes(bb, Lb, Qb) {}
          prepareDefines(bb, Lb, Qb) {}
          hasTexture(bb) {
            return !1
          }
          hasRenderTargetTextures() {
            return !1
          }
          fillRenderTargetTextures(bb) {}
          getActiveTextures(bb) {}
          getAnimatables(bb) {}
          addFallbacks(bb, Lb, Qb) {
            return Qb
          }
          getSamplers(bb) {}
          getAttributes(bb, Lb, Qb) {}
          getUniformBuffersNames(bb) {}
          getUniforms() {
            return {}
          }
          copyTo(bb) {
            Ab.b.Clone((() => bb), this)
          }
          serialize() {
            return Ab.b.Serialize(this)
          }
          parse(bb, Lb, Qb) {
            Ab.b.Parse((() => this), bb, Lb, Qb)
          }
        }, (() => {
          const fb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Hb = [(0, Vb.E)()], Sb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: bb => "name" in bb,
              get: bb => bb.name,
              set: (bb, Lb) => {
                bb.name = Lb
              }
            },
            metadata: fb
          }, rb, mb), (0, Yb.i)(null, null, Qb, {
            kind: "field",
            name: "priority",
            static: !1,
            private: !1,
            access: {
              has: bb => "priority" in bb,
              get: bb => bb.priority,
              set: (bb, Lb) => {
                bb.priority = Lb
              }
            },
            metadata: fb
          }, Fb, wb), (0, Yb.i)(null, null, Hb, {
            kind: "field",
            name: "resolveIncludes",
            static: !1,
            private: !1,
            access: {
              has: bb => "resolveIncludes" in bb,
              get: bb => bb.resolveIncludes,
              set: (bb, Lb) => {
                bb.resolveIncludes = Lb
              }
            },
            metadata: fb
          }, Xb, Gb), (0, Yb.i)(null, null, Sb, {
            kind: "field",
            name: "registerForExtraEvents",
            static: !1,
            private: !1,
            access: {
              has: bb => "registerForExtraEvents" in bb,
              get: bb => bb.registerForExtraEvents,
              set: (bb, Lb) => {
                bb.registerForExtraEvents = Lb
              }
            },
            metadata: fb
          }, Tb, kb), fb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fb
          })
        })(), bb
      })(),
      Xb = !1;

    function Gb() {
      Xb || (Xb = !0, (0, Fb.e)("BABYLON.MaterialPluginBase", wb))
    }
  },
  44463: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      constructor() {
        this.previousWorldMatrices = {}, this.previousBones = {}
      }
      static AddUniforms(bb) {
        bb.push("previousWorld", "previousViewProjection", "mPreviousBones")
      }
      static AddSamplers(bb) {}
      bindForSubMesh(bb, Lb, Qb, Yb, Vb) {
        if (Lb.prePassRenderer && Lb.prePassRenderer.enabled && Lb.prePassRenderer.currentRTisSceneRT && (-1 !== Lb.prePassRenderer.getIndex(2) || -1 !== Lb.prePassRenderer.getIndex(11))) {
          this.previousWorldMatrices[Qb.uniqueId] || (this.previousWorldMatrices[Qb.uniqueId] = Yb.clone()), this.previousViewProjection || (this.previousViewProjection = Lb.getTransformMatrix().clone(), this.currentViewProjection = Lb.getTransformMatrix().clone());
          const Vb = Lb.MG();
          this.currentViewProjection.updateFlag !== Lb.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = Vb.frameId, this.previousViewProjection.qD(this.currentViewProjection), this.currentViewProjection.qD(Lb.getTransformMatrix())) : this._lastUpdateFrameId !== Vb.frameId && (this._lastUpdateFrameId = Vb.frameId, this.previousViewProjection.qD(this.currentViewProjection)), bb.setMatrix("previousWorld", this.previousWorldMatrices[Qb.uniqueId]), bb.setMatrix("previousViewProjection", this.previousViewProjection), this.previousWorldMatrices[Qb.uniqueId] = Yb.clone()
        }
      }
    }
  },
  44590: (bb, Lb, Qb) => {
    function Yb(bb) {
      return class extends bb {
        constructor() {
          super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, this.PREPASS_ALBEDO_INDEX = -1, this.PREPASS_ALBEDO_SQRT = !1, this.PREPASS_ALBEDO_SQRT_INDEX = -1, this.PREPASS_DEPTH = !1, this.PREPASS_DEPTH_INDEX = -1, this.PREPASS_SCREENSPACE_DEPTH = !1, this.PREPASS_SCREENSPACE_DEPTH_INDEX = -1, this.PREPASS_NORMALIZED_VIEW_DEPTH = !1, this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX = -1, this.PREPASS_NORMAL = !1, this.PREPASS_NORMAL_INDEX = -1, this.PREPASS_NORMAL_WORLDSPACE = !1, this.PREPASS_WORLD_NORMAL = !1, this.PREPASS_WORLD_NORMAL_INDEX = -1, this.PREPASS_POSITION = !1, this.PREPASS_POSITION_INDEX = -1, this.PREPASS_LOCAL_POSITION = !1, this.PREPASS_LOCAL_POSITION_INDEX = -1, this.PREPASS_VELOCITY = !1, this.PREPASS_VELOCITY_INDEX = -1, this.PREPASS_VELOCITY_LINEAR = !1, this.PREPASS_VELOCITY_LINEAR_INDEX = -1, this.PREPASS_REFLECTIVITY = !1, this.PREPASS_REFLECTIVITY_INDEX = -1, this.PREPASS_OBJECT_ID = !1, this.PREPASS_OBJECT_ID_INDEX = -1, this.PREPASS_OBJECT_ID_R8 = !1, this.PREPASS_MESH_BLEND_TAG = !1, this.PREPASS_MESH_BLEND_TAG_INDEX = -1, this.SCENE_MRT_COUNT = 0
        }
      }
    }
    Qb.d(Lb, {
      c: () => Yb
    })
  },
  44453: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      StandardMaterial: () => Yb.e
    });
    var Yb = Qb(44458);
    (0, Yb.b)()
  },
  44458: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ob,
      e: () => Ib
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(44306),
      Sb = Qb(44283),
      rb = Qb(40749),
      fb = Qb(44337),
      mb = Qb(44463),
      Ab = Qb(44465),
      Fb = Qb(44312),
      wb = Qb(44475),
      Xb = Qb(44473),
      Gb = Qb(44542),
      Tb = Qb(44538),
      kb = Qb(44547),
      ib = Qb(44554),
      ab = Qb(44534),
      lb = Qb(44563),
      Nb = Qb(44526),
      sb = Qb(44202),
      xb = Qb(44568),
      zb = Qb(44576),
      Pb = Qb(44585),
      gb = Qb(44590),
      Jb = Qb(44592),
      eb = Qb(40674),
      Kb = Qb(44066);
    const pb = {
      effect: null,
      subMesh: null
    };
    class Mb extends((0, gb.c)((0, Pb.e)(Xb.d))) {}
    class ob extends((0, Ab.g)(Mb)) {
      constructor(bb) {
        super(bb), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.SPECULAR = !1, this.SPECULARDIRECTUV = 0, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.SPECULAROVERALPHA = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHAFROMDIFFUSE = !1, this.POINTSIZE = !1, this.FOG = !1, this.SPECULARTERM = !1, this.DIFFUSEFRESNEL = !1, this.OPACITYFRESNEL = !1, this.REFLECTIONFRESNEL = !1, this.REFRACTIONFRESNEL = !1, this.EMISSIVEFRESNEL = !1, this.FRESNEL = !1, this.NORMAL = !1, this.TANGENT = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.GLOSSINESS = !1, this.ROUGHNESS = !1, this.EMISSIVEASILLUMINATION = !1, this.LINKEMISSIVEWITHDIFFUSE = !1, this.REFLECTIONFRESNELFROMSPECULAR = !1, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.USELIGHTMAPASSHADOWMAP = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.INVERTCUBICMAP = !1, this.LOGARITHMICDEPTH = !1, this.REFRACTION = !1, this.REFRACTIONMAP_3D = !1, this.REFLECTIONOVERALPHA = !1, this.TWOSIDEDLIGHTING = !1, this.SHADOWFLOAT = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.NONUNIFORMSCALING = !1, this.PREMULTIPLYALPHA = !1, this.ALPHATEST_AFTERALLALPHACOMPUTATIONS = !1, this.ALPHABLEND = !0, this.RGBDLIGHTMAP = !1, this.RGBDREFLECTION = !1, this.RGBDREFRACTION = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.IS_REFLECTION_LINEAR = !1, this.IS_REFRACTION_LINEAR = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.rebuild()
      }
    }
    class jb extends((0, Jb.c)(Gb.d)) {}
    let Ib = (() => {
        var bb, Lb, Ab, Xb, Pb, gb, Jb, eb, Kb, Mb, Ib, Eb, Ob, Bb, hb, tb, Cb, qb, ub, cb, yb, Wb, Db, Ub, Zb, nb, vb, Rb, db, bL, LL, QL, YL;
        let VL, HL, SL, rL, fL, mL, AL, FL, wL, XL, GL, TL, kL, iL, aL, lL, NL, sL, xL, zL, PL, gL, JL, eL, KL, pL, ML, oL, jL, IL, EL, OL, BL, hL, tL, CL, qL, uL, cL, yL, WL, DL, UL, ZL, nL, vL, RL, dL, bQ, LQ, QQ, YQ, VQ, HQ, SQ, rQ, fQ, mQ, AQ, FQ, wQ, XQ, GQ, TQ, kQ, iQ, aQ, lQ, NQ, sQ, xQ, zQ, PQ, gQ = jb,
          JQ = [],
          eQ = [],
          KQ = [],
          pQ = [],
          MQ = [],
          oQ = [],
          jQ = [],
          IQ = [],
          EQ = [],
          OQ = [],
          BQ = [],
          hQ = [],
          tQ = [],
          CQ = [],
          qQ = [],
          uQ = [],
          cQ = [],
          yQ = [],
          WQ = [],
          DQ = [],
          UQ = [],
          ZQ = [],
          nQ = [],
          vQ = [],
          RQ = [],
          dQ = [],
          bY = [],
          LY = [],
          QY = [],
          YY = [],
          VY = [],
          HY = [],
          SY = [],
          rY = [],
          fY = [],
          mY = [],
          AY = [],
          FY = [],
          wY = [],
          XY = [],
          GY = [],
          TY = [],
          kY = [],
          iY = [],
          aY = [],
          lY = [],
          NY = [],
          sY = [],
          xY = [],
          zY = [],
          PY = [],
          gY = [],
          JY = [],
          eY = [],
          KY = [],
          pY = [],
          MY = [],
          oY = [],
          jY = [],
          IY = [],
          EY = [],
          OY = [],
          BY = [],
          hY = [],
          tY = [],
          CY = [],
          qY = [],
          uY = [],
          cY = [],
          yY = [],
          WY = [],
          DY = [],
          UY = [],
          ZY = [],
          nY = [],
          vY = [],
          RY = [],
          dY = [],
          bV = [],
          LV = [],
          QV = [],
          YV = [],
          VV = [],
          HV = [],
          SV = [],
          rV = [],
          fV = [],
          mV = [],
          AV = [],
          FV = [],
          wV = [],
          XV = [],
          GV = [],
          TV = [],
          kV = [],
          iV = [],
          aV = [],
          lV = [],
          NV = [],
          sV = [],
          xV = [],
          zV = [],
          PV = [],
          gV = [],
          JV = [],
          eV = [],
          KV = [],
          pV = [],
          MV = [],
          oV = [],
          jV = [],
          IV = [],
          EV = [],
          OV = [],
          BV = [],
          hV = [],
          tV = [],
          CV = [],
          qV = [],
          uV = [],
          cV = [],
          yV = [],
          WV = [],
          DV = [],
          UV = [],
          ZV = [],
          nV = [],
          vV = [],
          RV = [],
          dV = [],
          bH = [],
          LH = [],
          QH = [],
          YH = [],
          VH = [],
          HH = [],
          SH = [],
          rH = [],
          fH = [],
          mH = [],
          AH = [],
          FH = [],
          wH = [],
          XH = [],
          GH = [],
          TH = [];
        return bb = class extends gQ {
          get diffuseTexture() {
            return (0, Yb.e)(this, Lb, "f")
          }
          set diffuseTexture(bb) {
            (0, Yb.g)(this, Lb, bb, "f")
          }
          get ambientTexture() {
            return (0, Yb.e)(this, Ab, "f")
          }
          set ambientTexture(bb) {
            (0, Yb.g)(this, Ab, bb, "f")
          }
          get opacityTexture() {
            return (0, Yb.e)(this, Xb, "f")
          }
          set opacityTexture(bb) {
            (0, Yb.g)(this, Xb, bb, "f")
          }
          get reflectionTexture() {
            return (0, Yb.e)(this, Pb, "f")
          }
          set reflectionTexture(bb) {
            (0, Yb.g)(this, Pb, bb, "f")
          }
          get emissiveTexture() {
            return (0, Yb.e)(this, gb, "f")
          }
          set emissiveTexture(bb) {
            (0, Yb.g)(this, gb, bb, "f")
          }
          get specularTexture() {
            return (0, Yb.e)(this, Jb, "f")
          }
          set specularTexture(bb) {
            (0, Yb.g)(this, Jb, bb, "f")
          }
          get bumpTexture() {
            return (0, Yb.e)(this, eb, "f")
          }
          set bumpTexture(bb) {
            (0, Yb.g)(this, eb, bb, "f")
          }
          get lightmapTexture() {
            return (0, Yb.e)(this, Kb, "f")
          }
          set lightmapTexture(bb) {
            (0, Yb.g)(this, Kb, bb, "f")
          }
          get refractionTexture() {
            return (0, Yb.e)(this, Mb, "f")
          }
          set refractionTexture(bb) {
            (0, Yb.g)(this, Mb, bb, "f")
          }
          get useAlphaFromDiffuseTexture() {
            return (0, Yb.e)(this, Ib, "f")
          }
          set useAlphaFromDiffuseTexture(bb) {
            (0, Yb.g)(this, Ib, bb, "f")
          }
          get useEmissiveAsIllumination() {
            return (0, Yb.e)(this, Eb, "f")
          }
          set useEmissiveAsIllumination(bb) {
            (0, Yb.g)(this, Eb, bb, "f")
          }
          get linkEmissiveWithDiffuse() {
            return (0, Yb.e)(this, Ob, "f")
          }
          set linkEmissiveWithDiffuse(bb) {
            (0, Yb.g)(this, Ob, bb, "f")
          }
          get useSpecularOverAlpha() {
            return (0, Yb.e)(this, Bb, "f")
          }
          set useSpecularOverAlpha(bb) {
            (0, Yb.g)(this, Bb, bb, "f")
          }
          get useReflectionOverAlpha() {
            return (0, Yb.e)(this, hb, "f")
          }
          set useReflectionOverAlpha(bb) {
            (0, Yb.g)(this, hb, bb, "f")
          }
          get disableLighting() {
            return (0, Yb.e)(this, tb, "f")
          }
          set disableLighting(bb) {
            (0, Yb.g)(this, tb, bb, "f")
          }
          get useObjectSpaceNormalMap() {
            return (0, Yb.e)(this, Cb, "f")
          }
          set useObjectSpaceNormalMap(bb) {
            (0, Yb.g)(this, Cb, bb, "f")
          }
          get useParallax() {
            return (0, Yb.e)(this, qb, "f")
          }
          set useParallax(bb) {
            (0, Yb.g)(this, qb, bb, "f")
          }
          get useParallaxOcclusion() {
            return (0, Yb.e)(this, ub, "f")
          }
          set useParallaxOcclusion(bb) {
            (0, Yb.g)(this, ub, bb, "f")
          }
          get roughness() {
            return (0, Yb.e)(this, cb, "f")
          }
          set roughness(bb) {
            (0, Yb.g)(this, cb, bb, "f")
          }
          get useLightmapAsShadowmap() {
            return (0, Yb.e)(this, yb, "f")
          }
          set useLightmapAsShadowmap(bb) {
            (0, Yb.g)(this, yb, bb, "f")
          }
          get diffuseFresnelParameters() {
            return (0, Yb.e)(this, Wb, "f")
          }
          set diffuseFresnelParameters(bb) {
            (0, Yb.g)(this, Wb, bb, "f")
          }
          get opacityFresnelParameters() {
            return (0, Yb.e)(this, Db, "f")
          }
          set opacityFresnelParameters(bb) {
            (0, Yb.g)(this, Db, bb, "f")
          }
          get reflectionFresnelParameters() {
            return (0, Yb.e)(this, Ub, "f")
          }
          set reflectionFresnelParameters(bb) {
            (0, Yb.g)(this, Ub, bb, "f")
          }
          get refractionFresnelParameters() {
            return (0, Yb.e)(this, Zb, "f")
          }
          set refractionFresnelParameters(bb) {
            (0, Yb.g)(this, Zb, bb, "f")
          }
          get emissiveFresnelParameters() {
            return (0, Yb.e)(this, nb, "f")
          }
          set emissiveFresnelParameters(bb) {
            (0, Yb.g)(this, nb, bb, "f")
          }
          get useReflectionFresnelFromSpecular() {
            return (0, Yb.e)(this, vb, "f")
          }
          set useReflectionFresnelFromSpecular(bb) {
            (0, Yb.g)(this, vb, bb, "f")
          }
          get useGlossinessFromSpecularMapAlpha() {
            return (0, Yb.e)(this, Rb, "f")
          }
          set useGlossinessFromSpecularMapAlpha(bb) {
            (0, Yb.g)(this, Rb, bb, "f")
          }
          get maxSimultaneousLights() {
            return (0, Yb.e)(this, db, "f")
          }
          set maxSimultaneousLights(bb) {
            (0, Yb.g)(this, db, bb, "f")
          }
          get invertNormalMapX() {
            return (0, Yb.e)(this, bL, "f")
          }
          set invertNormalMapX(bb) {
            (0, Yb.g)(this, bL, bb, "f")
          }
          get invertNormalMapY() {
            return (0, Yb.e)(this, LL, "f")
          }
          set invertNormalMapY(bb) {
            (0, Yb.g)(this, LL, bb, "f")
          }
          get twoSidedLighting() {
            return (0, Yb.e)(this, QL, "f")
          }
          set twoSidedLighting(bb) {
            (0, Yb.g)(this, QL, bb, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, Yb.e)(this, YL, "f")
          }
          set applyDecalMapAfterDetailMap(bb) {
            (0, Yb.g)(this, YL, bb, "f")
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          get canRenderToMRT() {
            return !0
          }
          constructor(Qb, Vb) {
            super(Qb, Vb, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || bb.ForceGLSL), this._diffuseTexture = (0, Yb.l)(this, JQ, null), Lb.set(this, ((0, Yb.l)(this, eQ), (0, Yb.l)(this, KQ, void 0))), this._ambientTexture = ((0, Yb.l)(this, pQ), (0, Yb.l)(this, MQ, null)), Ab.set(this, ((0, Yb.l)(this, oQ), (0, Yb.l)(this, jQ, void 0))), this._opacityTexture = ((0, Yb.l)(this, IQ), (0, Yb.l)(this, EQ, null)), Xb.set(this, ((0, Yb.l)(this, OQ), (0, Yb.l)(this, BQ, void 0))), this._reflectionTexture = ((0, Yb.l)(this, hQ), (0, Yb.l)(this, tQ, null)), Pb.set(this, ((0, Yb.l)(this, CQ), (0, Yb.l)(this, qQ, void 0))), this._emissiveTexture = ((0, Yb.l)(this, uQ), (0, Yb.l)(this, cQ, null)), gb.set(this, ((0, Yb.l)(this, yQ), (0, Yb.l)(this, WQ, void 0))), this._specularTexture = ((0, Yb.l)(this, DQ), (0, Yb.l)(this, UQ, null)), Jb.set(this, ((0, Yb.l)(this, ZQ), (0, Yb.l)(this, nQ, void 0))), this._bumpTexture = ((0, Yb.l)(this, vQ), (0, Yb.l)(this, RQ, null)), eb.set(this, ((0, Yb.l)(this, dQ), (0, Yb.l)(this, bY, void 0))), this._lightmapTexture = ((0, Yb.l)(this, LY), (0, Yb.l)(this, QY, null)), Kb.set(this, ((0, Yb.l)(this, YY), (0, Yb.l)(this, VY, void 0))), this._refractionTexture = ((0, Yb.l)(this, HY), (0, Yb.l)(this, SY, null)), Mb.set(this, ((0, Yb.l)(this, rY), (0, Yb.l)(this, fY, void 0))), this.ambientColor = ((0, Yb.l)(this, mY), (0, Yb.l)(this, AY, new rb.c(0, 0, 0))), this.diffuseColor = ((0, Yb.l)(this, FY), (0, Yb.l)(this, wY, new rb.c(1, 1, 1))), this.specularColor = ((0, Yb.l)(this, XY), (0, Yb.l)(this, GY, new rb.c(1, 1, 1))), this.emissiveColor = ((0, Yb.l)(this, TY), (0, Yb.l)(this, kY, new rb.c(0, 0, 0))), this.specularPower = ((0, Yb.l)(this, iY), (0, Yb.l)(this, aY, 64)), this._useAlphaFromDiffuseTexture = ((0, Yb.l)(this, lY), (0, Yb.l)(this, NY, !1)), Ib.set(this, ((0, Yb.l)(this, sY), (0, Yb.l)(this, xY, void 0))), this._useEmissiveAsIllumination = ((0, Yb.l)(this, zY), (0, Yb.l)(this, PY, !1)), Eb.set(this, ((0, Yb.l)(this, gY), (0, Yb.l)(this, JY, void 0))), this._linkEmissiveWithDiffuse = ((0, Yb.l)(this, eY), (0, Yb.l)(this, KY, !1)), Ob.set(this, ((0, Yb.l)(this, pY), (0, Yb.l)(this, MY, void 0))), this._useSpecularOverAlpha = ((0, Yb.l)(this, oY), (0, Yb.l)(this, jY, !1)), Bb.set(this, ((0, Yb.l)(this, IY), (0, Yb.l)(this, EY, void 0))), this._useReflectionOverAlpha = ((0, Yb.l)(this, OY), (0, Yb.l)(this, BY, !1)), hb.set(this, ((0, Yb.l)(this, hY), (0, Yb.l)(this, tY, void 0))), this._disableLighting = ((0, Yb.l)(this, CY), (0, Yb.l)(this, qY, !1)), tb.set(this, ((0, Yb.l)(this, uY), (0, Yb.l)(this, cY, void 0))), this._useObjectSpaceNormalMap = ((0, Yb.l)(this, yY), (0, Yb.l)(this, WY, !1)), Cb.set(this, ((0, Yb.l)(this, DY), (0, Yb.l)(this, UY, void 0))), this._useParallax = ((0, Yb.l)(this, ZY), (0, Yb.l)(this, nY, !1)), qb.set(this, ((0, Yb.l)(this, vY), (0, Yb.l)(this, RY, void 0))), this._useParallaxOcclusion = ((0, Yb.l)(this, dY), (0, Yb.l)(this, bV, !1)), ub.set(this, ((0, Yb.l)(this, LV), (0, Yb.l)(this, QV, void 0))), this.parallaxScaleBias = ((0, Yb.l)(this, YV), (0, Yb.l)(this, VV, .05)), this._roughness = ((0, Yb.l)(this, HV), (0, Yb.l)(this, SV, 0)), cb.set(this, ((0, Yb.l)(this, rV), (0, Yb.l)(this, fV, void 0))), this.indexOfRefraction = ((0, Yb.l)(this, mV), (0, Yb.l)(this, AV, .98)), this.invertRefractionY = ((0, Yb.l)(this, FV), (0, Yb.l)(this, wV, !0)), this.alphaCutOff = ((0, Yb.l)(this, XV), (0, Yb.l)(this, GV, .4)), this._useLightmapAsShadowmap = ((0, Yb.l)(this, TV), (0, Yb.l)(this, kV, !1)), yb.set(this, ((0, Yb.l)(this, iV), (0, Yb.l)(this, aV, void 0))), this._diffuseFresnelParameters = ((0, Yb.l)(this, lV), (0, Yb.l)(this, NV, void 0)), Wb.set(this, ((0, Yb.l)(this, sV), (0, Yb.l)(this, xV, void 0))), this._opacityFresnelParameters = ((0, Yb.l)(this, zV), (0, Yb.l)(this, PV, void 0)), Db.set(this, ((0, Yb.l)(this, gV), (0, Yb.l)(this, JV, void 0))), this._reflectionFresnelParameters = ((0, Yb.l)(this, eV), (0, Yb.l)(this, KV, void 0)), Ub.set(this, ((0, Yb.l)(this, pV), (0, Yb.l)(this, MV, void 0))), this._refractionFresnelParameters = ((0, Yb.l)(this, oV), (0, Yb.l)(this, jV, void 0)), Zb.set(this, ((0, Yb.l)(this, IV), (0, Yb.l)(this, EV, void 0))), this._emissiveFresnelParameters = ((0, Yb.l)(this, OV), (0, Yb.l)(this, BV, void 0)), nb.set(this, ((0, Yb.l)(this, hV), (0, Yb.l)(this, tV, void 0))), this._useReflectionFresnelFromSpecular = ((0, Yb.l)(this, CV), (0, Yb.l)(this, qV, !1)), vb.set(this, ((0, Yb.l)(this, uV), (0, Yb.l)(this, cV, void 0))), this._useGlossinessFromSpecularMapAlpha = ((0, Yb.l)(this, yV), (0, Yb.l)(this, WV, !1)), Rb.set(this, ((0, Yb.l)(this, DV), (0, Yb.l)(this, UV, void 0))), this._maxSimultaneousLights = ((0, Yb.l)(this, ZV), (0, Yb.l)(this, nV, 4)), db.set(this, ((0, Yb.l)(this, vV), (0, Yb.l)(this, RV, void 0))), this._invertNormalMapX = ((0, Yb.l)(this, dV), (0, Yb.l)(this, bH, !1)), bL.set(this, ((0, Yb.l)(this, LH), (0, Yb.l)(this, QH, void 0))), this._invertNormalMapY = ((0, Yb.l)(this, YH), (0, Yb.l)(this, VH, !1)), LL.set(this, ((0, Yb.l)(this, HH), (0, Yb.l)(this, SH, void 0))), this._twoSidedLighting = ((0, Yb.l)(this, rH), (0, Yb.l)(this, fH, !1)), QL.set(this, ((0, Yb.l)(this, mH), (0, Yb.l)(this, AH, void 0))), this._applyDecalMapAfterDetailMap = ((0, Yb.l)(this, FH), (0, Yb.l)(this, wH, !1)), YL.set(this, ((0, Yb.l)(this, XH), (0, Yb.l)(this, GH, void 0))), this._vertexPullingMetadata = ((0, Yb.l)(this, TH), null), this._renderTargets = new Hb.f(16), this._globalAmbientColor = new rb.c(0, 0, 0), this._cacheHasRenderTargetTextures = !1, this.detailMap = new ib.b(this), this._attachImageProcessingConfiguration(null), this.prePassConfiguration = new mb.d, this.getRenderTargetTextures = () => (this._renderTargets.reset(), bb.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), bb.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && this._renderTargets.push(this._refractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets)
          }
          get hasRenderTargetTextures() {
            return !!(bb.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || (!!(bb.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          getClassName() {
            return "StandardMaterial"
          }
          needAlphaBlending() {
            return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
          }
          needAlphaTesting() {
            return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === wb.c.MATERIAL_ALPHATEST)
          }
          _shouldUseAlphaFromDiffuseTexture() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== wb.c.MATERIAL_OPAQUE
          }
          _hasAlphaChannel() {
            return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
          }
          getAlphaTestTexture() {
            return this._diffuseTexture
          }
          isReadyForSubMesh(Lb, Qb) {
            let Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const Vb = Qb._drawWrapper;
            if (Vb.effect && this.isFrozen && Vb._wasPreviouslyReady && Vb._wasPreviouslyUsingInstances === Yb) return !0;
            Qb.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Qb.materialDefines = new ob(this._eventInfo.defineNames));
            const Hb = this.N_(),
              Sb = Qb.materialDefines;
            if (this._isReadyForSubMesh(Qb)) return !0;
            const rb = Hb.MG();
            if (Sb._needNormals = (0, Nb.ab)(Hb, Lb, Sb, !0, this._maxSimultaneousLights, this._disableLighting), !(0, Nb.c)(Hb, Lb, this._maxSimultaneousLights, this._disableLighting)) return !1;
            (0, Nb.hb)(Hb, Sb);
            const Ab = this.needAlphaBlendingForMesh(Lb) && this.N_().useOrderIndependentTransparency;
            if ((0, Nb.ob)(Hb, Sb, this.canRenderToMRT && !Ab), (0, Nb.kb)(Hb, Sb, Ab), zb.e.PrepareDefines(rb.currentRenderPassId, Lb, Sb), Sb._areTexturesDirty) {
              this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Sb._needUVs = !1;
              for (let bb = 1; bb <= 6; ++bb) Sb["MAINUV" + bb] = !1;
              if (Hb.texturesEnabled) {
                if (Sb.DIFFUSEDIRECTUV = 0, Sb.BUMPDIRECTUV = 0, Sb.AMBIENTDIRECTUV = 0, Sb.OPACITYDIRECTUV = 0, Sb.EMISSIVEDIRECTUV = 0, Sb.SPECULARDIRECTUV = 0, Sb.LIGHTMAPDIRECTUV = 0, this._diffuseTexture && bb.DiffuseTextureEnabled) {
                  if (!this._diffuseTexture.isReadyOrNotBlocking()) return !1;
                  (0, Nb.db)(this._diffuseTexture, Sb, "DIFFUSE")
                } else Sb.DIFFUSE = !1;
                if (this._ambientTexture && bb.AmbientTextureEnabled) {
                  if (!this._ambientTexture.isReadyOrNotBlocking()) return !1;
                  (0, Nb.db)(this._ambientTexture, Sb, "AMBIENT")
                } else Sb.AMBIENT = !1;
                if (this._opacityTexture && bb.OpacityTextureEnabled) {
                  if (!this._opacityTexture.isReadyOrNotBlocking()) return !1;
                  (0, Nb.db)(this._opacityTexture, Sb, "OPACITY"), Sb.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
                } else Sb.OPACITY = !1;
                if (this._reflectionTexture && bb.ReflectionTextureEnabled ? (Sb.ROUGHNESS = this._roughness > 0, Sb.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (Sb.ROUGHNESS = !1, Sb.REFLECTIONOVERALPHA = !1), !(0, Nb.$)(Hb, this._reflectionTexture, Sb)) return !1;
                if (this._emissiveTexture && bb.EmissiveTextureEnabled) {
                  if (!this._emissiveTexture.isReadyOrNotBlocking()) return !1;
                  (0, Nb.db)(this._emissiveTexture, Sb, "EMISSIVE")
                } else Sb.EMISSIVE = !1;
                if (this._lightmapTexture && bb.LightmapTextureEnabled) {
                  if (!this._lightmapTexture.isReadyOrNotBlocking()) return !1;
                  (0, Nb.db)(this._lightmapTexture, Sb, "LIGHTMAP"), Sb.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Sb.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
                } else Sb.LIGHTMAP = !1;
                if (this._specularTexture && bb.SpecularTextureEnabled) {
                  if (!this._specularTexture.isReadyOrNotBlocking()) return !1;
                  (0, Nb.db)(this._specularTexture, Sb, "SPECULAR"), Sb.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
                } else Sb.SPECULAR = !1;
                if (Hb.MG().getCaps().standardDerivatives && this._bumpTexture && bb.BumpTextureEnabled) {
                  if (!this._bumpTexture.isReady()) return !1;
                  (0, Nb.db)(this._bumpTexture, Sb, "BUMP"), Sb.PARALLAX = this._useParallax, Sb.PARALLAX_RHS = Hb.useRightHandedSystem, Sb.PARALLAXOCCLUSION = this._useParallaxOcclusion, Sb.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
                } else Sb.BUMP = !1, Sb.PARALLAX = !1, Sb.PARALLAX_RHS = !1, Sb.PARALLAXOCCLUSION = !1;
                if (this._refractionTexture && bb.RefractionTextureEnabled) {
                  if (!this._refractionTexture.isReadyOrNotBlocking()) return !1;
                  Sb._needUVs = !0, Sb.REFRACTION = !0, Sb.REFRACTIONMAP_3D = this._refractionTexture.isCube, Sb.RGBDREFRACTION = this._refractionTexture.isRGBD, Sb.USE_LOCAL_REFRACTIONMAP_CUBIC = !!this._refractionTexture.boundingBoxSize
                } else Sb.REFRACTION = !1;
                Sb.TWOSIDEDLIGHTING = !this._backFaceCulling && this._twoSidedLighting
              } else Sb.DIFFUSE = !1, Sb.AMBIENT = !1, Sb.OPACITY = !1, Sb.REFLECTION = !1, Sb.EMISSIVE = !1, Sb.LIGHTMAP = !1, Sb.BUMP = !1, Sb.REFRACTION = !1;
              Sb.ALPHAFROMDIFFUSE = this._shouldUseAlphaFromDiffuseTexture(), Sb.EMISSIVEASILLUMINATION = this._useEmissiveAsIllumination, Sb.LINKEMISSIVEWITHDIFFUSE = this._linkEmissiveWithDiffuse, Sb.SPECULAROVERALPHA = this._useSpecularOverAlpha, Sb.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Sb.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== this.transparencyMode, Sb.ALPHABLEND = null === this.transparencyMode || this.needAlphaBlendingForMesh(Lb), Sb.TEXTURE_REPETITION_MODE = rb.version > 1 || rb.isWebGPU ? this.textureRepetitionMode : 0
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Sb, this._eventInfo.subMesh = Qb, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Sb._areImageProcessingDirty && this._imageProcessingConfiguration) {
              if (!this._imageProcessingConfiguration.isReady()) return !1;
              this._imageProcessingConfiguration.prepareDefines(Sb), Sb.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, Sb.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
            }
            if (Sb._areFresnelDirty && (bb.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (Sb.DIFFUSEFRESNEL = this._diffuseFresnelParameters && this._diffuseFresnelParameters.isEnabled, Sb.OPACITYFRESNEL = this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled, Sb.REFLECTIONFRESNEL = this._reflectionFresnelParameters && this._reflectionFresnelParameters.isEnabled, Sb.REFLECTIONFRESNELFROMSPECULAR = this._useReflectionFresnelFromSpecular, Sb.REFRACTIONFRESNEL = this._refractionFresnelParameters && this._refractionFresnelParameters.isEnabled, Sb.EMISSIVEFRESNEL = this._emissiveFresnelParameters && this._emissiveFresnelParameters.isEnabled, Sb._needNormals = !0, Sb.FRESNEL = !0) : Sb.FRESNEL = !1), Sb.AREALIGHTUSED || Sb.CLUSTLIGHT_BATCH)
              for (let bb = 0; bb < Lb.lightSources.length; bb++)
                if (!Lb.lightSources[bb]._isReady()) return !1;
            (0, Nb.fb)(Lb, Hb, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Lb), Sb, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Qb.getRenderingMesh(), this._isVertexOutputInvariant), (0, Nb._)(Hb, rb, this, Sb, Yb, null, Qb.getRenderingMesh().hasThinInstances), this._eventInfo.defines = Sb, this._eventInfo.mesh = Lb, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Nb.W)(Lb, Sb, !0, !0, !0), this._callbackPluginEventPrepareDefines(this._eventInfo);
            let wb = !1;
            if (Sb.isDirty) {
              const Yb = Sb._areLightsDisposed;
              Sb.markAsProcessed();
              const Vb = new kb.b;
              Sb.REFLECTION && Vb.addFallback(0, "REFLECTION"), Sb.SPECULAR && Vb.addFallback(0, "SPECULAR"), Sb.BUMP && Vb.addFallback(0, "BUMP"), Sb.PARALLAX && Vb.addFallback(1, "PARALLAX"), Sb.PARALLAX_RHS && Vb.addFallback(1, "PARALLAX_RHS"), Sb.PARALLAXOCCLUSION && Vb.addFallback(0, "PARALLAXOCCLUSION"), Sb.SPECULAROVERALPHA && Vb.addFallback(0, "SPECULAROVERALPHA"), Sb.FOG && Vb.addFallback(1, "FOG"), Sb.POINTSIZE && Vb.addFallback(0, "POINTSIZE"), Sb.LOGARITHMICDEPTH && Vb.addFallback(0, "LOGARITHMICDEPTH"), (0, Nb.D)(Sb, Vb, this._maxSimultaneousLights), Sb.SPECULARTERM && Vb.addFallback(0, "SPECULARTERM"), Sb.DIFFUSEFRESNEL && Vb.addFallback(1, "DIFFUSEFRESNEL"), Sb.OPACITYFRESNEL && Vb.addFallback(2, "OPACITYFRESNEL"), Sb.REFLECTIONFRESNEL && Vb.addFallback(3, "REFLECTIONFRESNEL"), Sb.EMISSIVEFRESNEL && Vb.addFallback(4, "EMISSIVEFRESNEL"), Sb.FRESNEL && Vb.addFallback(4, "FRESNEL"), Sb.MULTIVIEW && Vb.addFallback(0, "MULTIVIEW");
              const Ab = [fb.j.PositionKind];
              Sb.NORMAL && Ab.push(fb.j.NormalKind), Sb.TANGENT && Ab.push(fb.j.TangentKind);
              for (let bb = 1; bb <= 6; ++bb) Sb["UV" + bb] && Ab.push(`uv${1===bb?"":bb}`);
              Sb.VERTEXCOLOR && Ab.push(fb.j.ColorKind), (0, Nb.K)(Ab, Lb, Sb, Vb), (0, Nb.N)(Ab, Sb), (0, Nb.R)(Ab, Lb, Sb), (0, Nb.G)(Ab, Lb, Sb);
              let Xb = "default";
              const Gb = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vSpecularInfos", "vBumpInfos", "vLightmapInfos", "vRefractionInfos", "mBones", "diffuseMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "specularMatrix", "bumpMatrix", "normalMatrix", "lightmapMatrix", "refractionMatrix", "diffuseLeftColor", "diffuseRightColor", "opacityParts", "reflectionLeftColor", "reflectionRightColor", "emissiveLeftColor", "emissiveRightColor", "refractionLeftColor", "refractionRightColor", "vRefractionPosition", "vRefractionSize", "logarithmicDepthConstant", "vTangentSpaceParams", "alphaCutOff", "boneTextureInfo", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
                Tb = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
              (0, Nb.sb)(Gb, Tb, !1);
              const ib = ["Material", "Scene", "Mesh"],
                sb = {
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  maxSimultaneousMorphTargets: Sb.NUM_MORPH_INFLUENCERS
                };
              if (this._eventInfo.fallbacks = Vb, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = Sb, this._eventInfo.uniforms = Gb, this._eventInfo.attributes = Ab, this._eventInfo.samplers = Tb, this._eventInfo.uniformBuffersNames = ib, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Lb, this._eventInfo.indexParameters = sb, this._callbackPluginEventGeneric(128, this._eventInfo), zb.e.AddUniformsAndSamplers(Gb, Tb), mb.d.AddUniforms(Gb), mb.d.AddSamplers(Tb), Fb.c && (Fb.c.PrepareUniforms(Gb, Sb), Fb.c.PrepareSamplers(Tb, Sb)), (0, Nb.vb)({
                  uniformsNames: Gb,
                  uniformBuffersNames: ib,
                  samplers: Tb,
                  defines: Sb,
                  maxSimultaneousLights: this._maxSimultaneousLights,
                  shaderLanguage: this._shaderLanguage
                }), (0, ab.b)(Gb), this._useVertexPulling) {
                const bb = Qb.getRenderingMesh(),
                  Lb = bb?.geometry;
                Lb && (this._vertexPullingMetadata = (0, lb.i)(Lb), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((bb, Lb) => {
                  Gb.push(`vp_${Lb}_info`)
                })))
              } else this._vertexPullingMetadata = null;
              const xb = {};
              this.customShaderNameResolve && (Xb = this.customShaderNameResolve(Xb, Gb, ib, Tb, Sb, Ab, xb));
              const Pb = Sb.toString(),
                gb = Qb.effect,
                Jb = Hb.MG().createEffect(Xb, {
                  attributes: Ab,
                  uniformsNames: Gb,
                  uniformBuffersNames: ib,
                  samplers: Tb,
                  defines: Pb,
                  fallbacks: Vb,
                  onCompiled: this.onCompiled,
                  onError: this.onError,
                  indexParameters: sb,
                  processFinalCode: xb.processFinalCode,
                  processCodeAfterIncludes: this._eventInfo.customCode,
                  multiTarget: Sb.PREPASS,
                  shaderLanguage: this._shaderLanguage,
                  extraInitializationsAsync: bb._ShaderLoader.getLoadCallback(this._shaderLanguage)
                }, rb);
              if (this._eventInfo.customCode = void 0, Jb)
                if (this._onEffectCreatedObservable && (pb.effect = Jb, pb.subMesh = Qb, this._onEffectCreatedObservable.notifyObservers(pb)), this.allowShaderHotSwapping && gb && !Jb.isReady()) {
                  if (Sb.markAsUnprocessed(), wb = this.isFrozen, Yb) return Sb._areLightsDisposed = !0, !1
                } else Hb.resetCachedMaterial(), Qb.setEffect(Jb, Sb, this._materialContext)
            }
            return !(!Qb.effect || !Qb.effect.isReady()) && (Sb._renderId = Hb.getRenderId(), Vb._wasPreviouslyReady = !wb, Vb._wasPreviouslyUsingInstances = Yb, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const bb = this._uniformBuffer;
            bb.addUniform("diffuseLeftColor", 4), bb.addUniform("diffuseRightColor", 4), bb.addUniform("opacityParts", 4), bb.addUniform("reflectionLeftColor", 4), bb.addUniform("reflectionRightColor", 4), bb.addUniform("refractionLeftColor", 4), bb.addUniform("refractionRightColor", 4), bb.addUniform("emissiveLeftColor", 4), bb.addUniform("emissiveRightColor", 4), bb.addUniform("vDiffuseInfos", 2), bb.addUniform("vAmbientInfos", 2), bb.addUniform("vOpacityInfos", 2), bb.addUniform("vEmissiveInfos", 2), bb.addUniform("vLightmapInfos", 2), bb.addUniform("vSpecularInfos", 2), bb.addUniform("vBumpInfos", 3), bb.addUniform("diffuseMatrix", 16), bb.addUniform("ambientMatrix", 16), bb.addUniform("opacityMatrix", 16), bb.addUniform("emissiveMatrix", 16), bb.addUniform("lightmapMatrix", 16), bb.addUniform("specularMatrix", 16), bb.addUniform("bumpMatrix", 16), bb.addUniform("vTangentSpaceParams", 2), bb.addUniform("pointSize", 1), bb.addUniform("alphaCutOff", 1), bb.addUniform("refractionMatrix", 16), bb.addUniform("vRefractionInfos", 4), bb.addUniform("vRefractionPosition", 3), bb.addUniform("vRefractionSize", 3), bb.addUniform("vSpecularColor", 4), bb.addUniform("vEmissiveColor", 3), bb.addUniform("vDiffuseColor", 4), bb.addUniform("vAmbientColor", 3), bb.addUniform("cameraInfo", 4), bb.addUniform("vTextureRepetitionHexTilingParams", 4), (0, Nb.qb)(bb, !1, !0), super.buildUniformLayout()
          }
          bindForSubMesh(Lb, Qb, Yb) {
            const Vb = this.N_(),
              Hb = Yb.materialDefines;
            if (!Hb) return;
            const fb = Yb.effect;
            if (!fb) return;
            this._activeEffect = fb, Qb.getMeshUniformBuffer().bindToEffect(fb, "Mesh"), Qb.transferToEffect(Lb), this._uniformBuffer.bindToEffect(fb, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Vb, Qb, Lb, this.isFrozen), zb.e.Bind(Vb.MG().currentRenderPassId, this._activeEffect, Qb, Lb, this);
            const mb = Vb.activeCamera;
            mb ? this._uniformBuffer.updateFloat4("cameraInfo", mb.minZ, mb.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Ab = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Ab[0], Ab[1], Ab[2], Ab[3]), this._eventInfo.subMesh = Yb, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Hb.OBJECTSPACE_NORMALMAP && (Lb.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Fb = this._mustRebind(Vb, fb, Yb, Qb.visibility),
              wb = Vb.MG()._features.needToAlwaysBindUniformBuffers;
            (0, Nb.g)(Qb, fb), this._vertexPullingMetadata && (0, lb.e)(fb, this._vertexPullingMetadata);
            const Xb = this._uniformBuffer;
            if (Fb) {
              if (this.bindViewProjection(fb), !Xb.useUbo || !this.isFrozen || !Xb.isSync || Yb._drawWrapper._forceRebindOnNextCall) {
                if (bb.FresnelEnabled && Hb.FRESNEL) {
                  if (this.diffuseFresnelParameters && this.diffuseFresnelParameters.isEnabled && (Xb.updateColor4("diffuseLeftColor", this.diffuseFresnelParameters.leftColor, this.diffuseFresnelParameters.power), Xb.updateColor4("diffuseRightColor", this.diffuseFresnelParameters.rightColor, this.diffuseFresnelParameters.bias)), this.opacityFresnelParameters && this.opacityFresnelParameters.isEnabled) {
                    const bb = rb.l.Color3[0];
                    bb.set(this.opacityFresnelParameters.leftColor.toLuminance(), this.opacityFresnelParameters.rightColor.toLuminance(), this.opacityFresnelParameters.bias), Xb.updateColor4("opacityParts", bb, this.opacityFresnelParameters.power)
                  }
                  this.reflectionFresnelParameters && this.reflectionFresnelParameters.isEnabled && (Xb.updateColor4("reflectionLeftColor", this.reflectionFresnelParameters.leftColor, this.reflectionFresnelParameters.power), Xb.updateColor4("reflectionRightColor", this.reflectionFresnelParameters.rightColor, this.reflectionFresnelParameters.bias)), this.refractionFresnelParameters && this.refractionFresnelParameters.isEnabled && (Xb.updateColor4("refractionLeftColor", this.refractionFresnelParameters.leftColor, this.refractionFresnelParameters.power), Xb.updateColor4("refractionRightColor", this.refractionFresnelParameters.rightColor, this.refractionFresnelParameters.bias)), this.emissiveFresnelParameters && this.emissiveFresnelParameters.isEnabled && (Xb.updateColor4("emissiveLeftColor", this.emissiveFresnelParameters.leftColor, this.emissiveFresnelParameters.power), Xb.updateColor4("emissiveRightColor", this.emissiveFresnelParameters.rightColor, this.emissiveFresnelParameters.bias))
                }
                if (Hb.ALPHATEST && Xb.updateFloat("alphaCutOff", this.alphaCutOff), Vb.texturesEnabled && (this._diffuseTexture && bb.DiffuseTextureEnabled && (Xb.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, Nb.B)(this._diffuseTexture, Xb, "diffuse")), this._ambientTexture && bb.AmbientTextureEnabled && (Xb.updateFloat2("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level), (0, Nb.B)(this._ambientTexture, Xb, "ambient")), this._opacityTexture && bb.OpacityTextureEnabled && (Xb.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, Nb.B)(this._opacityTexture, Xb, "opacity")), (0, Nb.n)(Vb, Hb, Xb, rb.c.White(), this._reflectionTexture, !1, !1, !0, !1, !1, !1, this.roughness), this._reflectionTexture && bb.ReflectionTextureEnabled || Xb.updateFloat2("vReflectionInfos", 0, this.roughness), this._emissiveTexture && bb.EmissiveTextureEnabled && (Xb.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, Nb.B)(this._emissiveTexture, Xb, "emissive")), this._lightmapTexture && bb.LightmapTextureEnabled && (Xb.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, Nb.B)(this._lightmapTexture, Xb, "lightmap")), this._specularTexture && bb.SpecularTextureEnabled && (Xb.updateFloat2("vSpecularInfos", this._specularTexture.coordinatesIndex, this._specularTexture.level), (0, Nb.B)(this._specularTexture, Xb, "specular")), this._bumpTexture && Vb.MG().getCaps().standardDerivatives && bb.BumpTextureEnabled && (Xb.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, 1 / this._bumpTexture.level, this.parallaxScaleBias), (0, Nb.B)(this._bumpTexture, Xb, "bump"), Vb._mirroredCameraPosition ? Xb.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Xb.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), this._refractionTexture && bb.RefractionTextureEnabled)) {
                  let bb = 1;
                  if (this._refractionTexture.isCube || (Xb.OYb("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (bb = this._refractionTexture.depth)), Xb.updateFloat4("vRefractionInfos", this._refractionTexture.level, this.indexOfRefraction, bb, this.invertRefractionY ? -1 : 1), this._refractionTexture.boundingBoxSize) {
                    const bb = this._refractionTexture;
                    Xb.updateVector3("vRefractionPosition", bb.boundingBoxPosition), Xb.updateVector3("vRefractionSize", bb.boundingBoxSize)
                  }
                }
                this.pointsCloud && Xb.updateFloat("pointSize", this.pointSize), Xb.updateColor4("vSpecularColor", this.specularColor, this.specularPower), Xb.updateColor3("vEmissiveColor", bb.EmissiveTextureEnabled ? this.emissiveColor : rb.c.BlackReadOnly), Xb.updateColor4("vDiffuseColor", this.diffuseColor, this.alpha), Vb.ambientColor.multiplyToRef(this.ambientColor, this._globalAmbientColor), Xb.updateColor3("vAmbientColor", this._globalAmbientColor)
              }
              Vb.texturesEnabled && (this._diffuseTexture && bb.DiffuseTextureEnabled && fb.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && bb.AmbientTextureEnabled && fb.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && bb.OpacityTextureEnabled && fb.setTexture("opacitySampler", this._opacityTexture), this._reflectionTexture && bb.ReflectionTextureEnabled && (this._reflectionTexture.isCube ? fb.setTexture("reflectionCubeSampler", this._reflectionTexture) : fb.setTexture("reflection2DSampler", this._reflectionTexture)), this._emissiveTexture && bb.EmissiveTextureEnabled && fb.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && bb.LightmapTextureEnabled && fb.setTexture("lightmapSampler", this._lightmapTexture), this._specularTexture && bb.SpecularTextureEnabled && fb.setTexture("specularSampler", this._specularTexture), this._bumpTexture && Vb.MG().getCaps().standardDerivatives && bb.BumpTextureEnabled && fb.setTexture("bumpSampler", this._bumpTexture), this._refractionTexture && bb.RefractionTextureEnabled && (this._refractionTexture.isCube ? fb.setTexture("refractionCubeSampler", this._refractionTexture) : fb.setTexture("refraction2DSampler", this._refractionTexture))), this.N_().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Qb) && this.N_().depthPeelingRenderer.bind(fb), this._eventInfo.subMesh = Yb, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, ab.e)(fb, this, Vb), this.bindEyePosition(fb)
            } else wb && (this._needToBindSceneUbo = !0);
            !Fb && this.isFrozen && !wb || !Vb.lightsEnabled || this._disableLighting || (0, Nb.q)(Vb, Qb, fb, Hb, this._maxSimultaneousLights), !Fb && this.isFrozen || ((Vb.fogEnabled && Qb.applyFog && Vb.fogMode !== Sb.g.FOGMODE_NONE || this._reflectionTexture || this._refractionTexture || Qb.receiveShadows || Hb.PREPASS || Hb.CLUSTLIGHT_BATCH) && this.bindView(fb), (0, Nb.k)(Vb, Qb, fb), Hb.NUM_MORPH_INFLUENCERS && (0, Nb.u)(Qb, fb), Hb.BAKED_VERTEX_ANIMATION_TEXTURE && Qb.bakedVertexAnimationManager?.bind(fb, Hb.INSTANCES), this.useLogarithmicDepth && (0, Nb.r)(Hb, fb, Vb), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(this._activeEffect)), this._afterBind(Qb, this._activeEffect, Yb), Xb.update()
          }
          _canBindRunFollower(Lb, Qb, Yb, Vb, Hb) {
            const Sb = Lb.prePassRenderer;
            return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === bb.prototype.isReadyForSubMesh && this.bindForSubMesh === bb.prototype.bindForSubMesh && this._mustRebind === Gb.d.prototype._mustRebind && !(!this.backFaceCulling && this.separateCullingPass) && !(this.pluginManager && 0 !== this.pluginManager._activePluginsForExtraEvents.length) && !this._vertexPullingMetadata && !Qb._features.needToAlwaysBindUniformBuffers && !(Sb && Sb.enabled && Sb.currentRTisSceneRT) && !zb.e._Configurations[Qb.currentRenderPassId] && !Vb.materialDefines?.OBJECTSPACE_NORMALMAP && !Yb.skeleton && !Hb._bonesComputationForcedToCPU
          }
          _bindRunFollower(bb, Lb, Qb, Yb) {
            this._activeEffect = Yb, Lb.getMeshUniformBuffer().bindToEffect(Yb, "Mesh"), Lb.transferToEffect(bb);
            const Vb = this._uniformBuffer;
            Vb.bindToEffect(Yb, "Material");
            const Hb = this._scene.activeCamera;
            Hb ? Vb.updateFloat4("cameraInfo", Hb.minZ, Hb.maxZ, 0, 0) : Vb.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Sb = this.textureRepetitionHexTilingParams;
            Vb.updateFloat4("vTextureRepetitionHexTilingParams", Sb[0], Sb[1], Sb[2], Sb[3]), this._afterBind(Lb, Yb, Qb), Vb.update()
          }
          getAnimatables() {
            const bb = super.getAnimatables();
            return this._diffuseTexture && this._diffuseTexture.animations && this._diffuseTexture.animations.length > 0 && bb.push(this._diffuseTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && bb.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && bb.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && bb.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && bb.push(this._emissiveTexture), this._specularTexture && this._specularTexture.animations && this._specularTexture.animations.length > 0 && bb.push(this._specularTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && bb.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && bb.push(this._lightmapTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && bb.push(this._refractionTexture), bb
          }
          getActiveTextures() {
            const bb = super.getActiveTextures();
            return this._diffuseTexture && bb.push(this._diffuseTexture), this._ambientTexture && bb.push(this._ambientTexture), this._opacityTexture && bb.push(this._opacityTexture), this._reflectionTexture && bb.push(this._reflectionTexture), this._emissiveTexture && bb.push(this._emissiveTexture), this._specularTexture && bb.push(this._specularTexture), this._bumpTexture && bb.push(this._bumpTexture), this._lightmapTexture && bb.push(this._lightmapTexture), this._refractionTexture && bb.push(this._refractionTexture), bb
          }
          hasTexture(bb) {
            return !!super.hasTexture(bb) || (this._diffuseTexture === bb || (this._ambientTexture === bb || (this._opacityTexture === bb || (this._reflectionTexture === bb || (this._emissiveTexture === bb || (this._specularTexture === bb || (this._bumpTexture === bb || (this._lightmapTexture === bb || this._refractionTexture === bb))))))))
          }
          dispose(bb, Lb) {
            Lb && (this._diffuseTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._specularTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._refractionTexture?.dispose()), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(bb, Lb)
          }
          clone(Lb) {
            let Qb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const Vb = sb.b.Clone((() => new bb(Lb, this.N_())), this, {
              cloneTexturesOnlyOnce: Qb
            });
            return Vb.name = Lb, Vb.id = Lb, this.stencil.copyTo(Vb.stencil), this._clonePlugins(Vb, Yb), Vb
          }
          static Parse(Lb, Qb, Yb) {
            const Vb = sb.b.Parse((() => new bb(Lb.name, Qb)), Lb, Qb, Yb);
            return Lb.stencil && Vb.stencil.parse(Lb.stencil, Qb, Yb), wb.c._ParsePlugins(Lb, Vb, Qb, Yb), Vb
          }
          static get DiffuseTextureEnabled() {
            return Tb.c.DiffuseTextureEnabled
          }
          static set DiffuseTextureEnabled(bb) {
            Tb.c.DiffuseTextureEnabled = bb
          }
          static get DetailTextureEnabled() {
            return Tb.c.DetailTextureEnabled
          }
          static set DetailTextureEnabled(bb) {
            Tb.c.DetailTextureEnabled = bb
          }
          static get AmbientTextureEnabled() {
            return Tb.c.AmbientTextureEnabled
          }
          static set AmbientTextureEnabled(bb) {
            Tb.c.AmbientTextureEnabled = bb
          }
          static get OpacityTextureEnabled() {
            return Tb.c.OpacityTextureEnabled
          }
          static set OpacityTextureEnabled(bb) {
            Tb.c.OpacityTextureEnabled = bb
          }
          static get ReflectionTextureEnabled() {
            return Tb.c.ReflectionTextureEnabled
          }
          static set ReflectionTextureEnabled(bb) {
            Tb.c.ReflectionTextureEnabled = bb
          }
          static get EmissiveTextureEnabled() {
            return Tb.c.EmissiveTextureEnabled
          }
          static set EmissiveTextureEnabled(bb) {
            Tb.c.EmissiveTextureEnabled = bb
          }
          static get SpecularTextureEnabled() {
            return Tb.c.SpecularTextureEnabled
          }
          static set SpecularTextureEnabled(bb) {
            Tb.c.SpecularTextureEnabled = bb
          }
          static get BumpTextureEnabled() {
            return Tb.c.BumpTextureEnabled
          }
          static set BumpTextureEnabled(bb) {
            Tb.c.BumpTextureEnabled = bb
          }
          static get LightmapTextureEnabled() {
            return Tb.c.LightmapTextureEnabled
          }
          static set LightmapTextureEnabled(bb) {
            Tb.c.LightmapTextureEnabled = bb
          }
          static get RefractionTextureEnabled() {
            return Tb.c.RefractionTextureEnabled
          }
          static set RefractionTextureEnabled(bb) {
            Tb.c.RefractionTextureEnabled = bb
          }
          static get ColorGradingTextureEnabled() {
            return Tb.c.ColorGradingTextureEnabled
          }
          static set ColorGradingTextureEnabled(bb) {
            Tb.c.ColorGradingTextureEnabled = bb
          }
          static get FresnelEnabled() {
            return Tb.c.FresnelEnabled
          }
          static set FresnelEnabled(bb) {
            Tb.c.FresnelEnabled = bb
          }
        }, Lb = new WeakMap, Ab = new WeakMap, Xb = new WeakMap, Pb = new WeakMap, gb = new WeakMap, Jb = new WeakMap, eb = new WeakMap, Kb = new WeakMap, Mb = new WeakMap, Ib = new WeakMap, Eb = new WeakMap, Ob = new WeakMap, Bb = new WeakMap, hb = new WeakMap, tb = new WeakMap, Cb = new WeakMap, qb = new WeakMap, ub = new WeakMap, cb = new WeakMap, yb = new WeakMap, Wb = new WeakMap, Db = new WeakMap, Ub = new WeakMap, Zb = new WeakMap, nb = new WeakMap, vb = new WeakMap, Rb = new WeakMap, db = new WeakMap, bL = new WeakMap, LL = new WeakMap, QL = new WeakMap, YL = new WeakMap, (() => {
          const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(gQ[Symbol.metadata] ?? null) : void 0;
          VL = [(0, Vb.x)("diffuseTexture")], HL = [(0, Vb.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], SL = [(0, Vb.x)("ambientTexture")], rL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], fL = [(0, Vb.x)("opacityTexture")], mL = [(0, Vb.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], AL = [(0, Vb.x)("reflectionTexture")], FL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], wL = [(0, Vb.x)("emissiveTexture")], XL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], GL = [(0, Vb.x)("specularTexture")], TL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], kL = [(0, Vb.x)("bumpTexture")], iL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], aL = [(0, Vb.x)("lightmapTexture")], lL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], NL = [(0, Vb.x)("refractionTexture")], sL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], xL = [(0, Vb.k)("ambient")], zL = [(0, Vb.k)("diffuse")], PL = [(0, Vb.k)("specular")], gL = [(0, Vb.k)("emissive")], JL = [(0, Vb.E)()], eL = [(0, Vb.E)("useAlphaFromDiffuseTexture")], KL = [() => ({
            init(bb) {
              return void 0 === bb && "_useAlphaFromDiffuseTexture" in this || (this._useAlphaFromDiffuseTexture = bb), bb
            },
            get() {
              return this._useAlphaFromDiffuseTexture
            },
            set(bb) {
              this._useAlphaFromDiffuseTexture = bb
            }
          })], pL = [(0, Vb.E)("useEmissiveAsIllumination")], ML = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], oL = [(0, Vb.E)("linkEmissiveWithDiffuse")], jL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], IL = [(0, Vb.E)("useSpecularOverAlpha")], EL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], OL = [(0, Vb.E)("useReflectionOverAlpha")], BL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], hL = [(0, Vb.E)("disableLighting")], tL = [(0, Vb.d)("_markAllSubMeshesAsLightsDirty")], CL = [(0, Vb.E)("useObjectSpaceNormalMap")], qL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], uL = [(0, Vb.E)("useParallax")], cL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], yL = [(0, Vb.E)("useParallaxOcclusion")], WL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], DL = [(0, Vb.E)()], UL = [(0, Vb.E)("roughness")], ZL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], nL = [(0, Vb.E)()], vL = [(0, Vb.E)()], RL = [(0, Vb.E)()], dL = [(0, Vb.E)("useLightmapAsShadowmap")], bQ = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], LQ = [(0, Vb.p)("diffuseFresnelParameters")], QQ = [(0, Vb.d)("_markAllSubMeshesAsFresnelDirty")], YQ = [(0, Vb.p)("opacityFresnelParameters")], VQ = [(0, Vb.d)("_markAllSubMeshesAsFresnelAndMiscDirty")], HQ = [(0, Vb.p)("reflectionFresnelParameters")], SQ = [(0, Vb.d)("_markAllSubMeshesAsFresnelDirty")], rQ = [(0, Vb.p)("refractionFresnelParameters")], fQ = [(0, Vb.d)("_markAllSubMeshesAsFresnelDirty")], mQ = [(0, Vb.p)("emissiveFresnelParameters")], AQ = [(0, Vb.d)("_markAllSubMeshesAsFresnelDirty")], FQ = [(0, Vb.E)("useReflectionFresnelFromSpecular")], wQ = [(0, Vb.d)("_markAllSubMeshesAsFresnelDirty")], XQ = [(0, Vb.E)("useGlossinessFromSpecularMapAlpha")], GQ = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], TQ = [(0, Vb.E)("maxSimultaneousLights")], kQ = [(0, Vb.d)("_markAllSubMeshesAsLightsDirty")], iQ = [(0, Vb.E)("invertNormalMapX")], aQ = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], lQ = [(0, Vb.E)("invertNormalMapY")], NQ = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], sQ = [(0, Vb.E)("twoSidedLighting")], xQ = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], zQ = [(0, Vb.E)("applyDecalMapAfterDetailMap")], PQ = [(0, Vb.d)("_markAllSubMeshesAsMiscDirty")], (0, Yb.i)(bb, null, HL, {
            kind: "accessor",
            name: "diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "diffuseTexture" in bb,
              get: bb => bb.diffuseTexture,
              set: (bb, Lb) => {
                bb.diffuseTexture = Lb
              }
            },
            metadata: Lb
          }, KQ, pQ), (0, Yb.i)(bb, null, rL, {
            kind: "accessor",
            name: "ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "ambientTexture" in bb,
              get: bb => bb.ambientTexture,
              set: (bb, Lb) => {
                bb.ambientTexture = Lb
              }
            },
            metadata: Lb
          }, jQ, IQ), (0, Yb.i)(bb, null, mL, {
            kind: "accessor",
            name: "opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "opacityTexture" in bb,
              get: bb => bb.opacityTexture,
              set: (bb, Lb) => {
                bb.opacityTexture = Lb
              }
            },
            metadata: Lb
          }, BQ, hQ), (0, Yb.i)(bb, null, FL, {
            kind: "accessor",
            name: "reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "reflectionTexture" in bb,
              get: bb => bb.reflectionTexture,
              set: (bb, Lb) => {
                bb.reflectionTexture = Lb
              }
            },
            metadata: Lb
          }, qQ, uQ), (0, Yb.i)(bb, null, XL, {
            kind: "accessor",
            name: "emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "emissiveTexture" in bb,
              get: bb => bb.emissiveTexture,
              set: (bb, Lb) => {
                bb.emissiveTexture = Lb
              }
            },
            metadata: Lb
          }, WQ, DQ), (0, Yb.i)(bb, null, TL, {
            kind: "accessor",
            name: "specularTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "specularTexture" in bb,
              get: bb => bb.specularTexture,
              set: (bb, Lb) => {
                bb.specularTexture = Lb
              }
            },
            metadata: Lb
          }, nQ, vQ), (0, Yb.i)(bb, null, iL, {
            kind: "accessor",
            name: "bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "bumpTexture" in bb,
              get: bb => bb.bumpTexture,
              set: (bb, Lb) => {
                bb.bumpTexture = Lb
              }
            },
            metadata: Lb
          }, bY, LY), (0, Yb.i)(bb, null, lL, {
            kind: "accessor",
            name: "lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "lightmapTexture" in bb,
              get: bb => bb.lightmapTexture,
              set: (bb, Lb) => {
                bb.lightmapTexture = Lb
              }
            },
            metadata: Lb
          }, VY, HY), (0, Yb.i)(bb, null, sL, {
            kind: "accessor",
            name: "refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "refractionTexture" in bb,
              get: bb => bb.refractionTexture,
              set: (bb, Lb) => {
                bb.refractionTexture = Lb
              }
            },
            metadata: Lb
          }, fY, mY), (0, Yb.i)(bb, null, KL, {
            kind: "accessor",
            name: "useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "useAlphaFromDiffuseTexture" in bb,
              get: bb => bb.useAlphaFromDiffuseTexture,
              set: (bb, Lb) => {
                bb.useAlphaFromDiffuseTexture = Lb
              }
            },
            metadata: Lb
          }, xY, zY), (0, Yb.i)(bb, null, ML, {
            kind: "accessor",
            name: "useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: bb => "useEmissiveAsIllumination" in bb,
              get: bb => bb.useEmissiveAsIllumination,
              set: (bb, Lb) => {
                bb.useEmissiveAsIllumination = Lb
              }
            },
            metadata: Lb
          }, JY, eY), (0, Yb.i)(bb, null, jL, {
            kind: "accessor",
            name: "linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: bb => "linkEmissiveWithDiffuse" in bb,
              get: bb => bb.linkEmissiveWithDiffuse,
              set: (bb, Lb) => {
                bb.linkEmissiveWithDiffuse = Lb
              }
            },
            metadata: Lb
          }, MY, oY), (0, Yb.i)(bb, null, EL, {
            kind: "accessor",
            name: "useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: bb => "useSpecularOverAlpha" in bb,
              get: bb => bb.useSpecularOverAlpha,
              set: (bb, Lb) => {
                bb.useSpecularOverAlpha = Lb
              }
            },
            metadata: Lb
          }, EY, OY), (0, Yb.i)(bb, null, BL, {
            kind: "accessor",
            name: "useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: bb => "useReflectionOverAlpha" in bb,
              get: bb => bb.useReflectionOverAlpha,
              set: (bb, Lb) => {
                bb.useReflectionOverAlpha = Lb
              }
            },
            metadata: Lb
          }, tY, CY), (0, Yb.i)(bb, null, tL, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: bb => "disableLighting" in bb,
              get: bb => bb.disableLighting,
              set: (bb, Lb) => {
                bb.disableLighting = Lb
              }
            },
            metadata: Lb
          }, cY, yY), (0, Yb.i)(bb, null, qL, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: bb => "useObjectSpaceNormalMap" in bb,
              get: bb => bb.useObjectSpaceNormalMap,
              set: (bb, Lb) => {
                bb.useObjectSpaceNormalMap = Lb
              }
            },
            metadata: Lb
          }, UY, ZY), (0, Yb.i)(bb, null, cL, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: bb => "useParallax" in bb,
              get: bb => bb.useParallax,
              set: (bb, Lb) => {
                bb.useParallax = Lb
              }
            },
            metadata: Lb
          }, RY, dY), (0, Yb.i)(bb, null, WL, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: bb => "useParallaxOcclusion" in bb,
              get: bb => bb.useParallaxOcclusion,
              set: (bb, Lb) => {
                bb.useParallaxOcclusion = Lb
              }
            },
            metadata: Lb
          }, QV, YV), (0, Yb.i)(bb, null, ZL, {
            kind: "accessor",
            name: "roughness",
            static: !1,
            private: !1,
            access: {
              has: bb => "roughness" in bb,
              get: bb => bb.roughness,
              set: (bb, Lb) => {
                bb.roughness = Lb
              }
            },
            metadata: Lb
          }, fV, mV), (0, Yb.i)(bb, null, bQ, {
            kind: "accessor",
            name: "useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: bb => "useLightmapAsShadowmap" in bb,
              get: bb => bb.useLightmapAsShadowmap,
              set: (bb, Lb) => {
                bb.useLightmapAsShadowmap = Lb
              }
            },
            metadata: Lb
          }, aV, lV), (0, Yb.i)(bb, null, QQ, {
            kind: "accessor",
            name: "diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: bb => "diffuseFresnelParameters" in bb,
              get: bb => bb.diffuseFresnelParameters,
              set: (bb, Lb) => {
                bb.diffuseFresnelParameters = Lb
              }
            },
            metadata: Lb
          }, xV, zV), (0, Yb.i)(bb, null, VQ, {
            kind: "accessor",
            name: "opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: bb => "opacityFresnelParameters" in bb,
              get: bb => bb.opacityFresnelParameters,
              set: (bb, Lb) => {
                bb.opacityFresnelParameters = Lb
              }
            },
            metadata: Lb
          }, JV, eV), (0, Yb.i)(bb, null, SQ, {
            kind: "accessor",
            name: "reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: bb => "reflectionFresnelParameters" in bb,
              get: bb => bb.reflectionFresnelParameters,
              set: (bb, Lb) => {
                bb.reflectionFresnelParameters = Lb
              }
            },
            metadata: Lb
          }, MV, oV), (0, Yb.i)(bb, null, fQ, {
            kind: "accessor",
            name: "refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: bb => "refractionFresnelParameters" in bb,
              get: bb => bb.refractionFresnelParameters,
              set: (bb, Lb) => {
                bb.refractionFresnelParameters = Lb
              }
            },
            metadata: Lb
          }, EV, OV), (0, Yb.i)(bb, null, AQ, {
            kind: "accessor",
            name: "emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: bb => "emissiveFresnelParameters" in bb,
              get: bb => bb.emissiveFresnelParameters,
              set: (bb, Lb) => {
                bb.emissiveFresnelParameters = Lb
              }
            },
            metadata: Lb
          }, tV, CV), (0, Yb.i)(bb, null, wQ, {
            kind: "accessor",
            name: "useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: bb => "useReflectionFresnelFromSpecular" in bb,
              get: bb => bb.useReflectionFresnelFromSpecular,
              set: (bb, Lb) => {
                bb.useReflectionFresnelFromSpecular = Lb
              }
            },
            metadata: Lb
          }, cV, yV), (0, Yb.i)(bb, null, GQ, {
            kind: "accessor",
            name: "useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: bb => "useGlossinessFromSpecularMapAlpha" in bb,
              get: bb => bb.useGlossinessFromSpecularMapAlpha,
              set: (bb, Lb) => {
                bb.useGlossinessFromSpecularMapAlpha = Lb
              }
            },
            metadata: Lb
          }, UV, ZV), (0, Yb.i)(bb, null, kQ, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: bb => "maxSimultaneousLights" in bb,
              get: bb => bb.maxSimultaneousLights,
              set: (bb, Lb) => {
                bb.maxSimultaneousLights = Lb
              }
            },
            metadata: Lb
          }, RV, dV), (0, Yb.i)(bb, null, aQ, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: bb => "invertNormalMapX" in bb,
              get: bb => bb.invertNormalMapX,
              set: (bb, Lb) => {
                bb.invertNormalMapX = Lb
              }
            },
            metadata: Lb
          }, QH, YH), (0, Yb.i)(bb, null, NQ, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: bb => "invertNormalMapY" in bb,
              get: bb => bb.invertNormalMapY,
              set: (bb, Lb) => {
                bb.invertNormalMapY = Lb
              }
            },
            metadata: Lb
          }, SH, rH), (0, Yb.i)(bb, null, xQ, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: bb => "twoSidedLighting" in bb,
              get: bb => bb.twoSidedLighting,
              set: (bb, Lb) => {
                bb.twoSidedLighting = Lb
              }
            },
            metadata: Lb
          }, AH, FH), (0, Yb.i)(bb, null, PQ, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: bb => "applyDecalMapAfterDetailMap" in bb,
              get: bb => bb.applyDecalMapAfterDetailMap,
              set: (bb, Lb) => {
                bb.applyDecalMapAfterDetailMap = Lb
              }
            },
            metadata: Lb
          }, GH, TH), (0, Yb.i)(null, null, VL, {
            kind: "field",
            name: "_diffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "_diffuseTexture" in bb,
              get: bb => bb._diffuseTexture,
              set: (bb, Lb) => {
                bb._diffuseTexture = Lb
              }
            },
            metadata: Lb
          }, JQ, eQ), (0, Yb.i)(null, null, SL, {
            kind: "field",
            name: "_ambientTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "_ambientTexture" in bb,
              get: bb => bb._ambientTexture,
              set: (bb, Lb) => {
                bb._ambientTexture = Lb
              }
            },
            metadata: Lb
          }, MQ, oQ), (0, Yb.i)(null, null, fL, {
            kind: "field",
            name: "_opacityTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "_opacityTexture" in bb,
              get: bb => bb._opacityTexture,
              set: (bb, Lb) => {
                bb._opacityTexture = Lb
              }
            },
            metadata: Lb
          }, EQ, OQ), (0, Yb.i)(null, null, AL, {
            kind: "field",
            name: "_reflectionTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "_reflectionTexture" in bb,
              get: bb => bb._reflectionTexture,
              set: (bb, Lb) => {
                bb._reflectionTexture = Lb
              }
            },
            metadata: Lb
          }, tQ, CQ), (0, Yb.i)(null, null, wL, {
            kind: "field",
            name: "_emissiveTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "_emissiveTexture" in bb,
              get: bb => bb._emissiveTexture,
              set: (bb, Lb) => {
                bb._emissiveTexture = Lb
              }
            },
            metadata: Lb
          }, cQ, yQ), (0, Yb.i)(null, null, GL, {
            kind: "field",
            name: "_specularTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "_specularTexture" in bb,
              get: bb => bb._specularTexture,
              set: (bb, Lb) => {
                bb._specularTexture = Lb
              }
            },
            metadata: Lb
          }, UQ, ZQ), (0, Yb.i)(null, null, kL, {
            kind: "field",
            name: "_bumpTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "_bumpTexture" in bb,
              get: bb => bb._bumpTexture,
              set: (bb, Lb) => {
                bb._bumpTexture = Lb
              }
            },
            metadata: Lb
          }, RQ, dQ), (0, Yb.i)(null, null, aL, {
            kind: "field",
            name: "_lightmapTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "_lightmapTexture" in bb,
              get: bb => bb._lightmapTexture,
              set: (bb, Lb) => {
                bb._lightmapTexture = Lb
              }
            },
            metadata: Lb
          }, QY, YY), (0, Yb.i)(null, null, NL, {
            kind: "field",
            name: "_refractionTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "_refractionTexture" in bb,
              get: bb => bb._refractionTexture,
              set: (bb, Lb) => {
                bb._refractionTexture = Lb
              }
            },
            metadata: Lb
          }, SY, rY), (0, Yb.i)(null, null, xL, {
            kind: "field",
            name: "ambientColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "ambientColor" in bb,
              get: bb => bb.ambientColor,
              set: (bb, Lb) => {
                bb.ambientColor = Lb
              }
            },
            metadata: Lb
          }, AY, FY), (0, Yb.i)(null, null, zL, {
            kind: "field",
            name: "diffuseColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "diffuseColor" in bb,
              get: bb => bb.diffuseColor,
              set: (bb, Lb) => {
                bb.diffuseColor = Lb
              }
            },
            metadata: Lb
          }, wY, XY), (0, Yb.i)(null, null, PL, {
            kind: "field",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "specularColor" in bb,
              get: bb => bb.specularColor,
              set: (bb, Lb) => {
                bb.specularColor = Lb
              }
            },
            metadata: Lb
          }, GY, TY), (0, Yb.i)(null, null, gL, {
            kind: "field",
            name: "emissiveColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "emissiveColor" in bb,
              get: bb => bb.emissiveColor,
              set: (bb, Lb) => {
                bb.emissiveColor = Lb
              }
            },
            metadata: Lb
          }, kY, iY), (0, Yb.i)(null, null, JL, {
            kind: "field",
            name: "specularPower",
            static: !1,
            private: !1,
            access: {
              has: bb => "specularPower" in bb,
              get: bb => bb.specularPower,
              set: (bb, Lb) => {
                bb.specularPower = Lb
              }
            },
            metadata: Lb
          }, aY, lY), (0, Yb.i)(null, null, eL, {
            kind: "field",
            name: "_useAlphaFromDiffuseTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "_useAlphaFromDiffuseTexture" in bb,
              get: bb => bb._useAlphaFromDiffuseTexture,
              set: (bb, Lb) => {
                bb._useAlphaFromDiffuseTexture = Lb
              }
            },
            metadata: Lb
          }, NY, sY), (0, Yb.i)(null, null, pL, {
            kind: "field",
            name: "_useEmissiveAsIllumination",
            static: !1,
            private: !1,
            access: {
              has: bb => "_useEmissiveAsIllumination" in bb,
              get: bb => bb._useEmissiveAsIllumination,
              set: (bb, Lb) => {
                bb._useEmissiveAsIllumination = Lb
              }
            },
            metadata: Lb
          }, PY, gY), (0, Yb.i)(null, null, oL, {
            kind: "field",
            name: "_linkEmissiveWithDiffuse",
            static: !1,
            private: !1,
            access: {
              has: bb => "_linkEmissiveWithDiffuse" in bb,
              get: bb => bb._linkEmissiveWithDiffuse,
              set: (bb, Lb) => {
                bb._linkEmissiveWithDiffuse = Lb
              }
            },
            metadata: Lb
          }, KY, pY), (0, Yb.i)(null, null, IL, {
            kind: "field",
            name: "_useSpecularOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: bb => "_useSpecularOverAlpha" in bb,
              get: bb => bb._useSpecularOverAlpha,
              set: (bb, Lb) => {
                bb._useSpecularOverAlpha = Lb
              }
            },
            metadata: Lb
          }, jY, IY), (0, Yb.i)(null, null, OL, {
            kind: "field",
            name: "_useReflectionOverAlpha",
            static: !1,
            private: !1,
            access: {
              has: bb => "_useReflectionOverAlpha" in bb,
              get: bb => bb._useReflectionOverAlpha,
              set: (bb, Lb) => {
                bb._useReflectionOverAlpha = Lb
              }
            },
            metadata: Lb
          }, BY, hY), (0, Yb.i)(null, null, hL, {
            kind: "field",
            name: "_disableLighting",
            static: !1,
            private: !1,
            access: {
              has: bb => "_disableLighting" in bb,
              get: bb => bb._disableLighting,
              set: (bb, Lb) => {
                bb._disableLighting = Lb
              }
            },
            metadata: Lb
          }, qY, uY), (0, Yb.i)(null, null, CL, {
            kind: "field",
            name: "_useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: bb => "_useObjectSpaceNormalMap" in bb,
              get: bb => bb._useObjectSpaceNormalMap,
              set: (bb, Lb) => {
                bb._useObjectSpaceNormalMap = Lb
              }
            },
            metadata: Lb
          }, WY, DY), (0, Yb.i)(null, null, uL, {
            kind: "field",
            name: "_useParallax",
            static: !1,
            private: !1,
            access: {
              has: bb => "_useParallax" in bb,
              get: bb => bb._useParallax,
              set: (bb, Lb) => {
                bb._useParallax = Lb
              }
            },
            metadata: Lb
          }, nY, vY), (0, Yb.i)(null, null, yL, {
            kind: "field",
            name: "_useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: bb => "_useParallaxOcclusion" in bb,
              get: bb => bb._useParallaxOcclusion,
              set: (bb, Lb) => {
                bb._useParallaxOcclusion = Lb
              }
            },
            metadata: Lb
          }, bV, LV), (0, Yb.i)(null, null, DL, {
            kind: "field",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: bb => "parallaxScaleBias" in bb,
              get: bb => bb.parallaxScaleBias,
              set: (bb, Lb) => {
                bb.parallaxScaleBias = Lb
              }
            },
            metadata: Lb
          }, VV, HV), (0, Yb.i)(null, null, UL, {
            kind: "field",
            name: "_roughness",
            static: !1,
            private: !1,
            access: {
              has: bb => "_roughness" in bb,
              get: bb => bb._roughness,
              set: (bb, Lb) => {
                bb._roughness = Lb
              }
            },
            metadata: Lb
          }, SV, rV), (0, Yb.i)(null, null, nL, {
            kind: "field",
            name: "indexOfRefraction",
            static: !1,
            private: !1,
            access: {
              has: bb => "indexOfRefraction" in bb,
              get: bb => bb.indexOfRefraction,
              set: (bb, Lb) => {
                bb.indexOfRefraction = Lb
              }
            },
            metadata: Lb
          }, AV, FV), (0, Yb.i)(null, null, vL, {
            kind: "field",
            name: "invertRefractionY",
            static: !1,
            private: !1,
            access: {
              has: bb => "invertRefractionY" in bb,
              get: bb => bb.invertRefractionY,
              set: (bb, Lb) => {
                bb.invertRefractionY = Lb
              }
            },
            metadata: Lb
          }, wV, XV), (0, Yb.i)(null, null, RL, {
            kind: "field",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: bb => "alphaCutOff" in bb,
              get: bb => bb.alphaCutOff,
              set: (bb, Lb) => {
                bb.alphaCutOff = Lb
              }
            },
            metadata: Lb
          }, GV, TV), (0, Yb.i)(null, null, dL, {
            kind: "field",
            name: "_useLightmapAsShadowmap",
            static: !1,
            private: !1,
            access: {
              has: bb => "_useLightmapAsShadowmap" in bb,
              get: bb => bb._useLightmapAsShadowmap,
              set: (bb, Lb) => {
                bb._useLightmapAsShadowmap = Lb
              }
            },
            metadata: Lb
          }, kV, iV), (0, Yb.i)(null, null, LQ, {
            kind: "field",
            name: "_diffuseFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: bb => "_diffuseFresnelParameters" in bb,
              get: bb => bb._diffuseFresnelParameters,
              set: (bb, Lb) => {
                bb._diffuseFresnelParameters = Lb
              }
            },
            metadata: Lb
          }, NV, sV), (0, Yb.i)(null, null, YQ, {
            kind: "field",
            name: "_opacityFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: bb => "_opacityFresnelParameters" in bb,
              get: bb => bb._opacityFresnelParameters,
              set: (bb, Lb) => {
                bb._opacityFresnelParameters = Lb
              }
            },
            metadata: Lb
          }, PV, gV), (0, Yb.i)(null, null, HQ, {
            kind: "field",
            name: "_reflectionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: bb => "_reflectionFresnelParameters" in bb,
              get: bb => bb._reflectionFresnelParameters,
              set: (bb, Lb) => {
                bb._reflectionFresnelParameters = Lb
              }
            },
            metadata: Lb
          }, KV, pV), (0, Yb.i)(null, null, rQ, {
            kind: "field",
            name: "_refractionFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: bb => "_refractionFresnelParameters" in bb,
              get: bb => bb._refractionFresnelParameters,
              set: (bb, Lb) => {
                bb._refractionFresnelParameters = Lb
              }
            },
            metadata: Lb
          }, jV, IV), (0, Yb.i)(null, null, mQ, {
            kind: "field",
            name: "_emissiveFresnelParameters",
            static: !1,
            private: !1,
            access: {
              has: bb => "_emissiveFresnelParameters" in bb,
              get: bb => bb._emissiveFresnelParameters,
              set: (bb, Lb) => {
                bb._emissiveFresnelParameters = Lb
              }
            },
            metadata: Lb
          }, BV, hV), (0, Yb.i)(null, null, FQ, {
            kind: "field",
            name: "_useReflectionFresnelFromSpecular",
            static: !1,
            private: !1,
            access: {
              has: bb => "_useReflectionFresnelFromSpecular" in bb,
              get: bb => bb._useReflectionFresnelFromSpecular,
              set: (bb, Lb) => {
                bb._useReflectionFresnelFromSpecular = Lb
              }
            },
            metadata: Lb
          }, qV, uV), (0, Yb.i)(null, null, XQ, {
            kind: "field",
            name: "_useGlossinessFromSpecularMapAlpha",
            static: !1,
            private: !1,
            access: {
              has: bb => "_useGlossinessFromSpecularMapAlpha" in bb,
              get: bb => bb._useGlossinessFromSpecularMapAlpha,
              set: (bb, Lb) => {
                bb._useGlossinessFromSpecularMapAlpha = Lb
              }
            },
            metadata: Lb
          }, WV, DV), (0, Yb.i)(null, null, TQ, {
            kind: "field",
            name: "_maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: bb => "_maxSimultaneousLights" in bb,
              get: bb => bb._maxSimultaneousLights,
              set: (bb, Lb) => {
                bb._maxSimultaneousLights = Lb
              }
            },
            metadata: Lb
          }, nV, vV), (0, Yb.i)(null, null, iQ, {
            kind: "field",
            name: "_invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: bb => "_invertNormalMapX" in bb,
              get: bb => bb._invertNormalMapX,
              set: (bb, Lb) => {
                bb._invertNormalMapX = Lb
              }
            },
            metadata: Lb
          }, bH, LH), (0, Yb.i)(null, null, lQ, {
            kind: "field",
            name: "_invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: bb => "_invertNormalMapY" in bb,
              get: bb => bb._invertNormalMapY,
              set: (bb, Lb) => {
                bb._invertNormalMapY = Lb
              }
            },
            metadata: Lb
          }, VH, HH), (0, Yb.i)(null, null, sQ, {
            kind: "field",
            name: "_twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: bb => "_twoSidedLighting" in bb,
              get: bb => bb._twoSidedLighting,
              set: (bb, Lb) => {
                bb._twoSidedLighting = Lb
              }
            },
            metadata: Lb
          }, fH, mH), (0, Yb.i)(null, null, zQ, {
            kind: "field",
            name: "_applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: bb => "_applyDecalMapAfterDetailMap" in bb,
              get: bb => bb._applyDecalMapAfterDetailMap,
              set: (bb, Lb) => {
                bb._applyDecalMapAfterDetailMap = Lb
              }
            },
            metadata: Lb
          }, wH, XH), Lb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Lb
          })
        })(), bb.ForceGLSL = !1, bb._ShaderLoader = new xb.d((() => [Promise.all([Qb.e(677), Qb.e(676)]).then((() => Qb(57486))), Promise.all([Qb.e(682), Qb.e(678), Qb.e(691), Qb.e(681)]).then((() => Qb(57681)))]), (() => [Promise.all([Qb.e(698), Qb.e(693)]).then((() => Qb(57826))), Promise.all([Qb.e(699), Qb.e(709), Qb.e(695)]).then((() => Qb(58003)))])), bb
      })(),
      Eb = !1;

    function Ob() {
      Eb || (Eb = !0, (0, Fb.g)(), (0, eb.e)("BABYLON.StandardMaterial", Ib), Sb.g.DefaultMaterialFactory = bb => new Ib("default material", bb))
    }
    Object.getOwnPropertyDescriptor(Ib.prototype, "decalMap") || Object.defineProperty(Ib.prototype, "decalMap", (0, Kb.d)("StandardMaterial", "decalMap"))
  },
  44585: (bb, Lb, Qb) => {
    function Yb(bb) {
      return class extends bb {
        constructor() {
          super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
        }
      }
    }
    Qb.d(Lb, {
      e: () => Yb
    })
  },
  44568: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      constructor(bb, Lb) {
        this._webGL = {
          load: bb,
          loaded: !1,
          loadPromise: null
        }, this._webGPU = {
          load: Lb,
          loaded: !1,
          loadPromise: null
        }
      }
      getLoadCallback(bb) {
        const Lb = 1 === bb ? this._webGPU : this._webGL;
        return Lb.loaded ? void 0 : async () => {
          await this._loadAsync(Lb)
        }
      }
      async _loadAsync(bb) {
        if (bb.loaded) return;
        let Lb = bb.loadPromise;
        const Qb = null === Lb;
        Qb && (Lb = Promise.all(bb.load()), bb.loadPromise = Lb);
        let Yb = !1;
        try {
          await Lb, Yb = !0
        } finally {
          Qb && this._completeLoad(bb, Yb)
        }
      }
      _completeLoad(bb, Lb) {
        bb.loaded = Lb, bb.loadPromise = null
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);