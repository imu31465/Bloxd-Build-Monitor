export const id = 320;
export const ids = [320];
export const modules = {
  43785: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(40067),
      bs = qs(40196),
      gs = qs(43753),
      vs = qs(43671),
      Fs = qs(40115),
      zs = qs(43736),
      Xs = qs(43552);
    let ds = (() => {
      var ss, Ms;
      let qs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es = gs.c,
        cs = [],
        Ss = [],
        ps = [],
        Hs = [],
        Ks = [],
        ns = [],
        Is = [],
        ks = [],
        xs = [],
        Ls = [],
        Ts = [],
        ls = [],
        As = [],
        fs = [],
        Rs = [],
        ys = [],
        Cs = [],
        es = [],
        hs = [],
        Ns = [],
        us = [];
      return ss = class extends Es {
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
          return (0, Ps.d)(this, Ms, "f")
        }
        set renderPriority(ss) {
          (0, Ps.f)(this, Ms, ss, "f")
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
        getProjectionMatrix(ss, Ms) {
          return null
        }
        constructor(qs, as, Ys) {
          super(qs, as, !1), this.diffuse = ((0, Ps.m)(this, cs), (0, Ps.m)(this, Ss, new bs.c(1, 1, 1))), this.specular = ((0, Ps.m)(this, ps), (0, Ps.m)(this, Hs, new bs.c(1, 1, 1))), this.falloffType = ((0, Ps.m)(this, Ks), (0, Ps.m)(this, ns, ss.FALLOFF_DEFAULT)), this.intensity = ((0, Ps.m)(this, Is), (0, Ps.m)(this, ks, 1)), this._range = ((0, Ps.m)(this, xs), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = ss.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, Ps.m)(this, Ls, void 0), Ms.set(this, ((0, Ps.m)(this, Ts), (0, Ps.m)(this, ls, 0))), this._shadowEnabled = ((0, Ps.m)(this, As), (0, Ps.m)(this, fs, !0)), this._includedOnlyMeshes = (0, Ps.m)(this, Rs), this._excludeWithLayerMask = (0, Ps.m)(this, ys, 0), this._includeOnlyWithLayerMask = ((0, Ps.m)(this, Cs), (0, Ps.m)(this, es, 0)), this._lightmapMode = ((0, Ps.m)(this, hs), (0, Ps.m)(this, Ns, 0)), this._shadowGenerators = ((0, Ps.m)(this, us), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, Ys || this.kN().addLight(this), this._uniformBuffer = new vs.c(this.kN().hB(), void 0, void 0, qs), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], Ys || this._resyncMeshes()
        }
        transferTexturesToEffect(ss, Ms) {
          return this
        }
        _bindLight(ss, Ms, qs, Ps) {
          let as = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Ys = ss.toString();
          let gs = !1;
          if (this._uniformBuffer.bindToEffect(qs, "Light" + Ys), this._renderId !== Ms.getRenderId() || this._lastUseSpecular !== Ps || !this._uniformBuffer.useUbo) {
            this._renderId = Ms.getRenderId(), this._lastUseSpecular = Ps;
            const ss = this.getScaledIntensity();
            this.transferToEffect(qs, Ys), this.diffuse.scaleToRef(ss, bs.k.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", bs.k.Color3[0], this.range, Ys), Ps && (this.specular.scaleToRef(ss, bs.k.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", bs.k.Color3[1], this.radius, Ys)), gs = !0
          }
          if (this.transferTexturesToEffect(qs, Ys), Ms.shadowsEnabled && this.shadowEnabled && as) {
            const ss = this.getShadowGenerator(Ms.activeCamera) ?? this.getShadowGenerator();
            ss && (ss.bindShadowLight(Ys, qs), gs = !0)
          }
          gs ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(ss) {
          let Ms = "Name: " + this.name;
          if (Ms += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let qs = 0; qs < this.animations.length; qs++) Ms += ", animation[0]: " + this.animations[qs].toString(ss);
          return Ms
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.WK() || this._resyncMeshes()
        }
        WU(ss) {
          super.WU(ss), this._resyncMeshes()
        }
        getShadowGenerator() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(ss) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return Ys.l.Zero()
        }
        canAffectMesh(ss) {
          return !ss || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(ss)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(ss)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & ss.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & ss.layerMask)))
        }
        dispose(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const ss = this._shadowGenerators.values();
            for (let Ms = ss.next(); !0 !== Ms.done; Ms = ss.next()) {
              Ms.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.kN().stopAnimation(this), this._parentContainer) {
            const ss = this._parentContainer.lights.indexOf(this);
            ss > -1 && this._parentContainer.lights.splice(ss, 1), this._parentContainer = null
          }
          for (const qs of this.kN().meshes) qs._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.kN().removeLight(this), super.dispose(ss, Ms)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(Ms) {
          let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Ps = ss.GetConstructorFromName(this.getTypeID(), Ms, this.kN());
          if (!Ps) return null;
          const as = Xs.e.Clone(Ps, this);
          return Ms && (as.name = Ms), qs && (as.parent = qs), as.WU(this.isEnabled()), this.onClonedObservable.notifyObservers(as), as
        }
        serialize() {
          const ss = Xs.e.Serialize(this);
          if (ss.uniqueId = this.uniqueId, ss.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(ss), this.excludedMeshes.length > 0) {
            ss.excludedMeshesIds = [];
            for (const Ms of this.excludedMeshes) ss.excludedMeshesIds.push(Ms.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            ss.includedOnlyMeshesIds = [];
            for (const Ms of this.includedOnlyMeshes) ss.includedOnlyMeshesIds.push(Ms.id)
          }
          return Xs.e.AppendSerializedAnimations(this, ss), ss.GJ = this.serializeAnimationRanges(), ss.isEnabled = this.isEnabled(), ss
        }
        static GetConstructorFromName(ss, Ms, qs) {
          const Ps = gs.c.Construct("Light_Type_" + ss, Ms, qs);
          return Ps || null
        }
        static Parse(Ms, qs) {
          let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const as = ss.GetConstructorFromName(Ms.type, Ms.name, qs);
          if (!as) return null;
          const Ys = Xs.e.Parse(as, Ms, qs, Ps);
          if (Ms.excludedMeshesIds && (Ys._excludedMeshesIds = Ms.excludedMeshesIds), Ms.includedOnlyMeshesIds && (Ys._includedOnlyMeshesIds = Ms.includedOnlyMeshesIds), void 0 !== Ms.parentId && (Ys._waitingParentId = Ms.parentId), void 0 !== Ms.parentInstanceIndex && (Ys._waitingParentInstanceIndex = Ms.parentInstanceIndex), void 0 !== Ms.falloffType && (Ys.falloffType = Ms.falloffType), void 0 !== Ms.lightmapMode && (Ys.lightmapMode = Ms.lightmapMode), Ms.animations) {
            for (let ss = 0; ss < Ms.animations.length; ss++) {
              const qs = Ms.animations[ss],
                Ps = (0, Fs.b)("BABYLON.Animation");
              Ps && Ys.animations.push(Ps.Parse(qs))
            }
            gs.c.ParseAnimationRanges(Ys, Ms, qs)
          }
          return Ms.autoAnimate && qs.beginAnimation(Ys, Ms.autoAnimateFrom, Ms.autoAnimateTo, Ms.autoAnimateLoop, Ms.autoAnimateSpeed || 1), void 0 !== Ms.isEnabled && Ys.WU(Ms.isEnabled), Ys._onParsed(Ms, qs, Ps), Ys
        }
        _onParsed(ss, Ms) {}
        _hookArrayForExcluded(ss) {
          var Ms = this;
          const qs = ss.push;
          ss.push = function() {
            for (var Ps = arguments.length, as = new Array(Ps), Ys = 0; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
            const bs = qs.apply(ss, as);
            if (Ms._clusteredContainer) return bs;
            for (const ss of as) ss._resyncLightSource(Ms);
            return bs
          };
          const Ps = ss.splice;
          ss.splice = (Ms, qs) => {
            const as = Ps.call(ss, Ms, qs ?? ss.length);
            if (this._clusteredContainer) return as;
            for (const ss of as) ss._resyncLightSource(this);
            return as
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(ss) {
          var Ms = this;
          const qs = ss.push;
          ss.push = function() {
            for (var Ps = arguments.length, as = new Array(Ps), Ys = 0; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
            const bs = qs.apply(ss, as);
            return Ms._resyncMeshes(), bs
          };
          const Ps = ss.splice;
          ss.splice = (Ms, qs) => {
            const as = Ps.call(ss, Ms, qs ?? ss.length);
            return this._resyncMeshes(), as
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const ss of this.kN().meshes) ss._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const ss of this.kN().meshes) - 1 !== ss.lightSources.indexOf(this) && ss._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.kN().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let Ms = 0;
          const qs = this.getTypeID();
          let Ps = this.intensityMode;
          switch (Ps === ss.INTENSITYMODE_AUTOMATIC && (Ps = qs === ss.LIGHTTYPEID_DIRECTIONALLIGHT ? ss.INTENSITYMODE_ILLUMINANCE : ss.INTENSITYMODE_LUMINOUSINTENSITY), qs) {
            case ss.LIGHTTYPEID_POINTLIGHT:
            case ss.LIGHTTYPEID_SPOTLIGHT:
              switch (Ps) {
                case ss.INTENSITYMODE_LUMINOUSPOWER:
                  Ms = 1 / (4 * Math.PI);
                  break;
                case ss.INTENSITYMODE_LUMINOUSINTENSITY:
                  Ms = 1;
                  break;
                case ss.INTENSITYMODE_LUMINANCE:
                  Ms = this.radius * this.radius
              }
              break;
            case ss.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (Ps) {
                case ss.INTENSITYMODE_ILLUMINANCE:
                  Ms = 1;
                  break;
                case ss.INTENSITYMODE_LUMINANCE: {
                  let ss = this.radius;
                  ss = Math.max(ss, .001);
                  Ms = 2 * Math.PI * (1 - Math.cos(ss));
                  break
                }
              }
              break;
            case ss.LIGHTTYPEID_HEMISPHERICLIGHT:
            case ss.LIGHTTYPEID_RECT_AREALIGHT:
              Ms = 1
          }
          return Ms
        }
        _reorderLightsInScene() {
          const ss = this.kN();
          0 != this._renderPriority && (ss.requireLightSorting = !0), this.kN().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, Ms = new WeakMap, (() => {
        const Ms = "function" === typeof Symbol && Symbol.metadata ? Object.create(Es[Symbol.metadata] ?? null) : void 0;
        qs = [(0, as.o)()], ds = [(0, as.o)()], os = [(0, as.M)()], Bs = [(0, as.M)()], Os = [(0, as.M)()], is = [(0, as.M)()], Ds = [(0, as.M)()], ts = [(0, as.M)()], Gs = [(0, as.g)("_reorderLightsInScene")], Zs = [(0, as.M)("shadowEnabled")], Us = [(0, as.M)("excludeWithLayerMask")], Qs = [(0, as.M)("includeOnlyWithLayerMask")], Ws = [(0, as.M)("lightmapMode")], (0, Ps.i)(ss, null, Os, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: ss => "range" in ss,
            get: ss => ss.range
          },
          metadata: Ms
        }, null, cs), (0, Ps.i)(ss, null, is, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensityMode" in ss,
            get: ss => ss.intensityMode
          },
          metadata: Ms
        }, null, cs), (0, Ps.i)(ss, null, Ds, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: ss => "radius" in ss,
            get: ss => ss.radius
          },
          metadata: Ms
        }, null, cs), (0, Ps.i)(ss, null, Gs, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ss => "renderPriority" in ss,
            get: ss => ss.renderPriority,
            set: (ss, Ms) => {
              ss.renderPriority = Ms
            }
          },
          metadata: Ms
        }, ls, As), (0, Ps.i)(null, null, qs, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffuse" in ss,
            get: ss => ss.diffuse,
            set: (ss, Ms) => {
              ss.diffuse = Ms
            }
          },
          metadata: Ms
        }, Ss, ps), (0, Ps.i)(null, null, ds, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: ss => "specular" in ss,
            get: ss => ss.specular,
            set: (ss, Ms) => {
              ss.specular = Ms
            }
          },
          metadata: Ms
        }, Hs, Ks), (0, Ps.i)(null, null, os, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: ss => "falloffType" in ss,
            get: ss => ss.falloffType,
            set: (ss, Ms) => {
              ss.falloffType = Ms
            }
          },
          metadata: Ms
        }, ns, Is), (0, Ps.i)(null, null, Bs, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Ms) => {
              ss.intensity = Ms
            }
          },
          metadata: Ms
        }, ks, xs), (0, Ps.i)(null, null, ts, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ss => "_renderPriority" in ss,
            get: ss => ss._renderPriority,
            set: (ss, Ms) => {
              ss._renderPriority = Ms
            }
          },
          metadata: Ms
        }, Ls, Ts), (0, Ps.i)(null, null, Zs, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "_shadowEnabled" in ss,
            get: ss => ss._shadowEnabled,
            set: (ss, Ms) => {
              ss._shadowEnabled = Ms
            }
          },
          metadata: Ms
        }, fs, Rs), (0, Ps.i)(null, null, Us, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "_excludeWithLayerMask" in ss,
            get: ss => ss._excludeWithLayerMask,
            set: (ss, Ms) => {
              ss._excludeWithLayerMask = Ms
            }
          },
          metadata: Ms
        }, ys, Cs), (0, Ps.i)(null, null, Qs, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "_includeOnlyWithLayerMask" in ss,
            get: ss => ss._includeOnlyWithLayerMask,
            set: (ss, Ms) => {
              ss._includeOnlyWithLayerMask = Ms
            }
          },
          metadata: Ms
        }, es, hs), (0, Ps.i)(null, null, Ws, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_lightmapMode" in ss,
            get: ss => ss._lightmapMode,
            set: (ss, Ms) => {
              ss._lightmapMode = Ms
            }
          },
          metadata: Ms
        }, Ns, us), Ms && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ms
        })
      })(), ss.FALLOFF_DEFAULT = zs.c.FALLOFF_DEFAULT, ss.FALLOFF_PHYSICAL = zs.c.FALLOFF_PHYSICAL, ss.FALLOFF_GLTF = zs.c.FALLOFF_GLTF, ss.FALLOFF_STANDARD = zs.c.FALLOFF_STANDARD, ss.LIGHTMAP_DEFAULT = zs.c.LIGHTMAP_DEFAULT, ss.LIGHTMAP_SPECULAR = zs.c.LIGHTMAP_SPECULAR, ss.LIGHTMAP_SHADOWSONLY = zs.c.LIGHTMAP_SHADOWSONLY, ss.INTENSITYMODE_AUTOMATIC = zs.c.INTENSITYMODE_AUTOMATIC, ss.INTENSITYMODE_LUMINOUSPOWER = zs.c.INTENSITYMODE_LUMINOUSPOWER, ss.INTENSITYMODE_LUMINOUSINTENSITY = zs.c.INTENSITYMODE_LUMINOUSINTENSITY, ss.INTENSITYMODE_ILLUMINANCE = zs.c.INTENSITYMODE_ILLUMINANCE, ss.INTENSITYMODE_LUMINANCE = zs.c.INTENSITYMODE_LUMINANCE, ss.LIGHTTYPEID_POINTLIGHT = zs.c.LIGHTTYPEID_POINTLIGHT, ss.LIGHTTYPEID_DIRECTIONALLIGHT = zs.c.LIGHTTYPEID_DIRECTIONALLIGHT, ss.LIGHTTYPEID_SPOTLIGHT = zs.c.LIGHTTYPEID_SPOTLIGHT, ss.LIGHTTYPEID_HEMISPHERICLIGHT = zs.c.LIGHTTYPEID_HEMISPHERICLIGHT, ss.LIGHTTYPEID_RECT_AREALIGHT = zs.c.LIGHTTYPEID_RECT_AREALIGHT, ss
    })()
  },
  43753: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Xs
    });
    var Ps = qs(43529),
      as = qs(40067),
      Ys = qs(43533),
      bs = qs(40093),
      gs = qs(40091),
      vs = qs(43408),
      Fs = qs(43552);
    class zs {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new bs.d, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new bs.d, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let Xs = (() => {
      var ss;
      let Ms, qs, Xs, ds, os, Bs = [],
        Os = [],
        is = [],
        Ds = [],
        ts = [],
        Gs = [],
        Zs = [],
        Us = [],
        Qs = [],
        Ws = [];
      return ss = class {
        static AddNodeConstructor(ss, Ms) {
          this._NodeConstructors[ss] = Ms
        }
        static Construct(ss, Ms, qs, Ps) {
          const as = this._NodeConstructors[ss];
          return as ? as(Ms, qs, Ps) : null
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
        WK() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(ss) {
          if (this._parentNode === ss) return;
          const Ms = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const Ms = this._parentNode._children.indexOf(this); - 1 !== Ms && this._parentNode._children.splice(Ms, 1), ss || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = ss, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Ms || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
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
              Ms = ss.length - 1;
            ss[this._nodeDataStorage._sceneRootNodesIndex] = ss[Ms], ss[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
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
          this._onDisposeObserver && this.lN.remove(this._onDisposeObserver), this._onDisposeObserver = this.lN.add(ss)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var ss;
          return (ss = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (ss._onEffectiveEnabledStateChangedObservable = new bs.d)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new zs, this.name = (0, Ps.m)(this, Bs, void 0), this.id = ((0, Ps.m)(this, Os), (0, Ps.m)(this, is, void 0)), this.uniqueId = ((0, Ps.m)(this, Ds), (0, Ps.m)(this, ts, void 0)), this.state = ((0, Ps.m)(this, Gs), (0, Ps.m)(this, Zs, "")), this.metadata = ((0, Ps.m)(this, Us), (0, Ps.m)(this, Qs, null)), this._internalMetadata = (0, Ps.m)(this, Ws), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new bs.d, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = as.c.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.lN = new bs.d, this._onDisposeObserver = null, this._behaviors = new Array, this.name = ss, this.id = ss, this._scene = Ms || gs.d.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), qs && this._addToSceneRootNodes()
        }
        kN() {
          return this._scene
        }
        hB() {
          return this._scene.hB()
        }
        addBehavior(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(ss) || (ss.init(), this._scene.isLoading && !Ms ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(ss) && ss.attach(this)
          })) : ss.attach(this), this._behaviors.push(ss)), this
        }
        removeBehavior(ss) {
          const Ms = this._behaviors.indexOf(ss);
          return -1 === Ms || (this._behaviors.splice(Ms, 1), ss.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(ss) {
          for (const Ms of this._behaviors)
            if (Ms.name === ss) return Ms;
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
        dYs(ss) {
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
            Ms = ss ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const qs of this._children) qs._syncParentEnabledState();
          if (ss) {
            const ss = this.isEnabled();
            ss !== Ms && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
          }
        }
        WU(ss) {
          if (this._nodeDataStorage._isEnabled === ss) return;
          const Ms = this._hasEffectiveEnabledStateObservers(),
            qs = Ms ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = ss, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(ss), Ms) {
            const ss = this.isEnabled();
            ss !== qs && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
          }
        }
        isDescendantOf(ss) {
          return !!this.parent && (this.parent === ss || this.parent.isDescendantOf(ss))
        }
        _getDescendants(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            qs = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let Ps = 0; Ps < this._children.length; Ps++) {
              const as = this._children[Ps];
              qs && !qs(as) || ss.push(as), Ms || as._getDescendants(ss, !1, qs)
            }
        }
        getDescendants(ss, Ms) {
          const qs = [];
          return this._getDescendants(qs, ss, Ms), qs
        }
        getChildMeshes(ss, Ms) {
          const qs = [];
          return this._getDescendants(qs, ss, (ss => (!Ms || Ms(ss)) && void 0 !== ss.cullingStrategy)), qs
        }
        getChildren(ss) {
          let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(Ms, ss)
        }
        _setReady(ss) {
          ss !== this._nodeDataStorage._isReady && (ss ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(ss) {
          for (let Ms = 0; Ms < this.animations.length; Ms++) {
            const qs = this.animations[Ms];
            if (qs.name === ss) return qs
          }
          return null
        }
        createAnimationRange(Ms, qs, Ps) {
          if (!this._ranges[Ms]) {
            this._ranges[Ms] = ss._AnimationRangeFactory(Ms, qs, Ps);
            for (let ss = 0, as = this.animations.length; ss < as; ss++) this.animations[ss] && this.animations[ss].createRange(Ms, qs, Ps)
          }
        }
        deleteAnimationRange(ss) {
          let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let qs = 0, Ps = this.animations.length; qs < Ps; qs++) this.animations[qs] && this.animations[qs].deleteRange(ss, Ms);
          this._ranges[ss] = null
        }
        getAnimationRange(ss) {
          return this._ranges[ss] || null
        }
        clone(Ms, qs, Ps) {
          const as = Fs.e.Clone((() => new ss(Ms, this.kN())), this);
          if (qs && (as.parent = qs), !Ps) {
            const ss = this.getDescendants(!0);
            for (let qs = 0; qs < ss.length; qs++) {
              const Ps = ss[qs];
              Ps.clone(Ms + "." + Ps.name, as)
            }
          }
          return as
        }
        getAnimationRanges() {
          const ss = [];
          let Ms;
          for (Ms in this._ranges) ss.push(this._ranges[Ms]);
          return ss
        }
        beginAnimation(ss, Ms, qs, Ps) {
          const as = this.getAnimationRange(ss);
          return as ? this._scene.beginAnimation(this, as.from, as.to, Ms, qs, Ps) : null
        }
        serializeAnimationRanges() {
          const ss = [];
          for (const Ms in this._ranges) {
            const qs = this._ranges[Ms];
            if (!qs) continue;
            const Ps = {};
            Ps.name = Ms, Ps.from = qs.from, Ps.to = qs.to, ss.push(Ps)
          }
          return ss
        }
        computeWorldMatrix(ss) {
          return this._worldMatrix || (this._worldMatrix = as.c.Identity()), this._worldMatrix
        }
        dispose(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !ss) {
            const qs = this.getDescendants(!0);
            for (const Ps of qs) Ps.dispose(ss, Ms)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.lN.notifyObservers(this), this.lN.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const qs of this._behaviors) qs.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(ss, Ms, qs) {
          if (Ms.GJ)
            for (let Ps = 0; Ps < Ms.GJ.length; Ps++) {
              const qs = Ms.GJ[Ps];
              ss.createAnimationRange(qs.name, qs.from, qs.to)
            }
        }
        getHierarchyBoundingVectors() {
          let ss, Ms, qs = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.kN().incrementRenderId(), this.computeWorldMatrix(!0);
          const Ys = this;
          if (Ys.mw && Ys.iH) {
            const qs = Ys.mw();
            ss = qs.boundingBox.minimumWorld.clone(), Ms = qs.boundingBox.maximumWorld.clone()
          } else ss = new as.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), Ms = new as.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (qs) {
            const qs = this.getDescendants(!1);
            for (const Ys of qs) {
              const qs = Ys;
              if (qs.computeWorldMatrix(!0), Ps && !Ps(qs)) continue;
              if (!qs.mw || 0 === qs.getTotalVertices()) continue;
              const bs = qs.mw().boundingBox,
                gs = bs.minimumWorld,
                vs = bs.maximumWorld;
              as.l.CheckExtends(gs, ss, Ms), as.l.CheckExtends(vs, ss, Ms)
            }
          }
          return {
            min: ss,
            max: Ms
          }
        }
      }, (() => {
        const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [(0, Ys.M)()], qs = [(0, Ys.M)()], Xs = [(0, Ys.M)()], ds = [(0, Ys.M)()], os = [(0, Ys.M)()], (0, Ps.i)(null, null, Ms, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, Ms) => {
              ss.name = Ms
            }
          },
          metadata: as
        }, Bs, Os), (0, Ps.i)(null, null, qs, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, Ms) => {
              ss.id = Ms
            }
          },
          metadata: as
        }, is, Ds), (0, Ps.i)(null, null, Xs, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, Ms) => {
              ss.uniqueId = Ms
            }
          },
          metadata: as
        }, ts, Gs), (0, Ps.i)(null, null, ds, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ss => "state" in ss,
            get: ss => ss.state,
            set: (ss, Ms) => {
              ss.state = Ms
            }
          },
          metadata: as
        }, Zs, Us), (0, Ps.i)(null, null, os, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, Ms) => {
              ss.metadata = Ms
            }
          },
          metadata: as
        }, Qs, Ws), as && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: as
        })
      })(), ss._AnimationRangeFactory = (ss, Ms, qs) => {
        throw (0, vs.m)("AnimationRange")
      }, ss._NodeConstructors = {}, ss
    })()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);