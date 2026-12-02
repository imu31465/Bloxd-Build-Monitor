export const id = 310;
export const ids = [310];
export const modules = {
  43582: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(39969),
      IV = PV(40089),
      SV = PV(43549),
      gV = PV(43472),
      jV = PV(40011),
      ZV = PV(43531),
      cV = PV(43358);
    let bV = (() => {
      var VV, XV;
      let PV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV = SV.e,
        OV = [],
        FV = [],
        KV = [],
        rV = [],
        WV = [],
        dV = [],
        aV = [],
        iV = [],
        zV = [],
        uV = [],
        vV = [],
        DV = [],
        BV = [],
        QV = [],
        oV = [],
        hV = [],
        qV = [],
        GV = [],
        JV = [],
        NV = [],
        RV = [];
      return VV = class extends EV {
        get range() {
          return this._range
        }
        set range(VV) {
          this._range = VV, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(VV) {
          this._intensityMode = VV, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(VV) {
          this._radius = VV, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, tV.c)(this, XV, "f")
        }
        set renderPriority(VV) {
          (0, tV.g)(this, XV, VV, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(VV) {
          this._shadowEnabled !== VV && (this._shadowEnabled = VV, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(VV) {
          this._includedOnlyMeshes = VV, this._hookArrayForIncludedOnly(VV)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(VV) {
          this._excludedMeshes = VV, this._hookArrayForExcluded(VV)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(VV) {
          this._excludeWithLayerMask = VV, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(VV) {
          this._includeOnlyWithLayerMask = VV, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(VV) {
          this._lightmapMode !== VV && (this._lightmapMode = VV, this._markMeshesAsLightDirty())
        }
        getViewMatrix(VV) {
          return null
        }
        getProjectionMatrix(VV, XV) {
          return null
        }
        constructor(PV, pV, fV) {
          super(PV, pV, !1), this.diffuse = ((0, tV.k)(this, OV), (0, tV.k)(this, FV, new IV.d(1, 1, 1))), this.specular = ((0, tV.k)(this, KV), (0, tV.k)(this, rV, new IV.d(1, 1, 1))), this.falloffType = ((0, tV.k)(this, WV), (0, tV.k)(this, dV, VV.FALLOFF_DEFAULT)), this.intensity = ((0, tV.k)(this, aV), (0, tV.k)(this, iV, 1)), this._range = ((0, tV.k)(this, zV), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = VV.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, tV.k)(this, uV, void 0), XV.set(this, ((0, tV.k)(this, vV), (0, tV.k)(this, DV, 0))), this._shadowEnabled = ((0, tV.k)(this, BV), (0, tV.k)(this, QV, !0)), this._includedOnlyMeshes = (0, tV.k)(this, oV), this._excludeWithLayerMask = (0, tV.k)(this, hV, 0), this._includeOnlyWithLayerMask = ((0, tV.k)(this, qV), (0, tV.k)(this, GV, 0)), this._lightmapMode = ((0, tV.k)(this, JV), (0, tV.k)(this, NV, 0)), this._shadowGenerators = ((0, tV.k)(this, RV), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, fV || this.xJ().addLight(this), this._uniformBuffer = new gV.e(this.xJ().QL(), void 0, void 0, PV), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], fV || this._resyncMeshes()
        }
        transferTexturesToEffect(VV, XV) {
          return this
        }
        _bindLight(VV, XV, PV, tV) {
          let pV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const fV = VV.toString();
          let SV = !1;
          if (this._uniformBuffer.bindToEffect(PV, "Light" + fV), this._renderId !== XV.getRenderId() || this._lastUseSpecular !== tV || !this._uniformBuffer.useUbo) {
            this._renderId = XV.getRenderId(), this._lastUseSpecular = tV;
            const VV = this.getScaledIntensity();
            this.transferToEffect(PV, fV), this.diffuse.scaleToRef(VV, IV.l.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", IV.l.Color3[0], this.range, fV), tV && (this.specular.scaleToRef(VV, IV.l.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", IV.l.Color3[1], this.radius, fV)), SV = !0
          }
          if (this.transferTexturesToEffect(PV, fV), XV.shadowsEnabled && this.shadowEnabled && pV) {
            const VV = this.getShadowGenerator(XV.activeCamera) ?? this.getShadowGenerator();
            VV && (VV.bindShadowLight(fV, PV), SV = !0)
          }
          SV ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(VV) {
          let XV = "Name: " + this.name;
          if (XV += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let PV = 0; PV < this.animations.length; PV++) XV += ", animation[0]: " + this.animations[PV].toString(VV);
          return XV
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.WK() || this._resyncMeshes()
        }
        bC(VV) {
          super.bC(VV), this._resyncMeshes()
        }
        getShadowGenerator() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(VV) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return fV.o.Zero()
        }
        canAffectMesh(VV) {
          return !VV || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(VV)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(VV)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & VV.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & VV.layerMask)))
        }
        dispose(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const VV = this._shadowGenerators.values();
            for (let XV = VV.next(); !0 !== XV.done; XV = VV.next()) {
              XV.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.xJ().stopAnimation(this), this._parentContainer) {
            const VV = this._parentContainer.lights.indexOf(this);
            VV > -1 && this._parentContainer.lights.splice(VV, 1), this._parentContainer = null
          }
          for (const PV of this.xJ().meshes) PV._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.xJ().removeLight(this), super.dispose(VV, XV)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(XV) {
          let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const tV = VV.GetConstructorFromName(this.getTypeID(), XV, this.xJ());
          if (!tV) return null;
          const pV = cV.b.Clone(tV, this);
          return XV && (pV.name = XV), PV && (pV.parent = PV), pV.bC(this.isEnabled()), this.onClonedObservable.notifyObservers(pV), pV
        }
        serialize() {
          const VV = cV.b.Serialize(this);
          if (VV.uniqueId = this.uniqueId, VV.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(VV), this.excludedMeshes.length > 0) {
            VV.excludedMeshesIds = [];
            for (const XV of this.excludedMeshes) VV.excludedMeshesIds.push(XV.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            VV.includedOnlyMeshesIds = [];
            for (const XV of this.includedOnlyMeshes) VV.includedOnlyMeshesIds.push(XV.id)
          }
          return cV.b.AppendSerializedAnimations(this, VV), VV.Lw = this.serializeAnimationRanges(), VV.isEnabled = this.isEnabled(), VV
        }
        static GetConstructorFromName(VV, XV, PV) {
          const tV = SV.e.Construct("Light_Type_" + VV, XV, PV);
          return tV || null
        }
        static Parse(XV, PV) {
          let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const pV = VV.GetConstructorFromName(XV.type, XV.name, PV);
          if (!pV) return null;
          const fV = cV.b.Parse(pV, XV, PV, tV);
          if (XV.excludedMeshesIds && (fV._excludedMeshesIds = XV.excludedMeshesIds), XV.includedOnlyMeshesIds && (fV._includedOnlyMeshesIds = XV.includedOnlyMeshesIds), void 0 !== XV.parentId && (fV._waitingParentId = XV.parentId), void 0 !== XV.parentInstanceIndex && (fV._waitingParentInstanceIndex = XV.parentInstanceIndex), void 0 !== XV.falloffType && (fV.falloffType = XV.falloffType), void 0 !== XV.lightmapMode && (fV.lightmapMode = XV.lightmapMode), XV.animations) {
            for (let VV = 0; VV < XV.animations.length; VV++) {
              const PV = XV.animations[VV],
                tV = (0, jV.d)("BABYLON.Animation");
              tV && fV.animations.push(tV.Parse(PV))
            }
            SV.e.ParseAnimationRanges(fV, XV, PV)
          }
          return XV.autoAnimate && PV.beginAnimation(fV, XV.autoAnimateFrom, XV.autoAnimateTo, XV.autoAnimateLoop, XV.autoAnimateSpeed || 1), void 0 !== XV.isEnabled && fV.bC(XV.isEnabled), fV._onParsed(XV, PV, tV), fV
        }
        _onParsed(VV, XV) {}
        _hookArrayForExcluded(VV) {
          var XV = this;
          const PV = VV.push;
          VV.push = function() {
            for (var tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
            const IV = PV.apply(VV, pV);
            if (XV._clusteredContainer) return IV;
            for (const VV of pV) VV._resyncLightSource(XV);
            return IV
          };
          const tV = VV.splice;
          VV.splice = (XV, PV) => {
            const pV = tV.call(VV, XV, PV ?? VV.length);
            if (this._clusteredContainer) return pV;
            for (const VV of pV) VV._resyncLightSource(this);
            return pV
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(VV) {
          var XV = this;
          const PV = VV.push;
          VV.push = function() {
            for (var tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
            const IV = PV.apply(VV, pV);
            return XV._resyncMeshes(), IV
          };
          const tV = VV.splice;
          VV.splice = (XV, PV) => {
            const pV = tV.call(VV, XV, PV ?? VV.length);
            return this._resyncMeshes(), pV
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const VV of this.xJ().meshes) VV._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const VV of this.xJ().meshes) - 1 !== VV.lightSources.indexOf(this) && VV._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.xJ().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let XV = 0;
          const PV = this.getTypeID();
          let tV = this.intensityMode;
          switch (tV === VV.INTENSITYMODE_AUTOMATIC && (tV = PV === VV.LIGHTTYPEID_DIRECTIONALLIGHT ? VV.INTENSITYMODE_ILLUMINANCE : VV.INTENSITYMODE_LUMINOUSINTENSITY), PV) {
            case VV.LIGHTTYPEID_POINTLIGHT:
            case VV.LIGHTTYPEID_SPOTLIGHT:
              switch (tV) {
                case VV.INTENSITYMODE_LUMINOUSPOWER:
                  XV = 1 / (4 * Math.PI);
                  break;
                case VV.INTENSITYMODE_LUMINOUSINTENSITY:
                  XV = 1;
                  break;
                case VV.INTENSITYMODE_LUMINANCE:
                  XV = this.radius * this.radius
              }
              break;
            case VV.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (tV) {
                case VV.INTENSITYMODE_ILLUMINANCE:
                  XV = 1;
                  break;
                case VV.INTENSITYMODE_LUMINANCE: {
                  let VV = this.radius;
                  VV = Math.max(VV, .001);
                  XV = 2 * Math.PI * (1 - Math.cos(VV));
                  break
                }
              }
              break;
            case VV.LIGHTTYPEID_HEMISPHERICLIGHT:
            case VV.LIGHTTYPEID_RECT_AREALIGHT:
              XV = 1
          }
          return XV
        }
        _reorderLightsInScene() {
          const VV = this.xJ();
          0 != this._renderPriority && (VV.requireLightSorting = !0), this.xJ().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, XV = new WeakMap, (() => {
        const XV = "function" === typeof Symbol && Symbol.metadata ? Object.create(EV[Symbol.metadata] ?? null) : void 0;
        PV = [(0, pV.n)()], bV = [(0, pV.n)()], kV = [(0, pV.K)()], LV = [(0, pV.K)()], TV = [(0, pV.K)()], wV = [(0, pV.K)()], nV = [(0, pV.K)()], eV = [(0, pV.K)()], sV = [(0, pV.g)("_reorderLightsInScene")], YV = [(0, pV.K)("shadowEnabled")], UV = [(0, pV.K)("excludeWithLayerMask")], CV = [(0, pV.K)("includeOnlyWithLayerMask")], lV = [(0, pV.K)("lightmapMode")], (0, tV.j)(VV, null, TV, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: VV => "range" in VV,
            get: VV => VV.range
          },
          metadata: XV
        }, null, OV), (0, tV.j)(VV, null, wV, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: VV => "intensityMode" in VV,
            get: VV => VV.intensityMode
          },
          metadata: XV
        }, null, OV), (0, tV.j)(VV, null, nV, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: VV => "radius" in VV,
            get: VV => VV.radius
          },
          metadata: XV
        }, null, OV), (0, tV.j)(VV, null, sV, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: VV => "renderPriority" in VV,
            get: VV => VV.renderPriority,
            set: (VV, XV) => {
              VV.renderPriority = XV
            }
          },
          metadata: XV
        }, DV, BV), (0, tV.j)(null, null, PV, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: VV => "diffuse" in VV,
            get: VV => VV.diffuse,
            set: (VV, XV) => {
              VV.diffuse = XV
            }
          },
          metadata: XV
        }, FV, KV), (0, tV.j)(null, null, bV, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: VV => "specular" in VV,
            get: VV => VV.specular,
            set: (VV, XV) => {
              VV.specular = XV
            }
          },
          metadata: XV
        }, rV, WV), (0, tV.j)(null, null, kV, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: VV => "falloffType" in VV,
            get: VV => VV.falloffType,
            set: (VV, XV) => {
              VV.falloffType = XV
            }
          },
          metadata: XV
        }, dV, aV), (0, tV.j)(null, null, LV, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "intensity" in VV,
            get: VV => VV.intensity,
            set: (VV, XV) => {
              VV.intensity = XV
            }
          },
          metadata: XV
        }, iV, zV), (0, tV.j)(null, null, eV, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: VV => "_renderPriority" in VV,
            get: VV => VV._renderPriority,
            set: (VV, XV) => {
              VV._renderPriority = XV
            }
          },
          metadata: XV
        }, uV, vV), (0, tV.j)(null, null, YV, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "_shadowEnabled" in VV,
            get: VV => VV._shadowEnabled,
            set: (VV, XV) => {
              VV._shadowEnabled = XV
            }
          },
          metadata: XV
        }, QV, oV), (0, tV.j)(null, null, UV, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: VV => "_excludeWithLayerMask" in VV,
            get: VV => VV._excludeWithLayerMask,
            set: (VV, XV) => {
              VV._excludeWithLayerMask = XV
            }
          },
          metadata: XV
        }, hV, qV), (0, tV.j)(null, null, CV, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: VV => "_includeOnlyWithLayerMask" in VV,
            get: VV => VV._includeOnlyWithLayerMask,
            set: (VV, XV) => {
              VV._includeOnlyWithLayerMask = XV
            }
          },
          metadata: XV
        }, GV, JV), (0, tV.j)(null, null, lV, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: VV => "_lightmapMode" in VV,
            get: VV => VV._lightmapMode,
            set: (VV, XV) => {
              VV._lightmapMode = XV
            }
          },
          metadata: XV
        }, NV, RV), XV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XV
        })
      })(), VV.FALLOFF_DEFAULT = ZV.c.FALLOFF_DEFAULT, VV.FALLOFF_PHYSICAL = ZV.c.FALLOFF_PHYSICAL, VV.FALLOFF_GLTF = ZV.c.FALLOFF_GLTF, VV.FALLOFF_STANDARD = ZV.c.FALLOFF_STANDARD, VV.LIGHTMAP_DEFAULT = ZV.c.LIGHTMAP_DEFAULT, VV.LIGHTMAP_SPECULAR = ZV.c.LIGHTMAP_SPECULAR, VV.LIGHTMAP_SHADOWSONLY = ZV.c.LIGHTMAP_SHADOWSONLY, VV.INTENSITYMODE_AUTOMATIC = ZV.c.INTENSITYMODE_AUTOMATIC, VV.INTENSITYMODE_LUMINOUSPOWER = ZV.c.INTENSITYMODE_LUMINOUSPOWER, VV.INTENSITYMODE_LUMINOUSINTENSITY = ZV.c.INTENSITYMODE_LUMINOUSINTENSITY, VV.INTENSITYMODE_ILLUMINANCE = ZV.c.INTENSITYMODE_ILLUMINANCE, VV.INTENSITYMODE_LUMINANCE = ZV.c.INTENSITYMODE_LUMINANCE, VV.LIGHTTYPEID_POINTLIGHT = ZV.c.LIGHTTYPEID_POINTLIGHT, VV.LIGHTTYPEID_DIRECTIONALLIGHT = ZV.c.LIGHTTYPEID_DIRECTIONALLIGHT, VV.LIGHTTYPEID_SPOTLIGHT = ZV.c.LIGHTTYPEID_SPOTLIGHT, VV.LIGHTTYPEID_HEMISPHERICLIGHT = ZV.c.LIGHTTYPEID_HEMISPHERICLIGHT, VV.LIGHTTYPEID_RECT_AREALIGHT = ZV.c.LIGHTTYPEID_RECT_AREALIGHT, VV
    })()
  },
  43549: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => cV
    });
    var tV = PV(43335),
      pV = PV(39969),
      fV = PV(43343),
      IV = PV(39997),
      SV = PV(39991),
      gV = PV(43221),
      jV = PV(43358);
    class ZV {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new IV.b, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new IV.b, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let cV = (() => {
      var VV;
      let XV, PV, cV, bV, kV, LV = [],
        TV = [],
        wV = [],
        nV = [],
        eV = [],
        sV = [],
        YV = [],
        UV = [],
        CV = [],
        lV = [];
      return VV = class {
        static AddNodeConstructor(VV, XV) {
          this._NodeConstructors[VV] = XV
        }
        static Construct(VV, XV, PV, tV) {
          const pV = this._NodeConstructors[VV];
          return pV ? pV(XV, PV, tV) : null
        }
        set accessibilityTag(VV) {
          this._accessibilityTag = VV, this.onAccessibilityTagChangedObservable.notifyObservers(VV)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(VV) {
          this._nodeDataStorage._doNotSerialize = VV
        }
        WK() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(VV) {
          if (this._parentNode === VV) return;
          const XV = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const XV = this._parentNode._children.indexOf(this); - 1 !== XV && this._parentNode._children.splice(XV, 1), VV || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = VV, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), XV || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(VV) {
          this._nodeDataStorage._inheritVisibility = VV
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(VV) {
          this._nodeDataStorage._isVisible = VV
        }
        _serializeAsParent(VV) {
          VV.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const VV = this._scene.rootNodes,
              XV = VV.length - 1;
            VV[this._nodeDataStorage._sceneRootNodesIndex] = VV[XV], VV[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(VV) {
          this._animationPropertiesOverride = VV
        }
        getClassName() {
          return "Node"
        }
        set onDispose(VV) {
          this._onDisposeObserver && this.HJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.HJ.add(VV)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var VV;
          return (VV = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (VV._onEffectiveEnabledStateChangedObservable = new IV.b)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new ZV, this.name = (0, tV.k)(this, LV, void 0), this.id = ((0, tV.k)(this, TV), (0, tV.k)(this, wV, void 0)), this.uniqueId = ((0, tV.k)(this, nV), (0, tV.k)(this, eV, void 0)), this.state = ((0, tV.k)(this, sV), (0, tV.k)(this, YV, "")), this.metadata = ((0, tV.k)(this, UV), (0, tV.k)(this, CV, null)), this._internalMetadata = (0, tV.k)(this, lV), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new IV.b, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = pV.b.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.HJ = new IV.b, this._onDisposeObserver = null, this._behaviors = new Array, this.name = VV, this.id = VV, this._scene = XV || SV.c.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), PV && this._addToSceneRootNodes()
        }
        xJ() {
          return this._scene
        }
        QL() {
          return this._scene.QL()
        }
        addBehavior(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(VV) || (VV.init(), this._scene.isLoading && !XV ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(VV) && VV.attach(this)
          })) : VV.attach(this), this._behaviors.push(VV)), this
        }
        removeBehavior(VV) {
          const XV = this._behaviors.indexOf(VV);
          return -1 === XV || (this._behaviors.splice(XV, 1), VV.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(VV) {
          for (const XV of this._behaviors)
            if (XV.name === VV) return XV;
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
        updateCache(VV) {
          !VV && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(VV) {
          return this.parent ? this.parent._getActionManagerForTrigger(VV, !1) : null
        }
        _updateCache(VV) {}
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
        NtV(VV) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const VV = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!VV && VV.hasObservers()
        }
        _syncParentEnabledState() {
          const VV = this._hasEffectiveEnabledStateObservers(),
            XV = VV ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const PV of this._children) PV._syncParentEnabledState();
          if (VV) {
            const VV = this.isEnabled();
            VV !== XV && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(VV)
          }
        }
        bC(VV) {
          if (this._nodeDataStorage._isEnabled === VV) return;
          const XV = this._hasEffectiveEnabledStateObservers(),
            PV = XV ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = VV, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(VV), XV) {
            const VV = this.isEnabled();
            VV !== PV && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(VV)
          }
        }
        isDescendantOf(VV) {
          return !!this.parent && (this.parent === VV || this.parent.isDescendantOf(VV))
        }
        _getDescendants(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            PV = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let tV = 0; tV < this._children.length; tV++) {
              const pV = this._children[tV];
              PV && !PV(pV) || VV.push(pV), XV || pV._getDescendants(VV, !1, PV)
            }
        }
        getDescendants(VV, XV) {
          const PV = [];
          return this._getDescendants(PV, VV, XV), PV
        }
        getChildMeshes(VV, XV) {
          const PV = [];
          return this._getDescendants(PV, VV, (VV => (!XV || XV(VV)) && void 0 !== VV.cullingStrategy)), PV
        }
        getChildren(VV) {
          let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(XV, VV)
        }
        _setReady(VV) {
          VV !== this._nodeDataStorage._isReady && (VV ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(VV) {
          for (let XV = 0; XV < this.animations.length; XV++) {
            const PV = this.animations[XV];
            if (PV.name === VV) return PV
          }
          return null
        }
        createAnimationRange(XV, PV, tV) {
          if (!this._ranges[XV]) {
            this._ranges[XV] = VV._AnimationRangeFactory(XV, PV, tV);
            for (let VV = 0, pV = this.animations.length; VV < pV; VV++) this.animations[VV] && this.animations[VV].createRange(XV, PV, tV)
          }
        }
        deleteAnimationRange(VV) {
          let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let PV = 0, tV = this.animations.length; PV < tV; PV++) this.animations[PV] && this.animations[PV].deleteRange(VV, XV);
          this._ranges[VV] = null
        }
        getAnimationRange(VV) {
          return this._ranges[VV] || null
        }
        clone(XV, PV, tV) {
          const pV = jV.b.Clone((() => new VV(XV, this.xJ())), this);
          if (PV && (pV.parent = PV), !tV) {
            const VV = this.getDescendants(!0);
            for (let PV = 0; PV < VV.length; PV++) {
              const tV = VV[PV];
              tV.clone(XV + "." + tV.name, pV)
            }
          }
          return pV
        }
        getAnimationRanges() {
          const VV = [];
          let XV;
          for (XV in this._ranges) VV.push(this._ranges[XV]);
          return VV
        }
        beginAnimation(VV, XV, PV, tV) {
          const pV = this.getAnimationRange(VV);
          return pV ? this._scene.beginAnimation(this, pV.from, pV.to, XV, PV, tV) : null
        }
        serializeAnimationRanges() {
          const VV = [];
          for (const XV in this._ranges) {
            const PV = this._ranges[XV];
            if (!PV) continue;
            const tV = {};
            tV.name = XV, tV.from = PV.from, tV.to = PV.to, VV.push(tV)
          }
          return VV
        }
        computeWorldMatrix(VV) {
          return this._worldMatrix || (this._worldMatrix = pV.b.Identity()), this._worldMatrix
        }
        dispose(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !VV) {
            const PV = this.getDescendants(!0);
            for (const tV of PV) tV.dispose(VV, XV)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.HJ.notifyObservers(this), this.HJ.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const PV of this._behaviors) PV.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(VV, XV, PV) {
          if (XV.Lw)
            for (let tV = 0; tV < XV.Lw.length; tV++) {
              const PV = XV.Lw[tV];
              VV.createAnimationRange(PV.name, PV.from, PV.to)
            }
        }
        getHierarchyBoundingVectors() {
          let VV, XV, PV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.xJ().incrementRenderId(), this.computeWorldMatrix(!0);
          const fV = this;
          if (fV.oR && fV.YF) {
            const PV = fV.oR();
            VV = PV.boundingBox.minimumWorld.clone(), XV = PV.boundingBox.maximumWorld.clone()
          } else VV = new pV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), XV = new pV.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (PV) {
            const PV = this.getDescendants(!1);
            for (const fV of PV) {
              const PV = fV;
              if (PV.computeWorldMatrix(!0), tV && !tV(PV)) continue;
              if (!PV.oR || 0 === PV.getTotalVertices()) continue;
              const IV = PV.oR().boundingBox,
                SV = IV.minimumWorld,
                gV = IV.maximumWorld;
              pV.o.CheckExtends(SV, VV, XV), pV.o.CheckExtends(gV, VV, XV)
            }
          }
          return {
            min: VV,
            max: XV
          }
        }
      }, (() => {
        const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [(0, fV.K)()], PV = [(0, fV.K)()], cV = [(0, fV.K)()], bV = [(0, fV.K)()], kV = [(0, fV.K)()], (0, tV.j)(null, null, XV, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: VV => "name" in VV,
            get: VV => VV.name,
            set: (VV, XV) => {
              VV.name = XV
            }
          },
          metadata: pV
        }, LV, TV), (0, tV.j)(null, null, PV, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: VV => "id" in VV,
            get: VV => VV.id,
            set: (VV, XV) => {
              VV.id = XV
            }
          },
          metadata: pV
        }, wV, nV), (0, tV.j)(null, null, cV, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: VV => "uniqueId" in VV,
            get: VV => VV.uniqueId,
            set: (VV, XV) => {
              VV.uniqueId = XV
            }
          },
          metadata: pV
        }, eV, sV), (0, tV.j)(null, null, bV, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: VV => "state" in VV,
            get: VV => VV.state,
            set: (VV, XV) => {
              VV.state = XV
            }
          },
          metadata: pV
        }, YV, UV), (0, tV.j)(null, null, kV, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: VV => "metadata" in VV,
            get: VV => VV.metadata,
            set: (VV, XV) => {
              VV.metadata = XV
            }
          },
          metadata: pV
        }, CV, lV), pV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pV
        })
      })(), VV._AnimationRangeFactory = (VV, XV, PV) => {
        throw (0, gV.l)("AnimationRange")
      }, VV._NodeConstructors = {}, VV
    })()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);