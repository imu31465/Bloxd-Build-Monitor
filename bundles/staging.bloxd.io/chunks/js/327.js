export const id = 327;
export const ids = [327];
export const modules = {
  44450: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(40628),
      Sb = Qb(40749),
      rb = Qb(44415),
      fb = Qb(44326),
      mb = Qb(40674),
      Ab = Qb(44395),
      Fb = Qb(44202);
    let wb = (() => {
      var bb, Lb;
      let Qb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb = rb.d,
        gb = [],
        Jb = [],
        eb = [],
        Kb = [],
        pb = [],
        Mb = [],
        ob = [],
        jb = [],
        Ib = [],
        Eb = [],
        Ob = [],
        Bb = [],
        hb = [],
        tb = [],
        Cb = [],
        qb = [],
        ub = [],
        cb = [],
        yb = [],
        Wb = [],
        Db = [];
      return bb = class extends Pb {
        get range() {
          return this._range
        }
        set range(bb) {
          this._range = bb, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(bb) {
          this._intensityMode = bb, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(bb) {
          this._radius = bb, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, Yb.e)(this, Lb, "f")
        }
        set renderPriority(bb) {
          (0, Yb.g)(this, Lb, bb, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(bb) {
          this._shadowEnabled !== bb && (this._shadowEnabled = bb, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(bb) {
          this._includedOnlyMeshes = bb, this._hookArrayForIncludedOnly(bb)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(bb) {
          this._excludedMeshes = bb, this._hookArrayForExcluded(bb)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(bb) {
          this._excludeWithLayerMask = bb, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(bb) {
          this._includeOnlyWithLayerMask = bb, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(bb) {
          this._lightmapMode !== bb && (this._lightmapMode = bb, this._markMeshesAsLightDirty())
        }
        getViewMatrix(bb) {
          return null
        }
        getProjectionMatrix(bb, Lb) {
          return null
        }
        constructor(Qb, Vb, Hb) {
          super(Qb, Vb, !1), this.diffuse = ((0, Yb.l)(this, gb), (0, Yb.l)(this, Jb, new Sb.c(1, 1, 1))), this.specular = ((0, Yb.l)(this, eb), (0, Yb.l)(this, Kb, new Sb.c(1, 1, 1))), this.falloffType = ((0, Yb.l)(this, pb), (0, Yb.l)(this, Mb, bb.FALLOFF_DEFAULT)), this.intensity = ((0, Yb.l)(this, ob), (0, Yb.l)(this, jb, 1)), this._range = ((0, Yb.l)(this, Ib), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = bb.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, Yb.l)(this, Eb, void 0), Lb.set(this, ((0, Yb.l)(this, Ob), (0, Yb.l)(this, Bb, 0))), this._shadowEnabled = ((0, Yb.l)(this, hb), (0, Yb.l)(this, tb, !0)), this._includedOnlyMeshes = (0, Yb.l)(this, Cb), this._excludeWithLayerMask = (0, Yb.l)(this, qb, 0), this._includeOnlyWithLayerMask = ((0, Yb.l)(this, ub), (0, Yb.l)(this, cb, 0)), this._lightmapMode = ((0, Yb.l)(this, yb), (0, Yb.l)(this, Wb, 0)), this._shadowGenerators = ((0, Yb.l)(this, Db), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, Hb || this.N_().addLight(this), this._uniformBuffer = new fb.b(this.N_().MG(), void 0, void 0, Qb), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], Hb || this._resyncMeshes()
        }
        transferTexturesToEffect(bb, Lb) {
          return this
        }
        _bindLight(bb, Lb, Qb, Yb) {
          let Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Hb = bb.toString();
          let rb = !1;
          if (this._uniformBuffer.bindToEffect(Qb, "Light" + Hb), this._renderId !== Lb.getRenderId() || this._lastUseSpecular !== Yb || !this._uniformBuffer.useUbo) {
            this._renderId = Lb.getRenderId(), this._lastUseSpecular = Yb;
            const bb = this.getScaledIntensity();
            this.transferToEffect(Qb, Hb), this.diffuse.scaleToRef(bb, Sb.l.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Sb.l.Color3[0], this.range, Hb), Yb && (this.specular.scaleToRef(bb, Sb.l.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Sb.l.Color3[1], this.radius, Hb)), rb = !0
          }
          if (this.transferTexturesToEffect(Qb, Hb), Lb.shadowsEnabled && this.shadowEnabled && Vb) {
            const bb = this.getShadowGenerator(Lb.activeCamera) ?? this.getShadowGenerator();
            bb && (bb.bindShadowLight(Hb, Qb), rb = !0)
          }
          rb ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(bb) {
          let Lb = "Name: " + this.name;
          if (Lb += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let Qb = 0; Qb < this.animations.length; Qb++) Lb += ", animation[0]: " + this.animations[Qb].toString(bb);
          return Lb
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.nC() || this._resyncMeshes()
        }
        NK(bb) {
          super.NK(bb), this._resyncMeshes()
        }
        getShadowGenerator() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(bb) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return Hb.l.Zero()
        }
        canAffectMesh(bb) {
          return !bb || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(bb)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(bb)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & bb.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & bb.layerMask)))
        }
        dispose(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const bb = this._shadowGenerators.values();
            for (let Lb = bb.next(); !0 !== Lb.done; Lb = bb.next()) {
              Lb.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.N_().stopAnimation(this), this._parentContainer) {
            const bb = this._parentContainer.lights.indexOf(this);
            bb > -1 && this._parentContainer.lights.splice(bb, 1), this._parentContainer = null
          }
          for (const Qb of this.N_().meshes) Qb._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.N_().removeLight(this), super.dispose(bb, Lb)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(Lb) {
          let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Yb = bb.GetConstructorFromName(this.getTypeID(), Lb, this.N_());
          if (!Yb) return null;
          const Vb = Fb.b.Clone(Yb, this);
          return Lb && (Vb.name = Lb), Qb && (Vb.parent = Qb), Vb.NK(this.isEnabled()), this.onClonedObservable.notifyObservers(Vb), Vb
        }
        serialize() {
          const bb = Fb.b.Serialize(this);
          if (bb.uniqueId = this.uniqueId, bb.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(bb), this.excludedMeshes.length > 0) {
            bb.excludedMeshesIds = [];
            for (const Lb of this.excludedMeshes) bb.excludedMeshesIds.push(Lb.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            bb.includedOnlyMeshesIds = [];
            for (const Lb of this.includedOnlyMeshes) bb.includedOnlyMeshesIds.push(Lb.id)
          }
          return Fb.b.AppendSerializedAnimations(this, bb), bb.mk = this.serializeAnimationRanges(), bb.isEnabled = this.isEnabled(), bb
        }
        static GetConstructorFromName(bb, Lb, Qb) {
          const Yb = rb.d.Construct("Light_Type_" + bb, Lb, Qb);
          return Yb || null
        }
        static Parse(Lb, Qb) {
          let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Vb = bb.GetConstructorFromName(Lb.type, Lb.name, Qb);
          if (!Vb) return null;
          const Hb = Fb.b.Parse(Vb, Lb, Qb, Yb);
          if (Lb.excludedMeshesIds && (Hb._excludedMeshesIds = Lb.excludedMeshesIds), Lb.includedOnlyMeshesIds && (Hb._includedOnlyMeshesIds = Lb.includedOnlyMeshesIds), void 0 !== Lb.parentId && (Hb._waitingParentId = Lb.parentId), void 0 !== Lb.parentInstanceIndex && (Hb._waitingParentInstanceIndex = Lb.parentInstanceIndex), void 0 !== Lb.falloffType && (Hb.falloffType = Lb.falloffType), void 0 !== Lb.lightmapMode && (Hb.lightmapMode = Lb.lightmapMode), Lb.animations) {
            for (let bb = 0; bb < Lb.animations.length; bb++) {
              const Qb = Lb.animations[bb],
                Yb = (0, mb.c)("BABYLON.Animation");
              Yb && Hb.animations.push(Yb.Parse(Qb))
            }
            rb.d.ParseAnimationRanges(Hb, Lb, Qb)
          }
          return Lb.autoAnimate && Qb.beginAnimation(Hb, Lb.autoAnimateFrom, Lb.autoAnimateTo, Lb.autoAnimateLoop, Lb.autoAnimateSpeed || 1), void 0 !== Lb.isEnabled && Hb.NK(Lb.isEnabled), Hb._onParsed(Lb, Qb, Yb), Hb
        }
        _onParsed(bb, Lb) {}
        _hookArrayForExcluded(bb) {
          var Lb = this;
          const Qb = bb.push;
          bb.push = function() {
            for (var Yb = arguments.length, Vb = new Array(Yb), Hb = 0; Hb < Yb; Hb++) Vb[Hb] = arguments[Hb];
            const Sb = Qb.apply(bb, Vb);
            if (Lb._clusteredContainer) return Sb;
            for (const bb of Vb) bb._resyncLightSource(Lb);
            return Sb
          };
          const Yb = bb.splice;
          bb.splice = (Lb, Qb) => {
            const Vb = Yb.call(bb, Lb, Qb ?? bb.length);
            if (this._clusteredContainer) return Vb;
            for (const bb of Vb) bb._resyncLightSource(this);
            return Vb
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(bb) {
          var Lb = this;
          const Qb = bb.push;
          bb.push = function() {
            for (var Yb = arguments.length, Vb = new Array(Yb), Hb = 0; Hb < Yb; Hb++) Vb[Hb] = arguments[Hb];
            const Sb = Qb.apply(bb, Vb);
            return Lb._resyncMeshes(), Sb
          };
          const Yb = bb.splice;
          bb.splice = (Lb, Qb) => {
            const Vb = Yb.call(bb, Lb, Qb ?? bb.length);
            return this._resyncMeshes(), Vb
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const bb of this.N_().meshes) bb._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const bb of this.N_().meshes) - 1 !== bb.lightSources.indexOf(this) && bb._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.N_().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let Lb = 0;
          const Qb = this.getTypeID();
          let Yb = this.intensityMode;
          switch (Yb === bb.INTENSITYMODE_AUTOMATIC && (Yb = Qb === bb.LIGHTTYPEID_DIRECTIONALLIGHT ? bb.INTENSITYMODE_ILLUMINANCE : bb.INTENSITYMODE_LUMINOUSINTENSITY), Qb) {
            case bb.LIGHTTYPEID_POINTLIGHT:
            case bb.LIGHTTYPEID_SPOTLIGHT:
              switch (Yb) {
                case bb.INTENSITYMODE_LUMINOUSPOWER:
                  Lb = 1 / (4 * Math.PI);
                  break;
                case bb.INTENSITYMODE_LUMINOUSINTENSITY:
                  Lb = 1;
                  break;
                case bb.INTENSITYMODE_LUMINANCE:
                  Lb = this.radius * this.radius
              }
              break;
            case bb.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (Yb) {
                case bb.INTENSITYMODE_ILLUMINANCE:
                  Lb = 1;
                  break;
                case bb.INTENSITYMODE_LUMINANCE: {
                  let bb = this.radius;
                  bb = Math.max(bb, .001);
                  Lb = 2 * Math.PI * (1 - Math.cos(bb));
                  break
                }
              }
              break;
            case bb.LIGHTTYPEID_HEMISPHERICLIGHT:
            case bb.LIGHTTYPEID_RECT_AREALIGHT:
              Lb = 1
          }
          return Lb
        }
        _reorderLightsInScene() {
          const bb = this.N_();
          0 != this._renderPriority && (bb.requireLightSorting = !0), this.N_().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, Lb = new WeakMap, (() => {
        const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Pb[Symbol.metadata] ?? null) : void 0;
        Qb = [(0, Vb.k)()], wb = [(0, Vb.k)()], Xb = [(0, Vb.E)()], Gb = [(0, Vb.E)()], Tb = [(0, Vb.E)()], kb = [(0, Vb.E)()], ib = [(0, Vb.E)()], ab = [(0, Vb.E)()], lb = [(0, Vb.d)("_reorderLightsInScene")], Nb = [(0, Vb.E)("shadowEnabled")], sb = [(0, Vb.E)("excludeWithLayerMask")], xb = [(0, Vb.E)("includeOnlyWithLayerMask")], zb = [(0, Vb.E)("lightmapMode")], (0, Yb.i)(bb, null, Tb, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: bb => "range" in bb,
            get: bb => bb.range
          },
          metadata: Lb
        }, null, gb), (0, Yb.i)(bb, null, kb, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: bb => "intensityMode" in bb,
            get: bb => bb.intensityMode
          },
          metadata: Lb
        }, null, gb), (0, Yb.i)(bb, null, ib, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: bb => "radius" in bb,
            get: bb => bb.radius
          },
          metadata: Lb
        }, null, gb), (0, Yb.i)(bb, null, lb, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: bb => "renderPriority" in bb,
            get: bb => bb.renderPriority,
            set: (bb, Lb) => {
              bb.renderPriority = Lb
            }
          },
          metadata: Lb
        }, Bb, hb), (0, Yb.i)(null, null, Qb, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: bb => "diffuse" in bb,
            get: bb => bb.diffuse,
            set: (bb, Lb) => {
              bb.diffuse = Lb
            }
          },
          metadata: Lb
        }, Jb, eb), (0, Yb.i)(null, null, wb, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: bb => "specular" in bb,
            get: bb => bb.specular,
            set: (bb, Lb) => {
              bb.specular = Lb
            }
          },
          metadata: Lb
        }, Kb, pb), (0, Yb.i)(null, null, Xb, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: bb => "falloffType" in bb,
            get: bb => bb.falloffType,
            set: (bb, Lb) => {
              bb.falloffType = Lb
            }
          },
          metadata: Lb
        }, Mb, ob), (0, Yb.i)(null, null, Gb, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "intensity" in bb,
            get: bb => bb.intensity,
            set: (bb, Lb) => {
              bb.intensity = Lb
            }
          },
          metadata: Lb
        }, jb, Ib), (0, Yb.i)(null, null, ab, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: bb => "_renderPriority" in bb,
            get: bb => bb._renderPriority,
            set: (bb, Lb) => {
              bb._renderPriority = Lb
            }
          },
          metadata: Lb
        }, Eb, Ob), (0, Yb.i)(null, null, Nb, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "_shadowEnabled" in bb,
            get: bb => bb._shadowEnabled,
            set: (bb, Lb) => {
              bb._shadowEnabled = Lb
            }
          },
          metadata: Lb
        }, tb, Cb), (0, Yb.i)(null, null, sb, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: bb => "_excludeWithLayerMask" in bb,
            get: bb => bb._excludeWithLayerMask,
            set: (bb, Lb) => {
              bb._excludeWithLayerMask = Lb
            }
          },
          metadata: Lb
        }, qb, ub), (0, Yb.i)(null, null, xb, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: bb => "_includeOnlyWithLayerMask" in bb,
            get: bb => bb._includeOnlyWithLayerMask,
            set: (bb, Lb) => {
              bb._includeOnlyWithLayerMask = Lb
            }
          },
          metadata: Lb
        }, cb, yb), (0, Yb.i)(null, null, zb, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: bb => "_lightmapMode" in bb,
            get: bb => bb._lightmapMode,
            set: (bb, Lb) => {
              bb._lightmapMode = Lb
            }
          },
          metadata: Lb
        }, Wb, Db), Lb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lb
        })
      })(), bb.FALLOFF_DEFAULT = Ab.c.FALLOFF_DEFAULT, bb.FALLOFF_PHYSICAL = Ab.c.FALLOFF_PHYSICAL, bb.FALLOFF_GLTF = Ab.c.FALLOFF_GLTF, bb.FALLOFF_STANDARD = Ab.c.FALLOFF_STANDARD, bb.LIGHTMAP_DEFAULT = Ab.c.LIGHTMAP_DEFAULT, bb.LIGHTMAP_SPECULAR = Ab.c.LIGHTMAP_SPECULAR, bb.LIGHTMAP_SHADOWSONLY = Ab.c.LIGHTMAP_SHADOWSONLY, bb.INTENSITYMODE_AUTOMATIC = Ab.c.INTENSITYMODE_AUTOMATIC, bb.INTENSITYMODE_LUMINOUSPOWER = Ab.c.INTENSITYMODE_LUMINOUSPOWER, bb.INTENSITYMODE_LUMINOUSINTENSITY = Ab.c.INTENSITYMODE_LUMINOUSINTENSITY, bb.INTENSITYMODE_ILLUMINANCE = Ab.c.INTENSITYMODE_ILLUMINANCE, bb.INTENSITYMODE_LUMINANCE = Ab.c.INTENSITYMODE_LUMINANCE, bb.LIGHTTYPEID_POINTLIGHT = Ab.c.LIGHTTYPEID_POINTLIGHT, bb.LIGHTTYPEID_DIRECTIONALLIGHT = Ab.c.LIGHTTYPEID_DIRECTIONALLIGHT, bb.LIGHTTYPEID_SPOTLIGHT = Ab.c.LIGHTTYPEID_SPOTLIGHT, bb.LIGHTTYPEID_HEMISPHERICLIGHT = Ab.c.LIGHTTYPEID_HEMISPHERICLIGHT, bb.LIGHTTYPEID_RECT_AREALIGHT = Ab.c.LIGHTTYPEID_RECT_AREALIGHT, bb
    })()
  },
  44415: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Fb
    });
    var Yb = Qb(44185),
      Vb = Qb(40628),
      Hb = Qb(44189),
      Sb = Qb(40655),
      rb = Qb(40647),
      fb = Qb(44066),
      mb = Qb(44202);
    class Ab {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Sb.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new Sb.c, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let Fb = (() => {
      var bb;
      let Lb, Qb, Fb, wb, Xb, Gb = [],
        Tb = [],
        kb = [],
        ib = [],
        ab = [],
        lb = [],
        Nb = [],
        sb = [],
        xb = [],
        zb = [];
      return bb = class {
        static AddNodeConstructor(bb, Lb) {
          this._NodeConstructors[bb] = Lb
        }
        static Construct(bb, Lb, Qb, Yb) {
          const Vb = this._NodeConstructors[bb];
          return Vb ? Vb(Lb, Qb, Yb) : null
        }
        set accessibilityTag(bb) {
          this._accessibilityTag = bb, this.onAccessibilityTagChangedObservable.notifyObservers(bb)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(bb) {
          this._nodeDataStorage._doNotSerialize = bb
        }
        nC() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(bb) {
          if (this._parentNode === bb) return;
          const Lb = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const Lb = this._parentNode._children.indexOf(this); - 1 !== Lb && this._parentNode._children.splice(Lb, 1), bb || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = bb, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Lb || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(bb) {
          this._nodeDataStorage._inheritVisibility = bb
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(bb) {
          this._nodeDataStorage._isVisible = bb
        }
        _serializeAsParent(bb) {
          bb.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const bb = this._scene.rootNodes,
              Lb = bb.length - 1;
            bb[this._nodeDataStorage._sceneRootNodesIndex] = bb[Lb], bb[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(bb) {
          this._animationPropertiesOverride = bb
        }
        getClassName() {
          return "Node"
        }
        set onDispose(bb) {
          this._onDisposeObserver && this.x_.remove(this._onDisposeObserver), this._onDisposeObserver = this.x_.add(bb)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var bb;
          return (bb = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (bb._onEffectiveEnabledStateChangedObservable = new Sb.c)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new Ab, this.name = (0, Yb.l)(this, Gb, void 0), this.id = ((0, Yb.l)(this, Tb), (0, Yb.l)(this, kb, void 0)), this.uniqueId = ((0, Yb.l)(this, ib), (0, Yb.l)(this, ab, void 0)), this.state = ((0, Yb.l)(this, lb), (0, Yb.l)(this, Nb, "")), this.metadata = ((0, Yb.l)(this, sb), (0, Yb.l)(this, xb, null)), this._internalMetadata = (0, Yb.l)(this, zb), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new Sb.c, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = Vb.c.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.x_ = new Sb.c, this._onDisposeObserver = null, this._behaviors = new Array, this.name = bb, this.id = bb, this._scene = Lb || rb.e.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), Qb && this._addToSceneRootNodes()
        }
        N_() {
          return this._scene
        }
        MG() {
          return this._scene.MG()
        }
        addBehavior(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(bb) || (bb.init(), this._scene.isLoading && !Lb ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(bb) && bb.attach(this)
          })) : bb.attach(this), this._behaviors.push(bb)), this
        }
        removeBehavior(bb) {
          const Lb = this._behaviors.indexOf(bb);
          return -1 === Lb || (this._behaviors.splice(Lb, 1), bb.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(bb) {
          for (const Lb of this._behaviors)
            if (Lb.name === bb) return Lb;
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
        updateCache(bb) {
          !bb && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(bb) {
          return this.parent ? this.parent._getActionManagerForTrigger(bb, !1) : null
        }
        _updateCache(bb) {}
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
        qHb(bb) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const bb = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!bb && bb.hasObservers()
        }
        _syncParentEnabledState() {
          const bb = this._hasEffectiveEnabledStateObservers(),
            Lb = bb ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const Qb of this._children) Qb._syncParentEnabledState();
          if (bb) {
            const bb = this.isEnabled();
            bb !== Lb && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(bb)
          }
        }
        NK(bb) {
          if (this._nodeDataStorage._isEnabled === bb) return;
          const Lb = this._hasEffectiveEnabledStateObservers(),
            Qb = Lb ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = bb, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(bb), Lb) {
            const bb = this.isEnabled();
            bb !== Qb && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(bb)
          }
        }
        isDescendantOf(bb) {
          return !!this.parent && (this.parent === bb || this.parent.isDescendantOf(bb))
        }
        _getDescendants(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let Yb = 0; Yb < this._children.length; Yb++) {
              const Vb = this._children[Yb];
              Qb && !Qb(Vb) || bb.push(Vb), Lb || Vb._getDescendants(bb, !1, Qb)
            }
        }
        getDescendants(bb, Lb) {
          const Qb = [];
          return this._getDescendants(Qb, bb, Lb), Qb
        }
        getChildMeshes(bb, Lb) {
          const Qb = [];
          return this._getDescendants(Qb, bb, (bb => (!Lb || Lb(bb)) && void 0 !== bb.cullingStrategy)), Qb
        }
        getChildren(bb) {
          let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(Lb, bb)
        }
        _setReady(bb) {
          bb !== this._nodeDataStorage._isReady && (bb ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(bb) {
          for (let Lb = 0; Lb < this.animations.length; Lb++) {
            const Qb = this.animations[Lb];
            if (Qb.name === bb) return Qb
          }
          return null
        }
        createAnimationRange(Lb, Qb, Yb) {
          if (!this._ranges[Lb]) {
            this._ranges[Lb] = bb._AnimationRangeFactory(Lb, Qb, Yb);
            for (let bb = 0, Vb = this.animations.length; bb < Vb; bb++) this.animations[bb] && this.animations[bb].createRange(Lb, Qb, Yb)
          }
        }
        deleteAnimationRange(bb) {
          let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let Qb = 0, Yb = this.animations.length; Qb < Yb; Qb++) this.animations[Qb] && this.animations[Qb].deleteRange(bb, Lb);
          this._ranges[bb] = null
        }
        getAnimationRange(bb) {
          return this._ranges[bb] || null
        }
        clone(Lb, Qb, Yb) {
          const Vb = mb.b.Clone((() => new bb(Lb, this.N_())), this);
          if (Qb && (Vb.parent = Qb), !Yb) {
            const bb = this.getDescendants(!0);
            for (let Qb = 0; Qb < bb.length; Qb++) {
              const Yb = bb[Qb];
              Yb.clone(Lb + "." + Yb.name, Vb)
            }
          }
          return Vb
        }
        getAnimationRanges() {
          const bb = [];
          let Lb;
          for (Lb in this._ranges) bb.push(this._ranges[Lb]);
          return bb
        }
        beginAnimation(bb, Lb, Qb, Yb) {
          const Vb = this.getAnimationRange(bb);
          return Vb ? this._scene.beginAnimation(this, Vb.from, Vb.to, Lb, Qb, Yb) : null
        }
        serializeAnimationRanges() {
          const bb = [];
          for (const Lb in this._ranges) {
            const Qb = this._ranges[Lb];
            if (!Qb) continue;
            const Yb = {};
            Yb.name = Lb, Yb.from = Qb.from, Yb.to = Qb.to, bb.push(Yb)
          }
          return bb
        }
        computeWorldMatrix(bb) {
          return this._worldMatrix || (this._worldMatrix = Vb.c.Identity()), this._worldMatrix
        }
        dispose(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !bb) {
            const Qb = this.getDescendants(!0);
            for (const Yb of Qb) Yb.dispose(bb, Lb)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.x_.notifyObservers(this), this.x_.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const Qb of this._behaviors) Qb.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(bb, Lb, Qb) {
          if (Lb.mk)
            for (let Yb = 0; Yb < Lb.mk.length; Yb++) {
              const Qb = Lb.mk[Yb];
              bb.createAnimationRange(Qb.name, Qb.from, Qb.to)
            }
        }
        getHierarchyBoundingVectors() {
          let bb, Lb, Qb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.N_().incrementRenderId(), this.computeWorldMatrix(!0);
          const Hb = this;
          if (Hb.W9 && Hb.bC) {
            const Qb = Hb.W9();
            bb = Qb.boundingBox.minimumWorld.clone(), Lb = Qb.boundingBox.maximumWorld.clone()
          } else bb = new Vb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), Lb = new Vb.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (Qb) {
            const Qb = this.getDescendants(!1);
            for (const Hb of Qb) {
              const Qb = Hb;
              if (Qb.computeWorldMatrix(!0), Yb && !Yb(Qb)) continue;
              if (!Qb.W9 || 0 === Qb.getTotalVertices()) continue;
              const Sb = Qb.W9().boundingBox,
                rb = Sb.minimumWorld,
                fb = Sb.maximumWorld;
              Vb.l.CheckExtends(rb, bb, Lb), Vb.l.CheckExtends(fb, bb, Lb)
            }
          }
          return {
            min: bb,
            max: Lb
          }
        }
      }, (() => {
        const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [(0, Hb.E)()], Qb = [(0, Hb.E)()], Fb = [(0, Hb.E)()], wb = [(0, Hb.E)()], Xb = [(0, Hb.E)()], (0, Yb.i)(null, null, Lb, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: bb => "name" in bb,
            get: bb => bb.name,
            set: (bb, Lb) => {
              bb.name = Lb
            }
          },
          metadata: Vb
        }, Gb, Tb), (0, Yb.i)(null, null, Qb, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: bb => "id" in bb,
            get: bb => bb.id,
            set: (bb, Lb) => {
              bb.id = Lb
            }
          },
          metadata: Vb
        }, kb, ib), (0, Yb.i)(null, null, Fb, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: bb => "uniqueId" in bb,
            get: bb => bb.uniqueId,
            set: (bb, Lb) => {
              bb.uniqueId = Lb
            }
          },
          metadata: Vb
        }, ab, lb), (0, Yb.i)(null, null, wb, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: bb => "state" in bb,
            get: bb => bb.state,
            set: (bb, Lb) => {
              bb.state = Lb
            }
          },
          metadata: Vb
        }, Nb, sb), (0, Yb.i)(null, null, Xb, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: bb => "metadata" in bb,
            get: bb => bb.metadata,
            set: (bb, Lb) => {
              bb.metadata = Lb
            }
          },
          metadata: Vb
        }, xb, zb), Vb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Vb
        })
      })(), bb._AnimationRangeFactory = (bb, Lb, Qb) => {
        throw (0, fb.h)("AnimationRange")
      }, bb._NodeConstructors = {}, bb
    })()
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);