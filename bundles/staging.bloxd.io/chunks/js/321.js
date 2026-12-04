export const id = 321;
export const ids = [321];
export const modules = {
  43974: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(40273),
      Ys = xs(40390),
      Xs = xs(43930),
      rs = xs(43853),
      Es = xs(40317),
      qs = xs(43916),
      Ns = xs(43740);
    let Ks = (() => {
      var ss, ds;
      let xs, Ks, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss = Xs.e,
        bs = [],
        Ws = [],
        cs = [],
        Hs = [],
        vs = [],
        Us = [],
        Ts = [],
        ys = [],
        Zs = [],
        Cs = [],
        As = [],
        zs = [],
        as = [],
        ls = [],
        os = [],
        ms = [],
        Is = [],
        Qs = [],
        ks = [],
        Ps = [],
        ns = [];
      return ss = class extends Ss {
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
          return (0, fs.b)(this, ds, "f")
        }
        set renderPriority(ss) {
          (0, fs.d)(this, ds, ss, "f")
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
        getProjectionMatrix(ss, ds) {
          return null
        }
        constructor(xs, Bs, Gs) {
          super(xs, Bs, !1), this.diffuse = ((0, fs.l)(this, bs), (0, fs.l)(this, Ws, new Ys.c(1, 1, 1))), this.specular = ((0, fs.l)(this, cs), (0, fs.l)(this, Hs, new Ys.c(1, 1, 1))), this.falloffType = ((0, fs.l)(this, vs), (0, fs.l)(this, Us, ss.FALLOFF_DEFAULT)), this.intensity = ((0, fs.l)(this, Ts), (0, fs.l)(this, ys, 1)), this._range = ((0, fs.l)(this, Zs), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = ss.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, fs.l)(this, Cs, void 0), ds.set(this, ((0, fs.l)(this, As), (0, fs.l)(this, zs, 0))), this._shadowEnabled = ((0, fs.l)(this, as), (0, fs.l)(this, ls, !0)), this._includedOnlyMeshes = (0, fs.l)(this, os), this._excludeWithLayerMask = (0, fs.l)(this, ms, 0), this._includeOnlyWithLayerMask = ((0, fs.l)(this, Is), (0, fs.l)(this, Qs, 0)), this._lightmapMode = ((0, fs.l)(this, ks), (0, fs.l)(this, Ps, 0)), this._shadowGenerators = ((0, fs.l)(this, ns), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, Gs || this.x_().addLight(this), this._uniformBuffer = new rs.c(this.x_().IK(), void 0, void 0, xs), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], Gs || this._resyncMeshes()
        }
        transferTexturesToEffect(ss, ds) {
          return this
        }
        _bindLight(ss, ds, xs, fs) {
          let Bs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Gs = ss.toString();
          let Xs = !1;
          if (this._uniformBuffer.bindToEffect(xs, "Light" + Gs), this._renderId !== ds.getRenderId() || this._lastUseSpecular !== fs || !this._uniformBuffer.useUbo) {
            this._renderId = ds.getRenderId(), this._lastUseSpecular = fs;
            const ss = this.getScaledIntensity();
            this.transferToEffect(xs, Gs), this.diffuse.scaleToRef(ss, Ys.k.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Ys.k.Color3[0], this.range, Gs), fs && (this.specular.scaleToRef(ss, Ys.k.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Ys.k.Color3[1], this.radius, Gs)), Xs = !0
          }
          if (this.transferTexturesToEffect(xs, Gs), ds.shadowsEnabled && this.shadowEnabled && Bs) {
            const ss = this.getShadowGenerator(ds.activeCamera) ?? this.getShadowGenerator();
            ss && (ss.bindShadowLight(Gs, xs), Xs = !0)
          }
          Xs ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(ss) {
          let ds = "Name: " + this.name;
          if (ds += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let xs = 0; xs < this.animations.length; xs++) ds += ", animation[0]: " + this.animations[xs].toString(ss);
          return ds
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.vy() || this._resyncMeshes()
        }
        dW(ss) {
          super.dW(ss), this._resyncMeshes()
        }
        getShadowGenerator() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(ss) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return Gs.o.Zero()
        }
        canAffectMesh(ss) {
          return !ss || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(ss)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(ss)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & ss.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & ss.layerMask)))
        }
        dispose(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const ss = this._shadowGenerators.values();
            for (let ds = ss.next(); !0 !== ds.done; ds = ss.next()) {
              ds.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.x_().stopAnimation(this), this._parentContainer) {
            const ss = this._parentContainer.lights.indexOf(this);
            ss > -1 && this._parentContainer.lights.splice(ss, 1), this._parentContainer = null
          }
          for (const xs of this.x_().meshes) xs._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.x_().removeLight(this), super.dispose(ss, ds)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(ds) {
          let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const fs = ss.GetConstructorFromName(this.getTypeID(), ds, this.x_());
          if (!fs) return null;
          const Bs = Ns.b.Clone(fs, this);
          return ds && (Bs.name = ds), xs && (Bs.parent = xs), Bs.dW(this.isEnabled()), this.onClonedObservable.notifyObservers(Bs), Bs
        }
        serialize() {
          const ss = Ns.b.Serialize(this);
          if (ss.uniqueId = this.uniqueId, ss.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(ss), this.excludedMeshes.length > 0) {
            ss.excludedMeshesIds = [];
            for (const ds of this.excludedMeshes) ss.excludedMeshesIds.push(ds.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            ss.includedOnlyMeshesIds = [];
            for (const ds of this.includedOnlyMeshes) ss.includedOnlyMeshesIds.push(ds.id)
          }
          return Ns.b.AppendSerializedAnimations(this, ss), ss.pL = this.serializeAnimationRanges(), ss.isEnabled = this.isEnabled(), ss
        }
        static GetConstructorFromName(ss, ds, xs) {
          const fs = Xs.e.Construct("Light_Type_" + ss, ds, xs);
          return fs || null
        }
        static Parse(ds, xs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Bs = ss.GetConstructorFromName(ds.type, ds.name, xs);
          if (!Bs) return null;
          const Gs = Ns.b.Parse(Bs, ds, xs, fs);
          if (ds.excludedMeshesIds && (Gs._excludedMeshesIds = ds.excludedMeshesIds), ds.includedOnlyMeshesIds && (Gs._includedOnlyMeshesIds = ds.includedOnlyMeshesIds), void 0 !== ds.parentId && (Gs._waitingParentId = ds.parentId), void 0 !== ds.parentInstanceIndex && (Gs._waitingParentInstanceIndex = ds.parentInstanceIndex), void 0 !== ds.falloffType && (Gs.falloffType = ds.falloffType), void 0 !== ds.lightmapMode && (Gs.lightmapMode = ds.lightmapMode), ds.animations) {
            for (let ss = 0; ss < ds.animations.length; ss++) {
              const xs = ds.animations[ss],
                fs = (0, Es.c)("BABYLON.Animation");
              fs && Gs.animations.push(fs.Parse(xs))
            }
            Xs.e.ParseAnimationRanges(Gs, ds, xs)
          }
          return ds.autoAnimate && xs.beginAnimation(Gs, ds.autoAnimateFrom, ds.autoAnimateTo, ds.autoAnimateLoop, ds.autoAnimateSpeed || 1), void 0 !== ds.isEnabled && Gs.dW(ds.isEnabled), Gs._onParsed(ds, xs, fs), Gs
        }
        _onParsed(ss, ds) {}
        _hookArrayForExcluded(ss) {
          var ds = this;
          const xs = ss.push;
          ss.push = function() {
            for (var fs = arguments.length, Bs = new Array(fs), Gs = 0; Gs < fs; Gs++) Bs[Gs] = arguments[Gs];
            const Ys = xs.apply(ss, Bs);
            if (ds._clusteredContainer) return Ys;
            for (const ss of Bs) ss._resyncLightSource(ds);
            return Ys
          };
          const fs = ss.splice;
          ss.splice = (ds, xs) => {
            const Bs = fs.call(ss, ds, xs ?? ss.length);
            if (this._clusteredContainer) return Bs;
            for (const ss of Bs) ss._resyncLightSource(this);
            return Bs
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(ss) {
          var ds = this;
          const xs = ss.push;
          ss.push = function() {
            for (var fs = arguments.length, Bs = new Array(fs), Gs = 0; Gs < fs; Gs++) Bs[Gs] = arguments[Gs];
            const Ys = xs.apply(ss, Bs);
            return ds._resyncMeshes(), Ys
          };
          const fs = ss.splice;
          ss.splice = (ds, xs) => {
            const Bs = fs.call(ss, ds, xs ?? ss.length);
            return this._resyncMeshes(), Bs
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const ss of this.x_().meshes) ss._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const ss of this.x_().meshes) - 1 !== ss.lightSources.indexOf(this) && ss._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.x_().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let ds = 0;
          const xs = this.getTypeID();
          let fs = this.intensityMode;
          switch (fs === ss.INTENSITYMODE_AUTOMATIC && (fs = xs === ss.LIGHTTYPEID_DIRECTIONALLIGHT ? ss.INTENSITYMODE_ILLUMINANCE : ss.INTENSITYMODE_LUMINOUSINTENSITY), xs) {
            case ss.LIGHTTYPEID_POINTLIGHT:
            case ss.LIGHTTYPEID_SPOTLIGHT:
              switch (fs) {
                case ss.INTENSITYMODE_LUMINOUSPOWER:
                  ds = 1 / (4 * Math.PI);
                  break;
                case ss.INTENSITYMODE_LUMINOUSINTENSITY:
                  ds = 1;
                  break;
                case ss.INTENSITYMODE_LUMINANCE:
                  ds = this.radius * this.radius
              }
              break;
            case ss.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (fs) {
                case ss.INTENSITYMODE_ILLUMINANCE:
                  ds = 1;
                  break;
                case ss.INTENSITYMODE_LUMINANCE: {
                  let ss = this.radius;
                  ss = Math.max(ss, .001);
                  ds = 2 * Math.PI * (1 - Math.cos(ss));
                  break
                }
              }
              break;
            case ss.LIGHTTYPEID_HEMISPHERICLIGHT:
            case ss.LIGHTTYPEID_RECT_AREALIGHT:
              ds = 1
          }
          return ds
        }
        _reorderLightsInScene() {
          const ss = this.x_();
          0 != this._renderPriority && (ss.requireLightSorting = !0), this.x_().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, ds = new WeakMap, (() => {
        const ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ss[Symbol.metadata] ?? null) : void 0;
        xs = [(0, Bs.p)()], Ks = [(0, Bs.p)()], ws = [(0, Bs.I)()], Ls = [(0, Bs.I)()], Vs = [(0, Bs.I)()], Fs = [(0, Bs.I)()], is = [(0, Bs.I)()], Os = [(0, Bs.I)()], ps = [(0, Bs.e)("_reorderLightsInScene")], us = [(0, Bs.I)("shadowEnabled")], gs = [(0, Bs.I)("excludeWithLayerMask")], es = [(0, Bs.I)("includeOnlyWithLayerMask")], Rs = [(0, Bs.I)("lightmapMode")], (0, fs.h)(ss, null, Vs, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: ss => "range" in ss,
            get: ss => ss.range
          },
          metadata: ds
        }, null, bs), (0, fs.h)(ss, null, Fs, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensityMode" in ss,
            get: ss => ss.intensityMode
          },
          metadata: ds
        }, null, bs), (0, fs.h)(ss, null, is, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: ss => "radius" in ss,
            get: ss => ss.radius
          },
          metadata: ds
        }, null, bs), (0, fs.h)(ss, null, ps, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ss => "renderPriority" in ss,
            get: ss => ss.renderPriority,
            set: (ss, ds) => {
              ss.renderPriority = ds
            }
          },
          metadata: ds
        }, zs, as), (0, fs.h)(null, null, xs, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffuse" in ss,
            get: ss => ss.diffuse,
            set: (ss, ds) => {
              ss.diffuse = ds
            }
          },
          metadata: ds
        }, Ws, cs), (0, fs.h)(null, null, Ks, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: ss => "specular" in ss,
            get: ss => ss.specular,
            set: (ss, ds) => {
              ss.specular = ds
            }
          },
          metadata: ds
        }, Hs, vs), (0, fs.h)(null, null, ws, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: ss => "falloffType" in ss,
            get: ss => ss.falloffType,
            set: (ss, ds) => {
              ss.falloffType = ds
            }
          },
          metadata: ds
        }, Us, Ts), (0, fs.h)(null, null, Ls, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, ds) => {
              ss.intensity = ds
            }
          },
          metadata: ds
        }, ys, Zs), (0, fs.h)(null, null, Os, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ss => "_renderPriority" in ss,
            get: ss => ss._renderPriority,
            set: (ss, ds) => {
              ss._renderPriority = ds
            }
          },
          metadata: ds
        }, Cs, As), (0, fs.h)(null, null, us, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "_shadowEnabled" in ss,
            get: ss => ss._shadowEnabled,
            set: (ss, ds) => {
              ss._shadowEnabled = ds
            }
          },
          metadata: ds
        }, ls, os), (0, fs.h)(null, null, gs, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "_excludeWithLayerMask" in ss,
            get: ss => ss._excludeWithLayerMask,
            set: (ss, ds) => {
              ss._excludeWithLayerMask = ds
            }
          },
          metadata: ds
        }, ms, Is), (0, fs.h)(null, null, es, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "_includeOnlyWithLayerMask" in ss,
            get: ss => ss._includeOnlyWithLayerMask,
            set: (ss, ds) => {
              ss._includeOnlyWithLayerMask = ds
            }
          },
          metadata: ds
        }, Qs, ks), (0, fs.h)(null, null, Rs, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_lightmapMode" in ss,
            get: ss => ss._lightmapMode,
            set: (ss, ds) => {
              ss._lightmapMode = ds
            }
          },
          metadata: ds
        }, Ps, ns), ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ds
        })
      })(), ss.FALLOFF_DEFAULT = qs.d.FALLOFF_DEFAULT, ss.FALLOFF_PHYSICAL = qs.d.FALLOFF_PHYSICAL, ss.FALLOFF_GLTF = qs.d.FALLOFF_GLTF, ss.FALLOFF_STANDARD = qs.d.FALLOFF_STANDARD, ss.LIGHTMAP_DEFAULT = qs.d.LIGHTMAP_DEFAULT, ss.LIGHTMAP_SPECULAR = qs.d.LIGHTMAP_SPECULAR, ss.LIGHTMAP_SHADOWSONLY = qs.d.LIGHTMAP_SHADOWSONLY, ss.INTENSITYMODE_AUTOMATIC = qs.d.INTENSITYMODE_AUTOMATIC, ss.INTENSITYMODE_LUMINOUSPOWER = qs.d.INTENSITYMODE_LUMINOUSPOWER, ss.INTENSITYMODE_LUMINOUSINTENSITY = qs.d.INTENSITYMODE_LUMINOUSINTENSITY, ss.INTENSITYMODE_ILLUMINANCE = qs.d.INTENSITYMODE_ILLUMINANCE, ss.INTENSITYMODE_LUMINANCE = qs.d.INTENSITYMODE_LUMINANCE, ss.LIGHTTYPEID_POINTLIGHT = qs.d.LIGHTTYPEID_POINTLIGHT, ss.LIGHTTYPEID_DIRECTIONALLIGHT = qs.d.LIGHTTYPEID_DIRECTIONALLIGHT, ss.LIGHTTYPEID_SPOTLIGHT = qs.d.LIGHTTYPEID_SPOTLIGHT, ss.LIGHTTYPEID_HEMISPHERICLIGHT = qs.d.LIGHTTYPEID_HEMISPHERICLIGHT, ss.LIGHTTYPEID_RECT_AREALIGHT = qs.d.LIGHTTYPEID_RECT_AREALIGHT, ss
    })()
  },
  43930: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ns
    });
    var fs = xs(43720),
      Bs = xs(40273),
      Gs = xs(43723),
      Ys = xs(40298),
      Xs = xs(40293),
      rs = xs(43610),
      Es = xs(43740);
    class qs {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Ys.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new Ys.c, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let Ns = (() => {
      var ss;
      let ds, xs, Ns, Ks, ws, Ls = [],
        Vs = [],
        Fs = [],
        is = [],
        Os = [],
        ps = [],
        us = [],
        gs = [],
        es = [],
        Rs = [];
      return ss = class {
        static AddNodeConstructor(ss, ds) {
          this._NodeConstructors[ss] = ds
        }
        static Construct(ss, ds, xs, fs) {
          const Bs = this._NodeConstructors[ss];
          return Bs ? Bs(ds, xs, fs) : null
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
        vy() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(ss) {
          if (this._parentNode === ss) return;
          const ds = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const ds = this._parentNode._children.indexOf(this); - 1 !== ds && this._parentNode._children.splice(ds, 1), ss || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = ss, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), ds || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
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
              ds = ss.length - 1;
            ss[this._nodeDataStorage._sceneRootNodesIndex] = ss[ds], ss[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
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
          this._onDisposeObserver && this.f_.remove(this._onDisposeObserver), this._onDisposeObserver = this.f_.add(ss)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var ss;
          return (ss = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (ss._onEffectiveEnabledStateChangedObservable = new Ys.c)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new qs, this.name = (0, fs.l)(this, Ls, void 0), this.id = ((0, fs.l)(this, Vs), (0, fs.l)(this, Fs, void 0)), this.uniqueId = ((0, fs.l)(this, is), (0, fs.l)(this, Os, void 0)), this.state = ((0, fs.l)(this, ps), (0, fs.l)(this, us, "")), this.metadata = ((0, fs.l)(this, gs), (0, fs.l)(this, es, null)), this._internalMetadata = (0, fs.l)(this, Rs), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new Ys.c, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = Bs.d.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.f_ = new Ys.c, this._onDisposeObserver = null, this._behaviors = new Array, this.name = ss, this.id = ss, this._scene = ds || Xs.c.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), xs && this._addToSceneRootNodes()
        }
        x_() {
          return this._scene
        }
        IK() {
          return this._scene.IK()
        }
        addBehavior(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(ss) || (ss.init(), this._scene.isLoading && !ds ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(ss) && ss.attach(this)
          })) : ss.attach(this), this._behaviors.push(ss)), this
        }
        removeBehavior(ss) {
          const ds = this._behaviors.indexOf(ss);
          return -1 === ds || (this._behaviors.splice(ds, 1), ss.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(ss) {
          for (const ds of this._behaviors)
            if (ds.name === ss) return ds;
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
        MJs(ss) {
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
            ds = ss ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const xs of this._children) xs._syncParentEnabledState();
          if (ss) {
            const ss = this.isEnabled();
            ss !== ds && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
          }
        }
        dW(ss) {
          if (this._nodeDataStorage._isEnabled === ss) return;
          const ds = this._hasEffectiveEnabledStateObservers(),
            xs = ds ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = ss, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(ss), ds) {
            const ss = this.isEnabled();
            ss !== xs && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
          }
        }
        isDescendantOf(ss) {
          return !!this.parent && (this.parent === ss || this.parent.isDescendantOf(ss))
        }
        _getDescendants(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            xs = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let fs = 0; fs < this._children.length; fs++) {
              const Bs = this._children[fs];
              xs && !xs(Bs) || ss.push(Bs), ds || Bs._getDescendants(ss, !1, xs)
            }
        }
        getDescendants(ss, ds) {
          const xs = [];
          return this._getDescendants(xs, ss, ds), xs
        }
        getChildMeshes(ss, ds) {
          const xs = [];
          return this._getDescendants(xs, ss, (ss => (!ds || ds(ss)) && void 0 !== ss.cullingStrategy)), xs
        }
        getChildren(ss) {
          let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(ds, ss)
        }
        _setReady(ss) {
          ss !== this._nodeDataStorage._isReady && (ss ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(ss) {
          for (let ds = 0; ds < this.animations.length; ds++) {
            const xs = this.animations[ds];
            if (xs.name === ss) return xs
          }
          return null
        }
        createAnimationRange(ds, xs, fs) {
          if (!this._ranges[ds]) {
            this._ranges[ds] = ss._AnimationRangeFactory(ds, xs, fs);
            for (let ss = 0, Bs = this.animations.length; ss < Bs; ss++) this.animations[ss] && this.animations[ss].createRange(ds, xs, fs)
          }
        }
        deleteAnimationRange(ss) {
          let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let xs = 0, fs = this.animations.length; xs < fs; xs++) this.animations[xs] && this.animations[xs].deleteRange(ss, ds);
          this._ranges[ss] = null
        }
        getAnimationRange(ss) {
          return this._ranges[ss] || null
        }
        clone(ds, xs, fs) {
          const Bs = Es.b.Clone((() => new ss(ds, this.x_())), this);
          if (xs && (Bs.parent = xs), !fs) {
            const ss = this.getDescendants(!0);
            for (let xs = 0; xs < ss.length; xs++) {
              const fs = ss[xs];
              fs.clone(ds + "." + fs.name, Bs)
            }
          }
          return Bs
        }
        getAnimationRanges() {
          const ss = [];
          let ds;
          for (ds in this._ranges) ss.push(this._ranges[ds]);
          return ss
        }
        beginAnimation(ss, ds, xs, fs) {
          const Bs = this.getAnimationRange(ss);
          return Bs ? this._scene.beginAnimation(this, Bs.from, Bs.to, ds, xs, fs) : null
        }
        serializeAnimationRanges() {
          const ss = [];
          for (const ds in this._ranges) {
            const xs = this._ranges[ds];
            if (!xs) continue;
            const fs = {};
            fs.name = ds, fs.from = xs.from, fs.to = xs.to, ss.push(fs)
          }
          return ss
        }
        computeWorldMatrix(ss) {
          return this._worldMatrix || (this._worldMatrix = Bs.d.Identity()), this._worldMatrix
        }
        dispose(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !ss) {
            const xs = this.getDescendants(!0);
            for (const fs of xs) fs.dispose(ss, ds)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.f_.notifyObservers(this), this.f_.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const xs of this._behaviors) xs.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(ss, ds, xs) {
          if (ds.pL)
            for (let fs = 0; fs < ds.pL.length; fs++) {
              const xs = ds.pL[fs];
              ss.createAnimationRange(xs.name, xs.from, xs.to)
            }
        }
        getHierarchyBoundingVectors() {
          let ss, ds, xs = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.x_().incrementRenderId(), this.computeWorldMatrix(!0);
          const Gs = this;
          if (Gs.A_ && Gs.KU) {
            const xs = Gs.A_();
            ss = xs.boundingBox.minimumWorld.clone(), ds = xs.boundingBox.maximumWorld.clone()
          } else ss = new Bs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), ds = new Bs.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (xs) {
            const xs = this.getDescendants(!1);
            for (const Gs of xs) {
              const xs = Gs;
              if (xs.computeWorldMatrix(!0), fs && !fs(xs)) continue;
              if (!xs.A_ || 0 === xs.getTotalVertices()) continue;
              const Ys = xs.A_().boundingBox,
                Xs = Ys.minimumWorld,
                rs = Ys.maximumWorld;
              Bs.o.CheckExtends(Xs, ss, ds), Bs.o.CheckExtends(rs, ss, ds)
            }
          }
          return {
            min: ss,
            max: ds
          }
        }
      }, (() => {
        const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [(0, Gs.I)()], xs = [(0, Gs.I)()], Ns = [(0, Gs.I)()], Ks = [(0, Gs.I)()], ws = [(0, Gs.I)()], (0, fs.h)(null, null, ds, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, ds) => {
              ss.name = ds
            }
          },
          metadata: Bs
        }, Ls, Vs), (0, fs.h)(null, null, xs, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, ds) => {
              ss.id = ds
            }
          },
          metadata: Bs
        }, Fs, is), (0, fs.h)(null, null, Ns, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, ds) => {
              ss.uniqueId = ds
            }
          },
          metadata: Bs
        }, Os, ps), (0, fs.h)(null, null, Ks, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ss => "state" in ss,
            get: ss => ss.state,
            set: (ss, ds) => {
              ss.state = ds
            }
          },
          metadata: Bs
        }, us, gs), (0, fs.h)(null, null, ws, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, ds) => {
              ss.metadata = ds
            }
          },
          metadata: Bs
        }, es, Rs), Bs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Bs
        })
      })(), ss._AnimationRangeFactory = (ss, ds, xs) => {
        throw (0, rs.h)("AnimationRange")
      }, ss._NodeConstructors = {}, ss
    })()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);