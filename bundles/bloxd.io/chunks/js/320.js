export const id = 320;
export const ids = [320];
export const modules = {
  43814: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(40170),
      Ps = ts(40282),
      Os = ts(43787),
      zs = ts(43710),
      hs = ts(40220),
      ps = ts(43765),
      xs = ts(43608);
    let Ds = (() => {
      var ss, Cs;
      let ts, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs = Os.e,
        ls = [],
        Vs = [],
        Gs = [],
        as = [],
        Fs = [],
        Bs = [],
        bs = [],
        cs = [],
        Ks = [],
        Rs = [],
        Ls = [],
        gs = [],
        Us = [],
        ys = [],
        Ws = [],
        is = [],
        rs = [],
        Zs = [],
        Qs = [],
        Is = [],
        Ys = [];
      return ss = class extends vs {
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
          return (0, ks.d)(this, Cs, "f")
        }
        set renderPriority(ss) {
          (0, ks.e)(this, Cs, ss, "f")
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
        getProjectionMatrix(ss, Cs) {
          return null
        }
        constructor(ts, os, Es) {
          super(ts, os, !1), this.diffuse = ((0, ks.k)(this, ls), (0, ks.k)(this, Vs, new Ps.c(1, 1, 1))), this.specular = ((0, ks.k)(this, Gs), (0, ks.k)(this, as, new Ps.c(1, 1, 1))), this.falloffType = ((0, ks.k)(this, Fs), (0, ks.k)(this, Bs, ss.FALLOFF_DEFAULT)), this.intensity = ((0, ks.k)(this, bs), (0, ks.k)(this, cs, 1)), this._range = ((0, ks.k)(this, Ks), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = ss.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, ks.k)(this, Rs, void 0), Cs.set(this, ((0, ks.k)(this, Ls), (0, ks.k)(this, gs, 0))), this._shadowEnabled = ((0, ks.k)(this, Us), (0, ks.k)(this, ys, !0)), this._includedOnlyMeshes = (0, ks.k)(this, Ws), this._excludeWithLayerMask = (0, ks.k)(this, is, 0), this._includeOnlyWithLayerMask = ((0, ks.k)(this, rs), (0, ks.k)(this, Zs, 0)), this._lightmapMode = ((0, ks.k)(this, Qs), (0, ks.k)(this, Is, 0)), this._shadowGenerators = ((0, ks.k)(this, Ys), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, Es || this.JY().addLight(this), this._uniformBuffer = new zs.e(this.JY().zH(), void 0, void 0, ts), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], Es || this._resyncMeshes()
        }
        transferTexturesToEffect(ss, Cs) {
          return this
        }
        _bindLight(ss, Cs, ts, ks) {
          let os = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Es = ss.toString();
          let Os = !1;
          if (this._uniformBuffer.bindToEffect(ts, "Light" + Es), this._renderId !== Cs.getRenderId() || this._lastUseSpecular !== ks || !this._uniformBuffer.useUbo) {
            this._renderId = Cs.getRenderId(), this._lastUseSpecular = ks;
            const ss = this.getScaledIntensity();
            this.transferToEffect(ts, Es), this.diffuse.scaleToRef(ss, Ps.h.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Ps.h.Color3[0], this.range, Es), ks && (this.specular.scaleToRef(ss, Ps.h.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Ps.h.Color3[1], this.radius, Es)), Os = !0
          }
          if (this.transferTexturesToEffect(ts, Es), Cs.shadowsEnabled && this.shadowEnabled && os) {
            const ss = this.getShadowGenerator(Cs.activeCamera) ?? this.getShadowGenerator();
            ss && (ss.bindShadowLight(Es, ts), Os = !0)
          }
          Os ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(ss) {
          let Cs = "Name: " + this.name;
          if (Cs += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let ts = 0; ts < this.animations.length; ts++) Cs += ", animation[0]: " + this.animations[ts].toString(ss);
          return Cs
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.gR() || this._resyncMeshes()
        }
        wG(ss) {
          super.wG(ss), this._resyncMeshes()
        }
        getShadowGenerator() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(ss) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return Es.r.Zero()
        }
        canAffectMesh(ss) {
          return !ss || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(ss)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(ss)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & ss.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & ss.layerMask)))
        }
        dispose(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const ss = this._shadowGenerators.values();
            for (let Cs = ss.next(); !0 !== Cs.done; Cs = ss.next()) {
              Cs.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.JY().stopAnimation(this), this._parentContainer) {
            const ss = this._parentContainer.lights.indexOf(this);
            ss > -1 && this._parentContainer.lights.splice(ss, 1), this._parentContainer = null
          }
          for (const ts of this.JY().meshes) ts._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.JY().removeLight(this), super.dispose(ss, Cs)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(Cs) {
          let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const ks = ss.GetConstructorFromName(this.getTypeID(), Cs, this.JY());
          if (!ks) return null;
          const os = xs.c.Clone(ks, this);
          return Cs && (os.name = Cs), ts && (os.parent = ts), os.wG(this.isEnabled()), this.onClonedObservable.notifyObservers(os), os
        }
        serialize() {
          const ss = xs.c.Serialize(this);
          if (ss.uniqueId = this.uniqueId, ss.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(ss), this.excludedMeshes.length > 0) {
            ss.excludedMeshesIds = [];
            for (const Cs of this.excludedMeshes) ss.excludedMeshesIds.push(Cs.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            ss.includedOnlyMeshesIds = [];
            for (const Cs of this.includedOnlyMeshes) ss.includedOnlyMeshesIds.push(Cs.id)
          }
          return xs.c.AppendSerializedAnimations(this, ss), ss.LT = this.serializeAnimationRanges(), ss.isEnabled = this.isEnabled(), ss
        }
        static GetConstructorFromName(ss, Cs, ts) {
          const ks = Os.e.Construct("Light_Type_" + ss, Cs, ts);
          return ks || null
        }
        static Parse(Cs, ts) {
          let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const os = ss.GetConstructorFromName(Cs.type, Cs.name, ts);
          if (!os) return null;
          const Es = xs.c.Parse(os, Cs, ts, ks);
          if (Cs.excludedMeshesIds && (Es._excludedMeshesIds = Cs.excludedMeshesIds), Cs.includedOnlyMeshesIds && (Es._includedOnlyMeshesIds = Cs.includedOnlyMeshesIds), void 0 !== Cs.parentId && (Es._waitingParentId = Cs.parentId), void 0 !== Cs.parentInstanceIndex && (Es._waitingParentInstanceIndex = Cs.parentInstanceIndex), void 0 !== Cs.falloffType && (Es.falloffType = Cs.falloffType), void 0 !== Cs.lightmapMode && (Es.lightmapMode = Cs.lightmapMode), Cs.animations) {
            for (let ss = 0; ss < Cs.animations.length; ss++) {
              const ts = Cs.animations[ss],
                ks = (0, hs.e)("BABYLON.Animation");
              ks && Es.animations.push(ks.Parse(ts))
            }
            Os.e.ParseAnimationRanges(Es, Cs, ts)
          }
          return Cs.autoAnimate && ts.beginAnimation(Es, Cs.autoAnimateFrom, Cs.autoAnimateTo, Cs.autoAnimateLoop, Cs.autoAnimateSpeed || 1), void 0 !== Cs.isEnabled && Es.wG(Cs.isEnabled), Es._onParsed(Cs, ts, ks), Es
        }
        _onParsed(ss, Cs) {}
        _hookArrayForExcluded(ss) {
          var Cs = this;
          const ts = ss.push;
          ss.push = function() {
            for (var ks = arguments.length, os = new Array(ks), Es = 0; Es < ks; Es++) os[Es] = arguments[Es];
            const Ps = ts.apply(ss, os);
            if (Cs._clusteredContainer) return Ps;
            for (const ss of os) ss._resyncLightSource(Cs);
            return Ps
          };
          const ks = ss.splice;
          ss.splice = (Cs, ts) => {
            const os = ks.call(ss, Cs, ts ?? ss.length);
            if (this._clusteredContainer) return os;
            for (const ss of os) ss._resyncLightSource(this);
            return os
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(ss) {
          var Cs = this;
          const ts = ss.push;
          ss.push = function() {
            for (var ks = arguments.length, os = new Array(ks), Es = 0; Es < ks; Es++) os[Es] = arguments[Es];
            const Ps = ts.apply(ss, os);
            return Cs._resyncMeshes(), Ps
          };
          const ks = ss.splice;
          ss.splice = (Cs, ts) => {
            const os = ks.call(ss, Cs, ts ?? ss.length);
            return this._resyncMeshes(), os
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const ss of this.JY().meshes) ss._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const ss of this.JY().meshes) - 1 !== ss.lightSources.indexOf(this) && ss._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.JY().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let Cs = 0;
          const ts = this.getTypeID();
          let ks = this.intensityMode;
          switch (ks === ss.INTENSITYMODE_AUTOMATIC && (ks = ts === ss.LIGHTTYPEID_DIRECTIONALLIGHT ? ss.INTENSITYMODE_ILLUMINANCE : ss.INTENSITYMODE_LUMINOUSINTENSITY), ts) {
            case ss.LIGHTTYPEID_POINTLIGHT:
            case ss.LIGHTTYPEID_SPOTLIGHT:
              switch (ks) {
                case ss.INTENSITYMODE_LUMINOUSPOWER:
                  Cs = 1 / (4 * Math.PI);
                  break;
                case ss.INTENSITYMODE_LUMINOUSINTENSITY:
                  Cs = 1;
                  break;
                case ss.INTENSITYMODE_LUMINANCE:
                  Cs = this.radius * this.radius
              }
              break;
            case ss.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (ks) {
                case ss.INTENSITYMODE_ILLUMINANCE:
                  Cs = 1;
                  break;
                case ss.INTENSITYMODE_LUMINANCE: {
                  let ss = this.radius;
                  ss = Math.max(ss, .001);
                  Cs = 2 * Math.PI * (1 - Math.cos(ss));
                  break
                }
              }
              break;
            case ss.LIGHTTYPEID_HEMISPHERICLIGHT:
            case ss.LIGHTTYPEID_RECT_AREALIGHT:
              Cs = 1
          }
          return Cs
        }
        _reorderLightsInScene() {
          const ss = this.JY();
          0 != this._renderPriority && (ss.requireLightSorting = !0), this.JY().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, Cs = new WeakMap, (() => {
        const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(vs[Symbol.metadata] ?? null) : void 0;
        ts = [(0, os.f)()], Ds = [(0, os.f)()], qs = [(0, os.C)()], fs = [(0, os.C)()], Hs = [(0, os.C)()], Ts = [(0, os.C)()], Ms = [(0, os.C)()], ws = [(0, os.C)()], Xs = [(0, os.c)("_reorderLightsInScene")], As = [(0, os.C)("shadowEnabled")], Ss = [(0, os.C)("excludeWithLayerMask")], us = [(0, os.C)("includeOnlyWithLayerMask")], ns = [(0, os.C)("lightmapMode")], (0, ks.h)(ss, null, Hs, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: ss => "range" in ss,
            get: ss => ss.range
          },
          metadata: Cs
        }, null, ls), (0, ks.h)(ss, null, Ts, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensityMode" in ss,
            get: ss => ss.intensityMode
          },
          metadata: Cs
        }, null, ls), (0, ks.h)(ss, null, Ms, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: ss => "radius" in ss,
            get: ss => ss.radius
          },
          metadata: Cs
        }, null, ls), (0, ks.h)(ss, null, Xs, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ss => "renderPriority" in ss,
            get: ss => ss.renderPriority,
            set: (ss, Cs) => {
              ss.renderPriority = Cs
            }
          },
          metadata: Cs
        }, gs, Us), (0, ks.h)(null, null, ts, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffuse" in ss,
            get: ss => ss.diffuse,
            set: (ss, Cs) => {
              ss.diffuse = Cs
            }
          },
          metadata: Cs
        }, Vs, Gs), (0, ks.h)(null, null, Ds, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: ss => "specular" in ss,
            get: ss => ss.specular,
            set: (ss, Cs) => {
              ss.specular = Cs
            }
          },
          metadata: Cs
        }, as, Fs), (0, ks.h)(null, null, qs, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: ss => "falloffType" in ss,
            get: ss => ss.falloffType,
            set: (ss, Cs) => {
              ss.falloffType = Cs
            }
          },
          metadata: Cs
        }, Bs, bs), (0, ks.h)(null, null, fs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Cs) => {
              ss.intensity = Cs
            }
          },
          metadata: Cs
        }, cs, Ks), (0, ks.h)(null, null, ws, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ss => "_renderPriority" in ss,
            get: ss => ss._renderPriority,
            set: (ss, Cs) => {
              ss._renderPriority = Cs
            }
          },
          metadata: Cs
        }, Rs, Ls), (0, ks.h)(null, null, As, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "_shadowEnabled" in ss,
            get: ss => ss._shadowEnabled,
            set: (ss, Cs) => {
              ss._shadowEnabled = Cs
            }
          },
          metadata: Cs
        }, ys, Ws), (0, ks.h)(null, null, Ss, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "_excludeWithLayerMask" in ss,
            get: ss => ss._excludeWithLayerMask,
            set: (ss, Cs) => {
              ss._excludeWithLayerMask = Cs
            }
          },
          metadata: Cs
        }, is, rs), (0, ks.h)(null, null, us, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "_includeOnlyWithLayerMask" in ss,
            get: ss => ss._includeOnlyWithLayerMask,
            set: (ss, Cs) => {
              ss._includeOnlyWithLayerMask = Cs
            }
          },
          metadata: Cs
        }, Zs, Qs), (0, ks.h)(null, null, ns, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_lightmapMode" in ss,
            get: ss => ss._lightmapMode,
            set: (ss, Cs) => {
              ss._lightmapMode = Cs
            }
          },
          metadata: Cs
        }, Is, Ys), Cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cs
        })
      })(), ss.FALLOFF_DEFAULT = ps.d.FALLOFF_DEFAULT, ss.FALLOFF_PHYSICAL = ps.d.FALLOFF_PHYSICAL, ss.FALLOFF_GLTF = ps.d.FALLOFF_GLTF, ss.FALLOFF_STANDARD = ps.d.FALLOFF_STANDARD, ss.LIGHTMAP_DEFAULT = ps.d.LIGHTMAP_DEFAULT, ss.LIGHTMAP_SPECULAR = ps.d.LIGHTMAP_SPECULAR, ss.LIGHTMAP_SHADOWSONLY = ps.d.LIGHTMAP_SHADOWSONLY, ss.INTENSITYMODE_AUTOMATIC = ps.d.INTENSITYMODE_AUTOMATIC, ss.INTENSITYMODE_LUMINOUSPOWER = ps.d.INTENSITYMODE_LUMINOUSPOWER, ss.INTENSITYMODE_LUMINOUSINTENSITY = ps.d.INTENSITYMODE_LUMINOUSINTENSITY, ss.INTENSITYMODE_ILLUMINANCE = ps.d.INTENSITYMODE_ILLUMINANCE, ss.INTENSITYMODE_LUMINANCE = ps.d.INTENSITYMODE_LUMINANCE, ss.LIGHTTYPEID_POINTLIGHT = ps.d.LIGHTTYPEID_POINTLIGHT, ss.LIGHTTYPEID_DIRECTIONALLIGHT = ps.d.LIGHTTYPEID_DIRECTIONALLIGHT, ss.LIGHTTYPEID_SPOTLIGHT = ps.d.LIGHTTYPEID_SPOTLIGHT, ss.LIGHTTYPEID_HEMISPHERICLIGHT = ps.d.LIGHTTYPEID_HEMISPHERICLIGHT, ss.LIGHTTYPEID_RECT_AREALIGHT = ps.d.LIGHTTYPEID_RECT_AREALIGHT, ss
    })()
  },
  43787: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => xs
    });
    var ks = ts(43585),
      os = ts(40170),
      Es = ts(43588),
      Ps = ts(40199),
      Os = ts(40194),
      zs = ts(43468),
      hs = ts(43608);
    class ps {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Ps.e, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new Ps.e, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let xs = (() => {
      var ss;
      let Cs, ts, xs, Ds, qs, fs = [],
        Hs = [],
        Ts = [],
        Ms = [],
        ws = [],
        Xs = [],
        As = [],
        Ss = [],
        us = [],
        ns = [];
      return ss = class {
        static AddNodeConstructor(ss, Cs) {
          this._NodeConstructors[ss] = Cs
        }
        static Construct(ss, Cs, ts, ks) {
          const os = this._NodeConstructors[ss];
          return os ? os(Cs, ts, ks) : null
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
        gR() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(ss) {
          if (this._parentNode === ss) return;
          const Cs = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const Cs = this._parentNode._children.indexOf(this); - 1 !== Cs && this._parentNode._children.splice(Cs, 1), ss || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = ss, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Cs || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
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
              Cs = ss.length - 1;
            ss[this._nodeDataStorage._sceneRootNodesIndex] = ss[Cs], ss[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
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
          this._onDisposeObserver && this.mY.remove(this._onDisposeObserver), this._onDisposeObserver = this.mY.add(ss)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var ss;
          return (ss = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (ss._onEffectiveEnabledStateChangedObservable = new Ps.e)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new ps, this.name = (0, ks.k)(this, fs, void 0), this.id = ((0, ks.k)(this, Hs), (0, ks.k)(this, Ts, void 0)), this.uniqueId = ((0, ks.k)(this, Ms), (0, ks.k)(this, ws, void 0)), this.state = ((0, ks.k)(this, Xs), (0, ks.k)(this, As, "")), this.metadata = ((0, ks.k)(this, Ss), (0, ks.k)(this, us, null)), this._internalMetadata = (0, ks.k)(this, ns), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new Ps.e, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = os.b.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.mY = new Ps.e, this._onDisposeObserver = null, this._behaviors = new Array, this.name = ss, this.id = ss, this._scene = Cs || Os.e.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), ts && this._addToSceneRootNodes()
        }
        JY() {
          return this._scene
        }
        zH() {
          return this._scene.zH()
        }
        addBehavior(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(ss) || (ss.init(), this._scene.isLoading && !Cs ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(ss) && ss.attach(this)
          })) : ss.attach(this), this._behaviors.push(ss)), this
        }
        removeBehavior(ss) {
          const Cs = this._behaviors.indexOf(ss);
          return -1 === Cs || (this._behaviors.splice(Cs, 1), ss.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(ss) {
          for (const Cs of this._behaviors)
            if (Cs.name === ss) return Cs;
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
        FEs(ss) {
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
            Cs = ss ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const ts of this._children) ts._syncParentEnabledState();
          if (ss) {
            const ss = this.isEnabled();
            ss !== Cs && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
          }
        }
        wG(ss) {
          if (this._nodeDataStorage._isEnabled === ss) return;
          const Cs = this._hasEffectiveEnabledStateObservers(),
            ts = Cs ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = ss, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(ss), Cs) {
            const ss = this.isEnabled();
            ss !== ts && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
          }
        }
        isDescendantOf(ss) {
          return !!this.parent && (this.parent === ss || this.parent.isDescendantOf(ss))
        }
        _getDescendants(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ts = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let ks = 0; ks < this._children.length; ks++) {
              const os = this._children[ks];
              ts && !ts(os) || ss.push(os), Cs || os._getDescendants(ss, !1, ts)
            }
        }
        getDescendants(ss, Cs) {
          const ts = [];
          return this._getDescendants(ts, ss, Cs), ts
        }
        getChildMeshes(ss, Cs) {
          const ts = [];
          return this._getDescendants(ts, ss, (ss => (!Cs || Cs(ss)) && void 0 !== ss.cullingStrategy)), ts
        }
        getChildren(ss) {
          let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(Cs, ss)
        }
        _setReady(ss) {
          ss !== this._nodeDataStorage._isReady && (ss ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(ss) {
          for (let Cs = 0; Cs < this.animations.length; Cs++) {
            const ts = this.animations[Cs];
            if (ts.name === ss) return ts
          }
          return null
        }
        createAnimationRange(Cs, ts, ks) {
          if (!this._ranges[Cs]) {
            this._ranges[Cs] = ss._AnimationRangeFactory(Cs, ts, ks);
            for (let ss = 0, os = this.animations.length; ss < os; ss++) this.animations[ss] && this.animations[ss].createRange(Cs, ts, ks)
          }
        }
        deleteAnimationRange(ss) {
          let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let ts = 0, ks = this.animations.length; ts < ks; ts++) this.animations[ts] && this.animations[ts].deleteRange(ss, Cs);
          this._ranges[ss] = null
        }
        getAnimationRange(ss) {
          return this._ranges[ss] || null
        }
        clone(Cs, ts, ks) {
          const os = hs.c.Clone((() => new ss(Cs, this.JY())), this);
          if (ts && (os.parent = ts), !ks) {
            const ss = this.getDescendants(!0);
            for (let ts = 0; ts < ss.length; ts++) {
              const ks = ss[ts];
              ks.clone(Cs + "." + ks.name, os)
            }
          }
          return os
        }
        getAnimationRanges() {
          const ss = [];
          let Cs;
          for (Cs in this._ranges) ss.push(this._ranges[Cs]);
          return ss
        }
        beginAnimation(ss, Cs, ts, ks) {
          const os = this.getAnimationRange(ss);
          return os ? this._scene.beginAnimation(this, os.from, os.to, Cs, ts, ks) : null
        }
        serializeAnimationRanges() {
          const ss = [];
          for (const Cs in this._ranges) {
            const ts = this._ranges[Cs];
            if (!ts) continue;
            const ks = {};
            ks.name = Cs, ks.from = ts.from, ks.to = ts.to, ss.push(ks)
          }
          return ss
        }
        computeWorldMatrix(ss) {
          return this._worldMatrix || (this._worldMatrix = os.b.Identity()), this._worldMatrix
        }
        dispose(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !ss) {
            const ts = this.getDescendants(!0);
            for (const ks of ts) ks.dispose(ss, Cs)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.mY.notifyObservers(this), this.mY.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const ts of this._behaviors) ts.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(ss, Cs, ts) {
          if (Cs.LT)
            for (let ks = 0; ks < Cs.LT.length; ks++) {
              const ts = Cs.LT[ks];
              ss.createAnimationRange(ts.name, ts.from, ts.to)
            }
        }
        getHierarchyBoundingVectors() {
          let ss, Cs, ts = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.JY().incrementRenderId(), this.computeWorldMatrix(!0);
          const Es = this;
          if (Es.P_ && Es.sK) {
            const ts = Es.P_();
            ss = ts.boundingBox.minimumWorld.clone(), Cs = ts.boundingBox.maximumWorld.clone()
          } else ss = new os.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), Cs = new os.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (ts) {
            const ts = this.getDescendants(!1);
            for (const Es of ts) {
              const ts = Es;
              if (ts.computeWorldMatrix(!0), ks && !ks(ts)) continue;
              if (!ts.P_ || 0 === ts.getTotalVertices()) continue;
              const Ps = ts.P_().boundingBox,
                Os = Ps.minimumWorld,
                zs = Ps.maximumWorld;
              os.r.CheckExtends(Os, ss, Cs), os.r.CheckExtends(zs, ss, Cs)
            }
          }
          return {
            min: ss,
            max: Cs
          }
        }
      }, (() => {
        const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [(0, Es.C)()], ts = [(0, Es.C)()], xs = [(0, Es.C)()], Ds = [(0, Es.C)()], qs = [(0, Es.C)()], (0, ks.h)(null, null, Cs, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, Cs) => {
              ss.name = Cs
            }
          },
          metadata: os
        }, fs, Hs), (0, ks.h)(null, null, ts, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, Cs) => {
              ss.id = Cs
            }
          },
          metadata: os
        }, Ts, Ms), (0, ks.h)(null, null, xs, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, Cs) => {
              ss.uniqueId = Cs
            }
          },
          metadata: os
        }, ws, Xs), (0, ks.h)(null, null, Ds, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ss => "state" in ss,
            get: ss => ss.state,
            set: (ss, Cs) => {
              ss.state = Cs
            }
          },
          metadata: os
        }, As, Ss), (0, ks.h)(null, null, qs, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, Cs) => {
              ss.metadata = Cs
            }
          },
          metadata: os
        }, us, ns), os && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: os
        })
      })(), ss._AnimationRangeFactory = (ss, Cs, ts) => {
        throw (0, zs.j)("AnimationRange")
      }, ss._NodeConstructors = {}, ss
    })()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);