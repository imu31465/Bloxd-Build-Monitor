export const id = 333;
export const ids = [333];
export const modules = {
  44772: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ps
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(41092),
      Es = Gs(41193),
      Ks = Gs(44736),
      bs = Gs(44646),
      os = Gs(41135),
      Zs = Gs(44713),
      Us = Gs(44535);
    let Ps = (() => {
      var ss, ws;
      let Gs, Ps, xs, qs, ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys = Ks.b,
        Fs = [],
        zs = [],
        Os = [],
        Is = [],
        es = [],
        Bs = [],
        Hs = [],
        Ts = [],
        hs = [],
        Ss = [],
        ts = [],
        Rs = [],
        Ws = [],
        Vs = [],
        Ls = [],
        ps = [],
        vs = [],
        Ys = [],
        as = [],
        fs = [],
        Ns = [];
      return ss = class extends ys {
        get range() {
          return this._range
        }
        set range(ss) {
          this._range = ss, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(ss) {
          this._intensityMode = ss, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(ss) {
          this._radius = ss, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, us.b)(this, ws, "f")
        }
        set renderPriority(ss) {
          (0, us.e)(this, ws, ss, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(ss) {
          this._shadowEnabled !== ss && (this._shadowEnabled = ss, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(ss) {
          this._includedOnlyMeshes = ss, this._hookArrayForIncludedOnly(ss)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(ss) {
          this._excludedMeshes = ss, this._hookArrayForExcluded(ss)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(ss) {
          this._excludeWithLayerMask = ss, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(ss) {
          this._includeOnlyWithLayerMask = ss, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(ss) {
          this._lightmapMode !== ss && (this._lightmapMode = ss, this._markMeshesAsLightDirty())
        }
        getViewMatrix(ss) {
          return null
        }
        getProjectionMatrix(ss, ws) {
          return null
        }
        constructor(Gs, ns, cs) {
          super(Gs, ns, !1), this.diffuse = ((0, us.g)(this, Fs), (0, us.g)(this, zs, new Es.d(1, 1, 1))), this.specular = ((0, us.g)(this, Os), (0, us.g)(this, Is, new Es.d(1, 1, 1))), this.falloffType = ((0, us.g)(this, es), (0, us.g)(this, Bs, ss.FALLOFF_DEFAULT)), this.intensity = ((0, us.g)(this, Hs), (0, us.g)(this, Ts, 1)), this._range = ((0, us.g)(this, hs), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = ss.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, us.g)(this, Ss, void 0), ws.set(this, ((0, us.g)(this, ts), (0, us.g)(this, Rs, 0))), this._shadowEnabled = ((0, us.g)(this, Ws), (0, us.g)(this, Vs, !0)), this._includedOnlyMeshes = (0, us.g)(this, Ls), this._excludeWithLayerMask = (0, us.g)(this, ps, 0), this._includeOnlyWithLayerMask = ((0, us.g)(this, vs), (0, us.g)(this, Ys, 0)), this._lightmapMode = ((0, us.g)(this, as), (0, us.g)(this, fs, 0)), this._shadowGenerators = ((0, us.g)(this, Ns), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, cs || this.RY().addLight(this), this._uniformBuffer = new bs.c(this.RY().NP(), void 0, void 0, Gs), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], cs || this._resyncMeshes()
        }
        transferTexturesToEffect(ss, ws) {
          return this
        }
        _bindLight(ss, ws, Gs, us) {
          let ns = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const cs = ss.toString();
          let Ks = !1;
          if (this._uniformBuffer.bindToEffect(Gs, "Light" + cs), this._renderId !== ws.getRenderId() || this._lastUseSpecular !== us || !this._uniformBuffer.useUbo) {
            this._renderId = ws.getRenderId(), this._lastUseSpecular = us;
            const ss = this.getScaledIntensity();
            this.transferToEffect(Gs, cs), this.diffuse.scaleToRef(ss, Es.m.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Es.m.Color3[0], this.range, cs), us && (this.specular.scaleToRef(ss, Es.m.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Es.m.Color3[1], this.radius, cs)), Ks = !0
          }
          if (this.transferTexturesToEffect(Gs, cs), ws.shadowsEnabled && this.shadowEnabled && ns) {
            const ss = this.getShadowGenerator(ws.activeCamera) ?? this.getShadowGenerator();
            ss && (ss.bindShadowLight(cs, Gs), Ks = !0)
          }
          Ks ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(ss) {
          let ws = "Name: " + this.name;
          if (ws += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let Gs = 0; Gs < this.animations.length; Gs++) ws += ", animation[0]: " + this.animations[Gs].toString(ss);
          return ws
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.IH() || this._resyncMeshes()
        }
        Rm(ss) {
          super.Rm(ss), this._resyncMeshes()
        }
        getShadowGenerator() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(ss) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return cs.o.Zero()
        }
        canAffectMesh(ss) {
          return !ss || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(ss)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(ss)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & ss.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & ss.layerMask)))
        }
        dispose(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const ss = this._shadowGenerators.values();
            for (let ws = ss.next(); !0 !== ws.done; ws = ss.next()) {
              ws.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.RY().stopAnimation(this), this._parentContainer) {
            const ss = this._parentContainer.lights.indexOf(this);
            ss > -1 && this._parentContainer.lights.splice(ss, 1), this._parentContainer = null
          }
          for (const Gs of this.RY().meshes) Gs._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.RY().removeLight(this), super.dispose(ss, ws)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(ws) {
          let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const us = ss.GetConstructorFromName(this.getTypeID(), ws, this.RY());
          if (!us) return null;
          const ns = Us.b.Clone(us, this);
          return ws && (ns.name = ws), Gs && (ns.parent = Gs), ns.Rm(this.isEnabled()), this.onClonedObservable.notifyObservers(ns), ns
        }
        serialize() {
          const ss = Us.b.Serialize(this);
          if (ss.uniqueId = this.uniqueId, ss.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(ss), this.excludedMeshes.length > 0) {
            ss.excludedMeshesIds = [];
            for (const ws of this.excludedMeshes) ss.excludedMeshesIds.push(ws.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            ss.includedOnlyMeshesIds = [];
            for (const ws of this.includedOnlyMeshes) ss.includedOnlyMeshesIds.push(ws.id)
          }
          return Us.b.AppendSerializedAnimations(this, ss), ss.Sq = this.serializeAnimationRanges(), ss.isEnabled = this.isEnabled(), ss
        }
        static GetConstructorFromName(ss, ws, Gs) {
          const us = Ks.b.Construct("Light_Type_" + ss, ws, Gs);
          return us || null
        }
        static Parse(ws, Gs) {
          let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const ns = ss.GetConstructorFromName(ws.type, ws.name, Gs);
          if (!ns) return null;
          const cs = Us.b.Parse(ns, ws, Gs, us);
          if (ws.excludedMeshesIds && (cs._excludedMeshesIds = ws.excludedMeshesIds), ws.includedOnlyMeshesIds && (cs._includedOnlyMeshesIds = ws.includedOnlyMeshesIds), void 0 !== ws.parentId && (cs._waitingParentId = ws.parentId), void 0 !== ws.parentInstanceIndex && (cs._waitingParentInstanceIndex = ws.parentInstanceIndex), void 0 !== ws.falloffType && (cs.falloffType = ws.falloffType), void 0 !== ws.lightmapMode && (cs.lightmapMode = ws.lightmapMode), ws.animations) {
            for (let ss = 0; ss < ws.animations.length; ss++) {
              const Gs = ws.animations[ss],
                us = (0, os.b)("BABYLON.Animation");
              us && cs.animations.push(us.Parse(Gs))
            }
            Ks.b.ParseAnimationRanges(cs, ws, Gs)
          }
          return ws.autoAnimate && Gs.beginAnimation(cs, ws.autoAnimateFrom, ws.autoAnimateTo, ws.autoAnimateLoop, ws.autoAnimateSpeed || 1), void 0 !== ws.isEnabled && cs.Rm(ws.isEnabled), cs._onParsed(ws, Gs, us), cs
        }
        _onParsed(ss, ws) {}
        _hookArrayForExcluded(ss) {
          var ws = this;
          const Gs = ss.push;
          ss.push = function() {
            for (var us = arguments.length, ns = new Array(us), cs = 0; cs < us; cs++) ns[cs] = arguments[cs];
            const Es = Gs.apply(ss, ns);
            if (ws._clusteredContainer) return Es;
            for (const ss of ns) ss._resyncLightSource(ws);
            return Es
          };
          const us = ss.splice;
          ss.splice = (ws, Gs) => {
            const ns = us.call(ss, ws, Gs ?? ss.length);
            if (this._clusteredContainer) return ns;
            for (const ss of ns) ss._resyncLightSource(this);
            return ns
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(ss) {
          var ws = this;
          const Gs = ss.push;
          ss.push = function() {
            for (var us = arguments.length, ns = new Array(us), cs = 0; cs < us; cs++) ns[cs] = arguments[cs];
            const Es = Gs.apply(ss, ns);
            return ws._resyncMeshes(), Es
          };
          const us = ss.splice;
          ss.splice = (ws, Gs) => {
            const ns = us.call(ss, ws, Gs ?? ss.length);
            return this._resyncMeshes(), ns
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const ss of this.RY().meshes) ss._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const ss of this.RY().meshes) - 1 !== ss.lightSources.indexOf(this) && ss._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.RY().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let ws = 0;
          const Gs = this.getTypeID();
          let us = this.intensityMode;
          switch (us === ss.INTENSITYMODE_AUTOMATIC && (us = Gs === ss.LIGHTTYPEID_DIRECTIONALLIGHT ? ss.INTENSITYMODE_ILLUMINANCE : ss.INTENSITYMODE_LUMINOUSINTENSITY), Gs) {
            case ss.LIGHTTYPEID_POINTLIGHT:
            case ss.LIGHTTYPEID_SPOTLIGHT:
              switch (us) {
                case ss.INTENSITYMODE_LUMINOUSPOWER:
                  ws = 1 / (4 * Math.PI);
                  break;
                case ss.INTENSITYMODE_LUMINOUSINTENSITY:
                  ws = 1;
                  break;
                case ss.INTENSITYMODE_LUMINANCE:
                  ws = this.radius * this.radius
              }
              break;
            case ss.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (us) {
                case ss.INTENSITYMODE_ILLUMINANCE:
                  ws = 1;
                  break;
                case ss.INTENSITYMODE_LUMINANCE: {
                  let ss = this.radius;
                  ss = Math.max(ss, .001);
                  ws = 2 * Math.PI * (1 - Math.cos(ss));
                  break
                }
              }
              break;
            case ss.LIGHTTYPEID_HEMISPHERICLIGHT:
            case ss.LIGHTTYPEID_RECT_AREALIGHT:
              ws = 1
          }
          return ws
        }
        _reorderLightsInScene() {
          const ss = this.RY();
          0 != this._renderPriority && (ss.requireLightSorting = !0), this.RY().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, ws = new WeakMap, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(ys[Symbol.metadata] ?? null) : void 0;
        Gs = [(0, ns.s)()], Ps = [(0, ns.s)()], xs = [(0, ns.P)()], qs = [(0, ns.P)()], ks = [(0, ns.P)()], Qs = [(0, ns.P)()], Ms = [(0, ns.P)()], ls = [(0, ns.P)()], Cs = [(0, ns.i)("_reorderLightsInScene")], ms = [(0, ns.P)("shadowEnabled")], gs = [(0, ns.P)("excludeWithLayerMask")], rs = [(0, ns.P)("includeOnlyWithLayerMask")], Ds = [(0, ns.P)("lightmapMode")], (0, us.f)(ss, null, ks, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: ss => "range" in ss,
            get: ss => ss.range
          },
          metadata: ws
        }, null, Fs), (0, us.f)(ss, null, Qs, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensityMode" in ss,
            get: ss => ss.intensityMode
          },
          metadata: ws
        }, null, Fs), (0, us.f)(ss, null, Ms, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: ss => "radius" in ss,
            get: ss => ss.radius
          },
          metadata: ws
        }, null, Fs), (0, us.f)(ss, null, Cs, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ss => "renderPriority" in ss,
            get: ss => ss.renderPriority,
            set: (ss, ws) => {
              ss.renderPriority = ws
            }
          },
          metadata: ws
        }, Rs, Ws), (0, us.f)(null, null, Gs, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffuse" in ss,
            get: ss => ss.diffuse,
            set: (ss, ws) => {
              ss.diffuse = ws
            }
          },
          metadata: ws
        }, zs, Os), (0, us.f)(null, null, Ps, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: ss => "specular" in ss,
            get: ss => ss.specular,
            set: (ss, ws) => {
              ss.specular = ws
            }
          },
          metadata: ws
        }, Is, es), (0, us.f)(null, null, xs, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: ss => "falloffType" in ss,
            get: ss => ss.falloffType,
            set: (ss, ws) => {
              ss.falloffType = ws
            }
          },
          metadata: ws
        }, Bs, Hs), (0, us.f)(null, null, qs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, ws) => {
              ss.intensity = ws
            }
          },
          metadata: ws
        }, Ts, hs), (0, us.f)(null, null, ls, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ss => "_renderPriority" in ss,
            get: ss => ss._renderPriority,
            set: (ss, ws) => {
              ss._renderPriority = ws
            }
          },
          metadata: ws
        }, Ss, ts), (0, us.f)(null, null, ms, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "_shadowEnabled" in ss,
            get: ss => ss._shadowEnabled,
            set: (ss, ws) => {
              ss._shadowEnabled = ws
            }
          },
          metadata: ws
        }, Vs, Ls), (0, us.f)(null, null, gs, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "_excludeWithLayerMask" in ss,
            get: ss => ss._excludeWithLayerMask,
            set: (ss, ws) => {
              ss._excludeWithLayerMask = ws
            }
          },
          metadata: ws
        }, ps, vs), (0, us.f)(null, null, rs, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "_includeOnlyWithLayerMask" in ss,
            get: ss => ss._includeOnlyWithLayerMask,
            set: (ss, ws) => {
              ss._includeOnlyWithLayerMask = ws
            }
          },
          metadata: ws
        }, Ys, as), (0, us.f)(null, null, Ds, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_lightmapMode" in ss,
            get: ss => ss._lightmapMode,
            set: (ss, ws) => {
              ss._lightmapMode = ws
            }
          },
          metadata: ws
        }, fs, Ns), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss.FALLOFF_DEFAULT = Zs.e.FALLOFF_DEFAULT, ss.FALLOFF_PHYSICAL = Zs.e.FALLOFF_PHYSICAL, ss.FALLOFF_GLTF = Zs.e.FALLOFF_GLTF, ss.FALLOFF_STANDARD = Zs.e.FALLOFF_STANDARD, ss.LIGHTMAP_DEFAULT = Zs.e.LIGHTMAP_DEFAULT, ss.LIGHTMAP_SPECULAR = Zs.e.LIGHTMAP_SPECULAR, ss.LIGHTMAP_SHADOWSONLY = Zs.e.LIGHTMAP_SHADOWSONLY, ss.INTENSITYMODE_AUTOMATIC = Zs.e.INTENSITYMODE_AUTOMATIC, ss.INTENSITYMODE_LUMINOUSPOWER = Zs.e.INTENSITYMODE_LUMINOUSPOWER, ss.INTENSITYMODE_LUMINOUSINTENSITY = Zs.e.INTENSITYMODE_LUMINOUSINTENSITY, ss.INTENSITYMODE_ILLUMINANCE = Zs.e.INTENSITYMODE_ILLUMINANCE, ss.INTENSITYMODE_LUMINANCE = Zs.e.INTENSITYMODE_LUMINANCE, ss.LIGHTTYPEID_POINTLIGHT = Zs.e.LIGHTTYPEID_POINTLIGHT, ss.LIGHTTYPEID_DIRECTIONALLIGHT = Zs.e.LIGHTTYPEID_DIRECTIONALLIGHT, ss.LIGHTTYPEID_SPOTLIGHT = Zs.e.LIGHTTYPEID_SPOTLIGHT, ss.LIGHTTYPEID_HEMISPHERICLIGHT = Zs.e.LIGHTTYPEID_HEMISPHERICLIGHT, ss.LIGHTTYPEID_RECT_AREALIGHT = Zs.e.LIGHTTYPEID_RECT_AREALIGHT, ss
    })()
  },
  44736: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Us
    });
    var us = Gs(44511),
      ns = Gs(41092),
      cs = Gs(44513),
      Es = Gs(41119),
      Ks = Gs(41116),
      bs = Gs(44391),
      os = Gs(44535);
    class Zs {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Es.b, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new Es.b, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let Us = (() => {
      var ss;
      let ws, Gs, Us, Ps, xs, qs = [],
        ks = [],
        Qs = [],
        Ms = [],
        ls = [],
        Cs = [],
        ms = [],
        gs = [],
        rs = [],
        Ds = [];
      return ss = class {
        static AddNodeConstructor(ss, ws) {
          this._NodeConstructors[ss] = ws
        }
        static Construct(ss, ws, Gs, us) {
          const ns = this._NodeConstructors[ss];
          return ns ? ns(ws, Gs, us) : null
        }
        set accessibilityTag(ss) {
          this._accessibilityTag = ss, this.onAccessibilityTagChangedObservable.notifyObservers(ss)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(ss) {
          this._nodeDataStorage._doNotSerialize = ss
        }
        IH() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(ss) {
          if (this._parentNode === ss) return;
          const ws = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const ws = this._parentNode._children.indexOf(this); - 1 !== ws && this._parentNode._children.splice(ws, 1), ss || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = ss, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), ws || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(ss) {
          this._nodeDataStorage._inheritVisibility = ss
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(ss) {
          this._nodeDataStorage._isVisible = ss
        }
        _serializeAsParent(ss) {
          ss.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const ss = this._scene.rootNodes,
              ws = ss.length - 1;
            ss[this._nodeDataStorage._sceneRootNodesIndex] = ss[ws], ss[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(ss) {
          this._animationPropertiesOverride = ss
        }
        getClassName() {
          return "Node"
        }
        set onDispose(ss) {
          this._onDisposeObserver && this.VY.remove(this._onDisposeObserver), this._onDisposeObserver = this.VY.add(ss)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var ss;
          return (ss = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (ss._onEffectiveEnabledStateChangedObservable = new Es.b)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new Zs, this.name = (0, us.g)(this, qs, void 0), this.id = ((0, us.g)(this, ks), (0, us.g)(this, Qs, void 0)), this.uniqueId = ((0, us.g)(this, Ms), (0, us.g)(this, ls, void 0)), this.state = ((0, us.g)(this, Cs), (0, us.g)(this, ms, "")), this.metadata = ((0, us.g)(this, gs), (0, us.g)(this, rs, null)), this._internalMetadata = (0, us.g)(this, Ds), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new Es.b, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = ns.d.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.VY = new Es.b, this._onDisposeObserver = null, this._behaviors = new Array, this.name = ss, this.id = ss, this._scene = ws || Ks.c.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), Gs && this._addToSceneRootNodes()
        }
        RY() {
          return this._scene
        }
        NP() {
          return this._scene.NP()
        }
        addBehavior(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(ss) || (ss.init(), this._scene.isLoading && !ws ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(ss) && ss.attach(this)
          })) : ss.attach(this), this._behaviors.push(ss)), this
        }
        removeBehavior(ss) {
          const ws = this._behaviors.indexOf(ss);
          return -1 === ws || (this._behaviors.splice(ws, 1), ss.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(ss) {
          for (const ws of this._behaviors)
            if (ws.name === ss) return ws;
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
        updateCache(ss) {
          !ss && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(ss) {
          return this.parent ? this.parent._getActionManagerForTrigger(ss, !1) : null
        }
        _updateCache(ss) {}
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
        hcs(ss) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const ss = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!ss && ss.hasObservers()
        }
        _syncParentEnabledState() {
          const ss = this._hasEffectiveEnabledStateObservers(),
            ws = ss ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const Gs of this._children) Gs._syncParentEnabledState();
          if (ss) {
            const ss = this.isEnabled();
            ss !== ws && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
          }
        }
        Rm(ss) {
          if (this._nodeDataStorage._isEnabled === ss) return;
          const ws = this._hasEffectiveEnabledStateObservers(),
            Gs = ws ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = ss, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(ss), ws) {
            const ss = this.isEnabled();
            ss !== Gs && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
          }
        }
        isDescendantOf(ss) {
          return !!this.parent && (this.parent === ss || this.parent.isDescendantOf(ss))
        }
        _getDescendants(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let us = 0; us < this._children.length; us++) {
              const ns = this._children[us];
              Gs && !Gs(ns) || ss.push(ns), ws || ns._getDescendants(ss, !1, Gs)
            }
        }
        getDescendants(ss, ws) {
          const Gs = [];
          return this._getDescendants(Gs, ss, ws), Gs
        }
        getChildMeshes(ss, ws) {
          const Gs = [];
          return this._getDescendants(Gs, ss, (ss => (!ws || ws(ss)) && void 0 !== ss.cullingStrategy)), Gs
        }
        getChildren(ss) {
          let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(ws, ss)
        }
        _setReady(ss) {
          ss !== this._nodeDataStorage._isReady && (ss ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(ss) {
          for (let ws = 0; ws < this.animations.length; ws++) {
            const Gs = this.animations[ws];
            if (Gs.name === ss) return Gs
          }
          return null
        }
        createAnimationRange(ws, Gs, us) {
          if (!this._ranges[ws]) {
            this._ranges[ws] = ss._AnimationRangeFactory(ws, Gs, us);
            for (let ss = 0, ns = this.animations.length; ss < ns; ss++) this.animations[ss] && this.animations[ss].createRange(ws, Gs, us)
          }
        }
        deleteAnimationRange(ss) {
          let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let Gs = 0, us = this.animations.length; Gs < us; Gs++) this.animations[Gs] && this.animations[Gs].deleteRange(ss, ws);
          this._ranges[ss] = null
        }
        getAnimationRange(ss) {
          return this._ranges[ss] || null
        }
        clone(ws, Gs, us) {
          const ns = os.b.Clone((() => new ss(ws, this.RY())), this);
          if (Gs && (ns.parent = Gs), !us) {
            const ss = this.getDescendants(!0);
            for (let Gs = 0; Gs < ss.length; Gs++) {
              const us = ss[Gs];
              us.clone(ws + "." + us.name, ns)
            }
          }
          return ns
        }
        getAnimationRanges() {
          const ss = [];
          let ws;
          for (ws in this._ranges) ss.push(this._ranges[ws]);
          return ss
        }
        beginAnimation(ss, ws, Gs, us) {
          const ns = this.getAnimationRange(ss);
          return ns ? this._scene.beginAnimation(this, ns.from, ns.to, ws, Gs, us) : null
        }
        serializeAnimationRanges() {
          const ss = [];
          for (const ws in this._ranges) {
            const Gs = this._ranges[ws];
            if (!Gs) continue;
            const us = {};
            us.name = ws, us.from = Gs.from, us.to = Gs.to, ss.push(us)
          }
          return ss
        }
        computeWorldMatrix(ss) {
          return this._worldMatrix || (this._worldMatrix = ns.d.Identity()), this._worldMatrix
        }
        dispose(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !ss) {
            const Gs = this.getDescendants(!0);
            for (const us of Gs) us.dispose(ss, ws)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.VY.notifyObservers(this), this.VY.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const Gs of this._behaviors) Gs.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(ss, ws, Gs) {
          if (ws.Sq)
            for (let us = 0; us < ws.Sq.length; us++) {
              const Gs = ws.Sq[us];
              ss.createAnimationRange(Gs.name, Gs.from, Gs.to)
            }
        }
        getHierarchyBoundingVectors() {
          let ss, ws, Gs = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.RY().incrementRenderId(), this.computeWorldMatrix(!0);
          const cs = this;
          if (cs.P_ && cs.JI) {
            const Gs = cs.P_();
            ss = Gs.boundingBox.minimumWorld.clone(), ws = Gs.boundingBox.maximumWorld.clone()
          } else ss = new ns.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), ws = new ns.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (Gs) {
            const Gs = this.getDescendants(!1);
            for (const cs of Gs) {
              const Gs = cs;
              if (Gs.computeWorldMatrix(!0), us && !us(Gs)) continue;
              if (!Gs.P_ || 0 === Gs.getTotalVertices()) continue;
              const Es = Gs.P_().boundingBox,
                Ks = Es.minimumWorld,
                bs = Es.maximumWorld;
              ns.o.CheckExtends(Ks, ss, ws), ns.o.CheckExtends(bs, ss, ws)
            }
          }
          return {
            min: ss,
            max: ws
          }
        }
      }, (() => {
        const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [(0, cs.P)()], Gs = [(0, cs.P)()], Us = [(0, cs.P)()], Ps = [(0, cs.P)()], xs = [(0, cs.P)()], (0, us.f)(null, null, ws, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, ws) => {
              ss.name = ws
            }
          },
          metadata: ns
        }, qs, ks), (0, us.f)(null, null, Gs, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, ws) => {
              ss.id = ws
            }
          },
          metadata: ns
        }, Qs, Ms), (0, us.f)(null, null, Us, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, ws) => {
              ss.uniqueId = ws
            }
          },
          metadata: ns
        }, ls, Cs), (0, us.f)(null, null, Ps, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ss => "state" in ss,
            get: ss => ss.state,
            set: (ss, ws) => {
              ss.state = ws
            }
          },
          metadata: ns
        }, ms, gs), (0, us.f)(null, null, xs, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, ws) => {
              ss.metadata = ws
            }
          },
          metadata: ns
        }, rs, Ds), ns && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ns
        })
      })(), ss._AnimationRangeFactory = (ss, ws, Gs) => {
        throw (0, bs.n)("AnimationRange")
      }, ss._NodeConstructors = {}, ss
    })()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);