export const id = 295;
export const ids = [295];
export const modules = {
  42222: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => hX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(38547),
      AX = CX(38664),
      oX = CX(42184),
      iX = CX(42100),
      LX = CX(38593),
      cX = CX(42165),
      dX = CX(41994);
    let hX = (() => {
      var XX, RX;
      let CX, hX, PX, GX, NX, eX, bX, QX, TX, uX, jX, SX, zX, WX = oX.e,
        ZX = [],
        JX = [],
        pX = [],
        BX = [],
        VX = [],
        MX = [],
        UX = [],
        FX = [],
        xX = [],
        yX = [],
        kX = [],
        mX = [],
        vX = [],
        KX = [],
        qX = [],
        lX = [],
        YX = [],
        DX = [],
        IX = [],
        wX = [],
        HX = [];
      return XX = class extends WX {
        get range() {
          return this._range
        }
        set range(XX) {
          this._range = XX, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(XX) {
          this._intensityMode = XX, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(XX) {
          this._radius = XX, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, fX.b)(this, RX, "f")
        }
        set renderPriority(XX) {
          (0, fX.f)(this, RX, XX, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(XX) {
          this._shadowEnabled !== XX && (this._shadowEnabled = XX, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(XX) {
          this._includedOnlyMeshes = XX, this._hookArrayForIncludedOnly(XX)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(XX) {
          this._excludedMeshes = XX, this._hookArrayForExcluded(XX)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(XX) {
          this._excludeWithLayerMask = XX, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(XX) {
          this._includeOnlyWithLayerMask = XX, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(XX) {
          this._lightmapMode !== XX && (this._lightmapMode = XX, this._markMeshesAsLightDirty())
        }
        getViewMatrix(XX) {
          return null
        }
        getProjectionMatrix(XX, RX) {
          return null
        }
        constructor(CX, aX, nX) {
          super(CX, aX, !1), this.diffuse = ((0, fX.k)(this, ZX), (0, fX.k)(this, JX, new AX.b(1, 1, 1))), this.specular = ((0, fX.k)(this, pX), (0, fX.k)(this, BX, new AX.b(1, 1, 1))), this.falloffType = ((0, fX.k)(this, VX), (0, fX.k)(this, MX, XX.FALLOFF_DEFAULT)), this.intensity = ((0, fX.k)(this, UX), (0, fX.k)(this, FX, 1)), this._range = ((0, fX.k)(this, xX), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = XX.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, fX.k)(this, yX, void 0), RX.set(this, ((0, fX.k)(this, kX), (0, fX.k)(this, mX, 0))), this._shadowEnabled = ((0, fX.k)(this, vX), (0, fX.k)(this, KX, !0)), this._includedOnlyMeshes = (0, fX.k)(this, qX), this._excludeWithLayerMask = (0, fX.k)(this, lX, 0), this._includeOnlyWithLayerMask = ((0, fX.k)(this, YX), (0, fX.k)(this, DX, 0)), this._lightmapMode = ((0, fX.k)(this, IX), (0, fX.k)(this, wX, 0)), this._shadowGenerators = ((0, fX.k)(this, HX), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, nX || this.Bx().addLight(this), this._uniformBuffer = new iX.e(this.Bx().gG(), void 0, void 0, CX), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], nX || this._resyncMeshes()
        }
        transferTexturesToEffect(XX, RX) {
          return this
        }
        _bindLight(XX, RX, CX, fX) {
          let aX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const nX = XX.toString();
          let oX = !1;
          if (this._uniformBuffer.bindToEffect(CX, "Light" + nX), this._renderId !== RX.getRenderId() || this._lastUseSpecular !== fX || !this._uniformBuffer.useUbo) {
            this._renderId = RX.getRenderId(), this._lastUseSpecular = fX;
            const XX = this.getScaledIntensity();
            this.transferToEffect(CX, nX), this.diffuse.scaleToRef(XX, AX.k.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", AX.k.Color3[0], this.range, nX), fX && (this.specular.scaleToRef(XX, AX.k.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", AX.k.Color3[1], this.radius, nX)), oX = !0
          }
          if (this.transferTexturesToEffect(CX, nX), RX.shadowsEnabled && this.shadowEnabled && aX) {
            const XX = this.getShadowGenerator(RX.activeCamera) ?? this.getShadowGenerator();
            XX && (XX.bindShadowLight(nX, CX), oX = !0)
          }
          oX ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(XX) {
          let RX = "Name: " + this.name;
          if (RX += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let CX = 0; CX < this.animations.length; CX++) RX += ", animation[0]: " + this.animations[CX].toString(XX);
          return RX
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.mp() || this._resyncMeshes()
        }
        OW(XX) {
          super.OW(XX), this._resyncMeshes()
        }
        getShadowGenerator() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(XX) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return nX.r.Zero()
        }
        canAffectMesh(XX) {
          return !XX || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(XX)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(XX)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & XX.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & XX.layerMask)))
        }
        dispose(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const XX = this._shadowGenerators.values();
            for (let RX = XX.next(); !0 !== RX.done; RX = XX.next()) {
              RX.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.Bx().stopAnimation(this), this._parentContainer) {
            const XX = this._parentContainer.lights.indexOf(this);
            XX > -1 && this._parentContainer.lights.splice(XX, 1), this._parentContainer = null
          }
          for (const CX of this.Bx().meshes) CX._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.Bx().removeLight(this), super.dispose(XX, RX)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(RX) {
          let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const fX = XX.GetConstructorFromName(this.getTypeID(), RX, this.Bx());
          if (!fX) return null;
          const aX = dX.d.Clone(fX, this);
          return RX && (aX.name = RX), CX && (aX.parent = CX), aX.OW(this.isEnabled()), this.onClonedObservable.notifyObservers(aX), aX
        }
        serialize() {
          const XX = dX.d.Serialize(this);
          if (XX.uniqueId = this.uniqueId, XX.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(XX), this.excludedMeshes.length > 0) {
            XX.excludedMeshesIds = [];
            for (const RX of this.excludedMeshes) XX.excludedMeshesIds.push(RX.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            XX.includedOnlyMeshesIds = [];
            for (const RX of this.includedOnlyMeshes) XX.includedOnlyMeshesIds.push(RX.id)
          }
          return dX.d.AppendSerializedAnimations(this, XX), XX.Je = this.serializeAnimationRanges(), XX.isEnabled = this.isEnabled(), XX
        }
        static GetConstructorFromName(XX, RX, CX) {
          const fX = oX.e.Construct("Light_Type_" + XX, RX, CX);
          return fX || null
        }
        static Parse(RX, CX) {
          let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const aX = XX.GetConstructorFromName(RX.type, RX.name, CX);
          if (!aX) return null;
          const nX = dX.d.Parse(aX, RX, CX, fX);
          if (RX.excludedMeshesIds && (nX._excludedMeshesIds = RX.excludedMeshesIds), RX.includedOnlyMeshesIds && (nX._includedOnlyMeshesIds = RX.includedOnlyMeshesIds), void 0 !== RX.parentId && (nX._waitingParentId = RX.parentId), void 0 !== RX.parentInstanceIndex && (nX._waitingParentInstanceIndex = RX.parentInstanceIndex), void 0 !== RX.falloffType && (nX.falloffType = RX.falloffType), void 0 !== RX.lightmapMode && (nX.lightmapMode = RX.lightmapMode), RX.animations) {
            for (let XX = 0; XX < RX.animations.length; XX++) {
              const CX = RX.animations[XX],
                fX = (0, LX.e)("BABYLON.Animation");
              fX && nX.animations.push(fX.Parse(CX))
            }
            oX.e.ParseAnimationRanges(nX, RX, CX)
          }
          return RX.autoAnimate && CX.beginAnimation(nX, RX.autoAnimateFrom, RX.autoAnimateTo, RX.autoAnimateLoop, RX.autoAnimateSpeed || 1), void 0 !== RX.isEnabled && nX.OW(RX.isEnabled), nX._onParsed(RX, CX, fX), nX
        }
        _onParsed(XX, RX) {}
        _hookArrayForExcluded(XX) {
          var RX = this;
          const CX = XX.push;
          XX.push = function() {
            for (var fX = arguments.length, aX = new Array(fX), nX = 0; nX < fX; nX++) aX[nX] = arguments[nX];
            const AX = CX.apply(XX, aX);
            if (RX._clusteredContainer) return AX;
            for (const XX of aX) XX._resyncLightSource(RX);
            return AX
          };
          const fX = XX.splice;
          XX.splice = (RX, CX) => {
            const aX = fX.call(XX, RX, CX ?? XX.length);
            if (this._clusteredContainer) return aX;
            for (const XX of aX) XX._resyncLightSource(this);
            return aX
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(XX) {
          var RX = this;
          const CX = XX.push;
          XX.push = function() {
            for (var fX = arguments.length, aX = new Array(fX), nX = 0; nX < fX; nX++) aX[nX] = arguments[nX];
            const AX = CX.apply(XX, aX);
            return RX._resyncMeshes(), AX
          };
          const fX = XX.splice;
          XX.splice = (RX, CX) => {
            const aX = fX.call(XX, RX, CX ?? XX.length);
            return this._resyncMeshes(), aX
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const XX of this.Bx().meshes) XX._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const XX of this.Bx().meshes) - 1 !== XX.lightSources.indexOf(this) && XX._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.Bx().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let RX = 0;
          const CX = this.getTypeID();
          let fX = this.intensityMode;
          switch (fX === XX.INTENSITYMODE_AUTOMATIC && (fX = CX === XX.LIGHTTYPEID_DIRECTIONALLIGHT ? XX.INTENSITYMODE_ILLUMINANCE : XX.INTENSITYMODE_LUMINOUSINTENSITY), CX) {
            case XX.LIGHTTYPEID_POINTLIGHT:
            case XX.LIGHTTYPEID_SPOTLIGHT:
              switch (fX) {
                case XX.INTENSITYMODE_LUMINOUSPOWER:
                  RX = 1 / (4 * Math.PI);
                  break;
                case XX.INTENSITYMODE_LUMINOUSINTENSITY:
                  RX = 1;
                  break;
                case XX.INTENSITYMODE_LUMINANCE:
                  RX = this.radius * this.radius
              }
              break;
            case XX.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (fX) {
                case XX.INTENSITYMODE_ILLUMINANCE:
                  RX = 1;
                  break;
                case XX.INTENSITYMODE_LUMINANCE: {
                  let XX = this.radius;
                  XX = Math.max(XX, .001);
                  RX = 2 * Math.PI * (1 - Math.cos(XX));
                  break
                }
              }
              break;
            case XX.LIGHTTYPEID_HEMISPHERICLIGHT:
            case XX.LIGHTTYPEID_RECT_AREALIGHT:
              RX = 1
          }
          return RX
        }
        _reorderLightsInScene() {
          const XX = this.Bx();
          0 != this._renderPriority && (XX.requireLightSorting = !0), this.Bx().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, RX = new WeakMap, (() => {
        const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(WX[Symbol.metadata] ?? null) : void 0;
        CX = [(0, aX.j)()], hX = [(0, aX.j)()], PX = [(0, aX.H)()], GX = [(0, aX.H)()], NX = [(0, aX.H)()], eX = [(0, aX.H)()], bX = [(0, aX.H)()], QX = [(0, aX.H)()], TX = [(0, aX.f)("_reorderLightsInScene")], uX = [(0, aX.H)("shadowEnabled")], jX = [(0, aX.H)("excludeWithLayerMask")], SX = [(0, aX.H)("includeOnlyWithLayerMask")], zX = [(0, aX.H)("lightmapMode")], (0, fX.j)(XX, null, NX, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: XX => "range" in XX,
            get: XX => XX.range
          },
          metadata: RX
        }, null, ZX), (0, fX.j)(XX, null, eX, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: XX => "intensityMode" in XX,
            get: XX => XX.intensityMode
          },
          metadata: RX
        }, null, ZX), (0, fX.j)(XX, null, bX, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: XX => "radius" in XX,
            get: XX => XX.radius
          },
          metadata: RX
        }, null, ZX), (0, fX.j)(XX, null, TX, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: XX => "renderPriority" in XX,
            get: XX => XX.renderPriority,
            set: (XX, RX) => {
              XX.renderPriority = RX
            }
          },
          metadata: RX
        }, mX, vX), (0, fX.j)(null, null, CX, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: XX => "diffuse" in XX,
            get: XX => XX.diffuse,
            set: (XX, RX) => {
              XX.diffuse = RX
            }
          },
          metadata: RX
        }, JX, pX), (0, fX.j)(null, null, hX, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: XX => "specular" in XX,
            get: XX => XX.specular,
            set: (XX, RX) => {
              XX.specular = RX
            }
          },
          metadata: RX
        }, BX, VX), (0, fX.j)(null, null, PX, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: XX => "falloffType" in XX,
            get: XX => XX.falloffType,
            set: (XX, RX) => {
              XX.falloffType = RX
            }
          },
          metadata: RX
        }, MX, UX), (0, fX.j)(null, null, GX, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: XX => "intensity" in XX,
            get: XX => XX.intensity,
            set: (XX, RX) => {
              XX.intensity = RX
            }
          },
          metadata: RX
        }, FX, xX), (0, fX.j)(null, null, QX, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: XX => "_renderPriority" in XX,
            get: XX => XX._renderPriority,
            set: (XX, RX) => {
              XX._renderPriority = RX
            }
          },
          metadata: RX
        }, yX, kX), (0, fX.j)(null, null, uX, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "_shadowEnabled" in XX,
            get: XX => XX._shadowEnabled,
            set: (XX, RX) => {
              XX._shadowEnabled = RX
            }
          },
          metadata: RX
        }, KX, qX), (0, fX.j)(null, null, jX, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: XX => "_excludeWithLayerMask" in XX,
            get: XX => XX._excludeWithLayerMask,
            set: (XX, RX) => {
              XX._excludeWithLayerMask = RX
            }
          },
          metadata: RX
        }, lX, YX), (0, fX.j)(null, null, SX, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: XX => "_includeOnlyWithLayerMask" in XX,
            get: XX => XX._includeOnlyWithLayerMask,
            set: (XX, RX) => {
              XX._includeOnlyWithLayerMask = RX
            }
          },
          metadata: RX
        }, DX, IX), (0, fX.j)(null, null, zX, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: XX => "_lightmapMode" in XX,
            get: XX => XX._lightmapMode,
            set: (XX, RX) => {
              XX._lightmapMode = RX
            }
          },
          metadata: RX
        }, wX, HX), RX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RX
        })
      })(), XX.FALLOFF_DEFAULT = cX.d.FALLOFF_DEFAULT, XX.FALLOFF_PHYSICAL = cX.d.FALLOFF_PHYSICAL, XX.FALLOFF_GLTF = cX.d.FALLOFF_GLTF, XX.FALLOFF_STANDARD = cX.d.FALLOFF_STANDARD, XX.LIGHTMAP_DEFAULT = cX.d.LIGHTMAP_DEFAULT, XX.LIGHTMAP_SPECULAR = cX.d.LIGHTMAP_SPECULAR, XX.LIGHTMAP_SHADOWSONLY = cX.d.LIGHTMAP_SHADOWSONLY, XX.INTENSITYMODE_AUTOMATIC = cX.d.INTENSITYMODE_AUTOMATIC, XX.INTENSITYMODE_LUMINOUSPOWER = cX.d.INTENSITYMODE_LUMINOUSPOWER, XX.INTENSITYMODE_LUMINOUSINTENSITY = cX.d.INTENSITYMODE_LUMINOUSINTENSITY, XX.INTENSITYMODE_ILLUMINANCE = cX.d.INTENSITYMODE_ILLUMINANCE, XX.INTENSITYMODE_LUMINANCE = cX.d.INTENSITYMODE_LUMINANCE, XX.LIGHTTYPEID_POINTLIGHT = cX.d.LIGHTTYPEID_POINTLIGHT, XX.LIGHTTYPEID_DIRECTIONALLIGHT = cX.d.LIGHTTYPEID_DIRECTIONALLIGHT, XX.LIGHTTYPEID_SPOTLIGHT = cX.d.LIGHTTYPEID_SPOTLIGHT, XX.LIGHTTYPEID_HEMISPHERICLIGHT = cX.d.LIGHTTYPEID_HEMISPHERICLIGHT, XX.LIGHTTYPEID_RECT_AREALIGHT = cX.d.LIGHTTYPEID_RECT_AREALIGHT, XX
    })()
  },
  42184: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => dX
    });
    var fX = CX(41969),
      aX = CX(38547),
      nX = CX(41975),
      AX = CX(38580),
      oX = CX(38574),
      iX = CX(41861),
      LX = CX(41994);
    class cX {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new AX.d, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new AX.d, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let dX = (() => {
      var XX;
      let RX, CX, dX, hX, PX, GX = [],
        NX = [],
        eX = [],
        bX = [],
        QX = [],
        TX = [],
        uX = [],
        jX = [],
        SX = [],
        zX = [];
      return XX = class {
        static AddNodeConstructor(XX, RX) {
          this._NodeConstructors[XX] = RX
        }
        static Construct(XX, RX, CX, fX) {
          const aX = this._NodeConstructors[XX];
          return aX ? aX(RX, CX, fX) : null
        }
        set accessibilityTag(XX) {
          this._accessibilityTag = XX, this.onAccessibilityTagChangedObservable.notifyObservers(XX)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(XX) {
          this._nodeDataStorage._doNotSerialize = XX
        }
        mp() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(XX) {
          if (this._parentNode === XX) return;
          const RX = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const RX = this._parentNode._children.indexOf(this); - 1 !== RX && this._parentNode._children.splice(RX, 1), XX || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = XX, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), RX || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(XX) {
          this._nodeDataStorage._inheritVisibility = XX
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(XX) {
          this._nodeDataStorage._isVisible = XX
        }
        _serializeAsParent(XX) {
          XX.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const XX = this._scene.rootNodes,
              RX = XX.length - 1;
            XX[this._nodeDataStorage._sceneRootNodesIndex] = XX[RX], XX[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(XX) {
          this._animationPropertiesOverride = XX
        }
        getClassName() {
          return "Node"
        }
        set onDispose(XX) {
          this._onDisposeObserver && this.vx.remove(this._onDisposeObserver), this._onDisposeObserver = this.vx.add(XX)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var XX;
          return (XX = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (XX._onEffectiveEnabledStateChangedObservable = new AX.d)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new cX, this.name = (0, fX.k)(this, GX, void 0), this.id = ((0, fX.k)(this, NX), (0, fX.k)(this, eX, void 0)), this.uniqueId = ((0, fX.k)(this, bX), (0, fX.k)(this, QX, void 0)), this.state = ((0, fX.k)(this, TX), (0, fX.k)(this, uX, "")), this.metadata = ((0, fX.k)(this, jX), (0, fX.k)(this, SX, null)), this._internalMetadata = (0, fX.k)(this, zX), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new AX.d, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = aX.b.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.vx = new AX.d, this._onDisposeObserver = null, this._behaviors = new Array, this.name = XX, this.id = XX, this._scene = RX || oX.b.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), CX && this._addToSceneRootNodes()
        }
        Bx() {
          return this._scene
        }
        gG() {
          return this._scene.gG()
        }
        addBehavior(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(XX) || (XX.init(), this._scene.isLoading && !RX ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(XX) && XX.attach(this)
          })) : XX.attach(this), this._behaviors.push(XX)), this
        }
        removeBehavior(XX) {
          const RX = this._behaviors.indexOf(XX);
          return -1 === RX || (this._behaviors.splice(RX, 1), XX.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(XX) {
          for (const RX of this._behaviors)
            if (RX.name === XX) return RX;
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
        updateCache(XX) {
          !XX && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(XX) {
          return this.parent ? this.parent._getActionManagerForTrigger(XX, !1) : null
        }
        _updateCache(XX) {}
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
        XCX(XX) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const XX = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!XX && XX.hasObservers()
        }
        _syncParentEnabledState() {
          const XX = this._hasEffectiveEnabledStateObservers(),
            RX = XX ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const CX of this._children) CX._syncParentEnabledState();
          if (XX) {
            const XX = this.isEnabled();
            XX !== RX && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(XX)
          }
        }
        OW(XX) {
          if (this._nodeDataStorage._isEnabled === XX) return;
          const RX = this._hasEffectiveEnabledStateObservers(),
            CX = RX ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = XX, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(XX), RX) {
            const XX = this.isEnabled();
            XX !== CX && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(XX)
          }
        }
        isDescendantOf(XX) {
          return !!this.parent && (this.parent === XX || this.parent.isDescendantOf(XX))
        }
        _getDescendants(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            CX = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let fX = 0; fX < this._children.length; fX++) {
              const aX = this._children[fX];
              CX && !CX(aX) || XX.push(aX), RX || aX._getDescendants(XX, !1, CX)
            }
        }
        getDescendants(XX, RX) {
          const CX = [];
          return this._getDescendants(CX, XX, RX), CX
        }
        getChildMeshes(XX, RX) {
          const CX = [];
          return this._getDescendants(CX, XX, (XX => (!RX || RX(XX)) && void 0 !== XX.cullingStrategy)), CX
        }
        getChildren(XX) {
          let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(RX, XX)
        }
        _setReady(XX) {
          XX !== this._nodeDataStorage._isReady && (XX ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(XX) {
          for (let RX = 0; RX < this.animations.length; RX++) {
            const CX = this.animations[RX];
            if (CX.name === XX) return CX
          }
          return null
        }
        createAnimationRange(RX, CX, fX) {
          if (!this._ranges[RX]) {
            this._ranges[RX] = XX._AnimationRangeFactory(RX, CX, fX);
            for (let XX = 0, aX = this.animations.length; XX < aX; XX++) this.animations[XX] && this.animations[XX].createRange(RX, CX, fX)
          }
        }
        deleteAnimationRange(XX) {
          let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let CX = 0, fX = this.animations.length; CX < fX; CX++) this.animations[CX] && this.animations[CX].deleteRange(XX, RX);
          this._ranges[XX] = null
        }
        getAnimationRange(XX) {
          return this._ranges[XX] || null
        }
        clone(RX, CX, fX) {
          const aX = LX.d.Clone((() => new XX(RX, this.Bx())), this);
          if (CX && (aX.parent = CX), !fX) {
            const XX = this.getDescendants(!0);
            for (let CX = 0; CX < XX.length; CX++) {
              const fX = XX[CX];
              fX.clone(RX + "." + fX.name, aX)
            }
          }
          return aX
        }
        getAnimationRanges() {
          const XX = [];
          let RX;
          for (RX in this._ranges) XX.push(this._ranges[RX]);
          return XX
        }
        beginAnimation(XX, RX, CX, fX) {
          const aX = this.getAnimationRange(XX);
          return aX ? this._scene.beginAnimation(this, aX.from, aX.to, RX, CX, fX) : null
        }
        serializeAnimationRanges() {
          const XX = [];
          for (const RX in this._ranges) {
            const CX = this._ranges[RX];
            if (!CX) continue;
            const fX = {};
            fX.name = RX, fX.from = CX.from, fX.to = CX.to, XX.push(fX)
          }
          return XX
        }
        computeWorldMatrix(XX) {
          return this._worldMatrix || (this._worldMatrix = aX.b.Identity()), this._worldMatrix
        }
        dispose(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !XX) {
            const CX = this.getDescendants(!0);
            for (const fX of CX) fX.dispose(XX, RX)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.vx.notifyObservers(this), this.vx.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const CX of this._behaviors) CX.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(XX, RX, CX) {
          if (RX.Je)
            for (let fX = 0; fX < RX.Je.length; fX++) {
              const CX = RX.Je[fX];
              XX.createAnimationRange(CX.name, CX.from, CX.to)
            }
        }
        getHierarchyBoundingVectors() {
          let XX, RX, CX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.Bx().incrementRenderId(), this.computeWorldMatrix(!0);
          const nX = this;
          if (nX.Zk && nX.yJ) {
            const CX = nX.Zk();
            XX = CX.boundingBox.minimumWorld.clone(), RX = CX.boundingBox.maximumWorld.clone()
          } else XX = new aX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), RX = new aX.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (CX) {
            const CX = this.getDescendants(!1);
            for (const nX of CX) {
              const CX = nX;
              if (CX.computeWorldMatrix(!0), fX && !fX(CX)) continue;
              if (!CX.Zk || 0 === CX.getTotalVertices()) continue;
              const AX = CX.Zk().boundingBox,
                oX = AX.minimumWorld,
                iX = AX.maximumWorld;
              aX.r.CheckExtends(oX, XX, RX), aX.r.CheckExtends(iX, XX, RX)
            }
          }
          return {
            min: XX,
            max: RX
          }
        }
      }, (() => {
        const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [(0, nX.H)()], CX = [(0, nX.H)()], dX = [(0, nX.H)()], hX = [(0, nX.H)()], PX = [(0, nX.H)()], (0, fX.j)(null, null, RX, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: XX => "name" in XX,
            get: XX => XX.name,
            set: (XX, RX) => {
              XX.name = RX
            }
          },
          metadata: aX
        }, GX, NX), (0, fX.j)(null, null, CX, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: XX => "id" in XX,
            get: XX => XX.id,
            set: (XX, RX) => {
              XX.id = RX
            }
          },
          metadata: aX
        }, eX, bX), (0, fX.j)(null, null, dX, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: XX => "uniqueId" in XX,
            get: XX => XX.uniqueId,
            set: (XX, RX) => {
              XX.uniqueId = RX
            }
          },
          metadata: aX
        }, QX, TX), (0, fX.j)(null, null, hX, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: XX => "state" in XX,
            get: XX => XX.state,
            set: (XX, RX) => {
              XX.state = RX
            }
          },
          metadata: aX
        }, uX, jX), (0, fX.j)(null, null, PX, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: XX => "metadata" in XX,
            get: XX => XX.metadata,
            set: (XX, RX) => {
              XX.metadata = RX
            }
          },
          metadata: aX
        }, SX, zX), aX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aX
        })
      })(), XX._AnimationRangeFactory = (XX, RX, CX) => {
        throw (0, iX.j)("AnimationRange")
      }, XX._NodeConstructors = {}, XX
    })()
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);