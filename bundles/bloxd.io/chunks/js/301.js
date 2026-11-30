export const id = 301;
export const ids = [301];
export const modules = {
  42644: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => as
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(39049),
      Ks = fs(39168),
      ls = fs(42601),
      Fs = fs(42523),
      vs = fs(39095),
      Us = fs(42582),
      Hs = fs(42422);
    let as = (() => {
      var ss, Qs;
      let fs, as, Bs, Os, As, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks = ls.b,
        hs = [],
        Zs = [],
        Ls = [],
        ds = [],
        ts = [],
        rs = [],
        us = [],
        Is = [],
        ps = [],
        xs = [],
        qs = [],
        ms = [],
        is = [],
        Vs = [],
        Es = [],
        zs = [],
        Ys = [],
        gs = [],
        bs = [],
        Ws = [],
        Xs = [];
      return ss = class extends ks {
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
          return (0, Ts.e)(this, Qs, "f")
        }
        set renderPriority(ss) {
          (0, Ts.h)(this, Qs, ss, "f")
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
        getProjectionMatrix(ss, Qs) {
          return null
        }
        constructor(fs, ws, Ds) {
          super(fs, ws, !1), this.diffuse = ((0, Ts.l)(this, hs), (0, Ts.l)(this, Zs, new Ks.d(1, 1, 1))), this.specular = ((0, Ts.l)(this, Ls), (0, Ts.l)(this, ds, new Ks.d(1, 1, 1))), this.falloffType = ((0, Ts.l)(this, ts), (0, Ts.l)(this, rs, ss.FALLOFF_DEFAULT)), this.intensity = ((0, Ts.l)(this, us), (0, Ts.l)(this, Is, 1)), this._range = ((0, Ts.l)(this, ps), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = ss.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, Ts.l)(this, xs, void 0), Qs.set(this, ((0, Ts.l)(this, qs), (0, Ts.l)(this, ms, 0))), this._shadowEnabled = ((0, Ts.l)(this, is), (0, Ts.l)(this, Vs, !0)), this._includedOnlyMeshes = (0, Ts.l)(this, Es), this._excludeWithLayerMask = (0, Ts.l)(this, zs, 0), this._includeOnlyWithLayerMask = ((0, Ts.l)(this, Ys), (0, Ts.l)(this, gs, 0)), this._lightmapMode = ((0, Ts.l)(this, bs), (0, Ts.l)(this, Ws, 0)), this._shadowGenerators = ((0, Ts.l)(this, Xs), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, Ds || this.Rm().addLight(this), this._uniformBuffer = new Fs.c(this.Rm().tO(), void 0, void 0, fs), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], Ds || this._resyncMeshes()
        }
        transferTexturesToEffect(ss, Qs) {
          return this
        }
        _bindLight(ss, Qs, fs, Ts) {
          let ws = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Ds = ss.toString();
          let ls = !1;
          if (this._uniformBuffer.bindToEffect(fs, "Light" + Ds), this._renderId !== Qs.getRenderId() || this._lastUseSpecular !== Ts || !this._uniformBuffer.useUbo) {
            this._renderId = Qs.getRenderId(), this._lastUseSpecular = Ts;
            const ss = this.getScaledIntensity();
            this.transferToEffect(fs, Ds), this.diffuse.scaleToRef(ss, Ks.l.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Ks.l.Color3[0], this.range, Ds), Ts && (this.specular.scaleToRef(ss, Ks.l.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Ks.l.Color3[1], this.radius, Ds)), ls = !0
          }
          if (this.transferTexturesToEffect(fs, Ds), Qs.shadowsEnabled && this.shadowEnabled && ws) {
            const ss = this.getShadowGenerator(Qs.activeCamera) ?? this.getShadowGenerator();
            ss && (ss.bindShadowLight(Ds, fs), ls = !0)
          }
          ls ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(ss) {
          let Qs = "Name: " + this.name;
          if (Qs += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let fs = 0; fs < this.animations.length; fs++) Qs += ", animation[0]: " + this.animations[fs].toString(ss);
          return Qs
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.bZ() || this._resyncMeshes()
        }
        JG(ss) {
          super.JG(ss), this._resyncMeshes()
        }
        getShadowGenerator() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(ss) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return Ds.m.Zero()
        }
        canAffectMesh(ss) {
          return !ss || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(ss)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(ss)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & ss.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & ss.layerMask)))
        }
        dispose(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const ss = this._shadowGenerators.values();
            for (let Qs = ss.next(); !0 !== Qs.done; Qs = ss.next()) {
              Qs.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.Rm().stopAnimation(this), this._parentContainer) {
            const ss = this._parentContainer.lights.indexOf(this);
            ss > -1 && this._parentContainer.lights.splice(ss, 1), this._parentContainer = null
          }
          for (const fs of this.Rm().meshes) fs._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.Rm().removeLight(this), super.dispose(ss, Qs)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(Qs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Ts = ss.GetConstructorFromName(this.getTypeID(), Qs, this.Rm());
          if (!Ts) return null;
          const ws = Hs.e.Clone(Ts, this);
          return Qs && (ws.name = Qs), fs && (ws.parent = fs), ws.JG(this.isEnabled()), this.onClonedObservable.notifyObservers(ws), ws
        }
        serialize() {
          const ss = Hs.e.Serialize(this);
          if (ss.uniqueId = this.uniqueId, ss.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(ss), this.excludedMeshes.length > 0) {
            ss.excludedMeshesIds = [];
            for (const Qs of this.excludedMeshes) ss.excludedMeshesIds.push(Qs.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            ss.includedOnlyMeshesIds = [];
            for (const Qs of this.includedOnlyMeshes) ss.includedOnlyMeshesIds.push(Qs.id)
          }
          return Hs.e.AppendSerializedAnimations(this, ss), ss.DM = this.serializeAnimationRanges(), ss.isEnabled = this.isEnabled(), ss
        }
        static GetConstructorFromName(ss, Qs, fs) {
          const Ts = ls.b.Construct("Light_Type_" + ss, Qs, fs);
          return Ts || null
        }
        static Parse(Qs, fs) {
          let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const ws = ss.GetConstructorFromName(Qs.type, Qs.name, fs);
          if (!ws) return null;
          const Ds = Hs.e.Parse(ws, Qs, fs, Ts);
          if (Qs.excludedMeshesIds && (Ds._excludedMeshesIds = Qs.excludedMeshesIds), Qs.includedOnlyMeshesIds && (Ds._includedOnlyMeshesIds = Qs.includedOnlyMeshesIds), void 0 !== Qs.parentId && (Ds._waitingParentId = Qs.parentId), void 0 !== Qs.parentInstanceIndex && (Ds._waitingParentInstanceIndex = Qs.parentInstanceIndex), void 0 !== Qs.falloffType && (Ds.falloffType = Qs.falloffType), void 0 !== Qs.lightmapMode && (Ds.lightmapMode = Qs.lightmapMode), Qs.animations) {
            for (let ss = 0; ss < Qs.animations.length; ss++) {
              const fs = Qs.animations[ss],
                Ts = (0, vs.d)("BABYLON.Animation");
              Ts && Ds.animations.push(Ts.Parse(fs))
            }
            ls.b.ParseAnimationRanges(Ds, Qs, fs)
          }
          return Qs.autoAnimate && fs.beginAnimation(Ds, Qs.autoAnimateFrom, Qs.autoAnimateTo, Qs.autoAnimateLoop, Qs.autoAnimateSpeed || 1), void 0 !== Qs.isEnabled && Ds.JG(Qs.isEnabled), Ds._onParsed(Qs, fs, Ts), Ds
        }
        _onParsed(ss, Qs) {}
        _hookArrayForExcluded(ss) {
          var Qs = this;
          const fs = ss.push;
          ss.push = function() {
            for (var Ts = arguments.length, ws = new Array(Ts), Ds = 0; Ds < Ts; Ds++) ws[Ds] = arguments[Ds];
            const Ks = fs.apply(ss, ws);
            if (Qs._clusteredContainer) return Ks;
            for (const ss of ws) ss._resyncLightSource(Qs);
            return Ks
          };
          const Ts = ss.splice;
          ss.splice = (Qs, fs) => {
            const ws = Ts.call(ss, Qs, fs ?? ss.length);
            if (this._clusteredContainer) return ws;
            for (const ss of ws) ss._resyncLightSource(this);
            return ws
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(ss) {
          var Qs = this;
          const fs = ss.push;
          ss.push = function() {
            for (var Ts = arguments.length, ws = new Array(Ts), Ds = 0; Ds < Ts; Ds++) ws[Ds] = arguments[Ds];
            const Ks = fs.apply(ss, ws);
            return Qs._resyncMeshes(), Ks
          };
          const Ts = ss.splice;
          ss.splice = (Qs, fs) => {
            const ws = Ts.call(ss, Qs, fs ?? ss.length);
            return this._resyncMeshes(), ws
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const ss of this.Rm().meshes) ss._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const ss of this.Rm().meshes) - 1 !== ss.lightSources.indexOf(this) && ss._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.Rm().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let Qs = 0;
          const fs = this.getTypeID();
          let Ts = this.intensityMode;
          switch (Ts === ss.INTENSITYMODE_AUTOMATIC && (Ts = fs === ss.LIGHTTYPEID_DIRECTIONALLIGHT ? ss.INTENSITYMODE_ILLUMINANCE : ss.INTENSITYMODE_LUMINOUSINTENSITY), fs) {
            case ss.LIGHTTYPEID_POINTLIGHT:
            case ss.LIGHTTYPEID_SPOTLIGHT:
              switch (Ts) {
                case ss.INTENSITYMODE_LUMINOUSPOWER:
                  Qs = 1 / (4 * Math.PI);
                  break;
                case ss.INTENSITYMODE_LUMINOUSINTENSITY:
                  Qs = 1;
                  break;
                case ss.INTENSITYMODE_LUMINANCE:
                  Qs = this.radius * this.radius
              }
              break;
            case ss.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (Ts) {
                case ss.INTENSITYMODE_ILLUMINANCE:
                  Qs = 1;
                  break;
                case ss.INTENSITYMODE_LUMINANCE: {
                  let ss = this.radius;
                  ss = Math.max(ss, .001);
                  Qs = 2 * Math.PI * (1 - Math.cos(ss));
                  break
                }
              }
              break;
            case ss.LIGHTTYPEID_HEMISPHERICLIGHT:
            case ss.LIGHTTYPEID_RECT_AREALIGHT:
              Qs = 1
          }
          return Qs
        }
        _reorderLightsInScene() {
          const ss = this.Rm();
          0 != this._renderPriority && (ss.requireLightSorting = !0), this.Rm().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, Qs = new WeakMap, (() => {
        const Qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(ks[Symbol.metadata] ?? null) : void 0;
        fs = [(0, ws.p)()], as = [(0, ws.p)()], Bs = [(0, ws.J)()], Os = [(0, ws.J)()], As = [(0, ws.J)()], Ms = [(0, ws.J)()], ys = [(0, ws.J)()], es = [(0, ws.J)()], ns = [(0, ws.h)("_reorderLightsInScene")], Ns = [(0, ws.J)("shadowEnabled")], cs = [(0, ws.J)("excludeWithLayerMask")], Gs = [(0, ws.J)("includeOnlyWithLayerMask")], Cs = [(0, ws.J)("lightmapMode")], (0, Ts.i)(ss, null, As, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: ss => "range" in ss,
            get: ss => ss.range
          },
          metadata: Qs
        }, null, hs), (0, Ts.i)(ss, null, Ms, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensityMode" in ss,
            get: ss => ss.intensityMode
          },
          metadata: Qs
        }, null, hs), (0, Ts.i)(ss, null, ys, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: ss => "radius" in ss,
            get: ss => ss.radius
          },
          metadata: Qs
        }, null, hs), (0, Ts.i)(ss, null, ns, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ss => "renderPriority" in ss,
            get: ss => ss.renderPriority,
            set: (ss, Qs) => {
              ss.renderPriority = Qs
            }
          },
          metadata: Qs
        }, ms, is), (0, Ts.i)(null, null, fs, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: ss => "diffuse" in ss,
            get: ss => ss.diffuse,
            set: (ss, Qs) => {
              ss.diffuse = Qs
            }
          },
          metadata: Qs
        }, Zs, Ls), (0, Ts.i)(null, null, as, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: ss => "specular" in ss,
            get: ss => ss.specular,
            set: (ss, Qs) => {
              ss.specular = Qs
            }
          },
          metadata: Qs
        }, ds, ts), (0, Ts.i)(null, null, Bs, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: ss => "falloffType" in ss,
            get: ss => ss.falloffType,
            set: (ss, Qs) => {
              ss.falloffType = Qs
            }
          },
          metadata: Qs
        }, rs, us), (0, Ts.i)(null, null, Os, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "intensity" in ss,
            get: ss => ss.intensity,
            set: (ss, Qs) => {
              ss.intensity = Qs
            }
          },
          metadata: Qs
        }, Is, ps), (0, Ts.i)(null, null, es, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ss => "_renderPriority" in ss,
            get: ss => ss._renderPriority,
            set: (ss, Qs) => {
              ss._renderPriority = Qs
            }
          },
          metadata: Qs
        }, xs, qs), (0, Ts.i)(null, null, Ns, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "_shadowEnabled" in ss,
            get: ss => ss._shadowEnabled,
            set: (ss, Qs) => {
              ss._shadowEnabled = Qs
            }
          },
          metadata: Qs
        }, Vs, Es), (0, Ts.i)(null, null, cs, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "_excludeWithLayerMask" in ss,
            get: ss => ss._excludeWithLayerMask,
            set: (ss, Qs) => {
              ss._excludeWithLayerMask = Qs
            }
          },
          metadata: Qs
        }, zs, Ys), (0, Ts.i)(null, null, Gs, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "_includeOnlyWithLayerMask" in ss,
            get: ss => ss._includeOnlyWithLayerMask,
            set: (ss, Qs) => {
              ss._includeOnlyWithLayerMask = Qs
            }
          },
          metadata: Qs
        }, gs, bs), (0, Ts.i)(null, null, Cs, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_lightmapMode" in ss,
            get: ss => ss._lightmapMode,
            set: (ss, Qs) => {
              ss._lightmapMode = Qs
            }
          },
          metadata: Qs
        }, Ws, Xs), Qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qs
        })
      })(), ss.FALLOFF_DEFAULT = Us.b.FALLOFF_DEFAULT, ss.FALLOFF_PHYSICAL = Us.b.FALLOFF_PHYSICAL, ss.FALLOFF_GLTF = Us.b.FALLOFF_GLTF, ss.FALLOFF_STANDARD = Us.b.FALLOFF_STANDARD, ss.LIGHTMAP_DEFAULT = Us.b.LIGHTMAP_DEFAULT, ss.LIGHTMAP_SPECULAR = Us.b.LIGHTMAP_SPECULAR, ss.LIGHTMAP_SHADOWSONLY = Us.b.LIGHTMAP_SHADOWSONLY, ss.INTENSITYMODE_AUTOMATIC = Us.b.INTENSITYMODE_AUTOMATIC, ss.INTENSITYMODE_LUMINOUSPOWER = Us.b.INTENSITYMODE_LUMINOUSPOWER, ss.INTENSITYMODE_LUMINOUSINTENSITY = Us.b.INTENSITYMODE_LUMINOUSINTENSITY, ss.INTENSITYMODE_ILLUMINANCE = Us.b.INTENSITYMODE_ILLUMINANCE, ss.INTENSITYMODE_LUMINANCE = Us.b.INTENSITYMODE_LUMINANCE, ss.LIGHTTYPEID_POINTLIGHT = Us.b.LIGHTTYPEID_POINTLIGHT, ss.LIGHTTYPEID_DIRECTIONALLIGHT = Us.b.LIGHTTYPEID_DIRECTIONALLIGHT, ss.LIGHTTYPEID_SPOTLIGHT = Us.b.LIGHTTYPEID_SPOTLIGHT, ss.LIGHTTYPEID_HEMISPHERICLIGHT = Us.b.LIGHTTYPEID_HEMISPHERICLIGHT, ss.LIGHTTYPEID_RECT_AREALIGHT = Us.b.LIGHTTYPEID_RECT_AREALIGHT, ss
    })()
  },
  42601: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Hs
    });
    var Ts = fs(42400),
      ws = fs(39049),
      Ds = fs(42406),
      Ks = fs(39081),
      ls = fs(39074),
      Fs = fs(42282),
      vs = fs(42422);
    class Us {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Ks.e, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new Ks.e, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let Hs = (() => {
      var ss;
      let Qs, fs, Hs, as, Bs, Os = [],
        As = [],
        Ms = [],
        ys = [],
        es = [],
        ns = [],
        Ns = [],
        cs = [],
        Gs = [],
        Cs = [];
      return ss = class {
        static AddNodeConstructor(ss, Qs) {
          this._NodeConstructors[ss] = Qs
        }
        static Construct(ss, Qs, fs, Ts) {
          const ws = this._NodeConstructors[ss];
          return ws ? ws(Qs, fs, Ts) : null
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
        bZ() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(ss) {
          if (this._parentNode === ss) return;
          const Qs = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const Qs = this._parentNode._children.indexOf(this); - 1 !== Qs && this._parentNode._children.splice(Qs, 1), ss || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = ss, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Qs || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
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
              Qs = ss.length - 1;
            ss[this._nodeDataStorage._sceneRootNodesIndex] = ss[Qs], ss[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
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
          this._onDisposeObserver && this.sV.remove(this._onDisposeObserver), this._onDisposeObserver = this.sV.add(ss)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var ss;
          return (ss = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (ss._onEffectiveEnabledStateChangedObservable = new Ks.e)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new Us, this.name = (0, Ts.l)(this, Os, void 0), this.id = ((0, Ts.l)(this, As), (0, Ts.l)(this, Ms, void 0)), this.uniqueId = ((0, Ts.l)(this, ys), (0, Ts.l)(this, es, void 0)), this.state = ((0, Ts.l)(this, ns), (0, Ts.l)(this, Ns, "")), this.metadata = ((0, Ts.l)(this, cs), (0, Ts.l)(this, Gs, null)), this._internalMetadata = (0, Ts.l)(this, Cs), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new Ks.e, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = ws.c.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.sV = new Ks.e, this._onDisposeObserver = null, this._behaviors = new Array, this.name = ss, this.id = ss, this._scene = Qs || ls.c.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), fs && this._addToSceneRootNodes()
        }
        Rm() {
          return this._scene
        }
        tO() {
          return this._scene.tO()
        }
        addBehavior(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(ss) || (ss.init(), this._scene.isLoading && !Qs ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(ss) && ss.attach(this)
          })) : ss.attach(this), this._behaviors.push(ss)), this
        }
        removeBehavior(ss) {
          const Qs = this._behaviors.indexOf(ss);
          return -1 === Qs || (this._behaviors.splice(Qs, 1), ss.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(ss) {
          for (const Qs of this._behaviors)
            if (Qs.name === ss) return Qs;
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
        VTs(ss) {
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
            Qs = ss ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const fs of this._children) fs._syncParentEnabledState();
          if (ss) {
            const ss = this.isEnabled();
            ss !== Qs && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
          }
        }
        JG(ss) {
          if (this._nodeDataStorage._isEnabled === ss) return;
          const Qs = this._hasEffectiveEnabledStateObservers(),
            fs = Qs ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = ss, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(ss), Qs) {
            const ss = this.isEnabled();
            ss !== fs && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
          }
        }
        isDescendantOf(ss) {
          return !!this.parent && (this.parent === ss || this.parent.isDescendantOf(ss))
        }
        _getDescendants(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            fs = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let Ts = 0; Ts < this._children.length; Ts++) {
              const ws = this._children[Ts];
              fs && !fs(ws) || ss.push(ws), Qs || ws._getDescendants(ss, !1, fs)
            }
        }
        getDescendants(ss, Qs) {
          const fs = [];
          return this._getDescendants(fs, ss, Qs), fs
        }
        getChildMeshes(ss, Qs) {
          const fs = [];
          return this._getDescendants(fs, ss, (ss => (!Qs || Qs(ss)) && void 0 !== ss.cullingStrategy)), fs
        }
        getChildren(ss) {
          let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(Qs, ss)
        }
        _setReady(ss) {
          ss !== this._nodeDataStorage._isReady && (ss ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(ss) {
          for (let Qs = 0; Qs < this.animations.length; Qs++) {
            const fs = this.animations[Qs];
            if (fs.name === ss) return fs
          }
          return null
        }
        createAnimationRange(Qs, fs, Ts) {
          if (!this._ranges[Qs]) {
            this._ranges[Qs] = ss._AnimationRangeFactory(Qs, fs, Ts);
            for (let ss = 0, ws = this.animations.length; ss < ws; ss++) this.animations[ss] && this.animations[ss].createRange(Qs, fs, Ts)
          }
        }
        deleteAnimationRange(ss) {
          let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let fs = 0, Ts = this.animations.length; fs < Ts; fs++) this.animations[fs] && this.animations[fs].deleteRange(ss, Qs);
          this._ranges[ss] = null
        }
        getAnimationRange(ss) {
          return this._ranges[ss] || null
        }
        clone(Qs, fs, Ts) {
          const ws = vs.e.Clone((() => new ss(Qs, this.Rm())), this);
          if (fs && (ws.parent = fs), !Ts) {
            const ss = this.getDescendants(!0);
            for (let fs = 0; fs < ss.length; fs++) {
              const Ts = ss[fs];
              Ts.clone(Qs + "." + Ts.name, ws)
            }
          }
          return ws
        }
        getAnimationRanges() {
          const ss = [];
          let Qs;
          for (Qs in this._ranges) ss.push(this._ranges[Qs]);
          return ss
        }
        beginAnimation(ss, Qs, fs, Ts) {
          const ws = this.getAnimationRange(ss);
          return ws ? this._scene.beginAnimation(this, ws.from, ws.to, Qs, fs, Ts) : null
        }
        serializeAnimationRanges() {
          const ss = [];
          for (const Qs in this._ranges) {
            const fs = this._ranges[Qs];
            if (!fs) continue;
            const Ts = {};
            Ts.name = Qs, Ts.from = fs.from, Ts.to = fs.to, ss.push(Ts)
          }
          return ss
        }
        computeWorldMatrix(ss) {
          return this._worldMatrix || (this._worldMatrix = ws.c.Identity()), this._worldMatrix
        }
        dispose(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !ss) {
            const fs = this.getDescendants(!0);
            for (const Ts of fs) Ts.dispose(ss, Qs)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.sV.notifyObservers(this), this.sV.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const fs of this._behaviors) fs.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(ss, Qs, fs) {
          if (Qs.DM)
            for (let Ts = 0; Ts < Qs.DM.length; Ts++) {
              const fs = Qs.DM[Ts];
              ss.createAnimationRange(fs.name, fs.from, fs.to)
            }
        }
        getHierarchyBoundingVectors() {
          let ss, Qs, fs = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.Rm().incrementRenderId(), this.computeWorldMatrix(!0);
          const Ds = this;
          if (Ds.XV && Ds.Zk) {
            const fs = Ds.XV();
            ss = fs.boundingBox.minimumWorld.clone(), Qs = fs.boundingBox.maximumWorld.clone()
          } else ss = new ws.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), Qs = new ws.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (fs) {
            const fs = this.getDescendants(!1);
            for (const Ds of fs) {
              const fs = Ds;
              if (fs.computeWorldMatrix(!0), Ts && !Ts(fs)) continue;
              if (!fs.XV || 0 === fs.getTotalVertices()) continue;
              const Ks = fs.XV().boundingBox,
                ls = Ks.minimumWorld,
                Fs = Ks.maximumWorld;
              ws.m.CheckExtends(ls, ss, Qs), ws.m.CheckExtends(Fs, ss, Qs)
            }
          }
          return {
            min: ss,
            max: Qs
          }
        }
      }, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [(0, Ds.J)()], fs = [(0, Ds.J)()], Hs = [(0, Ds.J)()], as = [(0, Ds.J)()], Bs = [(0, Ds.J)()], (0, Ts.i)(null, null, Qs, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, Qs) => {
              ss.name = Qs
            }
          },
          metadata: ws
        }, Os, As), (0, Ts.i)(null, null, fs, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, Qs) => {
              ss.id = Qs
            }
          },
          metadata: ws
        }, Ms, ys), (0, Ts.i)(null, null, Hs, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, Qs) => {
              ss.uniqueId = Qs
            }
          },
          metadata: ws
        }, es, ns), (0, Ts.i)(null, null, as, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ss => "state" in ss,
            get: ss => ss.state,
            set: (ss, Qs) => {
              ss.state = Qs
            }
          },
          metadata: ws
        }, Ns, cs), (0, Ts.i)(null, null, Bs, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, Qs) => {
              ss.metadata = Qs
            }
          },
          metadata: ws
        }, Gs, Cs), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss._AnimationRangeFactory = (ss, Qs, fs) => {
        throw (0, Fs.i)("AnimationRange")
      }, ss._NodeConstructors = {}, ss
    })()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);