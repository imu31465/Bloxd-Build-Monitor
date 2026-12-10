export const id = 333;
export const ids = [333];
export const modules = {
  45031: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(41256),
      uN = eN(41365),
      KN = eN(44993),
      HN = eN(44901),
      FN = eN(41304),
      fN = eN(44970),
      rN = eN(44795);
    let dN = (() => {
      var NN, nN;
      let eN, dN, LN, BN, jN, TN, hN, RN, XN, YN, gN, JN, iN, wN = KN.e,
        ZN = [],
        bN = [],
        GN = [],
        sN = [],
        cN = [],
        oN = [],
        yN = [],
        CN = [],
        MN = [],
        DN = [],
        pN = [],
        vN = [],
        IN = [],
        SN = [],
        kN = [],
        UN = [],
        QN = [],
        lN = [],
        xN = [],
        aN = [],
        PN = [];
      return NN = class extends wN {
        get range() {
          return this._range
        }
        set range(NN) {
          this._range = NN, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(NN) {
          this._intensityMode = NN, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(NN) {
          this._radius = NN, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, tN.b)(this, nN, "f")
        }
        set renderPriority(NN) {
          (0, tN.f)(this, nN, NN, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(NN) {
          this._shadowEnabled !== NN && (this._shadowEnabled = NN, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(NN) {
          this._includedOnlyMeshes = NN, this._hookArrayForIncludedOnly(NN)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(NN) {
          this._excludedMeshes = NN, this._hookArrayForExcluded(NN)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(NN) {
          this._excludeWithLayerMask = NN, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(NN) {
          this._includeOnlyWithLayerMask = NN, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(NN) {
          this._lightmapMode !== NN && (this._lightmapMode = NN, this._markMeshesAsLightDirty())
        }
        getViewMatrix(NN) {
          return null
        }
        getProjectionMatrix(NN, nN) {
          return null
        }
        constructor(eN, ON, VN) {
          super(eN, ON, !1), this.diffuse = ((0, tN.m)(this, ZN), (0, tN.m)(this, bN, new uN.d(1, 1, 1))), this.specular = ((0, tN.m)(this, GN), (0, tN.m)(this, sN, new uN.d(1, 1, 1))), this.falloffType = ((0, tN.m)(this, cN), (0, tN.m)(this, oN, NN.FALLOFF_DEFAULT)), this.intensity = ((0, tN.m)(this, yN), (0, tN.m)(this, CN, 1)), this._range = ((0, tN.m)(this, MN), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = NN.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, tN.m)(this, DN, void 0), nN.set(this, ((0, tN.m)(this, pN), (0, tN.m)(this, vN, 0))), this._shadowEnabled = ((0, tN.m)(this, IN), (0, tN.m)(this, SN, !0)), this._includedOnlyMeshes = (0, tN.m)(this, kN), this._excludeWithLayerMask = (0, tN.m)(this, UN, 0), this._includeOnlyWithLayerMask = ((0, tN.m)(this, QN), (0, tN.m)(this, lN, 0)), this._lightmapMode = ((0, tN.m)(this, xN), (0, tN.m)(this, aN, 0)), this._shadowGenerators = ((0, tN.m)(this, PN), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, VN || this.UW().addLight(this), this._uniformBuffer = new HN.c(this.UW().zB(), void 0, void 0, eN), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], VN || this._resyncMeshes()
        }
        transferTexturesToEffect(NN, nN) {
          return this
        }
        _bindLight(NN, nN, eN, tN) {
          let ON = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const VN = NN.toString();
          let KN = !1;
          if (this._uniformBuffer.bindToEffect(eN, "Light" + VN), this._renderId !== nN.getRenderId() || this._lastUseSpecular !== tN || !this._uniformBuffer.useUbo) {
            this._renderId = nN.getRenderId(), this._lastUseSpecular = tN;
            const NN = this.getScaledIntensity();
            this.transferToEffect(eN, VN), this.diffuse.scaleToRef(NN, uN.l.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", uN.l.Color3[0], this.range, VN), tN && (this.specular.scaleToRef(NN, uN.l.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", uN.l.Color3[1], this.radius, VN)), KN = !0
          }
          if (this.transferTexturesToEffect(eN, VN), nN.shadowsEnabled && this.shadowEnabled && ON) {
            const NN = this.getShadowGenerator(nN.activeCamera) ?? this.getShadowGenerator();
            NN && (NN.bindShadowLight(VN, eN), KN = !0)
          }
          KN ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(NN) {
          let nN = "Name: " + this.name;
          if (nN += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let eN = 0; eN < this.animations.length; eN++) nN += ", animation[0]: " + this.animations[eN].toString(NN);
          return nN
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.pC() || this._resyncMeshes()
        }
        bJ(NN) {
          super.bJ(NN), this._resyncMeshes()
        }
        getShadowGenerator() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(NN) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return VN.q.Zero()
        }
        canAffectMesh(NN) {
          return !NN || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(NN)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(NN)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & NN.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & NN.layerMask)))
        }
        dispose(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const NN = this._shadowGenerators.values();
            for (let nN = NN.next(); !0 !== nN.done; nN = NN.next()) {
              nN.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.UW().stopAnimation(this), this._parentContainer) {
            const NN = this._parentContainer.lights.indexOf(this);
            NN > -1 && this._parentContainer.lights.splice(NN, 1), this._parentContainer = null
          }
          for (const eN of this.UW().meshes) eN._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.UW().removeLight(this), super.dispose(NN, nN)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(nN) {
          let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const tN = NN.GetConstructorFromName(this.getTypeID(), nN, this.UW());
          if (!tN) return null;
          const ON = rN.b.Clone(tN, this);
          return nN && (ON.name = nN), eN && (ON.parent = eN), ON.bJ(this.isEnabled()), this.onClonedObservable.notifyObservers(ON), ON
        }
        serialize() {
          const NN = rN.b.Serialize(this);
          if (NN.uniqueId = this.uniqueId, NN.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(NN), this.excludedMeshes.length > 0) {
            NN.excludedMeshesIds = [];
            for (const nN of this.excludedMeshes) NN.excludedMeshesIds.push(nN.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            NN.includedOnlyMeshesIds = [];
            for (const nN of this.includedOnlyMeshes) NN.includedOnlyMeshesIds.push(nN.id)
          }
          return rN.b.AppendSerializedAnimations(this, NN), NN.bT = this.serializeAnimationRanges(), NN.isEnabled = this.isEnabled(), NN
        }
        static GetConstructorFromName(NN, nN, eN) {
          const tN = KN.e.Construct("Light_Type_" + NN, nN, eN);
          return tN || null
        }
        static Parse(nN, eN) {
          let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const ON = NN.GetConstructorFromName(nN.type, nN.name, eN);
          if (!ON) return null;
          const VN = rN.b.Parse(ON, nN, eN, tN);
          if (nN.excludedMeshesIds && (VN._excludedMeshesIds = nN.excludedMeshesIds), nN.includedOnlyMeshesIds && (VN._includedOnlyMeshesIds = nN.includedOnlyMeshesIds), void 0 !== nN.parentId && (VN._waitingParentId = nN.parentId), void 0 !== nN.parentInstanceIndex && (VN._waitingParentInstanceIndex = nN.parentInstanceIndex), void 0 !== nN.falloffType && (VN.falloffType = nN.falloffType), void 0 !== nN.lightmapMode && (VN.lightmapMode = nN.lightmapMode), nN.animations) {
            for (let NN = 0; NN < nN.animations.length; NN++) {
              const eN = nN.animations[NN],
                tN = (0, FN.c)("BABYLON.Animation");
              tN && VN.animations.push(tN.Parse(eN))
            }
            KN.e.ParseAnimationRanges(VN, nN, eN)
          }
          return nN.autoAnimate && eN.beginAnimation(VN, nN.autoAnimateFrom, nN.autoAnimateTo, nN.autoAnimateLoop, nN.autoAnimateSpeed || 1), void 0 !== nN.isEnabled && VN.bJ(nN.isEnabled), VN._onParsed(nN, eN, tN), VN
        }
        _onParsed(NN, nN) {}
        _hookArrayForExcluded(NN) {
          var nN = this;
          const eN = NN.push;
          NN.push = function() {
            for (var tN = arguments.length, ON = new Array(tN), VN = 0; VN < tN; VN++) ON[VN] = arguments[VN];
            const uN = eN.apply(NN, ON);
            if (nN._clusteredContainer) return uN;
            for (const NN of ON) NN._resyncLightSource(nN);
            return uN
          };
          const tN = NN.splice;
          NN.splice = (nN, eN) => {
            const ON = tN.call(NN, nN, eN ?? NN.length);
            if (this._clusteredContainer) return ON;
            for (const NN of ON) NN._resyncLightSource(this);
            return ON
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(NN) {
          var nN = this;
          const eN = NN.push;
          NN.push = function() {
            for (var tN = arguments.length, ON = new Array(tN), VN = 0; VN < tN; VN++) ON[VN] = arguments[VN];
            const uN = eN.apply(NN, ON);
            return nN._resyncMeshes(), uN
          };
          const tN = NN.splice;
          NN.splice = (nN, eN) => {
            const ON = tN.call(NN, nN, eN ?? NN.length);
            return this._resyncMeshes(), ON
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const NN of this.UW().meshes) NN._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const NN of this.UW().meshes) - 1 !== NN.lightSources.indexOf(this) && NN._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.UW().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let nN = 0;
          const eN = this.getTypeID();
          let tN = this.intensityMode;
          switch (tN === NN.INTENSITYMODE_AUTOMATIC && (tN = eN === NN.LIGHTTYPEID_DIRECTIONALLIGHT ? NN.INTENSITYMODE_ILLUMINANCE : NN.INTENSITYMODE_LUMINOUSINTENSITY), eN) {
            case NN.LIGHTTYPEID_POINTLIGHT:
            case NN.LIGHTTYPEID_SPOTLIGHT:
              switch (tN) {
                case NN.INTENSITYMODE_LUMINOUSPOWER:
                  nN = 1 / (4 * Math.PI);
                  break;
                case NN.INTENSITYMODE_LUMINOUSINTENSITY:
                  nN = 1;
                  break;
                case NN.INTENSITYMODE_LUMINANCE:
                  nN = this.radius * this.radius
              }
              break;
            case NN.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (tN) {
                case NN.INTENSITYMODE_ILLUMINANCE:
                  nN = 1;
                  break;
                case NN.INTENSITYMODE_LUMINANCE: {
                  let NN = this.radius;
                  NN = Math.max(NN, .001);
                  nN = 2 * Math.PI * (1 - Math.cos(NN));
                  break
                }
              }
              break;
            case NN.LIGHTTYPEID_HEMISPHERICLIGHT:
            case NN.LIGHTTYPEID_RECT_AREALIGHT:
              nN = 1
          }
          return nN
        }
        _reorderLightsInScene() {
          const NN = this.UW();
          0 != this._renderPriority && (NN.requireLightSorting = !0), this.UW().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, nN = new WeakMap, (() => {
        const nN = "function" === typeof Symbol && Symbol.metadata ? Object.create(wN[Symbol.metadata] ?? null) : void 0;
        eN = [(0, ON.h)()], dN = [(0, ON.h)()], LN = [(0, ON.A)()], BN = [(0, ON.A)()], jN = [(0, ON.A)()], TN = [(0, ON.A)()], hN = [(0, ON.A)()], RN = [(0, ON.A)()], XN = [(0, ON.c)("_reorderLightsInScene")], YN = [(0, ON.A)("shadowEnabled")], gN = [(0, ON.A)("excludeWithLayerMask")], JN = [(0, ON.A)("includeOnlyWithLayerMask")], iN = [(0, ON.A)("lightmapMode")], (0, tN.i)(NN, null, jN, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: NN => "range" in NN,
            get: NN => NN.range
          },
          metadata: nN
        }, null, ZN), (0, tN.i)(NN, null, TN, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: NN => "intensityMode" in NN,
            get: NN => NN.intensityMode
          },
          metadata: nN
        }, null, ZN), (0, tN.i)(NN, null, hN, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: NN => "radius" in NN,
            get: NN => NN.radius
          },
          metadata: nN
        }, null, ZN), (0, tN.i)(NN, null, XN, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: NN => "renderPriority" in NN,
            get: NN => NN.renderPriority,
            set: (NN, nN) => {
              NN.renderPriority = nN
            }
          },
          metadata: nN
        }, vN, IN), (0, tN.i)(null, null, eN, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: NN => "diffuse" in NN,
            get: NN => NN.diffuse,
            set: (NN, nN) => {
              NN.diffuse = nN
            }
          },
          metadata: nN
        }, bN, GN), (0, tN.i)(null, null, dN, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: NN => "specular" in NN,
            get: NN => NN.specular,
            set: (NN, nN) => {
              NN.specular = nN
            }
          },
          metadata: nN
        }, sN, cN), (0, tN.i)(null, null, LN, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: NN => "falloffType" in NN,
            get: NN => NN.falloffType,
            set: (NN, nN) => {
              NN.falloffType = nN
            }
          },
          metadata: nN
        }, oN, yN), (0, tN.i)(null, null, BN, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: NN => "intensity" in NN,
            get: NN => NN.intensity,
            set: (NN, nN) => {
              NN.intensity = nN
            }
          },
          metadata: nN
        }, CN, MN), (0, tN.i)(null, null, RN, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: NN => "_renderPriority" in NN,
            get: NN => NN._renderPriority,
            set: (NN, nN) => {
              NN._renderPriority = nN
            }
          },
          metadata: nN
        }, DN, pN), (0, tN.i)(null, null, YN, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "_shadowEnabled" in NN,
            get: NN => NN._shadowEnabled,
            set: (NN, nN) => {
              NN._shadowEnabled = nN
            }
          },
          metadata: nN
        }, SN, kN), (0, tN.i)(null, null, gN, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: NN => "_excludeWithLayerMask" in NN,
            get: NN => NN._excludeWithLayerMask,
            set: (NN, nN) => {
              NN._excludeWithLayerMask = nN
            }
          },
          metadata: nN
        }, UN, QN), (0, tN.i)(null, null, JN, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: NN => "_includeOnlyWithLayerMask" in NN,
            get: NN => NN._includeOnlyWithLayerMask,
            set: (NN, nN) => {
              NN._includeOnlyWithLayerMask = nN
            }
          },
          metadata: nN
        }, lN, xN), (0, tN.i)(null, null, iN, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: NN => "_lightmapMode" in NN,
            get: NN => NN._lightmapMode,
            set: (NN, nN) => {
              NN._lightmapMode = nN
            }
          },
          metadata: nN
        }, aN, PN), nN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nN
        })
      })(), NN.FALLOFF_DEFAULT = fN.c.FALLOFF_DEFAULT, NN.FALLOFF_PHYSICAL = fN.c.FALLOFF_PHYSICAL, NN.FALLOFF_GLTF = fN.c.FALLOFF_GLTF, NN.FALLOFF_STANDARD = fN.c.FALLOFF_STANDARD, NN.LIGHTMAP_DEFAULT = fN.c.LIGHTMAP_DEFAULT, NN.LIGHTMAP_SPECULAR = fN.c.LIGHTMAP_SPECULAR, NN.LIGHTMAP_SHADOWSONLY = fN.c.LIGHTMAP_SHADOWSONLY, NN.INTENSITYMODE_AUTOMATIC = fN.c.INTENSITYMODE_AUTOMATIC, NN.INTENSITYMODE_LUMINOUSPOWER = fN.c.INTENSITYMODE_LUMINOUSPOWER, NN.INTENSITYMODE_LUMINOUSINTENSITY = fN.c.INTENSITYMODE_LUMINOUSINTENSITY, NN.INTENSITYMODE_ILLUMINANCE = fN.c.INTENSITYMODE_ILLUMINANCE, NN.INTENSITYMODE_LUMINANCE = fN.c.INTENSITYMODE_LUMINANCE, NN.LIGHTTYPEID_POINTLIGHT = fN.c.LIGHTTYPEID_POINTLIGHT, NN.LIGHTTYPEID_DIRECTIONALLIGHT = fN.c.LIGHTTYPEID_DIRECTIONALLIGHT, NN.LIGHTTYPEID_SPOTLIGHT = fN.c.LIGHTTYPEID_SPOTLIGHT, NN.LIGHTTYPEID_HEMISPHERICLIGHT = fN.c.LIGHTTYPEID_HEMISPHERICLIGHT, NN.LIGHTTYPEID_RECT_AREALIGHT = fN.c.LIGHTTYPEID_RECT_AREALIGHT, NN
    })()
  },
  44993: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => rN
    });
    var tN = eN(44781),
      ON = eN(41256),
      VN = eN(44785),
      uN = eN(41280),
      KN = eN(41274),
      HN = eN(44658),
      FN = eN(44795);
    class fN {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new uN.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new uN.c, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let rN = (() => {
      var NN;
      let nN, eN, rN, dN, LN, BN = [],
        jN = [],
        TN = [],
        hN = [],
        RN = [],
        XN = [],
        YN = [],
        gN = [],
        JN = [],
        iN = [];
      return NN = class {
        static AddNodeConstructor(NN, nN) {
          this._NodeConstructors[NN] = nN
        }
        static Construct(NN, nN, eN, tN) {
          const ON = this._NodeConstructors[NN];
          return ON ? ON(nN, eN, tN) : null
        }
        set accessibilityTag(NN) {
          this._accessibilityTag = NN, this.onAccessibilityTagChangedObservable.notifyObservers(NN)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(NN) {
          this._nodeDataStorage._doNotSerialize = NN
        }
        pC() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(NN) {
          if (this._parentNode === NN) return;
          const nN = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const nN = this._parentNode._children.indexOf(this); - 1 !== nN && this._parentNode._children.splice(nN, 1), NN || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = NN, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), nN || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(NN) {
          this._nodeDataStorage._inheritVisibility = NN
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(NN) {
          this._nodeDataStorage._isVisible = NN
        }
        _serializeAsParent(NN) {
          NN.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const NN = this._scene.rootNodes,
              nN = NN.length - 1;
            NN[this._nodeDataStorage._sceneRootNodesIndex] = NN[nN], NN[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(NN) {
          this._animationPropertiesOverride = NN
        }
        getClassName() {
          return "Node"
        }
        set onDispose(NN) {
          this._onDisposeObserver && this.xW.remove(this._onDisposeObserver), this._onDisposeObserver = this.xW.add(NN)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var NN;
          return (NN = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (NN._onEffectiveEnabledStateChangedObservable = new uN.c)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new fN, this.name = (0, tN.m)(this, BN, void 0), this.id = ((0, tN.m)(this, jN), (0, tN.m)(this, TN, void 0)), this.uniqueId = ((0, tN.m)(this, hN), (0, tN.m)(this, RN, void 0)), this.state = ((0, tN.m)(this, XN), (0, tN.m)(this, YN, "")), this.metadata = ((0, tN.m)(this, gN), (0, tN.m)(this, JN, null)), this._internalMetadata = (0, tN.m)(this, iN), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new uN.c, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = ON.d.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.xW = new uN.c, this._onDisposeObserver = null, this._behaviors = new Array, this.name = NN, this.id = NN, this._scene = nN || KN.e.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), eN && this._addToSceneRootNodes()
        }
        UW() {
          return this._scene
        }
        zB() {
          return this._scene.zB()
        }
        addBehavior(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(NN) || (NN.init(), this._scene.isLoading && !nN ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(NN) && NN.attach(this)
          })) : NN.attach(this), this._behaviors.push(NN)), this
        }
        removeBehavior(NN) {
          const nN = this._behaviors.indexOf(NN);
          return -1 === nN || (this._behaviors.splice(nN, 1), NN.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(NN) {
          for (const nN of this._behaviors)
            if (nN.name === NN) return nN;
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
        updateCache(NN) {
          !NN && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(NN) {
          return this.parent ? this.parent._getActionManagerForTrigger(NN, !1) : null
        }
        _updateCache(NN) {}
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
        FVN(NN) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const NN = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!NN && NN.hasObservers()
        }
        _syncParentEnabledState() {
          const NN = this._hasEffectiveEnabledStateObservers(),
            nN = NN ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const eN of this._children) eN._syncParentEnabledState();
          if (NN) {
            const NN = this.isEnabled();
            NN !== nN && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(NN)
          }
        }
        bJ(NN) {
          if (this._nodeDataStorage._isEnabled === NN) return;
          const nN = this._hasEffectiveEnabledStateObservers(),
            eN = nN ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = NN, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(NN), nN) {
            const NN = this.isEnabled();
            NN !== eN && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(NN)
          }
        }
        isDescendantOf(NN) {
          return !!this.parent && (this.parent === NN || this.parent.isDescendantOf(NN))
        }
        _getDescendants(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eN = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let tN = 0; tN < this._children.length; tN++) {
              const ON = this._children[tN];
              eN && !eN(ON) || NN.push(ON), nN || ON._getDescendants(NN, !1, eN)
            }
        }
        getDescendants(NN, nN) {
          const eN = [];
          return this._getDescendants(eN, NN, nN), eN
        }
        getChildMeshes(NN, nN) {
          const eN = [];
          return this._getDescendants(eN, NN, (NN => (!nN || nN(NN)) && void 0 !== NN.cullingStrategy)), eN
        }
        getChildren(NN) {
          let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(nN, NN)
        }
        _setReady(NN) {
          NN !== this._nodeDataStorage._isReady && (NN ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(NN) {
          for (let nN = 0; nN < this.animations.length; nN++) {
            const eN = this.animations[nN];
            if (eN.name === NN) return eN
          }
          return null
        }
        createAnimationRange(nN, eN, tN) {
          if (!this._ranges[nN]) {
            this._ranges[nN] = NN._AnimationRangeFactory(nN, eN, tN);
            for (let NN = 0, ON = this.animations.length; NN < ON; NN++) this.animations[NN] && this.animations[NN].createRange(nN, eN, tN)
          }
        }
        deleteAnimationRange(NN) {
          let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let eN = 0, tN = this.animations.length; eN < tN; eN++) this.animations[eN] && this.animations[eN].deleteRange(NN, nN);
          this._ranges[NN] = null
        }
        getAnimationRange(NN) {
          return this._ranges[NN] || null
        }
        clone(nN, eN, tN) {
          const ON = FN.b.Clone((() => new NN(nN, this.UW())), this);
          if (eN && (ON.parent = eN), !tN) {
            const NN = this.getDescendants(!0);
            for (let eN = 0; eN < NN.length; eN++) {
              const tN = NN[eN];
              tN.clone(nN + "." + tN.name, ON)
            }
          }
          return ON
        }
        getAnimationRanges() {
          const NN = [];
          let nN;
          for (nN in this._ranges) NN.push(this._ranges[nN]);
          return NN
        }
        beginAnimation(NN, nN, eN, tN) {
          const ON = this.getAnimationRange(NN);
          return ON ? this._scene.beginAnimation(this, ON.from, ON.to, nN, eN, tN) : null
        }
        serializeAnimationRanges() {
          const NN = [];
          for (const nN in this._ranges) {
            const eN = this._ranges[nN];
            if (!eN) continue;
            const tN = {};
            tN.name = nN, tN.from = eN.from, tN.to = eN.to, NN.push(tN)
          }
          return NN
        }
        computeWorldMatrix(NN) {
          return this._worldMatrix || (this._worldMatrix = ON.d.Identity()), this._worldMatrix
        }
        dispose(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !NN) {
            const eN = this.getDescendants(!0);
            for (const tN of eN) tN.dispose(NN, nN)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.xW.notifyObservers(this), this.xW.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const eN of this._behaviors) eN.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(NN, nN, eN) {
          if (nN.bT)
            for (let tN = 0; tN < nN.bT.length; tN++) {
              const eN = nN.bT[tN];
              NN.createAnimationRange(eN.name, eN.from, eN.to)
            }
        }
        getHierarchyBoundingVectors() {
          let NN, nN, eN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.UW().incrementRenderId(), this.computeWorldMatrix(!0);
          const VN = this;
          if (VN.L_ && VN.vy) {
            const eN = VN.L_();
            NN = eN.boundingBox.minimumWorld.clone(), nN = eN.boundingBox.maximumWorld.clone()
          } else NN = new ON.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), nN = new ON.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (eN) {
            const eN = this.getDescendants(!1);
            for (const VN of eN) {
              const eN = VN;
              if (eN.computeWorldMatrix(!0), tN && !tN(eN)) continue;
              if (!eN.L_ || 0 === eN.getTotalVertices()) continue;
              const uN = eN.L_().boundingBox,
                KN = uN.minimumWorld,
                HN = uN.maximumWorld;
              ON.q.CheckExtends(KN, NN, nN), ON.q.CheckExtends(HN, NN, nN)
            }
          }
          return {
            min: NN,
            max: nN
          }
        }
      }, (() => {
        const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [(0, VN.A)()], eN = [(0, VN.A)()], rN = [(0, VN.A)()], dN = [(0, VN.A)()], LN = [(0, VN.A)()], (0, tN.i)(null, null, nN, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: NN => "name" in NN,
            get: NN => NN.name,
            set: (NN, nN) => {
              NN.name = nN
            }
          },
          metadata: ON
        }, BN, jN), (0, tN.i)(null, null, eN, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: NN => "id" in NN,
            get: NN => NN.id,
            set: (NN, nN) => {
              NN.id = nN
            }
          },
          metadata: ON
        }, TN, hN), (0, tN.i)(null, null, rN, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: NN => "uniqueId" in NN,
            get: NN => NN.uniqueId,
            set: (NN, nN) => {
              NN.uniqueId = nN
            }
          },
          metadata: ON
        }, RN, XN), (0, tN.i)(null, null, dN, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: NN => "state" in NN,
            get: NN => NN.state,
            set: (NN, nN) => {
              NN.state = nN
            }
          },
          metadata: ON
        }, YN, gN), (0, tN.i)(null, null, LN, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: NN => "metadata" in NN,
            get: NN => NN.metadata,
            set: (NN, nN) => {
              NN.metadata = nN
            }
          },
          metadata: ON
        }, JN, iN), ON && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ON
        })
      })(), NN._AnimationRangeFactory = (NN, nN, eN) => {
        throw (0, HN.k)("AnimationRange")
      }, NN._NodeConstructors = {}, NN
    })()
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);