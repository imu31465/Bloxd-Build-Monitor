export const id = 320;
export const ids = [320];
export const modules = {
  43715: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => kF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(40071),
      uF = IF(40184),
      iF = IF(43675),
      bF = IF(43585),
      oF = IF(40111),
      rF = IF(43652),
      GF = IF(43481);
    let kF = (() => {
      var FF, cF;
      let IF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF = iF.c,
        eF = [],
        DF = [],
        LF = [],
        CF = [],
        xF = [],
        aF = [],
        qF = [],
        PF = [],
        TF = [],
        dF = [],
        XF = [],
        yF = [],
        lF = [],
        HF = [],
        OF = [],
        UF = [],
        hF = [],
        mF = [],
        nF = [],
        ZF = [],
        jF = [];
      return FF = class extends MF {
        get range() {
          return this._range
        }
        set range(FF) {
          this._range = FF, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(FF) {
          this._intensityMode = FF, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(FF) {
          this._radius = FF, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, KF.b)(this, cF, "f")
        }
        set renderPriority(FF) {
          (0, KF.e)(this, cF, FF, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(FF) {
          this._shadowEnabled !== FF && (this._shadowEnabled = FF, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(FF) {
          this._includedOnlyMeshes = FF, this._hookArrayForIncludedOnly(FF)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(FF) {
          this._excludedMeshes = FF, this._hookArrayForExcluded(FF)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(FF) {
          this._excludeWithLayerMask = FF, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(FF) {
          this._includeOnlyWithLayerMask = FF, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(FF) {
          this._lightmapMode !== FF && (this._lightmapMode = FF, this._markMeshesAsLightDirty())
        }
        getViewMatrix(FF) {
          return null
        }
        getProjectionMatrix(FF, cF) {
          return null
        }
        constructor(IF, sF, AF) {
          super(IF, sF, !1), this.diffuse = ((0, KF.h)(this, eF), (0, KF.h)(this, DF, new uF.d(1, 1, 1))), this.specular = ((0, KF.h)(this, LF), (0, KF.h)(this, CF, new uF.d(1, 1, 1))), this.falloffType = ((0, KF.h)(this, xF), (0, KF.h)(this, aF, FF.FALLOFF_DEFAULT)), this.intensity = ((0, KF.h)(this, qF), (0, KF.h)(this, PF, 1)), this._range = ((0, KF.h)(this, TF), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = FF.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, KF.h)(this, dF, void 0), cF.set(this, ((0, KF.h)(this, XF), (0, KF.h)(this, yF, 0))), this._shadowEnabled = ((0, KF.h)(this, lF), (0, KF.h)(this, HF, !0)), this._includedOnlyMeshes = (0, KF.h)(this, OF), this._excludeWithLayerMask = (0, KF.h)(this, UF, 0), this._includeOnlyWithLayerMask = ((0, KF.h)(this, hF), (0, KF.h)(this, mF, 0)), this._lightmapMode = ((0, KF.h)(this, nF), (0, KF.h)(this, ZF, 0)), this._shadowGenerators = ((0, KF.h)(this, jF), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, AF || this.vN().addLight(this), this._uniformBuffer = new bF.e(this.vN().gY(), void 0, void 0, IF), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], AF || this._resyncMeshes()
        }
        transferTexturesToEffect(FF, cF) {
          return this
        }
        _bindLight(FF, cF, IF, KF) {
          let sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const AF = FF.toString();
          let iF = !1;
          if (this._uniformBuffer.bindToEffect(IF, "Light" + AF), this._renderId !== cF.getRenderId() || this._lastUseSpecular !== KF || !this._uniformBuffer.useUbo) {
            this._renderId = cF.getRenderId(), this._lastUseSpecular = KF;
            const FF = this.getScaledIntensity();
            this.transferToEffect(IF, AF), this.diffuse.scaleToRef(FF, uF.j.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", uF.j.Color3[0], this.range, AF), KF && (this.specular.scaleToRef(FF, uF.j.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", uF.j.Color3[1], this.radius, AF)), iF = !0
          }
          if (this.transferTexturesToEffect(IF, AF), cF.shadowsEnabled && this.shadowEnabled && sF) {
            const FF = this.getShadowGenerator(cF.activeCamera) ?? this.getShadowGenerator();
            FF && (FF.bindShadowLight(AF, IF), iF = !0)
          }
          iF ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(FF) {
          let cF = "Name: " + this.name;
          if (cF += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let IF = 0; IF < this.animations.length; IF++) cF += ", animation[0]: " + this.animations[IF].toString(FF);
          return cF
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.Ix() || this._resyncMeshes()
        }
        pR(FF) {
          super.pR(FF), this._resyncMeshes()
        }
        getShadowGenerator() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(FF) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return AF.o.Zero()
        }
        canAffectMesh(FF) {
          return !FF || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(FF)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(FF)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & FF.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & FF.layerMask)))
        }
        dispose(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const FF = this._shadowGenerators.values();
            for (let cF = FF.next(); !0 !== cF.done; cF = FF.next()) {
              cF.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.vN().stopAnimation(this), this._parentContainer) {
            const FF = this._parentContainer.lights.indexOf(this);
            FF > -1 && this._parentContainer.lights.splice(FF, 1), this._parentContainer = null
          }
          for (const IF of this.vN().meshes) IF._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.vN().removeLight(this), super.dispose(FF, cF)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(cF) {
          let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const KF = FF.GetConstructorFromName(this.getTypeID(), cF, this.vN());
          if (!KF) return null;
          const sF = GF.b.Clone(KF, this);
          return cF && (sF.name = cF), IF && (sF.parent = IF), sF.pR(this.isEnabled()), this.onClonedObservable.notifyObservers(sF), sF
        }
        serialize() {
          const FF = GF.b.Serialize(this);
          if (FF.uniqueId = this.uniqueId, FF.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(FF), this.excludedMeshes.length > 0) {
            FF.excludedMeshesIds = [];
            for (const cF of this.excludedMeshes) FF.excludedMeshesIds.push(cF.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            FF.includedOnlyMeshesIds = [];
            for (const cF of this.includedOnlyMeshes) FF.includedOnlyMeshesIds.push(cF.id)
          }
          return GF.b.AppendSerializedAnimations(this, FF), FF.xB = this.serializeAnimationRanges(), FF.isEnabled = this.isEnabled(), FF
        }
        static GetConstructorFromName(FF, cF, IF) {
          const KF = iF.c.Construct("Light_Type_" + FF, cF, IF);
          return KF || null
        }
        static Parse(cF, IF) {
          let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const sF = FF.GetConstructorFromName(cF.type, cF.name, IF);
          if (!sF) return null;
          const AF = GF.b.Parse(sF, cF, IF, KF);
          if (cF.excludedMeshesIds && (AF._excludedMeshesIds = cF.excludedMeshesIds), cF.includedOnlyMeshesIds && (AF._includedOnlyMeshesIds = cF.includedOnlyMeshesIds), void 0 !== cF.parentId && (AF._waitingParentId = cF.parentId), void 0 !== cF.parentInstanceIndex && (AF._waitingParentInstanceIndex = cF.parentInstanceIndex), void 0 !== cF.falloffType && (AF.falloffType = cF.falloffType), void 0 !== cF.lightmapMode && (AF.lightmapMode = cF.lightmapMode), cF.animations) {
            for (let FF = 0; FF < cF.animations.length; FF++) {
              const IF = cF.animations[FF],
                KF = (0, oF.e)("BABYLON.Animation");
              KF && AF.animations.push(KF.Parse(IF))
            }
            iF.c.ParseAnimationRanges(AF, cF, IF)
          }
          return cF.autoAnimate && IF.beginAnimation(AF, cF.autoAnimateFrom, cF.autoAnimateTo, cF.autoAnimateLoop, cF.autoAnimateSpeed || 1), void 0 !== cF.isEnabled && AF.pR(cF.isEnabled), AF._onParsed(cF, IF, KF), AF
        }
        _onParsed(FF, cF) {}
        _hookArrayForExcluded(FF) {
          var cF = this;
          const IF = FF.push;
          FF.push = function() {
            for (var KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
            const uF = IF.apply(FF, sF);
            if (cF._clusteredContainer) return uF;
            for (const FF of sF) FF._resyncLightSource(cF);
            return uF
          };
          const KF = FF.splice;
          FF.splice = (cF, IF) => {
            const sF = KF.call(FF, cF, IF ?? FF.length);
            if (this._clusteredContainer) return sF;
            for (const FF of sF) FF._resyncLightSource(this);
            return sF
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(FF) {
          var cF = this;
          const IF = FF.push;
          FF.push = function() {
            for (var KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
            const uF = IF.apply(FF, sF);
            return cF._resyncMeshes(), uF
          };
          const KF = FF.splice;
          FF.splice = (cF, IF) => {
            const sF = KF.call(FF, cF, IF ?? FF.length);
            return this._resyncMeshes(), sF
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const FF of this.vN().meshes) FF._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const FF of this.vN().meshes) - 1 !== FF.lightSources.indexOf(this) && FF._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.vN().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let cF = 0;
          const IF = this.getTypeID();
          let KF = this.intensityMode;
          switch (KF === FF.INTENSITYMODE_AUTOMATIC && (KF = IF === FF.LIGHTTYPEID_DIRECTIONALLIGHT ? FF.INTENSITYMODE_ILLUMINANCE : FF.INTENSITYMODE_LUMINOUSINTENSITY), IF) {
            case FF.LIGHTTYPEID_POINTLIGHT:
            case FF.LIGHTTYPEID_SPOTLIGHT:
              switch (KF) {
                case FF.INTENSITYMODE_LUMINOUSPOWER:
                  cF = 1 / (4 * Math.PI);
                  break;
                case FF.INTENSITYMODE_LUMINOUSINTENSITY:
                  cF = 1;
                  break;
                case FF.INTENSITYMODE_LUMINANCE:
                  cF = this.radius * this.radius
              }
              break;
            case FF.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (KF) {
                case FF.INTENSITYMODE_ILLUMINANCE:
                  cF = 1;
                  break;
                case FF.INTENSITYMODE_LUMINANCE: {
                  let FF = this.radius;
                  FF = Math.max(FF, .001);
                  cF = 2 * Math.PI * (1 - Math.cos(FF));
                  break
                }
              }
              break;
            case FF.LIGHTTYPEID_HEMISPHERICLIGHT:
            case FF.LIGHTTYPEID_RECT_AREALIGHT:
              cF = 1
          }
          return cF
        }
        _reorderLightsInScene() {
          const FF = this.vN();
          0 != this._renderPriority && (FF.requireLightSorting = !0), this.vN().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, cF = new WeakMap, (() => {
        const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(MF[Symbol.metadata] ?? null) : void 0;
        IF = [(0, sF.k)()], kF = [(0, sF.k)()], QF = [(0, sF.K)()], YF = [(0, sF.K)()], zF = [(0, sF.K)()], BF = [(0, sF.K)()], JF = [(0, sF.K)()], SF = [(0, sF.K)()], VF = [(0, sF.d)("_reorderLightsInScene")], tF = [(0, sF.K)("shadowEnabled")], RF = [(0, sF.K)("excludeWithLayerMask")], pF = [(0, sF.K)("includeOnlyWithLayerMask")], fF = [(0, sF.K)("lightmapMode")], (0, KF.f)(FF, null, zF, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: FF => "range" in FF,
            get: FF => FF.range
          },
          metadata: cF
        }, null, eF), (0, KF.f)(FF, null, BF, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "intensityMode" in FF,
            get: FF => FF.intensityMode
          },
          metadata: cF
        }, null, eF), (0, KF.f)(FF, null, JF, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: FF => "radius" in FF,
            get: FF => FF.radius
          },
          metadata: cF
        }, null, eF), (0, KF.f)(FF, null, VF, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: FF => "renderPriority" in FF,
            get: FF => FF.renderPriority,
            set: (FF, cF) => {
              FF.renderPriority = cF
            }
          },
          metadata: cF
        }, yF, lF), (0, KF.f)(null, null, IF, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: FF => "diffuse" in FF,
            get: FF => FF.diffuse,
            set: (FF, cF) => {
              FF.diffuse = cF
            }
          },
          metadata: cF
        }, DF, LF), (0, KF.f)(null, null, kF, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: FF => "specular" in FF,
            get: FF => FF.specular,
            set: (FF, cF) => {
              FF.specular = cF
            }
          },
          metadata: cF
        }, CF, xF), (0, KF.f)(null, null, QF, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: FF => "falloffType" in FF,
            get: FF => FF.falloffType,
            set: (FF, cF) => {
              FF.falloffType = cF
            }
          },
          metadata: cF
        }, aF, qF), (0, KF.f)(null, null, YF, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "intensity" in FF,
            get: FF => FF.intensity,
            set: (FF, cF) => {
              FF.intensity = cF
            }
          },
          metadata: cF
        }, PF, TF), (0, KF.f)(null, null, SF, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: FF => "_renderPriority" in FF,
            get: FF => FF._renderPriority,
            set: (FF, cF) => {
              FF._renderPriority = cF
            }
          },
          metadata: cF
        }, dF, XF), (0, KF.f)(null, null, tF, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "_shadowEnabled" in FF,
            get: FF => FF._shadowEnabled,
            set: (FF, cF) => {
              FF._shadowEnabled = cF
            }
          },
          metadata: cF
        }, HF, OF), (0, KF.f)(null, null, RF, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: FF => "_excludeWithLayerMask" in FF,
            get: FF => FF._excludeWithLayerMask,
            set: (FF, cF) => {
              FF._excludeWithLayerMask = cF
            }
          },
          metadata: cF
        }, UF, hF), (0, KF.f)(null, null, pF, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: FF => "_includeOnlyWithLayerMask" in FF,
            get: FF => FF._includeOnlyWithLayerMask,
            set: (FF, cF) => {
              FF._includeOnlyWithLayerMask = cF
            }
          },
          metadata: cF
        }, mF, nF), (0, KF.f)(null, null, fF, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "_lightmapMode" in FF,
            get: FF => FF._lightmapMode,
            set: (FF, cF) => {
              FF._lightmapMode = cF
            }
          },
          metadata: cF
        }, ZF, jF), cF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cF
        })
      })(), FF.FALLOFF_DEFAULT = rF.e.FALLOFF_DEFAULT, FF.FALLOFF_PHYSICAL = rF.e.FALLOFF_PHYSICAL, FF.FALLOFF_GLTF = rF.e.FALLOFF_GLTF, FF.FALLOFF_STANDARD = rF.e.FALLOFF_STANDARD, FF.LIGHTMAP_DEFAULT = rF.e.LIGHTMAP_DEFAULT, FF.LIGHTMAP_SPECULAR = rF.e.LIGHTMAP_SPECULAR, FF.LIGHTMAP_SHADOWSONLY = rF.e.LIGHTMAP_SHADOWSONLY, FF.INTENSITYMODE_AUTOMATIC = rF.e.INTENSITYMODE_AUTOMATIC, FF.INTENSITYMODE_LUMINOUSPOWER = rF.e.INTENSITYMODE_LUMINOUSPOWER, FF.INTENSITYMODE_LUMINOUSINTENSITY = rF.e.INTENSITYMODE_LUMINOUSINTENSITY, FF.INTENSITYMODE_ILLUMINANCE = rF.e.INTENSITYMODE_ILLUMINANCE, FF.INTENSITYMODE_LUMINANCE = rF.e.INTENSITYMODE_LUMINANCE, FF.LIGHTTYPEID_POINTLIGHT = rF.e.LIGHTTYPEID_POINTLIGHT, FF.LIGHTTYPEID_DIRECTIONALLIGHT = rF.e.LIGHTTYPEID_DIRECTIONALLIGHT, FF.LIGHTTYPEID_SPOTLIGHT = rF.e.LIGHTTYPEID_SPOTLIGHT, FF.LIGHTTYPEID_HEMISPHERICLIGHT = rF.e.LIGHTTYPEID_HEMISPHERICLIGHT, FF.LIGHTTYPEID_RECT_AREALIGHT = rF.e.LIGHTTYPEID_RECT_AREALIGHT, FF
    })()
  },
  43675: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => GF
    });
    var KF = IF(43459),
      sF = IF(40071),
      AF = IF(43467),
      uF = IF(40097),
      iF = IF(40093),
      bF = IF(43351),
      oF = IF(43481);
    class rF {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new uF.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new uF.c, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let GF = (() => {
      var FF;
      let cF, IF, GF, kF, QF, YF = [],
        zF = [],
        BF = [],
        JF = [],
        SF = [],
        VF = [],
        tF = [],
        RF = [],
        pF = [],
        fF = [];
      return FF = class {
        static AddNodeConstructor(FF, cF) {
          this._NodeConstructors[FF] = cF
        }
        static Construct(FF, cF, IF, KF) {
          const sF = this._NodeConstructors[FF];
          return sF ? sF(cF, IF, KF) : null
        }
        set accessibilityTag(FF) {
          this._accessibilityTag = FF, this.onAccessibilityTagChangedObservable.notifyObservers(FF)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(FF) {
          this._nodeDataStorage._doNotSerialize = FF
        }
        Ix() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(FF) {
          if (this._parentNode === FF) return;
          const cF = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const cF = this._parentNode._children.indexOf(this); - 1 !== cF && this._parentNode._children.splice(cF, 1), FF || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = FF, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), cF || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(FF) {
          this._nodeDataStorage._inheritVisibility = FF
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(FF) {
          this._nodeDataStorage._isVisible = FF
        }
        _serializeAsParent(FF) {
          FF.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const FF = this._scene.rootNodes,
              cF = FF.length - 1;
            FF[this._nodeDataStorage._sceneRootNodesIndex] = FF[cF], FF[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(FF) {
          this._animationPropertiesOverride = FF
        }
        getClassName() {
          return "Node"
        }
        set onDispose(FF) {
          this._onDisposeObserver && this.Iw.remove(this._onDisposeObserver), this._onDisposeObserver = this.Iw.add(FF)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var FF;
          return (FF = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (FF._onEffectiveEnabledStateChangedObservable = new uF.c)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new rF, this.name = (0, KF.h)(this, YF, void 0), this.id = ((0, KF.h)(this, zF), (0, KF.h)(this, BF, void 0)), this.uniqueId = ((0, KF.h)(this, JF), (0, KF.h)(this, SF, void 0)), this.state = ((0, KF.h)(this, VF), (0, KF.h)(this, tF, "")), this.metadata = ((0, KF.h)(this, RF), (0, KF.h)(this, pF, null)), this._internalMetadata = (0, KF.h)(this, fF), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new uF.c, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = sF.e.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.Iw = new uF.c, this._onDisposeObserver = null, this._behaviors = new Array, this.name = FF, this.id = FF, this._scene = cF || iF.e.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), IF && this._addToSceneRootNodes()
        }
        vN() {
          return this._scene
        }
        gY() {
          return this._scene.gY()
        }
        addBehavior(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(FF) || (FF.init(), this._scene.isLoading && !cF ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(FF) && FF.attach(this)
          })) : FF.attach(this), this._behaviors.push(FF)), this
        }
        removeBehavior(FF) {
          const cF = this._behaviors.indexOf(FF);
          return -1 === cF || (this._behaviors.splice(cF, 1), FF.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(FF) {
          for (const cF of this._behaviors)
            if (cF.name === FF) return cF;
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
        updateCache(FF) {
          !FF && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(FF) {
          return this.parent ? this.parent._getActionManagerForTrigger(FF, !1) : null
        }
        _updateCache(FF) {}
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
        lsF(FF) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const FF = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!FF && FF.hasObservers()
        }
        _syncParentEnabledState() {
          const FF = this._hasEffectiveEnabledStateObservers(),
            cF = FF ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const IF of this._children) IF._syncParentEnabledState();
          if (FF) {
            const FF = this.isEnabled();
            FF !== cF && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(FF)
          }
        }
        pR(FF) {
          if (this._nodeDataStorage._isEnabled === FF) return;
          const cF = this._hasEffectiveEnabledStateObservers(),
            IF = cF ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = FF, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(FF), cF) {
            const FF = this.isEnabled();
            FF !== IF && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(FF)
          }
        }
        isDescendantOf(FF) {
          return !!this.parent && (this.parent === FF || this.parent.isDescendantOf(FF))
        }
        _getDescendants(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            IF = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let KF = 0; KF < this._children.length; KF++) {
              const sF = this._children[KF];
              IF && !IF(sF) || FF.push(sF), cF || sF._getDescendants(FF, !1, IF)
            }
        }
        getDescendants(FF, cF) {
          const IF = [];
          return this._getDescendants(IF, FF, cF), IF
        }
        getChildMeshes(FF, cF) {
          const IF = [];
          return this._getDescendants(IF, FF, (FF => (!cF || cF(FF)) && void 0 !== FF.cullingStrategy)), IF
        }
        getChildren(FF) {
          let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(cF, FF)
        }
        _setReady(FF) {
          FF !== this._nodeDataStorage._isReady && (FF ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(FF) {
          for (let cF = 0; cF < this.animations.length; cF++) {
            const IF = this.animations[cF];
            if (IF.name === FF) return IF
          }
          return null
        }
        createAnimationRange(cF, IF, KF) {
          if (!this._ranges[cF]) {
            this._ranges[cF] = FF._AnimationRangeFactory(cF, IF, KF);
            for (let FF = 0, sF = this.animations.length; FF < sF; FF++) this.animations[FF] && this.animations[FF].createRange(cF, IF, KF)
          }
        }
        deleteAnimationRange(FF) {
          let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let IF = 0, KF = this.animations.length; IF < KF; IF++) this.animations[IF] && this.animations[IF].deleteRange(FF, cF);
          this._ranges[FF] = null
        }
        getAnimationRange(FF) {
          return this._ranges[FF] || null
        }
        clone(cF, IF, KF) {
          const sF = oF.b.Clone((() => new FF(cF, this.vN())), this);
          if (IF && (sF.parent = IF), !KF) {
            const FF = this.getDescendants(!0);
            for (let IF = 0; IF < FF.length; IF++) {
              const KF = FF[IF];
              KF.clone(cF + "." + KF.name, sF)
            }
          }
          return sF
        }
        getAnimationRanges() {
          const FF = [];
          let cF;
          for (cF in this._ranges) FF.push(this._ranges[cF]);
          return FF
        }
        beginAnimation(FF, cF, IF, KF) {
          const sF = this.getAnimationRange(FF);
          return sF ? this._scene.beginAnimation(this, sF.from, sF.to, cF, IF, KF) : null
        }
        serializeAnimationRanges() {
          const FF = [];
          for (const cF in this._ranges) {
            const IF = this._ranges[cF];
            if (!IF) continue;
            const KF = {};
            KF.name = cF, KF.from = IF.from, KF.to = IF.to, FF.push(KF)
          }
          return FF
        }
        computeWorldMatrix(FF) {
          return this._worldMatrix || (this._worldMatrix = sF.e.Identity()), this._worldMatrix
        }
        dispose(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !FF) {
            const IF = this.getDescendants(!0);
            for (const KF of IF) KF.dispose(FF, cF)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.Iw.notifyObservers(this), this.Iw.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const IF of this._behaviors) IF.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(FF, cF, IF) {
          if (cF.xB)
            for (let KF = 0; KF < cF.xB.length; KF++) {
              const IF = cF.xB[KF];
              FF.createAnimationRange(IF.name, IF.from, IF.to)
            }
        }
        getHierarchyBoundingVectors() {
          let FF, cF, IF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.vN().incrementRenderId(), this.computeWorldMatrix(!0);
          const AF = this;
          if (AF.iW && AF.dL) {
            const IF = AF.iW();
            FF = IF.boundingBox.minimumWorld.clone(), cF = IF.boundingBox.maximumWorld.clone()
          } else FF = new sF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), cF = new sF.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (IF) {
            const IF = this.getDescendants(!1);
            for (const AF of IF) {
              const IF = AF;
              if (IF.computeWorldMatrix(!0), KF && !KF(IF)) continue;
              if (!IF.iW || 0 === IF.getTotalVertices()) continue;
              const uF = IF.iW().boundingBox,
                iF = uF.minimumWorld,
                bF = uF.maximumWorld;
              sF.o.CheckExtends(iF, FF, cF), sF.o.CheckExtends(bF, FF, cF)
            }
          }
          return {
            min: FF,
            max: cF
          }
        }
      }, (() => {
        const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [(0, AF.K)()], IF = [(0, AF.K)()], GF = [(0, AF.K)()], kF = [(0, AF.K)()], QF = [(0, AF.K)()], (0, KF.f)(null, null, cF, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: FF => "name" in FF,
            get: FF => FF.name,
            set: (FF, cF) => {
              FF.name = cF
            }
          },
          metadata: sF
        }, YF, zF), (0, KF.f)(null, null, IF, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: FF => "id" in FF,
            get: FF => FF.id,
            set: (FF, cF) => {
              FF.id = cF
            }
          },
          metadata: sF
        }, BF, JF), (0, KF.f)(null, null, GF, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: FF => "uniqueId" in FF,
            get: FF => FF.uniqueId,
            set: (FF, cF) => {
              FF.uniqueId = cF
            }
          },
          metadata: sF
        }, SF, VF), (0, KF.f)(null, null, kF, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: FF => "state" in FF,
            get: FF => FF.state,
            set: (FF, cF) => {
              FF.state = cF
            }
          },
          metadata: sF
        }, tF, RF), (0, KF.f)(null, null, QF, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: FF => "metadata" in FF,
            get: FF => FF.metadata,
            set: (FF, cF) => {
              FF.metadata = cF
            }
          },
          metadata: sF
        }, pF, fF), sF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sF
        })
      })(), FF._AnimationRangeFactory = (FF, cF, IF) => {
        throw (0, bF.j)("AnimationRange")
      }, FF._NodeConstructors = {}, FF
    })()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);