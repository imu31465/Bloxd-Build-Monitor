export const id = 321;
export const ids = [321];
export const modules = {
  43897: (II, RI, sI) => {
    sI.d(RI, {
      d: () => cI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(40244),
      eI = sI(40354),
      gI = sI(43859),
      MI = sI(43763),
      OI = sI(40277),
      lI = sI(43833),
      AI = sI(43645);
    let cI = (() => {
      var II, RI;
      let sI, cI, zI, JI, qI, XI, wI, EI, kI, bI, xI, SI, HI, pI = gI.d,
        vI = [],
        KI = [],
        rI = [],
        dI = [],
        jI = [],
        nI = [],
        ZI = [],
        LI = [],
        CI = [],
        FI = [],
        iI = [],
        mI = [],
        VI = [],
        DI = [],
        BI = [],
        tI = [],
        fI = [],
        YI = [],
        UI = [],
        GI = [],
        uI = [];
      return II = class extends pI {
        get range() {
          return this._range
        }
        set range(II) {
          this._range = II, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(II) {
          this._intensityMode = II, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(II) {
          this._radius = II, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, WI.d)(this, RI, "f")
        }
        set renderPriority(II) {
          (0, WI.h)(this, RI, II, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(II) {
          this._shadowEnabled !== II && (this._shadowEnabled = II, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(II) {
          this._includedOnlyMeshes = II, this._hookArrayForIncludedOnly(II)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(II) {
          this._excludedMeshes = II, this._hookArrayForExcluded(II)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(II) {
          this._excludeWithLayerMask = II, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(II) {
          this._includeOnlyWithLayerMask = II, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(II) {
          this._lightmapMode !== II && (this._lightmapMode = II, this._markMeshesAsLightDirty())
        }
        getViewMatrix(II) {
          return null
        }
        getProjectionMatrix(II, RI) {
          return null
        }
        constructor(sI, QI, TI) {
          super(sI, QI, !1), this.diffuse = ((0, WI.l)(this, vI), (0, WI.l)(this, KI, new eI.e(1, 1, 1))), this.specular = ((0, WI.l)(this, rI), (0, WI.l)(this, dI, new eI.e(1, 1, 1))), this.falloffType = ((0, WI.l)(this, jI), (0, WI.l)(this, nI, II.FALLOFF_DEFAULT)), this.intensity = ((0, WI.l)(this, ZI), (0, WI.l)(this, LI, 1)), this._range = ((0, WI.l)(this, CI), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = II.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, WI.l)(this, FI, void 0), RI.set(this, ((0, WI.l)(this, iI), (0, WI.l)(this, mI, 0))), this._shadowEnabled = ((0, WI.l)(this, VI), (0, WI.l)(this, DI, !0)), this._includedOnlyMeshes = (0, WI.l)(this, BI), this._excludeWithLayerMask = (0, WI.l)(this, tI, 0), this._includeOnlyWithLayerMask = ((0, WI.l)(this, fI), (0, WI.l)(this, YI, 0)), this._lightmapMode = ((0, WI.l)(this, UI), (0, WI.l)(this, GI, 0)), this._shadowGenerators = ((0, WI.l)(this, uI), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, TI || this.rU().addLight(this), this._uniformBuffer = new MI.b(this.rU().iJ(), void 0, void 0, sI), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], TI || this._resyncMeshes()
        }
        transferTexturesToEffect(II, RI) {
          return this
        }
        _bindLight(II, RI, sI, WI) {
          let QI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const TI = II.toString();
          let gI = !1;
          if (this._uniformBuffer.bindToEffect(sI, "Light" + TI), this._renderId !== RI.getRenderId() || this._lastUseSpecular !== WI || !this._uniformBuffer.useUbo) {
            this._renderId = RI.getRenderId(), this._lastUseSpecular = WI;
            const II = this.getScaledIntensity();
            this.transferToEffect(sI, TI), this.diffuse.scaleToRef(II, eI.k.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", eI.k.Color3[0], this.range, TI), WI && (this.specular.scaleToRef(II, eI.k.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", eI.k.Color3[1], this.radius, TI)), gI = !0
          }
          if (this.transferTexturesToEffect(sI, TI), RI.shadowsEnabled && this.shadowEnabled && QI) {
            const II = this.getShadowGenerator(RI.activeCamera) ?? this.getShadowGenerator();
            II && (II.bindShadowLight(TI, sI), gI = !0)
          }
          gI ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(II) {
          let RI = "Name: " + this.name;
          if (RI += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let sI = 0; sI < this.animations.length; sI++) RI += ", animation[0]: " + this.animations[sI].toString(II);
          return RI
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.rC() || this._resyncMeshes()
        }
        lH(II) {
          super.lH(II), this._resyncMeshes()
        }
        getShadowGenerator() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(II) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return TI.n.Zero()
        }
        canAffectMesh(II) {
          return !II || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(II)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(II)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & II.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & II.layerMask)))
        }
        dispose(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const II = this._shadowGenerators.values();
            for (let RI = II.next(); !0 !== RI.done; RI = II.next()) {
              RI.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.rU().stopAnimation(this), this._parentContainer) {
            const II = this._parentContainer.lights.indexOf(this);
            II > -1 && this._parentContainer.lights.splice(II, 1), this._parentContainer = null
          }
          for (const sI of this.rU().meshes) sI._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.rU().removeLight(this), super.dispose(II, RI)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(RI) {
          let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const WI = II.GetConstructorFromName(this.getTypeID(), RI, this.rU());
          if (!WI) return null;
          const QI = AI.c.Clone(WI, this);
          return RI && (QI.name = RI), sI && (QI.parent = sI), QI.lH(this.isEnabled()), this.onClonedObservable.notifyObservers(QI), QI
        }
        serialize() {
          const II = AI.c.Serialize(this);
          if (II.uniqueId = this.uniqueId, II.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(II), this.excludedMeshes.length > 0) {
            II.excludedMeshesIds = [];
            for (const RI of this.excludedMeshes) II.excludedMeshesIds.push(RI.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            II.includedOnlyMeshesIds = [];
            for (const RI of this.includedOnlyMeshes) II.includedOnlyMeshesIds.push(RI.id)
          }
          return AI.c.AppendSerializedAnimations(this, II), II.AX = this.serializeAnimationRanges(), II.isEnabled = this.isEnabled(), II
        }
        static GetConstructorFromName(II, RI, sI) {
          const WI = gI.d.Construct("Light_Type_" + II, RI, sI);
          return WI || null
        }
        static Parse(RI, sI) {
          let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const QI = II.GetConstructorFromName(RI.type, RI.name, sI);
          if (!QI) return null;
          const TI = AI.c.Parse(QI, RI, sI, WI);
          if (RI.excludedMeshesIds && (TI._excludedMeshesIds = RI.excludedMeshesIds), RI.includedOnlyMeshesIds && (TI._includedOnlyMeshesIds = RI.includedOnlyMeshesIds), void 0 !== RI.parentId && (TI._waitingParentId = RI.parentId), void 0 !== RI.parentInstanceIndex && (TI._waitingParentInstanceIndex = RI.parentInstanceIndex), void 0 !== RI.falloffType && (TI.falloffType = RI.falloffType), void 0 !== RI.lightmapMode && (TI.lightmapMode = RI.lightmapMode), RI.animations) {
            for (let II = 0; II < RI.animations.length; II++) {
              const sI = RI.animations[II],
                WI = (0, OI.c)("BABYLON.Animation");
              WI && TI.animations.push(WI.Parse(sI))
            }
            gI.d.ParseAnimationRanges(TI, RI, sI)
          }
          return RI.autoAnimate && sI.beginAnimation(TI, RI.autoAnimateFrom, RI.autoAnimateTo, RI.autoAnimateLoop, RI.autoAnimateSpeed || 1), void 0 !== RI.isEnabled && TI.lH(RI.isEnabled), TI._onParsed(RI, sI, WI), TI
        }
        _onParsed(II, RI) {}
        _hookArrayForExcluded(II) {
          var RI = this;
          const sI = II.push;
          II.push = function() {
            for (var WI = arguments.length, QI = new Array(WI), TI = 0; TI < WI; TI++) QI[TI] = arguments[TI];
            const eI = sI.apply(II, QI);
            if (RI._clusteredContainer) return eI;
            for (const II of QI) II._resyncLightSource(RI);
            return eI
          };
          const WI = II.splice;
          II.splice = (RI, sI) => {
            const QI = WI.call(II, RI, sI ?? II.length);
            if (this._clusteredContainer) return QI;
            for (const II of QI) II._resyncLightSource(this);
            return QI
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(II) {
          var RI = this;
          const sI = II.push;
          II.push = function() {
            for (var WI = arguments.length, QI = new Array(WI), TI = 0; TI < WI; TI++) QI[TI] = arguments[TI];
            const eI = sI.apply(II, QI);
            return RI._resyncMeshes(), eI
          };
          const WI = II.splice;
          II.splice = (RI, sI) => {
            const QI = WI.call(II, RI, sI ?? II.length);
            return this._resyncMeshes(), QI
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const II of this.rU().meshes) II._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const II of this.rU().meshes) - 1 !== II.lightSources.indexOf(this) && II._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.rU().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let RI = 0;
          const sI = this.getTypeID();
          let WI = this.intensityMode;
          switch (WI === II.INTENSITYMODE_AUTOMATIC && (WI = sI === II.LIGHTTYPEID_DIRECTIONALLIGHT ? II.INTENSITYMODE_ILLUMINANCE : II.INTENSITYMODE_LUMINOUSINTENSITY), sI) {
            case II.LIGHTTYPEID_POINTLIGHT:
            case II.LIGHTTYPEID_SPOTLIGHT:
              switch (WI) {
                case II.INTENSITYMODE_LUMINOUSPOWER:
                  RI = 1 / (4 * Math.PI);
                  break;
                case II.INTENSITYMODE_LUMINOUSINTENSITY:
                  RI = 1;
                  break;
                case II.INTENSITYMODE_LUMINANCE:
                  RI = this.radius * this.radius
              }
              break;
            case II.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (WI) {
                case II.INTENSITYMODE_ILLUMINANCE:
                  RI = 1;
                  break;
                case II.INTENSITYMODE_LUMINANCE: {
                  let II = this.radius;
                  II = Math.max(II, .001);
                  RI = 2 * Math.PI * (1 - Math.cos(II));
                  break
                }
              }
              break;
            case II.LIGHTTYPEID_HEMISPHERICLIGHT:
            case II.LIGHTTYPEID_RECT_AREALIGHT:
              RI = 1
          }
          return RI
        }
        _reorderLightsInScene() {
          const II = this.rU();
          0 != this._renderPriority && (II.requireLightSorting = !0), this.rU().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, RI = new WeakMap, (() => {
        const RI = "function" === typeof Symbol && Symbol.metadata ? Object.create(pI[Symbol.metadata] ?? null) : void 0;
        sI = [(0, QI.h)()], cI = [(0, QI.h)()], zI = [(0, QI.D)()], JI = [(0, QI.D)()], qI = [(0, QI.D)()], XI = [(0, QI.D)()], wI = [(0, QI.D)()], EI = [(0, QI.D)()], kI = [(0, QI.c)("_reorderLightsInScene")], bI = [(0, QI.D)("shadowEnabled")], xI = [(0, QI.D)("excludeWithLayerMask")], SI = [(0, QI.D)("includeOnlyWithLayerMask")], HI = [(0, QI.D)("lightmapMode")], (0, WI.k)(II, null, qI, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: II => "range" in II,
            get: II => II.range
          },
          metadata: RI
        }, null, vI), (0, WI.k)(II, null, XI, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: II => "intensityMode" in II,
            get: II => II.intensityMode
          },
          metadata: RI
        }, null, vI), (0, WI.k)(II, null, wI, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: II => "radius" in II,
            get: II => II.radius
          },
          metadata: RI
        }, null, vI), (0, WI.k)(II, null, kI, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: II => "renderPriority" in II,
            get: II => II.renderPriority,
            set: (II, RI) => {
              II.renderPriority = RI
            }
          },
          metadata: RI
        }, mI, VI), (0, WI.k)(null, null, sI, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: II => "diffuse" in II,
            get: II => II.diffuse,
            set: (II, RI) => {
              II.diffuse = RI
            }
          },
          metadata: RI
        }, KI, rI), (0, WI.k)(null, null, cI, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: II => "specular" in II,
            get: II => II.specular,
            set: (II, RI) => {
              II.specular = RI
            }
          },
          metadata: RI
        }, dI, jI), (0, WI.k)(null, null, zI, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: II => "falloffType" in II,
            get: II => II.falloffType,
            set: (II, RI) => {
              II.falloffType = RI
            }
          },
          metadata: RI
        }, nI, ZI), (0, WI.k)(null, null, JI, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: II => "intensity" in II,
            get: II => II.intensity,
            set: (II, RI) => {
              II.intensity = RI
            }
          },
          metadata: RI
        }, LI, CI), (0, WI.k)(null, null, EI, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: II => "_renderPriority" in II,
            get: II => II._renderPriority,
            set: (II, RI) => {
              II._renderPriority = RI
            }
          },
          metadata: RI
        }, FI, iI), (0, WI.k)(null, null, bI, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "_shadowEnabled" in II,
            get: II => II._shadowEnabled,
            set: (II, RI) => {
              II._shadowEnabled = RI
            }
          },
          metadata: RI
        }, DI, BI), (0, WI.k)(null, null, xI, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: II => "_excludeWithLayerMask" in II,
            get: II => II._excludeWithLayerMask,
            set: (II, RI) => {
              II._excludeWithLayerMask = RI
            }
          },
          metadata: RI
        }, tI, fI), (0, WI.k)(null, null, SI, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: II => "_includeOnlyWithLayerMask" in II,
            get: II => II._includeOnlyWithLayerMask,
            set: (II, RI) => {
              II._includeOnlyWithLayerMask = RI
            }
          },
          metadata: RI
        }, YI, UI), (0, WI.k)(null, null, HI, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: II => "_lightmapMode" in II,
            get: II => II._lightmapMode,
            set: (II, RI) => {
              II._lightmapMode = RI
            }
          },
          metadata: RI
        }, GI, uI), RI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RI
        })
      })(), II.FALLOFF_DEFAULT = lI.e.FALLOFF_DEFAULT, II.FALLOFF_PHYSICAL = lI.e.FALLOFF_PHYSICAL, II.FALLOFF_GLTF = lI.e.FALLOFF_GLTF, II.FALLOFF_STANDARD = lI.e.FALLOFF_STANDARD, II.LIGHTMAP_DEFAULT = lI.e.LIGHTMAP_DEFAULT, II.LIGHTMAP_SPECULAR = lI.e.LIGHTMAP_SPECULAR, II.LIGHTMAP_SHADOWSONLY = lI.e.LIGHTMAP_SHADOWSONLY, II.INTENSITYMODE_AUTOMATIC = lI.e.INTENSITYMODE_AUTOMATIC, II.INTENSITYMODE_LUMINOUSPOWER = lI.e.INTENSITYMODE_LUMINOUSPOWER, II.INTENSITYMODE_LUMINOUSINTENSITY = lI.e.INTENSITYMODE_LUMINOUSINTENSITY, II.INTENSITYMODE_ILLUMINANCE = lI.e.INTENSITYMODE_ILLUMINANCE, II.INTENSITYMODE_LUMINANCE = lI.e.INTENSITYMODE_LUMINANCE, II.LIGHTTYPEID_POINTLIGHT = lI.e.LIGHTTYPEID_POINTLIGHT, II.LIGHTTYPEID_DIRECTIONALLIGHT = lI.e.LIGHTTYPEID_DIRECTIONALLIGHT, II.LIGHTTYPEID_SPOTLIGHT = lI.e.LIGHTTYPEID_SPOTLIGHT, II.LIGHTTYPEID_HEMISPHERICLIGHT = lI.e.LIGHTTYPEID_HEMISPHERICLIGHT, II.LIGHTTYPEID_RECT_AREALIGHT = lI.e.LIGHTTYPEID_RECT_AREALIGHT, II
    })()
  },
  43859: (II, RI, sI) => {
    sI.d(RI, {
      d: () => AI
    });
    var WI = sI(43623),
      QI = sI(40244),
      TI = sI(43626),
      eI = sI(40266),
      gI = sI(40261),
      MI = sI(43516),
      OI = sI(43645);
    class lI {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new eI.d, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new eI.d, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let AI = (() => {
      var II;
      let RI, sI, AI, cI, zI, JI = [],
        qI = [],
        XI = [],
        wI = [],
        EI = [],
        kI = [],
        bI = [],
        xI = [],
        SI = [],
        HI = [];
      return II = class {
        static AddNodeConstructor(II, RI) {
          this._NodeConstructors[II] = RI
        }
        static Construct(II, RI, sI, WI) {
          const QI = this._NodeConstructors[II];
          return QI ? QI(RI, sI, WI) : null
        }
        set accessibilityTag(II) {
          this._accessibilityTag = II, this.onAccessibilityTagChangedObservable.notifyObservers(II)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(II) {
          this._nodeDataStorage._doNotSerialize = II
        }
        rC() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(II) {
          if (this._parentNode === II) return;
          const RI = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const RI = this._parentNode._children.indexOf(this); - 1 !== RI && this._parentNode._children.splice(RI, 1), II || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = II, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), RI || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(II) {
          this._nodeDataStorage._inheritVisibility = II
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(II) {
          this._nodeDataStorage._isVisible = II
        }
        _serializeAsParent(II) {
          II.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const II = this._scene.rootNodes,
              RI = II.length - 1;
            II[this._nodeDataStorage._sceneRootNodesIndex] = II[RI], II[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(II) {
          this._animationPropertiesOverride = II
        }
        getClassName() {
          return "Node"
        }
        set onDispose(II) {
          this._onDisposeObserver && this.aU.remove(this._onDisposeObserver), this._onDisposeObserver = this.aU.add(II)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var II;
          return (II = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (II._onEffectiveEnabledStateChangedObservable = new eI.d)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new lI, this.name = (0, WI.l)(this, JI, void 0), this.id = ((0, WI.l)(this, qI), (0, WI.l)(this, XI, void 0)), this.uniqueId = ((0, WI.l)(this, wI), (0, WI.l)(this, EI, void 0)), this.state = ((0, WI.l)(this, kI), (0, WI.l)(this, bI, "")), this.metadata = ((0, WI.l)(this, xI), (0, WI.l)(this, SI, null)), this._internalMetadata = (0, WI.l)(this, HI), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new eI.d, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = QI.c.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.aU = new eI.d, this._onDisposeObserver = null, this._behaviors = new Array, this.name = II, this.id = II, this._scene = RI || gI.e.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), sI && this._addToSceneRootNodes()
        }
        rU() {
          return this._scene
        }
        iJ() {
          return this._scene.iJ()
        }
        addBehavior(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(II) || (II.init(), this._scene.isLoading && !RI ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(II) && II.attach(this)
          })) : II.attach(this), this._behaviors.push(II)), this
        }
        removeBehavior(II) {
          const RI = this._behaviors.indexOf(II);
          return -1 === RI || (this._behaviors.splice(RI, 1), II.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(II) {
          for (const RI of this._behaviors)
            if (RI.name === II) return RI;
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
        updateCache(II) {
          !II && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(II) {
          return this.parent ? this.parent._getActionManagerForTrigger(II, !1) : null
        }
        _updateCache(II) {}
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
        ZQI(II) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const II = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!II && II.hasObservers()
        }
        _syncParentEnabledState() {
          const II = this._hasEffectiveEnabledStateObservers(),
            RI = II ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const sI of this._children) sI._syncParentEnabledState();
          if (II) {
            const II = this.isEnabled();
            II !== RI && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(II)
          }
        }
        lH(II) {
          if (this._nodeDataStorage._isEnabled === II) return;
          const RI = this._hasEffectiveEnabledStateObservers(),
            sI = RI ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = II, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(II), RI) {
            const II = this.isEnabled();
            II !== sI && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(II)
          }
        }
        isDescendantOf(II) {
          return !!this.parent && (this.parent === II || this.parent.isDescendantOf(II))
        }
        _getDescendants(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            sI = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let WI = 0; WI < this._children.length; WI++) {
              const QI = this._children[WI];
              sI && !sI(QI) || II.push(QI), RI || QI._getDescendants(II, !1, sI)
            }
        }
        getDescendants(II, RI) {
          const sI = [];
          return this._getDescendants(sI, II, RI), sI
        }
        getChildMeshes(II, RI) {
          const sI = [];
          return this._getDescendants(sI, II, (II => (!RI || RI(II)) && void 0 !== II.cullingStrategy)), sI
        }
        getChildren(II) {
          let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(RI, II)
        }
        _setReady(II) {
          II !== this._nodeDataStorage._isReady && (II ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(II) {
          for (let RI = 0; RI < this.animations.length; RI++) {
            const sI = this.animations[RI];
            if (sI.name === II) return sI
          }
          return null
        }
        createAnimationRange(RI, sI, WI) {
          if (!this._ranges[RI]) {
            this._ranges[RI] = II._AnimationRangeFactory(RI, sI, WI);
            for (let II = 0, QI = this.animations.length; II < QI; II++) this.animations[II] && this.animations[II].createRange(RI, sI, WI)
          }
        }
        deleteAnimationRange(II) {
          let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let sI = 0, WI = this.animations.length; sI < WI; sI++) this.animations[sI] && this.animations[sI].deleteRange(II, RI);
          this._ranges[II] = null
        }
        getAnimationRange(II) {
          return this._ranges[II] || null
        }
        clone(RI, sI, WI) {
          const QI = OI.c.Clone((() => new II(RI, this.rU())), this);
          if (sI && (QI.parent = sI), !WI) {
            const II = this.getDescendants(!0);
            for (let sI = 0; sI < II.length; sI++) {
              const WI = II[sI];
              WI.clone(RI + "." + WI.name, QI)
            }
          }
          return QI
        }
        getAnimationRanges() {
          const II = [];
          let RI;
          for (RI in this._ranges) II.push(this._ranges[RI]);
          return II
        }
        beginAnimation(II, RI, sI, WI) {
          const QI = this.getAnimationRange(II);
          return QI ? this._scene.beginAnimation(this, QI.from, QI.to, RI, sI, WI) : null
        }
        serializeAnimationRanges() {
          const II = [];
          for (const RI in this._ranges) {
            const sI = this._ranges[RI];
            if (!sI) continue;
            const WI = {};
            WI.name = RI, WI.from = sI.from, WI.to = sI.to, II.push(WI)
          }
          return II
        }
        computeWorldMatrix(II) {
          return this._worldMatrix || (this._worldMatrix = QI.c.Identity()), this._worldMatrix
        }
        dispose(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !II) {
            const sI = this.getDescendants(!0);
            for (const WI of sI) WI.dispose(II, RI)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.aU.notifyObservers(this), this.aU.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const sI of this._behaviors) sI.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(II, RI, sI) {
          if (RI.AX)
            for (let WI = 0; WI < RI.AX.length; WI++) {
              const sI = RI.AX[WI];
              II.createAnimationRange(sI.name, sI.from, sI.to)
            }
        }
        getHierarchyBoundingVectors() {
          let II, RI, sI = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.rU().incrementRenderId(), this.computeWorldMatrix(!0);
          const TI = this;
          if (TI.kN && TI.HZ) {
            const sI = TI.kN();
            II = sI.boundingBox.minimumWorld.clone(), RI = sI.boundingBox.maximumWorld.clone()
          } else II = new QI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), RI = new QI.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (sI) {
            const sI = this.getDescendants(!1);
            for (const TI of sI) {
              const sI = TI;
              if (sI.computeWorldMatrix(!0), WI && !WI(sI)) continue;
              if (!sI.kN || 0 === sI.getTotalVertices()) continue;
              const eI = sI.kN().boundingBox,
                gI = eI.minimumWorld,
                MI = eI.maximumWorld;
              QI.n.CheckExtends(gI, II, RI), QI.n.CheckExtends(MI, II, RI)
            }
          }
          return {
            min: II,
            max: RI
          }
        }
      }, (() => {
        const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [(0, TI.D)()], sI = [(0, TI.D)()], AI = [(0, TI.D)()], cI = [(0, TI.D)()], zI = [(0, TI.D)()], (0, WI.k)(null, null, RI, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: II => "name" in II,
            get: II => II.name,
            set: (II, RI) => {
              II.name = RI
            }
          },
          metadata: QI
        }, JI, qI), (0, WI.k)(null, null, sI, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: II => "id" in II,
            get: II => II.id,
            set: (II, RI) => {
              II.id = RI
            }
          },
          metadata: QI
        }, XI, wI), (0, WI.k)(null, null, AI, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: II => "uniqueId" in II,
            get: II => II.uniqueId,
            set: (II, RI) => {
              II.uniqueId = RI
            }
          },
          metadata: QI
        }, EI, kI), (0, WI.k)(null, null, cI, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: II => "state" in II,
            get: II => II.state,
            set: (II, RI) => {
              II.state = RI
            }
          },
          metadata: QI
        }, bI, xI), (0, WI.k)(null, null, zI, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: II => "metadata" in II,
            get: II => II.metadata,
            set: (II, RI) => {
              II.metadata = RI
            }
          },
          metadata: QI
        }, SI, HI), QI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: QI
        })
      })(), II._AnimationRangeFactory = (II, RI, sI) => {
        throw (0, MI.l)("AnimationRange")
      }, II._NodeConstructors = {}, II
    })()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);