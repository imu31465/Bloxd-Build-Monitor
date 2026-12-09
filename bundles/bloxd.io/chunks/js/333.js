export const id = 333;
export const ids = [333];
export const modules = {
  45084: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Tt
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(41225),
      bt = ht(41329),
      Ut = ht(45047),
      Gt = ht(44968),
      et = ht(41278),
      kt = ht(45031),
      mt = ht(44854);
    let Tt = (() => {
      var tt, pt;
      let ht, Tt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt = Ut.c,
        Mt = [],
        Ct = [],
        jt = [],
        lt = [],
        Xt = [],
        st = [],
        dt = [],
        Wt = [],
        ut = [],
        Pt = [],
        gt = [],
        Ft = [],
        nt = [],
        vt = [],
        Zt = [],
        yt = [],
        Nt = [],
        wt = [],
        xt = [],
        Ht = [],
        Vt = [];
      return tt = class extends Dt {
        get range() {
          return this._range
        }
        set range(tt) {
          this._range = tt, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(tt) {
          this._intensityMode = tt, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(tt) {
          this._radius = tt, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, Lt.c)(this, pt, "f")
        }
        set renderPriority(tt) {
          (0, Lt.e)(this, pt, tt, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(tt) {
          this._shadowEnabled !== tt && (this._shadowEnabled = tt, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(tt) {
          this._includedOnlyMeshes = tt, this._hookArrayForIncludedOnly(tt)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(tt) {
          this._excludedMeshes = tt, this._hookArrayForExcluded(tt)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(tt) {
          this._excludeWithLayerMask = tt, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(tt) {
          this._includeOnlyWithLayerMask = tt, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(tt) {
          this._lightmapMode !== tt && (this._lightmapMode = tt, this._markMeshesAsLightDirty())
        }
        getViewMatrix(tt) {
          return null
        }
        getProjectionMatrix(tt, pt) {
          return null
        }
        constructor(ht, Rt, At) {
          super(ht, Rt, !1), this.diffuse = ((0, Lt.l)(this, Mt), (0, Lt.l)(this, Ct, new bt.c(1, 1, 1))), this.specular = ((0, Lt.l)(this, jt), (0, Lt.l)(this, lt, new bt.c(1, 1, 1))), this.falloffType = ((0, Lt.l)(this, Xt), (0, Lt.l)(this, st, tt.FALLOFF_DEFAULT)), this.intensity = ((0, Lt.l)(this, dt), (0, Lt.l)(this, Wt, 1)), this._range = ((0, Lt.l)(this, ut), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = tt.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, Lt.l)(this, Pt, void 0), pt.set(this, ((0, Lt.l)(this, gt), (0, Lt.l)(this, Ft, 0))), this._shadowEnabled = ((0, Lt.l)(this, nt), (0, Lt.l)(this, vt, !0)), this._includedOnlyMeshes = (0, Lt.l)(this, Zt), this._excludeWithLayerMask = (0, Lt.l)(this, yt, 0), this._includeOnlyWithLayerMask = ((0, Lt.l)(this, Nt), (0, Lt.l)(this, wt, 0)), this._lightmapMode = ((0, Lt.l)(this, xt), (0, Lt.l)(this, Ht, 0)), this._shadowGenerators = ((0, Lt.l)(this, Vt), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, At || this.bJ().addLight(this), this._uniformBuffer = new Gt.e(this.bJ().Vr(), void 0, void 0, ht), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], At || this._resyncMeshes()
        }
        transferTexturesToEffect(tt, pt) {
          return this
        }
        _bindLight(tt, pt, ht, Lt) {
          let Rt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const At = tt.toString();
          let Ut = !1;
          if (this._uniformBuffer.bindToEffect(ht, "Light" + At), this._renderId !== pt.getRenderId() || this._lastUseSpecular !== Lt || !this._uniformBuffer.useUbo) {
            this._renderId = pt.getRenderId(), this._lastUseSpecular = Lt;
            const tt = this.getScaledIntensity();
            this.transferToEffect(ht, At), this.diffuse.scaleToRef(tt, bt.h.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", bt.h.Color3[0], this.range, At), Lt && (this.specular.scaleToRef(tt, bt.h.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", bt.h.Color3[1], this.radius, At)), Ut = !0
          }
          if (this.transferTexturesToEffect(ht, At), pt.shadowsEnabled && this.shadowEnabled && Rt) {
            const tt = this.getShadowGenerator(pt.activeCamera) ?? this.getShadowGenerator();
            tt && (tt.bindShadowLight(At, ht), Ut = !0)
          }
          Ut ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(tt) {
          let pt = "Name: " + this.name;
          if (pt += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let ht = 0; ht < this.animations.length; ht++) pt += ", animation[0]: " + this.animations[ht].toString(tt);
          return pt
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.mF() || this._resyncMeshes()
        }
        RD(tt) {
          super.RD(tt), this._resyncMeshes()
        }
        getShadowGenerator() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(tt) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return At.s.Zero()
        }
        canAffectMesh(tt) {
          return !tt || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(tt)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(tt)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & tt.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & tt.layerMask)))
        }
        dispose(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const tt = this._shadowGenerators.values();
            for (let pt = tt.next(); !0 !== pt.done; pt = tt.next()) {
              pt.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.bJ().stopAnimation(this), this._parentContainer) {
            const tt = this._parentContainer.lights.indexOf(this);
            tt > -1 && this._parentContainer.lights.splice(tt, 1), this._parentContainer = null
          }
          for (const ht of this.bJ().meshes) ht._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.bJ().removeLight(this), super.dispose(tt, pt)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(pt) {
          let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Lt = tt.GetConstructorFromName(this.getTypeID(), pt, this.bJ());
          if (!Lt) return null;
          const Rt = mt.d.Clone(Lt, this);
          return pt && (Rt.name = pt), ht && (Rt.parent = ht), Rt.RD(this.isEnabled()), this.onClonedObservable.notifyObservers(Rt), Rt
        }
        serialize() {
          const tt = mt.d.Serialize(this);
          if (tt.uniqueId = this.uniqueId, tt.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(tt), this.excludedMeshes.length > 0) {
            tt.excludedMeshesIds = [];
            for (const pt of this.excludedMeshes) tt.excludedMeshesIds.push(pt.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            tt.includedOnlyMeshesIds = [];
            for (const pt of this.includedOnlyMeshes) tt.includedOnlyMeshesIds.push(pt.id)
          }
          return mt.d.AppendSerializedAnimations(this, tt), tt.CK = this.serializeAnimationRanges(), tt.isEnabled = this.isEnabled(), tt
        }
        static GetConstructorFromName(tt, pt, ht) {
          const Lt = Ut.c.Construct("Light_Type_" + tt, pt, ht);
          return Lt || null
        }
        static Parse(pt, ht) {
          let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Rt = tt.GetConstructorFromName(pt.type, pt.name, ht);
          if (!Rt) return null;
          const At = mt.d.Parse(Rt, pt, ht, Lt);
          if (pt.excludedMeshesIds && (At._excludedMeshesIds = pt.excludedMeshesIds), pt.includedOnlyMeshesIds && (At._includedOnlyMeshesIds = pt.includedOnlyMeshesIds), void 0 !== pt.parentId && (At._waitingParentId = pt.parentId), void 0 !== pt.parentInstanceIndex && (At._waitingParentInstanceIndex = pt.parentInstanceIndex), void 0 !== pt.falloffType && (At.falloffType = pt.falloffType), void 0 !== pt.lightmapMode && (At.lightmapMode = pt.lightmapMode), pt.animations) {
            for (let tt = 0; tt < pt.animations.length; tt++) {
              const ht = pt.animations[tt],
                Lt = (0, et.d)("BABYLON.Animation");
              Lt && At.animations.push(Lt.Parse(ht))
            }
            Ut.c.ParseAnimationRanges(At, pt, ht)
          }
          return pt.autoAnimate && ht.beginAnimation(At, pt.autoAnimateFrom, pt.autoAnimateTo, pt.autoAnimateLoop, pt.autoAnimateSpeed || 1), void 0 !== pt.isEnabled && At.RD(pt.isEnabled), At._onParsed(pt, ht, Lt), At
        }
        _onParsed(tt, pt) {}
        _hookArrayForExcluded(tt) {
          var pt = this;
          const ht = tt.push;
          tt.push = function() {
            for (var Lt = arguments.length, Rt = new Array(Lt), At = 0; At < Lt; At++) Rt[At] = arguments[At];
            const bt = ht.apply(tt, Rt);
            if (pt._clusteredContainer) return bt;
            for (const tt of Rt) tt._resyncLightSource(pt);
            return bt
          };
          const Lt = tt.splice;
          tt.splice = (pt, ht) => {
            const Rt = Lt.call(tt, pt, ht ?? tt.length);
            if (this._clusteredContainer) return Rt;
            for (const tt of Rt) tt._resyncLightSource(this);
            return Rt
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(tt) {
          var pt = this;
          const ht = tt.push;
          tt.push = function() {
            for (var Lt = arguments.length, Rt = new Array(Lt), At = 0; At < Lt; At++) Rt[At] = arguments[At];
            const bt = ht.apply(tt, Rt);
            return pt._resyncMeshes(), bt
          };
          const Lt = tt.splice;
          tt.splice = (pt, ht) => {
            const Rt = Lt.call(tt, pt, ht ?? tt.length);
            return this._resyncMeshes(), Rt
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const tt of this.bJ().meshes) tt._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const tt of this.bJ().meshes) - 1 !== tt.lightSources.indexOf(this) && tt._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.bJ().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let pt = 0;
          const ht = this.getTypeID();
          let Lt = this.intensityMode;
          switch (Lt === tt.INTENSITYMODE_AUTOMATIC && (Lt = ht === tt.LIGHTTYPEID_DIRECTIONALLIGHT ? tt.INTENSITYMODE_ILLUMINANCE : tt.INTENSITYMODE_LUMINOUSINTENSITY), ht) {
            case tt.LIGHTTYPEID_POINTLIGHT:
            case tt.LIGHTTYPEID_SPOTLIGHT:
              switch (Lt) {
                case tt.INTENSITYMODE_LUMINOUSPOWER:
                  pt = 1 / (4 * Math.PI);
                  break;
                case tt.INTENSITYMODE_LUMINOUSINTENSITY:
                  pt = 1;
                  break;
                case tt.INTENSITYMODE_LUMINANCE:
                  pt = this.radius * this.radius
              }
              break;
            case tt.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (Lt) {
                case tt.INTENSITYMODE_ILLUMINANCE:
                  pt = 1;
                  break;
                case tt.INTENSITYMODE_LUMINANCE: {
                  let tt = this.radius;
                  tt = Math.max(tt, .001);
                  pt = 2 * Math.PI * (1 - Math.cos(tt));
                  break
                }
              }
              break;
            case tt.LIGHTTYPEID_HEMISPHERICLIGHT:
            case tt.LIGHTTYPEID_RECT_AREALIGHT:
              pt = 1
          }
          return pt
        }
        _reorderLightsInScene() {
          const tt = this.bJ();
          0 != this._renderPriority && (tt.requireLightSorting = !0), this.bJ().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, pt = new WeakMap, (() => {
        const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Dt[Symbol.metadata] ?? null) : void 0;
        ht = [(0, Rt.m)()], Tt = [(0, Rt.m)()], Ot = [(0, Rt.I)()], rt = [(0, Rt.I)()], ft = [(0, Rt.I)()], Kt = [(0, Rt.I)()], it = [(0, Rt.I)()], qt = [(0, Rt.I)()], ot = [(0, Rt.g)("_reorderLightsInScene")], It = [(0, Rt.I)("shadowEnabled")], Qt = [(0, Rt.I)("excludeWithLayerMask")], Yt = [(0, Rt.I)("includeOnlyWithLayerMask")], Bt = [(0, Rt.I)("lightmapMode")], (0, Lt.h)(tt, null, ft, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: tt => "range" in tt,
            get: tt => tt.range
          },
          metadata: pt
        }, null, Mt), (0, Lt.h)(tt, null, Kt, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "intensityMode" in tt,
            get: tt => tt.intensityMode
          },
          metadata: pt
        }, null, Mt), (0, Lt.h)(tt, null, it, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: tt => "radius" in tt,
            get: tt => tt.radius
          },
          metadata: pt
        }, null, Mt), (0, Lt.h)(tt, null, ot, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: tt => "renderPriority" in tt,
            get: tt => tt.renderPriority,
            set: (tt, pt) => {
              tt.renderPriority = pt
            }
          },
          metadata: pt
        }, Ft, nt), (0, Lt.h)(null, null, ht, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: tt => "diffuse" in tt,
            get: tt => tt.diffuse,
            set: (tt, pt) => {
              tt.diffuse = pt
            }
          },
          metadata: pt
        }, Ct, jt), (0, Lt.h)(null, null, Tt, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: tt => "specular" in tt,
            get: tt => tt.specular,
            set: (tt, pt) => {
              tt.specular = pt
            }
          },
          metadata: pt
        }, lt, Xt), (0, Lt.h)(null, null, Ot, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: tt => "falloffType" in tt,
            get: tt => tt.falloffType,
            set: (tt, pt) => {
              tt.falloffType = pt
            }
          },
          metadata: pt
        }, st, dt), (0, Lt.h)(null, null, rt, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "intensity" in tt,
            get: tt => tt.intensity,
            set: (tt, pt) => {
              tt.intensity = pt
            }
          },
          metadata: pt
        }, Wt, ut), (0, Lt.h)(null, null, qt, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: tt => "_renderPriority" in tt,
            get: tt => tt._renderPriority,
            set: (tt, pt) => {
              tt._renderPriority = pt
            }
          },
          metadata: pt
        }, Pt, gt), (0, Lt.h)(null, null, It, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "_shadowEnabled" in tt,
            get: tt => tt._shadowEnabled,
            set: (tt, pt) => {
              tt._shadowEnabled = pt
            }
          },
          metadata: pt
        }, vt, Zt), (0, Lt.h)(null, null, Qt, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: tt => "_excludeWithLayerMask" in tt,
            get: tt => tt._excludeWithLayerMask,
            set: (tt, pt) => {
              tt._excludeWithLayerMask = pt
            }
          },
          metadata: pt
        }, yt, Nt), (0, Lt.h)(null, null, Yt, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: tt => "_includeOnlyWithLayerMask" in tt,
            get: tt => tt._includeOnlyWithLayerMask,
            set: (tt, pt) => {
              tt._includeOnlyWithLayerMask = pt
            }
          },
          metadata: pt
        }, wt, xt), (0, Lt.h)(null, null, Bt, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "_lightmapMode" in tt,
            get: tt => tt._lightmapMode,
            set: (tt, pt) => {
              tt._lightmapMode = pt
            }
          },
          metadata: pt
        }, Ht, Vt), pt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pt
        })
      })(), tt.FALLOFF_DEFAULT = kt.b.FALLOFF_DEFAULT, tt.FALLOFF_PHYSICAL = kt.b.FALLOFF_PHYSICAL, tt.FALLOFF_GLTF = kt.b.FALLOFF_GLTF, tt.FALLOFF_STANDARD = kt.b.FALLOFF_STANDARD, tt.LIGHTMAP_DEFAULT = kt.b.LIGHTMAP_DEFAULT, tt.LIGHTMAP_SPECULAR = kt.b.LIGHTMAP_SPECULAR, tt.LIGHTMAP_SHADOWSONLY = kt.b.LIGHTMAP_SHADOWSONLY, tt.INTENSITYMODE_AUTOMATIC = kt.b.INTENSITYMODE_AUTOMATIC, tt.INTENSITYMODE_LUMINOUSPOWER = kt.b.INTENSITYMODE_LUMINOUSPOWER, tt.INTENSITYMODE_LUMINOUSINTENSITY = kt.b.INTENSITYMODE_LUMINOUSINTENSITY, tt.INTENSITYMODE_ILLUMINANCE = kt.b.INTENSITYMODE_ILLUMINANCE, tt.INTENSITYMODE_LUMINANCE = kt.b.INTENSITYMODE_LUMINANCE, tt.LIGHTTYPEID_POINTLIGHT = kt.b.LIGHTTYPEID_POINTLIGHT, tt.LIGHTTYPEID_DIRECTIONALLIGHT = kt.b.LIGHTTYPEID_DIRECTIONALLIGHT, tt.LIGHTTYPEID_SPOTLIGHT = kt.b.LIGHTTYPEID_SPOTLIGHT, tt.LIGHTTYPEID_HEMISPHERICLIGHT = kt.b.LIGHTTYPEID_HEMISPHERICLIGHT, tt.LIGHTTYPEID_RECT_AREALIGHT = kt.b.LIGHTTYPEID_RECT_AREALIGHT, tt
    })()
  },
  45047: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => mt
    });
    var Lt = ht(44827),
      Rt = ht(41225),
      At = ht(44835),
      bt = ht(41258),
      Ut = ht(41251),
      Gt = ht(44716),
      et = ht(44854);
    class kt {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new bt.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new bt.c, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let mt = (() => {
      var tt;
      let pt, ht, mt, Tt, Ot, rt = [],
        ft = [],
        Kt = [],
        it = [],
        qt = [],
        ot = [],
        It = [],
        Qt = [],
        Yt = [],
        Bt = [];
      return tt = class {
        static AddNodeConstructor(tt, pt) {
          this._NodeConstructors[tt] = pt
        }
        static Construct(tt, pt, ht, Lt) {
          const Rt = this._NodeConstructors[tt];
          return Rt ? Rt(pt, ht, Lt) : null
        }
        set accessibilityTag(tt) {
          this._accessibilityTag = tt, this.onAccessibilityTagChangedObservable.notifyObservers(tt)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(tt) {
          this._nodeDataStorage._doNotSerialize = tt
        }
        mF() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(tt) {
          if (this._parentNode === tt) return;
          const pt = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const pt = this._parentNode._children.indexOf(this); - 1 !== pt && this._parentNode._children.splice(pt, 1), tt || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = tt, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), pt || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(tt) {
          this._nodeDataStorage._inheritVisibility = tt
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(tt) {
          this._nodeDataStorage._isVisible = tt
        }
        _serializeAsParent(tt) {
          tt.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const tt = this._scene.rootNodes,
              pt = tt.length - 1;
            tt[this._nodeDataStorage._sceneRootNodesIndex] = tt[pt], tt[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(tt) {
          this._animationPropertiesOverride = tt
        }
        getClassName() {
          return "Node"
        }
        set onDispose(tt) {
          this._onDisposeObserver && this.iJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.iJ.add(tt)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var tt;
          return (tt = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (tt._onEffectiveEnabledStateChangedObservable = new bt.c)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new kt, this.name = (0, Lt.l)(this, rt, void 0), this.id = ((0, Lt.l)(this, ft), (0, Lt.l)(this, Kt, void 0)), this.uniqueId = ((0, Lt.l)(this, it), (0, Lt.l)(this, qt, void 0)), this.state = ((0, Lt.l)(this, ot), (0, Lt.l)(this, It, "")), this.metadata = ((0, Lt.l)(this, Qt), (0, Lt.l)(this, Yt, null)), this._internalMetadata = (0, Lt.l)(this, Bt), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new bt.c, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = Rt.c.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.iJ = new bt.c, this._onDisposeObserver = null, this._behaviors = new Array, this.name = tt, this.id = tt, this._scene = pt || Ut.d.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), ht && this._addToSceneRootNodes()
        }
        bJ() {
          return this._scene
        }
        Vr() {
          return this._scene.Vr()
        }
        addBehavior(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(tt) || (tt.init(), this._scene.isLoading && !pt ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(tt) && tt.attach(this)
          })) : tt.attach(this), this._behaviors.push(tt)), this
        }
        removeBehavior(tt) {
          const pt = this._behaviors.indexOf(tt);
          return -1 === pt || (this._behaviors.splice(pt, 1), tt.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(tt) {
          for (const pt of this._behaviors)
            if (pt.name === tt) return pt;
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
        updateCache(tt) {
          !tt && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(tt) {
          return this.parent ? this.parent._getActionManagerForTrigger(tt, !1) : null
        }
        _updateCache(tt) {}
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
        TAt(tt) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const tt = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!tt && tt.hasObservers()
        }
        _syncParentEnabledState() {
          const tt = this._hasEffectiveEnabledStateObservers(),
            pt = tt ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const ht of this._children) ht._syncParentEnabledState();
          if (tt) {
            const tt = this.isEnabled();
            tt !== pt && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(tt)
          }
        }
        RD(tt) {
          if (this._nodeDataStorage._isEnabled === tt) return;
          const pt = this._hasEffectiveEnabledStateObservers(),
            ht = pt ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = tt, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(tt), pt) {
            const tt = this.isEnabled();
            tt !== ht && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(tt)
          }
        }
        isDescendantOf(tt) {
          return !!this.parent && (this.parent === tt || this.parent.isDescendantOf(tt))
        }
        _getDescendants(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ht = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let Lt = 0; Lt < this._children.length; Lt++) {
              const Rt = this._children[Lt];
              ht && !ht(Rt) || tt.push(Rt), pt || Rt._getDescendants(tt, !1, ht)
            }
        }
        getDescendants(tt, pt) {
          const ht = [];
          return this._getDescendants(ht, tt, pt), ht
        }
        getChildMeshes(tt, pt) {
          const ht = [];
          return this._getDescendants(ht, tt, (tt => (!pt || pt(tt)) && void 0 !== tt.cullingStrategy)), ht
        }
        getChildren(tt) {
          let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(pt, tt)
        }
        _setReady(tt) {
          tt !== this._nodeDataStorage._isReady && (tt ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(tt) {
          for (let pt = 0; pt < this.animations.length; pt++) {
            const ht = this.animations[pt];
            if (ht.name === tt) return ht
          }
          return null
        }
        createAnimationRange(pt, ht, Lt) {
          if (!this._ranges[pt]) {
            this._ranges[pt] = tt._AnimationRangeFactory(pt, ht, Lt);
            for (let tt = 0, Rt = this.animations.length; tt < Rt; tt++) this.animations[tt] && this.animations[tt].createRange(pt, ht, Lt)
          }
        }
        deleteAnimationRange(tt) {
          let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let ht = 0, Lt = this.animations.length; ht < Lt; ht++) this.animations[ht] && this.animations[ht].deleteRange(tt, pt);
          this._ranges[tt] = null
        }
        getAnimationRange(tt) {
          return this._ranges[tt] || null
        }
        clone(pt, ht, Lt) {
          const Rt = et.d.Clone((() => new tt(pt, this.bJ())), this);
          if (ht && (Rt.parent = ht), !Lt) {
            const tt = this.getDescendants(!0);
            for (let ht = 0; ht < tt.length; ht++) {
              const Lt = tt[ht];
              Lt.clone(pt + "." + Lt.name, Rt)
            }
          }
          return Rt
        }
        getAnimationRanges() {
          const tt = [];
          let pt;
          for (pt in this._ranges) tt.push(this._ranges[pt]);
          return tt
        }
        beginAnimation(tt, pt, ht, Lt) {
          const Rt = this.getAnimationRange(tt);
          return Rt ? this._scene.beginAnimation(this, Rt.from, Rt.to, pt, ht, Lt) : null
        }
        serializeAnimationRanges() {
          const tt = [];
          for (const pt in this._ranges) {
            const ht = this._ranges[pt];
            if (!ht) continue;
            const Lt = {};
            Lt.name = pt, Lt.from = ht.from, Lt.to = ht.to, tt.push(Lt)
          }
          return tt
        }
        computeWorldMatrix(tt) {
          return this._worldMatrix || (this._worldMatrix = Rt.c.Identity()), this._worldMatrix
        }
        dispose(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !tt) {
            const ht = this.getDescendants(!0);
            for (const Lt of ht) Lt.dispose(tt, pt)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.iJ.notifyObservers(this), this.iJ.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const ht of this._behaviors) ht.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(tt, pt, ht) {
          if (pt.CK)
            for (let Lt = 0; Lt < pt.CK.length; Lt++) {
              const ht = pt.CK[Lt];
              tt.createAnimationRange(ht.name, ht.from, ht.to)
            }
        }
        getHierarchyBoundingVectors() {
          let tt, pt, ht = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.bJ().incrementRenderId(), this.computeWorldMatrix(!0);
          const At = this;
          if (At.I6 && At.FX) {
            const ht = At.I6();
            tt = ht.boundingBox.minimumWorld.clone(), pt = ht.boundingBox.maximumWorld.clone()
          } else tt = new Rt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), pt = new Rt.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (ht) {
            const ht = this.getDescendants(!1);
            for (const At of ht) {
              const ht = At;
              if (ht.computeWorldMatrix(!0), Lt && !Lt(ht)) continue;
              if (!ht.I6 || 0 === ht.getTotalVertices()) continue;
              const bt = ht.I6().boundingBox,
                Ut = bt.minimumWorld,
                Gt = bt.maximumWorld;
              Rt.s.CheckExtends(Ut, tt, pt), Rt.s.CheckExtends(Gt, tt, pt)
            }
          }
          return {
            min: tt,
            max: pt
          }
        }
      }, (() => {
        const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [(0, At.I)()], ht = [(0, At.I)()], mt = [(0, At.I)()], Tt = [(0, At.I)()], Ot = [(0, At.I)()], (0, Lt.h)(null, null, pt, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: tt => "name" in tt,
            get: tt => tt.name,
            set: (tt, pt) => {
              tt.name = pt
            }
          },
          metadata: Rt
        }, rt, ft), (0, Lt.h)(null, null, ht, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: tt => "id" in tt,
            get: tt => tt.id,
            set: (tt, pt) => {
              tt.id = pt
            }
          },
          metadata: Rt
        }, Kt, it), (0, Lt.h)(null, null, mt, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: tt => "uniqueId" in tt,
            get: tt => tt.uniqueId,
            set: (tt, pt) => {
              tt.uniqueId = pt
            }
          },
          metadata: Rt
        }, qt, ot), (0, Lt.h)(null, null, Tt, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: tt => "state" in tt,
            get: tt => tt.state,
            set: (tt, pt) => {
              tt.state = pt
            }
          },
          metadata: Rt
        }, It, Qt), (0, Lt.h)(null, null, Ot, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: tt => "metadata" in tt,
            get: tt => tt.metadata,
            set: (tt, pt) => {
              tt.metadata = pt
            }
          },
          metadata: Rt
        }, Yt, Bt), Rt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Rt
        })
      })(), tt._AnimationRangeFactory = (tt, pt, ht) => {
        throw (0, Gt.k)("AnimationRange")
      }, tt._NodeConstructors = {}, tt
    })()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);