export const id = 308;
export const ids = [308];
export const modules = {
  43042: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => yr
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(39282),
      Cr = tr(39406),
      br = tr(42988),
      kr = tr(42901),
      Sr = tr(39332),
      Rr = tr(42961),
      Nr = tr(42797);
    let yr = (() => {
      var rr, Lr;
      let tr, yr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, lr = br.d,
        fr = [],
        ur = [],
        Hr = [],
        Er = [],
        Yr = [],
        Fr = [],
        ir = [],
        nr = [],
        Dr = [],
        Tr = [],
        Jr = [],
        Wr = [],
        Pr = [],
        or = [],
        Or = [],
        Ar = [],
        dr = [],
        Ir = [],
        Xr = [],
        Mr = [],
        hr = [];
      return rr = class extends lr {
        get range() {
          return this._range
        }
        set range(rr) {
          this._range = rr, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(rr) {
          this._intensityMode = rr, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(rr) {
          this._radius = rr, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, pr.c)(this, Lr, "f")
        }
        set renderPriority(rr) {
          (0, pr.g)(this, Lr, rr, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(rr) {
          this._shadowEnabled !== rr && (this._shadowEnabled = rr, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(rr) {
          this._includedOnlyMeshes = rr, this._hookArrayForIncludedOnly(rr)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(rr) {
          this._excludedMeshes = rr, this._hookArrayForExcluded(rr)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(rr) {
          this._excludeWithLayerMask = rr, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(rr) {
          this._includeOnlyWithLayerMask = rr, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(rr) {
          this._lightmapMode !== rr && (this._lightmapMode = rr, this._markMeshesAsLightDirty())
        }
        getViewMatrix(rr) {
          return null
        }
        getProjectionMatrix(rr, Lr) {
          return null
        }
        constructor(tr, sr, Kr) {
          super(tr, sr, !1), this.diffuse = ((0, pr.j)(this, fr), (0, pr.j)(this, ur, new Cr.d(1, 1, 1))), this.specular = ((0, pr.j)(this, Hr), (0, pr.j)(this, Er, new Cr.d(1, 1, 1))), this.falloffType = ((0, pr.j)(this, Yr), (0, pr.j)(this, Fr, rr.FALLOFF_DEFAULT)), this.intensity = ((0, pr.j)(this, ir), (0, pr.j)(this, nr, 1)), this._range = ((0, pr.j)(this, Dr), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = rr.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, pr.j)(this, Tr, void 0), Lr.set(this, ((0, pr.j)(this, Jr), (0, pr.j)(this, Wr, 0))), this._shadowEnabled = ((0, pr.j)(this, Pr), (0, pr.j)(this, or, !0)), this._includedOnlyMeshes = (0, pr.j)(this, Or), this._excludeWithLayerMask = (0, pr.j)(this, Ar, 0), this._includeOnlyWithLayerMask = ((0, pr.j)(this, dr), (0, pr.j)(this, Ir, 0)), this._lightmapMode = ((0, pr.j)(this, Xr), (0, pr.j)(this, Mr, 0)), this._shadowGenerators = ((0, pr.j)(this, hr), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, Kr || this.rM().addLight(this), this._uniformBuffer = new kr.e(this.rM().zB(), void 0, void 0, tr), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], Kr || this._resyncMeshes()
        }
        transferTexturesToEffect(rr, Lr) {
          return this
        }
        _bindLight(rr, Lr, tr, pr) {
          let sr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Kr = rr.toString();
          let br = !1;
          if (this._uniformBuffer.bindToEffect(tr, "Light" + Kr), this._renderId !== Lr.getRenderId() || this._lastUseSpecular !== pr || !this._uniformBuffer.useUbo) {
            this._renderId = Lr.getRenderId(), this._lastUseSpecular = pr;
            const rr = this.getScaledIntensity();
            this.transferToEffect(tr, Kr), this.diffuse.scaleToRef(rr, Cr.k.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Cr.k.Color3[0], this.range, Kr), pr && (this.specular.scaleToRef(rr, Cr.k.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Cr.k.Color3[1], this.radius, Kr)), br = !0
          }
          if (this.transferTexturesToEffect(tr, Kr), Lr.shadowsEnabled && this.shadowEnabled && sr) {
            const rr = this.getShadowGenerator(Lr.activeCamera) ?? this.getShadowGenerator();
            rr && (rr.bindShadowLight(Kr, tr), br = !0)
          }
          br ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(rr) {
          let Lr = "Name: " + this.name;
          if (Lr += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let tr = 0; tr < this.animations.length; tr++) Lr += ", animation[0]: " + this.animations[tr].toString(rr);
          return Lr
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.fn() || this._resyncMeshes()
        }
        UH(rr) {
          super.UH(rr), this._resyncMeshes()
        }
        getShadowGenerator() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(rr) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return Kr.r.Zero()
        }
        canAffectMesh(rr) {
          return !rr || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(rr)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(rr)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & rr.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & rr.layerMask)))
        }
        dispose(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const rr = this._shadowGenerators.values();
            for (let Lr = rr.next(); !0 !== Lr.done; Lr = rr.next()) {
              Lr.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.rM().stopAnimation(this), this._parentContainer) {
            const rr = this._parentContainer.lights.indexOf(this);
            rr > -1 && this._parentContainer.lights.splice(rr, 1), this._parentContainer = null
          }
          for (const tr of this.rM().meshes) tr._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.rM().removeLight(this), super.dispose(rr, Lr)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(Lr) {
          let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const pr = rr.GetConstructorFromName(this.getTypeID(), Lr, this.rM());
          if (!pr) return null;
          const sr = Nr.e.Clone(pr, this);
          return Lr && (sr.name = Lr), tr && (sr.parent = tr), sr.UH(this.isEnabled()), this.onClonedObservable.notifyObservers(sr), sr
        }
        serialize() {
          const rr = Nr.e.Serialize(this);
          if (rr.uniqueId = this.uniqueId, rr.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(rr), this.excludedMeshes.length > 0) {
            rr.excludedMeshesIds = [];
            for (const Lr of this.excludedMeshes) rr.excludedMeshesIds.push(Lr.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            rr.includedOnlyMeshesIds = [];
            for (const Lr of this.includedOnlyMeshes) rr.includedOnlyMeshesIds.push(Lr.id)
          }
          return Nr.e.AppendSerializedAnimations(this, rr), rr.Ye = this.serializeAnimationRanges(), rr.isEnabled = this.isEnabled(), rr
        }
        static GetConstructorFromName(rr, Lr, tr) {
          const pr = br.d.Construct("Light_Type_" + rr, Lr, tr);
          return pr || null
        }
        static Parse(Lr, tr) {
          let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const sr = rr.GetConstructorFromName(Lr.type, Lr.name, tr);
          if (!sr) return null;
          const Kr = Nr.e.Parse(sr, Lr, tr, pr);
          if (Lr.excludedMeshesIds && (Kr._excludedMeshesIds = Lr.excludedMeshesIds), Lr.includedOnlyMeshesIds && (Kr._includedOnlyMeshesIds = Lr.includedOnlyMeshesIds), void 0 !== Lr.parentId && (Kr._waitingParentId = Lr.parentId), void 0 !== Lr.parentInstanceIndex && (Kr._waitingParentInstanceIndex = Lr.parentInstanceIndex), void 0 !== Lr.falloffType && (Kr.falloffType = Lr.falloffType), void 0 !== Lr.lightmapMode && (Kr.lightmapMode = Lr.lightmapMode), Lr.animations) {
            for (let rr = 0; rr < Lr.animations.length; rr++) {
              const tr = Lr.animations[rr],
                pr = (0, Sr.d)("BABYLON.Animation");
              pr && Kr.animations.push(pr.Parse(tr))
            }
            br.d.ParseAnimationRanges(Kr, Lr, tr)
          }
          return Lr.autoAnimate && tr.beginAnimation(Kr, Lr.autoAnimateFrom, Lr.autoAnimateTo, Lr.autoAnimateLoop, Lr.autoAnimateSpeed || 1), void 0 !== Lr.isEnabled && Kr.UH(Lr.isEnabled), Kr._onParsed(Lr, tr, pr), Kr
        }
        _onParsed(rr, Lr) {}
        _hookArrayForExcluded(rr) {
          var Lr = this;
          const tr = rr.push;
          rr.push = function() {
            for (var pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
            const Cr = tr.apply(rr, sr);
            if (Lr._clusteredContainer) return Cr;
            for (const rr of sr) rr._resyncLightSource(Lr);
            return Cr
          };
          const pr = rr.splice;
          rr.splice = (Lr, tr) => {
            const sr = pr.call(rr, Lr, tr ?? rr.length);
            if (this._clusteredContainer) return sr;
            for (const rr of sr) rr._resyncLightSource(this);
            return sr
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(rr) {
          var Lr = this;
          const tr = rr.push;
          rr.push = function() {
            for (var pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
            const Cr = tr.apply(rr, sr);
            return Lr._resyncMeshes(), Cr
          };
          const pr = rr.splice;
          rr.splice = (Lr, tr) => {
            const sr = pr.call(rr, Lr, tr ?? rr.length);
            return this._resyncMeshes(), sr
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const rr of this.rM().meshes) rr._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const rr of this.rM().meshes) - 1 !== rr.lightSources.indexOf(this) && rr._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.rM().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let Lr = 0;
          const tr = this.getTypeID();
          let pr = this.intensityMode;
          switch (pr === rr.INTENSITYMODE_AUTOMATIC && (pr = tr === rr.LIGHTTYPEID_DIRECTIONALLIGHT ? rr.INTENSITYMODE_ILLUMINANCE : rr.INTENSITYMODE_LUMINOUSINTENSITY), tr) {
            case rr.LIGHTTYPEID_POINTLIGHT:
            case rr.LIGHTTYPEID_SPOTLIGHT:
              switch (pr) {
                case rr.INTENSITYMODE_LUMINOUSPOWER:
                  Lr = 1 / (4 * Math.PI);
                  break;
                case rr.INTENSITYMODE_LUMINOUSINTENSITY:
                  Lr = 1;
                  break;
                case rr.INTENSITYMODE_LUMINANCE:
                  Lr = this.radius * this.radius
              }
              break;
            case rr.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (pr) {
                case rr.INTENSITYMODE_ILLUMINANCE:
                  Lr = 1;
                  break;
                case rr.INTENSITYMODE_LUMINANCE: {
                  let rr = this.radius;
                  rr = Math.max(rr, .001);
                  Lr = 2 * Math.PI * (1 - Math.cos(rr));
                  break
                }
              }
              break;
            case rr.LIGHTTYPEID_HEMISPHERICLIGHT:
            case rr.LIGHTTYPEID_RECT_AREALIGHT:
              Lr = 1
          }
          return Lr
        }
        _reorderLightsInScene() {
          const rr = this.rM();
          0 != this._renderPriority && (rr.requireLightSorting = !0), this.rM().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, Lr = new WeakMap, (() => {
        const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(lr[Symbol.metadata] ?? null) : void 0;
        tr = [(0, sr.o)()], yr = [(0, sr.o)()], qr = [(0, sr.T)()], Br = [(0, sr.T)()], ar = [(0, sr.T)()], er = [(0, sr.T)()], Zr = [(0, sr.T)()], vr = [(0, sr.T)()], wr = [(0, sr.h)("_reorderLightsInScene")], xr = [(0, sr.T)("shadowEnabled")], jr = [(0, sr.T)("excludeWithLayerMask")], gr = [(0, sr.T)("includeOnlyWithLayerMask")], cr = [(0, sr.T)("lightmapMode")], (0, pr.h)(rr, null, ar, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: rr => "range" in rr,
            get: rr => rr.range
          },
          metadata: Lr
        }, null, fr), (0, pr.h)(rr, null, er, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: rr => "intensityMode" in rr,
            get: rr => rr.intensityMode
          },
          metadata: Lr
        }, null, fr), (0, pr.h)(rr, null, Zr, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: rr => "radius" in rr,
            get: rr => rr.radius
          },
          metadata: Lr
        }, null, fr), (0, pr.h)(rr, null, wr, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: rr => "renderPriority" in rr,
            get: rr => rr.renderPriority,
            set: (rr, Lr) => {
              rr.renderPriority = Lr
            }
          },
          metadata: Lr
        }, Wr, Pr), (0, pr.h)(null, null, tr, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: rr => "diffuse" in rr,
            get: rr => rr.diffuse,
            set: (rr, Lr) => {
              rr.diffuse = Lr
            }
          },
          metadata: Lr
        }, ur, Hr), (0, pr.h)(null, null, yr, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: rr => "specular" in rr,
            get: rr => rr.specular,
            set: (rr, Lr) => {
              rr.specular = Lr
            }
          },
          metadata: Lr
        }, Er, Yr), (0, pr.h)(null, null, qr, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: rr => "falloffType" in rr,
            get: rr => rr.falloffType,
            set: (rr, Lr) => {
              rr.falloffType = Lr
            }
          },
          metadata: Lr
        }, Fr, ir), (0, pr.h)(null, null, Br, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "intensity" in rr,
            get: rr => rr.intensity,
            set: (rr, Lr) => {
              rr.intensity = Lr
            }
          },
          metadata: Lr
        }, nr, Dr), (0, pr.h)(null, null, vr, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: rr => "_renderPriority" in rr,
            get: rr => rr._renderPriority,
            set: (rr, Lr) => {
              rr._renderPriority = Lr
            }
          },
          metadata: Lr
        }, Tr, Jr), (0, pr.h)(null, null, xr, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "_shadowEnabled" in rr,
            get: rr => rr._shadowEnabled,
            set: (rr, Lr) => {
              rr._shadowEnabled = Lr
            }
          },
          metadata: Lr
        }, or, Or), (0, pr.h)(null, null, jr, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: rr => "_excludeWithLayerMask" in rr,
            get: rr => rr._excludeWithLayerMask,
            set: (rr, Lr) => {
              rr._excludeWithLayerMask = Lr
            }
          },
          metadata: Lr
        }, Ar, dr), (0, pr.h)(null, null, gr, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: rr => "_includeOnlyWithLayerMask" in rr,
            get: rr => rr._includeOnlyWithLayerMask,
            set: (rr, Lr) => {
              rr._includeOnlyWithLayerMask = Lr
            }
          },
          metadata: Lr
        }, Ir, Xr), (0, pr.h)(null, null, cr, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: rr => "_lightmapMode" in rr,
            get: rr => rr._lightmapMode,
            set: (rr, Lr) => {
              rr._lightmapMode = Lr
            }
          },
          metadata: Lr
        }, Mr, hr), Lr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lr
        })
      })(), rr.FALLOFF_DEFAULT = Rr.c.FALLOFF_DEFAULT, rr.FALLOFF_PHYSICAL = Rr.c.FALLOFF_PHYSICAL, rr.FALLOFF_GLTF = Rr.c.FALLOFF_GLTF, rr.FALLOFF_STANDARD = Rr.c.FALLOFF_STANDARD, rr.LIGHTMAP_DEFAULT = Rr.c.LIGHTMAP_DEFAULT, rr.LIGHTMAP_SPECULAR = Rr.c.LIGHTMAP_SPECULAR, rr.LIGHTMAP_SHADOWSONLY = Rr.c.LIGHTMAP_SHADOWSONLY, rr.INTENSITYMODE_AUTOMATIC = Rr.c.INTENSITYMODE_AUTOMATIC, rr.INTENSITYMODE_LUMINOUSPOWER = Rr.c.INTENSITYMODE_LUMINOUSPOWER, rr.INTENSITYMODE_LUMINOUSINTENSITY = Rr.c.INTENSITYMODE_LUMINOUSINTENSITY, rr.INTENSITYMODE_ILLUMINANCE = Rr.c.INTENSITYMODE_ILLUMINANCE, rr.INTENSITYMODE_LUMINANCE = Rr.c.INTENSITYMODE_LUMINANCE, rr.LIGHTTYPEID_POINTLIGHT = Rr.c.LIGHTTYPEID_POINTLIGHT, rr.LIGHTTYPEID_DIRECTIONALLIGHT = Rr.c.LIGHTTYPEID_DIRECTIONALLIGHT, rr.LIGHTTYPEID_SPOTLIGHT = Rr.c.LIGHTTYPEID_SPOTLIGHT, rr.LIGHTTYPEID_HEMISPHERICLIGHT = Rr.c.LIGHTTYPEID_HEMISPHERICLIGHT, rr.LIGHTTYPEID_RECT_AREALIGHT = Rr.c.LIGHTTYPEID_RECT_AREALIGHT, rr
    })()
  },
  42988: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Nr
    });
    var pr = tr(42778),
      sr = tr(39282),
      Kr = tr(42784),
      Cr = tr(39312),
      br = tr(39303),
      kr = tr(42666),
      Sr = tr(42797);
    class Rr {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Cr.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new Cr.c, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let Nr = (() => {
      var rr;
      let Lr, tr, Nr, yr, qr, Br = [],
        ar = [],
        er = [],
        Zr = [],
        vr = [],
        wr = [],
        xr = [],
        jr = [],
        gr = [],
        cr = [];
      return rr = class {
        static AddNodeConstructor(rr, Lr) {
          this._NodeConstructors[rr] = Lr
        }
        static Construct(rr, Lr, tr, pr) {
          const sr = this._NodeConstructors[rr];
          return sr ? sr(Lr, tr, pr) : null
        }
        set accessibilityTag(rr) {
          this._accessibilityTag = rr, this.onAccessibilityTagChangedObservable.notifyObservers(rr)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(rr) {
          this._nodeDataStorage._doNotSerialize = rr
        }
        fn() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(rr) {
          if (this._parentNode === rr) return;
          const Lr = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const Lr = this._parentNode._children.indexOf(this); - 1 !== Lr && this._parentNode._children.splice(Lr, 1), rr || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = rr, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Lr || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(rr) {
          this._nodeDataStorage._inheritVisibility = rr
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(rr) {
          this._nodeDataStorage._isVisible = rr
        }
        _serializeAsParent(rr) {
          rr.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const rr = this._scene.rootNodes,
              Lr = rr.length - 1;
            rr[this._nodeDataStorage._sceneRootNodesIndex] = rr[Lr], rr[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(rr) {
          this._animationPropertiesOverride = rr
        }
        getClassName() {
          return "Node"
        }
        set onDispose(rr) {
          this._onDisposeObserver && this.pM.remove(this._onDisposeObserver), this._onDisposeObserver = this.pM.add(rr)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var rr;
          return (rr = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (rr._onEffectiveEnabledStateChangedObservable = new Cr.c)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new Rr, this.name = (0, pr.j)(this, Br, void 0), this.id = ((0, pr.j)(this, ar), (0, pr.j)(this, er, void 0)), this.uniqueId = ((0, pr.j)(this, Zr), (0, pr.j)(this, vr, void 0)), this.state = ((0, pr.j)(this, wr), (0, pr.j)(this, xr, "")), this.metadata = ((0, pr.j)(this, jr), (0, pr.j)(this, gr, null)), this._internalMetadata = (0, pr.j)(this, cr), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new Cr.c, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = sr.c.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.pM = new Cr.c, this._onDisposeObserver = null, this._behaviors = new Array, this.name = rr, this.id = rr, this._scene = Lr || br.c.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), tr && this._addToSceneRootNodes()
        }
        rM() {
          return this._scene
        }
        zB() {
          return this._scene.zB()
        }
        addBehavior(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(rr) || (rr.init(), this._scene.isLoading && !Lr ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(rr) && rr.attach(this)
          })) : rr.attach(this), this._behaviors.push(rr)), this
        }
        removeBehavior(rr) {
          const Lr = this._behaviors.indexOf(rr);
          return -1 === Lr || (this._behaviors.splice(Lr, 1), rr.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(rr) {
          for (const Lr of this._behaviors)
            if (Lr.name === rr) return Lr;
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
        updateCache(rr) {
          !rr && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(rr) {
          return this.parent ? this.parent._getActionManagerForTrigger(rr, !1) : null
        }
        _updateCache(rr) {}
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
        Zsr(rr) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const rr = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!rr && rr.hasObservers()
        }
        _syncParentEnabledState() {
          const rr = this._hasEffectiveEnabledStateObservers(),
            Lr = rr ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const tr of this._children) tr._syncParentEnabledState();
          if (rr) {
            const rr = this.isEnabled();
            rr !== Lr && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(rr)
          }
        }
        UH(rr) {
          if (this._nodeDataStorage._isEnabled === rr) return;
          const Lr = this._hasEffectiveEnabledStateObservers(),
            tr = Lr ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = rr, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(rr), Lr) {
            const rr = this.isEnabled();
            rr !== tr && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(rr)
          }
        }
        isDescendantOf(rr) {
          return !!this.parent && (this.parent === rr || this.parent.isDescendantOf(rr))
        }
        _getDescendants(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            tr = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let pr = 0; pr < this._children.length; pr++) {
              const sr = this._children[pr];
              tr && !tr(sr) || rr.push(sr), Lr || sr._getDescendants(rr, !1, tr)
            }
        }
        getDescendants(rr, Lr) {
          const tr = [];
          return this._getDescendants(tr, rr, Lr), tr
        }
        getChildMeshes(rr, Lr) {
          const tr = [];
          return this._getDescendants(tr, rr, (rr => (!Lr || Lr(rr)) && void 0 !== rr.cullingStrategy)), tr
        }
        getChildren(rr) {
          let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(Lr, rr)
        }
        _setReady(rr) {
          rr !== this._nodeDataStorage._isReady && (rr ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(rr) {
          for (let Lr = 0; Lr < this.animations.length; Lr++) {
            const tr = this.animations[Lr];
            if (tr.name === rr) return tr
          }
          return null
        }
        createAnimationRange(Lr, tr, pr) {
          if (!this._ranges[Lr]) {
            this._ranges[Lr] = rr._AnimationRangeFactory(Lr, tr, pr);
            for (let rr = 0, sr = this.animations.length; rr < sr; rr++) this.animations[rr] && this.animations[rr].createRange(Lr, tr, pr)
          }
        }
        deleteAnimationRange(rr) {
          let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let tr = 0, pr = this.animations.length; tr < pr; tr++) this.animations[tr] && this.animations[tr].deleteRange(rr, Lr);
          this._ranges[rr] = null
        }
        getAnimationRange(rr) {
          return this._ranges[rr] || null
        }
        clone(Lr, tr, pr) {
          const sr = Sr.e.Clone((() => new rr(Lr, this.rM())), this);
          if (tr && (sr.parent = tr), !pr) {
            const rr = this.getDescendants(!0);
            for (let tr = 0; tr < rr.length; tr++) {
              const pr = rr[tr];
              pr.clone(Lr + "." + pr.name, sr)
            }
          }
          return sr
        }
        getAnimationRanges() {
          const rr = [];
          let Lr;
          for (Lr in this._ranges) rr.push(this._ranges[Lr]);
          return rr
        }
        beginAnimation(rr, Lr, tr, pr) {
          const sr = this.getAnimationRange(rr);
          return sr ? this._scene.beginAnimation(this, sr.from, sr.to, Lr, tr, pr) : null
        }
        serializeAnimationRanges() {
          const rr = [];
          for (const Lr in this._ranges) {
            const tr = this._ranges[Lr];
            if (!tr) continue;
            const pr = {};
            pr.name = Lr, pr.from = tr.from, pr.to = tr.to, rr.push(pr)
          }
          return rr
        }
        computeWorldMatrix(rr) {
          return this._worldMatrix || (this._worldMatrix = sr.c.Identity()), this._worldMatrix
        }
        dispose(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !rr) {
            const tr = this.getDescendants(!0);
            for (const pr of tr) pr.dispose(rr, Lr)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.pM.notifyObservers(this), this.pM.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const tr of this._behaviors) tr.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(rr, Lr, tr) {
          if (Lr.Ye)
            for (let pr = 0; pr < Lr.Ye.length; pr++) {
              const tr = Lr.Ye[pr];
              rr.createAnimationRange(tr.name, tr.from, tr.to)
            }
        }
        getHierarchyBoundingVectors() {
          let rr, Lr, tr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.rM().incrementRenderId(), this.computeWorldMatrix(!0);
          const Kr = this;
          if (Kr.YG && Kr.hY) {
            const tr = Kr.YG();
            rr = tr.boundingBox.minimumWorld.clone(), Lr = tr.boundingBox.maximumWorld.clone()
          } else rr = new sr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), Lr = new sr.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (tr) {
            const tr = this.getDescendants(!1);
            for (const Kr of tr) {
              const tr = Kr;
              if (tr.computeWorldMatrix(!0), pr && !pr(tr)) continue;
              if (!tr.YG || 0 === tr.getTotalVertices()) continue;
              const Cr = tr.YG().boundingBox,
                br = Cr.minimumWorld,
                kr = Cr.maximumWorld;
              sr.r.CheckExtends(br, rr, Lr), sr.r.CheckExtends(kr, rr, Lr)
            }
          }
          return {
            min: rr,
            max: Lr
          }
        }
      }, (() => {
        const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [(0, Kr.T)()], tr = [(0, Kr.T)()], Nr = [(0, Kr.T)()], yr = [(0, Kr.T)()], qr = [(0, Kr.T)()], (0, pr.h)(null, null, Lr, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: rr => "name" in rr,
            get: rr => rr.name,
            set: (rr, Lr) => {
              rr.name = Lr
            }
          },
          metadata: sr
        }, Br, ar), (0, pr.h)(null, null, tr, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: rr => "id" in rr,
            get: rr => rr.id,
            set: (rr, Lr) => {
              rr.id = Lr
            }
          },
          metadata: sr
        }, er, Zr), (0, pr.h)(null, null, Nr, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: rr => "uniqueId" in rr,
            get: rr => rr.uniqueId,
            set: (rr, Lr) => {
              rr.uniqueId = Lr
            }
          },
          metadata: sr
        }, vr, wr), (0, pr.h)(null, null, yr, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: rr => "state" in rr,
            get: rr => rr.state,
            set: (rr, Lr) => {
              rr.state = Lr
            }
          },
          metadata: sr
        }, xr, jr), (0, pr.h)(null, null, qr, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: rr => "metadata" in rr,
            get: rr => rr.metadata,
            set: (rr, Lr) => {
              rr.metadata = Lr
            }
          },
          metadata: sr
        }, gr, cr), sr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sr
        })
      })(), rr._AnimationRangeFactory = (rr, Lr, tr) => {
        throw (0, kr.k)("AnimationRange")
      }, rr._NodeConstructors = {}, rr
    })()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);