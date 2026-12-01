export const id = 307;
export const ids = [307];
export const modules = {
  43046: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => gF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(39410),
      WF = pF(39509),
      tF = pF(43015),
      KF = pF(42934),
      zF = pF(39443),
      CF = pF(42995),
      qF = pF(42835);
    let gF = (() => {
      var FF, jF;
      let pF, gF, iF, lF, sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF = tF.d,
        XF = [],
        QF = [],
        mF = [],
        IF = [],
        MF = [],
        TF = [],
        LF = [],
        xF = [],
        fF = [],
        aF = [],
        VF = [],
        EF = [],
        dF = [],
        nF = [],
        BF = [],
        AF = [],
        UF = [],
        eF = [],
        GF = [],
        SF = [],
        wF = [];
      return FF = class extends YF {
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
          return (0, HF.b)(this, jF, "f")
        }
        set renderPriority(FF) {
          (0, HF.e)(this, jF, FF, "f")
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
        getProjectionMatrix(FF, jF) {
          return null
        }
        constructor(pF, oF, vF) {
          super(pF, oF, !1), this.diffuse = ((0, HF.k)(this, XF), (0, HF.k)(this, QF, new WF.e(1, 1, 1))), this.specular = ((0, HF.k)(this, mF), (0, HF.k)(this, IF, new WF.e(1, 1, 1))), this.falloffType = ((0, HF.k)(this, MF), (0, HF.k)(this, TF, FF.FALLOFF_DEFAULT)), this.intensity = ((0, HF.k)(this, LF), (0, HF.k)(this, xF, 1)), this._range = ((0, HF.k)(this, fF), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = FF.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, HF.k)(this, aF, void 0), jF.set(this, ((0, HF.k)(this, VF), (0, HF.k)(this, EF, 0))), this._shadowEnabled = ((0, HF.k)(this, dF), (0, HF.k)(this, nF, !0)), this._includedOnlyMeshes = (0, HF.k)(this, BF), this._excludeWithLayerMask = (0, HF.k)(this, AF, 0), this._includeOnlyWithLayerMask = ((0, HF.k)(this, UF), (0, HF.k)(this, eF, 0)), this._lightmapMode = ((0, HF.k)(this, GF), (0, HF.k)(this, SF, 0)), this._shadowGenerators = ((0, HF.k)(this, wF), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, vF || this.TE().addLight(this), this._uniformBuffer = new KF.c(this.TE().Gl(), void 0, void 0, pF), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], vF || this._resyncMeshes()
        }
        transferTexturesToEffect(FF, jF) {
          return this
        }
        _bindLight(FF, jF, pF, HF) {
          let oF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const vF = FF.toString();
          let tF = !1;
          if (this._uniformBuffer.bindToEffect(pF, "Light" + vF), this._renderId !== jF.getRenderId() || this._lastUseSpecular !== HF || !this._uniformBuffer.useUbo) {
            this._renderId = jF.getRenderId(), this._lastUseSpecular = HF;
            const FF = this.getScaledIntensity();
            this.transferToEffect(pF, vF), this.diffuse.scaleToRef(FF, WF.k.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", WF.k.Color3[0], this.range, vF), HF && (this.specular.scaleToRef(FF, WF.k.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", WF.k.Color3[1], this.radius, vF)), tF = !0
          }
          if (this.transferTexturesToEffect(pF, vF), jF.shadowsEnabled && this.shadowEnabled && oF) {
            const FF = this.getShadowGenerator(jF.activeCamera) ?? this.getShadowGenerator();
            FF && (FF.bindShadowLight(vF, pF), tF = !0)
          }
          tF ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(FF) {
          let jF = "Name: " + this.name;
          if (jF += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let pF = 0; pF < this.animations.length; pF++) jF += ", animation[0]: " + this.animations[pF].toString(FF);
          return jF
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.BX() || this._resyncMeshes()
        }
        gR(FF) {
          super.gR(FF), this._resyncMeshes()
        }
        getShadowGenerator() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(FF) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return vF.q.Zero()
        }
        canAffectMesh(FF) {
          return !FF || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(FF)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(FF)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & FF.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & FF.layerMask)))
        }
        dispose(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const FF = this._shadowGenerators.values();
            for (let jF = FF.next(); !0 !== jF.done; jF = FF.next()) {
              jF.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.TE().stopAnimation(this), this._parentContainer) {
            const FF = this._parentContainer.lights.indexOf(this);
            FF > -1 && this._parentContainer.lights.splice(FF, 1), this._parentContainer = null
          }
          for (const pF of this.TE().meshes) pF._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.TE().removeLight(this), super.dispose(FF, jF)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(jF) {
          let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const HF = FF.GetConstructorFromName(this.getTypeID(), jF, this.TE());
          if (!HF) return null;
          const oF = qF.b.Clone(HF, this);
          return jF && (oF.name = jF), pF && (oF.parent = pF), oF.gR(this.isEnabled()), this.onClonedObservable.notifyObservers(oF), oF
        }
        serialize() {
          const FF = qF.b.Serialize(this);
          if (FF.uniqueId = this.uniqueId, FF.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(FF), this.excludedMeshes.length > 0) {
            FF.excludedMeshesIds = [];
            for (const jF of this.excludedMeshes) FF.excludedMeshesIds.push(jF.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            FF.includedOnlyMeshesIds = [];
            for (const jF of this.includedOnlyMeshes) FF.includedOnlyMeshesIds.push(jF.id)
          }
          return qF.b.AppendSerializedAnimations(this, FF), FF.TZ = this.serializeAnimationRanges(), FF.isEnabled = this.isEnabled(), FF
        }
        static GetConstructorFromName(FF, jF, pF) {
          const HF = tF.d.Construct("Light_Type_" + FF, jF, pF);
          return HF || null
        }
        static Parse(jF, pF) {
          let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const oF = FF.GetConstructorFromName(jF.type, jF.name, pF);
          if (!oF) return null;
          const vF = qF.b.Parse(oF, jF, pF, HF);
          if (jF.excludedMeshesIds && (vF._excludedMeshesIds = jF.excludedMeshesIds), jF.includedOnlyMeshesIds && (vF._includedOnlyMeshesIds = jF.includedOnlyMeshesIds), void 0 !== jF.parentId && (vF._waitingParentId = jF.parentId), void 0 !== jF.parentInstanceIndex && (vF._waitingParentInstanceIndex = jF.parentInstanceIndex), void 0 !== jF.falloffType && (vF.falloffType = jF.falloffType), void 0 !== jF.lightmapMode && (vF.lightmapMode = jF.lightmapMode), jF.animations) {
            for (let FF = 0; FF < jF.animations.length; FF++) {
              const pF = jF.animations[FF],
                HF = (0, zF.c)("BABYLON.Animation");
              HF && vF.animations.push(HF.Parse(pF))
            }
            tF.d.ParseAnimationRanges(vF, jF, pF)
          }
          return jF.autoAnimate && pF.beginAnimation(vF, jF.autoAnimateFrom, jF.autoAnimateTo, jF.autoAnimateLoop, jF.autoAnimateSpeed || 1), void 0 !== jF.isEnabled && vF.gR(jF.isEnabled), vF._onParsed(jF, pF, HF), vF
        }
        _onParsed(FF, jF) {}
        _hookArrayForExcluded(FF) {
          var jF = this;
          const pF = FF.push;
          FF.push = function() {
            for (var HF = arguments.length, oF = new Array(HF), vF = 0; vF < HF; vF++) oF[vF] = arguments[vF];
            const WF = pF.apply(FF, oF);
            if (jF._clusteredContainer) return WF;
            for (const FF of oF) FF._resyncLightSource(jF);
            return WF
          };
          const HF = FF.splice;
          FF.splice = (jF, pF) => {
            const oF = HF.call(FF, jF, pF ?? FF.length);
            if (this._clusteredContainer) return oF;
            for (const FF of oF) FF._resyncLightSource(this);
            return oF
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(FF) {
          var jF = this;
          const pF = FF.push;
          FF.push = function() {
            for (var HF = arguments.length, oF = new Array(HF), vF = 0; vF < HF; vF++) oF[vF] = arguments[vF];
            const WF = pF.apply(FF, oF);
            return jF._resyncMeshes(), WF
          };
          const HF = FF.splice;
          FF.splice = (jF, pF) => {
            const oF = HF.call(FF, jF, pF ?? FF.length);
            return this._resyncMeshes(), oF
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const FF of this.TE().meshes) FF._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const FF of this.TE().meshes) - 1 !== FF.lightSources.indexOf(this) && FF._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.TE().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let jF = 0;
          const pF = this.getTypeID();
          let HF = this.intensityMode;
          switch (HF === FF.INTENSITYMODE_AUTOMATIC && (HF = pF === FF.LIGHTTYPEID_DIRECTIONALLIGHT ? FF.INTENSITYMODE_ILLUMINANCE : FF.INTENSITYMODE_LUMINOUSINTENSITY), pF) {
            case FF.LIGHTTYPEID_POINTLIGHT:
            case FF.LIGHTTYPEID_SPOTLIGHT:
              switch (HF) {
                case FF.INTENSITYMODE_LUMINOUSPOWER:
                  jF = 1 / (4 * Math.PI);
                  break;
                case FF.INTENSITYMODE_LUMINOUSINTENSITY:
                  jF = 1;
                  break;
                case FF.INTENSITYMODE_LUMINANCE:
                  jF = this.radius * this.radius
              }
              break;
            case FF.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (HF) {
                case FF.INTENSITYMODE_ILLUMINANCE:
                  jF = 1;
                  break;
                case FF.INTENSITYMODE_LUMINANCE: {
                  let FF = this.radius;
                  FF = Math.max(FF, .001);
                  jF = 2 * Math.PI * (1 - Math.cos(FF));
                  break
                }
              }
              break;
            case FF.LIGHTTYPEID_HEMISPHERICLIGHT:
            case FF.LIGHTTYPEID_RECT_AREALIGHT:
              jF = 1
          }
          return jF
        }
        _reorderLightsInScene() {
          const FF = this.TE();
          0 != this._renderPriority && (FF.requireLightSorting = !0), this.TE().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, jF = new WeakMap, (() => {
        const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(YF[Symbol.metadata] ?? null) : void 0;
        pF = [(0, oF.h)()], gF = [(0, oF.h)()], iF = [(0, oF.I)()], lF = [(0, oF.I)()], sF = [(0, oF.I)()], ZF = [(0, oF.I)()], yF = [(0, oF.I)()], JF = [(0, oF.I)()], RF = [(0, oF.d)("_reorderLightsInScene")], DF = [(0, oF.I)("shadowEnabled")], hF = [(0, oF.I)("excludeWithLayerMask")], bF = [(0, oF.I)("includeOnlyWithLayerMask")], OF = [(0, oF.I)("lightmapMode")], (0, HF.i)(FF, null, sF, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: FF => "range" in FF,
            get: FF => FF.range
          },
          metadata: jF
        }, null, XF), (0, HF.i)(FF, null, ZF, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "intensityMode" in FF,
            get: FF => FF.intensityMode
          },
          metadata: jF
        }, null, XF), (0, HF.i)(FF, null, yF, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: FF => "radius" in FF,
            get: FF => FF.radius
          },
          metadata: jF
        }, null, XF), (0, HF.i)(FF, null, RF, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: FF => "renderPriority" in FF,
            get: FF => FF.renderPriority,
            set: (FF, jF) => {
              FF.renderPriority = jF
            }
          },
          metadata: jF
        }, EF, dF), (0, HF.i)(null, null, pF, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: FF => "diffuse" in FF,
            get: FF => FF.diffuse,
            set: (FF, jF) => {
              FF.diffuse = jF
            }
          },
          metadata: jF
        }, QF, mF), (0, HF.i)(null, null, gF, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: FF => "specular" in FF,
            get: FF => FF.specular,
            set: (FF, jF) => {
              FF.specular = jF
            }
          },
          metadata: jF
        }, IF, MF), (0, HF.i)(null, null, iF, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: FF => "falloffType" in FF,
            get: FF => FF.falloffType,
            set: (FF, jF) => {
              FF.falloffType = jF
            }
          },
          metadata: jF
        }, TF, LF), (0, HF.i)(null, null, lF, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "intensity" in FF,
            get: FF => FF.intensity,
            set: (FF, jF) => {
              FF.intensity = jF
            }
          },
          metadata: jF
        }, xF, fF), (0, HF.i)(null, null, JF, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: FF => "_renderPriority" in FF,
            get: FF => FF._renderPriority,
            set: (FF, jF) => {
              FF._renderPriority = jF
            }
          },
          metadata: jF
        }, aF, VF), (0, HF.i)(null, null, DF, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "_shadowEnabled" in FF,
            get: FF => FF._shadowEnabled,
            set: (FF, jF) => {
              FF._shadowEnabled = jF
            }
          },
          metadata: jF
        }, nF, BF), (0, HF.i)(null, null, hF, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: FF => "_excludeWithLayerMask" in FF,
            get: FF => FF._excludeWithLayerMask,
            set: (FF, jF) => {
              FF._excludeWithLayerMask = jF
            }
          },
          metadata: jF
        }, AF, UF), (0, HF.i)(null, null, bF, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: FF => "_includeOnlyWithLayerMask" in FF,
            get: FF => FF._includeOnlyWithLayerMask,
            set: (FF, jF) => {
              FF._includeOnlyWithLayerMask = jF
            }
          },
          metadata: jF
        }, eF, GF), (0, HF.i)(null, null, OF, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "_lightmapMode" in FF,
            get: FF => FF._lightmapMode,
            set: (FF, jF) => {
              FF._lightmapMode = jF
            }
          },
          metadata: jF
        }, SF, wF), jF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jF
        })
      })(), FF.FALLOFF_DEFAULT = CF.e.FALLOFF_DEFAULT, FF.FALLOFF_PHYSICAL = CF.e.FALLOFF_PHYSICAL, FF.FALLOFF_GLTF = CF.e.FALLOFF_GLTF, FF.FALLOFF_STANDARD = CF.e.FALLOFF_STANDARD, FF.LIGHTMAP_DEFAULT = CF.e.LIGHTMAP_DEFAULT, FF.LIGHTMAP_SPECULAR = CF.e.LIGHTMAP_SPECULAR, FF.LIGHTMAP_SHADOWSONLY = CF.e.LIGHTMAP_SHADOWSONLY, FF.INTENSITYMODE_AUTOMATIC = CF.e.INTENSITYMODE_AUTOMATIC, FF.INTENSITYMODE_LUMINOUSPOWER = CF.e.INTENSITYMODE_LUMINOUSPOWER, FF.INTENSITYMODE_LUMINOUSINTENSITY = CF.e.INTENSITYMODE_LUMINOUSINTENSITY, FF.INTENSITYMODE_ILLUMINANCE = CF.e.INTENSITYMODE_ILLUMINANCE, FF.INTENSITYMODE_LUMINANCE = CF.e.INTENSITYMODE_LUMINANCE, FF.LIGHTTYPEID_POINTLIGHT = CF.e.LIGHTTYPEID_POINTLIGHT, FF.LIGHTTYPEID_DIRECTIONALLIGHT = CF.e.LIGHTTYPEID_DIRECTIONALLIGHT, FF.LIGHTTYPEID_SPOTLIGHT = CF.e.LIGHTTYPEID_SPOTLIGHT, FF.LIGHTTYPEID_HEMISPHERICLIGHT = CF.e.LIGHTTYPEID_HEMISPHERICLIGHT, FF.LIGHTTYPEID_RECT_AREALIGHT = CF.e.LIGHTTYPEID_RECT_AREALIGHT, FF
    })()
  },
  43015: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => qF
    });
    var HF = pF(42813),
      oF = pF(39410),
      vF = pF(42815),
      WF = pF(39429),
      tF = pF(39427),
      KF = pF(42697),
      zF = pF(42835);
    class CF {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new WF.d, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new WF.d, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let qF = (() => {
      var FF;
      let jF, pF, qF, gF, iF, lF = [],
        sF = [],
        ZF = [],
        yF = [],
        JF = [],
        RF = [],
        DF = [],
        hF = [],
        bF = [],
        OF = [];
      return FF = class {
        static AddNodeConstructor(FF, jF) {
          this._NodeConstructors[FF] = jF
        }
        static Construct(FF, jF, pF, HF) {
          const oF = this._NodeConstructors[FF];
          return oF ? oF(jF, pF, HF) : null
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
        BX() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(FF) {
          if (this._parentNode === FF) return;
          const jF = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const jF = this._parentNode._children.indexOf(this); - 1 !== jF && this._parentNode._children.splice(jF, 1), FF || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = FF, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), jF || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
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
              jF = FF.length - 1;
            FF[this._nodeDataStorage._sceneRootNodesIndex] = FF[jF], FF[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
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
          this._onDisposeObserver && this.aE.remove(this._onDisposeObserver), this._onDisposeObserver = this.aE.add(FF)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var FF;
          return (FF = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (FF._onEffectiveEnabledStateChangedObservable = new WF.d)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new CF, this.name = (0, HF.k)(this, lF, void 0), this.id = ((0, HF.k)(this, sF), (0, HF.k)(this, ZF, void 0)), this.uniqueId = ((0, HF.k)(this, yF), (0, HF.k)(this, JF, void 0)), this.state = ((0, HF.k)(this, RF), (0, HF.k)(this, DF, "")), this.metadata = ((0, HF.k)(this, hF), (0, HF.k)(this, bF, null)), this._internalMetadata = (0, HF.k)(this, OF), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new WF.d, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = oF.e.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.aE = new WF.d, this._onDisposeObserver = null, this._behaviors = new Array, this.name = FF, this.id = FF, this._scene = jF || tF.e.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), pF && this._addToSceneRootNodes()
        }
        TE() {
          return this._scene
        }
        Gl() {
          return this._scene.Gl()
        }
        addBehavior(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(FF) || (FF.init(), this._scene.isLoading && !jF ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(FF) && FF.attach(this)
          })) : FF.attach(this), this._behaviors.push(FF)), this
        }
        removeBehavior(FF) {
          const jF = this._behaviors.indexOf(FF);
          return -1 === jF || (this._behaviors.splice(jF, 1), FF.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(FF) {
          for (const jF of this._behaviors)
            if (jF.name === FF) return jF;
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
        AHF(FF) {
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
            jF = FF ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const pF of this._children) pF._syncParentEnabledState();
          if (FF) {
            const FF = this.isEnabled();
            FF !== jF && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(FF)
          }
        }
        gR(FF) {
          if (this._nodeDataStorage._isEnabled === FF) return;
          const jF = this._hasEffectiveEnabledStateObservers(),
            pF = jF ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = FF, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(FF), jF) {
            const FF = this.isEnabled();
            FF !== pF && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(FF)
          }
        }
        isDescendantOf(FF) {
          return !!this.parent && (this.parent === FF || this.parent.isDescendantOf(FF))
        }
        _getDescendants(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            pF = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let HF = 0; HF < this._children.length; HF++) {
              const oF = this._children[HF];
              pF && !pF(oF) || FF.push(oF), jF || oF._getDescendants(FF, !1, pF)
            }
        }
        getDescendants(FF, jF) {
          const pF = [];
          return this._getDescendants(pF, FF, jF), pF
        }
        getChildMeshes(FF, jF) {
          const pF = [];
          return this._getDescendants(pF, FF, (FF => (!jF || jF(FF)) && void 0 !== FF.cullingStrategy)), pF
        }
        getChildren(FF) {
          let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(jF, FF)
        }
        _setReady(FF) {
          FF !== this._nodeDataStorage._isReady && (FF ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(FF) {
          for (let jF = 0; jF < this.animations.length; jF++) {
            const pF = this.animations[jF];
            if (pF.name === FF) return pF
          }
          return null
        }
        createAnimationRange(jF, pF, HF) {
          if (!this._ranges[jF]) {
            this._ranges[jF] = FF._AnimationRangeFactory(jF, pF, HF);
            for (let FF = 0, oF = this.animations.length; FF < oF; FF++) this.animations[FF] && this.animations[FF].createRange(jF, pF, HF)
          }
        }
        deleteAnimationRange(FF) {
          let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let pF = 0, HF = this.animations.length; pF < HF; pF++) this.animations[pF] && this.animations[pF].deleteRange(FF, jF);
          this._ranges[FF] = null
        }
        getAnimationRange(FF) {
          return this._ranges[FF] || null
        }
        clone(jF, pF, HF) {
          const oF = zF.b.Clone((() => new FF(jF, this.TE())), this);
          if (pF && (oF.parent = pF), !HF) {
            const FF = this.getDescendants(!0);
            for (let pF = 0; pF < FF.length; pF++) {
              const HF = FF[pF];
              HF.clone(jF + "." + HF.name, oF)
            }
          }
          return oF
        }
        getAnimationRanges() {
          const FF = [];
          let jF;
          for (jF in this._ranges) FF.push(this._ranges[jF]);
          return FF
        }
        beginAnimation(FF, jF, pF, HF) {
          const oF = this.getAnimationRange(FF);
          return oF ? this._scene.beginAnimation(this, oF.from, oF.to, jF, pF, HF) : null
        }
        serializeAnimationRanges() {
          const FF = [];
          for (const jF in this._ranges) {
            const pF = this._ranges[jF];
            if (!pF) continue;
            const HF = {};
            HF.name = jF, HF.from = pF.from, HF.to = pF.to, FF.push(HF)
          }
          return FF
        }
        computeWorldMatrix(FF) {
          return this._worldMatrix || (this._worldMatrix = oF.e.Identity()), this._worldMatrix
        }
        dispose(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !FF) {
            const pF = this.getDescendants(!0);
            for (const HF of pF) HF.dispose(FF, jF)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.aE.notifyObservers(this), this.aE.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const pF of this._behaviors) pF.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(FF, jF, pF) {
          if (jF.TZ)
            for (let HF = 0; HF < jF.TZ.length; HF++) {
              const pF = jF.TZ[HF];
              FF.createAnimationRange(pF.name, pF.from, pF.to)
            }
        }
        getHierarchyBoundingVectors() {
          let FF, jF, pF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.TE().incrementRenderId(), this.computeWorldMatrix(!0);
          const vF = this;
          if (vF.KU && vF.hY) {
            const pF = vF.KU();
            FF = pF.boundingBox.minimumWorld.clone(), jF = pF.boundingBox.maximumWorld.clone()
          } else FF = new oF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), jF = new oF.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (pF) {
            const pF = this.getDescendants(!1);
            for (const vF of pF) {
              const pF = vF;
              if (pF.computeWorldMatrix(!0), HF && !HF(pF)) continue;
              if (!pF.KU || 0 === pF.getTotalVertices()) continue;
              const WF = pF.KU().boundingBox,
                tF = WF.minimumWorld,
                KF = WF.maximumWorld;
              oF.q.CheckExtends(tF, FF, jF), oF.q.CheckExtends(KF, FF, jF)
            }
          }
          return {
            min: FF,
            max: jF
          }
        }
      }, (() => {
        const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [(0, vF.I)()], pF = [(0, vF.I)()], qF = [(0, vF.I)()], gF = [(0, vF.I)()], iF = [(0, vF.I)()], (0, HF.i)(null, null, jF, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: FF => "name" in FF,
            get: FF => FF.name,
            set: (FF, jF) => {
              FF.name = jF
            }
          },
          metadata: oF
        }, lF, sF), (0, HF.i)(null, null, pF, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: FF => "id" in FF,
            get: FF => FF.id,
            set: (FF, jF) => {
              FF.id = jF
            }
          },
          metadata: oF
        }, ZF, yF), (0, HF.i)(null, null, qF, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: FF => "uniqueId" in FF,
            get: FF => FF.uniqueId,
            set: (FF, jF) => {
              FF.uniqueId = jF
            }
          },
          metadata: oF
        }, JF, RF), (0, HF.i)(null, null, gF, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: FF => "state" in FF,
            get: FF => FF.state,
            set: (FF, jF) => {
              FF.state = jF
            }
          },
          metadata: oF
        }, DF, hF), (0, HF.i)(null, null, iF, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: FF => "metadata" in FF,
            get: FF => FF.metadata,
            set: (FF, jF) => {
              FF.metadata = jF
            }
          },
          metadata: oF
        }, bF, OF), oF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: oF
        })
      })(), FF._AnimationRangeFactory = (FF, jF, pF) => {
        throw (0, KF.l)("AnimationRange")
      }, FF._NodeConstructors = {}, FF
    })()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);