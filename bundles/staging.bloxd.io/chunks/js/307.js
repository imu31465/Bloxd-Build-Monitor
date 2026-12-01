export const id = 307;
export const ids = [307];
export const modules = {
  43268: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ke
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(39549),
      Ne = Pe(39674),
      Qe = Pe(43225),
      Fe = Pe(43134),
      ge = Pe(39593),
      Ue = Pe(43197),
      Ke = Pe(43032);
    let ke = (() => {
      var ee, Me;
      let Pe, ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be = Qe.c,
        ve = [],
        ne = [],
        Ae = [],
        ae = [],
        oe = [],
        we = [],
        Je = [],
        Xe = [],
        le = [],
        Ge = [],
        Ve = [],
        ye = [],
        Le = [],
        Ce = [],
        We = [],
        Ye = [],
        Te = [],
        xe = [],
        He = [],
        qe = [],
        ze = [];
      return ee = class extends be {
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
          return (0, Be.d)(this, Me, "f")
        }
        set renderPriority(ee) {
          (0, Be.g)(this, Me, ee, "f")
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
        getProjectionMatrix(ee, Me) {
          return null
        }
        constructor(Pe, fe, Ee) {
          super(Pe, fe, !1), this.diffuse = ((0, Be.m)(this, ve), (0, Be.m)(this, ne, new Ne.b(1, 1, 1))), this.specular = ((0, Be.m)(this, Ae), (0, Be.m)(this, ae, new Ne.b(1, 1, 1))), this.falloffType = ((0, Be.m)(this, oe), (0, Be.m)(this, we, ee.FALLOFF_DEFAULT)), this.intensity = ((0, Be.m)(this, Je), (0, Be.m)(this, Xe, 1)), this._range = ((0, Be.m)(this, le), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = ee.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, Be.m)(this, Ge, void 0), Me.set(this, ((0, Be.m)(this, Ve), (0, Be.m)(this, ye, 0))), this._shadowEnabled = ((0, Be.m)(this, Le), (0, Be.m)(this, Ce, !0)), this._includedOnlyMeshes = (0, Be.m)(this, We), this._excludeWithLayerMask = (0, Be.m)(this, Ye, 0), this._includeOnlyWithLayerMask = ((0, Be.m)(this, Te), (0, Be.m)(this, xe, 0)), this._lightmapMode = ((0, Be.m)(this, He), (0, Be.m)(this, qe, 0)), this._shadowGenerators = ((0, Be.m)(this, ze), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, Ee || this.oW().addLight(this), this._uniformBuffer = new Fe.c(this.oW().xd(), void 0, void 0, Pe), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], Ee || this._resyncMeshes()
        }
        transferTexturesToEffect(ee, Me) {
          return this
        }
        _bindLight(ee, Me, Pe, Be) {
          let fe = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Ee = ee.toString();
          let Qe = !1;
          if (this._uniformBuffer.bindToEffect(Pe, "Light" + Ee), this._renderId !== Me.getRenderId() || this._lastUseSpecular !== Be || !this._uniformBuffer.useUbo) {
            this._renderId = Me.getRenderId(), this._lastUseSpecular = Be;
            const ee = this.getScaledIntensity();
            this.transferToEffect(Pe, Ee), this.diffuse.scaleToRef(ee, Ne.h.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Ne.h.Color3[0], this.range, Ee), Be && (this.specular.scaleToRef(ee, Ne.h.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Ne.h.Color3[1], this.radius, Ee)), Qe = !0
          }
          if (this.transferTexturesToEffect(Pe, Ee), Me.shadowsEnabled && this.shadowEnabled && fe) {
            const ee = this.getShadowGenerator(Me.activeCamera) ?? this.getShadowGenerator();
            ee && (ee.bindShadowLight(Ee, Pe), Qe = !0)
          }
          Qe ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(ee) {
          let Me = "Name: " + this.name;
          if (Me += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let Pe = 0; Pe < this.animations.length; Pe++) Me += ", animation[0]: " + this.animations[Pe].toString(ee);
          return Me
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.mG() || this._resyncMeshes()
        }
        qD(ee) {
          super.qD(ee), this._resyncMeshes()
        }
        getShadowGenerator() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(ee) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return Ee.v.Zero()
        }
        canAffectMesh(ee) {
          return !ee || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(ee)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(ee)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & ee.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & ee.layerMask)))
        }
        dispose(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const ee = this._shadowGenerators.values();
            for (let Me = ee.next(); !0 !== Me.done; Me = ee.next()) {
              Me.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.oW().stopAnimation(this), this._parentContainer) {
            const ee = this._parentContainer.lights.indexOf(this);
            ee > -1 && this._parentContainer.lights.splice(ee, 1), this._parentContainer = null
          }
          for (const Pe of this.oW().meshes) Pe._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.oW().removeLight(this), super.dispose(ee, Me)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(Me) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Be = ee.GetConstructorFromName(this.getTypeID(), Me, this.oW());
          if (!Be) return null;
          const fe = Ke.e.Clone(Be, this);
          return Me && (fe.name = Me), Pe && (fe.parent = Pe), fe.qD(this.isEnabled()), this.onClonedObservable.notifyObservers(fe), fe
        }
        serialize() {
          const ee = Ke.e.Serialize(this);
          if (ee.uniqueId = this.uniqueId, ee.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(ee), this.excludedMeshes.length > 0) {
            ee.excludedMeshesIds = [];
            for (const Me of this.excludedMeshes) ee.excludedMeshesIds.push(Me.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            ee.includedOnlyMeshesIds = [];
            for (const Me of this.includedOnlyMeshes) ee.includedOnlyMeshesIds.push(Me.id)
          }
          return Ke.e.AppendSerializedAnimations(this, ee), ee.OO = this.serializeAnimationRanges(), ee.isEnabled = this.isEnabled(), ee
        }
        static GetConstructorFromName(ee, Me, Pe) {
          const Be = Qe.c.Construct("Light_Type_" + ee, Me, Pe);
          return Be || null
        }
        static Parse(Me, Pe) {
          let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const fe = ee.GetConstructorFromName(Me.type, Me.name, Pe);
          if (!fe) return null;
          const Ee = Ke.e.Parse(fe, Me, Pe, Be);
          if (Me.excludedMeshesIds && (Ee._excludedMeshesIds = Me.excludedMeshesIds), Me.includedOnlyMeshesIds && (Ee._includedOnlyMeshesIds = Me.includedOnlyMeshesIds), void 0 !== Me.parentId && (Ee._waitingParentId = Me.parentId), void 0 !== Me.parentInstanceIndex && (Ee._waitingParentInstanceIndex = Me.parentInstanceIndex), void 0 !== Me.falloffType && (Ee.falloffType = Me.falloffType), void 0 !== Me.lightmapMode && (Ee.lightmapMode = Me.lightmapMode), Me.animations) {
            for (let ee = 0; ee < Me.animations.length; ee++) {
              const Pe = Me.animations[ee],
                Be = (0, ge.e)("BABYLON.Animation");
              Be && Ee.animations.push(Be.Parse(Pe))
            }
            Qe.c.ParseAnimationRanges(Ee, Me, Pe)
          }
          return Me.autoAnimate && Pe.beginAnimation(Ee, Me.autoAnimateFrom, Me.autoAnimateTo, Me.autoAnimateLoop, Me.autoAnimateSpeed || 1), void 0 !== Me.isEnabled && Ee.qD(Me.isEnabled), Ee._onParsed(Me, Pe, Be), Ee
        }
        _onParsed(ee, Me) {}
        _hookArrayForExcluded(ee) {
          var Me = this;
          const Pe = ee.push;
          ee.push = function() {
            for (var Be = arguments.length, fe = new Array(Be), Ee = 0; Ee < Be; Ee++) fe[Ee] = arguments[Ee];
            const Ne = Pe.apply(ee, fe);
            if (Me._clusteredContainer) return Ne;
            for (const ee of fe) ee._resyncLightSource(Me);
            return Ne
          };
          const Be = ee.splice;
          ee.splice = (Me, Pe) => {
            const fe = Be.call(ee, Me, Pe ?? ee.length);
            if (this._clusteredContainer) return fe;
            for (const ee of fe) ee._resyncLightSource(this);
            return fe
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(ee) {
          var Me = this;
          const Pe = ee.push;
          ee.push = function() {
            for (var Be = arguments.length, fe = new Array(Be), Ee = 0; Ee < Be; Ee++) fe[Ee] = arguments[Ee];
            const Ne = Pe.apply(ee, fe);
            return Me._resyncMeshes(), Ne
          };
          const Be = ee.splice;
          ee.splice = (Me, Pe) => {
            const fe = Be.call(ee, Me, Pe ?? ee.length);
            return this._resyncMeshes(), fe
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const ee of this.oW().meshes) ee._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const ee of this.oW().meshes) - 1 !== ee.lightSources.indexOf(this) && ee._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.oW().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let Me = 0;
          const Pe = this.getTypeID();
          let Be = this.intensityMode;
          switch (Be === ee.INTENSITYMODE_AUTOMATIC && (Be = Pe === ee.LIGHTTYPEID_DIRECTIONALLIGHT ? ee.INTENSITYMODE_ILLUMINANCE : ee.INTENSITYMODE_LUMINOUSINTENSITY), Pe) {
            case ee.LIGHTTYPEID_POINTLIGHT:
            case ee.LIGHTTYPEID_SPOTLIGHT:
              switch (Be) {
                case ee.INTENSITYMODE_LUMINOUSPOWER:
                  Me = 1 / (4 * Math.PI);
                  break;
                case ee.INTENSITYMODE_LUMINOUSINTENSITY:
                  Me = 1;
                  break;
                case ee.INTENSITYMODE_LUMINANCE:
                  Me = this.radius * this.radius
              }
              break;
            case ee.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (Be) {
                case ee.INTENSITYMODE_ILLUMINANCE:
                  Me = 1;
                  break;
                case ee.INTENSITYMODE_LUMINANCE: {
                  let ee = this.radius;
                  ee = Math.max(ee, .001);
                  Me = 2 * Math.PI * (1 - Math.cos(ee));
                  break
                }
              }
              break;
            case ee.LIGHTTYPEID_HEMISPHERICLIGHT:
            case ee.LIGHTTYPEID_RECT_AREALIGHT:
              Me = 1
          }
          return Me
        }
        _reorderLightsInScene() {
          const ee = this.oW();
          0 != this._renderPriority && (ee.requireLightSorting = !0), this.oW().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, Me = new WeakMap, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(be[Symbol.metadata] ?? null) : void 0;
        Pe = [(0, fe.l)()], ke = [(0, fe.l)()], ie = [(0, fe.L)()], de = [(0, fe.L)()], me = [(0, fe.L)()], Oe = [(0, fe.L)()], Re = [(0, fe.L)()], ue = [(0, fe.L)()], Ze = [(0, fe.g)("_reorderLightsInScene")], Se = [(0, fe.L)("shadowEnabled")], re = [(0, fe.L)("excludeWithLayerMask")], Ie = [(0, fe.L)("includeOnlyWithLayerMask")], De = [(0, fe.L)("lightmapMode")], (0, Be.j)(ee, null, me, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: ee => "range" in ee,
            get: ee => ee.range
          },
          metadata: Me
        }, null, ve), (0, Be.j)(ee, null, Oe, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "intensityMode" in ee,
            get: ee => ee.intensityMode
          },
          metadata: Me
        }, null, ve), (0, Be.j)(ee, null, Re, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: ee => "radius" in ee,
            get: ee => ee.radius
          },
          metadata: Me
        }, null, ve), (0, Be.j)(ee, null, Ze, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ee => "renderPriority" in ee,
            get: ee => ee.renderPriority,
            set: (ee, Me) => {
              ee.renderPriority = Me
            }
          },
          metadata: Me
        }, ye, Le), (0, Be.j)(null, null, Pe, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: ee => "diffuse" in ee,
            get: ee => ee.diffuse,
            set: (ee, Me) => {
              ee.diffuse = Me
            }
          },
          metadata: Me
        }, ne, Ae), (0, Be.j)(null, null, ke, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: ee => "specular" in ee,
            get: ee => ee.specular,
            set: (ee, Me) => {
              ee.specular = Me
            }
          },
          metadata: Me
        }, ae, oe), (0, Be.j)(null, null, ie, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: ee => "falloffType" in ee,
            get: ee => ee.falloffType,
            set: (ee, Me) => {
              ee.falloffType = Me
            }
          },
          metadata: Me
        }, we, Je), (0, Be.j)(null, null, de, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "intensity" in ee,
            get: ee => ee.intensity,
            set: (ee, Me) => {
              ee.intensity = Me
            }
          },
          metadata: Me
        }, Xe, le), (0, Be.j)(null, null, ue, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: ee => "_renderPriority" in ee,
            get: ee => ee._renderPriority,
            set: (ee, Me) => {
              ee._renderPriority = Me
            }
          },
          metadata: Me
        }, Ge, Ve), (0, Be.j)(null, null, Se, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "_shadowEnabled" in ee,
            get: ee => ee._shadowEnabled,
            set: (ee, Me) => {
              ee._shadowEnabled = Me
            }
          },
          metadata: Me
        }, Ce, We), (0, Be.j)(null, null, re, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ee => "_excludeWithLayerMask" in ee,
            get: ee => ee._excludeWithLayerMask,
            set: (ee, Me) => {
              ee._excludeWithLayerMask = Me
            }
          },
          metadata: Me
        }, Ye, Te), (0, Be.j)(null, null, Ie, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: ee => "_includeOnlyWithLayerMask" in ee,
            get: ee => ee._includeOnlyWithLayerMask,
            set: (ee, Me) => {
              ee._includeOnlyWithLayerMask = Me
            }
          },
          metadata: Me
        }, xe, He), (0, Be.j)(null, null, De, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "_lightmapMode" in ee,
            get: ee => ee._lightmapMode,
            set: (ee, Me) => {
              ee._lightmapMode = Me
            }
          },
          metadata: Me
        }, qe, ze), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })(), ee.FALLOFF_DEFAULT = Ue.e.FALLOFF_DEFAULT, ee.FALLOFF_PHYSICAL = Ue.e.FALLOFF_PHYSICAL, ee.FALLOFF_GLTF = Ue.e.FALLOFF_GLTF, ee.FALLOFF_STANDARD = Ue.e.FALLOFF_STANDARD, ee.LIGHTMAP_DEFAULT = Ue.e.LIGHTMAP_DEFAULT, ee.LIGHTMAP_SPECULAR = Ue.e.LIGHTMAP_SPECULAR, ee.LIGHTMAP_SHADOWSONLY = Ue.e.LIGHTMAP_SHADOWSONLY, ee.INTENSITYMODE_AUTOMATIC = Ue.e.INTENSITYMODE_AUTOMATIC, ee.INTENSITYMODE_LUMINOUSPOWER = Ue.e.INTENSITYMODE_LUMINOUSPOWER, ee.INTENSITYMODE_LUMINOUSINTENSITY = Ue.e.INTENSITYMODE_LUMINOUSINTENSITY, ee.INTENSITYMODE_ILLUMINANCE = Ue.e.INTENSITYMODE_ILLUMINANCE, ee.INTENSITYMODE_LUMINANCE = Ue.e.INTENSITYMODE_LUMINANCE, ee.LIGHTTYPEID_POINTLIGHT = Ue.e.LIGHTTYPEID_POINTLIGHT, ee.LIGHTTYPEID_DIRECTIONALLIGHT = Ue.e.LIGHTTYPEID_DIRECTIONALLIGHT, ee.LIGHTTYPEID_SPOTLIGHT = Ue.e.LIGHTTYPEID_SPOTLIGHT, ee.LIGHTTYPEID_HEMISPHERICLIGHT = Ue.e.LIGHTTYPEID_HEMISPHERICLIGHT, ee.LIGHTTYPEID_RECT_AREALIGHT = Ue.e.LIGHTTYPEID_RECT_AREALIGHT, ee
    })()
  },
  43225: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ke
    });
    var Be = Pe(43010),
      fe = Pe(39549),
      Ee = Pe(43017),
      Ne = Pe(39579),
      Qe = Pe(39574),
      Fe = Pe(42895),
      ge = Pe(43032);
    class Ue {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Ne.d, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new Ne.d, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let Ke = (() => {
      var ee;
      let Me, Pe, Ke, ke, ie, de = [],
        me = [],
        Oe = [],
        Re = [],
        ue = [],
        Ze = [],
        Se = [],
        re = [],
        Ie = [],
        De = [];
      return ee = class {
        static AddNodeConstructor(ee, Me) {
          this._NodeConstructors[ee] = Me
        }
        static Construct(ee, Me, Pe, Be) {
          const fe = this._NodeConstructors[ee];
          return fe ? fe(Me, Pe, Be) : null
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
        mG() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(ee) {
          if (this._parentNode === ee) return;
          const Me = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const Me = this._parentNode._children.indexOf(this); - 1 !== Me && this._parentNode._children.splice(Me, 1), ee || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = ee, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Me || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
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
              Me = ee.length - 1;
            ee[this._nodeDataStorage._sceneRootNodesIndex] = ee[Me], ee[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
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
          this._onDisposeObserver && this.zW.remove(this._onDisposeObserver), this._onDisposeObserver = this.zW.add(ee)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var ee;
          return (ee = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (ee._onEffectiveEnabledStateChangedObservable = new Ne.d)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new Ue, this.name = (0, Be.m)(this, de, void 0), this.id = ((0, Be.m)(this, me), (0, Be.m)(this, Oe, void 0)), this.uniqueId = ((0, Be.m)(this, Re), (0, Be.m)(this, ue, void 0)), this.state = ((0, Be.m)(this, Ze), (0, Be.m)(this, Se, "")), this.metadata = ((0, Be.m)(this, re), (0, Be.m)(this, Ie, null)), this._internalMetadata = (0, Be.m)(this, De), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new Ne.d, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = fe.e.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.zW = new Ne.d, this._onDisposeObserver = null, this._behaviors = new Array, this.name = ee, this.id = ee, this._scene = Me || Qe.c.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), Pe && this._addToSceneRootNodes()
        }
        oW() {
          return this._scene
        }
        xd() {
          return this._scene.xd()
        }
        addBehavior(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(ee) || (ee.init(), this._scene.isLoading && !Me ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(ee) && ee.attach(this)
          })) : ee.attach(this), this._behaviors.push(ee)), this
        }
        removeBehavior(ee) {
          const Me = this._behaviors.indexOf(ee);
          return -1 === Me || (this._behaviors.splice(Me, 1), ee.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(ee) {
          for (const Me of this._behaviors)
            if (Me.name === ee) return Me;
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
        jBe(ee) {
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
            Me = ee ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const Pe of this._children) Pe._syncParentEnabledState();
          if (ee) {
            const ee = this.isEnabled();
            ee !== Me && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ee)
          }
        }
        qD(ee) {
          if (this._nodeDataStorage._isEnabled === ee) return;
          const Me = this._hasEffectiveEnabledStateObservers(),
            Pe = Me ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = ee, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(ee), Me) {
            const ee = this.isEnabled();
            ee !== Pe && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ee)
          }
        }
        isDescendantOf(ee) {
          return !!this.parent && (this.parent === ee || this.parent.isDescendantOf(ee))
        }
        _getDescendants(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let Be = 0; Be < this._children.length; Be++) {
              const fe = this._children[Be];
              Pe && !Pe(fe) || ee.push(fe), Me || fe._getDescendants(ee, !1, Pe)
            }
        }
        getDescendants(ee, Me) {
          const Pe = [];
          return this._getDescendants(Pe, ee, Me), Pe
        }
        getChildMeshes(ee, Me) {
          const Pe = [];
          return this._getDescendants(Pe, ee, (ee => (!Me || Me(ee)) && void 0 !== ee.cullingStrategy)), Pe
        }
        getChildren(ee) {
          let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(Me, ee)
        }
        _setReady(ee) {
          ee !== this._nodeDataStorage._isReady && (ee ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(ee) {
          for (let Me = 0; Me < this.animations.length; Me++) {
            const Pe = this.animations[Me];
            if (Pe.name === ee) return Pe
          }
          return null
        }
        createAnimationRange(Me, Pe, Be) {
          if (!this._ranges[Me]) {
            this._ranges[Me] = ee._AnimationRangeFactory(Me, Pe, Be);
            for (let ee = 0, fe = this.animations.length; ee < fe; ee++) this.animations[ee] && this.animations[ee].createRange(Me, Pe, Be)
          }
        }
        deleteAnimationRange(ee) {
          let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let Pe = 0, Be = this.animations.length; Pe < Be; Pe++) this.animations[Pe] && this.animations[Pe].deleteRange(ee, Me);
          this._ranges[ee] = null
        }
        getAnimationRange(ee) {
          return this._ranges[ee] || null
        }
        clone(Me, Pe, Be) {
          const fe = ge.e.Clone((() => new ee(Me, this.oW())), this);
          if (Pe && (fe.parent = Pe), !Be) {
            const ee = this.getDescendants(!0);
            for (let Pe = 0; Pe < ee.length; Pe++) {
              const Be = ee[Pe];
              Be.clone(Me + "." + Be.name, fe)
            }
          }
          return fe
        }
        getAnimationRanges() {
          const ee = [];
          let Me;
          for (Me in this._ranges) ee.push(this._ranges[Me]);
          return ee
        }
        beginAnimation(ee, Me, Pe, Be) {
          const fe = this.getAnimationRange(ee);
          return fe ? this._scene.beginAnimation(this, fe.from, fe.to, Me, Pe, Be) : null
        }
        serializeAnimationRanges() {
          const ee = [];
          for (const Me in this._ranges) {
            const Pe = this._ranges[Me];
            if (!Pe) continue;
            const Be = {};
            Be.name = Me, Be.from = Pe.from, Be.to = Pe.to, ee.push(Be)
          }
          return ee
        }
        computeWorldMatrix(ee) {
          return this._worldMatrix || (this._worldMatrix = fe.e.Identity()), this._worldMatrix
        }
        dispose(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !ee) {
            const Pe = this.getDescendants(!0);
            for (const Be of Pe) Be.dispose(ee, Me)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.zW.notifyObservers(this), this.zW.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const Pe of this._behaviors) Pe.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(ee, Me, Pe) {
          if (Me.OO)
            for (let Be = 0; Be < Me.OO.length; Be++) {
              const Pe = Me.OO[Be];
              ee.createAnimationRange(Pe.name, Pe.from, Pe.to)
            }
        }
        getHierarchyBoundingVectors() {
          let ee, Me, Pe = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.oW().incrementRenderId(), this.computeWorldMatrix(!0);
          const Ee = this;
          if (Ee.TY && Ee.aJ) {
            const Pe = Ee.TY();
            ee = Pe.boundingBox.minimumWorld.clone(), Me = Pe.boundingBox.maximumWorld.clone()
          } else ee = new fe.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), Me = new fe.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (Pe) {
            const Pe = this.getDescendants(!1);
            for (const Ee of Pe) {
              const Pe = Ee;
              if (Pe.computeWorldMatrix(!0), Be && !Be(Pe)) continue;
              if (!Pe.TY || 0 === Pe.getTotalVertices()) continue;
              const Ne = Pe.TY().boundingBox,
                Qe = Ne.minimumWorld,
                Fe = Ne.maximumWorld;
              fe.v.CheckExtends(Qe, ee, Me), fe.v.CheckExtends(Fe, ee, Me)
            }
          }
          return {
            min: ee,
            max: Me
          }
        }
      }, (() => {
        const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [(0, Ee.L)()], Pe = [(0, Ee.L)()], Ke = [(0, Ee.L)()], ke = [(0, Ee.L)()], ie = [(0, Ee.L)()], (0, Be.j)(null, null, Me, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ee => "name" in ee,
            get: ee => ee.name,
            set: (ee, Me) => {
              ee.name = Me
            }
          },
          metadata: fe
        }, de, me), (0, Be.j)(null, null, Pe, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ee => "id" in ee,
            get: ee => ee.id,
            set: (ee, Me) => {
              ee.id = Me
            }
          },
          metadata: fe
        }, Oe, Re), (0, Be.j)(null, null, Ke, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ee => "uniqueId" in ee,
            get: ee => ee.uniqueId,
            set: (ee, Me) => {
              ee.uniqueId = Me
            }
          },
          metadata: fe
        }, ue, Ze), (0, Be.j)(null, null, ke, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ee => "state" in ee,
            get: ee => ee.state,
            set: (ee, Me) => {
              ee.state = Me
            }
          },
          metadata: fe
        }, Se, re), (0, Be.j)(null, null, ie, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ee => "metadata" in ee,
            get: ee => ee.metadata,
            set: (ee, Me) => {
              ee.metadata = Me
            }
          },
          metadata: fe
        }, Ie, De), fe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fe
        })
      })(), ee._AnimationRangeFactory = (ee, Me, Pe) => {
        throw (0, Fe.j)("AnimationRange")
      }, ee._NodeConstructors = {}, ee
    })()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);