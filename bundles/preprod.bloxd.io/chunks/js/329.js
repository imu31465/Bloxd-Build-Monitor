export const id = 329;
export const ids = [329];
export const modules = {
  44813: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => jP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(40968),
      SP = RP(41088),
      GP = RP(44769),
      lP = RP(44672),
      wP = RP(41014),
      IP = RP(44748),
      gP = RP(44574);
    let jP = (() => {
      var PP, JP;
      let RP, jP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP = GP.e,
        aP = [],
        YP = [],
        iP = [],
        WP = [],
        mP = [],
        OP = [],
        rP = [],
        XP = [],
        oP = [],
        NP = [],
        cP = [],
        FP = [],
        kP = [],
        qP = [],
        eP = [],
        dP = [],
        KP = [],
        BP = [],
        QP = [],
        CP = [],
        MP = [];
      return PP = class extends hP {
        get range() {
          return this._range
        }
        set range(PP) {
          this._range = PP, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(PP) {
          this._intensityMode = PP, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(PP) {
          this._radius = PP, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, AP.d)(this, JP, "f")
        }
        set renderPriority(PP) {
          (0, AP.g)(this, JP, PP, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(PP) {
          this._shadowEnabled !== PP && (this._shadowEnabled = PP, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(PP) {
          this._includedOnlyMeshes = PP, this._hookArrayForIncludedOnly(PP)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(PP) {
          this._excludedMeshes = PP, this._hookArrayForExcluded(PP)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(PP) {
          this._excludeWithLayerMask = PP, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(PP) {
          this._includeOnlyWithLayerMask = PP, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(PP) {
          this._lightmapMode !== PP && (this._lightmapMode = PP, this._markMeshesAsLightDirty())
        }
        getViewMatrix(PP) {
          return null
        }
        getProjectionMatrix(PP, JP) {
          return null
        }
        constructor(RP, fP, sP) {
          super(RP, fP, !1), this.diffuse = ((0, AP.l)(this, aP), (0, AP.l)(this, YP, new SP.c(1, 1, 1))), this.specular = ((0, AP.l)(this, iP), (0, AP.l)(this, WP, new SP.c(1, 1, 1))), this.falloffType = ((0, AP.l)(this, mP), (0, AP.l)(this, OP, PP.FALLOFF_DEFAULT)), this.intensity = ((0, AP.l)(this, rP), (0, AP.l)(this, XP, 1)), this._range = ((0, AP.l)(this, oP), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = PP.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, AP.l)(this, NP, void 0), JP.set(this, ((0, AP.l)(this, cP), (0, AP.l)(this, FP, 0))), this._shadowEnabled = ((0, AP.l)(this, kP), (0, AP.l)(this, qP, !0)), this._includedOnlyMeshes = (0, AP.l)(this, eP), this._excludeWithLayerMask = (0, AP.l)(this, dP, 0), this._includeOnlyWithLayerMask = ((0, AP.l)(this, KP), (0, AP.l)(this, BP, 0)), this._lightmapMode = ((0, AP.l)(this, QP), (0, AP.l)(this, CP, 0)), this._shadowGenerators = ((0, AP.l)(this, MP), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, sP || this.YM().addLight(this), this._uniformBuffer = new lP.b(this.YM().Ky(), void 0, void 0, RP), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], sP || this._resyncMeshes()
        }
        transferTexturesToEffect(PP, JP) {
          return this
        }
        _bindLight(PP, JP, RP, AP) {
          let fP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const sP = PP.toString();
          let GP = !1;
          if (this._uniformBuffer.bindToEffect(RP, "Light" + sP), this._renderId !== JP.getRenderId() || this._lastUseSpecular !== AP || !this._uniformBuffer.useUbo) {
            this._renderId = JP.getRenderId(), this._lastUseSpecular = AP;
            const PP = this.getScaledIntensity();
            this.transferToEffect(RP, sP), this.diffuse.scaleToRef(PP, SP.i.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", SP.i.Color3[0], this.range, sP), AP && (this.specular.scaleToRef(PP, SP.i.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", SP.i.Color3[1], this.radius, sP)), GP = !0
          }
          if (this.transferTexturesToEffect(RP, sP), JP.shadowsEnabled && this.shadowEnabled && fP) {
            const PP = this.getShadowGenerator(JP.activeCamera) ?? this.getShadowGenerator();
            PP && (PP.bindShadowLight(sP, RP), GP = !0)
          }
          GP ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(PP) {
          let JP = "Name: " + this.name;
          if (JP += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let RP = 0; RP < this.animations.length; RP++) JP += ", animation[0]: " + this.animations[RP].toString(PP);
          return JP
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.qm() || this._resyncMeshes()
        }
        lD(PP) {
          super.lD(PP), this._resyncMeshes()
        }
        getShadowGenerator() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(PP) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return sP.s.Zero()
        }
        canAffectMesh(PP) {
          return !PP || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(PP)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(PP)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & PP.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & PP.layerMask)))
        }
        dispose(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const PP = this._shadowGenerators.values();
            for (let JP = PP.next(); !0 !== JP.done; JP = PP.next()) {
              JP.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.YM().stopAnimation(this), this._parentContainer) {
            const PP = this._parentContainer.lights.indexOf(this);
            PP > -1 && this._parentContainer.lights.splice(PP, 1), this._parentContainer = null
          }
          for (const RP of this.YM().meshes) RP._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.YM().removeLight(this), super.dispose(PP, JP)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(JP) {
          let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const AP = PP.GetConstructorFromName(this.getTypeID(), JP, this.YM());
          if (!AP) return null;
          const fP = gP.d.Clone(AP, this);
          return JP && (fP.name = JP), RP && (fP.parent = RP), fP.lD(this.isEnabled()), this.onClonedObservable.notifyObservers(fP), fP
        }
        serialize() {
          const PP = gP.d.Serialize(this);
          if (PP.uniqueId = this.uniqueId, PP.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(PP), this.excludedMeshes.length > 0) {
            PP.excludedMeshesIds = [];
            for (const JP of this.excludedMeshes) PP.excludedMeshesIds.push(JP.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            PP.includedOnlyMeshesIds = [];
            for (const JP of this.includedOnlyMeshes) PP.includedOnlyMeshesIds.push(JP.id)
          }
          return gP.d.AppendSerializedAnimations(this, PP), PP.Dp = this.serializeAnimationRanges(), PP.isEnabled = this.isEnabled(), PP
        }
        static GetConstructorFromName(PP, JP, RP) {
          const AP = GP.e.Construct("Light_Type_" + PP, JP, RP);
          return AP || null
        }
        static Parse(JP, RP) {
          let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const fP = PP.GetConstructorFromName(JP.type, JP.name, RP);
          if (!fP) return null;
          const sP = gP.d.Parse(fP, JP, RP, AP);
          if (JP.excludedMeshesIds && (sP._excludedMeshesIds = JP.excludedMeshesIds), JP.includedOnlyMeshesIds && (sP._includedOnlyMeshesIds = JP.includedOnlyMeshesIds), void 0 !== JP.parentId && (sP._waitingParentId = JP.parentId), void 0 !== JP.parentInstanceIndex && (sP._waitingParentInstanceIndex = JP.parentInstanceIndex), void 0 !== JP.falloffType && (sP.falloffType = JP.falloffType), void 0 !== JP.lightmapMode && (sP.lightmapMode = JP.lightmapMode), JP.animations) {
            for (let PP = 0; PP < JP.animations.length; PP++) {
              const RP = JP.animations[PP],
                AP = (0, wP.c)("BABYLON.Animation");
              AP && sP.animations.push(AP.Parse(RP))
            }
            GP.e.ParseAnimationRanges(sP, JP, RP)
          }
          return JP.autoAnimate && RP.beginAnimation(sP, JP.autoAnimateFrom, JP.autoAnimateTo, JP.autoAnimateLoop, JP.autoAnimateSpeed || 1), void 0 !== JP.isEnabled && sP.lD(JP.isEnabled), sP._onParsed(JP, RP, AP), sP
        }
        _onParsed(PP, JP) {}
        _hookArrayForExcluded(PP) {
          var JP = this;
          const RP = PP.push;
          PP.push = function() {
            for (var AP = arguments.length, fP = new Array(AP), sP = 0; sP < AP; sP++) fP[sP] = arguments[sP];
            const SP = RP.apply(PP, fP);
            if (JP._clusteredContainer) return SP;
            for (const PP of fP) PP._resyncLightSource(JP);
            return SP
          };
          const AP = PP.splice;
          PP.splice = (JP, RP) => {
            const fP = AP.call(PP, JP, RP ?? PP.length);
            if (this._clusteredContainer) return fP;
            for (const PP of fP) PP._resyncLightSource(this);
            return fP
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(PP) {
          var JP = this;
          const RP = PP.push;
          PP.push = function() {
            for (var AP = arguments.length, fP = new Array(AP), sP = 0; sP < AP; sP++) fP[sP] = arguments[sP];
            const SP = RP.apply(PP, fP);
            return JP._resyncMeshes(), SP
          };
          const AP = PP.splice;
          PP.splice = (JP, RP) => {
            const fP = AP.call(PP, JP, RP ?? PP.length);
            return this._resyncMeshes(), fP
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const PP of this.YM().meshes) PP._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const PP of this.YM().meshes) - 1 !== PP.lightSources.indexOf(this) && PP._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.YM().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let JP = 0;
          const RP = this.getTypeID();
          let AP = this.intensityMode;
          switch (AP === PP.INTENSITYMODE_AUTOMATIC && (AP = RP === PP.LIGHTTYPEID_DIRECTIONALLIGHT ? PP.INTENSITYMODE_ILLUMINANCE : PP.INTENSITYMODE_LUMINOUSINTENSITY), RP) {
            case PP.LIGHTTYPEID_POINTLIGHT:
            case PP.LIGHTTYPEID_SPOTLIGHT:
              switch (AP) {
                case PP.INTENSITYMODE_LUMINOUSPOWER:
                  JP = 1 / (4 * Math.PI);
                  break;
                case PP.INTENSITYMODE_LUMINOUSINTENSITY:
                  JP = 1;
                  break;
                case PP.INTENSITYMODE_LUMINANCE:
                  JP = this.radius * this.radius
              }
              break;
            case PP.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (AP) {
                case PP.INTENSITYMODE_ILLUMINANCE:
                  JP = 1;
                  break;
                case PP.INTENSITYMODE_LUMINANCE: {
                  let PP = this.radius;
                  PP = Math.max(PP, .001);
                  JP = 2 * Math.PI * (1 - Math.cos(PP));
                  break
                }
              }
              break;
            case PP.LIGHTTYPEID_HEMISPHERICLIGHT:
            case PP.LIGHTTYPEID_RECT_AREALIGHT:
              JP = 1
          }
          return JP
        }
        _reorderLightsInScene() {
          const PP = this.YM();
          0 != this._renderPriority && (PP.requireLightSorting = !0), this.YM().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, JP = new WeakMap, (() => {
        const JP = "function" === typeof Symbol && Symbol.metadata ? Object.create(hP[Symbol.metadata] ?? null) : void 0;
        RP = [(0, fP.k)()], jP = [(0, fP.k)()], vP = [(0, fP.F)()], yP = [(0, fP.F)()], zP = [(0, fP.F)()], pP = [(0, fP.F)()], xP = [(0, fP.F)()], LP = [(0, fP.F)()], HP = [(0, fP.d)("_reorderLightsInScene")], ZP = [(0, fP.F)("shadowEnabled")], nP = [(0, fP.F)("excludeWithLayerMask")], DP = [(0, fP.F)("includeOnlyWithLayerMask")], TP = [(0, fP.F)("lightmapMode")], (0, AP.j)(PP, null, zP, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: PP => "range" in PP,
            get: PP => PP.range
          },
          metadata: JP
        }, null, aP), (0, AP.j)(PP, null, pP, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: PP => "intensityMode" in PP,
            get: PP => PP.intensityMode
          },
          metadata: JP
        }, null, aP), (0, AP.j)(PP, null, xP, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: PP => "radius" in PP,
            get: PP => PP.radius
          },
          metadata: JP
        }, null, aP), (0, AP.j)(PP, null, HP, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: PP => "renderPriority" in PP,
            get: PP => PP.renderPriority,
            set: (PP, JP) => {
              PP.renderPriority = JP
            }
          },
          metadata: JP
        }, FP, kP), (0, AP.j)(null, null, RP, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: PP => "diffuse" in PP,
            get: PP => PP.diffuse,
            set: (PP, JP) => {
              PP.diffuse = JP
            }
          },
          metadata: JP
        }, YP, iP), (0, AP.j)(null, null, jP, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: PP => "specular" in PP,
            get: PP => PP.specular,
            set: (PP, JP) => {
              PP.specular = JP
            }
          },
          metadata: JP
        }, WP, mP), (0, AP.j)(null, null, vP, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: PP => "falloffType" in PP,
            get: PP => PP.falloffType,
            set: (PP, JP) => {
              PP.falloffType = JP
            }
          },
          metadata: JP
        }, OP, rP), (0, AP.j)(null, null, yP, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "intensity" in PP,
            get: PP => PP.intensity,
            set: (PP, JP) => {
              PP.intensity = JP
            }
          },
          metadata: JP
        }, XP, oP), (0, AP.j)(null, null, LP, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: PP => "_renderPriority" in PP,
            get: PP => PP._renderPriority,
            set: (PP, JP) => {
              PP._renderPriority = JP
            }
          },
          metadata: JP
        }, NP, cP), (0, AP.j)(null, null, ZP, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "_shadowEnabled" in PP,
            get: PP => PP._shadowEnabled,
            set: (PP, JP) => {
              PP._shadowEnabled = JP
            }
          },
          metadata: JP
        }, qP, eP), (0, AP.j)(null, null, nP, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: PP => "_excludeWithLayerMask" in PP,
            get: PP => PP._excludeWithLayerMask,
            set: (PP, JP) => {
              PP._excludeWithLayerMask = JP
            }
          },
          metadata: JP
        }, dP, KP), (0, AP.j)(null, null, DP, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: PP => "_includeOnlyWithLayerMask" in PP,
            get: PP => PP._includeOnlyWithLayerMask,
            set: (PP, JP) => {
              PP._includeOnlyWithLayerMask = JP
            }
          },
          metadata: JP
        }, BP, QP), (0, AP.j)(null, null, TP, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: PP => "_lightmapMode" in PP,
            get: PP => PP._lightmapMode,
            set: (PP, JP) => {
              PP._lightmapMode = JP
            }
          },
          metadata: JP
        }, CP, MP), JP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: JP
        })
      })(), PP.FALLOFF_DEFAULT = IP.b.FALLOFF_DEFAULT, PP.FALLOFF_PHYSICAL = IP.b.FALLOFF_PHYSICAL, PP.FALLOFF_GLTF = IP.b.FALLOFF_GLTF, PP.FALLOFF_STANDARD = IP.b.FALLOFF_STANDARD, PP.LIGHTMAP_DEFAULT = IP.b.LIGHTMAP_DEFAULT, PP.LIGHTMAP_SPECULAR = IP.b.LIGHTMAP_SPECULAR, PP.LIGHTMAP_SHADOWSONLY = IP.b.LIGHTMAP_SHADOWSONLY, PP.INTENSITYMODE_AUTOMATIC = IP.b.INTENSITYMODE_AUTOMATIC, PP.INTENSITYMODE_LUMINOUSPOWER = IP.b.INTENSITYMODE_LUMINOUSPOWER, PP.INTENSITYMODE_LUMINOUSINTENSITY = IP.b.INTENSITYMODE_LUMINOUSINTENSITY, PP.INTENSITYMODE_ILLUMINANCE = IP.b.INTENSITYMODE_ILLUMINANCE, PP.INTENSITYMODE_LUMINANCE = IP.b.INTENSITYMODE_LUMINANCE, PP.LIGHTTYPEID_POINTLIGHT = IP.b.LIGHTTYPEID_POINTLIGHT, PP.LIGHTTYPEID_DIRECTIONALLIGHT = IP.b.LIGHTTYPEID_DIRECTIONALLIGHT, PP.LIGHTTYPEID_SPOTLIGHT = IP.b.LIGHTTYPEID_SPOTLIGHT, PP.LIGHTTYPEID_HEMISPHERICLIGHT = IP.b.LIGHTTYPEID_HEMISPHERICLIGHT, PP.LIGHTTYPEID_RECT_AREALIGHT = IP.b.LIGHTTYPEID_RECT_AREALIGHT, PP
    })()
  },
  44769: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => gP
    });
    var AP = RP(44547),
      fP = RP(40968),
      sP = RP(44553),
      SP = RP(40997),
      GP = RP(40988),
      lP = RP(44430),
      wP = RP(44574);
    class IP {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new SP.b, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new SP.b, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let gP = (() => {
      var PP;
      let JP, RP, gP, jP, vP, yP = [],
        zP = [],
        pP = [],
        xP = [],
        LP = [],
        HP = [],
        ZP = [],
        nP = [],
        DP = [],
        TP = [];
      return PP = class {
        static AddNodeConstructor(PP, JP) {
          this._NodeConstructors[PP] = JP
        }
        static Construct(PP, JP, RP, AP) {
          const fP = this._NodeConstructors[PP];
          return fP ? fP(JP, RP, AP) : null
        }
        set accessibilityTag(PP) {
          this._accessibilityTag = PP, this.onAccessibilityTagChangedObservable.notifyObservers(PP)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(PP) {
          this._nodeDataStorage._doNotSerialize = PP
        }
        qm() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(PP) {
          if (this._parentNode === PP) return;
          const JP = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const JP = this._parentNode._children.indexOf(this); - 1 !== JP && this._parentNode._children.splice(JP, 1), PP || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = PP, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), JP || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(PP) {
          this._nodeDataStorage._inheritVisibility = PP
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(PP) {
          this._nodeDataStorage._isVisible = PP
        }
        _serializeAsParent(PP) {
          PP.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const PP = this._scene.rootNodes,
              JP = PP.length - 1;
            PP[this._nodeDataStorage._sceneRootNodesIndex] = PP[JP], PP[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(PP) {
          this._animationPropertiesOverride = PP
        }
        getClassName() {
          return "Node"
        }
        set onDispose(PP) {
          this._onDisposeObserver && this.PU.remove(this._onDisposeObserver), this._onDisposeObserver = this.PU.add(PP)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var PP;
          return (PP = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (PP._onEffectiveEnabledStateChangedObservable = new SP.b)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new IP, this.name = (0, AP.l)(this, yP, void 0), this.id = ((0, AP.l)(this, zP), (0, AP.l)(this, pP, void 0)), this.uniqueId = ((0, AP.l)(this, xP), (0, AP.l)(this, LP, void 0)), this.state = ((0, AP.l)(this, HP), (0, AP.l)(this, ZP, "")), this.metadata = ((0, AP.l)(this, nP), (0, AP.l)(this, DP, null)), this._internalMetadata = (0, AP.l)(this, TP), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new SP.b, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = fP.d.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.PU = new SP.b, this._onDisposeObserver = null, this._behaviors = new Array, this.name = PP, this.id = PP, this._scene = JP || GP.b.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), RP && this._addToSceneRootNodes()
        }
        YM() {
          return this._scene
        }
        Ky() {
          return this._scene.Ky()
        }
        addBehavior(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(PP) || (PP.init(), this._scene.isLoading && !JP ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(PP) && PP.attach(this)
          })) : PP.attach(this), this._behaviors.push(PP)), this
        }
        removeBehavior(PP) {
          const JP = this._behaviors.indexOf(PP);
          return -1 === JP || (this._behaviors.splice(JP, 1), PP.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(PP) {
          for (const JP of this._behaviors)
            if (JP.name === PP) return JP;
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
        updateCache(PP) {
          !PP && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(PP) {
          return this.parent ? this.parent._getActionManagerForTrigger(PP, !1) : null
        }
        _updateCache(PP) {}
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
        LsP(PP) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const PP = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!PP && PP.hasObservers()
        }
        _syncParentEnabledState() {
          const PP = this._hasEffectiveEnabledStateObservers(),
            JP = PP ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const RP of this._children) RP._syncParentEnabledState();
          if (PP) {
            const PP = this.isEnabled();
            PP !== JP && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(PP)
          }
        }
        lD(PP) {
          if (this._nodeDataStorage._isEnabled === PP) return;
          const JP = this._hasEffectiveEnabledStateObservers(),
            RP = JP ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = PP, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(PP), JP) {
            const PP = this.isEnabled();
            PP !== RP && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(PP)
          }
        }
        isDescendantOf(PP) {
          return !!this.parent && (this.parent === PP || this.parent.isDescendantOf(PP))
        }
        _getDescendants(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            RP = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let AP = 0; AP < this._children.length; AP++) {
              const fP = this._children[AP];
              RP && !RP(fP) || PP.push(fP), JP || fP._getDescendants(PP, !1, RP)
            }
        }
        getDescendants(PP, JP) {
          const RP = [];
          return this._getDescendants(RP, PP, JP), RP
        }
        getChildMeshes(PP, JP) {
          const RP = [];
          return this._getDescendants(RP, PP, (PP => (!JP || JP(PP)) && void 0 !== PP.cullingStrategy)), RP
        }
        getChildren(PP) {
          let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(JP, PP)
        }
        _setReady(PP) {
          PP !== this._nodeDataStorage._isReady && (PP ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(PP) {
          for (let JP = 0; JP < this.animations.length; JP++) {
            const RP = this.animations[JP];
            if (RP.name === PP) return RP
          }
          return null
        }
        createAnimationRange(JP, RP, AP) {
          if (!this._ranges[JP]) {
            this._ranges[JP] = PP._AnimationRangeFactory(JP, RP, AP);
            for (let PP = 0, fP = this.animations.length; PP < fP; PP++) this.animations[PP] && this.animations[PP].createRange(JP, RP, AP)
          }
        }
        deleteAnimationRange(PP) {
          let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let RP = 0, AP = this.animations.length; RP < AP; RP++) this.animations[RP] && this.animations[RP].deleteRange(PP, JP);
          this._ranges[PP] = null
        }
        getAnimationRange(PP) {
          return this._ranges[PP] || null
        }
        clone(JP, RP, AP) {
          const fP = wP.d.Clone((() => new PP(JP, this.YM())), this);
          if (RP && (fP.parent = RP), !AP) {
            const PP = this.getDescendants(!0);
            for (let RP = 0; RP < PP.length; RP++) {
              const AP = PP[RP];
              AP.clone(JP + "." + AP.name, fP)
            }
          }
          return fP
        }
        getAnimationRanges() {
          const PP = [];
          let JP;
          for (JP in this._ranges) PP.push(this._ranges[JP]);
          return PP
        }
        beginAnimation(PP, JP, RP, AP) {
          const fP = this.getAnimationRange(PP);
          return fP ? this._scene.beginAnimation(this, fP.from, fP.to, JP, RP, AP) : null
        }
        serializeAnimationRanges() {
          const PP = [];
          for (const JP in this._ranges) {
            const RP = this._ranges[JP];
            if (!RP) continue;
            const AP = {};
            AP.name = JP, AP.from = RP.from, AP.to = RP.to, PP.push(AP)
          }
          return PP
        }
        computeWorldMatrix(PP) {
          return this._worldMatrix || (this._worldMatrix = fP.d.Identity()), this._worldMatrix
        }
        dispose(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !PP) {
            const RP = this.getDescendants(!0);
            for (const AP of RP) AP.dispose(PP, JP)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.PU.notifyObservers(this), this.PU.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const RP of this._behaviors) RP.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(PP, JP, RP) {
          if (JP.Dp)
            for (let AP = 0; AP < JP.Dp.length; AP++) {
              const RP = JP.Dp[AP];
              PP.createAnimationRange(RP.name, RP.from, RP.to)
            }
        }
        getHierarchyBoundingVectors() {
          let PP, JP, RP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.YM().incrementRenderId(), this.computeWorldMatrix(!0);
          const sP = this;
          if (sP.yE && sP.wW) {
            const RP = sP.yE();
            PP = RP.boundingBox.minimumWorld.clone(), JP = RP.boundingBox.maximumWorld.clone()
          } else PP = new fP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), JP = new fP.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (RP) {
            const RP = this.getDescendants(!1);
            for (const sP of RP) {
              const RP = sP;
              if (RP.computeWorldMatrix(!0), AP && !AP(RP)) continue;
              if (!RP.yE || 0 === RP.getTotalVertices()) continue;
              const SP = RP.yE().boundingBox,
                GP = SP.minimumWorld,
                lP = SP.maximumWorld;
              fP.s.CheckExtends(GP, PP, JP), fP.s.CheckExtends(lP, PP, JP)
            }
          }
          return {
            min: PP,
            max: JP
          }
        }
      }, (() => {
        const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [(0, sP.F)()], RP = [(0, sP.F)()], gP = [(0, sP.F)()], jP = [(0, sP.F)()], vP = [(0, sP.F)()], (0, AP.j)(null, null, JP, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: PP => "name" in PP,
            get: PP => PP.name,
            set: (PP, JP) => {
              PP.name = JP
            }
          },
          metadata: fP
        }, yP, zP), (0, AP.j)(null, null, RP, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: PP => "id" in PP,
            get: PP => PP.id,
            set: (PP, JP) => {
              PP.id = JP
            }
          },
          metadata: fP
        }, pP, xP), (0, AP.j)(null, null, gP, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: PP => "uniqueId" in PP,
            get: PP => PP.uniqueId,
            set: (PP, JP) => {
              PP.uniqueId = JP
            }
          },
          metadata: fP
        }, LP, HP), (0, AP.j)(null, null, jP, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: PP => "state" in PP,
            get: PP => PP.state,
            set: (PP, JP) => {
              PP.state = JP
            }
          },
          metadata: fP
        }, ZP, nP), (0, AP.j)(null, null, vP, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: PP => "metadata" in PP,
            get: PP => PP.metadata,
            set: (PP, JP) => {
              PP.metadata = JP
            }
          },
          metadata: fP
        }, DP, TP), fP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fP
        })
      })(), PP._AnimationRangeFactory = (PP, JP, RP) => {
        throw (0, lP.m)("AnimationRange")
      }, PP._NodeConstructors = {}, PP
    })()
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);