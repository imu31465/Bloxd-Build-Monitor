export const id = 327;
export const ids = [327];
export const modules = {
  44362: (xx, px, gx) => {
    gx.d(px, {
      c: () => ax
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(40666),
      bx = gx(40779),
      Fx = gx(44328),
      fx = gx(44252),
      zx = gx(40711),
      kx = gx(44308),
      sx = gx(44143);
    let ax = (() => {
      var xx, px;
      let gx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox = Fx.b,
        Lx = [],
        Tx = [],
        Cx = [],
        Hx = [],
        Bx = [],
        ex = [],
        Xx = [],
        yx = [],
        Dx = [],
        Jx = [],
        Qx = [],
        Kx = [],
        Wx = [],
        tx = [],
        Ox = [],
        Vx = [],
        Mx = [],
        Gx = [],
        Sx = [],
        ux = [],
        ix = [];
      return xx = class extends ox {
        get range() {
          return this._range
        }
        set range(xx) {
          this._range = xx, this._inverseSquaredRange = 1 / (this.range * this.range)
        }
        get intensityMode() {
          return this._intensityMode
        }
        set intensityMode(xx) {
          this._intensityMode = xx, this._computePhotometricScale()
        }
        get radius() {
          return this._radius
        }
        set radius(xx) {
          this._radius = xx, this._computePhotometricScale()
        }
        get renderPriority() {
          return (0, Zx.b)(this, px, "f")
        }
        set renderPriority(xx) {
          (0, Zx.d)(this, px, xx, "f")
        }
        get shadowEnabled() {
          return this._shadowEnabled
        }
        set shadowEnabled(xx) {
          this._shadowEnabled !== xx && (this._shadowEnabled = xx, this._markMeshesAsLightDirty())
        }
        get includedOnlyMeshes() {
          return this._includedOnlyMeshes
        }
        set includedOnlyMeshes(xx) {
          this._includedOnlyMeshes = xx, this._hookArrayForIncludedOnly(xx)
        }
        get excludedMeshes() {
          return this._excludedMeshes
        }
        set excludedMeshes(xx) {
          this._excludedMeshes = xx, this._hookArrayForExcluded(xx)
        }
        get excludeWithLayerMask() {
          return this._excludeWithLayerMask
        }
        set excludeWithLayerMask(xx) {
          this._excludeWithLayerMask = xx, this._resyncMeshes()
        }
        get includeOnlyWithLayerMask() {
          return this._includeOnlyWithLayerMask
        }
        set includeOnlyWithLayerMask(xx) {
          this._includeOnlyWithLayerMask = xx, this._resyncMeshes()
        }
        get lightmapMode() {
          return this._lightmapMode
        }
        set lightmapMode(xx) {
          this._lightmapMode !== xx && (this._lightmapMode = xx, this._markMeshesAsLightDirty())
        }
        getViewMatrix(xx) {
          return null
        }
        getProjectionMatrix(xx, px) {
          return null
        }
        constructor(gx, Px, Ux) {
          super(gx, Px, !1), this.diffuse = ((0, Zx.l)(this, Lx), (0, Zx.l)(this, Tx, new bx.b(1, 1, 1))), this.specular = ((0, Zx.l)(this, Cx), (0, Zx.l)(this, Hx, new bx.b(1, 1, 1))), this.falloffType = ((0, Zx.l)(this, Bx), (0, Zx.l)(this, ex, xx.FALLOFF_DEFAULT)), this.intensity = ((0, Zx.l)(this, Xx), (0, Zx.l)(this, yx, 1)), this._range = ((0, Zx.l)(this, Dx), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = xx.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, Zx.l)(this, Jx, void 0), px.set(this, ((0, Zx.l)(this, Qx), (0, Zx.l)(this, Kx, 0))), this._shadowEnabled = ((0, Zx.l)(this, Wx), (0, Zx.l)(this, tx, !0)), this._includedOnlyMeshes = (0, Zx.l)(this, Ox), this._excludeWithLayerMask = (0, Zx.l)(this, Vx, 0), this._includeOnlyWithLayerMask = ((0, Zx.l)(this, Mx), (0, Zx.l)(this, Gx, 0)), this._lightmapMode = ((0, Zx.l)(this, Sx), (0, Zx.l)(this, ux, 0)), this._shadowGenerators = ((0, Zx.l)(this, ix), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, Ux || this.pG().addLight(this), this._uniformBuffer = new fx.b(this.pG().uN(), void 0, void 0, gx), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], Ux || this._resyncMeshes()
        }
        transferTexturesToEffect(xx, px) {
          return this
        }
        _bindLight(xx, px, gx, Zx) {
          let Px = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Ux = xx.toString();
          let Fx = !1;
          if (this._uniformBuffer.bindToEffect(gx, "Light" + Ux), this._renderId !== px.getRenderId() || this._lastUseSpecular !== Zx || !this._uniformBuffer.useUbo) {
            this._renderId = px.getRenderId(), this._lastUseSpecular = Zx;
            const xx = this.getScaledIntensity();
            this.transferToEffect(gx, Ux), this.diffuse.scaleToRef(xx, bx.g.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", bx.g.Color3[0], this.range, Ux), Zx && (this.specular.scaleToRef(xx, bx.g.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", bx.g.Color3[1], this.radius, Ux)), Fx = !0
          }
          if (this.transferTexturesToEffect(gx, Ux), px.shadowsEnabled && this.shadowEnabled && Px) {
            const xx = this.getShadowGenerator(px.activeCamera) ?? this.getShadowGenerator();
            xx && (xx.bindShadowLight(Ux, gx), Fx = !0)
          }
          Fx ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(xx) {
          let px = "Name: " + this.name;
          if (px += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let gx = 0; gx < this.animations.length; gx++) px += ", animation[0]: " + this.animations[gx].toString(xx);
          return px
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.Iy() || this._resyncMeshes()
        }
        pT(xx) {
          super.pT(xx), this._resyncMeshes()
        }
        getShadowGenerator() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(xx) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return Ux.o.Zero()
        }
        canAffectMesh(xx) {
          return !xx || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(xx)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(xx)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & xx.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & xx.layerMask)))
        }
        dispose(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const xx = this._shadowGenerators.values();
            for (let px = xx.next(); !0 !== px.done; px = xx.next()) {
              px.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.pG().stopAnimation(this), this._parentContainer) {
            const xx = this._parentContainer.lights.indexOf(this);
            xx > -1 && this._parentContainer.lights.splice(xx, 1), this._parentContainer = null
          }
          for (const gx of this.pG().meshes) gx._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.pG().removeLight(this), super.dispose(xx, px)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(px) {
          let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Zx = xx.GetConstructorFromName(this.getTypeID(), px, this.pG());
          if (!Zx) return null;
          const Px = sx.e.Clone(Zx, this);
          return px && (Px.name = px), gx && (Px.parent = gx), Px.pT(this.isEnabled()), this.onClonedObservable.notifyObservers(Px), Px
        }
        serialize() {
          const xx = sx.e.Serialize(this);
          if (xx.uniqueId = this.uniqueId, xx.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(xx), this.excludedMeshes.length > 0) {
            xx.excludedMeshesIds = [];
            for (const px of this.excludedMeshes) xx.excludedMeshesIds.push(px.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            xx.includedOnlyMeshesIds = [];
            for (const px of this.includedOnlyMeshes) xx.includedOnlyMeshesIds.push(px.id)
          }
          return sx.e.AppendSerializedAnimations(this, xx), xx.hI = this.serializeAnimationRanges(), xx.isEnabled = this.isEnabled(), xx
        }
        static GetConstructorFromName(xx, px, gx) {
          const Zx = Fx.b.Construct("Light_Type_" + xx, px, gx);
          return Zx || null
        }
        static Parse(px, gx) {
          let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Px = xx.GetConstructorFromName(px.type, px.name, gx);
          if (!Px) return null;
          const Ux = sx.e.Parse(Px, px, gx, Zx);
          if (px.excludedMeshesIds && (Ux._excludedMeshesIds = px.excludedMeshesIds), px.includedOnlyMeshesIds && (Ux._includedOnlyMeshesIds = px.includedOnlyMeshesIds), void 0 !== px.parentId && (Ux._waitingParentId = px.parentId), void 0 !== px.parentInstanceIndex && (Ux._waitingParentInstanceIndex = px.parentInstanceIndex), void 0 !== px.falloffType && (Ux.falloffType = px.falloffType), void 0 !== px.lightmapMode && (Ux.lightmapMode = px.lightmapMode), px.animations) {
            for (let xx = 0; xx < px.animations.length; xx++) {
              const gx = px.animations[xx],
                Zx = (0, zx.e)("BABYLON.Animation");
              Zx && Ux.animations.push(Zx.Parse(gx))
            }
            Fx.b.ParseAnimationRanges(Ux, px, gx)
          }
          return px.autoAnimate && gx.beginAnimation(Ux, px.autoAnimateFrom, px.autoAnimateTo, px.autoAnimateLoop, px.autoAnimateSpeed || 1), void 0 !== px.isEnabled && Ux.pT(px.isEnabled), Ux._onParsed(px, gx, Zx), Ux
        }
        _onParsed(xx, px) {}
        _hookArrayForExcluded(xx) {
          var px = this;
          const gx = xx.push;
          xx.push = function() {
            for (var Zx = arguments.length, Px = new Array(Zx), Ux = 0; Ux < Zx; Ux++) Px[Ux] = arguments[Ux];
            const bx = gx.apply(xx, Px);
            if (px._clusteredContainer) return bx;
            for (const xx of Px) xx._resyncLightSource(px);
            return bx
          };
          const Zx = xx.splice;
          xx.splice = (px, gx) => {
            const Px = Zx.call(xx, px, gx ?? xx.length);
            if (this._clusteredContainer) return Px;
            for (const xx of Px) xx._resyncLightSource(this);
            return Px
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(xx) {
          var px = this;
          const gx = xx.push;
          xx.push = function() {
            for (var Zx = arguments.length, Px = new Array(Zx), Ux = 0; Ux < Zx; Ux++) Px[Ux] = arguments[Ux];
            const bx = gx.apply(xx, Px);
            return px._resyncMeshes(), bx
          };
          const Zx = xx.splice;
          xx.splice = (px, gx) => {
            const Px = Zx.call(xx, px, gx ?? xx.length);
            return this._resyncMeshes(), Px
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const xx of this.pG().meshes) xx._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const xx of this.pG().meshes) - 1 !== xx.lightSources.indexOf(this) && xx._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.pG().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let px = 0;
          const gx = this.getTypeID();
          let Zx = this.intensityMode;
          switch (Zx === xx.INTENSITYMODE_AUTOMATIC && (Zx = gx === xx.LIGHTTYPEID_DIRECTIONALLIGHT ? xx.INTENSITYMODE_ILLUMINANCE : xx.INTENSITYMODE_LUMINOUSINTENSITY), gx) {
            case xx.LIGHTTYPEID_POINTLIGHT:
            case xx.LIGHTTYPEID_SPOTLIGHT:
              switch (Zx) {
                case xx.INTENSITYMODE_LUMINOUSPOWER:
                  px = 1 / (4 * Math.PI);
                  break;
                case xx.INTENSITYMODE_LUMINOUSINTENSITY:
                  px = 1;
                  break;
                case xx.INTENSITYMODE_LUMINANCE:
                  px = this.radius * this.radius
              }
              break;
            case xx.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (Zx) {
                case xx.INTENSITYMODE_ILLUMINANCE:
                  px = 1;
                  break;
                case xx.INTENSITYMODE_LUMINANCE: {
                  let xx = this.radius;
                  xx = Math.max(xx, .001);
                  px = 2 * Math.PI * (1 - Math.cos(xx));
                  break
                }
              }
              break;
            case xx.LIGHTTYPEID_HEMISPHERICLIGHT:
            case xx.LIGHTTYPEID_RECT_AREALIGHT:
              px = 1
          }
          return px
        }
        _reorderLightsInScene() {
          const xx = this.pG();
          0 != this._renderPriority && (xx.requireLightSorting = !0), this.pG().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, px = new WeakMap, (() => {
        const px = "function" === typeof Symbol && Symbol.metadata ? Object.create(ox[Symbol.metadata] ?? null) : void 0;
        gx = [(0, Px.p)()], ax = [(0, Px.p)()], wx = [(0, Px.L)()], Nx = [(0, Px.L)()], lx = [(0, Px.L)()], Ix = [(0, Px.L)()], cx = [(0, Px.L)()], vx = [(0, Px.L)()], dx = [(0, Px.h)("_reorderLightsInScene")], Yx = [(0, Px.L)("shadowEnabled")], qx = [(0, Px.L)("excludeWithLayerMask")], hx = [(0, Px.L)("includeOnlyWithLayerMask")], nx = [(0, Px.L)("lightmapMode")], (0, Zx.h)(xx, null, lx, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: xx => "range" in xx,
            get: xx => xx.range
          },
          metadata: px
        }, null, Lx), (0, Zx.h)(xx, null, Ix, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "intensityMode" in xx,
            get: xx => xx.intensityMode
          },
          metadata: px
        }, null, Lx), (0, Zx.h)(xx, null, cx, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: xx => "radius" in xx,
            get: xx => xx.radius
          },
          metadata: px
        }, null, Lx), (0, Zx.h)(xx, null, dx, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: xx => "renderPriority" in xx,
            get: xx => xx.renderPriority,
            set: (xx, px) => {
              xx.renderPriority = px
            }
          },
          metadata: px
        }, Kx, Wx), (0, Zx.h)(null, null, gx, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: xx => "diffuse" in xx,
            get: xx => xx.diffuse,
            set: (xx, px) => {
              xx.diffuse = px
            }
          },
          metadata: px
        }, Tx, Cx), (0, Zx.h)(null, null, ax, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: xx => "specular" in xx,
            get: xx => xx.specular,
            set: (xx, px) => {
              xx.specular = px
            }
          },
          metadata: px
        }, Hx, Bx), (0, Zx.h)(null, null, wx, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: xx => "falloffType" in xx,
            get: xx => xx.falloffType,
            set: (xx, px) => {
              xx.falloffType = px
            }
          },
          metadata: px
        }, ex, Xx), (0, Zx.h)(null, null, Nx, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "intensity" in xx,
            get: xx => xx.intensity,
            set: (xx, px) => {
              xx.intensity = px
            }
          },
          metadata: px
        }, yx, Dx), (0, Zx.h)(null, null, vx, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: xx => "_renderPriority" in xx,
            get: xx => xx._renderPriority,
            set: (xx, px) => {
              xx._renderPriority = px
            }
          },
          metadata: px
        }, Jx, Qx), (0, Zx.h)(null, null, Yx, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "_shadowEnabled" in xx,
            get: xx => xx._shadowEnabled,
            set: (xx, px) => {
              xx._shadowEnabled = px
            }
          },
          metadata: px
        }, tx, Ox), (0, Zx.h)(null, null, qx, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: xx => "_excludeWithLayerMask" in xx,
            get: xx => xx._excludeWithLayerMask,
            set: (xx, px) => {
              xx._excludeWithLayerMask = px
            }
          },
          metadata: px
        }, Vx, Mx), (0, Zx.h)(null, null, hx, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: xx => "_includeOnlyWithLayerMask" in xx,
            get: xx => xx._includeOnlyWithLayerMask,
            set: (xx, px) => {
              xx._includeOnlyWithLayerMask = px
            }
          },
          metadata: px
        }, Gx, Sx), (0, Zx.h)(null, null, nx, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "_lightmapMode" in xx,
            get: xx => xx._lightmapMode,
            set: (xx, px) => {
              xx._lightmapMode = px
            }
          },
          metadata: px
        }, ux, ix), px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: px
        })
      })(), xx.FALLOFF_DEFAULT = kx.b.FALLOFF_DEFAULT, xx.FALLOFF_PHYSICAL = kx.b.FALLOFF_PHYSICAL, xx.FALLOFF_GLTF = kx.b.FALLOFF_GLTF, xx.FALLOFF_STANDARD = kx.b.FALLOFF_STANDARD, xx.LIGHTMAP_DEFAULT = kx.b.LIGHTMAP_DEFAULT, xx.LIGHTMAP_SPECULAR = kx.b.LIGHTMAP_SPECULAR, xx.LIGHTMAP_SHADOWSONLY = kx.b.LIGHTMAP_SHADOWSONLY, xx.INTENSITYMODE_AUTOMATIC = kx.b.INTENSITYMODE_AUTOMATIC, xx.INTENSITYMODE_LUMINOUSPOWER = kx.b.INTENSITYMODE_LUMINOUSPOWER, xx.INTENSITYMODE_LUMINOUSINTENSITY = kx.b.INTENSITYMODE_LUMINOUSINTENSITY, xx.INTENSITYMODE_ILLUMINANCE = kx.b.INTENSITYMODE_ILLUMINANCE, xx.INTENSITYMODE_LUMINANCE = kx.b.INTENSITYMODE_LUMINANCE, xx.LIGHTTYPEID_POINTLIGHT = kx.b.LIGHTTYPEID_POINTLIGHT, xx.LIGHTTYPEID_DIRECTIONALLIGHT = kx.b.LIGHTTYPEID_DIRECTIONALLIGHT, xx.LIGHTTYPEID_SPOTLIGHT = kx.b.LIGHTTYPEID_SPOTLIGHT, xx.LIGHTTYPEID_HEMISPHERICLIGHT = kx.b.LIGHTTYPEID_HEMISPHERICLIGHT, xx.LIGHTTYPEID_RECT_AREALIGHT = kx.b.LIGHTTYPEID_RECT_AREALIGHT, xx
    })()
  },
  44328: (xx, px, gx) => {
    gx.d(px, {
      b: () => sx
    });
    var Zx = gx(44117),
      Px = gx(40666),
      Ux = gx(44122),
      bx = gx(40693),
      Fx = gx(40687),
      fx = gx(44002),
      zx = gx(44143);
    class kx {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new bx.d, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new bx.d, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let sx = (() => {
      var xx;
      let px, gx, sx, ax, wx, Nx = [],
        lx = [],
        Ix = [],
        cx = [],
        vx = [],
        dx = [],
        Yx = [],
        qx = [],
        hx = [],
        nx = [];
      return xx = class {
        static AddNodeConstructor(xx, px) {
          this._NodeConstructors[xx] = px
        }
        static Construct(xx, px, gx, Zx) {
          const Px = this._NodeConstructors[xx];
          return Px ? Px(px, gx, Zx) : null
        }
        set accessibilityTag(xx) {
          this._accessibilityTag = xx, this.onAccessibilityTagChangedObservable.notifyObservers(xx)
        }
        get accessibilityTag() {
          return this._accessibilityTag
        }
        get doNotSerialize() {
          return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
        }
        set doNotSerialize(xx) {
          this._nodeDataStorage._doNotSerialize = xx
        }
        Iy() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(xx) {
          if (this._parentNode === xx) return;
          const px = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const px = this._parentNode._children.indexOf(this); - 1 !== px && this._parentNode._children.splice(px, 1), xx || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = xx, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), px || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
        }
        get parent() {
          return this._parentNode
        }
        get inheritVisibility() {
          return this._nodeDataStorage._inheritVisibility
        }
        set inheritVisibility(xx) {
          this._nodeDataStorage._inheritVisibility = xx
        }
        get isVisible() {
          return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
        }
        set isVisible(xx) {
          this._nodeDataStorage._isVisible = xx
        }
        _serializeAsParent(xx) {
          xx.parentId = this.uniqueId
        }
        _addToSceneRootNodes() {
          -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
        }
        _removeFromSceneRootNodes() {
          if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
            const xx = this._scene.rootNodes,
              px = xx.length - 1;
            xx[this._nodeDataStorage._sceneRootNodesIndex] = xx[px], xx[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
          }
        }
        get animationPropertiesOverride() {
          return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
        }
        set animationPropertiesOverride(xx) {
          this._animationPropertiesOverride = xx
        }
        getClassName() {
          return "Node"
        }
        set onDispose(xx) {
          this._onDisposeObserver && this.sG.remove(this._onDisposeObserver), this._onDisposeObserver = this.sG.add(xx)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var xx;
          return (xx = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (xx._onEffectiveEnabledStateChangedObservable = new bx.d)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new kx, this.name = (0, Zx.l)(this, Nx, void 0), this.id = ((0, Zx.l)(this, lx), (0, Zx.l)(this, Ix, void 0)), this.uniqueId = ((0, Zx.l)(this, cx), (0, Zx.l)(this, vx, void 0)), this.state = ((0, Zx.l)(this, dx), (0, Zx.l)(this, Yx, "")), this.metadata = ((0, Zx.l)(this, qx), (0, Zx.l)(this, hx, null)), this._internalMetadata = (0, Zx.l)(this, nx), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new bx.d, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = Px.b.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.sG = new bx.d, this._onDisposeObserver = null, this._behaviors = new Array, this.name = xx, this.id = xx, this._scene = px || Fx.b.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), gx && this._addToSceneRootNodes()
        }
        pG() {
          return this._scene
        }
        uN() {
          return this._scene.uN()
        }
        addBehavior(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(xx) || (xx.init(), this._scene.isLoading && !px ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(xx) && xx.attach(this)
          })) : xx.attach(this), this._behaviors.push(xx)), this
        }
        removeBehavior(xx) {
          const px = this._behaviors.indexOf(xx);
          return -1 === px || (this._behaviors.splice(px, 1), xx.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(xx) {
          for (const px of this._behaviors)
            if (px.name === xx) return px;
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
        updateCache(xx) {
          !xx && this.isSynchronized() || this._updateCache()
        }
        _getActionManagerForTrigger(xx) {
          return this.parent ? this.parent._getActionManagerForTrigger(xx, !1) : null
        }
        _updateCache(xx) {}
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
        KPx(xx) {
          return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
        }
        isEnabled() {
          return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
        }
        _hasEffectiveEnabledStateObservers() {
          const xx = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
          return !!xx && xx.hasObservers()
        }
        _syncParentEnabledState() {
          const xx = this._hasEffectiveEnabledStateObservers(),
            px = xx ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const gx of this._children) gx._syncParentEnabledState();
          if (xx) {
            const xx = this.isEnabled();
            xx !== px && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(xx)
          }
        }
        pT(xx) {
          if (this._nodeDataStorage._isEnabled === xx) return;
          const px = this._hasEffectiveEnabledStateObservers(),
            gx = px ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = xx, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(xx), px) {
            const xx = this.isEnabled();
            xx !== gx && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(xx)
          }
        }
        isDescendantOf(xx) {
          return !!this.parent && (this.parent === xx || this.parent.isDescendantOf(xx))
        }
        _getDescendants(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            gx = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let Zx = 0; Zx < this._children.length; Zx++) {
              const Px = this._children[Zx];
              gx && !gx(Px) || xx.push(Px), px || Px._getDescendants(xx, !1, gx)
            }
        }
        getDescendants(xx, px) {
          const gx = [];
          return this._getDescendants(gx, xx, px), gx
        }
        getChildMeshes(xx, px) {
          const gx = [];
          return this._getDescendants(gx, xx, (xx => (!px || px(xx)) && void 0 !== xx.cullingStrategy)), gx
        }
        getChildren(xx) {
          let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(px, xx)
        }
        _setReady(xx) {
          xx !== this._nodeDataStorage._isReady && (xx ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(xx) {
          for (let px = 0; px < this.animations.length; px++) {
            const gx = this.animations[px];
            if (gx.name === xx) return gx
          }
          return null
        }
        createAnimationRange(px, gx, Zx) {
          if (!this._ranges[px]) {
            this._ranges[px] = xx._AnimationRangeFactory(px, gx, Zx);
            for (let xx = 0, Px = this.animations.length; xx < Px; xx++) this.animations[xx] && this.animations[xx].createRange(px, gx, Zx)
          }
        }
        deleteAnimationRange(xx) {
          let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let gx = 0, Zx = this.animations.length; gx < Zx; gx++) this.animations[gx] && this.animations[gx].deleteRange(xx, px);
          this._ranges[xx] = null
        }
        getAnimationRange(xx) {
          return this._ranges[xx] || null
        }
        clone(px, gx, Zx) {
          const Px = zx.e.Clone((() => new xx(px, this.pG())), this);
          if (gx && (Px.parent = gx), !Zx) {
            const xx = this.getDescendants(!0);
            for (let gx = 0; gx < xx.length; gx++) {
              const Zx = xx[gx];
              Zx.clone(px + "." + Zx.name, Px)
            }
          }
          return Px
        }
        getAnimationRanges() {
          const xx = [];
          let px;
          for (px in this._ranges) xx.push(this._ranges[px]);
          return xx
        }
        beginAnimation(xx, px, gx, Zx) {
          const Px = this.getAnimationRange(xx);
          return Px ? this._scene.beginAnimation(this, Px.from, Px.to, px, gx, Zx) : null
        }
        serializeAnimationRanges() {
          const xx = [];
          for (const px in this._ranges) {
            const gx = this._ranges[px];
            if (!gx) continue;
            const Zx = {};
            Zx.name = px, Zx.from = gx.from, Zx.to = gx.to, xx.push(Zx)
          }
          return xx
        }
        computeWorldMatrix(xx) {
          return this._worldMatrix || (this._worldMatrix = Px.b.Identity()), this._worldMatrix
        }
        dispose(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !xx) {
            const gx = this.getDescendants(!0);
            for (const Zx of gx) Zx.dispose(xx, px)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.sG.notifyObservers(this), this.sG.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const gx of this._behaviors) gx.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(xx, px, gx) {
          if (px.hI)
            for (let Zx = 0; Zx < px.hI.length; Zx++) {
              const gx = px.hI[Zx];
              xx.createAnimationRange(gx.name, gx.from, gx.to)
            }
        }
        getHierarchyBoundingVectors() {
          let xx, px, gx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.pG().incrementRenderId(), this.computeWorldMatrix(!0);
          const Ux = this;
          if (Ux.Wm && Ux.iH) {
            const gx = Ux.Wm();
            xx = gx.boundingBox.minimumWorld.clone(), px = gx.boundingBox.maximumWorld.clone()
          } else xx = new Px.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), px = new Px.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (gx) {
            const gx = this.getDescendants(!1);
            for (const Ux of gx) {
              const gx = Ux;
              if (gx.computeWorldMatrix(!0), Zx && !Zx(gx)) continue;
              if (!gx.Wm || 0 === gx.getTotalVertices()) continue;
              const bx = gx.Wm().boundingBox,
                Fx = bx.minimumWorld,
                fx = bx.maximumWorld;
              Px.o.CheckExtends(Fx, xx, px), Px.o.CheckExtends(fx, xx, px)
            }
          }
          return {
            min: xx,
            max: px
          }
        }
      }, (() => {
        const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [(0, Ux.L)()], gx = [(0, Ux.L)()], sx = [(0, Ux.L)()], ax = [(0, Ux.L)()], wx = [(0, Ux.L)()], (0, Zx.h)(null, null, px, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: xx => "name" in xx,
            get: xx => xx.name,
            set: (xx, px) => {
              xx.name = px
            }
          },
          metadata: Px
        }, Nx, lx), (0, Zx.h)(null, null, gx, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: xx => "id" in xx,
            get: xx => xx.id,
            set: (xx, px) => {
              xx.id = px
            }
          },
          metadata: Px
        }, Ix, cx), (0, Zx.h)(null, null, sx, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: xx => "uniqueId" in xx,
            get: xx => xx.uniqueId,
            set: (xx, px) => {
              xx.uniqueId = px
            }
          },
          metadata: Px
        }, vx, dx), (0, Zx.h)(null, null, ax, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: xx => "state" in xx,
            get: xx => xx.state,
            set: (xx, px) => {
              xx.state = px
            }
          },
          metadata: Px
        }, Yx, qx), (0, Zx.h)(null, null, wx, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: xx => "metadata" in xx,
            get: xx => xx.metadata,
            set: (xx, px) => {
              xx.metadata = px
            }
          },
          metadata: Px
        }, hx, nx), Px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Px
        })
      })(), xx._AnimationRangeFactory = (xx, px, gx) => {
        throw (0, fx.m)("AnimationRange")
      }, xx._NodeConstructors = {}, xx
    })()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);