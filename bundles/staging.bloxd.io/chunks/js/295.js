export const id = 295;
export const ids = [295];
export const modules = {
  42213: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => SJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(38579),
      WJ = cJ(38702),
      PJ = cJ(42162),
      xJ = cJ(42077),
      FJ = cJ(38627),
      iJ = cJ(42145),
      hJ = cJ(41968);
    let SJ = (() => {
      var JJ, ZJ;
      let cJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ = PJ.c,
        EJ = [],
        HJ = [],
        aJ = [],
        vJ = [],
        zJ = [],
        QJ = [],
        VJ = [],
        GJ = [],
        kJ = [],
        dJ = [],
        MJ = [],
        YJ = [],
        uJ = [],
        OJ = [],
        KJ = [],
        lJ = [],
        NJ = [],
        yJ = [],
        DJ = [],
        BJ = [],
        rJ = [];
      return JJ = class extends bJ {
        get range() {
          return this._range
        }
        set range(JJ) {
          this._range = JJ, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(JJ) {
          this._intensityMode = JJ, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(JJ) {
          this._radius = JJ, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, eJ.c)(this, ZJ, "f")
        }
        set renderPriority(JJ) {
          (0, eJ.e)(this, ZJ, JJ, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(JJ) {
          this._shadowEnabled !== JJ && (this._shadowEnabled = JJ, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(JJ) {
          this._includedOnlyMeshes = JJ, this._hookArrayForIncludedOnly(JJ)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(JJ) {
          this._excludedMeshes = JJ, this._hookArrayForExcluded(JJ)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(JJ) {
          this._excludeWithLayerMask = JJ, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(JJ) {
          this._includeOnlyWithLayerMask = JJ, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(JJ) {
          this._lightmapMode !== JJ && (this._lightmapMode = JJ, this._markMeshesAsLightDirty())
        }
        getViewMatrix(JJ) {
          return null
        }
        getProjectionMatrix(JJ, ZJ) {
          return null
        }
        constructor(cJ, sJ, nJ) {
          super(cJ, sJ, !1), this.diffuse = ((0, eJ.i)(this, EJ), (0, eJ.i)(this, HJ, new WJ.b(1, 1, 1))), this.specular = ((0, eJ.i)(this, aJ), (0, eJ.i)(this, vJ, new WJ.b(1, 1, 1))), this.falloffType = ((0, eJ.i)(this, zJ), (0, eJ.i)(this, QJ, JJ.FALLOFF_DEFAULT)), this.intensity = ((0, eJ.i)(this, VJ), (0, eJ.i)(this, GJ, 1)), this._range = ((0, eJ.i)(this, kJ), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = JJ.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, eJ.i)(this, dJ, void 0), ZJ.set(this, ((0, eJ.i)(this, MJ), (0, eJ.i)(this, YJ, 0))), this._shadowEnabled = ((0, eJ.i)(this, uJ), (0, eJ.i)(this, OJ, !0)), this._includedOnlyMeshes = (0, eJ.i)(this, KJ), this._excludeWithLayerMask = (0, eJ.i)(this, lJ, 0), this._includeOnlyWithLayerMask = ((0, eJ.i)(this, NJ), (0, eJ.i)(this, yJ, 0)), this._lightmapMode = ((0, eJ.i)(this, DJ), (0, eJ.i)(this, BJ, 0)), this._shadowGenerators = ((0, eJ.i)(this, rJ), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, nJ || this.rM().addLight(this), this._uniformBuffer = new xJ.c(this.rM().TC(), void 0, void 0, cJ), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], nJ || this._resyncMeshes()
        }
        transferTexturesToEffect(JJ, ZJ) {
          return this
        }
        _bindLight(JJ, ZJ, cJ, eJ) {
          let sJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const nJ = JJ.toString();
          let PJ = !1;
          if (this._uniformBuffer.bindToEffect(cJ, "Light" + nJ), this._renderId !== ZJ.getRenderId() || this._lastUseSpecular !== eJ || !this._uniformBuffer.useUbo) {
            this._renderId = ZJ.getRenderId(), this._lastUseSpecular = eJ;
            const JJ = this.getScaledIntensity();
            this.transferToEffect(cJ, nJ), this.diffuse.scaleToRef(JJ, WJ.k.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", WJ.k.Color3[0], this.range, nJ), eJ && (this.specular.scaleToRef(JJ, WJ.k.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", WJ.k.Color3[1], this.radius, nJ)), PJ = !0
          }
          if (this.transferTexturesToEffect(cJ, nJ), ZJ.shadowsEnabled && this.shadowEnabled && sJ) {
            const JJ = this.getShadowGenerator(ZJ.activeCamera) ?? this.getShadowGenerator();
            JJ && (JJ.bindShadowLight(nJ, cJ), PJ = !0)
          }
          PJ ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(JJ) {
          let ZJ = "Name: " + this.name;
          if (ZJ += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let cJ = 0; cJ < this.animations.length; cJ++) ZJ += ", animation[0]: " + this.animations[cJ].toString(JJ);
          return ZJ
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.uH() || this._resyncMeshes()
        }
        Xw(JJ) {
          super.Xw(JJ), this._resyncMeshes()
        }
        getShadowGenerator() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(JJ) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return nJ.o.Zero()
        }
        canAffectMesh(JJ) {
          return !JJ || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(JJ)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(JJ)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & JJ.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & JJ.layerMask)))
        }
        dispose(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const JJ = this._shadowGenerators.values();
            for (let ZJ = JJ.next(); !0 !== ZJ.done; ZJ = JJ.next()) {
              ZJ.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.rM().stopAnimation(this), this._parentContainer) {
            const JJ = this._parentContainer.lights.indexOf(this);
            JJ > -1 && this._parentContainer.lights.splice(JJ, 1), this._parentContainer = null
          }
          for (const cJ of this.rM().meshes) cJ._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.rM().removeLight(this), super.dispose(JJ, ZJ)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(ZJ) {
          let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const eJ = JJ.GetConstructorFromName(this.getTypeID(), ZJ, this.rM());
          if (!eJ) return null;
          const sJ = hJ.e.Clone(eJ, this);
          return ZJ && (sJ.name = ZJ), cJ && (sJ.parent = cJ), sJ.Xw(this.isEnabled()), this.onClonedObservable.notifyObservers(sJ), sJ
        }
        serialize() {
          const JJ = hJ.e.Serialize(this);
          if (JJ.uniqueId = this.uniqueId, JJ.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(JJ), this.excludedMeshes.length > 0) {
            JJ.excludedMeshesIds = [];
            for (const ZJ of this.excludedMeshes) JJ.excludedMeshesIds.push(ZJ.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            JJ.includedOnlyMeshesIds = [];
            for (const ZJ of this.includedOnlyMeshes) JJ.includedOnlyMeshesIds.push(ZJ.id)
          }
          return hJ.e.AppendSerializedAnimations(this, JJ), JJ.Mg = this.serializeAnimationRanges(), JJ.isEnabled = this.isEnabled(), JJ
        }
        static GetConstructorFromName(JJ, ZJ, cJ) {
          const eJ = PJ.c.Construct("Light_Type_" + JJ, ZJ, cJ);
          return eJ || null
        }
        static Parse(ZJ, cJ) {
          let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const sJ = JJ.GetConstructorFromName(ZJ.type, ZJ.name, cJ);
          if (!sJ) return null;
          const nJ = hJ.e.Parse(sJ, ZJ, cJ, eJ);
          if (ZJ.excludedMeshesIds && (nJ._excludedMeshesIds = ZJ.excludedMeshesIds), ZJ.includedOnlyMeshesIds && (nJ._includedOnlyMeshesIds = ZJ.includedOnlyMeshesIds), void 0 !== ZJ.parentId && (nJ._waitingParentId = ZJ.parentId), void 0 !== ZJ.parentInstanceIndex && (nJ._waitingParentInstanceIndex = ZJ.parentInstanceIndex), void 0 !== ZJ.falloffType && (nJ.falloffType = ZJ.falloffType), void 0 !== ZJ.lightmapMode && (nJ.lightmapMode = ZJ.lightmapMode), ZJ.animations) {
            for (let JJ = 0; JJ < ZJ.animations.length; JJ++) {
              const cJ = ZJ.animations[JJ],
                eJ = (0, FJ.b)("BABYLON.Animation");
              eJ && nJ.animations.push(eJ.Parse(cJ))
            }
            PJ.c.ParseAnimationRanges(nJ, ZJ, cJ)
          }
          return ZJ.autoAnimate && cJ.beginAnimation(nJ, ZJ.autoAnimateFrom, ZJ.autoAnimateTo, ZJ.autoAnimateLoop, ZJ.autoAnimateSpeed || 1), void 0 !== ZJ.isEnabled && nJ.Xw(ZJ.isEnabled), nJ._onParsed(ZJ, cJ, eJ), nJ
        }
        _onParsed(JJ, ZJ) {}
        _hookArrayForExcluded(JJ) {
          var ZJ = this;
          const cJ = JJ.push;
          JJ.push = function() {
            for (var eJ = arguments.length, sJ = new Array(eJ), nJ = 0; nJ < eJ; nJ++) sJ[nJ] = arguments[nJ];
            const WJ = cJ.apply(JJ, sJ);
            if (ZJ._clusteredContainer) return WJ;
            for (const JJ of sJ) JJ._resyncLightSource(ZJ);
            return WJ
          };
          const eJ = JJ.splice;
          JJ.splice = (ZJ, cJ) => {
            const sJ = eJ.call(JJ, ZJ, cJ ?? JJ.length);
            if (this._clusteredContainer) return sJ;
            for (const JJ of sJ) JJ._resyncLightSource(this);
            return sJ
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(JJ) {
          var ZJ = this;
          const cJ = JJ.push;
          JJ.push = function() {
            for (var eJ = arguments.length, sJ = new Array(eJ), nJ = 0; nJ < eJ; nJ++) sJ[nJ] = arguments[nJ];
            const WJ = cJ.apply(JJ, sJ);
            return ZJ._resyncMeshes(), WJ
          };
          const eJ = JJ.splice;
          JJ.splice = (ZJ, cJ) => {
            const sJ = eJ.call(JJ, ZJ, cJ ?? JJ.length);
            return this._resyncMeshes(), sJ
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const JJ of this.rM().meshes) JJ._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const JJ of this.rM().meshes) - 1 !== JJ.lightSources.indexOf(this) && JJ._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.rM().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let ZJ = 0;
          const cJ = this.getTypeID();
          let eJ = this.intensityMode;
          switch (eJ === JJ.INTENSITYMODE_AUTOMATIC && (eJ = cJ === JJ.LIGHTTYPEID_DIRECTIONALLIGHT ? JJ.INTENSITYMODE_ILLUMINANCE : JJ.INTENSITYMODE_LUMINOUSINTENSITY), cJ) {
            case JJ.LIGHTTYPEID_POINTLIGHT:
            case JJ.LIGHTTYPEID_SPOTLIGHT:
              switch (eJ) {
                case JJ.INTENSITYMODE_LUMINOUSPOWER:
                  ZJ = 1 / (4 * Math.PI);
                  break;
                case JJ.INTENSITYMODE_LUMINOUSINTENSITY:
                  ZJ = 1;
                  break;
                case JJ.INTENSITYMODE_LUMINANCE:
                  ZJ = this.radius * this.radius
              }
              break;
            case JJ.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (eJ) {
                case JJ.INTENSITYMODE_ILLUMINANCE:
                  ZJ = 1;
                  break;
                case JJ.INTENSITYMODE_LUMINANCE: {
                  let JJ = this.radius;
                  JJ = Math.max(JJ, .001);
                  ZJ = 2 * Math.PI * (1 - Math.cos(JJ));
                  break
                }
              }
              break;
            case JJ.LIGHTTYPEID_HEMISPHERICLIGHT:
            case JJ.LIGHTTYPEID_RECT_AREALIGHT:
              ZJ = 1
          }
          return ZJ
        }
        _reorderLightsInScene() {
          const JJ = this.rM();
          0 != this._renderPriority && (JJ.requireLightSorting = !0), this.rM().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, ZJ = new WeakMap, (() => {
        const ZJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(bJ[Symbol.metadata] ?? null) : void 0;
        cJ = [(0, sJ.l)()], SJ = [(0, sJ.l)()], RJ = [(0, sJ.I)()], CJ = [(0, sJ.I)()], tJ = [(0, sJ.I)()], gJ = [(0, sJ.I)()], pJ = [(0, sJ.I)()], qJ = [(0, sJ.I)()], jJ = [(0, sJ.f)("_reorderLightsInScene")], IJ = [(0, sJ.I)("shadowEnabled")], wJ = [(0, sJ.I)("excludeWithLayerMask")], LJ = [(0, sJ.I)("includeOnlyWithLayerMask")], AJ = [(0, sJ.I)("lightmapMode")], (0, eJ.h)(JJ, null, tJ, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: JJ => "range" in JJ,
            get: JJ => JJ.range
          },
          metadata: ZJ
        }, null, EJ), (0, eJ.h)(JJ, null, gJ, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: JJ => "intensityMode" in JJ,
            get: JJ => JJ.intensityMode
          },
          metadata: ZJ
        }, null, EJ), (0, eJ.h)(JJ, null, pJ, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: JJ => "radius" in JJ,
            get: JJ => JJ.radius
          },
          metadata: ZJ
        }, null, EJ), (0, eJ.h)(JJ, null, jJ, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: JJ => "renderPriority" in JJ,
            get: JJ => JJ.renderPriority,
            set: (JJ, ZJ) => {
              JJ.renderPriority = ZJ
            }
          },
          metadata: ZJ
        }, YJ, uJ), (0, eJ.h)(null, null, cJ, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: JJ => "diffuse" in JJ,
            get: JJ => JJ.diffuse,
            set: (JJ, ZJ) => {
              JJ.diffuse = ZJ
            }
          },
          metadata: ZJ
        }, HJ, aJ), (0, eJ.h)(null, null, SJ, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: JJ => "specular" in JJ,
            get: JJ => JJ.specular,
            set: (JJ, ZJ) => {
              JJ.specular = ZJ
            }
          },
          metadata: ZJ
        }, vJ, zJ), (0, eJ.h)(null, null, RJ, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: JJ => "falloffType" in JJ,
            get: JJ => JJ.falloffType,
            set: (JJ, ZJ) => {
              JJ.falloffType = ZJ
            }
          },
          metadata: ZJ
        }, QJ, VJ), (0, eJ.h)(null, null, CJ, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "intensity" in JJ,
            get: JJ => JJ.intensity,
            set: (JJ, ZJ) => {
              JJ.intensity = ZJ
            }
          },
          metadata: ZJ
        }, GJ, kJ), (0, eJ.h)(null, null, qJ, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_renderPriority" in JJ,
            get: JJ => JJ._renderPriority,
            set: (JJ, ZJ) => {
              JJ._renderPriority = ZJ
            }
          },
          metadata: ZJ
        }, dJ, MJ), (0, eJ.h)(null, null, IJ, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_shadowEnabled" in JJ,
            get: JJ => JJ._shadowEnabled,
            set: (JJ, ZJ) => {
              JJ._shadowEnabled = ZJ
            }
          },
          metadata: ZJ
        }, OJ, KJ), (0, eJ.h)(null, null, wJ, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_excludeWithLayerMask" in JJ,
            get: JJ => JJ._excludeWithLayerMask,
            set: (JJ, ZJ) => {
              JJ._excludeWithLayerMask = ZJ
            }
          },
          metadata: ZJ
        }, lJ, NJ), (0, eJ.h)(null, null, LJ, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_includeOnlyWithLayerMask" in JJ,
            get: JJ => JJ._includeOnlyWithLayerMask,
            set: (JJ, ZJ) => {
              JJ._includeOnlyWithLayerMask = ZJ
            }
          },
          metadata: ZJ
        }, yJ, DJ), (0, eJ.h)(null, null, AJ, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_lightmapMode" in JJ,
            get: JJ => JJ._lightmapMode,
            set: (JJ, ZJ) => {
              JJ._lightmapMode = ZJ
            }
          },
          metadata: ZJ
        }, BJ, rJ), ZJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ZJ
        })
      })(), JJ.FALLOFF_DEFAULT = iJ.e.FALLOFF_DEFAULT, JJ.FALLOFF_PHYSICAL = iJ.e.FALLOFF_PHYSICAL, JJ.FALLOFF_GLTF = iJ.e.FALLOFF_GLTF, JJ.FALLOFF_STANDARD = iJ.e.FALLOFF_STANDARD, JJ.LIGHTMAP_DEFAULT = iJ.e.LIGHTMAP_DEFAULT, JJ.LIGHTMAP_SPECULAR = iJ.e.LIGHTMAP_SPECULAR, JJ.LIGHTMAP_SHADOWSONLY = iJ.e.LIGHTMAP_SHADOWSONLY, JJ.INTENSITYMODE_AUTOMATIC = iJ.e.INTENSITYMODE_AUTOMATIC, JJ.INTENSITYMODE_LUMINOUSPOWER = iJ.e.INTENSITYMODE_LUMINOUSPOWER, JJ.INTENSITYMODE_LUMINOUSINTENSITY = iJ.e.INTENSITYMODE_LUMINOUSINTENSITY, JJ.INTENSITYMODE_ILLUMINANCE = iJ.e.INTENSITYMODE_ILLUMINANCE, JJ.INTENSITYMODE_LUMINANCE = iJ.e.INTENSITYMODE_LUMINANCE, JJ.LIGHTTYPEID_POINTLIGHT = iJ.e.LIGHTTYPEID_POINTLIGHT, JJ.LIGHTTYPEID_DIRECTIONALLIGHT = iJ.e.LIGHTTYPEID_DIRECTIONALLIGHT, JJ.LIGHTTYPEID_SPOTLIGHT = iJ.e.LIGHTTYPEID_SPOTLIGHT, JJ.LIGHTTYPEID_HEMISPHERICLIGHT = iJ.e.LIGHTTYPEID_HEMISPHERICLIGHT, JJ.LIGHTTYPEID_RECT_AREALIGHT = iJ.e.LIGHTTYPEID_RECT_AREALIGHT, JJ
    })()
  },
  42162: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => hJ
    });
    var eJ = cJ(41949),
      sJ = cJ(38579),
      nJ = cJ(41952),
      WJ = cJ(38612),
      PJ = cJ(38604),
      xJ = cJ(41835),
      FJ = cJ(41968);
    class iJ {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new WJ.e, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new WJ.e, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let hJ = (() => {
      var JJ;
      let ZJ, cJ, hJ, SJ, RJ, CJ = [],
        tJ = [],
        gJ = [],
        pJ = [],
        qJ = [],
        jJ = [],
        IJ = [],
        wJ = [],
        LJ = [],
        AJ = [];
      return JJ = class {
        static AddNodeConstructor(JJ, ZJ) {
          this._NodeConstructors[JJ] = ZJ
        }
        static Construct(JJ, ZJ, cJ, eJ) {
          const sJ = this._NodeConstructors[JJ];
          return sJ ? sJ(ZJ, cJ, eJ) : null
        }
        set accessibilityTag(JJ) {
          this._accessibilityTag = JJ, this.onAccessibilityTagChangedObservable.notifyObservers(JJ)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(JJ) {
          this._nodeDataStorage._doNotSerialize = JJ
        }
        uH() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(JJ) {
          if (this._parentNode === JJ) return;
          const ZJ = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const ZJ = this._parentNode._children.indexOf(this); - 1 !== ZJ && this._parentNode._children.splice(ZJ, 1), JJ || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = JJ, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), ZJ || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(JJ) {
          this._nodeDataStorage._inheritVisibility = JJ
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(JJ) {
          this._nodeDataStorage._isVisible = JJ
        }
        _serializeAsParent(JJ) {
          JJ.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const JJ = this._scene.rootNodes,
              ZJ = JJ.length - 1;
            JJ[this._nodeDataStorage._sceneRootNodesIndex] = JJ[ZJ], JJ[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(JJ) {
          this._animationPropertiesOverride = JJ
        }
        getClassName() {
          return "Node"
        }
        set onDispose(JJ) {
          this._onDisposeObserver && this.XM.remove(this._onDisposeObserver), this._onDisposeObserver = this.XM.add(JJ)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var JJ;
          return (JJ = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (JJ._onEffectiveEnabledStateChangedObservable = new WJ.e)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new iJ, this.name = (0, eJ.i)(this, CJ, void 0), this.id = ((0, eJ.i)(this, tJ), (0, eJ.i)(this, gJ, void 0)), this.uniqueId = ((0, eJ.i)(this, pJ), (0, eJ.i)(this, qJ, void 0)), this.state = ((0, eJ.i)(this, jJ), (0, eJ.i)(this, IJ, "")), this.metadata = ((0, eJ.i)(this, wJ), (0, eJ.i)(this, LJ, null)), this._internalMetadata = (0, eJ.i)(this, AJ), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new WJ.e, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = sJ.e.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.XM = new WJ.e, this._onDisposeObserver = null, this._behaviors = new Array, this.name = JJ, this.id = JJ, this._scene = ZJ || PJ.d.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), cJ && this._addToSceneRootNodes()
        }
        rM() {
          return this._scene
        }
        TC() {
          return this._scene.TC()
        }
        addBehavior(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(JJ) || (JJ.init(), this._scene.isLoading && !ZJ ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(JJ) && JJ.attach(this)
          })) : JJ.attach(this), this._behaviors.push(JJ)), this
        }
        removeBehavior(JJ) {
          const ZJ = this._behaviors.indexOf(JJ);
          return -1 === ZJ || (this._behaviors.splice(ZJ, 1), JJ.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(JJ) {
          for (const ZJ of this._behaviors)
            if (ZJ.name === JJ) return ZJ;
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
        updateCache(JJ) {
          !JJ && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(JJ) {
          return this.parent ? this.parent._getActionManagerForTrigger(JJ, !1) : null
        }
        _updateCache(JJ) {}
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
        jcJ(JJ) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const JJ = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!JJ && JJ.hasObservers()
        }
        _syncParentEnabledState() {
          const JJ = this._hasEffectiveEnabledStateObservers(),
            ZJ = JJ ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const cJ of this._children) cJ._syncParentEnabledState();
          if (JJ) {
            const JJ = this.isEnabled();
            JJ !== ZJ && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(JJ)
          }
        }
        Xw(JJ) {
          if (this._nodeDataStorage._isEnabled === JJ) return;
          const ZJ = this._hasEffectiveEnabledStateObservers(),
            cJ = ZJ ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = JJ, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(JJ), ZJ) {
            const JJ = this.isEnabled();
            JJ !== cJ && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(JJ)
          }
        }
        isDescendantOf(JJ) {
          return !!this.parent && (this.parent === JJ || this.parent.isDescendantOf(JJ))
        }
        _getDescendants(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let eJ = 0; eJ < this._children.length; eJ++) {
              const sJ = this._children[eJ];
              cJ && !cJ(sJ) || JJ.push(sJ), ZJ || sJ._getDescendants(JJ, !1, cJ)
            }
        }
        getDescendants(JJ, ZJ) {
          const cJ = [];
          return this._getDescendants(cJ, JJ, ZJ), cJ
        }
        getChildMeshes(JJ, ZJ) {
          const cJ = [];
          return this._getDescendants(cJ, JJ, (JJ => (!ZJ || ZJ(JJ)) && void 0 !== JJ.cullingStrategy)), cJ
        }
        getChildren(JJ) {
          let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(ZJ, JJ)
        }
        _setReady(JJ) {
          JJ !== this._nodeDataStorage._isReady && (JJ ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(JJ) {
          for (let ZJ = 0; ZJ < this.animations.length; ZJ++) {
            const cJ = this.animations[ZJ];
            if (cJ.name === JJ) return cJ
          }
          return null
        }
        createAnimationRange(ZJ, cJ, eJ) {
          if (!this._ranges[ZJ]) {
            this._ranges[ZJ] = JJ._AnimationRangeFactory(ZJ, cJ, eJ);
            for (let JJ = 0, sJ = this.animations.length; JJ < sJ; JJ++) this.animations[JJ] && this.animations[JJ].createRange(ZJ, cJ, eJ)
          }
        }
        deleteAnimationRange(JJ) {
          let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let cJ = 0, eJ = this.animations.length; cJ < eJ; cJ++) this.animations[cJ] && this.animations[cJ].deleteRange(JJ, ZJ);
          this._ranges[JJ] = null
        }
        getAnimationRange(JJ) {
          return this._ranges[JJ] || null
        }
        clone(ZJ, cJ, eJ) {
          const sJ = FJ.e.Clone((() => new JJ(ZJ, this.rM())), this);
          if (cJ && (sJ.parent = cJ), !eJ) {
            const JJ = this.getDescendants(!0);
            for (let cJ = 0; cJ < JJ.length; cJ++) {
              const eJ = JJ[cJ];
              eJ.clone(ZJ + "." + eJ.name, sJ)
            }
          }
          return sJ
        }
        getAnimationRanges() {
          const JJ = [];
          let ZJ;
          for (ZJ in this._ranges) JJ.push(this._ranges[ZJ]);
          return JJ
        }
        beginAnimation(JJ, ZJ, cJ, eJ) {
          const sJ = this.getAnimationRange(JJ);
          return sJ ? this._scene.beginAnimation(this, sJ.from, sJ.to, ZJ, cJ, eJ) : null
        }
        serializeAnimationRanges() {
          const JJ = [];
          for (const ZJ in this._ranges) {
            const cJ = this._ranges[ZJ];
            if (!cJ) continue;
            const eJ = {};
            eJ.name = ZJ, eJ.from = cJ.from, eJ.to = cJ.to, JJ.push(eJ)
          }
          return JJ
        }
        computeWorldMatrix(JJ) {
          return this._worldMatrix || (this._worldMatrix = sJ.e.Identity()), this._worldMatrix
        }
        dispose(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !JJ) {
            const cJ = this.getDescendants(!0);
            for (const eJ of cJ) eJ.dispose(JJ, ZJ)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.XM.notifyObservers(this), this.XM.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const cJ of this._behaviors) cJ.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(JJ, ZJ, cJ) {
          if (ZJ.Mg)
            for (let eJ = 0; eJ < ZJ.Mg.length; eJ++) {
              const cJ = ZJ.Mg[eJ];
              JJ.createAnimationRange(cJ.name, cJ.from, cJ.to)
            }
        }
        getHierarchyBoundingVectors() {
          let JJ, ZJ, cJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.rM().incrementRenderId(), this.computeWorldMatrix(!0);
          const nJ = this;
          if (nJ.TY && nJ.TE) {
            const cJ = nJ.TY();
            JJ = cJ.boundingBox.minimumWorld.clone(), ZJ = cJ.boundingBox.maximumWorld.clone()
          } else JJ = new sJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), ZJ = new sJ.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (cJ) {
            const cJ = this.getDescendants(!1);
            for (const nJ of cJ) {
              const cJ = nJ;
              if (cJ.computeWorldMatrix(!0), eJ && !eJ(cJ)) continue;
              if (!cJ.TY || 0 === cJ.getTotalVertices()) continue;
              const WJ = cJ.TY().boundingBox,
                PJ = WJ.minimumWorld,
                xJ = WJ.maximumWorld;
              sJ.o.CheckExtends(PJ, JJ, ZJ), sJ.o.CheckExtends(xJ, JJ, ZJ)
            }
          }
          return {
            min: JJ,
            max: ZJ
          }
        }
      }, (() => {
        const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [(0, nJ.I)()], cJ = [(0, nJ.I)()], hJ = [(0, nJ.I)()], SJ = [(0, nJ.I)()], RJ = [(0, nJ.I)()], (0, eJ.h)(null, null, ZJ, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: JJ => "name" in JJ,
            get: JJ => JJ.name,
            set: (JJ, ZJ) => {
              JJ.name = ZJ
            }
          },
          metadata: sJ
        }, CJ, tJ), (0, eJ.h)(null, null, cJ, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: JJ => "id" in JJ,
            get: JJ => JJ.id,
            set: (JJ, ZJ) => {
              JJ.id = ZJ
            }
          },
          metadata: sJ
        }, gJ, pJ), (0, eJ.h)(null, null, hJ, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: JJ => "uniqueId" in JJ,
            get: JJ => JJ.uniqueId,
            set: (JJ, ZJ) => {
              JJ.uniqueId = ZJ
            }
          },
          metadata: sJ
        }, qJ, jJ), (0, eJ.h)(null, null, SJ, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: JJ => "state" in JJ,
            get: JJ => JJ.state,
            set: (JJ, ZJ) => {
              JJ.state = ZJ
            }
          },
          metadata: sJ
        }, IJ, wJ), (0, eJ.h)(null, null, RJ, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: JJ => "metadata" in JJ,
            get: JJ => JJ.metadata,
            set: (JJ, ZJ) => {
              JJ.metadata = ZJ
            }
          },
          metadata: sJ
        }, LJ, AJ), sJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sJ
        })
      })(), JJ._AnimationRangeFactory = (JJ, ZJ, cJ) => {
        throw (0, xJ.h)("AnimationRange")
      }, JJ._NodeConstructors = {}, JJ
    })()
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);