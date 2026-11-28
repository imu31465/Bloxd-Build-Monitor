export const id = 295;
export const ids = [295];
export const modules = {
  42073: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => pt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(38548),
      Wt = bt(38663),
      Dt = bt(42037),
      Qt = bt(41940),
      Ct = bt(38591),
      Jt = bt(42014),
      Vt = bt(41818);
    let pt = (() => {
      var tt, jt;
      let bt, pt, It, Tt, nt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt = Dt.b,
        vt = [],
        Ot = [],
        St = [],
        Mt = [],
        Ht = [],
        ct = [],
        st = [],
        mt = [],
        et = [],
        Ut = [],
        Gt = [],
        xt = [],
        ht = [],
        Zt = [],
        Pt = [],
        ut = [],
        gt = [],
        Xt = [],
        Et = [],
        Ft = [],
        yt = [];
      return tt = class extends Nt {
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
          return (0, dt.c)(this, jt, "f")
        }
        set renderPriority(tt) {
          (0, dt.e)(this, jt, tt, "f")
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
        getProjectionMatrix(tt, jt) {
          return null
        }
        constructor(bt, qt, Kt) {
          super(bt, qt, !1), this.diffuse = ((0, dt.l)(this, vt), (0, dt.l)(this, Ot, new Wt.b(1, 1, 1))), this.specular = ((0, dt.l)(this, St), (0, dt.l)(this, Mt, new Wt.b(1, 1, 1))), this.falloffType = ((0, dt.l)(this, Ht), (0, dt.l)(this, ct, tt.FALLOFF_DEFAULT)), this.intensity = ((0, dt.l)(this, st), (0, dt.l)(this, mt, 1)), this._range = ((0, dt.l)(this, et), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = tt.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, dt.l)(this, Ut, void 0), jt.set(this, ((0, dt.l)(this, Gt), (0, dt.l)(this, xt, 0))), this._shadowEnabled = ((0, dt.l)(this, ht), (0, dt.l)(this, Zt, !0)), this._includedOnlyMeshes = (0, dt.l)(this, Pt), this._excludeWithLayerMask = (0, dt.l)(this, ut, 0), this._includeOnlyWithLayerMask = ((0, dt.l)(this, gt), (0, dt.l)(this, Xt, 0)), this._lightmapMode = ((0, dt.l)(this, Et), (0, dt.l)(this, Ft, 0)), this._shadowGenerators = ((0, dt.l)(this, yt), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, Kt || this.Hx().addLight(this), this._uniformBuffer = new Qt.d(this.Hx().HI(), void 0, void 0, bt), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], Kt || this._resyncMeshes()
        }
        transferTexturesToEffect(tt, jt) {
          return this
        }
        _bindLight(tt, jt, bt, dt) {
          let qt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Kt = tt.toString();
          let Dt = !1;
          if (this._uniformBuffer.bindToEffect(bt, "Light" + Kt), this._renderId !== jt.getRenderId() || this._lastUseSpecular !== dt || !this._uniformBuffer.useUbo) {
            this._renderId = jt.getRenderId(), this._lastUseSpecular = dt;
            const tt = this.getScaledIntensity();
            this.transferToEffect(bt, Kt), this.diffuse.scaleToRef(tt, Wt.i.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Wt.i.Color3[0], this.range, Kt), dt && (this.specular.scaleToRef(tt, Wt.i.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Wt.i.Color3[1], this.radius, Kt)), Dt = !0
          }
          if (this.transferTexturesToEffect(bt, Kt), jt.shadowsEnabled && this.shadowEnabled && qt) {
            const tt = this.getShadowGenerator(jt.activeCamera) ?? this.getShadowGenerator();
            tt && (tt.bindShadowLight(Kt, bt), Dt = !0)
          }
          Dt ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(tt) {
          let jt = "Name: " + this.name;
          if (jt += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let bt = 0; bt < this.animations.length; bt++) jt += ", animation[0]: " + this.animations[bt].toString(tt);
          return jt
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.bM() || this._resyncMeshes()
        }
        TY(tt) {
          super.TY(tt), this._resyncMeshes()
        }
        getShadowGenerator() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(tt) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return Kt.o.Zero()
        }
        canAffectMesh(tt) {
          return !tt || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(tt)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(tt)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & tt.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & tt.layerMask)))
        }
        dispose(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const tt = this._shadowGenerators.values();
            for (let jt = tt.next(); !0 !== jt.done; jt = tt.next()) {
              jt.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.Hx().stopAnimation(this), this._parentContainer) {
            const tt = this._parentContainer.lights.indexOf(this);
            tt > -1 && this._parentContainer.lights.splice(tt, 1), this._parentContainer = null
          }
          for (const bt of this.Hx().meshes) bt._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.Hx().removeLight(this), super.dispose(tt, jt)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(jt) {
          let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const dt = tt.GetConstructorFromName(this.getTypeID(), jt, this.Hx());
          if (!dt) return null;
          const qt = Vt.e.Clone(dt, this);
          return jt && (qt.name = jt), bt && (qt.parent = bt), qt.TY(this.isEnabled()), this.onClonedObservable.notifyObservers(qt), qt
        }
        serialize() {
          const tt = Vt.e.Serialize(this);
          if (tt.uniqueId = this.uniqueId, tt.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(tt), this.excludedMeshes.length > 0) {
            tt.excludedMeshesIds = [];
            for (const jt of this.excludedMeshes) tt.excludedMeshesIds.push(jt.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            tt.includedOnlyMeshesIds = [];
            for (const jt of this.includedOnlyMeshes) tt.includedOnlyMeshesIds.push(jt.id)
          }
          return Vt.e.AppendSerializedAnimations(this, tt), tt.Dn = this.serializeAnimationRanges(), tt.isEnabled = this.isEnabled(), tt
        }
        static GetConstructorFromName(tt, jt, bt) {
          const dt = Dt.b.Construct("Light_Type_" + tt, jt, bt);
          return dt || null
        }
        static Parse(jt, bt) {
          let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const qt = tt.GetConstructorFromName(jt.type, jt.name, bt);
          if (!qt) return null;
          const Kt = Vt.e.Parse(qt, jt, bt, dt);
          if (jt.excludedMeshesIds && (Kt._excludedMeshesIds = jt.excludedMeshesIds), jt.includedOnlyMeshesIds && (Kt._includedOnlyMeshesIds = jt.includedOnlyMeshesIds), void 0 !== jt.parentId && (Kt._waitingParentId = jt.parentId), void 0 !== jt.parentInstanceIndex && (Kt._waitingParentInstanceIndex = jt.parentInstanceIndex), void 0 !== jt.falloffType && (Kt.falloffType = jt.falloffType), void 0 !== jt.lightmapMode && (Kt.lightmapMode = jt.lightmapMode), jt.animations) {
            for (let tt = 0; tt < jt.animations.length; tt++) {
              const bt = jt.animations[tt],
                dt = (0, Ct.c)("BABYLON.Animation");
              dt && Kt.animations.push(dt.Parse(bt))
            }
            Dt.b.ParseAnimationRanges(Kt, jt, bt)
          }
          return jt.autoAnimate && bt.beginAnimation(Kt, jt.autoAnimateFrom, jt.autoAnimateTo, jt.autoAnimateLoop, jt.autoAnimateSpeed || 1), void 0 !== jt.isEnabled && Kt.TY(jt.isEnabled), Kt._onParsed(jt, bt, dt), Kt
        }
        _onParsed(tt, jt) {}
        _hookArrayForExcluded(tt) {
          var jt = this;
          const bt = tt.push;
          tt.push = function() {
            for (var dt = arguments.length, qt = new Array(dt), Kt = 0; Kt < dt; Kt++) qt[Kt] = arguments[Kt];
            const Wt = bt.apply(tt, qt);
            if (jt._clusteredContainer) return Wt;
            for (const tt of qt) tt._resyncLightSource(jt);
            return Wt
          };
          const dt = tt.splice;
          tt.splice = (jt, bt) => {
            const qt = dt.call(tt, jt, bt ?? tt.length);
            if (this._clusteredContainer) return qt;
            for (const tt of qt) tt._resyncLightSource(this);
            return qt
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(tt) {
          var jt = this;
          const bt = tt.push;
          tt.push = function() {
            for (var dt = arguments.length, qt = new Array(dt), Kt = 0; Kt < dt; Kt++) qt[Kt] = arguments[Kt];
            const Wt = bt.apply(tt, qt);
            return jt._resyncMeshes(), Wt
          };
          const dt = tt.splice;
          tt.splice = (jt, bt) => {
            const qt = dt.call(tt, jt, bt ?? tt.length);
            return this._resyncMeshes(), qt
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const tt of this.Hx().meshes) tt._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const tt of this.Hx().meshes) - 1 !== tt.lightSources.indexOf(this) && tt._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.Hx().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let jt = 0;
          const bt = this.getTypeID();
          let dt = this.intensityMode;
          switch (dt === tt.INTENSITYMODE_AUTOMATIC && (dt = bt === tt.LIGHTTYPEID_DIRECTIONALLIGHT ? tt.INTENSITYMODE_ILLUMINANCE : tt.INTENSITYMODE_LUMINOUSINTENSITY), bt) {
            case tt.LIGHTTYPEID_POINTLIGHT:
            case tt.LIGHTTYPEID_SPOTLIGHT:
              switch (dt) {
                case tt.INTENSITYMODE_LUMINOUSPOWER:
                  jt = 1 / (4 * Math.PI);
                  break;
                case tt.INTENSITYMODE_LUMINOUSINTENSITY:
                  jt = 1;
                  break;
                case tt.INTENSITYMODE_LUMINANCE:
                  jt = this.radius * this.radius
              }
              break;
            case tt.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (dt) {
                case tt.INTENSITYMODE_ILLUMINANCE:
                  jt = 1;
                  break;
                case tt.INTENSITYMODE_LUMINANCE: {
                  let tt = this.radius;
                  tt = Math.max(tt, .001);
                  jt = 2 * Math.PI * (1 - Math.cos(tt));
                  break
                }
              }
              break;
            case tt.LIGHTTYPEID_HEMISPHERICLIGHT:
            case tt.LIGHTTYPEID_RECT_AREALIGHT:
              jt = 1
          }
          return jt
        }
        _reorderLightsInScene() {
          const tt = this.Hx();
          0 != this._renderPriority && (tt.requireLightSorting = !0), this.Hx().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, jt = new WeakMap, (() => {
        const jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Nt[Symbol.metadata] ?? null) : void 0;
        bt = [(0, qt.n)()], pt = [(0, qt.n)()], It = [(0, qt.J)()], Tt = [(0, qt.J)()], nt = [(0, qt.J)()], ot = [(0, qt.J)()], rt = [(0, qt.J)()], it = [(0, qt.J)()], Rt = [(0, qt.f)("_reorderLightsInScene")], zt = [(0, qt.J)("shadowEnabled")], lt = [(0, qt.J)("excludeWithLayerMask")], Bt = [(0, qt.J)("includeOnlyWithLayerMask")], Yt = [(0, qt.J)("lightmapMode")], (0, dt.i)(tt, null, nt, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: tt => "range" in tt,
            get: tt => tt.range
          },
          metadata: jt
        }, null, vt), (0, dt.i)(tt, null, ot, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "intensityMode" in tt,
            get: tt => tt.intensityMode
          },
          metadata: jt
        }, null, vt), (0, dt.i)(tt, null, rt, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: tt => "radius" in tt,
            get: tt => tt.radius
          },
          metadata: jt
        }, null, vt), (0, dt.i)(tt, null, Rt, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: tt => "renderPriority" in tt,
            get: tt => tt.renderPriority,
            set: (tt, jt) => {
              tt.renderPriority = jt
            }
          },
          metadata: jt
        }, xt, ht), (0, dt.i)(null, null, bt, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: tt => "diffuse" in tt,
            get: tt => tt.diffuse,
            set: (tt, jt) => {
              tt.diffuse = jt
            }
          },
          metadata: jt
        }, Ot, St), (0, dt.i)(null, null, pt, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: tt => "specular" in tt,
            get: tt => tt.specular,
            set: (tt, jt) => {
              tt.specular = jt
            }
          },
          metadata: jt
        }, Mt, Ht), (0, dt.i)(null, null, It, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: tt => "falloffType" in tt,
            get: tt => tt.falloffType,
            set: (tt, jt) => {
              tt.falloffType = jt
            }
          },
          metadata: jt
        }, ct, st), (0, dt.i)(null, null, Tt, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "intensity" in tt,
            get: tt => tt.intensity,
            set: (tt, jt) => {
              tt.intensity = jt
            }
          },
          metadata: jt
        }, mt, et), (0, dt.i)(null, null, it, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: tt => "_renderPriority" in tt,
            get: tt => tt._renderPriority,
            set: (tt, jt) => {
              tt._renderPriority = jt
            }
          },
          metadata: jt
        }, Ut, Gt), (0, dt.i)(null, null, zt, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "_shadowEnabled" in tt,
            get: tt => tt._shadowEnabled,
            set: (tt, jt) => {
              tt._shadowEnabled = jt
            }
          },
          metadata: jt
        }, Zt, Pt), (0, dt.i)(null, null, lt, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: tt => "_excludeWithLayerMask" in tt,
            get: tt => tt._excludeWithLayerMask,
            set: (tt, jt) => {
              tt._excludeWithLayerMask = jt
            }
          },
          metadata: jt
        }, ut, gt), (0, dt.i)(null, null, Bt, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: tt => "_includeOnlyWithLayerMask" in tt,
            get: tt => tt._includeOnlyWithLayerMask,
            set: (tt, jt) => {
              tt._includeOnlyWithLayerMask = jt
            }
          },
          metadata: jt
        }, Xt, Et), (0, dt.i)(null, null, Yt, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "_lightmapMode" in tt,
            get: tt => tt._lightmapMode,
            set: (tt, jt) => {
              tt._lightmapMode = jt
            }
          },
          metadata: jt
        }, Ft, yt), jt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jt
        })
      })(), tt.FALLOFF_DEFAULT = Jt.b.FALLOFF_DEFAULT, tt.FALLOFF_PHYSICAL = Jt.b.FALLOFF_PHYSICAL, tt.FALLOFF_GLTF = Jt.b.FALLOFF_GLTF, tt.FALLOFF_STANDARD = Jt.b.FALLOFF_STANDARD, tt.LIGHTMAP_DEFAULT = Jt.b.LIGHTMAP_DEFAULT, tt.LIGHTMAP_SPECULAR = Jt.b.LIGHTMAP_SPECULAR, tt.LIGHTMAP_SHADOWSONLY = Jt.b.LIGHTMAP_SHADOWSONLY, tt.INTENSITYMODE_AUTOMATIC = Jt.b.INTENSITYMODE_AUTOMATIC, tt.INTENSITYMODE_LUMINOUSPOWER = Jt.b.INTENSITYMODE_LUMINOUSPOWER, tt.INTENSITYMODE_LUMINOUSINTENSITY = Jt.b.INTENSITYMODE_LUMINOUSINTENSITY, tt.INTENSITYMODE_ILLUMINANCE = Jt.b.INTENSITYMODE_ILLUMINANCE, tt.INTENSITYMODE_LUMINANCE = Jt.b.INTENSITYMODE_LUMINANCE, tt.LIGHTTYPEID_POINTLIGHT = Jt.b.LIGHTTYPEID_POINTLIGHT, tt.LIGHTTYPEID_DIRECTIONALLIGHT = Jt.b.LIGHTTYPEID_DIRECTIONALLIGHT, tt.LIGHTTYPEID_SPOTLIGHT = Jt.b.LIGHTTYPEID_SPOTLIGHT, tt.LIGHTTYPEID_HEMISPHERICLIGHT = Jt.b.LIGHTTYPEID_HEMISPHERICLIGHT, tt.LIGHTTYPEID_RECT_AREALIGHT = Jt.b.LIGHTTYPEID_RECT_AREALIGHT, tt
    })()
  },
  42037: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Vt
    });
    var dt = bt(41802),
      qt = bt(38548),
      Kt = bt(41805),
      Wt = bt(38578),
      Dt = bt(38570),
      Qt = bt(41707),
      Ct = bt(41818);
    class Jt {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Wt.d, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new Wt.d, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let Vt = (() => {
      var tt;
      let jt, bt, Vt, pt, It, Tt = [],
        nt = [],
        ot = [],
        rt = [],
        it = [],
        Rt = [],
        zt = [],
        lt = [],
        Bt = [],
        Yt = [];
      return tt = class {
        static AddNodeConstructor(tt, jt) {
          this._NodeConstructors[tt] = jt
        }
        static Construct(tt, jt, bt, dt) {
          const qt = this._NodeConstructors[tt];
          return qt ? qt(jt, bt, dt) : null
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
        bM() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(tt) {
          if (this._parentNode === tt) return;
          const jt = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const jt = this._parentNode._children.indexOf(this); - 1 !== jt && this._parentNode._children.splice(jt, 1), tt || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = tt, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), jt || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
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
              jt = tt.length - 1;
            tt[this._nodeDataStorage._sceneRootNodesIndex] = tt[jt], tt[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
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
          this._onDisposeObserver && this.Zx.remove(this._onDisposeObserver), this._onDisposeObserver = this.Zx.add(tt)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var tt;
          return (tt = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (tt._onEffectiveEnabledStateChangedObservable = new Wt.d)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new Jt, this.name = (0, dt.l)(this, Tt, void 0), this.id = ((0, dt.l)(this, nt), (0, dt.l)(this, ot, void 0)), this.uniqueId = ((0, dt.l)(this, rt), (0, dt.l)(this, it, void 0)), this.state = ((0, dt.l)(this, Rt), (0, dt.l)(this, zt, "")), this.metadata = ((0, dt.l)(this, lt), (0, dt.l)(this, Bt, null)), this._internalMetadata = (0, dt.l)(this, Yt), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new Wt.d, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = qt.c.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.Zx = new Wt.d, this._onDisposeObserver = null, this._behaviors = new Array, this.name = tt, this.id = tt, this._scene = jt || Dt.d.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), bt && this._addToSceneRootNodes()
        }
        Hx() {
          return this._scene
        }
        HI() {
          return this._scene.HI()
        }
        addBehavior(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(tt) || (tt.init(), this._scene.isLoading && !jt ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(tt) && tt.attach(this)
          })) : tt.attach(this), this._behaviors.push(tt)), this
        }
        removeBehavior(tt) {
          const jt = this._behaviors.indexOf(tt);
          return -1 === jt || (this._behaviors.splice(jt, 1), tt.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(tt) {
          for (const jt of this._behaviors)
            if (jt.name === tt) return jt;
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
        idt(tt) {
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
            jt = tt ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const bt of this._children) bt._syncParentEnabledState();
          if (tt) {
            const tt = this.isEnabled();
            tt !== jt && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(tt)
          }
        }
        TY(tt) {
          if (this._nodeDataStorage._isEnabled === tt) return;
          const jt = this._hasEffectiveEnabledStateObservers(),
            bt = jt ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = tt, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(tt), jt) {
            const tt = this.isEnabled();
            tt !== bt && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(tt)
          }
        }
        isDescendantOf(tt) {
          return !!this.parent && (this.parent === tt || this.parent.isDescendantOf(tt))
        }
        _getDescendants(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            bt = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let dt = 0; dt < this._children.length; dt++) {
              const qt = this._children[dt];
              bt && !bt(qt) || tt.push(qt), jt || qt._getDescendants(tt, !1, bt)
            }
        }
        getDescendants(tt, jt) {
          const bt = [];
          return this._getDescendants(bt, tt, jt), bt
        }
        getChildMeshes(tt, jt) {
          const bt = [];
          return this._getDescendants(bt, tt, (tt => (!jt || jt(tt)) && void 0 !== tt.cullingStrategy)), bt
        }
        getChildren(tt) {
          let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(jt, tt)
        }
        _setReady(tt) {
          tt !== this._nodeDataStorage._isReady && (tt ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(tt) {
          for (let jt = 0; jt < this.animations.length; jt++) {
            const bt = this.animations[jt];
            if (bt.name === tt) return bt
          }
          return null
        }
        createAnimationRange(jt, bt, dt) {
          if (!this._ranges[jt]) {
            this._ranges[jt] = tt._AnimationRangeFactory(jt, bt, dt);
            for (let tt = 0, qt = this.animations.length; tt < qt; tt++) this.animations[tt] && this.animations[tt].createRange(jt, bt, dt)
          }
        }
        deleteAnimationRange(tt) {
          let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let bt = 0, dt = this.animations.length; bt < dt; bt++) this.animations[bt] && this.animations[bt].deleteRange(tt, jt);
          this._ranges[tt] = null
        }
        getAnimationRange(tt) {
          return this._ranges[tt] || null
        }
        clone(jt, bt, dt) {
          const qt = Ct.e.Clone((() => new tt(jt, this.Hx())), this);
          if (bt && (qt.parent = bt), !dt) {
            const tt = this.getDescendants(!0);
            for (let bt = 0; bt < tt.length; bt++) {
              const dt = tt[bt];
              dt.clone(jt + "." + dt.name, qt)
            }
          }
          return qt
        }
        getAnimationRanges() {
          const tt = [];
          let jt;
          for (jt in this._ranges) tt.push(this._ranges[jt]);
          return tt
        }
        beginAnimation(tt, jt, bt, dt) {
          const qt = this.getAnimationRange(tt);
          return qt ? this._scene.beginAnimation(this, qt.from, qt.to, jt, bt, dt) : null
        }
        serializeAnimationRanges() {
          const tt = [];
          for (const jt in this._ranges) {
            const bt = this._ranges[jt];
            if (!bt) continue;
            const dt = {};
            dt.name = jt, dt.from = bt.from, dt.to = bt.to, tt.push(dt)
          }
          return tt
        }
        computeWorldMatrix(tt) {
          return this._worldMatrix || (this._worldMatrix = qt.c.Identity()), this._worldMatrix
        }
        dispose(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !tt) {
            const bt = this.getDescendants(!0);
            for (const dt of bt) dt.dispose(tt, jt)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.Zx.notifyObservers(this), this.Zx.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const bt of this._behaviors) bt.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(tt, jt, bt) {
          if (jt.Dn)
            for (let dt = 0; dt < jt.Dn.length; dt++) {
              const bt = jt.Dn[dt];
              tt.createAnimationRange(bt.name, bt.from, bt.to)
            }
        }
        getHierarchyBoundingVectors() {
          let tt, jt, bt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.Hx().incrementRenderId(), this.computeWorldMatrix(!0);
          const Kt = this;
          if (Kt.aE && Kt.kN) {
            const bt = Kt.aE();
            tt = bt.boundingBox.minimumWorld.clone(), jt = bt.boundingBox.maximumWorld.clone()
          } else tt = new qt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), jt = new qt.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (bt) {
            const bt = this.getDescendants(!1);
            for (const Kt of bt) {
              const bt = Kt;
              if (bt.computeWorldMatrix(!0), dt && !dt(bt)) continue;
              if (!bt.aE || 0 === bt.getTotalVertices()) continue;
              const Wt = bt.aE().boundingBox,
                Dt = Wt.minimumWorld,
                Qt = Wt.maximumWorld;
              qt.o.CheckExtends(Dt, tt, jt), qt.o.CheckExtends(Qt, tt, jt)
            }
          }
          return {
            min: tt,
            max: jt
          }
        }
      }, (() => {
        const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [(0, Kt.J)()], bt = [(0, Kt.J)()], Vt = [(0, Kt.J)()], pt = [(0, Kt.J)()], It = [(0, Kt.J)()], (0, dt.i)(null, null, jt, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: tt => "name" in tt,
            get: tt => tt.name,
            set: (tt, jt) => {
              tt.name = jt
            }
          },
          metadata: qt
        }, Tt, nt), (0, dt.i)(null, null, bt, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: tt => "id" in tt,
            get: tt => tt.id,
            set: (tt, jt) => {
              tt.id = jt
            }
          },
          metadata: qt
        }, ot, rt), (0, dt.i)(null, null, Vt, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: tt => "uniqueId" in tt,
            get: tt => tt.uniqueId,
            set: (tt, jt) => {
              tt.uniqueId = jt
            }
          },
          metadata: qt
        }, it, Rt), (0, dt.i)(null, null, pt, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: tt => "state" in tt,
            get: tt => tt.state,
            set: (tt, jt) => {
              tt.state = jt
            }
          },
          metadata: qt
        }, zt, lt), (0, dt.i)(null, null, It, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: tt => "metadata" in tt,
            get: tt => tt.metadata,
            set: (tt, jt) => {
              tt.metadata = jt
            }
          },
          metadata: qt
        }, Bt, Yt), qt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: qt
        })
      })(), tt._AnimationRangeFactory = (tt, jt, bt) => {
        throw (0, Qt.m)("AnimationRange")
      }, tt._NodeConstructors = {}, tt
    })()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);