export const id = 301;
export const ids = [301];
export const modules = {
  42801: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => hC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(39144),
      AC = lC(39268),
      KC = lC(42763),
      LC = lC(42694),
      vC = lC(39182),
      bC = lC(42744),
      cC = lC(42557);
    let hC = (() => {
      var CC, DC;
      let lC, hC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC = KC.c,
        jC = [],
        SC = [],
        BC = [],
        sC = [],
        ZC = [],
        UC = [],
        TC = [],
        dC = [],
        MC = [],
        IC = [],
        eC = [],
        qC = [],
        tC = [],
        FC = [],
        JC = [],
        OC = [],
        VC = [],
        HC = [],
        WC = [],
        mC = [],
        fC = [];
      return CC = class extends uC {
        get range() {
          return this._range
        }
        set range(CC) {
          this._range = CC, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(CC) {
          this._intensityMode = CC, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(CC) {
          this._radius = CC, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, oC.d)(this, DC, "f")
        }
        set renderPriority(CC) {
          (0, oC.f)(this, DC, CC, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(CC) {
          this._shadowEnabled !== CC && (this._shadowEnabled = CC, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(CC) {
          this._includedOnlyMeshes = CC, this._hookArrayForIncludedOnly(CC)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(CC) {
          this._excludedMeshes = CC, this._hookArrayForExcluded(CC)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(CC) {
          this._excludeWithLayerMask = CC, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(CC) {
          this._includeOnlyWithLayerMask = CC, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(CC) {
          this._lightmapMode !== CC && (this._lightmapMode = CC, this._markMeshesAsLightDirty())
        }
        getViewMatrix(CC) {
          return null
        }
        getProjectionMatrix(CC, DC) {
          return null
        }
        constructor(lC, aC, PC) {
          super(lC, aC, !1), this.diffuse = ((0, oC.k)(this, jC), (0, oC.k)(this, SC, new AC.e(1, 1, 1))), this.specular = ((0, oC.k)(this, BC), (0, oC.k)(this, sC, new AC.e(1, 1, 1))), this.falloffType = ((0, oC.k)(this, ZC), (0, oC.k)(this, UC, CC.FALLOFF_DEFAULT)), this.intensity = ((0, oC.k)(this, TC), (0, oC.k)(this, dC, 1)), this._range = ((0, oC.k)(this, MC), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = CC.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, oC.k)(this, IC, void 0), DC.set(this, ((0, oC.k)(this, eC), (0, oC.k)(this, qC, 0))), this._shadowEnabled = ((0, oC.k)(this, tC), (0, oC.k)(this, FC, !0)), this._includedOnlyMeshes = (0, oC.k)(this, JC), this._excludeWithLayerMask = (0, oC.k)(this, OC, 0), this._includeOnlyWithLayerMask = ((0, oC.k)(this, VC), (0, oC.k)(this, HC, 0)), this._lightmapMode = ((0, oC.k)(this, WC), (0, oC.k)(this, mC, 0)), this._shadowGenerators = ((0, oC.k)(this, fC), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, PC || this.YV().addLight(this), this._uniformBuffer = new LC.e(this.YV().eQ(), void 0, void 0, lC), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], PC || this._resyncMeshes()
        }
        transferTexturesToEffect(CC, DC) {
          return this
        }
        _bindLight(CC, DC, lC, oC) {
          let aC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const PC = CC.toString();
          let KC = !1;
          if (this._uniformBuffer.bindToEffect(lC, "Light" + PC), this._renderId !== DC.getRenderId() || this._lastUseSpecular !== oC || !this._uniformBuffer.useUbo) {
            this._renderId = DC.getRenderId(), this._lastUseSpecular = oC;
            const CC = this.getScaledIntensity();
            this.transferToEffect(lC, PC), this.diffuse.scaleToRef(CC, AC.j.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", AC.j.Color3[0], this.range, PC), oC && (this.specular.scaleToRef(CC, AC.j.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", AC.j.Color3[1], this.radius, PC)), KC = !0
          }
          if (this.transferTexturesToEffect(lC, PC), DC.shadowsEnabled && this.shadowEnabled && aC) {
            const CC = this.getShadowGenerator(DC.activeCamera) ?? this.getShadowGenerator();
            CC && (CC.bindShadowLight(PC, lC), KC = !0)
          }
          KC ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(CC) {
          let DC = "Name: " + this.name;
          if (DC += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let lC = 0; lC < this.animations.length; lC++) DC += ", animation[0]: " + this.animations[lC].toString(CC);
          return DC
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.jT() || this._resyncMeshes()
        }
        fn(CC) {
          super.fn(CC), this._resyncMeshes()
        }
        getShadowGenerator() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(CC) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return PC.k.Zero()
        }
        canAffectMesh(CC) {
          return !CC || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(CC)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(CC)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & CC.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & CC.layerMask)))
        }
        dispose(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const CC = this._shadowGenerators.values();
            for (let DC = CC.next(); !0 !== DC.done; DC = CC.next()) {
              DC.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.YV().stopAnimation(this), this._parentContainer) {
            const CC = this._parentContainer.lights.indexOf(this);
            CC > -1 && this._parentContainer.lights.splice(CC, 1), this._parentContainer = null
          }
          for (const lC of this.YV().meshes) lC._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.YV().removeLight(this), super.dispose(CC, DC)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(DC) {
          let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const oC = CC.GetConstructorFromName(this.getTypeID(), DC, this.YV());
          if (!oC) return null;
          const aC = cC.e.Clone(oC, this);
          return DC && (aC.name = DC), lC && (aC.parent = lC), aC.fn(this.isEnabled()), this.onClonedObservable.notifyObservers(aC), aC
        }
        serialize() {
          const CC = cC.e.Serialize(this);
          if (CC.uniqueId = this.uniqueId, CC.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(CC), this.excludedMeshes.length > 0) {
            CC.excludedMeshesIds = [];
            for (const DC of this.excludedMeshes) CC.excludedMeshesIds.push(DC.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            CC.includedOnlyMeshesIds = [];
            for (const DC of this.includedOnlyMeshes) CC.includedOnlyMeshesIds.push(DC.id)
          }
          return cC.e.AppendSerializedAnimations(this, CC), CC.Ey = this.serializeAnimationRanges(), CC.isEnabled = this.isEnabled(), CC
        }
        static GetConstructorFromName(CC, DC, lC) {
          const oC = KC.c.Construct("Light_Type_" + CC, DC, lC);
          return oC || null
        }
        static Parse(DC, lC) {
          let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const aC = CC.GetConstructorFromName(DC.type, DC.name, lC);
          if (!aC) return null;
          const PC = cC.e.Parse(aC, DC, lC, oC);
          if (DC.excludedMeshesIds && (PC._excludedMeshesIds = DC.excludedMeshesIds), DC.includedOnlyMeshesIds && (PC._includedOnlyMeshesIds = DC.includedOnlyMeshesIds), void 0 !== DC.parentId && (PC._waitingParentId = DC.parentId), void 0 !== DC.parentInstanceIndex && (PC._waitingParentInstanceIndex = DC.parentInstanceIndex), void 0 !== DC.falloffType && (PC.falloffType = DC.falloffType), void 0 !== DC.lightmapMode && (PC.lightmapMode = DC.lightmapMode), DC.animations) {
            for (let CC = 0; CC < DC.animations.length; CC++) {
              const lC = DC.animations[CC],
                oC = (0, vC.e)("BABYLON.Animation");
              oC && PC.animations.push(oC.Parse(lC))
            }
            KC.c.ParseAnimationRanges(PC, DC, lC)
          }
          return DC.autoAnimate && lC.beginAnimation(PC, DC.autoAnimateFrom, DC.autoAnimateTo, DC.autoAnimateLoop, DC.autoAnimateSpeed || 1), void 0 !== DC.isEnabled && PC.fn(DC.isEnabled), PC._onParsed(DC, lC, oC), PC
        }
        _onParsed(CC, DC) {}
        _hookArrayForExcluded(CC) {
          var DC = this;
          const lC = CC.push;
          CC.push = function() {
            for (var oC = arguments.length, aC = new Array(oC), PC = 0; PC < oC; PC++) aC[PC] = arguments[PC];
            const AC = lC.apply(CC, aC);
            if (DC._clusteredContainer) return AC;
            for (const CC of aC) CC._resyncLightSource(DC);
            return AC
          };
          const oC = CC.splice;
          CC.splice = (DC, lC) => {
            const aC = oC.call(CC, DC, lC ?? CC.length);
            if (this._clusteredContainer) return aC;
            for (const CC of aC) CC._resyncLightSource(this);
            return aC
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(CC) {
          var DC = this;
          const lC = CC.push;
          CC.push = function() {
            for (var oC = arguments.length, aC = new Array(oC), PC = 0; PC < oC; PC++) aC[PC] = arguments[PC];
            const AC = lC.apply(CC, aC);
            return DC._resyncMeshes(), AC
          };
          const oC = CC.splice;
          CC.splice = (DC, lC) => {
            const aC = oC.call(CC, DC, lC ?? CC.length);
            return this._resyncMeshes(), aC
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const CC of this.YV().meshes) CC._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const CC of this.YV().meshes) - 1 !== CC.lightSources.indexOf(this) && CC._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.YV().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let DC = 0;
          const lC = this.getTypeID();
          let oC = this.intensityMode;
          switch (oC === CC.INTENSITYMODE_AUTOMATIC && (oC = lC === CC.LIGHTTYPEID_DIRECTIONALLIGHT ? CC.INTENSITYMODE_ILLUMINANCE : CC.INTENSITYMODE_LUMINOUSINTENSITY), lC) {
            case CC.LIGHTTYPEID_POINTLIGHT:
            case CC.LIGHTTYPEID_SPOTLIGHT:
              switch (oC) {
                case CC.INTENSITYMODE_LUMINOUSPOWER:
                  DC = 1 / (4 * Math.PI);
                  break;
                case CC.INTENSITYMODE_LUMINOUSINTENSITY:
                  DC = 1;
                  break;
                case CC.INTENSITYMODE_LUMINANCE:
                  DC = this.radius * this.radius
              }
              break;
            case CC.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (oC) {
                case CC.INTENSITYMODE_ILLUMINANCE:
                  DC = 1;
                  break;
                case CC.INTENSITYMODE_LUMINANCE: {
                  let CC = this.radius;
                  CC = Math.max(CC, .001);
                  DC = 2 * Math.PI * (1 - Math.cos(CC));
                  break
                }
              }
              break;
            case CC.LIGHTTYPEID_HEMISPHERICLIGHT:
            case CC.LIGHTTYPEID_RECT_AREALIGHT:
              DC = 1
          }
          return DC
        }
        _reorderLightsInScene() {
          const CC = this.YV();
          0 != this._renderPriority && (CC.requireLightSorting = !0), this.YV().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, DC = new WeakMap, (() => {
        const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(uC[Symbol.metadata] ?? null) : void 0;
        lC = [(0, aC.l)()], hC = [(0, aC.l)()], kC = [(0, aC.J)()], QC = [(0, aC.J)()], rC = [(0, aC.J)()], yC = [(0, aC.J)()], iC = [(0, aC.J)()], XC = [(0, aC.J)()], RC = [(0, aC.e)("_reorderLightsInScene")], EC = [(0, aC.J)("shadowEnabled")], xC = [(0, aC.J)("excludeWithLayerMask")], nC = [(0, aC.J)("includeOnlyWithLayerMask")], wC = [(0, aC.J)("lightmapMode")], (0, oC.g)(CC, null, rC, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: CC => "range" in CC,
            get: CC => CC.range
          },
          metadata: DC
        }, null, jC), (0, oC.g)(CC, null, yC, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: CC => "intensityMode" in CC,
            get: CC => CC.intensityMode
          },
          metadata: DC
        }, null, jC), (0, oC.g)(CC, null, iC, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: CC => "radius" in CC,
            get: CC => CC.radius
          },
          metadata: DC
        }, null, jC), (0, oC.g)(CC, null, RC, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: CC => "renderPriority" in CC,
            get: CC => CC.renderPriority,
            set: (CC, DC) => {
              CC.renderPriority = DC
            }
          },
          metadata: DC
        }, qC, tC), (0, oC.g)(null, null, lC, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: CC => "diffuse" in CC,
            get: CC => CC.diffuse,
            set: (CC, DC) => {
              CC.diffuse = DC
            }
          },
          metadata: DC
        }, SC, BC), (0, oC.g)(null, null, hC, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: CC => "specular" in CC,
            get: CC => CC.specular,
            set: (CC, DC) => {
              CC.specular = DC
            }
          },
          metadata: DC
        }, sC, ZC), (0, oC.g)(null, null, kC, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: CC => "falloffType" in CC,
            get: CC => CC.falloffType,
            set: (CC, DC) => {
              CC.falloffType = DC
            }
          },
          metadata: DC
        }, UC, TC), (0, oC.g)(null, null, QC, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "intensity" in CC,
            get: CC => CC.intensity,
            set: (CC, DC) => {
              CC.intensity = DC
            }
          },
          metadata: DC
        }, dC, MC), (0, oC.g)(null, null, XC, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: CC => "_renderPriority" in CC,
            get: CC => CC._renderPriority,
            set: (CC, DC) => {
              CC._renderPriority = DC
            }
          },
          metadata: DC
        }, IC, eC), (0, oC.g)(null, null, EC, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "_shadowEnabled" in CC,
            get: CC => CC._shadowEnabled,
            set: (CC, DC) => {
              CC._shadowEnabled = DC
            }
          },
          metadata: DC
        }, FC, JC), (0, oC.g)(null, null, xC, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: CC => "_excludeWithLayerMask" in CC,
            get: CC => CC._excludeWithLayerMask,
            set: (CC, DC) => {
              CC._excludeWithLayerMask = DC
            }
          },
          metadata: DC
        }, OC, VC), (0, oC.g)(null, null, nC, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: CC => "_includeOnlyWithLayerMask" in CC,
            get: CC => CC._includeOnlyWithLayerMask,
            set: (CC, DC) => {
              CC._includeOnlyWithLayerMask = DC
            }
          },
          metadata: DC
        }, HC, WC), (0, oC.g)(null, null, wC, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: CC => "_lightmapMode" in CC,
            get: CC => CC._lightmapMode,
            set: (CC, DC) => {
              CC._lightmapMode = DC
            }
          },
          metadata: DC
        }, mC, fC), DC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: DC
        })
      })(), CC.FALLOFF_DEFAULT = bC.e.FALLOFF_DEFAULT, CC.FALLOFF_PHYSICAL = bC.e.FALLOFF_PHYSICAL, CC.FALLOFF_GLTF = bC.e.FALLOFF_GLTF, CC.FALLOFF_STANDARD = bC.e.FALLOFF_STANDARD, CC.LIGHTMAP_DEFAULT = bC.e.LIGHTMAP_DEFAULT, CC.LIGHTMAP_SPECULAR = bC.e.LIGHTMAP_SPECULAR, CC.LIGHTMAP_SHADOWSONLY = bC.e.LIGHTMAP_SHADOWSONLY, CC.INTENSITYMODE_AUTOMATIC = bC.e.INTENSITYMODE_AUTOMATIC, CC.INTENSITYMODE_LUMINOUSPOWER = bC.e.INTENSITYMODE_LUMINOUSPOWER, CC.INTENSITYMODE_LUMINOUSINTENSITY = bC.e.INTENSITYMODE_LUMINOUSINTENSITY, CC.INTENSITYMODE_ILLUMINANCE = bC.e.INTENSITYMODE_ILLUMINANCE, CC.INTENSITYMODE_LUMINANCE = bC.e.INTENSITYMODE_LUMINANCE, CC.LIGHTTYPEID_POINTLIGHT = bC.e.LIGHTTYPEID_POINTLIGHT, CC.LIGHTTYPEID_DIRECTIONALLIGHT = bC.e.LIGHTTYPEID_DIRECTIONALLIGHT, CC.LIGHTTYPEID_SPOTLIGHT = bC.e.LIGHTTYPEID_SPOTLIGHT, CC.LIGHTTYPEID_HEMISPHERICLIGHT = bC.e.LIGHTTYPEID_HEMISPHERICLIGHT, CC.LIGHTTYPEID_RECT_AREALIGHT = bC.e.LIGHTTYPEID_RECT_AREALIGHT, CC
    })()
  },
  42763: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => cC
    });
    var oC = lC(42530),
      aC = lC(39144),
      PC = lC(42534),
      AC = lC(39174),
      KC = lC(39165),
      LC = lC(42405),
      vC = lC(42557);
    class bC {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new AC.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new AC.c, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let cC = (() => {
      var CC;
      let DC, lC, cC, hC, kC, QC = [],
        rC = [],
        yC = [],
        iC = [],
        XC = [],
        RC = [],
        EC = [],
        xC = [],
        nC = [],
        wC = [];
      return CC = class {
        static AddNodeConstructor(CC, DC) {
          this._NodeConstructors[CC] = DC
        }
        static Construct(CC, DC, lC, oC) {
          const aC = this._NodeConstructors[CC];
          return aC ? aC(DC, lC, oC) : null
        }
        set accessibilityTag(CC) {
          this._accessibilityTag = CC, this.onAccessibilityTagChangedObservable.notifyObservers(CC)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(CC) {
          this._nodeDataStorage._doNotSerialize = CC
        }
        jT() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(CC) {
          if (this._parentNode === CC) return;
          const DC = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const DC = this._parentNode._children.indexOf(this); - 1 !== DC && this._parentNode._children.splice(DC, 1), CC || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = CC, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), DC || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(CC) {
          this._nodeDataStorage._inheritVisibility = CC
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(CC) {
          this._nodeDataStorage._isVisible = CC
        }
        _serializeAsParent(CC) {
          CC.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const CC = this._scene.rootNodes,
              DC = CC.length - 1;
            CC[this._nodeDataStorage._sceneRootNodesIndex] = CC[DC], CC[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(CC) {
          this._animationPropertiesOverride = CC
        }
        getClassName() {
          return "Node"
        }
        set onDispose(CC) {
          this._onDisposeObserver && this.DH.remove(this._onDisposeObserver), this._onDisposeObserver = this.DH.add(CC)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var CC;
          return (CC = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (CC._onEffectiveEnabledStateChangedObservable = new AC.c)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new bC, this.name = (0, oC.k)(this, QC, void 0), this.id = ((0, oC.k)(this, rC), (0, oC.k)(this, yC, void 0)), this.uniqueId = ((0, oC.k)(this, iC), (0, oC.k)(this, XC, void 0)), this.state = ((0, oC.k)(this, RC), (0, oC.k)(this, EC, "")), this.metadata = ((0, oC.k)(this, xC), (0, oC.k)(this, nC, null)), this._internalMetadata = (0, oC.k)(this, wC), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new AC.c, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = aC.d.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.DH = new AC.c, this._onDisposeObserver = null, this._behaviors = new Array, this.name = CC, this.id = CC, this._scene = DC || KC.b.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), lC && this._addToSceneRootNodes()
        }
        YV() {
          return this._scene
        }
        eQ() {
          return this._scene.eQ()
        }
        addBehavior(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(CC) || (CC.init(), this._scene.isLoading && !DC ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(CC) && CC.attach(this)
          })) : CC.attach(this), this._behaviors.push(CC)), this
        }
        removeBehavior(CC) {
          const DC = this._behaviors.indexOf(CC);
          return -1 === DC || (this._behaviors.splice(DC, 1), CC.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(CC) {
          for (const DC of this._behaviors)
            if (DC.name === CC) return DC;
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
        updateCache(CC) {
          !CC && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(CC) {
          return this.parent ? this.parent._getActionManagerForTrigger(CC, !1) : null
        }
        _updateCache(CC) {}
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
        RoC(CC) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const CC = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!CC && CC.hasObservers()
        }
        _syncParentEnabledState() {
          const CC = this._hasEffectiveEnabledStateObservers(),
            DC = CC ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const lC of this._children) lC._syncParentEnabledState();
          if (CC) {
            const CC = this.isEnabled();
            CC !== DC && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(CC)
          }
        }
        fn(CC) {
          if (this._nodeDataStorage._isEnabled === CC) return;
          const DC = this._hasEffectiveEnabledStateObservers(),
            lC = DC ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = CC, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(CC), DC) {
            const CC = this.isEnabled();
            CC !== lC && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(CC)
          }
        }
        isDescendantOf(CC) {
          return !!this.parent && (this.parent === CC || this.parent.isDescendantOf(CC))
        }
        _getDescendants(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            lC = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let oC = 0; oC < this._children.length; oC++) {
              const aC = this._children[oC];
              lC && !lC(aC) || CC.push(aC), DC || aC._getDescendants(CC, !1, lC)
            }
        }
        getDescendants(CC, DC) {
          const lC = [];
          return this._getDescendants(lC, CC, DC), lC
        }
        getChildMeshes(CC, DC) {
          const lC = [];
          return this._getDescendants(lC, CC, (CC => (!DC || DC(CC)) && void 0 !== CC.cullingStrategy)), lC
        }
        getChildren(CC) {
          let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(DC, CC)
        }
        _setReady(CC) {
          CC !== this._nodeDataStorage._isReady && (CC ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(CC) {
          for (let DC = 0; DC < this.animations.length; DC++) {
            const lC = this.animations[DC];
            if (lC.name === CC) return lC
          }
          return null
        }
        createAnimationRange(DC, lC, oC) {
          if (!this._ranges[DC]) {
            this._ranges[DC] = CC._AnimationRangeFactory(DC, lC, oC);
            for (let CC = 0, aC = this.animations.length; CC < aC; CC++) this.animations[CC] && this.animations[CC].createRange(DC, lC, oC)
          }
        }
        deleteAnimationRange(CC) {
          let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let lC = 0, oC = this.animations.length; lC < oC; lC++) this.animations[lC] && this.animations[lC].deleteRange(CC, DC);
          this._ranges[CC] = null
        }
        getAnimationRange(CC) {
          return this._ranges[CC] || null
        }
        clone(DC, lC, oC) {
          const aC = vC.e.Clone((() => new CC(DC, this.YV())), this);
          if (lC && (aC.parent = lC), !oC) {
            const CC = this.getDescendants(!0);
            for (let lC = 0; lC < CC.length; lC++) {
              const oC = CC[lC];
              oC.clone(DC + "." + oC.name, aC)
            }
          }
          return aC
        }
        getAnimationRanges() {
          const CC = [];
          let DC;
          for (DC in this._ranges) CC.push(this._ranges[DC]);
          return CC
        }
        beginAnimation(CC, DC, lC, oC) {
          const aC = this.getAnimationRange(CC);
          return aC ? this._scene.beginAnimation(this, aC.from, aC.to, DC, lC, oC) : null
        }
        serializeAnimationRanges() {
          const CC = [];
          for (const DC in this._ranges) {
            const lC = this._ranges[DC];
            if (!lC) continue;
            const oC = {};
            oC.name = DC, oC.from = lC.from, oC.to = lC.to, CC.push(oC)
          }
          return CC
        }
        computeWorldMatrix(CC) {
          return this._worldMatrix || (this._worldMatrix = aC.d.Identity()), this._worldMatrix
        }
        dispose(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !CC) {
            const lC = this.getDescendants(!0);
            for (const oC of lC) oC.dispose(CC, DC)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.DH.notifyObservers(this), this.DH.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const lC of this._behaviors) lC.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(CC, DC, lC) {
          if (DC.Ey)
            for (let oC = 0; oC < DC.Ey.length; oC++) {
              const lC = DC.Ey[oC];
              CC.createAnimationRange(lC.name, lC.from, lC.to)
            }
        }
        getHierarchyBoundingVectors() {
          let CC, DC, lC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.YV().incrementRenderId(), this.computeWorldMatrix(!0);
          const PC = this;
          if (PC.cW && PC.PU) {
            const lC = PC.cW();
            CC = lC.boundingBox.minimumWorld.clone(), DC = lC.boundingBox.maximumWorld.clone()
          } else CC = new aC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), DC = new aC.k(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (lC) {
            const lC = this.getDescendants(!1);
            for (const PC of lC) {
              const lC = PC;
              if (lC.computeWorldMatrix(!0), oC && !oC(lC)) continue;
              if (!lC.cW || 0 === lC.getTotalVertices()) continue;
              const AC = lC.cW().boundingBox,
                KC = AC.minimumWorld,
                LC = AC.maximumWorld;
              aC.k.CheckExtends(KC, CC, DC), aC.k.CheckExtends(LC, CC, DC)
            }
          }
          return {
            min: CC,
            max: DC
          }
        }
      }, (() => {
        const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [(0, PC.J)()], lC = [(0, PC.J)()], cC = [(0, PC.J)()], hC = [(0, PC.J)()], kC = [(0, PC.J)()], (0, oC.g)(null, null, DC, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: CC => "name" in CC,
            get: CC => CC.name,
            set: (CC, DC) => {
              CC.name = DC
            }
          },
          metadata: aC
        }, QC, rC), (0, oC.g)(null, null, lC, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: CC => "id" in CC,
            get: CC => CC.id,
            set: (CC, DC) => {
              CC.id = DC
            }
          },
          metadata: aC
        }, yC, iC), (0, oC.g)(null, null, cC, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: CC => "uniqueId" in CC,
            get: CC => CC.uniqueId,
            set: (CC, DC) => {
              CC.uniqueId = DC
            }
          },
          metadata: aC
        }, XC, RC), (0, oC.g)(null, null, hC, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: CC => "state" in CC,
            get: CC => CC.state,
            set: (CC, DC) => {
              CC.state = DC
            }
          },
          metadata: aC
        }, EC, xC), (0, oC.g)(null, null, kC, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: CC => "metadata" in CC,
            get: CC => CC.metadata,
            set: (CC, DC) => {
              CC.metadata = DC
            }
          },
          metadata: aC
        }, nC, wC), aC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aC
        })
      })(), CC._AnimationRangeFactory = (CC, DC, lC) => {
        throw (0, LC.l)("AnimationRange")
      }, CC._NodeConstructors = {}, CC
    })()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);