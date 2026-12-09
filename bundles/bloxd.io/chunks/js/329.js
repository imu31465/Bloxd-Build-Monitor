export const id = 329;
export const ids = [329];
export const modules = {
  44679: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ie
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(40916),
      Re = je(41046),
      ne = je(44643),
      Ye = je(44550),
      re = je(40959),
      oe = je(44623),
      Ke = je(44441);
    let ie = (() => {
      var ee, Qe;
      let je, ie, Ae, we, fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge = ne.b,
        Fe = [],
        ge = [],
        te = [],
        Be = [],
        ze = [],
        Le = [],
        Te = [],
        Ue = [],
        qe = [],
        Je = [],
        We = [],
        Ce = [],
        ye = [],
        Ie = [],
        He = [],
        se = [],
        be = [],
        de = [],
        ke = [],
        Oe = [],
        Xe = [];
      return ee = class extends Ge {
        get range() {
          return this._range
        }
        set range(ee) {
          this._range = ee, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(ee) {
          this._intensityMode = ee, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(ee) {
          this._radius = ee, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, le.b)(this, Qe, "f")
        }
        set renderPriority(ee) {
          (0, le.d)(this, Qe, ee, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(ee) {
          this._shadowEnabled !== ee && (this._shadowEnabled = ee, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(ee) {
          this._includedOnlyMeshes = ee, this._hookArrayForIncludedOnly(ee)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(ee) {
          this._excludedMeshes = ee, this._hookArrayForExcluded(ee)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(ee) {
          this._excludeWithLayerMask = ee, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(ee) {
          this._includeOnlyWithLayerMask = ee, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(ee) {
          this._lightmapMode !== ee && (this._lightmapMode = ee, this._markMeshesAsLightDirty())
        }
        getViewMatrix(ee) {
          return null
        }
        getProjectionMatrix(ee, Qe) {
          return null
        }
        constructor(je, Me, ae) {
          super(je, Me, !1), this.diffuse = ((0, le.k)(this, Fe), (0, le.k)(this, ge, new Re.d(1, 1, 1))), this.specular = ((0, le.k)(this, te), (0, le.k)(this, Be, new Re.d(1, 1, 1))), this.falloffType = ((0, le.k)(this, ze), (0, le.k)(this, Le, ee.FALLOFF_DEFAULT)), this.intensity = ((0, le.k)(this, Te), (0, le.k)(this, Ue, 1)), this._range = ((0, le.k)(this, qe), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = ee.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, le.k)(this, Je, void 0), Qe.set(this, ((0, le.k)(this, We), (0, le.k)(this, Ce, 0))), this._shadowEnabled = ((0, le.k)(this, ye), (0, le.k)(this, Ie, !0)), this._includedOnlyMeshes = (0, le.k)(this, He), this._excludeWithLayerMask = (0, le.k)(this, se, 0), this._includeOnlyWithLayerMask = ((0, le.k)(this, be), (0, le.k)(this, de, 0)), this._lightmapMode = ((0, le.k)(this, ke), (0, le.k)(this, Oe, 0)), this._shadowGenerators = ((0, le.k)(this, Xe), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, ae || this.yE().addLight(this), this._uniformBuffer = new Ye.b(this.yE().Dw(), void 0, void 0, je), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], ae || this._resyncMeshes()
        }
        transferTexturesToEffect(ee, Qe) {
          return this
        }
        _bindLight(ee, Qe, je, le) {
          let Me = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const ae = ee.toString();
          let ne = !1;
          if (this._uniformBuffer.bindToEffect(je, "Light" + ae), this._renderId !== Qe.getRenderId() || this._lastUseSpecular !== le || !this._uniformBuffer.useUbo) {
            this._renderId = Qe.getRenderId(), this._lastUseSpecular = le;
            const ee = this.getScaledIntensity();
            this.transferToEffect(je, ae), this.diffuse.scaleToRef(ee, Re.m.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Re.m.Color3[0], this.range, ae), le && (this.specular.scaleToRef(ee, Re.m.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Re.m.Color3[1], this.radius, ae)), ne = !0
          }
          if (this.transferTexturesToEffect(je, ae), Qe.shadowsEnabled && this.shadowEnabled && Me) {
            const ee = this.getShadowGenerator(Qe.activeCamera) ?? this.getShadowGenerator();
            ee && (ee.bindShadowLight(ae, je), ne = !0)
          }
          ne ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(ee) {
          let Qe = "Name: " + this.name;
          if (Qe += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let je = 0; je < this.animations.length; je++) Qe += ", animation[0]: " + this.animations[je].toString(ee);
          return Qe
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.mq() || this._resyncMeshes()
        }
        sG(ee) {
          super.sG(ee), this._resyncMeshes()
        }
        getShadowGenerator() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(ee) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return ae.q.Zero()
        }
        canAffectMesh(ee) {
          return !ee || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(ee)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(ee)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & ee.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & ee.layerMask)))
        }
        dispose(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const ee = this._shadowGenerators.values();
            for (let Qe = ee.next(); !0 !== Qe.done; Qe = ee.next()) {
              Qe.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.yE().stopAnimation(this), this._parentContainer) {
            const ee = this._parentContainer.lights.indexOf(this);
            ee > -1 && this._parentContainer.lights.splice(ee, 1), this._parentContainer = null
          }
          for (const je of this.yE().meshes) je._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.yE().removeLight(this), super.dispose(ee, Qe)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(Qe) {
          let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const le = ee.GetConstructorFromName(this.getTypeID(), Qe, this.yE());
          if (!le) return null;
          const Me = Ke.c.Clone(le, this);
          return Qe && (Me.name = Qe), je && (Me.parent = je), Me.sG(this.isEnabled()), this.onClonedObservable.notifyObservers(Me), Me
        }
        serialize() {
          const ee = Ke.c.Serialize(this);
          if (ee.uniqueId = this.uniqueId, ee.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(ee), this.excludedMeshes.length > 0) {
            ee.excludedMeshesIds = [];
            for (const Qe of this.excludedMeshes) ee.excludedMeshesIds.push(Qe.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            ee.includedOnlyMeshesIds = [];
            for (const Qe of this.includedOnlyMeshes) ee.includedOnlyMeshesIds.push(Qe.id)
          }
          return Ke.c.AppendSerializedAnimations(this, ee), ee.tN = this.serializeAnimationRanges(), ee.isEnabled = this.isEnabled(), ee
        }
        static GetConstructorFromName(ee, Qe, je) {
          const le = ne.b.Construct("Light_Type_" + ee, Qe, je);
          return le || null
        }
        static Parse(Qe, je) {
          let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Me = ee.GetConstructorFromName(Qe.type, Qe.name, je);
          if (!Me) return null;
          const ae = Ke.c.Parse(Me, Qe, je, le);
          if (Qe.excludedMeshesIds && (ae._excludedMeshesIds = Qe.excludedMeshesIds), Qe.includedOnlyMeshesIds && (ae._includedOnlyMeshesIds = Qe.includedOnlyMeshesIds), void 0 !== Qe.parentId && (ae._waitingParentId = Qe.parentId), void 0 !== Qe.parentInstanceIndex && (ae._waitingParentInstanceIndex = Qe.parentInstanceIndex), void 0 !== Qe.falloffType && (ae.falloffType = Qe.falloffType), void 0 !== Qe.lightmapMode && (ae.lightmapMode = Qe.lightmapMode), Qe.animations) {
            for (let ee = 0; ee < Qe.animations.length; ee++) {
              const je = Qe.animations[ee],
                le = (0, re.c)("BABYLON.Animation");
              le && ae.animations.push(le.Parse(je))
            }
            ne.b.ParseAnimationRanges(ae, Qe, je)
          }
          return Qe.autoAnimate && je.beginAnimation(ae, Qe.autoAnimateFrom, Qe.autoAnimateTo, Qe.autoAnimateLoop, Qe.autoAnimateSpeed || 1), void 0 !== Qe.isEnabled && ae.sG(Qe.isEnabled), ae._onParsed(Qe, je, le), ae
        }
        _onParsed(ee, Qe) {}
        _hookArrayForExcluded(ee) {
          var Qe = this;
          const je = ee.push;
          ee.push = function() {
            for (var le = arguments.length, Me = new Array(le), ae = 0; ae < le; ae++) Me[ae] = arguments[ae];
            const Re = je.apply(ee, Me);
            if (Qe._clusteredContainer) return Re;
            for (const ee of Me) ee._resyncLightSource(Qe);
            return Re
          };
          const le = ee.splice;
          ee.splice = (Qe, je) => {
            const Me = le.call(ee, Qe, je ?? ee.length);
            if (this._clusteredContainer) return Me;
            for (const ee of Me) ee._resyncLightSource(this);
            return Me
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(ee) {
          var Qe = this;
          const je = ee.push;
          ee.push = function() {
            for (var le = arguments.length, Me = new Array(le), ae = 0; ae < le; ae++) Me[ae] = arguments[ae];
            const Re = je.apply(ee, Me);
            return Qe._resyncMeshes(), Re
          };
          const le = ee.splice;
          ee.splice = (Qe, je) => {
            const Me = le.call(ee, Qe, je ?? ee.length);
            return this._resyncMeshes(), Me
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const ee of this.yE().meshes) ee._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const ee of this.yE().meshes) - 1 !== ee.lightSources.indexOf(this) && ee._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.yE().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let Qe = 0;
          const je = this.getTypeID();
          let le = this.intensityMode;
          switch (le === ee.INTENSITYMODE_AUTOMATIC && (le = je === ee.LIGHTTYPEID_DIRECTIONALLIGHT ? ee.INTENSITYMODE_ILLUMINANCE : ee.INTENSITYMODE_LUMINOUSINTENSITY), je) {
            case ee.LIGHTTYPEID_POINTLIGHT:
            case ee.LIGHTTYPEID_SPOTLIGHT:
              switch (le) {
                case ee.INTENSITYMODE_LUMINOUSPOWER:
                  Qe = 1 / (4 * Math.PI);
                  break;
                case ee.INTENSITYMODE_LUMINOUSINTENSITY:
                  Qe = 1;
                  break;
                case ee.INTENSITYMODE_LUMINANCE:
                  Qe = this.radius * this.radius
              }
              break;
            case ee.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (le) {
                case ee.INTENSITYMODE_ILLUMINANCE:
                  Qe = 1;
                  break;
                case ee.INTENSITYMODE_LUMINANCE: {
                  let ee = this.radius;
                  ee = Math.max(ee, .001);
                  Qe = 2 * Math.PI * (1 - Math.cos(ee));
                  break
                }
              }
              break;
            case ee.LIGHTTYPEID_HEMISPHERICLIGHT:
            case ee.LIGHTTYPEID_RECT_AREALIGHT:
              Qe = 1
          }
          return Qe
        }
        _reorderLightsInScene() {
          const ee = this.yE();
          0 != this._renderPriority && (ee.requireLightSorting = !0), this.yE().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, Qe = new WeakMap, (() => {
        const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ge[Symbol.metadata] ?? null) : void 0;
        je = [(0, Me.l)()], ie = [(0, Me.l)()], Ae = [(0, Me.J)()], we = [(0, Me.J)()], fe = [(0, Me.J)()], Ne = [(0, Me.J)()], Pe = [(0, Me.J)()], me = [(0, Me.J)()], pe = [(0, Me.d)("_reorderLightsInScene")], ce = [(0, Me.J)("shadowEnabled")], ve = [(0, Me.J)("excludeWithLayerMask")], Se = [(0, Me.J)("includeOnlyWithLayerMask")], he = [(0, Me.J)("lightmapMode")], (0, le.h)(ee, null, fe, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: ee => "range" in ee,
            get: ee => ee.range
          },
          metadata: Qe
        }, null, Fe), (0, le.h)(ee, null, Ne, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "intensityMode" in ee,
            get: ee => ee.intensityMode
          },
          metadata: Qe
        }, null, Fe), (0, le.h)(ee, null, Pe, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: ee => "radius" in ee,
            get: ee => ee.radius
          },
          metadata: Qe
        }, null, Fe), (0, le.h)(ee, null, pe, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ee => "renderPriority" in ee,
            get: ee => ee.renderPriority,
            set: (ee, Qe) => {
              ee.renderPriority = Qe
            }
          },
          metadata: Qe
        }, Ce, ye), (0, le.h)(null, null, je, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: ee => "diffuse" in ee,
            get: ee => ee.diffuse,
            set: (ee, Qe) => {
              ee.diffuse = Qe
            }
          },
          metadata: Qe
        }, ge, te), (0, le.h)(null, null, ie, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: ee => "specular" in ee,
            get: ee => ee.specular,
            set: (ee, Qe) => {
              ee.specular = Qe
            }
          },
          metadata: Qe
        }, Be, ze), (0, le.h)(null, null, Ae, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: ee => "falloffType" in ee,
            get: ee => ee.falloffType,
            set: (ee, Qe) => {
              ee.falloffType = Qe
            }
          },
          metadata: Qe
        }, Le, Te), (0, le.h)(null, null, we, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "intensity" in ee,
            get: ee => ee.intensity,
            set: (ee, Qe) => {
              ee.intensity = Qe
            }
          },
          metadata: Qe
        }, Ue, qe), (0, le.h)(null, null, me, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ee => "_renderPriority" in ee,
            get: ee => ee._renderPriority,
            set: (ee, Qe) => {
              ee._renderPriority = Qe
            }
          },
          metadata: Qe
        }, Je, We), (0, le.h)(null, null, ce, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "_shadowEnabled" in ee,
            get: ee => ee._shadowEnabled,
            set: (ee, Qe) => {
              ee._shadowEnabled = Qe
            }
          },
          metadata: Qe
        }, Ie, He), (0, le.h)(null, null, ve, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ee => "_excludeWithLayerMask" in ee,
            get: ee => ee._excludeWithLayerMask,
            set: (ee, Qe) => {
              ee._excludeWithLayerMask = Qe
            }
          },
          metadata: Qe
        }, se, be), (0, le.h)(null, null, Se, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ee => "_includeOnlyWithLayerMask" in ee,
            get: ee => ee._includeOnlyWithLayerMask,
            set: (ee, Qe) => {
              ee._includeOnlyWithLayerMask = Qe
            }
          },
          metadata: Qe
        }, de, ke), (0, le.h)(null, null, he, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "_lightmapMode" in ee,
            get: ee => ee._lightmapMode,
            set: (ee, Qe) => {
              ee._lightmapMode = Qe
            }
          },
          metadata: Qe
        }, Oe, Xe), Qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qe
        })
      })(), ee.FALLOFF_DEFAULT = oe.b.FALLOFF_DEFAULT, ee.FALLOFF_PHYSICAL = oe.b.FALLOFF_PHYSICAL, ee.FALLOFF_GLTF = oe.b.FALLOFF_GLTF, ee.FALLOFF_STANDARD = oe.b.FALLOFF_STANDARD, ee.LIGHTMAP_DEFAULT = oe.b.LIGHTMAP_DEFAULT, ee.LIGHTMAP_SPECULAR = oe.b.LIGHTMAP_SPECULAR, ee.LIGHTMAP_SHADOWSONLY = oe.b.LIGHTMAP_SHADOWSONLY, ee.INTENSITYMODE_AUTOMATIC = oe.b.INTENSITYMODE_AUTOMATIC, ee.INTENSITYMODE_LUMINOUSPOWER = oe.b.INTENSITYMODE_LUMINOUSPOWER, ee.INTENSITYMODE_LUMINOUSINTENSITY = oe.b.INTENSITYMODE_LUMINOUSINTENSITY, ee.INTENSITYMODE_ILLUMINANCE = oe.b.INTENSITYMODE_ILLUMINANCE, ee.INTENSITYMODE_LUMINANCE = oe.b.INTENSITYMODE_LUMINANCE, ee.LIGHTTYPEID_POINTLIGHT = oe.b.LIGHTTYPEID_POINTLIGHT, ee.LIGHTTYPEID_DIRECTIONALLIGHT = oe.b.LIGHTTYPEID_DIRECTIONALLIGHT, ee.LIGHTTYPEID_SPOTLIGHT = oe.b.LIGHTTYPEID_SPOTLIGHT, ee.LIGHTTYPEID_HEMISPHERICLIGHT = oe.b.LIGHTTYPEID_HEMISPHERICLIGHT, ee.LIGHTTYPEID_RECT_AREALIGHT = oe.b.LIGHTTYPEID_RECT_AREALIGHT, ee
    })()
  },
  44643: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke
    });
    var le = je(44416),
      Me = je(40916),
      ae = je(44419),
      Re = je(40942),
      ne = je(40933),
      Ye = je(44307),
      re = je(44441);
    class oe {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Re.e, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new Re.e, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let Ke = (() => {
      var ee;
      let Qe, je, Ke, ie, Ae, we = [],
        fe = [],
        Ne = [],
        Pe = [],
        me = [],
        pe = [],
        ce = [],
        ve = [],
        Se = [],
        he = [];
      return ee = class {
        static AddNodeConstructor(ee, Qe) {
          this._NodeConstructors[ee] = Qe
        }
        static Construct(ee, Qe, je, le) {
          const Me = this._NodeConstructors[ee];
          return Me ? Me(Qe, je, le) : null
        }
        set accessibilityTag(ee) {
          this._accessibilityTag = ee, this.onAccessibilityTagChangedObservable.notifyObservers(ee)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(ee) {
          this._nodeDataStorage._doNotSerialize = ee
        }
        mq() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(ee) {
          if (this._parentNode === ee) return;
          const Qe = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const Qe = this._parentNode._children.indexOf(this); - 1 !== Qe && this._parentNode._children.splice(Qe, 1), ee || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = ee, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Qe || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(ee) {
          this._nodeDataStorage._inheritVisibility = ee
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(ee) {
          this._nodeDataStorage._isVisible = ee
        }
        _serializeAsParent(ee) {
          ee.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const ee = this._scene.rootNodes,
              Qe = ee.length - 1;
            ee[this._nodeDataStorage._sceneRootNodesIndex] = ee[Qe], ee[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(ee) {
          this._animationPropertiesOverride = ee
        }
        getClassName() {
          return "Node"
        }
        set onDispose(ee) {
          this._onDisposeObserver && this.sE.remove(this._onDisposeObserver), this._onDisposeObserver = this.sE.add(ee)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var ee;
          return (ee = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (ee._onEffectiveEnabledStateChangedObservable = new Re.e)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new oe, this.name = (0, le.k)(this, we, void 0), this.id = ((0, le.k)(this, fe), (0, le.k)(this, Ne, void 0)), this.uniqueId = ((0, le.k)(this, Pe), (0, le.k)(this, me, void 0)), this.state = ((0, le.k)(this, pe), (0, le.k)(this, ce, "")), this.metadata = ((0, le.k)(this, ve), (0, le.k)(this, Se, null)), this._internalMetadata = (0, le.k)(this, he), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new Re.e, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = Me.b.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.sE = new Re.e, this._onDisposeObserver = null, this._behaviors = new Array, this.name = ee, this.id = ee, this._scene = Qe || ne.b.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), je && this._addToSceneRootNodes()
        }
        yE() {
          return this._scene
        }
        Dw() {
          return this._scene.Dw()
        }
        addBehavior(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(ee) || (ee.init(), this._scene.isLoading && !Qe ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(ee) && ee.attach(this)
          })) : ee.attach(this), this._behaviors.push(ee)), this
        }
        removeBehavior(ee) {
          const Qe = this._behaviors.indexOf(ee);
          return -1 === Qe || (this._behaviors.splice(Qe, 1), ee.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(ee) {
          for (const Qe of this._behaviors)
            if (Qe.name === ee) return Qe;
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
        updateCache(ee) {
          !ee && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(ee) {
          return this.parent ? this.parent._getActionManagerForTrigger(ee, !1) : null
        }
        _updateCache(ee) {}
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
        Yae(ee) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const ee = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!ee && ee.hasObservers()
        }
        _syncParentEnabledState() {
          const ee = this._hasEffectiveEnabledStateObservers(),
            Qe = ee ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const je of this._children) je._syncParentEnabledState();
          if (ee) {
            const ee = this.isEnabled();
            ee !== Qe && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ee)
          }
        }
        sG(ee) {
          if (this._nodeDataStorage._isEnabled === ee) return;
          const Qe = this._hasEffectiveEnabledStateObservers(),
            je = Qe ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = ee, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(ee), Qe) {
            const ee = this.isEnabled();
            ee !== je && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ee)
          }
        }
        isDescendantOf(ee) {
          return !!this.parent && (this.parent === ee || this.parent.isDescendantOf(ee))
        }
        _getDescendants(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            je = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let le = 0; le < this._children.length; le++) {
              const Me = this._children[le];
              je && !je(Me) || ee.push(Me), Qe || Me._getDescendants(ee, !1, je)
            }
        }
        getDescendants(ee, Qe) {
          const je = [];
          return this._getDescendants(je, ee, Qe), je
        }
        getChildMeshes(ee, Qe) {
          const je = [];
          return this._getDescendants(je, ee, (ee => (!Qe || Qe(ee)) && void 0 !== ee.cullingStrategy)), je
        }
        getChildren(ee) {
          let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(Qe, ee)
        }
        _setReady(ee) {
          ee !== this._nodeDataStorage._isReady && (ee ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(ee) {
          for (let Qe = 0; Qe < this.animations.length; Qe++) {
            const je = this.animations[Qe];
            if (je.name === ee) return je
          }
          return null
        }
        createAnimationRange(Qe, je, le) {
          if (!this._ranges[Qe]) {
            this._ranges[Qe] = ee._AnimationRangeFactory(Qe, je, le);
            for (let ee = 0, Me = this.animations.length; ee < Me; ee++) this.animations[ee] && this.animations[ee].createRange(Qe, je, le)
          }
        }
        deleteAnimationRange(ee) {
          let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let je = 0, le = this.animations.length; je < le; je++) this.animations[je] && this.animations[je].deleteRange(ee, Qe);
          this._ranges[ee] = null
        }
        getAnimationRange(ee) {
          return this._ranges[ee] || null
        }
        clone(Qe, je, le) {
          const Me = re.c.Clone((() => new ee(Qe, this.yE())), this);
          if (je && (Me.parent = je), !le) {
            const ee = this.getDescendants(!0);
            for (let je = 0; je < ee.length; je++) {
              const le = ee[je];
              le.clone(Qe + "." + le.name, Me)
            }
          }
          return Me
        }
        getAnimationRanges() {
          const ee = [];
          let Qe;
          for (Qe in this._ranges) ee.push(this._ranges[Qe]);
          return ee
        }
        beginAnimation(ee, Qe, je, le) {
          const Me = this.getAnimationRange(ee);
          return Me ? this._scene.beginAnimation(this, Me.from, Me.to, Qe, je, le) : null
        }
        serializeAnimationRanges() {
          const ee = [];
          for (const Qe in this._ranges) {
            const je = this._ranges[Qe];
            if (!je) continue;
            const le = {};
            le.name = Qe, le.from = je.from, le.to = je.to, ee.push(le)
          }
          return ee
        }
        computeWorldMatrix(ee) {
          return this._worldMatrix || (this._worldMatrix = Me.b.Identity()), this._worldMatrix
        }
        dispose(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !ee) {
            const je = this.getDescendants(!0);
            for (const le of je) le.dispose(ee, Qe)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.sE.notifyObservers(this), this.sE.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const je of this._behaviors) je.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(ee, Qe, je) {
          if (Qe.tN)
            for (let le = 0; le < Qe.tN.length; le++) {
              const je = Qe.tN[le];
              ee.createAnimationRange(je.name, je.from, je.to)
            }
        }
        getHierarchyBoundingVectors() {
          let ee, Qe, je = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.yE().incrementRenderId(), this.computeWorldMatrix(!0);
          const ae = this;
          if (ae.wZ && ae.fT) {
            const je = ae.wZ();
            ee = je.boundingBox.minimumWorld.clone(), Qe = je.boundingBox.maximumWorld.clone()
          } else ee = new Me.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), Qe = new Me.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (je) {
            const je = this.getDescendants(!1);
            for (const ae of je) {
              const je = ae;
              if (je.computeWorldMatrix(!0), le && !le(je)) continue;
              if (!je.wZ || 0 === je.getTotalVertices()) continue;
              const Re = je.wZ().boundingBox,
                ne = Re.minimumWorld,
                Ye = Re.maximumWorld;
              Me.q.CheckExtends(ne, ee, Qe), Me.q.CheckExtends(Ye, ee, Qe)
            }
          }
          return {
            min: ee,
            max: Qe
          }
        }
      }, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [(0, ae.J)()], je = [(0, ae.J)()], Ke = [(0, ae.J)()], ie = [(0, ae.J)()], Ae = [(0, ae.J)()], (0, le.h)(null, null, Qe, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ee => "name" in ee,
            get: ee => ee.name,
            set: (ee, Qe) => {
              ee.name = Qe
            }
          },
          metadata: Me
        }, we, fe), (0, le.h)(null, null, je, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ee => "id" in ee,
            get: ee => ee.id,
            set: (ee, Qe) => {
              ee.id = Qe
            }
          },
          metadata: Me
        }, Ne, Pe), (0, le.h)(null, null, Ke, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ee => "uniqueId" in ee,
            get: ee => ee.uniqueId,
            set: (ee, Qe) => {
              ee.uniqueId = Qe
            }
          },
          metadata: Me
        }, me, pe), (0, le.h)(null, null, ie, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ee => "state" in ee,
            get: ee => ee.state,
            set: (ee, Qe) => {
              ee.state = Qe
            }
          },
          metadata: Me
        }, ce, ve), (0, le.h)(null, null, Ae, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ee => "metadata" in ee,
            get: ee => ee.metadata,
            set: (ee, Qe) => {
              ee.metadata = Qe
            }
          },
          metadata: Me
        }, Se, he), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })(), ee._AnimationRangeFactory = (ee, Qe, je) => {
        throw (0, Ye.m)("AnimationRange")
      }, ee._NodeConstructors = {}, ee
    })()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);