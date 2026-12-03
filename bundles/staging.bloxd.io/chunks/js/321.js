export const id = 321;
export const ids = [321];
export const modules = {
  44027: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => WU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(40401),
      pU = FU(40516),
      nU = FU(43979),
      NU = FU(43897),
      dU = FU(40440),
      AU = FU(43961),
      oU = FU(43795);
    let WU = (() => {
      var UU, uU;
      let FU, WU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, PU = nU.b,
        hU = [],
        EU = [],
        yU = [],
        cU = [],
        zU = [],
        JU = [],
        SU = [],
        ZU = [],
        jU = [],
        QU = [],
        rU = [],
        IU = [],
        kU = [],
        BU = [],
        MU = [],
        XU = [],
        RU = [],
        fU = [],
        lU = [],
        OU = [],
        TU = [];
      return UU = class extends PU {
        get range() {
          return this._range
        }
        set range(UU) {
          this._range = UU, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(UU) {
          this._intensityMode = UU, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(UU) {
          this._radius = UU, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, tU.c)(this, uU, "f")
        }
        set renderPriority(UU) {
          (0, tU.g)(this, uU, UU, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(UU) {
          this._shadowEnabled !== UU && (this._shadowEnabled = UU, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(UU) {
          this._includedOnlyMeshes = UU, this._hookArrayForIncludedOnly(UU)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(UU) {
          this._excludedMeshes = UU, this._hookArrayForExcluded(UU)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(UU) {
          this._excludeWithLayerMask = UU, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(UU) {
          this._includeOnlyWithLayerMask = UU, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(UU) {
          this._lightmapMode !== UU && (this._lightmapMode = UU, this._markMeshesAsLightDirty())
        }
        getViewMatrix(UU) {
          return null
        }
        getProjectionMatrix(UU, uU) {
          return null
        }
        constructor(FU, aU, gU) {
          super(FU, aU, !1), this.diffuse = ((0, tU.l)(this, hU), (0, tU.l)(this, EU, new pU.c(1, 1, 1))), this.specular = ((0, tU.l)(this, yU), (0, tU.l)(this, cU, new pU.c(1, 1, 1))), this.falloffType = ((0, tU.l)(this, zU), (0, tU.l)(this, JU, UU.FALLOFF_DEFAULT)), this.intensity = ((0, tU.l)(this, SU), (0, tU.l)(this, ZU, 1)), this._range = ((0, tU.l)(this, jU), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = UU.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, tU.l)(this, QU, void 0), uU.set(this, ((0, tU.l)(this, rU), (0, tU.l)(this, IU, 0))), this._shadowEnabled = ((0, tU.l)(this, kU), (0, tU.l)(this, BU, !0)), this._includedOnlyMeshes = (0, tU.l)(this, MU), this._excludeWithLayerMask = (0, tU.l)(this, XU, 0), this._includeOnlyWithLayerMask = ((0, tU.l)(this, RU), (0, tU.l)(this, fU, 0)), this._lightmapMode = ((0, tU.l)(this, lU), (0, tU.l)(this, OU, 0)), this._shadowGenerators = ((0, tU.l)(this, TU), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, gU || this.vY().addLight(this), this._uniformBuffer = new NU.b(this.vY().uL(), void 0, void 0, FU), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], gU || this._resyncMeshes()
        }
        transferTexturesToEffect(UU, uU) {
          return this
        }
        _bindLight(UU, uU, FU, tU) {
          let aU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const gU = UU.toString();
          let nU = !1;
          if (this._uniformBuffer.bindToEffect(FU, "Light" + gU), this._renderId !== uU.getRenderId() || this._lastUseSpecular !== tU || !this._uniformBuffer.useUbo) {
            this._renderId = uU.getRenderId(), this._lastUseSpecular = tU;
            const UU = this.getScaledIntensity();
            this.transferToEffect(FU, gU), this.diffuse.scaleToRef(UU, pU.g.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", pU.g.Color3[0], this.range, gU), tU && (this.specular.scaleToRef(UU, pU.g.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", pU.g.Color3[1], this.radius, gU)), nU = !0
          }
          if (this.transferTexturesToEffect(FU, gU), uU.shadowsEnabled && this.shadowEnabled && aU) {
            const UU = this.getShadowGenerator(uU.activeCamera) ?? this.getShadowGenerator();
            UU && (UU.bindShadowLight(gU, FU), nU = !0)
          }
          nU ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(UU) {
          let uU = "Name: " + this.name;
          if (uU += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let FU = 0; FU < this.animations.length; FU++) uU += ", animation[0]: " + this.animations[FU].toString(UU);
          return uU
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.uZ() || this._resyncMeshes()
        }
        QG(UU) {
          super.QG(UU), this._resyncMeshes()
        }
        getShadowGenerator() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(UU) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return gU.p.Zero()
        }
        canAffectMesh(UU) {
          return !UU || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(UU)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(UU)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & UU.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & UU.layerMask)))
        }
        dispose(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const UU = this._shadowGenerators.values();
            for (let uU = UU.next(); !0 !== uU.done; uU = UU.next()) {
              uU.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.vY().stopAnimation(this), this._parentContainer) {
            const UU = this._parentContainer.lights.indexOf(this);
            UU > -1 && this._parentContainer.lights.splice(UU, 1), this._parentContainer = null
          }
          for (const FU of this.vY().meshes) FU._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.vY().removeLight(this), super.dispose(UU, uU)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(uU) {
          let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const tU = UU.GetConstructorFromName(this.getTypeID(), uU, this.vY());
          if (!tU) return null;
          const aU = oU.b.Clone(tU, this);
          return uU && (aU.name = uU), FU && (aU.parent = FU), aU.QG(this.isEnabled()), this.onClonedObservable.notifyObservers(aU), aU
        }
        serialize() {
          const UU = oU.b.Serialize(this);
          if (UU.uniqueId = this.uniqueId, UU.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(UU), this.excludedMeshes.length > 0) {
            UU.excludedMeshesIds = [];
            for (const uU of this.excludedMeshes) UU.excludedMeshesIds.push(uU.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            UU.includedOnlyMeshesIds = [];
            for (const uU of this.includedOnlyMeshes) UU.includedOnlyMeshesIds.push(uU.id)
          }
          return oU.b.AppendSerializedAnimations(this, UU), UU.Ie = this.serializeAnimationRanges(), UU.isEnabled = this.isEnabled(), UU
        }
        static GetConstructorFromName(UU, uU, FU) {
          const tU = nU.b.Construct("Light_Type_" + UU, uU, FU);
          return tU || null
        }
        static Parse(uU, FU) {
          let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const aU = UU.GetConstructorFromName(uU.type, uU.name, FU);
          if (!aU) return null;
          const gU = oU.b.Parse(aU, uU, FU, tU);
          if (uU.excludedMeshesIds && (gU._excludedMeshesIds = uU.excludedMeshesIds), uU.includedOnlyMeshesIds && (gU._includedOnlyMeshesIds = uU.includedOnlyMeshesIds), void 0 !== uU.parentId && (gU._waitingParentId = uU.parentId), void 0 !== uU.parentInstanceIndex && (gU._waitingParentInstanceIndex = uU.parentInstanceIndex), void 0 !== uU.falloffType && (gU.falloffType = uU.falloffType), void 0 !== uU.lightmapMode && (gU.lightmapMode = uU.lightmapMode), uU.animations) {
            for (let UU = 0; UU < uU.animations.length; UU++) {
              const FU = uU.animations[UU],
                tU = (0, dU.c)("BABYLON.Animation");
              tU && gU.animations.push(tU.Parse(FU))
            }
            nU.b.ParseAnimationRanges(gU, uU, FU)
          }
          return uU.autoAnimate && FU.beginAnimation(gU, uU.autoAnimateFrom, uU.autoAnimateTo, uU.autoAnimateLoop, uU.autoAnimateSpeed || 1), void 0 !== uU.isEnabled && gU.QG(uU.isEnabled), gU._onParsed(uU, FU, tU), gU
        }
        _onParsed(UU, uU) {}
        _hookArrayForExcluded(UU) {
          var uU = this;
          const FU = UU.push;
          UU.push = function() {
            for (var tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
            const pU = FU.apply(UU, aU);
            if (uU._clusteredContainer) return pU;
            for (const UU of aU) UU._resyncLightSource(uU);
            return pU
          };
          const tU = UU.splice;
          UU.splice = (uU, FU) => {
            const aU = tU.call(UU, uU, FU ?? UU.length);
            if (this._clusteredContainer) return aU;
            for (const UU of aU) UU._resyncLightSource(this);
            return aU
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(UU) {
          var uU = this;
          const FU = UU.push;
          UU.push = function() {
            for (var tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
            const pU = FU.apply(UU, aU);
            return uU._resyncMeshes(), pU
          };
          const tU = UU.splice;
          UU.splice = (uU, FU) => {
            const aU = tU.call(UU, uU, FU ?? UU.length);
            return this._resyncMeshes(), aU
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const UU of this.vY().meshes) UU._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const UU of this.vY().meshes) - 1 !== UU.lightSources.indexOf(this) && UU._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.vY().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let uU = 0;
          const FU = this.getTypeID();
          let tU = this.intensityMode;
          switch (tU === UU.INTENSITYMODE_AUTOMATIC && (tU = FU === UU.LIGHTTYPEID_DIRECTIONALLIGHT ? UU.INTENSITYMODE_ILLUMINANCE : UU.INTENSITYMODE_LUMINOUSINTENSITY), FU) {
            case UU.LIGHTTYPEID_POINTLIGHT:
            case UU.LIGHTTYPEID_SPOTLIGHT:
              switch (tU) {
                case UU.INTENSITYMODE_LUMINOUSPOWER:
                  uU = 1 / (4 * Math.PI);
                  break;
                case UU.INTENSITYMODE_LUMINOUSINTENSITY:
                  uU = 1;
                  break;
                case UU.INTENSITYMODE_LUMINANCE:
                  uU = this.radius * this.radius
              }
              break;
            case UU.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (tU) {
                case UU.INTENSITYMODE_ILLUMINANCE:
                  uU = 1;
                  break;
                case UU.INTENSITYMODE_LUMINANCE: {
                  let UU = this.radius;
                  UU = Math.max(UU, .001);
                  uU = 2 * Math.PI * (1 - Math.cos(UU));
                  break
                }
              }
              break;
            case UU.LIGHTTYPEID_HEMISPHERICLIGHT:
            case UU.LIGHTTYPEID_RECT_AREALIGHT:
              uU = 1
          }
          return uU
        }
        _reorderLightsInScene() {
          const UU = this.vY();
          0 != this._renderPriority && (UU.requireLightSorting = !0), this.vY().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, uU = new WeakMap, (() => {
        const uU = "function" === typeof Symbol && Symbol.metadata ? Object.create(PU[Symbol.metadata] ?? null) : void 0;
        FU = [(0, aU.m)()], WU = [(0, aU.m)()], KU = [(0, aU.K)()], xU = [(0, aU.K)()], LU = [(0, aU.K)()], eU = [(0, aU.K)()], bU = [(0, aU.K)()], qU = [(0, aU.K)()], CU = [(0, aU.e)("_reorderLightsInScene")], vU = [(0, aU.K)("shadowEnabled")], iU = [(0, aU.K)("excludeWithLayerMask")], sU = [(0, aU.K)("includeOnlyWithLayerMask")], GU = [(0, aU.K)("lightmapMode")], (0, tU.j)(UU, null, LU, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: UU => "range" in UU,
            get: UU => UU.range
          },
          metadata: uU
        }, null, hU), (0, tU.j)(UU, null, eU, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: UU => "intensityMode" in UU,
            get: UU => UU.intensityMode
          },
          metadata: uU
        }, null, hU), (0, tU.j)(UU, null, bU, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: UU => "radius" in UU,
            get: UU => UU.radius
          },
          metadata: uU
        }, null, hU), (0, tU.j)(UU, null, CU, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: UU => "renderPriority" in UU,
            get: UU => UU.renderPriority,
            set: (UU, uU) => {
              UU.renderPriority = uU
            }
          },
          metadata: uU
        }, IU, kU), (0, tU.j)(null, null, FU, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: UU => "diffuse" in UU,
            get: UU => UU.diffuse,
            set: (UU, uU) => {
              UU.diffuse = uU
            }
          },
          metadata: uU
        }, EU, yU), (0, tU.j)(null, null, WU, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: UU => "specular" in UU,
            get: UU => UU.specular,
            set: (UU, uU) => {
              UU.specular = uU
            }
          },
          metadata: uU
        }, cU, zU), (0, tU.j)(null, null, KU, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: UU => "falloffType" in UU,
            get: UU => UU.falloffType,
            set: (UU, uU) => {
              UU.falloffType = uU
            }
          },
          metadata: uU
        }, JU, SU), (0, tU.j)(null, null, xU, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: UU => "intensity" in UU,
            get: UU => UU.intensity,
            set: (UU, uU) => {
              UU.intensity = uU
            }
          },
          metadata: uU
        }, ZU, jU), (0, tU.j)(null, null, qU, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: UU => "_renderPriority" in UU,
            get: UU => UU._renderPriority,
            set: (UU, uU) => {
              UU._renderPriority = uU
            }
          },
          metadata: uU
        }, QU, rU), (0, tU.j)(null, null, vU, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "_shadowEnabled" in UU,
            get: UU => UU._shadowEnabled,
            set: (UU, uU) => {
              UU._shadowEnabled = uU
            }
          },
          metadata: uU
        }, BU, MU), (0, tU.j)(null, null, iU, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: UU => "_excludeWithLayerMask" in UU,
            get: UU => UU._excludeWithLayerMask,
            set: (UU, uU) => {
              UU._excludeWithLayerMask = uU
            }
          },
          metadata: uU
        }, XU, RU), (0, tU.j)(null, null, sU, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: UU => "_includeOnlyWithLayerMask" in UU,
            get: UU => UU._includeOnlyWithLayerMask,
            set: (UU, uU) => {
              UU._includeOnlyWithLayerMask = uU
            }
          },
          metadata: uU
        }, fU, lU), (0, tU.j)(null, null, GU, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: UU => "_lightmapMode" in UU,
            get: UU => UU._lightmapMode,
            set: (UU, uU) => {
              UU._lightmapMode = uU
            }
          },
          metadata: uU
        }, OU, TU), uU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uU
        })
      })(), UU.FALLOFF_DEFAULT = AU.b.FALLOFF_DEFAULT, UU.FALLOFF_PHYSICAL = AU.b.FALLOFF_PHYSICAL, UU.FALLOFF_GLTF = AU.b.FALLOFF_GLTF, UU.FALLOFF_STANDARD = AU.b.FALLOFF_STANDARD, UU.LIGHTMAP_DEFAULT = AU.b.LIGHTMAP_DEFAULT, UU.LIGHTMAP_SPECULAR = AU.b.LIGHTMAP_SPECULAR, UU.LIGHTMAP_SHADOWSONLY = AU.b.LIGHTMAP_SHADOWSONLY, UU.INTENSITYMODE_AUTOMATIC = AU.b.INTENSITYMODE_AUTOMATIC, UU.INTENSITYMODE_LUMINOUSPOWER = AU.b.INTENSITYMODE_LUMINOUSPOWER, UU.INTENSITYMODE_LUMINOUSINTENSITY = AU.b.INTENSITYMODE_LUMINOUSINTENSITY, UU.INTENSITYMODE_ILLUMINANCE = AU.b.INTENSITYMODE_ILLUMINANCE, UU.INTENSITYMODE_LUMINANCE = AU.b.INTENSITYMODE_LUMINANCE, UU.LIGHTTYPEID_POINTLIGHT = AU.b.LIGHTTYPEID_POINTLIGHT, UU.LIGHTTYPEID_DIRECTIONALLIGHT = AU.b.LIGHTTYPEID_DIRECTIONALLIGHT, UU.LIGHTTYPEID_SPOTLIGHT = AU.b.LIGHTTYPEID_SPOTLIGHT, UU.LIGHTTYPEID_HEMISPHERICLIGHT = AU.b.LIGHTTYPEID_HEMISPHERICLIGHT, UU.LIGHTTYPEID_RECT_AREALIGHT = AU.b.LIGHTTYPEID_RECT_AREALIGHT, UU
    })()
  },
  43979: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => oU
    });
    var tU = FU(43768),
      aU = FU(40401),
      gU = FU(43775),
      pU = FU(40427),
      nU = FU(40425),
      NU = FU(43658),
      dU = FU(43795);
    class AU {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new pU.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new pU.c, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let oU = (() => {
      var UU;
      let uU, FU, oU, WU, KU, xU = [],
        LU = [],
        eU = [],
        bU = [],
        qU = [],
        CU = [],
        vU = [],
        iU = [],
        sU = [],
        GU = [];
      return UU = class {
        static AddNodeConstructor(UU, uU) {
          this._NodeConstructors[UU] = uU
        }
        static Construct(UU, uU, FU, tU) {
          const aU = this._NodeConstructors[UU];
          return aU ? aU(uU, FU, tU) : null
        }
        set accessibilityTag(UU) {
          this._accessibilityTag = UU, this.onAccessibilityTagChangedObservable.notifyObservers(UU)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(UU) {
          this._nodeDataStorage._doNotSerialize = UU
        }
        uZ() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(UU) {
          if (this._parentNode === UU) return;
          const uU = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const uU = this._parentNode._children.indexOf(this); - 1 !== uU && this._parentNode._children.splice(uU, 1), UU || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = UU, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), uU || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(UU) {
          this._nodeDataStorage._inheritVisibility = UU
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(UU) {
          this._nodeDataStorage._isVisible = UU
        }
        _serializeAsParent(UU) {
          UU.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const UU = this._scene.rootNodes,
              uU = UU.length - 1;
            UU[this._nodeDataStorage._sceneRootNodesIndex] = UU[uU], UU[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(UU) {
          this._animationPropertiesOverride = UU
        }
        getClassName() {
          return "Node"
        }
        set onDispose(UU) {
          this._onDisposeObserver && this.EY.remove(this._onDisposeObserver), this._onDisposeObserver = this.EY.add(UU)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var UU;
          return (UU = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (UU._onEffectiveEnabledStateChangedObservable = new pU.c)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new AU, this.name = (0, tU.l)(this, xU, void 0), this.id = ((0, tU.l)(this, LU), (0, tU.l)(this, eU, void 0)), this.uniqueId = ((0, tU.l)(this, bU), (0, tU.l)(this, qU, void 0)), this.state = ((0, tU.l)(this, CU), (0, tU.l)(this, vU, "")), this.metadata = ((0, tU.l)(this, iU), (0, tU.l)(this, sU, null)), this._internalMetadata = (0, tU.l)(this, GU), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new pU.c, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = aU.e.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.EY = new pU.c, this._onDisposeObserver = null, this._behaviors = new Array, this.name = UU, this.id = UU, this._scene = uU || nU.e.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), FU && this._addToSceneRootNodes()
        }
        vY() {
          return this._scene
        }
        uL() {
          return this._scene.uL()
        }
        addBehavior(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(UU) || (UU.init(), this._scene.isLoading && !uU ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(UU) && UU.attach(this)
          })) : UU.attach(this), this._behaviors.push(UU)), this
        }
        removeBehavior(UU) {
          const uU = this._behaviors.indexOf(UU);
          return -1 === uU || (this._behaviors.splice(uU, 1), UU.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(UU) {
          for (const uU of this._behaviors)
            if (uU.name === UU) return uU;
          return null
        }
        getWorldMatrix() {
          return this._currentRenderId !== this._scene.getRenderId() && this.computeWorldMatrix(), this._worldMatrix
        }
        _getWorldMatrixDeterminant() {
          return this._worldMatrixDeterminantIsDirty && (this._worldMatrixDeterminantIsDirty = !1, this._worldMatrixDeterminant = this._worldMatrix.determinant()), this._worldMatrixDeterminant
        }
        get worldMatrixFromCache() {
          return this._worldMatrix
        }
        _initCache() {
          this._cache = {}
        }
        updateCache(UU) {
          !UU && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(UU) {
          return this.parent ? this.parent._getActionManagerForTrigger(UU, !1) : null
        }
        _updateCache(UU) {}
        _isSynchronized() {
          return !0
        }
        _markSyncedWithParent() {
          this._parentNode && (this._parentUpdateId = this._parentNode._childUpdateId)
        }
        isSynchronizedWithParent() {
          return !this._parentNode || !this._parentNode._isDirty && this._parentUpdateId === this._parentNode._childUpdateId && this._parentNode.isSynchronized()
        }
        isSynchronized() {
          return !(this._parentNode && !this.isSynchronizedWithParent()) && this._isSynchronized()
        }
        isReady() {
          return this._nodeDataStorage._isReady
        }
        SaU(UU) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const UU = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!UU && UU.hasObservers()
        }
        _syncParentEnabledState() {
          const UU = this._hasEffectiveEnabledStateObservers(),
            uU = UU ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const FU of this._children) FU._syncParentEnabledState();
          if (UU) {
            const UU = this.isEnabled();
            UU !== uU && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(UU)
          }
        }
        QG(UU) {
          if (this._nodeDataStorage._isEnabled === UU) return;
          const uU = this._hasEffectiveEnabledStateObservers(),
            FU = uU ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = UU, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(UU), uU) {
            const UU = this.isEnabled();
            UU !== FU && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(UU)
          }
        }
        isDescendantOf(UU) {
          return !!this.parent && (this.parent === UU || this.parent.isDescendantOf(UU))
        }
        _getDescendants(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FU = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let tU = 0; tU < this._children.length; tU++) {
              const aU = this._children[tU];
              FU && !FU(aU) || UU.push(aU), uU || aU._getDescendants(UU, !1, FU)
            }
        }
        getDescendants(UU, uU) {
          const FU = [];
          return this._getDescendants(FU, UU, uU), FU
        }
        getChildMeshes(UU, uU) {
          const FU = [];
          return this._getDescendants(FU, UU, (UU => (!uU || uU(UU)) && void 0 !== UU.cullingStrategy)), FU
        }
        getChildren(UU) {
          let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(uU, UU)
        }
        _setReady(UU) {
          UU !== this._nodeDataStorage._isReady && (UU ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(UU) {
          for (let uU = 0; uU < this.animations.length; uU++) {
            const FU = this.animations[uU];
            if (FU.name === UU) return FU
          }
          return null
        }
        createAnimationRange(uU, FU, tU) {
          if (!this._ranges[uU]) {
            this._ranges[uU] = UU._AnimationRangeFactory(uU, FU, tU);
            for (let UU = 0, aU = this.animations.length; UU < aU; UU++) this.animations[UU] && this.animations[UU].createRange(uU, FU, tU)
          }
        }
        deleteAnimationRange(UU) {
          let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let FU = 0, tU = this.animations.length; FU < tU; FU++) this.animations[FU] && this.animations[FU].deleteRange(UU, uU);
          this._ranges[UU] = null
        }
        getAnimationRange(UU) {
          return this._ranges[UU] || null
        }
        clone(uU, FU, tU) {
          const aU = dU.b.Clone((() => new UU(uU, this.vY())), this);
          if (FU && (aU.parent = FU), !tU) {
            const UU = this.getDescendants(!0);
            for (let FU = 0; FU < UU.length; FU++) {
              const tU = UU[FU];
              tU.clone(uU + "." + tU.name, aU)
            }
          }
          return aU
        }
        getAnimationRanges() {
          const UU = [];
          let uU;
          for (uU in this._ranges) UU.push(this._ranges[uU]);
          return UU
        }
        beginAnimation(UU, uU, FU, tU) {
          const aU = this.getAnimationRange(UU);
          return aU ? this._scene.beginAnimation(this, aU.from, aU.to, uU, FU, tU) : null
        }
        serializeAnimationRanges() {
          const UU = [];
          for (const uU in this._ranges) {
            const FU = this._ranges[uU];
            if (!FU) continue;
            const tU = {};
            tU.name = uU, tU.from = FU.from, tU.to = FU.to, UU.push(tU)
          }
          return UU
        }
        computeWorldMatrix(UU) {
          return this._worldMatrix || (this._worldMatrix = aU.e.Identity()), this._worldMatrix
        }
        dispose(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !UU) {
            const FU = this.getDescendants(!0);
            for (const tU of FU) tU.dispose(UU, uU)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.EY.notifyObservers(this), this.EY.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const FU of this._behaviors) FU.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(UU, uU, FU) {
          if (uU.Ie)
            for (let tU = 0; tU < uU.Ie.length; tU++) {
              const FU = uU.Ie[tU];
              UU.createAnimationRange(FU.name, FU.from, FU.to)
            }
        }
        getHierarchyBoundingVectors() {
          let UU, uU, FU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.vY().incrementRenderId(), this.computeWorldMatrix(!0);
          const gU = this;
          if (gU.nD && gU.LJ) {
            const FU = gU.nD();
            UU = FU.boundingBox.minimumWorld.clone(), uU = FU.boundingBox.maximumWorld.clone()
          } else UU = new aU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), uU = new aU.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (FU) {
            const FU = this.getDescendants(!1);
            for (const gU of FU) {
              const FU = gU;
              if (FU.computeWorldMatrix(!0), tU && !tU(FU)) continue;
              if (!FU.nD || 0 === FU.getTotalVertices()) continue;
              const pU = FU.nD().boundingBox,
                nU = pU.minimumWorld,
                NU = pU.maximumWorld;
              aU.p.CheckExtends(nU, UU, uU), aU.p.CheckExtends(NU, UU, uU)
            }
          }
          return {
            min: UU,
            max: uU
          }
        }
      }, (() => {
        const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [(0, gU.K)()], FU = [(0, gU.K)()], oU = [(0, gU.K)()], WU = [(0, gU.K)()], KU = [(0, gU.K)()], (0, tU.j)(null, null, uU, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: UU => "name" in UU,
            get: UU => UU.name,
            set: (UU, uU) => {
              UU.name = uU
            }
          },
          metadata: aU
        }, xU, LU), (0, tU.j)(null, null, FU, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: UU => "id" in UU,
            get: UU => UU.id,
            set: (UU, uU) => {
              UU.id = uU
            }
          },
          metadata: aU
        }, eU, bU), (0, tU.j)(null, null, oU, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: UU => "uniqueId" in UU,
            get: UU => UU.uniqueId,
            set: (UU, uU) => {
              UU.uniqueId = uU
            }
          },
          metadata: aU
        }, qU, CU), (0, tU.j)(null, null, WU, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: UU => "state" in UU,
            get: UU => UU.state,
            set: (UU, uU) => {
              UU.state = uU
            }
          },
          metadata: aU
        }, vU, iU), (0, tU.j)(null, null, KU, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: UU => "metadata" in UU,
            get: UU => UU.metadata,
            set: (UU, uU) => {
              UU.metadata = uU
            }
          },
          metadata: aU
        }, sU, GU), aU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aU
        })
      })(), UU._AnimationRangeFactory = (UU, uU, FU) => {
        throw (0, NU.i)("AnimationRange")
      }, UU._NodeConstructors = {}, UU
    })()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);