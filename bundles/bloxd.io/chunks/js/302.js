export const id = 302;
export const ids = [302];
export const modules = {
  43685: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Rx
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(39463),
      cx = Ox(39428),
      Jx = Ox(39472),
      tx = Ox(42989),
      Sx = Ox(43156),
      Dx = Ox(42946),
      ox = Ox(42624),
      ix = Ox(39437);
    class Xx {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(xx) {
        this._zoomStopsAnimation = xx
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(xx) {
        this._idleRotationSpeed = xx
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(xx) {
        this._idleRotationWaitTime = xx
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(xx) {
        this._idleRotationSpinupTime = xx
      }
      get idleRotationSpinupTime() {
        return this._idleRotationSpinupTime
      }
      get rotationInProgress() {
        return Math.abs(this._cameraRotationSpeed) > 0
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(xx) {
        this._attachedCamera = xx;
        const Hx = this._attachedCamera.qL();
        this._onPrePointerObservableObserver = Hx.onPrePointerObservable.add((xx => {
          xx.type !== Dx.d.POINTERDOWN ? xx.type === Dx.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = xx.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const xx = ox.e.Now;
          let Hx = 0;
          null != this._lastFrameTime && (Hx = xx - this._lastFrameTime), this._lastFrameTime = xx, this._applyUserInteraction();
          const Ox = xx - this._lastInteractionTime - this._idleRotationWaitTime,
            rx = Math.max(Math.min(Ox / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * rx, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Hx / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const xx = this._attachedCamera.qL();
        this._onPrePointerObservableObserver && xx.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(xx) {
        this._lastInteractionTime = xx ?? ox.e.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < ix.c
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let xx = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (xx = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? xx : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = ox.e.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Ox(43690);
    class Ix {
      constructor() {
        this._easingMode = Ix.EASINGMODE_EASEIN
      }
      setEasingMode(xx) {
        const Hx = Math.min(Math.max(xx, 0), 2);
        this._easingMode = Hx
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(xx) {
        throw new Error("You must implement this method")
      }
      ease(xx) {
        switch (this._easingMode) {
          case Ix.EASINGMODE_EASEIN:
            return this.easeInCore(xx);
          case Ix.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - xx)
        }
        return xx >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - xx))) + .5 : .5 * this.easeInCore(2 * xx)
      }
    }
    Ix.EASINGMODE_EASEIN = 0, Ix.EASINGMODE_EASEOUT = 1, Ix.EASINGMODE_EASEINOUT = 2;
    var jx = Ox(43694);
    class Nx {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(xx) {
        if (this._autoTransitionRange === xx) return;
        this._autoTransitionRange = xx;
        const Hx = this._attachedCamera;
        Hx && (xx ? this._onMeshTargetChangedObserver = Hx.onMeshTargetChangedObservable.add((xx => {
          if (xx && (xx.computeWorldMatrix(!0), xx.Kw)) {
            const Hx = xx.Kw().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Hx, this.upperRadiusTransitionRange = .05 * Hx
          }
        })) : this._onMeshTargetChangedObserver && Hx.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(xx) {
        this._attachedCamera = xx, this._onAfterCheckInputsObserver = xx.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(xx) {
        return !!this._attachedCamera && (this._attachedCamera.radius === xx && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(xx) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (Nx.EasingFunction.setEasingMode(Nx.EasingMode), this._radiusBounceTransition = jx.e.CreateAnimation("radius", jx.e.ANIMATIONTYPE_FLOAT, 60, Nx.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Hx = jx.e.TransitionTo("radius", this._attachedCamera.radius + xx, this._attachedCamera, this._attachedCamera.qL(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Hx && this._animatables.push(Hx)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    Nx.EasingFunction = new class extends Ix {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = xx
      }
      easeInCore(xx) {
        const Hx = Math.max(0, this.amplitude);
        return Math.pow(xx, 3) - xx * Hx * Math.sin(3.141592653589793 * xx)
      }
    }(.3), Nx.EasingMode = Ix.EASINGMODE_EASEOUT;
    class Ax {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new hx.c, this._mode = Ax.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(xx) {
        this._mode = xx
      }
      get mode() {
        return this._mode
      }
      set radiusScale(xx) {
        this._radiusScale = xx
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(xx) {
        this._positionScale = xx
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(xx) {
        this._defaultElevation = xx
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(xx) {
        this._elevationReturnTime = xx
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(xx) {
        this._elevationReturnWaitTime = xx
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(xx) {
        this._zoomStopsAnimation = xx
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(xx) {
        this._framingTime = xx
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(xx) {
        this._attachedCamera = xx;
        const Hx = this._attachedCamera.qL();
        Ax.EasingFunction.setEasingMode(Ax.EasingMode), this._onPrePointerObservableObserver = Hx.onPrePointerObservable.add((xx => {
          xx.type !== Dx.d.POINTERDOWN ? xx.type === Dx.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = xx.onMeshTargetChangedObservable.add((xx => {
          xx && xx.Kw && this.zoomOnMesh(xx, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = xx.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const xx = this._attachedCamera.qL();
        this._onPrePointerObservableObserver && xx.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        xx.computeWorldMatrix(!0);
        const rx = xx.Kw().boundingBox;
        this.zoomOnBoundingInfo(rx.minimumWorld, rx.maximumWorld, Hx, Ox)
      }
      zoomOnMeshHierarchy(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        xx.computeWorldMatrix(!0);
        const rx = xx.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(rx.min, rx.max, Hx, Ox)
      }
      zoomOnMeshesHierarchy(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const rx = new cx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Kx = new cx.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let hx = 0; hx < xx.length; hx++) {
          const Hx = xx[hx].getHierarchyBoundingVectors(!0);
          cx.n.CheckExtends(Hx.min, rx, Kx), cx.n.CheckExtends(Hx.max, rx, Kx)
        }
        this.zoomOnBoundingInfo(rx, Kx, Hx, Ox)
      }
      zoomOnBoundingInfo(xx, Hx) {
        let Ox, rx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const hx = xx.y,
          Jx = hx + (Hx.y - hx) * this._positionScale,
          tx = Hx.subtract(xx).scale(.5);
        if (!isFinite(Jx)) return !1;
        if (rx) Ox = new cx.n(0, Jx, 0);
        else {
          const Hx = xx.add(tx);
          Ox = new cx.n(Hx.x, Jx, Hx.z)
        }
        this._vectorTransition || (this._vectorTransition = jx.e.CreateAnimation("target", jx.e.ANIMATIONTYPE_VECTOR3, 60, Ax.EasingFunction)), this._betaIsAnimating = !0;
        let Sx = jx.e.TransitionTo("target", Ox, this._attachedCamera, this._attachedCamera.qL(), 60, this._vectorTransition, this._framingTime);
        Sx && this._animatables.push(Sx);
        let Dx = 0;
        if (this._mode === Ax.FitFrustumSidesMode) {
          const Ox = this._calculateLowerRadiusFromModelBoundingSphere(xx, Hx);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = tx.length() + this._attachedCamera.minZ), Dx = Ox
        } else this._mode === Ax.IgnoreBoundsSizeMode && (Dx = this._calculateLowerRadiusFromModelBoundingSphere(xx, Hx), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const Ox = Hx.subtract(xx).length();
          this._attachedCamera.panningSensibility = 5e3 / Ox, this._attachedCamera.wheelPrecision = 100 / Dx
        }
        return this._radiusTransition || (this._radiusTransition = jx.e.CreateAnimation("radius", jx.e.ANIMATIONTYPE_FLOAT, 60, Ax.EasingFunction)), Sx = jx.e.TransitionTo("radius", Dx, this._attachedCamera, this._attachedCamera.qL(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), Kx && Kx(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), Sx && this._animatables.push(Sx), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(xx, Hx) {
        const Ox = this._attachedCamera;
        if (!Ox) return 0;
        let rx = Ox._calculateLowerRadiusFromModelBoundingSphere(xx, Hx, this._radiusScale);
        return Ox.lowerRadiusLimit && this._mode === Ax.IgnoreBoundsSizeMode && (rx = rx < Ox.lowerRadiusLimit ? Ox.lowerRadiusLimit : rx), Ox.upperRadiusLimit && (rx = rx > Ox.upperRadiusLimit ? Ox.upperRadiusLimit : rx), rx
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const xx = ox.e.Now - this._lastInteractionTime,
          Hx = .5 * Math.PI - this._defaultElevation,
          Ox = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > Ox && xx >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = jx.e.CreateAnimation("beta", jx.e.ANIMATIONTYPE_FLOAT, 60, Ax.EasingFunction));
          const xx = jx.e.TransitionTo("beta", Hx, this._attachedCamera, this._attachedCamera.qL(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          xx && this._animatables.push(xx)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = ox.e.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Ax.EasingFunction = new class extends Ix {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = xx
      }
      easeInCore(xx) {
        return this.exponent <= 0 ? xx : (Math.exp(this.exponent * xx) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, Ax.EasingMode = Ix.EASINGMODE_EASEINOUT, Ax.IgnoreBoundsSizeMode = 0, Ax.FitFrustumSidesMode = 1;
    var fx = Ox(42986),
      Tx = Ox(42981),
      ax = Ox(43003),
      Px = Ox(42853);
    let zx = (() => {
        var xx;
        let Hx, Ox = [],
          hx = [];
        return xx = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, rx.k)(this, Ox, [0, 1, 2]), this._pointerInput = (0, rx.k)(this, hx)
          }
          attachControl(xx) {
            xx = Px.h.BackCompatCameraNoPreventDefault(arguments);
            const Hx = this.camera.rj(),
              Ox = Hx.getInputElement();
            let rx = 0,
              Kx = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = hx => {
              const cx = hx.event,
                Jx = "touch" === cx.pointerType;
              if (hx.type !== Dx.d.POINTERMOVE && -1 === this.buttons.indexOf(cx.button)) return;
              const tx = cx.target;
              if (this._altKey = cx.altKey, this._ctrlKey = cx.ctrlKey, this._metaKey = cx.metaKey, this._shiftKey = cx.shiftKey, this._buttonsPressed = cx.buttons, Hx.isPointerLock) {
                const xx = cx.movementX,
                  Hx = cx.movementY;
                this.onTouch(null, xx, Hx), this._pointA = null, this._pointB = null
              } else {
                if (hx.type !== Dx.d.POINTERDOWN && hx.type !== Dx.d.POINTERDOUBLETAP && Jx && this._pointA?.pointerId !== cx.pointerId && this._pointB?.pointerId !== cx.pointerId) return;
                if (hx.type !== Dx.d.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Jx)
                  if (hx.type === Dx.d.POINTERDOUBLETAP) this.onDoubleTap(cx.pointerType, cx);
                  else if (hx.type !== Dx.d.POINTERUP || this._currentMousePointerIdDown !== cx.pointerId && !Jx) {
                  if (hx.type === Dx.d.POINTERMOVE)
                    if (xx || cx.preventDefault(), this._pointA && null === this._pointB) {
                      const xx = cx.clientX - this._pointA.x,
                        Hx = cx.clientY - this._pointA.y;
                      this._pointA.x = cx.clientX, this._pointA.y = cx.clientY, this.onTouch(this._pointA, xx, Hx)
                    } else if (this._pointA && this._pointB) {
                    const xx = this._pointA.pointerId === cx.pointerId ? this._pointA : this._pointB;
                    xx.x = cx.clientX, xx.y = cx.clientY;
                    const Hx = this._pointA.x - this._pointB.x,
                      Ox = this._pointA.y - this._pointB.y,
                      Jx = Hx * Hx + Ox * Ox,
                      tx = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: cx.pointerId,
                        type: hx.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, rx, Jx, Kx, tx), Kx = tx, rx = Jx
                  }
                } else {
                  try {
                    tx?.releasePointerCapture(cx.pointerId)
                  } catch (Sx) {}
                  Jx || (this._pointB = null), Hx._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == cx.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == cx.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== rx || Kx) && (this.onMultiTouch(this._pointA, this._pointB, rx, 0, Kx, null), rx = 0, Kx = null), this._currentMousePointerIdDown = -1, this.onButtonUp(cx), xx || cx.preventDefault()
                } else {
                  try {
                    tx?.setPointerCapture(cx.pointerId)
                  } catch (Sx) {}
                  if (null === this._pointA) this._pointA = {
                    x: cx.clientX,
                    y: cx.clientY,
                    pointerId: cx.pointerId,
                    type: cx.pointerType,
                    button: cx.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: cx.clientX,
                      y: cx.clientY,
                      pointerId: cx.pointerId,
                      type: cx.pointerType,
                      button: cx.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || Jx || (this._currentMousePointerIdDown = cx.pointerId), this.onButtonDown(cx), xx || (cx.preventDefault(), Ox && Ox.focus())
                }
              }
            }, this._observer = this.camera.qL()._inputManager._addCameraPointerObserver(this._pointerInput, Dx.d.POINTERDOWN | Dx.d.POINTERUP | Dx.d.POINTERMOVE | Dx.d.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, rx = 0, Kx = null, this.onLostFocus()
            }, this._contextMenuBind = xx => this.onContextMenu(xx), Ox && Ox.addEventListener("contextmenu", this._contextMenuBind, !1);
            const hx = this.camera.qL().rj().getHostWindow();
            hx && Px.h.RegisterTopRootEvents(hx, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const xx = this.camera.qL().rj().getHostWindow();
              xx && Px.h.UnregisterTopRootEvents(xx, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.qL()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const xx = this.camera.qL().rj().getInputElement();
                xx && xx.removeEventListener("contextmenu", this._contextMenuBind)
              }
              this._onLostFocus = null
            }
            this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._currentMousePointerIdDown = -1
          }
          getClassName() {
            return "BaseCameraPointersInput"
          }
          getSimpleName() {
            return "pointers"
          }
          onDoubleTap(xx, Hx) {}
          onTouch(xx, Hx, Ox) {}
          onMultiTouch(xx, Hx, Ox, rx, Kx, hx) {}
          onContextMenu(xx) {
            xx.preventDefault()
          }
          onButtonDown(xx) {}
          onButtonUp(xx) {}
          onLostFocus() {}
        }, (() => {
          const cx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Hx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: xx => "buttons" in xx,
              get: xx => xx.buttons,
              set: (xx, Hx) => {
                xx.buttons = Hx
              }
            },
            metadata: cx
          }, Ox, hx), cx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cx
          })
        })(), xx
      })(),
      Wx = (() => {
        var xx;
        let Hx, Ox, hx, cx = zx,
          Jx = [],
          tx = [],
          Sx = [],
          Dx = [],
          ox = [],
          ix = [];
        return xx = class extends cx {
          constructor() {
            super(...arguments), this.pinchZoom = (0, rx.k)(this, Jx, !0), this.multiTouchPanning = ((0, rx.k)(this, tx), (0, rx.k)(this, Sx, !0)), this.multiTouchPanAndZoom = ((0, rx.k)(this, Dx), (0, rx.k)(this, ox, !0)), this._isPinching = ((0, rx.k)(this, ix), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(xx, Hx) {}
          _computeMultiTouchPanning(xx, Hx) {}
          onMultiTouch(xx, Hx, Ox, rx, Kx, hx) {
            0 === Ox && null === Kx || 0 === rx && null === hx || (this.multiTouchPanAndZoom ? (this._computePinchZoom(Ox, rx), this._computeMultiTouchPanning(Kx, hx)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(Ox, rx), this._isPinching = !0) : this._computeMultiTouchPanning(Kx, hx)) : this.multiTouchPanning ? this._computeMultiTouchPanning(Kx, hx) : this.pinchZoom && this._computePinchZoom(Ox, rx))
          }
          onButtonUp(xx) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const Xx = "function" === typeof Symbol && Symbol.metadata ? Object.create(cx[Symbol.metadata] ?? null) : void 0;
          Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], hx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: xx => "pinchZoom" in xx,
              get: xx => xx.pinchZoom,
              set: (xx, Hx) => {
                xx.pinchZoom = Hx
              }
            },
            metadata: Xx
          }, Jx, tx), (0, rx.h)(null, null, Ox, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: xx => "multiTouchPanning" in xx,
              get: xx => xx.multiTouchPanning,
              set: (xx, Hx) => {
                xx.multiTouchPanning = Hx
              }
            },
            metadata: Xx
          }, Sx, Dx), (0, rx.h)(null, null, hx, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: xx => "multiTouchPanAndZoom" in xx,
              get: xx => xx.multiTouchPanAndZoom,
              set: (xx, Hx) => {
                xx.multiTouchPanAndZoom = Hx
              }
            },
            metadata: Xx
          }, ox, ix), Xx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xx
          })
        })(), xx
      })(),
      Yx = (() => {
        var xx;
        let Hx, Ox, hx, cx, Jx, tx, Sx, Dx = Wx,
          ox = [],
          ix = [],
          Xx = [],
          Ix = [],
          jx = [],
          Nx = [],
          Ax = [],
          fx = [],
          Tx = [],
          ax = [],
          Px = [],
          zx = [],
          Yx = [],
          Fx = [];
        return xx = class extends Dx {
          constructor() {
            super(...arguments), this.buttons = (0, rx.k)(this, ox, [0, 1, 2]), this.angularSensibilityX = ((0, rx.k)(this, ix), (0, rx.k)(this, Xx, 1e3)), this.angularSensibilityY = ((0, rx.k)(this, Ix), (0, rx.k)(this, jx, 1e3)), this.pinchPrecision = ((0, rx.k)(this, Nx), (0, rx.k)(this, Ax, 12)), this.pinchDeltaPercentage = ((0, rx.k)(this, fx), (0, rx.k)(this, Tx, 0)), this.useNaturalPinchZoom = ((0, rx.k)(this, ax), (0, rx.k)(this, Px, !1)), this.panningSensibility = ((0, rx.k)(this, zx), (0, rx.k)(this, Yx, 1e3)), this.pinchInwards = ((0, rx.k)(this, Fx), !0), this._activeEntry = null, this._pointerLockConditions = {
              button: 0,
              modifiers: {}
            }, this._pointerModifiers = {
              ctrl: !1,
              alt: !1,
              shift: !1
            }, this._pointerConditions = {
              modifiers: this._pointerModifiers
            }
          }
          getClassName() {
            return "ArcRotateCameraPointersInput"
          }
          _computeMultiTouchPanning(xx, Hx) {
            if (xx && Hx) {
              const Ox = Hx.x - xx.x,
                rx = Hx.y - xx.y,
                Kx = this.camera.movement.input.getEntry("pointer", "pan"),
                hx = Kx?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== hx && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Ox * hx, this.camera.movement.panAccumulatedPixels.y += rx * hx)
            }
          }
          _computePinchZoom(Hx, Ox) {
            const rx = this.camera.radius || xx.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = rx * Math.sqrt(Hx) / Math.sqrt(Ox);
            else if (this.pinchDeltaPercentage) {
              const xx = .001 * (Ox - Hx) * rx * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += xx
            } else {
              const xx = (Ox - Hx) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += xx
            }
          }
          onTouch(xx, Hx, Ox) {
            const rx = this._activeEntry ?? (this.camera.rj().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (rx)
              if ("pan" === rx.interaction) {
                const xx = rx.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== xx && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Hx * xx, this.camera.movement.panAccumulatedPixels.y += Ox * xx)
              } else if ("rotate" === rx.interaction) {
              const xx = rx.Y_ ?? rx.sensitivity ?? 1 / this.angularSensibilityX,
                Kx = rx.F_ ?? rx.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Hx * xx, this.camera.movement.rotationAccumulatedPixels.y += -Ox * Kx
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(xx, Hx, Ox, rx, Kx, hx) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(rx) - Math.sqrt(Ox)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(xx, Hx, Ox, rx, Kx, hx)
          }
          onButtonDown(xx) {
            this._pointerConditions.button = xx.button, this._pointerModifiers.ctrl = xx.ctrlKey, this._pointerModifiers.alt = xx.altKey, this._pointerModifiers.shift = xx.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(xx)
          }
          onButtonUp(xx) {
            this._activeEntry = null, super.onButtonUp(xx)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const Wx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Dx[Symbol.metadata] ?? null) : void 0;
          Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], hx = [(0, Kx.L)()], cx = [(0, Kx.L)()], Jx = [(0, Kx.L)()], tx = [(0, Kx.L)()], Sx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: xx => "buttons" in xx,
              get: xx => xx.buttons,
              set: (xx, Hx) => {
                xx.buttons = Hx
              }
            },
            metadata: Wx
          }, ox, ix), (0, rx.h)(null, null, Ox, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: xx => "angularSensibilityX" in xx,
              get: xx => xx.angularSensibilityX,
              set: (xx, Hx) => {
                xx.angularSensibilityX = Hx
              }
            },
            metadata: Wx
          }, Xx, Ix), (0, rx.h)(null, null, hx, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: xx => "angularSensibilityY" in xx,
              get: xx => xx.angularSensibilityY,
              set: (xx, Hx) => {
                xx.angularSensibilityY = Hx
              }
            },
            metadata: Wx
          }, jx, Nx), (0, rx.h)(null, null, cx, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: xx => "pinchPrecision" in xx,
              get: xx => xx.pinchPrecision,
              set: (xx, Hx) => {
                xx.pinchPrecision = Hx
              }
            },
            metadata: Wx
          }, Ax, fx), (0, rx.h)(null, null, Jx, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: xx => "pinchDeltaPercentage" in xx,
              get: xx => xx.pinchDeltaPercentage,
              set: (xx, Hx) => {
                xx.pinchDeltaPercentage = Hx
              }
            },
            metadata: Wx
          }, Tx, ax), (0, rx.h)(null, null, tx, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: xx => "useNaturalPinchZoom" in xx,
              get: xx => xx.useNaturalPinchZoom,
              set: (xx, Hx) => {
                xx.useNaturalPinchZoom = Hx
              }
            },
            metadata: Wx
          }, Px, zx), (0, rx.h)(null, null, Sx, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: xx => "panningSensibility" in xx,
              get: xx => xx.panningSensibility,
              set: (xx, Hx) => {
                xx.panningSensibility = Hx
              }
            },
            metadata: Wx
          }, Yx, Fx), Wx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Wx
          })
        })(), xx.MinimumRadiusForPinch = .001, xx
      })();
    ax.d.ArcRotateCameraPointersInput = Yx;
    var Fx = Ox(42949);
    let ux = (() => {
      var xx;
      let Hx, Ox, hx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx = [],
        Nx = [],
        Ax = [],
        fx = [],
        Tx = [],
        ax = [],
        zx = [],
        Wx = [],
        Yx = [],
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
        px = [];
      return xx = class {
        constructor() {
          this.camera = (0, rx.k)(this, jx), this.keysUp = (0, rx.k)(this, Nx, [38]), this.keysDown = ((0, rx.k)(this, Ax), (0, rx.k)(this, fx, [40])), this.keysLeft = ((0, rx.k)(this, Tx), (0, rx.k)(this, ax, [37])), this.keysRight = ((0, rx.k)(this, zx), (0, rx.k)(this, Wx, [39])), this.keysReset = ((0, rx.k)(this, Yx), (0, rx.k)(this, ux, [220])), this.keysZoomIn = ((0, rx.k)(this, dx), (0, rx.k)(this, Gx, [187, 107])), this.keysZoomOut = ((0, rx.k)(this, bx), (0, rx.k)(this, Mx, [189, 109])), this.panningSensibility = ((0, rx.k)(this, Qx), (0, rx.k)(this, mx, 50)), this.zoomingSensibility = ((0, rx.k)(this, sx), (0, rx.k)(this, nx, 25)), this.angularSpeed = ((0, rx.k)(this, lx), (0, rx.k)(this, ex, .01)), this._useAltToZoom = ((0, rx.k)(this, px), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new cx.m, this._panDirection = new cx.m
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(xx) {
          this._useAltToZoom = xx, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const xx = this.camera.movement.input,
            Hx = xx.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Hx ? xx.inputMap.splice(xx.inputMap.indexOf(Hx), 1) : this._useAltToZoom && !Hx && xx.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(xx) {
          xx = Px.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.qL(), this._engine = this._scene.rj(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Hx => {
            const Ox = Hx.event;
            if (!Ox.metaKey)
              if (Hx.type === Fx.c.KEYDOWN) {
                if (this._ctrlPressed = Ox.ctrlKey, this._altPressed = Ox.altKey, -1 !== this.keysUp.indexOf(Ox.keyCode) || -1 !== this.keysDown.indexOf(Ox.keyCode) || -1 !== this.keysLeft.indexOf(Ox.keyCode) || -1 !== this.keysRight.indexOf(Ox.keyCode) || -1 !== this.keysReset.indexOf(Ox.keyCode) || -1 !== this.keysZoomIn.indexOf(Ox.keyCode) || -1 !== this.keysZoomOut.indexOf(Ox.keyCode)) {
                  -1 === this._keys.indexOf(Ox.keyCode) && this._keys.push(Ox.keyCode), Ox.preventDefault && (xx || Ox.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(Ox.keyCode) || -1 !== this.keysDown.indexOf(Ox.keyCode) || -1 !== this.keysLeft.indexOf(Ox.keyCode) || -1 !== this.keysRight.indexOf(Ox.keyCode) || -1 !== this.keysReset.indexOf(Ox.keyCode) || -1 !== this.keysZoomIn.indexOf(Ox.keyCode) || -1 !== this.keysZoomOut.indexOf(Ox.keyCode)) {
              const Hx = this._keys.indexOf(Ox.keyCode);
              Hx >= 0 && this._keys.splice(Hx, 1), Ox.preventDefault && (xx || Ox.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const xx = this.camera,
              Hx = xx.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const Ox = this._rotateDirection.set(0, 0),
              rx = this._panDirection.set(0, 0);
            let Kx = 0,
              hx = 0;
            for (let cx = 0; cx < this._keys.length; cx++) {
              const Jx = this._keys[cx];
              if (this._keyboardConditions.key = Jx, -1 === this.keysReset.indexOf(Jx)) {
                const xx = Hx.resolveInteraction("keyboard", this._keyboardConditions);
                if (xx)
                  if ("pan" === xx.interaction) hx = Math.max(hx, xx.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Jx) ? rx.x -= 1 : -1 !== this.keysRight.indexOf(Jx) ? rx.x += 1 : -1 !== this.keysUp.indexOf(Jx) ? rx.y += 1 : -1 !== this.keysDown.indexOf(Jx) && (rx.y -= 1);
                  else if ("zoom" === xx.interaction) {
                  const Ox = xx.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(Jx) || -1 !== this.keysZoomIn.indexOf(Jx) ? Hx.handlers.zoom(Ox) : -1 === this.keysDown.indexOf(Jx) && -1 === this.keysZoomOut.indexOf(Jx) || Hx.handlers.zoom(-Ox)
                } else "rotate" === xx.interaction && (Kx = Math.max(Kx, xx.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(Jx) ? Ox.x -= 1 : -1 !== this.keysRight.indexOf(Jx) ? Ox.x += 1 : -1 !== this.keysUp.indexOf(Jx) ? Ox.y -= 1 : -1 !== this.keysDown.indexOf(Jx) && (Ox.y += 1))
              } - 1 !== this.keysReset.indexOf(Jx) && xx.useInputToRestoreState && xx.restoreState()
            }
            0 === Ox.x && 0 === Ox.y || (Ox.normalize().scaleInPlace(Kx), Hx.handlers.rotate(Ox.x, Ox.y)), 0 === rx.x && 0 === rx.y || (rx.normalize().scaleInPlace(hx), Hx.handlers.pan(rx.x, rx.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const cx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], hx = [(0, Kx.L)()], Jx = [(0, Kx.L)()], tx = [(0, Kx.L)()], Sx = [(0, Kx.L)()], Dx = [(0, Kx.L)()], ox = [(0, Kx.L)()], ix = [(0, Kx.L)()], Xx = [(0, Kx.L)()], Ix = [(0, Kx.L)()], (0, rx.h)(xx, null, Ix, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAltToZoom" in xx,
            get: xx => xx.useAltToZoom
          },
          metadata: cx
        }, null, jx), (0, rx.h)(null, null, Hx, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysUp" in xx,
            get: xx => xx.keysUp,
            set: (xx, Hx) => {
              xx.keysUp = Hx
            }
          },
          metadata: cx
        }, Nx, Ax), (0, rx.h)(null, null, Ox, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysDown" in xx,
            get: xx => xx.keysDown,
            set: (xx, Hx) => {
              xx.keysDown = Hx
            }
          },
          metadata: cx
        }, fx, Tx), (0, rx.h)(null, null, hx, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysLeft" in xx,
            get: xx => xx.keysLeft,
            set: (xx, Hx) => {
              xx.keysLeft = Hx
            }
          },
          metadata: cx
        }, ax, zx), (0, rx.h)(null, null, Jx, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRight" in xx,
            get: xx => xx.keysRight,
            set: (xx, Hx) => {
              xx.keysRight = Hx
            }
          },
          metadata: cx
        }, Wx, Yx), (0, rx.h)(null, null, tx, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysReset" in xx,
            get: xx => xx.keysReset,
            set: (xx, Hx) => {
              xx.keysReset = Hx
            }
          },
          metadata: cx
        }, ux, dx), (0, rx.h)(null, null, Sx, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysZoomIn" in xx,
            get: xx => xx.keysZoomIn,
            set: (xx, Hx) => {
              xx.keysZoomIn = Hx
            }
          },
          metadata: cx
        }, Gx, bx), (0, rx.h)(null, null, Dx, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysZoomOut" in xx,
            get: xx => xx.keysZoomOut,
            set: (xx, Hx) => {
              xx.keysZoomOut = Hx
            }
          },
          metadata: cx
        }, Mx, Qx), (0, rx.h)(null, null, ox, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "panningSensibility" in xx,
            get: xx => xx.panningSensibility,
            set: (xx, Hx) => {
              xx.panningSensibility = Hx
            }
          },
          metadata: cx
        }, mx, sx), (0, rx.h)(null, null, ix, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "zoomingSensibility" in xx,
            get: xx => xx.zoomingSensibility,
            set: (xx, Hx) => {
              xx.zoomingSensibility = Hx
            }
          },
          metadata: cx
        }, nx, lx), (0, rx.h)(null, null, Xx, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: xx => "angularSpeed" in xx,
            get: xx => xx.angularSpeed,
            set: (xx, Hx) => {
              xx.angularSpeed = Hx
            }
          },
          metadata: cx
        }, ex, px), cx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cx
        })
      })(), xx
    })();
    ax.d.ArcRotateCameraKeyboardMoveInput = ux;
    var dx = Ox(40114),
      Gx = Ox(42954);
    let bx = (() => {
      var xx;
      let Hx, Ox, hx, tx = [],
        Sx = [],
        ox = [],
        Xx = [],
        Ix = [],
        jx = [];
      return xx = class {
        constructor() {
          this.wheelPrecision = (0, rx.k)(this, tx, 3), this.zoomToMouseLocation = ((0, rx.k)(this, Sx), (0, rx.k)(this, ox, !1)), this.wheelDeltaPercentage = ((0, rx.k)(this, Xx), (0, rx.k)(this, Ix, 0)), this.customComputeDeltaFromMouseWheel = ((0, rx.k)(this, jx), null), this._viewOffset = new cx.n(0, 0, 0), this._globalOffset = new cx.n(0, 0, 0), this._inertialPanning = cx.n.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(xx, Hx) {
          let Ox;
          const rx = .01 * xx * this.wheelDeltaPercentage * Hx;
          return Ox = xx > 0 ? rx / (1 + this.wheelDeltaPercentage) : rx * (1 + this.wheelDeltaPercentage), Ox
        }
        attachControl(xx) {
          xx = Px.h.BackCompatCameraNoPreventDefault(arguments), this._wheel = Hx => {
            if (Hx.type !== Dx.d.POINTERWHEEL) return;
            const Ox = Hx.event;
            let rx;
            const Kx = Ox.deltaMode === Gx.e.DOM_DELTA_LINE ? 40 : 1,
              hx = -Ox.deltaY * Kx;
            if (this.customComputeDeltaFromMouseWheel) rx = this.customComputeDeltaFromMouseWheel(hx, this, Ox);
            else if (this.wheelDeltaPercentage) {
              if (rx = this._computeDeltaFromMouseWheelLegacyEvent(hx, this.camera.radius), rx > 0) {
                const xx = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Hx = this.camera.radius,
                  Ox = xx + rx;
                for (let rx = 0; rx < 20 && !(Hx <= Ox) && !(Math.abs(Ox * this.camera.inertia) < .001); rx++) Hx -= Ox, Ox *= this.camera.inertia;
                Hx = (0, Jx.Clamp)(Hx, 0, Number.MAX_VALUE), rx = this._computeDeltaFromMouseWheelLegacyEvent(hx, Hx)
              }
            } else {
              const xx = this.camera.movement.input.getEntry("wheel", "zoom");
              rx = hx * (xx?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            rx && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(rx)) : this.camera.movement.zoomAccumulatedPixels += rx), Ox.preventDefault && (xx || Ox.preventDefault())
          }, this._observer = this.camera.qL()._inputManager._addCameraPointerObserver(this._wheel, Dx.d.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.NHx(0)
        }
        detachControl() {
          this._observer && (this.camera.qL()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const xx = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(xx.inertialAlphaOffset) + Math.abs(xx.inertialBetaOffset) + Math.abs(xx.inertialRadiusOffset)) {
            this._updateHitPlane(), xx.target.addInPlace(this._inertialPanning), xx.radius -= this._zoomToMouseRadiusOffset;
            const Hx = xx.movement.getFrameIndependentDecay(xx.inertia);
            this._inertialPanning.scaleInPlace(Hx), this._zoomToMouseRadiusOffset *= Hx, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < ix.c && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const xx = this.camera,
            Hx = xx.target.subtract(xx.position);
          this._hitPlane = dx.b.FromPositionAndNormal(xx.target, Hx)
        }
        _getPosition() {
          const xx = this.camera,
            Hx = xx.qL(),
            Ox = Hx.createPickingRay(Hx.pointerX, Hx.pointerY, cx.b.Identity(), xx, !1);
          0 === xx.targetScreenOffset.x && 0 === xx.targetScreenOffset.y || (this._viewOffset.set(xx.targetScreenOffset.x, xx.targetScreenOffset.y, 0), xx.getViewMatrix().invertToRef(xx._cameraTransformMatrix), this._globalOffset = cx.n.TransformNormal(this._viewOffset, xx._cameraTransformMatrix), Ox.origin.addInPlace(this._globalOffset));
          let rx = 0;
          return this._hitPlane && (rx = Ox.intersectsPlane(this._hitPlane) ?? 0), Ox.origin.addInPlace(Ox.direction.scaleInPlace(rx))
        }
        _zoomToMouse(xx) {
          const Hx = this.camera,
            Ox = 1 - Hx.inertia,
            rx = Hx.movement.getFrameIndependentInputScale(Hx.inertia);
          if (Hx.lowerRadiusLimit) {
            const Kx = Hx.lowerRadiusLimit ?? 0;
            Hx.radius - (this._zoomToMouseRadiusOffset + xx * rx) / Ox < Kx && (xx = ((Hx.radius - Kx) * Ox - this._zoomToMouseRadiusOffset) / rx)
          }
          if (Hx.upperRadiusLimit) {
            const Kx = Hx.upperRadiusLimit ?? 0;
            Hx.radius - (this._zoomToMouseRadiusOffset + xx * rx) / Ox > Kx && (xx = ((Hx.radius - Kx) * Ox - this._zoomToMouseRadiusOffset) / rx)
          }
          const Kx = xx / Ox / Hx.radius,
            hx = this._getPosition(),
            Jx = cx.j.hj[6];
          hx.subtractToRef(Hx.target, Jx), Jx.scaleInPlace(Kx), Jx.scaleInPlace(Ox), Jx.scaleInPlace(rx), this._inertialPanning.addInPlace(Jx), this._zoomToMouseRadiusOffset += xx * rx
        }
        _zeroIfClose(xx) {
          Math.abs(xx.x) < ix.c && (xx.x = 0), Math.abs(xx.y) < ix.c && (xx.y = 0), Math.abs(xx.z) < ix.c && (xx.z = 0)
        }
      }, (() => {
        const cx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], hx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelPrecision" in xx,
            get: xx => xx.wheelPrecision,
            set: (xx, Hx) => {
              xx.wheelPrecision = Hx
            }
          },
          metadata: cx
        }, tx, Sx), (0, rx.h)(null, null, Ox, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: xx => "zoomToMouseLocation" in xx,
            get: xx => xx.zoomToMouseLocation,
            set: (xx, Hx) => {
              xx.zoomToMouseLocation = Hx
            }
          },
          metadata: cx
        }, ox, Xx), (0, rx.h)(null, null, hx, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelDeltaPercentage" in xx,
            get: xx => xx.wheelDeltaPercentage,
            set: (xx, Hx) => {
              xx.wheelDeltaPercentage = Hx
            }
          },
          metadata: cx
        }, Ix, jx), cx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cx
        })
      })(), xx
    })();
    ax.d.ArcRotateCameraMouseWheelInput = bx;
    var Mx, Qx, mx = Ox(42595);
    class sx extends ax.e {
      constructor(xx) {
        super(xx)
      }
      addMouseWheel() {
        return this.add(new bx), this
      }
      addPointers() {
        return this.add(new Yx), this
      }
      addKeyboard() {
        return this.add(new ux), this
      }
    }(Mx = sx.prototype).addVRDeviceOrientation ?? (Mx.addVRDeviceOrientation = (0, mx.j)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (Qx = sx.prototype).addGamepad ?? (Qx.addGamepad = (0, mx.j)("ArcRotateCameraInputsManager", "addGamepad"));
    var nx = Ox(39478),
      lx = Ox(42994),
      ex = Ox(42999);
    class px extends lx.b {
      constructor(xx, Hx, Ox) {
        super(xx, Hx, Ox), this.input = new ex.e({
          pan: (xx, Hx) => {
            this.panAccumulatedPixels.x += xx, this.panAccumulatedPixels.y += Hx
          },
          rotate: (xx, Hx) => {
            this.rotationAccumulatedPixels.x += xx, this.rotationAccumulatedPixels.y += Hx
          },
          zoom: xx => {
            this.zoomAccumulatedPixels += xx
          }
        }, (() => this._createDefaultInputMap()))
      }
      _createDefaultInputMap() {
        return [{
          source: "pointer",
          button: 0,
          modifiers: {
            ctrl: !0
          },
          interaction: "pan"
        }, {
          source: "pointer",
          button: 0,
          interaction: "rotate"
        }, {
          source: "pointer",
          button: 2,
          interaction: "pan"
        }, {
          source: "wheel",
          interaction: "zoom"
        }, {
          source: "keyboard",
          key: [187, 107, 189, 109],
          interaction: "zoom"
        }, {
          source: "keyboard",
          modifiers: {
            ctrl: !0
          },
          interaction: "pan"
        }, {
          source: "keyboard",
          modifiers: {
            alt: !0
          },
          interaction: "zoom"
        }, {
          source: "keyboard",
          interaction: "rotate"
        }]
      }
    }

    function Ex(xx, Hx) {
      return isNaN(xx) ? Hx : xx
    }
    let Rx = (() => {
        var xx;
        let Hx, Ox, tx, Dx, ox, Ix, jx, ax, zx, Wx, Yx, Fx, ux, dx, Gx, bx, Mx, Qx, mx, nx, lx, ex, Rx, Ux, qx, Lx, Vx, wx, Bx = Tx.d,
          Zx = [],
          gx = [],
          Cx = [],
          kx = [],
          yx = [],
          vx = [],
          xH = [],
          HH = [],
          OH = [],
          rH = [],
          KH = [],
          hH = [],
          cH = [],
          JH = [],
          tH = [],
          SH = [],
          DH = [],
          oH = [],
          iH = [],
          XH = [],
          IH = [],
          jH = [],
          NH = [],
          AH = [],
          fH = [],
          TH = [],
          aH = [],
          PH = [],
          zH = [],
          WH = [],
          YH = [],
          FH = [],
          uH = [],
          dH = [],
          GH = [],
          bH = [],
          MH = [],
          QH = [],
          mH = [],
          sH = [],
          nH = [],
          lH = [],
          eH = [],
          pH = [],
          EH = [],
          RH = [],
          UH = [];
        return xx = class extends Bx {
          get target() {
            return this.Hi
          }
          set target(xx) {
            this.setTarget(xx)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(xx) {
            xx && this.setTarget(xx)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(xx) {
            this.setPosition(xx)
          }
          set upVector(xx) {
            this._upToYMatrix || (this._yToUpMatrix = new cx.b, this._upToYMatrix = new cx.b, this._upVector = cx.n.Zero()), xx.normalize(), this._upVector.xR(xx), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            cx.b.RotationAlignToRef(cx.n.UpReadOnly, this._upVector, this._yToUpMatrix), cx.b.RotationAlignToRef(this._upVector, cx.n.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const xx = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(xx) < this._rotationEpsilon ? 0 : xx
          }
          set inertialAlphaOffset(xx) {
            this._inertialAlphaOffset = xx, 0 === xx && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const xx = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(xx) < this._rotationEpsilon ? 0 : xx
          }
          set inertialBetaOffset(xx) {
            this._inertialBetaOffset = xx, 0 === xx && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const xx = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(xx) < this._rotationEpsilon ? 0 : xx
          }
          set inertialRadiusOffset(xx) {
            this._inertialRadiusOffset = xx, 0 === xx && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(xx) {
            this._panningInertia = xx, this.movement && (this.movement.panInertia = xx)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(xx) {
            this._inertia = xx, this.movement && (this.movement.rotationInertia = xx, this.movement.zoomInertia = xx)
          }
          get angularSensibilityX() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.angularSensibilityX : 0
          }
          set angularSensibilityX(xx) {
            const Hx = this.inputs.attached.pointers;
            Hx && (Hx.angularSensibilityX = xx)
          }
          get angularSensibilityY() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.angularSensibilityY : 0
          }
          set angularSensibilityY(xx) {
            const Hx = this.inputs.attached.pointers;
            Hx && (Hx.angularSensibilityY = xx)
          }
          get pinchPrecision() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.pinchPrecision : 0
          }
          set pinchPrecision(xx) {
            const Hx = this.inputs.attached.pointers;
            Hx && (Hx.pinchPrecision = xx)
          }
          get pinchDeltaPercentage() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(xx) {
            const Hx = this.inputs.attached.pointers;
            Hx && (Hx.pinchDeltaPercentage = xx)
          }
          get useNaturalPinchZoom() {
            const xx = this.inputs.attached.pointers;
            return !!xx && xx.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(xx) {
            const Hx = this.inputs.attached.pointers;
            Hx && (Hx.useNaturalPinchZoom = xx)
          }
          get panningSensibility() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.panningSensibility : 0
          }
          set panningSensibility(xx) {
            const Hx = this.inputs.attached.pointers;
            Hx && (Hx.panningSensibility = xx)
          }
          get keysUp() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysUp : []
          }
          set keysUp(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysUp = xx)
          }
          get keysDown() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysDown : []
          }
          set keysDown(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysDown = xx)
          }
          get keysLeft() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysLeft : []
          }
          set keysLeft(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysLeft = xx)
          }
          get keysRight() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRight : []
          }
          set keysRight(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysRight = xx)
          }
          get wheelPrecision() {
            const xx = this.inputs.attached.mousewheel;
            return xx ? xx.wheelPrecision : 0
          }
          set wheelPrecision(xx) {
            const Hx = this.inputs.attached.mousewheel;
            Hx && (Hx.wheelPrecision = xx)
          }
          get zoomToMouseLocation() {
            const xx = this.inputs.attached.mousewheel;
            return !!xx && xx.zoomToMouseLocation
          }
          set zoomToMouseLocation(xx) {
            const Hx = this.inputs.attached.mousewheel;
            Hx && (Hx.zoomToMouseLocation = xx)
          }
          get wheelDeltaPercentage() {
            const xx = this.inputs.attached.mousewheel;
            return xx ? xx.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(xx) {
            const Hx = this.inputs.attached.mousewheel;
            Hx && (Hx.wheelDeltaPercentage = xx)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(xx) {
            this._useCtrlForPanningInternal = xx;
            const Hx = this.movement.input,
              Ox = Hx.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !xx && Ox ? Hx.inputMap.splice(Hx.inputMap.indexOf(Ox), 1) : xx && !Ox && Hx.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const rx = Hx.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !xx && rx ? Hx.inputMap.splice(Hx.inputMap.indexOf(rx), 1) : xx && !rx && Hx.addEntry({
              source: "pointer",
              button: 0,
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            })
          }
          get _panningMouseButton() {
            return this._panningMouseButtonInternal
          }
          set _panningMouseButton(xx) {
            this._panningMouseButtonInternal = xx;
            const Hx = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Hx && (Hx.button = xx)
          }
          get isInterpolating() {
            return this._isInterpolating
          }
          get bouncingBehavior() {
            return this._bouncingBehavior
          }
          get useBouncingBehavior() {
            return null != this._bouncingBehavior
          }
          set useBouncingBehavior(xx) {
            xx !== this.useBouncingBehavior && (xx ? (this._bouncingBehavior = new Nx, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(xx) {
            xx !== this.useFramingBehavior && (xx ? (this._framingBehavior = new Ax, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(xx) {
            xx !== this.useAutoRotationBehavior && (xx ? (this._autoRotationBehavior = new Xx, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(xx, Hx, Ox, Kx, Jx, tx) {
            var Sx;
            let Dx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(xx, cx.n.Zero(), tx, Dx), Sx = this, this.alpha = ((0, rx.k)(this, Zx), (0, rx.k)(this, gx, void 0)), this.beta = ((0, rx.k)(this, Cx), (0, rx.k)(this, kx, void 0)), this.radius = ((0, rx.k)(this, yx), (0, rx.k)(this, vx, void 0)), this.overrideCloneAlphaBetaRadius = ((0, rx.k)(this, xH), (0, rx.k)(this, HH, void 0)), this.Hi = ((0, rx.k)(this, OH), (0, rx.k)(this, rH, void 0)), this._targetHost = ((0, rx.k)(this, KH), (0, rx.k)(this, hH, void 0)), this._upToYMatrix = (0, rx.k)(this, cH), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, rx.k)(this, JH, null), this.upperAlphaLimit = ((0, rx.k)(this, tH), (0, rx.k)(this, SH, null)), this.lowerBetaLimit = ((0, rx.k)(this, DH), (0, rx.k)(this, oH, .01)), this.upperBetaLimit = ((0, rx.k)(this, iH), (0, rx.k)(this, XH, Math.PI - .01)), this.lowerRadiusLimit = ((0, rx.k)(this, IH), (0, rx.k)(this, jH, null)), this.upperRadiusLimit = ((0, rx.k)(this, NH), (0, rx.k)(this, AH, null)), this.lowerTargetYLimit = ((0, rx.k)(this, fH), (0, rx.k)(this, TH, -1 / 0)), this.inertialPanningX = ((0, rx.k)(this, aH), (0, rx.k)(this, PH, 0)), this.inertialPanningY = ((0, rx.k)(this, zH), (0, rx.k)(this, WH, 0)), this.pinchToPanMaxDistance = ((0, rx.k)(this, YH), (0, rx.k)(this, FH, 20)), this.panningDistanceLimit = ((0, rx.k)(this, uH), (0, rx.k)(this, dH, null)), this.panningOriginTarget = ((0, rx.k)(this, GH), (0, rx.k)(this, bH, cx.n.Zero())), this._panningInertia = ((0, rx.k)(this, MH), .9), this._inertia = .9, this.zoomOnFactor = (0, rx.k)(this, QH, 1), this.targetScreenOffset = ((0, rx.k)(this, mH), (0, rx.k)(this, sH, cx.m.Zero())), this.allowUpsideDown = ((0, rx.k)(this, nH), (0, rx.k)(this, lH, !0)), this.useInputToRestoreState = ((0, rx.k)(this, eH), (0, rx.k)(this, pH, !0)), this.restoreStateInterpolationFactor = ((0, rx.k)(this, EH), (0, rx.k)(this, RH, 0)), this._currentInterpolationFactor = ((0, rx.k)(this, UH), 0), this._viewMatrix = new cx.b, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new cx.n(1, 1, 0), this._transformedDirection = new cx.n, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new hx.c, this.checkCollisions = !1, this.collisionRadius = new cx.n(.5, .5, .5), this._previousPosition = cx.n.Zero(), this._collisionVelocity = cx.n.Zero(), this._newPosition = cx.n.Zero(), this._computationVector = cx.n.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new cx.n(NaN, NaN, NaN), this._goalTargetScreenOffset = new cx.m(NaN, NaN), this._onCollisionPositionChange = function(xx, Hx) {
              let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Ox ? (Sx.setPosition(Hx), Sx.hX && Sx.hX(Ox)) : Sx._previousPosition.xR(Sx._position);
              const rx = Math.cos(Sx.alpha),
                Kx = Math.sin(Sx.alpha),
                hx = Math.cos(Sx.beta);
              let cx = Math.sin(Sx.beta);
              0 === cx && (cx = 1e-4);
              const Jx = Sx._getTargetPosition();
              Sx._computationVector.BHx(Sx.radius * rx * cx, Sx.radius * hx, Sx.radius * Kx * cx), Jx.addToRef(Sx._computationVector, Sx._newPosition), Sx._position.xR(Sx._newPosition);
              let tx = Sx.upVector;
              Sx.allowUpsideDown && Sx.beta < 0 && (tx = tx.clone(), tx = tx.wi()), Sx._computeViewMatrix(Sx._position, Jx, tx), Sx._viewMatrix.addAtIndex(12, Sx.targetScreenOffset.x), Sx._viewMatrix.addAtIndex(13, Sx.targetScreenOffset.y), Sx._collisionTriggered = !1
            }, this.Hi = cx.n.Zero(), Jx && this.setTarget(Jx), this.alpha = Hx, this.beta = Ox, this.radius = Kx, this.getViewMatrix(), this.inputs = new sx(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new px(this.qL(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Hi = new cx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = cx.m.Zero()
          }
          _updateCache(xx) {
            xx || super._updateCache(), this._cache.Hi.xR(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.xR(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const xx = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? xx.addToRef(this._targetBoundingCenter, this.Hi) : this.Hi.xR(xx)
            }
            const xx = this._getLockedTargetPosition();
            return xx || this.Hi
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > ix.c && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              hx = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != hx ? this._currentInterpolationFactor = hx : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = Ex(xx, this._goalAlpha), this._goalBeta = Ex(Hx, this._goalBeta), this._goalRadius = Ex(Ox, this._goalRadius), this._goalTarget.set(Ex(rx.x, this._goalTarget.x), Ex(rx.y, this._goalTarget.y), Ex(rx.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(Ex(Kx.x, this._goalTargetScreenOffset.x), Ex(Kx.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, Jx.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, Jx.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, Jx.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, Jx.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Hi.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(xx, Hx) {
            let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const Kx = arguments;
            Hx = Px.h.BackCompatCameraNoPreventDefault(Kx), this._useCtrlForPanning = Ox, this._panningMouseButton = rx, "boolean" === typeof Kx[0] && (Kx.length > 1 && (this._useCtrlForPanning = Kx[1]), Kx.length > 2 && (this._panningMouseButton = Kx[2])), this.inputs.attachElement(Hx), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(xx, Hx, Ox) {
            const rx = this.invertRotation ? -1 : 1;
            let Kx = xx * this._calculateHandednessMultiplier();
            this.beta < 0 && (Kx *= -1), this.alpha += Kx * rx, this.beta += Hx * rx, this.radius -= Ox
          }
          _applyPanDelta(xx, Hx) {
            const Ox = cx.j.hj[0].BHx(xx, Hx, Hx);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), Ox.multiplyInPlace(this.panningAxis), cx.n.TransformNormalToRef(Ox, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const xx = this.upVector,
                Hx = cx.n.CrossToRef(this._transformedDirection, xx, this._transformedDirection);
              cx.n.CrossToRef(xx, Hx, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Hi);
                cx.n.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Hi.xR(this._transformedDirection)
              } else {
                if (this.parent) {
                  const xx = cx.j.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(xx), xx.transposeToRef(xx), cx.n.TransformCoordinatesToRef(this._transformedDirection, xx, this._transformedDirection)
                }
                this.Hi.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let xx = !1;
            this.movement.computeCurrentFrameDeltas();
            const Hx = this.movement.rotationDeltaCurrentFrame,
              Ox = this.movement.zoomDeltaCurrentFrame,
              rx = this.movement.panDeltaCurrentFrame;
            if (0 === Hx.x && 0 === Hx.y && 0 === Ox && 0 === rx.x && 0 === rx.y || (xx = !0, 0 === Hx.x && 0 === Hx.y && 0 === Ox || this._applyRotationAndZoomDelta(Hx.x, Hx.y, Ox), 0 === rx.x && 0 === rx.y || this._applyPanDelta(rx.x, rx.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), xx = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Hx = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Hx && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Hx && (this.inertialPanningY = 0), xx = !0
            }
            if (xx) this.stopInterpolation();
            else if (this._isInterpolating) {
              let xx = !1;
              const Hx = this._scene.rj().getDeltaTime() / 1e3,
                Ox = 1 - Math.pow(2, -Hx / this._currentInterpolationFactor),
                rx = Ex(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Hx = cx.j.hj[0].set(Ex(this._goalTarget.x, this.Hi.x), Ex(this._goalTarget.y, this.Hi.y), Ex(this._goalTarget.z, this.Hi.z));
                cx.n.LerpToRef(this.target, Hx, Ox, this.Hi), 10 * cx.n.Distance(this.target, Hx) / rx < ix.c ? (this._goalTarget.set(NaN, NaN, NaN), this.target.xR(Hx), this.setTarget(this.target, !1, !0, !0)) : xx = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Hx = cx.f.RotationAlphaBetaGammaToRef(Ex(this._goalAlpha, this.alpha), Ex(this._goalBeta, this.beta), 0, cx.j.Quaternion[0]),
                  rx = cx.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, cx.j.Quaternion[1]),
                  Kx = cx.f.SlerpToRef(rx, Hx, Ox, cx.j.Quaternion[2]);
                Kx.normalize();
                const hx = Kx.toAlphaBetaGammaToRef(cx.j.hj[0]);
                if (this.alpha = hx.x, this.beta = hx.y, Kx.isApprox(Hx, ix.c / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const xx = Hx.toAlphaBetaGammaToRef(cx.j.hj[0]);
                  this.alpha = xx.x, this.beta = xx.y
                } else xx = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (rx - this.radius) * Ox, Math.abs(rx / this.radius - 1) < ix.c ? (this._goalRadius = NaN, this.radius = rx) : xx = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Hx = cx.j.Vector2[0].set(Ex(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), Ex(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                cx.m.LerpToRef(this.targetScreenOffset, Hx, Ox, this.targetScreenOffset), cx.m.Distance(this.targetScreenOffset, Hx) < ix.c ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.xR(Hx)) : xx = !0
              }
              this._isInterpolating = xx
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || cx.n.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const xx = this.alpha;
            var Hx, Ox;
            this.alpha = function(xx) {
              let Hx = Math.PI / 2;
              return 0 === xx.x && 0 === xx.z || (Hx = Math.acos(xx.x / Math.sqrt(Math.pow(xx.x, 2) + Math.pow(xx.z, 2)))), xx.z < 0 && (Hx = 2 * Math.PI - Hx), Hx
            }(this._computationVector), this.beta = (Hx = this._computationVector.y, Ox = this.radius, Math.acos(Hx / Ox));
            const rx = Math.round((xx - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * rx * Math.PI, this._checkLimits()
          }
          setPosition(xx) {
            this._position.equals(xx) || (this._position.xR(xx), this.rebuildAnglesAndRadius())
          }
          setTarget(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (rx = this.overrideCloneAlphaBetaRadius ?? rx, xx.computeWorldMatrix) Hx && xx.Kw ? this._targetBoundingCenter = xx.Kw().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, xx.computeWorldMatrix(), this._targetHost = xx, this.Hi = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Hx = xx,
                rx = this._getTargetPosition();
              if (rx && !Ox && rx.equals(Hx)) return;
              this._targetHost = null, this.Hi = Hx, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            rx || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const xx = Math.cos(this.alpha),
              Hx = Math.sin(this.alpha),
              Ox = Math.cos(this.beta);
            let rx = Math.sin(this.beta);
            0 === rx && (rx = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const Kx = this._getTargetPosition();
            if (this._computationVector.BHx(this.radius * xx * rx, this.radius * Ox, this.radius * Hx * rx), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || cx.n.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), Kx.addToRef(this._computationVector, this._newPosition), this.qL().collisionsEnabled && this.checkCollisions) {
              const xx = this.qL().collisionCoordinator;
              this._collider || (this._collider = xx.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, xx.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.xR(this._newPosition);
              let xx = this.upVector;
              this.allowUpsideDown && rx < 0 && (xx = xx.wi()), this._computeViewMatrix(this._position, Kx, xx), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.xR(Kx), this._viewMatrix
          }
          zoomOn(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            xx = xx || this.qL().meshes;
            const Ox = Sx.c.MinMax(xx);
            let rx = this._calculateLowerRadiusFromModelBoundingSphere(Ox.min, Ox.max);
            if (rx = Math.max(Math.min(rx, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = rx * this.zoomOnFactor, this.mode === fx.d.ORTHOGRAPHIC_CAMERA) {
              const xx = this.qL().rj().getAspectRatio(this),
                Hx = rx * this.zoomOnFactor / 2;
              this.orthoLeft = -Hx * xx, this.orthoRight = Hx * xx, this.orthoBottom = -Hx, this.orthoTop = Hx
            }
            this.focusOn({
              min: Ox.min,
              max: Ox.max,
              distance: rx
            }, Hx)
          }
          focusOn(xx) {
            let Hx, Ox, rx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === xx.min) {
              const rx = xx || this.qL().meshes;
              Hx = Sx.c.MinMax(rx), Ox = cx.n.Distance(Hx.min, Hx.max)
            } else {
              Hx = xx, Ox = xx.distance
            }
            this.Hi = Sx.c.Center(Hx), rx || (this.maxZ = 2 * Ox)
          }
          createRigCamera(Hx, Ox) {
            let rx = 0;
            switch (this.cameraRigMode) {
              case fx.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case fx.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case fx.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case fx.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case fx.d.RIG_MODE_VR:
                rx = this._cameraRigParams.stereoHalfAngle * (0 === Ox ? 1 : -1);
                break;
              case fx.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                rx = this._cameraRigParams.stereoHalfAngle * (0 === Ox ? -1 : 1)
            }
            const Kx = new xx(Hx, this.alpha + rx, this.beta, this.radius, this.Hi, this.qL());
            return Kx._cameraRigParams = {}, Kx.isRigCamera = !0, Kx.rigParent = this, Kx.upVector = this.upVector, Kx.mode = this.mode, Kx.orthoLeft = this.orthoLeft, Kx.orthoRight = this.orthoRight, Kx.orthoBottom = this.orthoBottom, Kx.orthoTop = this.orthoTop, Kx
          }
          _updateRigCameras() {
            const xx = this._rigCameras[0],
              Hx = this._rigCameras[1];
            switch (xx.beta = Hx.beta = this.beta, this.cameraRigMode) {
              case fx.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case fx.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case fx.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case fx.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case fx.d.RIG_MODE_VR:
                xx.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Hx.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case fx.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                xx.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Hx.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(xx, Hx) {
            let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const rx = cx.n.Distance(xx, Hx),
              Kx = this.qL().rj().getAspectRatio(this),
              hx = Math.tan(this.fov / 2),
              Jx = hx * Kx,
              tx = .5 * rx * Ox,
              Sx = tx * Math.sqrt(1 + 1 / (Jx * Jx)),
              Dx = tx * Math.sqrt(1 + 1 / (hx * hx));
            return Math.max(Sx, Dx)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Bx[Symbol.metadata] ?? null) : void 0;
          Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], tx = [(0, Kx.L)()], Dx = [(0, Kx.L)()], ox = [(0, Kx.J)("target")], Ix = [(0, Kx.B)("targetHost")], jx = [(0, Kx.L)()], ax = [(0, Kx.L)()], zx = [(0, Kx.L)()], Wx = [(0, Kx.L)()], Yx = [(0, Kx.L)()], Fx = [(0, Kx.L)()], ux = [(0, Kx.L)()], dx = [(0, Kx.L)()], Gx = [(0, Kx.L)()], bx = [(0, Kx.L)()], Mx = [(0, Kx.L)()], Qx = [(0, Kx.L)()], mx = [(0, Kx.L)()], nx = [(0, Kx.L)()], lx = [(0, Kx.J)()], ex = [(0, Kx.L)()], Rx = [(0, Kx.L)()], Ux = [(0, Kx.L)()], qx = [(0, Kx.H)()], Lx = [(0, Kx.L)()], Vx = [(0, Kx.L)()], wx = [(0, Kx.L)()], (0, rx.h)(xx, null, jx, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialAlphaOffset" in xx,
              get: xx => xx.inertialAlphaOffset
            },
            metadata: hx
          }, null, Zx), (0, rx.h)(xx, null, ax, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialBetaOffset" in xx,
              get: xx => xx.inertialBetaOffset
            },
            metadata: hx
          }, null, Zx), (0, rx.h)(xx, null, zx, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialRadiusOffset" in xx,
              get: xx => xx.inertialRadiusOffset
            },
            metadata: hx
          }, null, Zx), (0, rx.h)(xx, null, ex, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: xx => "panningInertia" in xx,
              get: xx => xx.panningInertia
            },
            metadata: hx
          }, null, Zx), (0, rx.h)(xx, null, Rx, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: xx => "zoomToMouseLocation" in xx,
              get: xx => xx.zoomToMouseLocation
            },
            metadata: hx
          }, null, Zx), (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "alpha" in xx,
              get: xx => xx.alpha,
              set: (xx, Hx) => {
                xx.alpha = Hx
              }
            },
            metadata: hx
          }, gx, Cx), (0, rx.h)(null, null, Ox, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: xx => "beta" in xx,
              get: xx => xx.beta,
              set: (xx, Hx) => {
                xx.beta = Hx
              }
            },
            metadata: hx
          }, kx, yx), (0, rx.h)(null, null, tx, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: xx => "radius" in xx,
              get: xx => xx.radius,
              set: (xx, Hx) => {
                xx.radius = Hx
              }
            },
            metadata: hx
          }, vx, xH), (0, rx.h)(null, null, Dx, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: xx => "overrideCloneAlphaBetaRadius" in xx,
              get: xx => xx.overrideCloneAlphaBetaRadius,
              set: (xx, Hx) => {
                xx.overrideCloneAlphaBetaRadius = Hx
              }
            },
            metadata: hx
          }, HH, OH), (0, rx.h)(null, null, ox, {
            kind: "field",
            name: "Hi",
            static: !1,
            private: !1,
            access: {
              has: xx => "Hi" in xx,
              get: xx => xx.Hi,
              set: (xx, Hx) => {
                xx.Hi = Hx
              }
            },
            metadata: hx
          }, rH, KH), (0, rx.h)(null, null, Ix, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: xx => "_targetHost" in xx,
              get: xx => xx._targetHost,
              set: (xx, Hx) => {
                xx._targetHost = Hx
              }
            },
            metadata: hx
          }, hH, cH), (0, rx.h)(null, null, Wx, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "lowerAlphaLimit" in xx,
              get: xx => xx.lowerAlphaLimit,
              set: (xx, Hx) => {
                xx.lowerAlphaLimit = Hx
              }
            },
            metadata: hx
          }, JH, tH), (0, rx.h)(null, null, Yx, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "upperAlphaLimit" in xx,
              get: xx => xx.upperAlphaLimit,
              set: (xx, Hx) => {
                xx.upperAlphaLimit = Hx
              }
            },
            metadata: hx
          }, SH, DH), (0, rx.h)(null, null, Fx, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "lowerBetaLimit" in xx,
              get: xx => xx.lowerBetaLimit,
              set: (xx, Hx) => {
                xx.lowerBetaLimit = Hx
              }
            },
            metadata: hx
          }, oH, iH), (0, rx.h)(null, null, ux, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "upperBetaLimit" in xx,
              get: xx => xx.upperBetaLimit,
              set: (xx, Hx) => {
                xx.upperBetaLimit = Hx
              }
            },
            metadata: hx
          }, XH, IH), (0, rx.h)(null, null, dx, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "lowerRadiusLimit" in xx,
              get: xx => xx.lowerRadiusLimit,
              set: (xx, Hx) => {
                xx.lowerRadiusLimit = Hx
              }
            },
            metadata: hx
          }, jH, NH), (0, rx.h)(null, null, Gx, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "upperRadiusLimit" in xx,
              get: xx => xx.upperRadiusLimit,
              set: (xx, Hx) => {
                xx.upperRadiusLimit = Hx
              }
            },
            metadata: hx
          }, AH, fH), (0, rx.h)(null, null, bx, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "lowerTargetYLimit" in xx,
              get: xx => xx.lowerTargetYLimit,
              set: (xx, Hx) => {
                xx.lowerTargetYLimit = Hx
              }
            },
            metadata: hx
          }, TH, aH), (0, rx.h)(null, null, Mx, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialPanningX" in xx,
              get: xx => xx.inertialPanningX,
              set: (xx, Hx) => {
                xx.inertialPanningX = Hx
              }
            },
            metadata: hx
          }, PH, zH), (0, rx.h)(null, null, Qx, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialPanningY" in xx,
              get: xx => xx.inertialPanningY,
              set: (xx, Hx) => {
                xx.inertialPanningY = Hx
              }
            },
            metadata: hx
          }, WH, YH), (0, rx.h)(null, null, mx, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: xx => "pinchToPanMaxDistance" in xx,
              get: xx => xx.pinchToPanMaxDistance,
              set: (xx, Hx) => {
                xx.pinchToPanMaxDistance = Hx
              }
            },
            metadata: hx
          }, FH, uH), (0, rx.h)(null, null, nx, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "panningDistanceLimit" in xx,
              get: xx => xx.panningDistanceLimit,
              set: (xx, Hx) => {
                xx.panningDistanceLimit = Hx
              }
            },
            metadata: hx
          }, dH, GH), (0, rx.h)(null, null, lx, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: xx => "panningOriginTarget" in xx,
              get: xx => xx.panningOriginTarget,
              set: (xx, Hx) => {
                xx.panningOriginTarget = Hx
              }
            },
            metadata: hx
          }, bH, MH), (0, rx.h)(null, null, Ux, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: xx => "zoomOnFactor" in xx,
              get: xx => xx.zoomOnFactor,
              set: (xx, Hx) => {
                xx.zoomOnFactor = Hx
              }
            },
            metadata: hx
          }, QH, mH), (0, rx.h)(null, null, qx, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "targetScreenOffset" in xx,
              get: xx => xx.targetScreenOffset,
              set: (xx, Hx) => {
                xx.targetScreenOffset = Hx
              }
            },
            metadata: hx
          }, sH, nH), (0, rx.h)(null, null, Lx, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: xx => "allowUpsideDown" in xx,
              get: xx => xx.allowUpsideDown,
              set: (xx, Hx) => {
                xx.allowUpsideDown = Hx
              }
            },
            metadata: hx
          }, lH, eH), (0, rx.h)(null, null, Vx, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: xx => "useInputToRestoreState" in xx,
              get: xx => xx.useInputToRestoreState,
              set: (xx, Hx) => {
                xx.useInputToRestoreState = Hx
              }
            },
            metadata: hx
          }, pH, EH), (0, rx.h)(null, null, wx, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: xx => "restoreStateInterpolationFactor" in xx,
              get: xx => xx.restoreStateInterpolationFactor,
              set: (xx, Hx) => {
                xx.restoreStateInterpolationFactor = Hx
              }
            },
            metadata: hx
          }, RH, UH), hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: hx
          })
        })(), xx
      })(),
      Ux = !1;
    Ux || (Ux = !0, tx.c.AddNodeConstructor("ArcRotateCamera", ((xx, Hx) => () => new Rx(xx, 0, 0, 1, cx.n.Zero(), Hx))), (0, nx.f)("BABYLON.ArcRotateCamera", Rx))
  },
  43009: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.c
    });
    var rx = Ox(43011);
    (0, rx.g)()
  },
  43011: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      g: () => ix
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(39428),
      cx = Ox(39555),
      Jx = Ox(43013),
      tx = Ox(42989),
      Sx = Ox(39478);
    let Dx = (() => {
        var xx;
        let Hx, Ox, tx = Jx.e,
          Sx = [],
          Dx = [],
          ox = [],
          ix = [];
        return xx = class extends tx {
          constructor(xx, Hx, Ox, Kx) {
            super(xx, Ox, Kx), this.groundColor = (0, rx.k)(this, Sx, new cx.e(0, 0, 0)), this.direction = ((0, rx.k)(this, Dx), (0, rx.k)(this, ox, void 0)), (0, rx.k)(this, ix), this.direction = Hx || hx.n.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(xx) {
            return this.direction = hx.n.Normalize(xx.subtract(hx.n.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(xx, Hx) {
            const Ox = hx.n.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", Ox.x, Ox.y, Ox.z, 0, Hx), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Hx), this
          }
          transferToNodeMaterialEffect(xx, Hx) {
            const Ox = hx.n.Normalize(this.direction);
            return xx.setFloat3(Hx, Ox.x, Ox.y, Ox.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = hx.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Jx.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(xx, Hx) {
            xx["HEMILIGHT" + Hx] = !0
          }
        }, (() => {
          const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(tx[Symbol.metadata] ?? null) : void 0;
          Hx = [(0, Kx.p)()], Ox = [(0, Kx.J)()], (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "groundColor" in xx,
              get: xx => xx.groundColor,
              set: (xx, Hx) => {
                xx.groundColor = Hx
              }
            },
            metadata: hx
          }, Sx, Dx), (0, rx.h)(null, null, Ox, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: xx => "direction" in xx,
              get: xx => xx.direction,
              set: (xx, Hx) => {
                xx.direction = Hx
              }
            },
            metadata: hx
          }, ox, ix), hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: hx
          })
        })(), xx
      })(),
      ox = !1;

    function ix() {
      ox || (ox = !0, tx.c.AddNodeConstructor("Light_Type_3", ((xx, Hx) => () => new Dx(xx, hx.n.Zero(), Hx))), (0, Sx.f)("BABYLON.HemisphericLight", Dx))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);