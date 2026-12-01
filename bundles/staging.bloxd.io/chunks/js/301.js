export const id = 301;
export const ids = [301];
export const modules = {
  43013: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ix
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(39428),
      cx = Ox(39555),
      Jx = Ox(42989),
      tx = Ox(42898),
      Sx = Ox(39478),
      Dx = Ox(42968),
      ox = Ox(42758);
    let ix = (() => {
      var xx, Hx;
      let Ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx = Jx.c,
        Fx = [],
        ux = [],
        dx = [],
        Gx = [],
        bx = [],
        Mx = [],
        Qx = [],
        mx = [],
        sx = [],
        nx = [],
        lx = [],
        ex = [],
        px = [],
        Ex = [],
        Rx = [],
        Ux = [],
        qx = [],
        Lx = [],
        Vx = [],
        wx = [],
        Bx = [];
      return xx = class extends Yx {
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
          return (0, rx.d)(this, Hx, "f")
        }
        set renderPriority(xx) {
          (0, rx.e)(this, Hx, xx, "f")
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
        getProjectionMatrix(xx, Hx) {
          return null
        }
        constructor(Ox, Kx, hx) {
          super(Ox, Kx, !1), this.diffuse = ((0, rx.k)(this, Fx), (0, rx.k)(this, ux, new cx.e(1, 1, 1))), this.specular = ((0, rx.k)(this, dx), (0, rx.k)(this, Gx, new cx.e(1, 1, 1))), this.falloffType = ((0, rx.k)(this, bx), (0, rx.k)(this, Mx, xx.FALLOFF_DEFAULT)), this.intensity = ((0, rx.k)(this, Qx), (0, rx.k)(this, mx, 1)), this._range = ((0, rx.k)(this, sx), Number.MAX_VALUE), this._inverseSquaredRange = 0, this._photometricScale = 1, this._intensityMode = xx.INTENSITYMODE_AUTOMATIC, this._radius = 1e-5, this._renderPriority = (0, rx.k)(this, nx, void 0), Hx.set(this, ((0, rx.k)(this, lx), (0, rx.k)(this, ex, 0))), this._shadowEnabled = ((0, rx.k)(this, px), (0, rx.k)(this, Ex, !0)), this._includedOnlyMeshes = (0, rx.k)(this, Rx), this._excludeWithLayerMask = (0, rx.k)(this, Ux, 0), this._includeOnlyWithLayerMask = ((0, rx.k)(this, qx), (0, rx.k)(this, Lx, 0)), this._lightmapMode = ((0, rx.k)(this, Vx), (0, rx.k)(this, wx, 0)), this._shadowGenerators = ((0, rx.k)(this, Bx), null), this._excludedMeshesIds = new Array, this._includedOnlyMeshesIds = new Array, this._currentViewDepth = 0, this._clusteredContainer = null, this._isLight = !0, hx || this.qL().addLight(this), this._uniformBuffer = new tx.c(this.qL().rj(), void 0, void 0, Ox), this._buildUniformLayout(), this.includedOnlyMeshes = [], this.excludedMeshes = [], hx || this._resyncMeshes()
        }
        transferTexturesToEffect(xx, Hx) {
          return this
        }
        _bindLight(xx, Hx, Ox, rx) {
          let Kx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const hx = xx.toString();
          let Jx = !1;
          if (this._uniformBuffer.bindToEffect(Ox, "Light" + hx), this._renderId !== Hx.getRenderId() || this._lastUseSpecular !== rx || !this._uniformBuffer.useUbo) {
            this._renderId = Hx.getRenderId(), this._lastUseSpecular = rx;
            const xx = this.getScaledIntensity();
            this.transferToEffect(Ox, hx), this.diffuse.scaleToRef(xx, cx.j.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", cx.j.Color3[0], this.range, hx), rx && (this.specular.scaleToRef(xx, cx.j.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", cx.j.Color3[1], this.radius, hx)), Jx = !0
          }
          if (this.transferTexturesToEffect(Ox, hx), Hx.shadowsEnabled && this.shadowEnabled && Kx) {
            const xx = this.getShadowGenerator(Hx.activeCamera) ?? this.getShadowGenerator();
            xx && (xx.bindShadowLight(hx, Ox), Jx = !0)
          }
          Jx ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
        }
        getClassName() {
          return "Light"
        }
        toString(xx) {
          let Hx = "Name: " + this.name;
          if (Hx += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
            for (let Ox = 0; Ox < this.animations.length; Ox++) Hx += ", animation[0]: " + this.animations[Ox].toString(xx);
          return Hx
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.pM() || this._resyncMeshes()
        }
        aY(xx) {
          super.aY(xx), this._resyncMeshes()
        }
        getShadowGenerator() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return null === this._shadowGenerators ? null : this._shadowGenerators.get(xx) ?? null
        }
        getShadowGenerators() {
          return this._shadowGenerators
        }
        getAbsolutePosition() {
          return hx.n.Zero()
        }
        canAffectMesh(xx) {
          return !xx || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(xx)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(xx)) && ((0 === this.includeOnlyWithLayerMask || 0 !== (this.includeOnlyWithLayerMask & xx.layerMask)) && !(0 !== this.excludeWithLayerMask && this.excludeWithLayerMask & xx.layerMask)))
        }
        dispose(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._shadowGenerators) {
            const xx = this._shadowGenerators.values();
            for (let Hx = xx.next(); !0 !== Hx.done; Hx = xx.next()) {
              Hx.value.dispose()
            }
            this._shadowGenerators = null
          }
          if (this.qL().stopAnimation(this), this._parentContainer) {
            const xx = this._parentContainer.lights.indexOf(this);
            xx > -1 && this._parentContainer.lights.splice(xx, 1), this._parentContainer = null
          }
          for (const Ox of this.qL().meshes) Ox._removeLightSource(this, !0);
          this._uniformBuffer.dispose(), this.qL().removeLight(this), super.dispose(xx, Hx)
        }
        getTypeID() {
          return 0
        }
        getScaledIntensity() {
          return this._photometricScale * this.intensity
        }
        clone(Hx) {
          let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const rx = xx.GetConstructorFromName(this.getTypeID(), Hx, this.qL());
          if (!rx) return null;
          const Kx = ox.c.Clone(rx, this);
          return Hx && (Kx.name = Hx), Ox && (Kx.parent = Ox), Kx.aY(this.isEnabled()), this.onClonedObservable.notifyObservers(Kx), Kx
        }
        serialize() {
          const xx = ox.c.Serialize(this);
          if (xx.uniqueId = this.uniqueId, xx.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(xx), this.excludedMeshes.length > 0) {
            xx.excludedMeshesIds = [];
            for (const Hx of this.excludedMeshes) xx.excludedMeshesIds.push(Hx.id)
          }
          if (this.includedOnlyMeshes.length > 0) {
            xx.includedOnlyMeshesIds = [];
            for (const Hx of this.includedOnlyMeshes) xx.includedOnlyMeshesIds.push(Hx.id)
          }
          return ox.c.AppendSerializedAnimations(this, xx), xx.bN = this.serializeAnimationRanges(), xx.isEnabled = this.isEnabled(), xx
        }
        static GetConstructorFromName(xx, Hx, Ox) {
          const rx = Jx.c.Construct("Light_Type_" + xx, Hx, Ox);
          return rx || null
        }
        static Parse(Hx, Ox) {
          let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Kx = xx.GetConstructorFromName(Hx.type, Hx.name, Ox);
          if (!Kx) return null;
          const hx = ox.c.Parse(Kx, Hx, Ox, rx);
          if (Hx.excludedMeshesIds && (hx._excludedMeshesIds = Hx.excludedMeshesIds), Hx.includedOnlyMeshesIds && (hx._includedOnlyMeshesIds = Hx.includedOnlyMeshesIds), void 0 !== Hx.parentId && (hx._waitingParentId = Hx.parentId), void 0 !== Hx.parentInstanceIndex && (hx._waitingParentInstanceIndex = Hx.parentInstanceIndex), void 0 !== Hx.falloffType && (hx.falloffType = Hx.falloffType), void 0 !== Hx.lightmapMode && (hx.lightmapMode = Hx.lightmapMode), Hx.animations) {
            for (let xx = 0; xx < Hx.animations.length; xx++) {
              const Ox = Hx.animations[xx],
                rx = (0, Sx.d)("BABYLON.Animation");
              rx && hx.animations.push(rx.Parse(Ox))
            }
            Jx.c.ParseAnimationRanges(hx, Hx, Ox)
          }
          return Hx.autoAnimate && Ox.beginAnimation(hx, Hx.autoAnimateFrom, Hx.autoAnimateTo, Hx.autoAnimateLoop, Hx.autoAnimateSpeed || 1), void 0 !== Hx.isEnabled && hx.aY(Hx.isEnabled), hx._onParsed(Hx, Ox, rx), hx
        }
        _onParsed(xx, Hx) {}
        _hookArrayForExcluded(xx) {
          var Hx = this;
          const Ox = xx.push;
          xx.push = function() {
            for (var rx = arguments.length, Kx = new Array(rx), hx = 0; hx < rx; hx++) Kx[hx] = arguments[hx];
            const cx = Ox.apply(xx, Kx);
            if (Hx._clusteredContainer) return cx;
            for (const xx of Kx) xx._resyncLightSource(Hx);
            return cx
          };
          const rx = xx.splice;
          xx.splice = (Hx, Ox) => {
            const Kx = rx.call(xx, Hx, Ox ?? xx.length);
            if (this._clusteredContainer) return Kx;
            for (const xx of Kx) xx._resyncLightSource(this);
            return Kx
          }, this._resyncMeshes()
        }
        _hookArrayForIncludedOnly(xx) {
          var Hx = this;
          const Ox = xx.push;
          xx.push = function() {
            for (var rx = arguments.length, Kx = new Array(rx), hx = 0; hx < rx; hx++) Kx[hx] = arguments[hx];
            const cx = Ox.apply(xx, Kx);
            return Hx._resyncMeshes(), cx
          };
          const rx = xx.splice;
          xx.splice = (Hx, Ox) => {
            const Kx = rx.call(xx, Hx, Ox ?? xx.length);
            return this._resyncMeshes(), Kx
          }, this._resyncMeshes()
        }
        _resyncMeshes() {
          if (!this._clusteredContainer)
            for (const xx of this.qL().meshes) xx._resyncLightSource(this)
        }
        _markMeshesAsLightDirty() {
          for (const xx of this.qL().meshes) - 1 !== xx.lightSources.indexOf(this) && xx._markSubMeshesAsLightDirty()
        }
        _computePhotometricScale() {
          this._photometricScale = this._getPhotometricScale(), this.qL().resetCachedMaterial()
        }
        _getPhotometricScale() {
          let Hx = 0;
          const Ox = this.getTypeID();
          let rx = this.intensityMode;
          switch (rx === xx.INTENSITYMODE_AUTOMATIC && (rx = Ox === xx.LIGHTTYPEID_DIRECTIONALLIGHT ? xx.INTENSITYMODE_ILLUMINANCE : xx.INTENSITYMODE_LUMINOUSINTENSITY), Ox) {
            case xx.LIGHTTYPEID_POINTLIGHT:
            case xx.LIGHTTYPEID_SPOTLIGHT:
              switch (rx) {
                case xx.INTENSITYMODE_LUMINOUSPOWER:
                  Hx = 1 / (4 * Math.PI);
                  break;
                case xx.INTENSITYMODE_LUMINOUSINTENSITY:
                  Hx = 1;
                  break;
                case xx.INTENSITYMODE_LUMINANCE:
                  Hx = this.radius * this.radius
              }
              break;
            case xx.LIGHTTYPEID_DIRECTIONALLIGHT:
              switch (rx) {
                case xx.INTENSITYMODE_ILLUMINANCE:
                  Hx = 1;
                  break;
                case xx.INTENSITYMODE_LUMINANCE: {
                  let xx = this.radius;
                  xx = Math.max(xx, .001);
                  Hx = 2 * Math.PI * (1 - Math.cos(xx));
                  break
                }
              }
              break;
            case xx.LIGHTTYPEID_HEMISPHERICLIGHT:
            case xx.LIGHTTYPEID_RECT_AREALIGHT:
              Hx = 1
          }
          return Hx
        }
        _reorderLightsInScene() {
          const xx = this.qL();
          0 != this._renderPriority && (xx.requireLightSorting = !0), this.qL().sortLightsByPriority()
        }
        areLightTexturesReady() {
          return !0
        }
        _isReady() {
          return !0
        }
      }, Hx = new WeakMap, (() => {
        const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Yx[Symbol.metadata] ?? null) : void 0;
        Ox = [(0, Kx.p)()], ix = [(0, Kx.p)()], Xx = [(0, Kx.L)()], Ix = [(0, Kx.L)()], jx = [(0, Kx.L)()], Nx = [(0, Kx.L)()], Ax = [(0, Kx.L)()], fx = [(0, Kx.L)()], Tx = [(0, Kx.g)("_reorderLightsInScene")], ax = [(0, Kx.L)("shadowEnabled")], Px = [(0, Kx.L)("excludeWithLayerMask")], zx = [(0, Kx.L)("includeOnlyWithLayerMask")], Wx = [(0, Kx.L)("lightmapMode")], (0, rx.h)(xx, null, jx, {
          kind: "getter",
          name: "range",
          static: !1,
          private: !1,
          access: {
            has: xx => "range" in xx,
            get: xx => xx.range
          },
          metadata: Hx
        }, null, Fx), (0, rx.h)(xx, null, Nx, {
          kind: "getter",
          name: "intensityMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "intensityMode" in xx,
            get: xx => xx.intensityMode
          },
          metadata: Hx
        }, null, Fx), (0, rx.h)(xx, null, Ax, {
          kind: "getter",
          name: "radius",
          static: !1,
          private: !1,
          access: {
            has: xx => "radius" in xx,
            get: xx => xx.radius
          },
          metadata: Hx
        }, null, Fx), (0, rx.h)(xx, null, Tx, {
          kind: "accessor",
          name: "renderPriority",
          static: !1,
          private: !1,
          access: {
            has: xx => "renderPriority" in xx,
            get: xx => xx.renderPriority,
            set: (xx, Hx) => {
              xx.renderPriority = Hx
            }
          },
          metadata: Hx
        }, ex, px), (0, rx.h)(null, null, Ox, {
          kind: "field",
          name: "diffuse",
          static: !1,
          private: !1,
          access: {
            has: xx => "diffuse" in xx,
            get: xx => xx.diffuse,
            set: (xx, Hx) => {
              xx.diffuse = Hx
            }
          },
          metadata: Hx
        }, ux, dx), (0, rx.h)(null, null, ix, {
          kind: "field",
          name: "specular",
          static: !1,
          private: !1,
          access: {
            has: xx => "specular" in xx,
            get: xx => xx.specular,
            set: (xx, Hx) => {
              xx.specular = Hx
            }
          },
          metadata: Hx
        }, Gx, bx), (0, rx.h)(null, null, Xx, {
          kind: "field",
          name: "falloffType",
          static: !1,
          private: !1,
          access: {
            has: xx => "falloffType" in xx,
            get: xx => xx.falloffType,
            set: (xx, Hx) => {
              xx.falloffType = Hx
            }
          },
          metadata: Hx
        }, Mx, Qx), (0, rx.h)(null, null, Ix, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "intensity" in xx,
            get: xx => xx.intensity,
            set: (xx, Hx) => {
              xx.intensity = Hx
            }
          },
          metadata: Hx
        }, mx, sx), (0, rx.h)(null, null, fx, {
          kind: "field",
          name: "_renderPriority",
          static: !1,
          private: !1,
          access: {
            has: xx => "_renderPriority" in xx,
            get: xx => xx._renderPriority,
            set: (xx, Hx) => {
              xx._renderPriority = Hx
            }
          },
          metadata: Hx
        }, nx, lx), (0, rx.h)(null, null, ax, {
          kind: "field",
          name: "_shadowEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "_shadowEnabled" in xx,
            get: xx => xx._shadowEnabled,
            set: (xx, Hx) => {
              xx._shadowEnabled = Hx
            }
          },
          metadata: Hx
        }, Ex, Rx), (0, rx.h)(null, null, Px, {
          kind: "field",
          name: "_excludeWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: xx => "_excludeWithLayerMask" in xx,
            get: xx => xx._excludeWithLayerMask,
            set: (xx, Hx) => {
              xx._excludeWithLayerMask = Hx
            }
          },
          metadata: Hx
        }, Ux, qx), (0, rx.h)(null, null, zx, {
          kind: "field",
          name: "_includeOnlyWithLayerMask",
          static: !1,
          private: !1,
          access: {
            has: xx => "_includeOnlyWithLayerMask" in xx,
            get: xx => xx._includeOnlyWithLayerMask,
            set: (xx, Hx) => {
              xx._includeOnlyWithLayerMask = Hx
            }
          },
          metadata: Hx
        }, Lx, Vx), (0, rx.h)(null, null, Wx, {
          kind: "field",
          name: "_lightmapMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "_lightmapMode" in xx,
            get: xx => xx._lightmapMode,
            set: (xx, Hx) => {
              xx._lightmapMode = Hx
            }
          },
          metadata: Hx
        }, wx, Bx), Hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hx
        })
      })(), xx.FALLOFF_DEFAULT = Dx.e.FALLOFF_DEFAULT, xx.FALLOFF_PHYSICAL = Dx.e.FALLOFF_PHYSICAL, xx.FALLOFF_GLTF = Dx.e.FALLOFF_GLTF, xx.FALLOFF_STANDARD = Dx.e.FALLOFF_STANDARD, xx.LIGHTMAP_DEFAULT = Dx.e.LIGHTMAP_DEFAULT, xx.LIGHTMAP_SPECULAR = Dx.e.LIGHTMAP_SPECULAR, xx.LIGHTMAP_SHADOWSONLY = Dx.e.LIGHTMAP_SHADOWSONLY, xx.INTENSITYMODE_AUTOMATIC = Dx.e.INTENSITYMODE_AUTOMATIC, xx.INTENSITYMODE_LUMINOUSPOWER = Dx.e.INTENSITYMODE_LUMINOUSPOWER, xx.INTENSITYMODE_LUMINOUSINTENSITY = Dx.e.INTENSITYMODE_LUMINOUSINTENSITY, xx.INTENSITYMODE_ILLUMINANCE = Dx.e.INTENSITYMODE_ILLUMINANCE, xx.INTENSITYMODE_LUMINANCE = Dx.e.INTENSITYMODE_LUMINANCE, xx.LIGHTTYPEID_POINTLIGHT = Dx.e.LIGHTTYPEID_POINTLIGHT, xx.LIGHTTYPEID_DIRECTIONALLIGHT = Dx.e.LIGHTTYPEID_DIRECTIONALLIGHT, xx.LIGHTTYPEID_SPOTLIGHT = Dx.e.LIGHTTYPEID_SPOTLIGHT, xx.LIGHTTYPEID_HEMISPHERICLIGHT = Dx.e.LIGHTTYPEID_HEMISPHERICLIGHT, xx.LIGHTTYPEID_RECT_AREALIGHT = Dx.e.LIGHTTYPEID_RECT_AREALIGHT, xx
    })()
  },
  42989: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ox
    });
    var rx = Ox(42735),
      Kx = Ox(39428),
      hx = Ox(42738),
      cx = Ox(39463),
      Jx = Ox(39456),
      tx = Ox(42595),
      Sx = Ox(42758);
    class Dx {
      constructor() {
        this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new cx.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedObservable = new cx.c, this._inheritVisibility = !1, this._isVisible = !0
      }
    }
    let ox = (() => {
      var xx;
      let Hx, Ox, ox, ix, Xx, Ix = [],
        jx = [],
        Nx = [],
        Ax = [],
        fx = [],
        Tx = [],
        ax = [],
        Px = [],
        zx = [],
        Wx = [];
      return xx = class {
        static AddNodeConstructor(xx, Hx) {
          this._NodeConstructors[xx] = Hx
        }
        static Construct(xx, Hx, Ox, rx) {
          const Kx = this._NodeConstructors[xx];
          return Kx ? Kx(Hx, Ox, rx) : null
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
        pM() {
          return this._nodeDataStorage._isDisposed
        }
        set parent(xx) {
          if (this._parentNode === xx) return;
          const Hx = this._parentNode;
          if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
            const Hx = this._parentNode._children.indexOf(this); - 1 !== Hx && this._parentNode._children.splice(Hx, 1), xx || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
          }
          this._parentNode = xx, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Hx || this._removeFromSceneRootNodes()), this._syncParentEnabledState()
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
              Hx = xx.length - 1;
            xx[this._nodeDataStorage._sceneRootNodesIndex] = xx[Hx], xx[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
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
          this._onDisposeObserver && this.gL.remove(this._onDisposeObserver), this._onDisposeObserver = this.gL.add(xx)
        }
        get onEnabledStateChangedObservable() {
          return this._nodeDataStorage._onEnabledStateChangedObservable
        }
        get onEffectiveEnabledStateChangedObservable() {
          var xx;
          return (xx = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (xx._onEffectiveEnabledStateChangedObservable = new cx.c)
        }
        get onClonedObservable() {
          return this._nodeDataStorage._onClonedObservable
        }
        constructor(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          this._isDirty = !1, this._nodeDataStorage = new Dx, this.name = (0, rx.k)(this, Ix, void 0), this.id = ((0, rx.k)(this, jx), (0, rx.k)(this, Nx, void 0)), this.uniqueId = ((0, rx.k)(this, Ax), (0, rx.k)(this, fx, void 0)), this.state = ((0, rx.k)(this, Tx), (0, rx.k)(this, ax, "")), this.metadata = ((0, rx.k)(this, Px), (0, rx.k)(this, zx, null)), this._internalMetadata = (0, rx.k)(this, Wx), this.reservedDataStore = null, this._accessibilityTag = null, this.onAccessibilityTagChangedObservable = new cx.c, this._parentContainer = null, this.animations = [], this._ranges = {}, this.onReady = null, this._currentRenderId = -1, this._parentUpdateId = -1, this._childUpdateId = -1, this._waitingParentId = null, this._waitingParentInstanceIndex = null, this._waitingParsedUniqueId = null, this._cache = {}, this._parentNode = null, this._children = null, this._worldMatrix = Kx.b.Identity(), this._worldMatrixDeterminant = 0, this._worldMatrixDeterminantIsDirty = !0, this._animationPropertiesOverride = null, this._isNode = !0, this.gL = new cx.c, this._onDisposeObserver = null, this._behaviors = new Array, this.name = xx, this.id = xx, this._scene = Hx || Jx.c.LastCreatedScene, this.uniqueId = this._scene.getUniqueId(), this._initCache(), Ox && this._addToSceneRootNodes()
        }
        qL() {
          return this._scene
        }
        rj() {
          return this._scene.rj()
        }
        addBehavior(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return -1 !== this._behaviors.indexOf(xx) || (xx.init(), this._scene.isLoading && !Hx ? this._scene.onDataLoadedObservable.addOnce((() => {
            this._behaviors.includes(xx) && xx.attach(this)
          })) : xx.attach(this), this._behaviors.push(xx)), this
        }
        removeBehavior(xx) {
          const Hx = this._behaviors.indexOf(xx);
          return -1 === Hx || (this._behaviors.splice(Hx, 1), xx.detach()), this
        }
        get behaviors() {
          return this._behaviors
        }
        getBehaviorByName(xx) {
          for (const Hx of this._behaviors)
            if (Hx.name === xx) return Hx;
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
        prx(xx) {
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
            Hx = xx ? this.isEnabled() : null;
          if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
            for (const Ox of this._children) Ox._syncParentEnabledState();
          if (xx) {
            const xx = this.isEnabled();
            xx !== Hx && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(xx)
          }
        }
        aY(xx) {
          if (this._nodeDataStorage._isEnabled === xx) return;
          const Hx = this._hasEffectiveEnabledStateObservers(),
            Ox = Hx ? this.isEnabled() : null;
          if (this._nodeDataStorage._isEnabled = xx, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(xx), Hx) {
            const xx = this.isEnabled();
            xx !== Ox && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(xx)
          }
        }
        isDescendantOf(xx) {
          return !!this.parent && (this.parent === xx || this.parent.isDescendantOf(xx))
        }
        _getDescendants(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          if (this._children)
            for (let rx = 0; rx < this._children.length; rx++) {
              const Kx = this._children[rx];
              Ox && !Ox(Kx) || xx.push(Kx), Hx || Kx._getDescendants(xx, !1, Ox)
            }
        }
        getDescendants(xx, Hx) {
          const Ox = [];
          return this._getDescendants(Ox, xx, Hx), Ox
        }
        getChildMeshes(xx, Hx) {
          const Ox = [];
          return this._getDescendants(Ox, xx, (xx => (!Hx || Hx(xx)) && void 0 !== xx.cullingStrategy)), Ox
        }
        getChildren(xx) {
          let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this.getDescendants(Hx, xx)
        }
        _setReady(xx) {
          xx !== this._nodeDataStorage._isReady && (xx ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
        }
        getAnimationByName(xx) {
          for (let Hx = 0; Hx < this.animations.length; Hx++) {
            const Ox = this.animations[Hx];
            if (Ox.name === xx) return Ox
          }
          return null
        }
        createAnimationRange(Hx, Ox, rx) {
          if (!this._ranges[Hx]) {
            this._ranges[Hx] = xx._AnimationRangeFactory(Hx, Ox, rx);
            for (let xx = 0, Kx = this.animations.length; xx < Kx; xx++) this.animations[xx] && this.animations[xx].createRange(Hx, Ox, rx)
          }
        }
        deleteAnimationRange(xx) {
          let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          for (let Ox = 0, rx = this.animations.length; Ox < rx; Ox++) this.animations[Ox] && this.animations[Ox].deleteRange(xx, Hx);
          this._ranges[xx] = null
        }
        getAnimationRange(xx) {
          return this._ranges[xx] || null
        }
        clone(Hx, Ox, rx) {
          const Kx = Sx.c.Clone((() => new xx(Hx, this.qL())), this);
          if (Ox && (Kx.parent = Ox), !rx) {
            const xx = this.getDescendants(!0);
            for (let Ox = 0; Ox < xx.length; Ox++) {
              const rx = xx[Ox];
              rx.clone(Hx + "." + rx.name, Kx)
            }
          }
          return Kx
        }
        getAnimationRanges() {
          const xx = [];
          let Hx;
          for (Hx in this._ranges) xx.push(this._ranges[Hx]);
          return xx
        }
        beginAnimation(xx, Hx, Ox, rx) {
          const Kx = this.getAnimationRange(xx);
          return Kx ? this._scene.beginAnimation(this, Kx.from, Kx.to, Hx, Ox, rx) : null
        }
        serializeAnimationRanges() {
          const xx = [];
          for (const Hx in this._ranges) {
            const Ox = this._ranges[Hx];
            if (!Ox) continue;
            const rx = {};
            rx.name = Hx, rx.from = Ox.from, rx.to = Ox.to, xx.push(rx)
          }
          return xx
        }
        computeWorldMatrix(xx) {
          return this._worldMatrix || (this._worldMatrix = Kx.b.Identity()), this._worldMatrix
        }
        dispose(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._nodeDataStorage._isDisposed = !0, !xx) {
            const Ox = this.getDescendants(!0);
            for (const rx of Ox) rx.dispose(xx, Hx)
          }
          this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.gL.notifyObservers(this), this.gL.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
          for (const Ox of this._behaviors) Ox.detach();
          this._behaviors.length = 0, this.metadata = null
        }
        static ParseAnimationRanges(xx, Hx, Ox) {
          if (Hx.bN)
            for (let rx = 0; rx < Hx.bN.length; rx++) {
              const Ox = Hx.bN[rx];
              xx.createAnimationRange(Ox.name, Ox.from, Ox.to)
            }
        }
        getHierarchyBoundingVectors() {
          let xx, Hx, Ox = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          this.qL().incrementRenderId(), this.computeWorldMatrix(!0);
          const hx = this;
          if (hx.Kw && hx.YG) {
            const Ox = hx.Kw();
            xx = Ox.boundingBox.minimumWorld.clone(), Hx = Ox.boundingBox.maximumWorld.clone()
          } else xx = new Kx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), Hx = new Kx.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          if (Ox) {
            const Ox = this.getDescendants(!1);
            for (const hx of Ox) {
              const Ox = hx;
              if (Ox.computeWorldMatrix(!0), rx && !rx(Ox)) continue;
              if (!Ox.Kw || 0 === Ox.getTotalVertices()) continue;
              const cx = Ox.Kw().boundingBox,
                Jx = cx.minimumWorld,
                tx = cx.maximumWorld;
              Kx.n.CheckExtends(Jx, xx, Hx), Kx.n.CheckExtends(tx, xx, Hx)
            }
          }
          return {
            min: xx,
            max: Hx
          }
        }
      }, (() => {
        const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [(0, hx.L)()], Ox = [(0, hx.L)()], ox = [(0, hx.L)()], ix = [(0, hx.L)()], Xx = [(0, hx.L)()], (0, rx.h)(null, null, Hx, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: xx => "name" in xx,
            get: xx => xx.name,
            set: (xx, Hx) => {
              xx.name = Hx
            }
          },
          metadata: Kx
        }, Ix, jx), (0, rx.h)(null, null, Ox, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: xx => "id" in xx,
            get: xx => xx.id,
            set: (xx, Hx) => {
              xx.id = Hx
            }
          },
          metadata: Kx
        }, Nx, Ax), (0, rx.h)(null, null, ox, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: xx => "uniqueId" in xx,
            get: xx => xx.uniqueId,
            set: (xx, Hx) => {
              xx.uniqueId = Hx
            }
          },
          metadata: Kx
        }, fx, Tx), (0, rx.h)(null, null, ix, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: xx => "state" in xx,
            get: xx => xx.state,
            set: (xx, Hx) => {
              xx.state = Hx
            }
          },
          metadata: Kx
        }, ax, Px), (0, rx.h)(null, null, Xx, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: xx => "metadata" in xx,
            get: xx => xx.metadata,
            set: (xx, Hx) => {
              xx.metadata = Hx
            }
          },
          metadata: Kx
        }, zx, Wx), Kx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kx
        })
      })(), xx._AnimationRangeFactory = (xx, Hx, Ox) => {
        throw (0, tx.k)("AnimationRange")
      }, xx._NodeConstructors = {}, xx
    })()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);