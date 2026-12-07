export const id = 328;
export const ids = [328];
export const modules = {
  45161: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ox
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(40693),
      bx = gx(40666),
      Fx = gx(40700),
      fx = gx(44328),
      zx = gx(44508),
      kx = gx(44288),
      sx = gx(44025),
      ax = gx(40670);
    class wx {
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
        const px = this._attachedCamera.pG();
        this._onPrePointerObservableObserver = px.onPrePointerObservable.add((xx => {
          xx.type !== kx.e.POINTERDOWN ? xx.type === kx.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = xx.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const xx = sx.d.Now;
          let px = 0;
          null != this._lastFrameTime && (px = xx - this._lastFrameTime), this._lastFrameTime = xx, this._applyUserInteraction();
          const gx = xx - this._lastInteractionTime - this._idleRotationWaitTime,
            Zx = Math.max(Math.min(gx / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * Zx, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (px / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const xx = this._attachedCamera.pG();
        this._onPrePointerObservableObserver && xx.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(xx) {
        this._lastInteractionTime = xx ?? sx.d.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < ax.e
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
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = sx.d.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    gx(45170);
    class Nx {
      constructor() {
        this._easingMode = Nx.EASINGMODE_EASEIN
      }
      setEasingMode(xx) {
        const px = Math.min(Math.max(xx, 0), 2);
        this._easingMode = px
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(xx) {
        throw new Error("You must implement this method")
      }
      ease(xx) {
        switch (this._easingMode) {
          case Nx.EASINGMODE_EASEIN:
            return this.easeInCore(xx);
          case Nx.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - xx)
        }
        return xx >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - xx))) + .5 : .5 * this.easeInCore(2 * xx)
      }
    }
    Nx.EASINGMODE_EASEIN = 0, Nx.EASINGMODE_EASEOUT = 1, Nx.EASINGMODE_EASEINOUT = 2;
    var lx = gx(45174);
    class Ix {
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
        const px = this._attachedCamera;
        px && (xx ? this._onMeshTargetChangedObserver = px.onMeshTargetChangedObservable.add((xx => {
          if (xx && (xx.computeWorldMatrix(!0), xx.Wm)) {
            const px = xx.Wm().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * px, this.upperRadiusTransitionRange = .05 * px
          }
        })) : this._onMeshTargetChangedObserver && px.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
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
        this._radiusBounceTransition || (Ix.EasingFunction.setEasingMode(Ix.EasingMode), this._radiusBounceTransition = lx.c.CreateAnimation("radius", lx.c.ANIMATIONTYPE_FLOAT, 60, Ix.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const px = lx.c.TransitionTo("radius", this._attachedCamera.radius + xx, this._attachedCamera, this._attachedCamera.pG(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        px && this._animatables.push(px)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    Ix.EasingFunction = new class extends Nx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = xx
      }
      easeInCore(xx) {
        const px = Math.max(0, this.amplitude);
        return Math.pow(xx, 3) - xx * px * Math.sin(3.141592653589793 * xx)
      }
    }(.3), Ix.EasingMode = Nx.EASINGMODE_EASEOUT;
    class cx {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Ux.d, this._mode = cx.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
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
        const px = this._attachedCamera.pG();
        cx.EasingFunction.setEasingMode(cx.EasingMode), this._onPrePointerObservableObserver = px.onPrePointerObservable.add((xx => {
          xx.type !== kx.e.POINTERDOWN ? xx.type === kx.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = xx.onMeshTargetChangedObservable.add((xx => {
          xx && xx.Wm && this.zoomOnMesh(xx, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = xx.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const xx = this._attachedCamera.pG();
        this._onPrePointerObservableObserver && xx.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        xx.computeWorldMatrix(!0);
        const Zx = xx.Wm().boundingBox;
        this.zoomOnBoundingInfo(Zx.minimumWorld, Zx.maximumWorld, px, gx)
      }
      zoomOnMeshHierarchy(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        xx.computeWorldMatrix(!0);
        const Zx = xx.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(Zx.min, Zx.max, px, gx)
      }
      zoomOnMeshesHierarchy(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Zx = new bx.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Px = new bx.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let Ux = 0; Ux < xx.length; Ux++) {
          const px = xx[Ux].getHierarchyBoundingVectors(!0);
          bx.o.CheckExtends(px.min, Zx, Px), bx.o.CheckExtends(px.max, Zx, Px)
        }
        this.zoomOnBoundingInfo(Zx, Px, px, gx)
      }
      zoomOnBoundingInfo(xx, px) {
        let gx, Zx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const Ux = xx.y,
          Fx = Ux + (px.y - Ux) * this._positionScale,
          fx = px.subtract(xx).scale(.5);
        if (!isFinite(Fx)) return !1;
        if (Zx) gx = new bx.o(0, Fx, 0);
        else {
          const px = xx.add(fx);
          gx = new bx.o(px.x, Fx, px.z)
        }
        this._vectorTransition || (this._vectorTransition = lx.c.CreateAnimation("target", lx.c.ANIMATIONTYPE_VECTOR3, 60, cx.EasingFunction)), this._betaIsAnimating = !0;
        let zx = lx.c.TransitionTo("target", gx, this._attachedCamera, this._attachedCamera.pG(), 60, this._vectorTransition, this._framingTime);
        zx && this._animatables.push(zx);
        let kx = 0;
        if (this._mode === cx.FitFrustumSidesMode) {
          const gx = this._calculateLowerRadiusFromModelBoundingSphere(xx, px);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = fx.length() + this._attachedCamera.minZ), kx = gx
        } else this._mode === cx.IgnoreBoundsSizeMode && (kx = this._calculateLowerRadiusFromModelBoundingSphere(xx, px), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const gx = px.subtract(xx).length();
          this._attachedCamera.panningSensibility = 5e3 / gx, this._attachedCamera.wheelPrecision = 100 / kx
        }
        return this._radiusTransition || (this._radiusTransition = lx.c.CreateAnimation("radius", lx.c.ANIMATIONTYPE_FLOAT, 60, cx.EasingFunction)), zx = lx.c.TransitionTo("radius", kx, this._attachedCamera, this._attachedCamera.pG(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), Px && Px(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), zx && this._animatables.push(zx), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(xx, px) {
        const gx = this._attachedCamera;
        if (!gx) return 0;
        let Zx = gx._calculateLowerRadiusFromModelBoundingSphere(xx, px, this._radiusScale);
        return gx.lowerRadiusLimit && this._mode === cx.IgnoreBoundsSizeMode && (Zx = Zx < gx.lowerRadiusLimit ? gx.lowerRadiusLimit : Zx), gx.upperRadiusLimit && (Zx = Zx > gx.upperRadiusLimit ? gx.upperRadiusLimit : Zx), Zx
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const xx = sx.d.Now - this._lastInteractionTime,
          px = .5 * Math.PI - this._defaultElevation,
          gx = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > gx && xx >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = lx.c.CreateAnimation("beta", lx.c.ANIMATIONTYPE_FLOAT, 60, cx.EasingFunction));
          const xx = lx.c.TransitionTo("beta", px, this._attachedCamera, this._attachedCamera.pG(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          xx && this._animatables.push(xx)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = sx.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    cx.EasingFunction = new class extends Nx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = xx
      }
      easeInCore(xx) {
        return this.exponent <= 0 ? xx : (Math.exp(this.exponent * xx) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, cx.EasingMode = Nx.EASINGMODE_EASEINOUT, cx.IgnoreBoundsSizeMode = 0, cx.FitFrustumSidesMode = 1;
    var vx = gx(44319),
      dx = gx(44314),
      Yx = gx(44347),
      qx = gx(44214);
    let hx = (() => {
        var xx;
        let px, gx = [],
          Ux = [];
        return xx = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, Zx.l)(this, gx, [0, 1, 2]), this._pointerInput = (0, Zx.l)(this, Ux)
          }
          attachControl(xx) {
            xx = qx.e.BackCompatCameraNoPreventDefault(arguments);
            const px = this.camera.uN(),
              gx = px.getInputElement();
            let Zx = 0,
              Px = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Ux => {
              const bx = Ux.event,
                Fx = "touch" === bx.pointerType;
              if (Ux.type !== kx.e.POINTERMOVE && -1 === this.buttons.indexOf(bx.button)) return;
              const fx = bx.target;
              if (this._altKey = bx.altKey, this._ctrlKey = bx.ctrlKey, this._metaKey = bx.metaKey, this._shiftKey = bx.shiftKey, this._buttonsPressed = bx.buttons, px.isPointerLock) {
                const xx = bx.movementX,
                  px = bx.movementY;
                this.onTouch(null, xx, px), this._pointA = null, this._pointB = null
              } else {
                if (Ux.type !== kx.e.POINTERDOWN && Ux.type !== kx.e.POINTERDOUBLETAP && Fx && this._pointA?.pointerId !== bx.pointerId && this._pointB?.pointerId !== bx.pointerId) return;
                if (Ux.type !== kx.e.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Fx)
                  if (Ux.type === kx.e.POINTERDOUBLETAP) this.onDoubleTap(bx.pointerType, bx);
                  else if (Ux.type !== kx.e.POINTERUP || this._currentMousePointerIdDown !== bx.pointerId && !Fx) {
                  if (Ux.type === kx.e.POINTERMOVE)
                    if (xx || bx.preventDefault(), this._pointA && null === this._pointB) {
                      const xx = bx.clientX - this._pointA.x,
                        px = bx.clientY - this._pointA.y;
                      this._pointA.x = bx.clientX, this._pointA.y = bx.clientY, this.onTouch(this._pointA, xx, px)
                    } else if (this._pointA && this._pointB) {
                    const xx = this._pointA.pointerId === bx.pointerId ? this._pointA : this._pointB;
                    xx.x = bx.clientX, xx.y = bx.clientY;
                    const px = this._pointA.x - this._pointB.x,
                      gx = this._pointA.y - this._pointB.y,
                      Fx = px * px + gx * gx,
                      fx = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: bx.pointerId,
                        type: Ux.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, Zx, Fx, Px, fx), Px = fx, Zx = Fx
                  }
                } else {
                  try {
                    fx?.releasePointerCapture(bx.pointerId)
                  } catch (zx) {}
                  Fx || (this._pointB = null), px._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == bx.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == bx.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== Zx || Px) && (this.onMultiTouch(this._pointA, this._pointB, Zx, 0, Px, null), Zx = 0, Px = null), this._currentMousePointerIdDown = -1, this.onButtonUp(bx), xx || bx.preventDefault()
                } else {
                  try {
                    fx?.setPointerCapture(bx.pointerId)
                  } catch (zx) {}
                  if (null === this._pointA) this._pointA = {
                    x: bx.clientX,
                    y: bx.clientY,
                    pointerId: bx.pointerId,
                    type: bx.pointerType,
                    button: bx.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: bx.clientX,
                      y: bx.clientY,
                      pointerId: bx.pointerId,
                      type: bx.pointerType,
                      button: bx.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || Fx || (this._currentMousePointerIdDown = bx.pointerId), this.onButtonDown(bx), xx || (bx.preventDefault(), gx && gx.focus())
                }
              }
            }, this._observer = this.camera.pG()._inputManager._addCameraPointerObserver(this._pointerInput, kx.e.POINTERDOWN | kx.e.POINTERUP | kx.e.POINTERMOVE | kx.e.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, Zx = 0, Px = null, this.onLostFocus()
            }, this._contextMenuBind = xx => this.onContextMenu(xx), gx && gx.addEventListener("contextmenu", this._contextMenuBind, !1);
            const Ux = this.camera.pG().uN().getHostWindow();
            Ux && qx.e.RegisterTopRootEvents(Ux, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const xx = this.camera.pG().uN().getHostWindow();
              xx && qx.e.UnregisterTopRootEvents(xx, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.pG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const xx = this.camera.pG().uN().getInputElement();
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
          onDoubleTap(xx, px) {}
          onTouch(xx, px, gx) {}
          onMultiTouch(xx, px, gx, Zx, Px, Ux) {}
          onContextMenu(xx) {
            xx.preventDefault()
          }
          onButtonDown(xx) {}
          onButtonUp(xx) {}
          onLostFocus() {}
        }, (() => {
          const bx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          px = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: xx => "buttons" in xx,
              get: xx => xx.buttons,
              set: (xx, px) => {
                xx.buttons = px
              }
            },
            metadata: bx
          }, gx, Ux), bx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bx
          })
        })(), xx
      })(),
      nx = (() => {
        var xx;
        let px, gx, Ux, bx = hx,
          Fx = [],
          fx = [],
          zx = [],
          kx = [],
          sx = [],
          ax = [];
        return xx = class extends bx {
          constructor() {
            super(...arguments), this.pinchZoom = (0, Zx.l)(this, Fx, !0), this.multiTouchPanning = ((0, Zx.l)(this, fx), (0, Zx.l)(this, zx, !0)), this.multiTouchPanAndZoom = ((0, Zx.l)(this, kx), (0, Zx.l)(this, sx, !0)), this._isPinching = ((0, Zx.l)(this, ax), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(xx, px) {}
          _computeMultiTouchPanning(xx, px) {}
          onMultiTouch(xx, px, gx, Zx, Px, Ux) {
            0 === gx && null === Px || 0 === Zx && null === Ux || (this.multiTouchPanAndZoom ? (this._computePinchZoom(gx, Zx), this._computeMultiTouchPanning(Px, Ux)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(gx, Zx), this._isPinching = !0) : this._computeMultiTouchPanning(Px, Ux)) : this.multiTouchPanning ? this._computeMultiTouchPanning(Px, Ux) : this.pinchZoom && this._computePinchZoom(gx, Zx))
          }
          onButtonUp(xx) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const wx = "function" === typeof Symbol && Symbol.metadata ? Object.create(bx[Symbol.metadata] ?? null) : void 0;
          px = [(0, Px.L)()], gx = [(0, Px.L)()], Ux = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: xx => "pinchZoom" in xx,
              get: xx => xx.pinchZoom,
              set: (xx, px) => {
                xx.pinchZoom = px
              }
            },
            metadata: wx
          }, Fx, fx), (0, Zx.h)(null, null, gx, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: xx => "multiTouchPanning" in xx,
              get: xx => xx.multiTouchPanning,
              set: (xx, px) => {
                xx.multiTouchPanning = px
              }
            },
            metadata: wx
          }, zx, kx), (0, Zx.h)(null, null, Ux, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: xx => "multiTouchPanAndZoom" in xx,
              get: xx => xx.multiTouchPanAndZoom,
              set: (xx, px) => {
                xx.multiTouchPanAndZoom = px
              }
            },
            metadata: wx
          }, sx, ax), wx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: wx
          })
        })(), xx
      })(),
      ox = (() => {
        var xx;
        let px, gx, Ux, bx, Fx, fx, zx, kx = nx,
          sx = [],
          ax = [],
          wx = [],
          Nx = [],
          lx = [],
          Ix = [],
          cx = [],
          vx = [],
          dx = [],
          Yx = [],
          qx = [],
          hx = [],
          ox = [],
          Lx = [];
        return xx = class extends kx {
          constructor() {
            super(...arguments), this.buttons = (0, Zx.l)(this, sx, [0, 1, 2]), this.angularSensibilityX = ((0, Zx.l)(this, ax), (0, Zx.l)(this, wx, 1e3)), this.angularSensibilityY = ((0, Zx.l)(this, Nx), (0, Zx.l)(this, lx, 1e3)), this.pinchPrecision = ((0, Zx.l)(this, Ix), (0, Zx.l)(this, cx, 12)), this.pinchDeltaPercentage = ((0, Zx.l)(this, vx), (0, Zx.l)(this, dx, 0)), this.useNaturalPinchZoom = ((0, Zx.l)(this, Yx), (0, Zx.l)(this, qx, !1)), this.panningSensibility = ((0, Zx.l)(this, hx), (0, Zx.l)(this, ox, 1e3)), this.pinchInwards = ((0, Zx.l)(this, Lx), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(xx, px) {
            if (xx && px) {
              const gx = px.x - xx.x,
                Zx = px.y - xx.y,
                Px = this.camera.movement.input.getEntry("pointer", "pan"),
                Ux = Px?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== Ux && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -gx * Ux, this.camera.movement.panAccumulatedPixels.y += Zx * Ux)
            }
          }
          _computePinchZoom(px, gx) {
            const Zx = this.camera.radius || xx.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = Zx * Math.sqrt(px) / Math.sqrt(gx);
            else if (this.pinchDeltaPercentage) {
              const xx = .001 * (gx - px) * Zx * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += xx
            } else {
              const xx = (gx - px) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += xx
            }
          }
          onTouch(xx, px, gx) {
            const Zx = this._activeEntry ?? (this.camera.uN().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (Zx)
              if ("pan" === Zx.interaction) {
                const xx = Zx.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== xx && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -px * xx, this.camera.movement.panAccumulatedPixels.y += gx * xx)
              } else if ("rotate" === Zx.interaction) {
              const xx = Zx.Ixx ?? Zx.sensitivity ?? 1 / this.angularSensibilityX,
                Px = Zx.cxx ?? Zx.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -px * xx, this.camera.movement.rotationAccumulatedPixels.y += -gx * Px
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(xx, px, gx, Zx, Px, Ux) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(Zx) - Math.sqrt(gx)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(xx, px, gx, Zx, Px, Ux)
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
          const nx = "function" === typeof Symbol && Symbol.metadata ? Object.create(kx[Symbol.metadata] ?? null) : void 0;
          px = [(0, Px.L)()], gx = [(0, Px.L)()], Ux = [(0, Px.L)()], bx = [(0, Px.L)()], Fx = [(0, Px.L)()], fx = [(0, Px.L)()], zx = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: xx => "buttons" in xx,
              get: xx => xx.buttons,
              set: (xx, px) => {
                xx.buttons = px
              }
            },
            metadata: nx
          }, sx, ax), (0, Zx.h)(null, null, gx, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: xx => "angularSensibilityX" in xx,
              get: xx => xx.angularSensibilityX,
              set: (xx, px) => {
                xx.angularSensibilityX = px
              }
            },
            metadata: nx
          }, wx, Nx), (0, Zx.h)(null, null, Ux, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: xx => "angularSensibilityY" in xx,
              get: xx => xx.angularSensibilityY,
              set: (xx, px) => {
                xx.angularSensibilityY = px
              }
            },
            metadata: nx
          }, lx, Ix), (0, Zx.h)(null, null, bx, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: xx => "pinchPrecision" in xx,
              get: xx => xx.pinchPrecision,
              set: (xx, px) => {
                xx.pinchPrecision = px
              }
            },
            metadata: nx
          }, cx, vx), (0, Zx.h)(null, null, Fx, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: xx => "pinchDeltaPercentage" in xx,
              get: xx => xx.pinchDeltaPercentage,
              set: (xx, px) => {
                xx.pinchDeltaPercentage = px
              }
            },
            metadata: nx
          }, dx, Yx), (0, Zx.h)(null, null, fx, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: xx => "useNaturalPinchZoom" in xx,
              get: xx => xx.useNaturalPinchZoom,
              set: (xx, px) => {
                xx.useNaturalPinchZoom = px
              }
            },
            metadata: nx
          }, qx, hx), (0, Zx.h)(null, null, zx, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: xx => "panningSensibility" in xx,
              get: xx => xx.panningSensibility,
              set: (xx, px) => {
                xx.panningSensibility = px
              }
            },
            metadata: nx
          }, ox, Lx), nx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nx
          })
        })(), xx.MinimumRadiusForPinch = .001, xx
      })();
    Yx.d.ArcRotateCameraPointersInput = ox;
    var Lx = gx(44295);
    let Tx = (() => {
      var xx;
      let px, gx, Ux, Fx, fx, zx, kx, sx, ax, wx, Nx, lx = [],
        Ix = [],
        cx = [],
        vx = [],
        dx = [],
        Yx = [],
        hx = [],
        nx = [],
        ox = [],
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
        Wx = [];
      return xx = class {
        constructor() {
          this.camera = (0, Zx.l)(this, lx), this.keysUp = (0, Zx.l)(this, Ix, [38]), this.keysDown = ((0, Zx.l)(this, cx), (0, Zx.l)(this, vx, [40])), this.keysLeft = ((0, Zx.l)(this, dx), (0, Zx.l)(this, Yx, [37])), this.keysRight = ((0, Zx.l)(this, hx), (0, Zx.l)(this, nx, [39])), this.keysReset = ((0, Zx.l)(this, ox), (0, Zx.l)(this, Tx, [220])), this.keysZoomIn = ((0, Zx.l)(this, Cx), (0, Zx.l)(this, Hx, [187, 107])), this.keysZoomOut = ((0, Zx.l)(this, Bx), (0, Zx.l)(this, ex, [189, 109])), this.panningSensibility = ((0, Zx.l)(this, Xx), (0, Zx.l)(this, yx, 50)), this.zoomingSensibility = ((0, Zx.l)(this, Dx), (0, Zx.l)(this, Jx, 25)), this.angularSpeed = ((0, Zx.l)(this, Qx), (0, Zx.l)(this, Kx, .01)), this._useAltToZoom = ((0, Zx.l)(this, Wx), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new bx.m, this._panDirection = new bx.m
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
            px = xx.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && px ? xx.inputMap.splice(xx.inputMap.indexOf(px), 1) : this._useAltToZoom && !px && xx.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(xx) {
          xx = qx.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.pG(), this._engine = this._scene.uN(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((px => {
            const gx = px.event;
            if (!gx.metaKey)
              if (px.type === Lx.b.KEYDOWN) {
                if (this._ctrlPressed = gx.ctrlKey, this._altPressed = gx.altKey, -1 !== this.keysUp.indexOf(gx.keyCode) || -1 !== this.keysDown.indexOf(gx.keyCode) || -1 !== this.keysLeft.indexOf(gx.keyCode) || -1 !== this.keysRight.indexOf(gx.keyCode) || -1 !== this.keysReset.indexOf(gx.keyCode) || -1 !== this.keysZoomIn.indexOf(gx.keyCode) || -1 !== this.keysZoomOut.indexOf(gx.keyCode)) {
                  -1 === this._keys.indexOf(gx.keyCode) && this._keys.push(gx.keyCode), gx.preventDefault && (xx || gx.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(gx.keyCode) || -1 !== this.keysDown.indexOf(gx.keyCode) || -1 !== this.keysLeft.indexOf(gx.keyCode) || -1 !== this.keysRight.indexOf(gx.keyCode) || -1 !== this.keysReset.indexOf(gx.keyCode) || -1 !== this.keysZoomIn.indexOf(gx.keyCode) || -1 !== this.keysZoomOut.indexOf(gx.keyCode)) {
              const px = this._keys.indexOf(gx.keyCode);
              px >= 0 && this._keys.splice(px, 1), gx.preventDefault && (xx || gx.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const xx = this.camera,
              px = xx.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const gx = this._rotateDirection.set(0, 0),
              Zx = this._panDirection.set(0, 0);
            let Px = 0,
              Ux = 0;
            for (let bx = 0; bx < this._keys.length; bx++) {
              const Fx = this._keys[bx];
              if (this._keyboardConditions.key = Fx, -1 === this.keysReset.indexOf(Fx)) {
                const xx = px.resolveInteraction("keyboard", this._keyboardConditions);
                if (xx)
                  if ("pan" === xx.interaction) Ux = Math.max(Ux, xx.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Fx) ? Zx.x -= 1 : -1 !== this.keysRight.indexOf(Fx) ? Zx.x += 1 : -1 !== this.keysUp.indexOf(Fx) ? Zx.y += 1 : -1 !== this.keysDown.indexOf(Fx) && (Zx.y -= 1);
                  else if ("zoom" === xx.interaction) {
                  const gx = xx.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(Fx) || -1 !== this.keysZoomIn.indexOf(Fx) ? px.handlers.zoom(gx) : -1 === this.keysDown.indexOf(Fx) && -1 === this.keysZoomOut.indexOf(Fx) || px.handlers.zoom(-gx)
                } else "rotate" === xx.interaction && (Px = Math.max(Px, xx.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(Fx) ? gx.x -= 1 : -1 !== this.keysRight.indexOf(Fx) ? gx.x += 1 : -1 !== this.keysUp.indexOf(Fx) ? gx.y -= 1 : -1 !== this.keysDown.indexOf(Fx) && (gx.y += 1))
              } - 1 !== this.keysReset.indexOf(Fx) && xx.useInputToRestoreState && xx.restoreState()
            }
            0 === gx.x && 0 === gx.y || (gx.normalize().scaleInPlace(Px), px.handlers.rotate(gx.x, gx.y)), 0 === Zx.x && 0 === Zx.y || (Zx.normalize().scaleInPlace(Ux), px.handlers.pan(Zx.x, Zx.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const bx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [(0, Px.L)()], gx = [(0, Px.L)()], Ux = [(0, Px.L)()], Fx = [(0, Px.L)()], fx = [(0, Px.L)()], zx = [(0, Px.L)()], kx = [(0, Px.L)()], sx = [(0, Px.L)()], ax = [(0, Px.L)()], wx = [(0, Px.L)()], Nx = [(0, Px.L)()], (0, Zx.h)(xx, null, Nx, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAltToZoom" in xx,
            get: xx => xx.useAltToZoom
          },
          metadata: bx
        }, null, lx), (0, Zx.h)(null, null, px, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysUp" in xx,
            get: xx => xx.keysUp,
            set: (xx, px) => {
              xx.keysUp = px
            }
          },
          metadata: bx
        }, Ix, cx), (0, Zx.h)(null, null, gx, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysDown" in xx,
            get: xx => xx.keysDown,
            set: (xx, px) => {
              xx.keysDown = px
            }
          },
          metadata: bx
        }, vx, dx), (0, Zx.h)(null, null, Ux, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysLeft" in xx,
            get: xx => xx.keysLeft,
            set: (xx, px) => {
              xx.keysLeft = px
            }
          },
          metadata: bx
        }, Yx, hx), (0, Zx.h)(null, null, Fx, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRight" in xx,
            get: xx => xx.keysRight,
            set: (xx, px) => {
              xx.keysRight = px
            }
          },
          metadata: bx
        }, nx, ox), (0, Zx.h)(null, null, fx, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysReset" in xx,
            get: xx => xx.keysReset,
            set: (xx, px) => {
              xx.keysReset = px
            }
          },
          metadata: bx
        }, Tx, Cx), (0, Zx.h)(null, null, zx, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysZoomIn" in xx,
            get: xx => xx.keysZoomIn,
            set: (xx, px) => {
              xx.keysZoomIn = px
            }
          },
          metadata: bx
        }, Hx, Bx), (0, Zx.h)(null, null, kx, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysZoomOut" in xx,
            get: xx => xx.keysZoomOut,
            set: (xx, px) => {
              xx.keysZoomOut = px
            }
          },
          metadata: bx
        }, ex, Xx), (0, Zx.h)(null, null, sx, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "panningSensibility" in xx,
            get: xx => xx.panningSensibility,
            set: (xx, px) => {
              xx.panningSensibility = px
            }
          },
          metadata: bx
        }, yx, Dx), (0, Zx.h)(null, null, ax, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "zoomingSensibility" in xx,
            get: xx => xx.zoomingSensibility,
            set: (xx, px) => {
              xx.zoomingSensibility = px
            }
          },
          metadata: bx
        }, Jx, Qx), (0, Zx.h)(null, null, wx, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: xx => "angularSpeed" in xx,
            get: xx => xx.angularSpeed,
            set: (xx, px) => {
              xx.angularSpeed = px
            }
          },
          metadata: bx
        }, Kx, Wx), bx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bx
        })
      })(), xx
    })();
    Yx.d.ArcRotateCameraKeyboardMoveInput = Tx;
    var Cx = gx(41376),
      Hx = gx(44303);
    let Bx = (() => {
      var xx;
      let px, gx, Ux, fx = [],
        zx = [],
        sx = [],
        wx = [],
        Nx = [],
        lx = [];
      return xx = class {
        constructor() {
          this.wheelPrecision = (0, Zx.l)(this, fx, 3), this.zoomToMouseLocation = ((0, Zx.l)(this, zx), (0, Zx.l)(this, sx, !1)), this.wheelDeltaPercentage = ((0, Zx.l)(this, wx), (0, Zx.l)(this, Nx, 0)), this.customComputeDeltaFromMouseWheel = ((0, Zx.l)(this, lx), null), this._viewOffset = new bx.o(0, 0, 0), this._globalOffset = new bx.o(0, 0, 0), this._inertialPanning = bx.o.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(xx, px) {
          let gx;
          const Zx = .01 * xx * this.wheelDeltaPercentage * px;
          return gx = xx > 0 ? Zx / (1 + this.wheelDeltaPercentage) : Zx * (1 + this.wheelDeltaPercentage), gx
        }
        attachControl(xx) {
          xx = qx.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = px => {
            if (px.type !== kx.e.POINTERWHEEL) return;
            const gx = px.event;
            let Zx;
            const Px = gx.deltaMode === Hx.b.DOM_DELTA_LINE ? 40 : 1,
              Ux = -gx.deltaY * Px;
            if (this.customComputeDeltaFromMouseWheel) Zx = this.customComputeDeltaFromMouseWheel(Ux, this, gx);
            else if (this.wheelDeltaPercentage) {
              if (Zx = this._computeDeltaFromMouseWheelLegacyEvent(Ux, this.camera.radius), Zx > 0) {
                const xx = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let px = this.camera.radius,
                  gx = xx + Zx;
                for (let Zx = 0; Zx < 20 && !(px <= gx) && !(Math.abs(gx * this.camera.inertia) < .001); Zx++) px -= gx, gx *= this.camera.inertia;
                px = (0, Fx.Clamp)(px, 0, Number.MAX_VALUE), Zx = this._computeDeltaFromMouseWheelLegacyEvent(Ux, px)
              }
            } else {
              const xx = this.camera.movement.input.getEntry("wheel", "zoom");
              Zx = Ux * (xx?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            Zx && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(Zx)) : this.camera.movement.zoomAccumulatedPixels += Zx), gx.preventDefault && (xx || gx.preventDefault())
          }, this._observer = this.camera.pG()._inputManager._addCameraPointerObserver(this._wheel, kx.e.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.dgx(0)
        }
        detachControl() {
          this._observer && (this.camera.pG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const xx = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(xx.inertialAlphaOffset) + Math.abs(xx.inertialBetaOffset) + Math.abs(xx.inertialRadiusOffset)) {
            this._updateHitPlane(), xx.target.addInPlace(this._inertialPanning), xx.radius -= this._zoomToMouseRadiusOffset;
            const px = xx.movement.getFrameIndependentDecay(xx.inertia);
            this._inertialPanning.scaleInPlace(px), this._zoomToMouseRadiusOffset *= px, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < ax.e && (this._zoomToMouseRadiusOffset = 0)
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
            px = xx.target.subtract(xx.position);
          this._hitPlane = Cx.d.FromPositionAndNormal(xx.target, px)
        }
        _getPosition() {
          const xx = this.camera,
            px = xx.pG(),
            gx = px.createPickingRay(px.pointerX, px.pointerY, bx.b.Identity(), xx, !1);
          0 === xx.targetScreenOffset.x && 0 === xx.targetScreenOffset.y || (this._viewOffset.set(xx.targetScreenOffset.x, xx.targetScreenOffset.y, 0), xx.getViewMatrix().invertToRef(xx._cameraTransformMatrix), this._globalOffset = bx.o.TransformNormal(this._viewOffset, xx._cameraTransformMatrix), gx.origin.addInPlace(this._globalOffset));
          let Zx = 0;
          return this._hitPlane && (Zx = gx.intersectsPlane(this._hitPlane) ?? 0), gx.origin.addInPlace(gx.direction.scaleInPlace(Zx))
        }
        _zoomToMouse(xx) {
          const px = this.camera,
            gx = 1 - px.inertia,
            Zx = px.movement.getFrameIndependentInputScale(px.inertia);
          if (px.lowerRadiusLimit) {
            const Px = px.lowerRadiusLimit ?? 0;
            px.radius - (this._zoomToMouseRadiusOffset + xx * Zx) / gx < Px && (xx = ((px.radius - Px) * gx - this._zoomToMouseRadiusOffset) / Zx)
          }
          if (px.upperRadiusLimit) {
            const Px = px.upperRadiusLimit ?? 0;
            px.radius - (this._zoomToMouseRadiusOffset + xx * Zx) / gx > Px && (xx = ((px.radius - Px) * gx - this._zoomToMouseRadiusOffset) / Zx)
          }
          const Px = xx / gx / px.radius,
            Ux = this._getPosition(),
            Fx = bx.i.rN[6];
          Ux.subtractToRef(px.target, Fx), Fx.scaleInPlace(Px), Fx.scaleInPlace(gx), Fx.scaleInPlace(Zx), this._inertialPanning.addInPlace(Fx), this._zoomToMouseRadiusOffset += xx * Zx
        }
        _zeroIfClose(xx) {
          Math.abs(xx.x) < ax.e && (xx.x = 0), Math.abs(xx.y) < ax.e && (xx.y = 0), Math.abs(xx.z) < ax.e && (xx.z = 0)
        }
      }, (() => {
        const bx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [(0, Px.L)()], gx = [(0, Px.L)()], Ux = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelPrecision" in xx,
            get: xx => xx.wheelPrecision,
            set: (xx, px) => {
              xx.wheelPrecision = px
            }
          },
          metadata: bx
        }, fx, zx), (0, Zx.h)(null, null, gx, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: xx => "zoomToMouseLocation" in xx,
            get: xx => xx.zoomToMouseLocation,
            set: (xx, px) => {
              xx.zoomToMouseLocation = px
            }
          },
          metadata: bx
        }, sx, wx), (0, Zx.h)(null, null, Ux, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelDeltaPercentage" in xx,
            get: xx => xx.wheelDeltaPercentage,
            set: (xx, px) => {
              xx.wheelDeltaPercentage = px
            }
          },
          metadata: bx
        }, Nx, lx), bx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bx
        })
      })(), xx
    })();
    Yx.d.ArcRotateCameraMouseWheelInput = Bx;
    var ex, Xx, yx = gx(44002);
    class Dx extends Yx.g {
      constructor(xx) {
        super(xx)
      }
      addMouseWheel() {
        return this.add(new Bx), this
      }
      addPointers() {
        return this.add(new ox), this
      }
      addKeyboard() {
        return this.add(new Tx), this
      }
    }(ex = Dx.prototype).addVRDeviceOrientation ?? (ex.addVRDeviceOrientation = (0, yx.l)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (Xx = Dx.prototype).addGamepad ?? (Xx.addGamepad = (0, yx.l)("ArcRotateCameraInputsManager", "addGamepad"));
    var Jx = gx(40711),
      Qx = gx(44336),
      Kx = gx(44342);
    class Wx extends Qx.e {
      constructor(xx, px, gx) {
        super(xx, px, gx), this.input = new Kx.b({
          pan: (xx, px) => {
            this.panAccumulatedPixels.x += xx, this.panAccumulatedPixels.y += px
          },
          rotate: (xx, px) => {
            this.rotationAccumulatedPixels.x += xx, this.rotationAccumulatedPixels.y += px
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

    function tx(xx, px) {
      return isNaN(xx) ? px : xx
    }
    let Ox = (() => {
        var xx;
        let px, gx, fx, kx, sx, Nx, lx, Yx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx, ex, Xx, yx, Jx, Qx, Kx, Ox, Vx, Mx, Gx, Sx, ux, ix = dx.e,
          rx = [],
          mx = [],
          Ex = [],
          jx = [],
          Rx = [],
          Ax = [],
          xp = [],
          pp = [],
          gp = [],
          Zp = [],
          Pp = [],
          Up = [],
          bp = [],
          Fp = [],
          fp = [],
          zp = [],
          kp = [],
          sp = [],
          ap = [],
          wp = [],
          Np = [],
          lp = [],
          Ip = [],
          cp = [],
          vp = [],
          dp = [],
          Yp = [],
          qp = [],
          hp = [],
          np = [],
          op = [],
          Lp = [],
          Tp = [],
          Cp = [],
          Hp = [],
          Bp = [],
          ep = [],
          Xp = [],
          yp = [],
          Dp = [],
          Jp = [],
          Qp = [],
          Kp = [],
          Wp = [],
          tp = [],
          Op = [],
          Vp = [];
        return xx = class extends ix {
          get target() {
            return this.Bs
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
            this._upToYMatrix || (this._yToUpMatrix = new bx.b, this._upToYMatrix = new bx.b, this._upVector = bx.o.Zero()), xx.normalize(), this._upVector.iJ(xx), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            bx.b.RotationAlignToRef(bx.o.UpReadOnly, this._upVector, this._yToUpMatrix), bx.b.RotationAlignToRef(this._upVector, bx.o.UpReadOnly, this._upToYMatrix)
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
            const px = this.inputs.attached.pointers;
            px && (px.angularSensibilityX = xx)
          }
          get angularSensibilityY() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.angularSensibilityY : 0
          }
          set angularSensibilityY(xx) {
            const px = this.inputs.attached.pointers;
            px && (px.angularSensibilityY = xx)
          }
          get pinchPrecision() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.pinchPrecision : 0
          }
          set pinchPrecision(xx) {
            const px = this.inputs.attached.pointers;
            px && (px.pinchPrecision = xx)
          }
          get pinchDeltaPercentage() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(xx) {
            const px = this.inputs.attached.pointers;
            px && (px.pinchDeltaPercentage = xx)
          }
          get useNaturalPinchZoom() {
            const xx = this.inputs.attached.pointers;
            return !!xx && xx.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(xx) {
            const px = this.inputs.attached.pointers;
            px && (px.useNaturalPinchZoom = xx)
          }
          get panningSensibility() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.panningSensibility : 0
          }
          set panningSensibility(xx) {
            const px = this.inputs.attached.pointers;
            px && (px.panningSensibility = xx)
          }
          get keysUp() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysUp : []
          }
          set keysUp(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysUp = xx)
          }
          get keysDown() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysDown : []
          }
          set keysDown(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysDown = xx)
          }
          get keysLeft() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysLeft : []
          }
          set keysLeft(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysLeft = xx)
          }
          get keysRight() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRight : []
          }
          set keysRight(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysRight = xx)
          }
          get wheelPrecision() {
            const xx = this.inputs.attached.mousewheel;
            return xx ? xx.wheelPrecision : 0
          }
          set wheelPrecision(xx) {
            const px = this.inputs.attached.mousewheel;
            px && (px.wheelPrecision = xx)
          }
          get zoomToMouseLocation() {
            const xx = this.inputs.attached.mousewheel;
            return !!xx && xx.zoomToMouseLocation
          }
          set zoomToMouseLocation(xx) {
            const px = this.inputs.attached.mousewheel;
            px && (px.zoomToMouseLocation = xx)
          }
          get wheelDeltaPercentage() {
            const xx = this.inputs.attached.mousewheel;
            return xx ? xx.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(xx) {
            const px = this.inputs.attached.mousewheel;
            px && (px.wheelDeltaPercentage = xx)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(xx) {
            this._useCtrlForPanningInternal = xx;
            const px = this.movement.input,
              gx = px.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !xx && gx ? px.inputMap.splice(px.inputMap.indexOf(gx), 1) : xx && !gx && px.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const Zx = px.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !xx && Zx ? px.inputMap.splice(px.inputMap.indexOf(Zx), 1) : xx && !Zx && px.addEntry({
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
            const px = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            px && (px.button = xx)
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
            xx !== this.useBouncingBehavior && (xx ? (this._bouncingBehavior = new Ix, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(xx) {
            xx !== this.useFramingBehavior && (xx ? (this._framingBehavior = new cx, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(xx) {
            xx !== this.useAutoRotationBehavior && (xx ? (this._autoRotationBehavior = new wx, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(xx, px, gx, Px, Fx, fx) {
            var zx;
            let kx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(xx, bx.o.Zero(), fx, kx), zx = this, this.alpha = ((0, Zx.l)(this, rx), (0, Zx.l)(this, mx, void 0)), this.beta = ((0, Zx.l)(this, Ex), (0, Zx.l)(this, jx, void 0)), this.radius = ((0, Zx.l)(this, Rx), (0, Zx.l)(this, Ax, void 0)), this.overrideCloneAlphaBetaRadius = ((0, Zx.l)(this, xp), (0, Zx.l)(this, pp, void 0)), this.Bs = ((0, Zx.l)(this, gp), (0, Zx.l)(this, Zp, void 0)), this._targetHost = ((0, Zx.l)(this, Pp), (0, Zx.l)(this, Up, void 0)), this._upToYMatrix = (0, Zx.l)(this, bp), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, Zx.l)(this, Fp, null), this.upperAlphaLimit = ((0, Zx.l)(this, fp), (0, Zx.l)(this, zp, null)), this.lowerBetaLimit = ((0, Zx.l)(this, kp), (0, Zx.l)(this, sp, .01)), this.upperBetaLimit = ((0, Zx.l)(this, ap), (0, Zx.l)(this, wp, Math.PI - .01)), this.lowerRadiusLimit = ((0, Zx.l)(this, Np), (0, Zx.l)(this, lp, null)), this.upperRadiusLimit = ((0, Zx.l)(this, Ip), (0, Zx.l)(this, cp, null)), this.lowerTargetYLimit = ((0, Zx.l)(this, vp), (0, Zx.l)(this, dp, -1 / 0)), this.inertialPanningX = ((0, Zx.l)(this, Yp), (0, Zx.l)(this, qp, 0)), this.inertialPanningY = ((0, Zx.l)(this, hp), (0, Zx.l)(this, np, 0)), this.pinchToPanMaxDistance = ((0, Zx.l)(this, op), (0, Zx.l)(this, Lp, 20)), this.panningDistanceLimit = ((0, Zx.l)(this, Tp), (0, Zx.l)(this, Cp, null)), this.panningOriginTarget = ((0, Zx.l)(this, Hp), (0, Zx.l)(this, Bp, bx.o.Zero())), this._panningInertia = ((0, Zx.l)(this, ep), .9), this._inertia = .9, this.zoomOnFactor = (0, Zx.l)(this, Xp, 1), this.targetScreenOffset = ((0, Zx.l)(this, yp), (0, Zx.l)(this, Dp, bx.m.Zero())), this.allowUpsideDown = ((0, Zx.l)(this, Jp), (0, Zx.l)(this, Qp, !0)), this.useInputToRestoreState = ((0, Zx.l)(this, Kp), (0, Zx.l)(this, Wp, !0)), this.restoreStateInterpolationFactor = ((0, Zx.l)(this, tp), (0, Zx.l)(this, Op, 0)), this._currentInterpolationFactor = ((0, Zx.l)(this, Vp), 0), this._viewMatrix = new bx.b, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new bx.o(1, 1, 0), this._transformedDirection = new bx.o, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Ux.d, this.checkCollisions = !1, this.collisionRadius = new bx.o(.5, .5, .5), this._previousPosition = bx.o.Zero(), this._collisionVelocity = bx.o.Zero(), this._newPosition = bx.o.Zero(), this._computationVector = bx.o.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new bx.o(NaN, NaN, NaN), this._goalTargetScreenOffset = new bx.m(NaN, NaN), this._onCollisionPositionChange = function(xx, px) {
              let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              gx ? (zx.setPosition(px), zx.ia && zx.ia(gx)) : zx._previousPosition.iJ(zx._position);
              const Zx = Math.cos(zx.alpha),
                Px = Math.sin(zx.alpha),
                Ux = Math.cos(zx.beta);
              let bx = Math.sin(zx.beta);
              0 === bx && (bx = 1e-4);
              const Fx = zx._getTargetPosition();
              zx._computationVector.Egx(zx.radius * Zx * bx, zx.radius * Ux, zx.radius * Px * bx), Fx.addToRef(zx._computationVector, zx._newPosition), zx._position.iJ(zx._newPosition);
              let fx = zx.upVector;
              zx.allowUpsideDown && zx.beta < 0 && (fx = fx.clone(), fx = fx.kI()), zx._computeViewMatrix(zx._position, Fx, fx), zx._viewMatrix.addAtIndex(12, zx.targetScreenOffset.x), zx._viewMatrix.addAtIndex(13, zx.targetScreenOffset.y), zx._collisionTriggered = !1
            }, this.Bs = bx.o.Zero(), Fx && this.setTarget(Fx), this.alpha = px, this.beta = gx, this.radius = Px, this.getViewMatrix(), this.inputs = new Dx(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new Wx(this.pG(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Bs = new bx.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = bx.m.Zero()
          }
          _updateCache(xx) {
            xx || super._updateCache(), this._cache.Bs.iJ(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.iJ(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const xx = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? xx.addToRef(this._targetBoundingCenter, this.Bs) : this.Bs.iJ(xx)
            }
            const xx = this._getLockedTargetPosition();
            return xx || this.Bs
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > ax.e && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              Ux = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Ux ? this._currentInterpolationFactor = Ux : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = tx(xx, this._goalAlpha), this._goalBeta = tx(px, this._goalBeta), this._goalRadius = tx(gx, this._goalRadius), this._goalTarget.set(tx(Zx.x, this._goalTarget.x), tx(Zx.y, this._goalTarget.y), tx(Zx.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(tx(Px.x, this._goalTargetScreenOffset.x), tx(Px.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, Fx.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, Fx.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, Fx.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, Fx.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Bs.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(xx, px) {
            let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const Px = arguments;
            px = qx.e.BackCompatCameraNoPreventDefault(Px), this._useCtrlForPanning = gx, this._panningMouseButton = Zx, "boolean" === typeof Px[0] && (Px.length > 1 && (this._useCtrlForPanning = Px[1]), Px.length > 2 && (this._panningMouseButton = Px[2])), this.inputs.attachElement(px), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(xx, px, gx) {
            const Zx = this.invertRotation ? -1 : 1;
            let Px = xx * this._calculateHandednessMultiplier();
            this.beta < 0 && (Px *= -1), this.alpha += Px * Zx, this.beta += px * Zx, this.radius -= gx
          }
          _applyPanDelta(xx, px) {
            const gx = bx.i.rN[0].Egx(xx, px, px);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), gx.multiplyInPlace(this.panningAxis), bx.o.TransformNormalToRef(gx, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const xx = this.upVector,
                px = bx.o.CrossToRef(this._transformedDirection, xx, this._transformedDirection);
              bx.o.CrossToRef(xx, px, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Bs);
                bx.o.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Bs.iJ(this._transformedDirection)
              } else {
                if (this.parent) {
                  const xx = bx.i.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(xx), xx.transposeToRef(xx), bx.o.TransformCoordinatesToRef(this._transformedDirection, xx, this._transformedDirection)
                }
                this.Bs.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let xx = !1;
            this.movement.computeCurrentFrameDeltas();
            const px = this.movement.rotationDeltaCurrentFrame,
              gx = this.movement.zoomDeltaCurrentFrame,
              Zx = this.movement.panDeltaCurrentFrame;
            if (0 === px.x && 0 === px.y && 0 === gx && 0 === Zx.x && 0 === Zx.y || (xx = !0, 0 === px.x && 0 === px.y && 0 === gx || this._applyRotationAndZoomDelta(px.x, px.y, gx), 0 === Zx.x && 0 === Zx.y || this._applyPanDelta(Zx.x, Zx.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), xx = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const px = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < px && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < px && (this.inertialPanningY = 0), xx = !0
            }
            if (xx) this.stopInterpolation();
            else if (this._isInterpolating) {
              let xx = !1;
              const px = this._scene.uN().getDeltaTime() / 1e3,
                gx = 1 - Math.pow(2, -px / this._currentInterpolationFactor),
                Zx = tx(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const px = bx.i.rN[0].set(tx(this._goalTarget.x, this.Bs.x), tx(this._goalTarget.y, this.Bs.y), tx(this._goalTarget.z, this.Bs.z));
                bx.o.LerpToRef(this.target, px, gx, this.Bs), 10 * bx.o.Distance(this.target, px) / Zx < ax.e ? (this._goalTarget.set(NaN, NaN, NaN), this.target.iJ(px), this.setTarget(this.target, !1, !0, !0)) : xx = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const px = bx.d.RotationAlphaBetaGammaToRef(tx(this._goalAlpha, this.alpha), tx(this._goalBeta, this.beta), 0, bx.i.Quaternion[0]),
                  Zx = bx.d.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, bx.i.Quaternion[1]),
                  Px = bx.d.SlerpToRef(Zx, px, gx, bx.i.Quaternion[2]);
                Px.normalize();
                const Ux = Px.toAlphaBetaGammaToRef(bx.i.rN[0]);
                if (this.alpha = Ux.x, this.beta = Ux.y, Px.isApprox(px, ax.e / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const xx = px.toAlphaBetaGammaToRef(bx.i.rN[0]);
                  this.alpha = xx.x, this.beta = xx.y
                } else xx = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (Zx - this.radius) * gx, Math.abs(Zx / this.radius - 1) < ax.e ? (this._goalRadius = NaN, this.radius = Zx) : xx = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const px = bx.i.Vector2[0].set(tx(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), tx(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                bx.m.LerpToRef(this.targetScreenOffset, px, gx, this.targetScreenOffset), bx.m.Distance(this.targetScreenOffset, px) < ax.e ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.iJ(px)) : xx = !0
              }
              this._isInterpolating = xx
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || bx.o.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const xx = this.alpha;
            var px, gx;
            this.alpha = function(xx) {
              let px = Math.PI / 2;
              return 0 === xx.x && 0 === xx.z || (px = Math.acos(xx.x / Math.sqrt(Math.pow(xx.x, 2) + Math.pow(xx.z, 2)))), xx.z < 0 && (px = 2 * Math.PI - px), px
            }(this._computationVector), this.beta = (px = this._computationVector.y, gx = this.radius, Math.acos(px / gx));
            const Zx = Math.round((xx - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * Zx * Math.PI, this._checkLimits()
          }
          setPosition(xx) {
            this._position.equals(xx) || (this._position.iJ(xx), this.rebuildAnglesAndRadius())
          }
          setTarget(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (Zx = this.overrideCloneAlphaBetaRadius ?? Zx, xx.computeWorldMatrix) px && xx.Wm ? this._targetBoundingCenter = xx.Wm().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, xx.computeWorldMatrix(), this._targetHost = xx, this.Bs = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const px = xx,
                Zx = this._getTargetPosition();
              if (Zx && !gx && Zx.equals(px)) return;
              this._targetHost = null, this.Bs = px, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            Zx || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const xx = Math.cos(this.alpha),
              px = Math.sin(this.alpha),
              gx = Math.cos(this.beta);
            let Zx = Math.sin(this.beta);
            0 === Zx && (Zx = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const Px = this._getTargetPosition();
            if (this._computationVector.Egx(this.radius * xx * Zx, this.radius * gx, this.radius * px * Zx), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || bx.o.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), Px.addToRef(this._computationVector, this._newPosition), this.pG().collisionsEnabled && this.checkCollisions) {
              const xx = this.pG().collisionCoordinator;
              this._collider || (this._collider = xx.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, xx.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.iJ(this._newPosition);
              let xx = this.upVector;
              this.allowUpsideDown && Zx < 0 && (xx = xx.kI()), this._computeViewMatrix(this._position, Px, xx), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.iJ(Px), this._viewMatrix
          }
          zoomOn(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            xx = xx || this.pG().meshes;
            const gx = zx.b.MinMax(xx);
            let Zx = this._calculateLowerRadiusFromModelBoundingSphere(gx.min, gx.max);
            if (Zx = Math.max(Math.min(Zx, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = Zx * this.zoomOnFactor, this.mode === vx.b.ORTHOGRAPHIC_CAMERA) {
              const xx = this.pG().uN().getAspectRatio(this),
                px = Zx * this.zoomOnFactor / 2;
              this.orthoLeft = -px * xx, this.orthoRight = px * xx, this.orthoBottom = -px, this.orthoTop = px
            }
            this.focusOn({
              min: gx.min,
              max: gx.max,
              distance: Zx
            }, px)
          }
          focusOn(xx) {
            let px, gx, Zx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === xx.min) {
              const Zx = xx || this.pG().meshes;
              px = zx.b.MinMax(Zx), gx = bx.o.Distance(px.min, px.max)
            } else {
              px = xx, gx = xx.distance
            }
            this.Bs = zx.b.Center(px), Zx || (this.maxZ = 2 * gx)
          }
          createRigCamera(px, gx) {
            let Zx = 0;
            switch (this.cameraRigMode) {
              case vx.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case vx.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case vx.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case vx.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case vx.b.RIG_MODE_VR:
                Zx = this._cameraRigParams.stereoHalfAngle * (0 === gx ? 1 : -1);
                break;
              case vx.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                Zx = this._cameraRigParams.stereoHalfAngle * (0 === gx ? -1 : 1)
            }
            const Px = new xx(px, this.alpha + Zx, this.beta, this.radius, this.Bs, this.pG());
            return Px._cameraRigParams = {}, Px.isRigCamera = !0, Px.rigParent = this, Px.upVector = this.upVector, Px.mode = this.mode, Px.orthoLeft = this.orthoLeft, Px.orthoRight = this.orthoRight, Px.orthoBottom = this.orthoBottom, Px.orthoTop = this.orthoTop, Px
          }
          _updateRigCameras() {
            const xx = this._rigCameras[0],
              px = this._rigCameras[1];
            switch (xx.beta = px.beta = this.beta, this.cameraRigMode) {
              case vx.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case vx.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case vx.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case vx.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case vx.b.RIG_MODE_VR:
                xx.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, px.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case vx.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                xx.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, px.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(xx, px) {
            let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const Zx = bx.o.Distance(xx, px),
              Px = this.pG().uN().getAspectRatio(this),
              Ux = Math.tan(this.fov / 2),
              Fx = Ux * Px,
              fx = .5 * Zx * gx,
              zx = fx * Math.sqrt(1 + 1 / (Fx * Fx)),
              kx = fx * Math.sqrt(1 + 1 / (Ux * Ux));
            return Math.max(zx, kx)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(ix[Symbol.metadata] ?? null) : void 0;
          px = [(0, Px.L)()], gx = [(0, Px.L)()], fx = [(0, Px.L)()], kx = [(0, Px.L)()], sx = [(0, Px.H)("target")], Nx = [(0, Px.w)("targetHost")], lx = [(0, Px.L)()], Yx = [(0, Px.L)()], hx = [(0, Px.L)()], nx = [(0, Px.L)()], ox = [(0, Px.L)()], Lx = [(0, Px.L)()], Tx = [(0, Px.L)()], Cx = [(0, Px.L)()], Hx = [(0, Px.L)()], Bx = [(0, Px.L)()], ex = [(0, Px.L)()], Xx = [(0, Px.L)()], yx = [(0, Px.L)()], Jx = [(0, Px.L)()], Qx = [(0, Px.H)()], Kx = [(0, Px.L)()], Ox = [(0, Px.L)()], Vx = [(0, Px.L)()], Mx = [(0, Px.D)()], Gx = [(0, Px.L)()], Sx = [(0, Px.L)()], ux = [(0, Px.L)()], (0, Zx.h)(xx, null, lx, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialAlphaOffset" in xx,
              get: xx => xx.inertialAlphaOffset
            },
            metadata: Ux
          }, null, rx), (0, Zx.h)(xx, null, Yx, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialBetaOffset" in xx,
              get: xx => xx.inertialBetaOffset
            },
            metadata: Ux
          }, null, rx), (0, Zx.h)(xx, null, hx, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialRadiusOffset" in xx,
              get: xx => xx.inertialRadiusOffset
            },
            metadata: Ux
          }, null, rx), (0, Zx.h)(xx, null, Kx, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: xx => "panningInertia" in xx,
              get: xx => xx.panningInertia
            },
            metadata: Ux
          }, null, rx), (0, Zx.h)(xx, null, Ox, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: xx => "zoomToMouseLocation" in xx,
              get: xx => xx.zoomToMouseLocation
            },
            metadata: Ux
          }, null, rx), (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "alpha" in xx,
              get: xx => xx.alpha,
              set: (xx, px) => {
                xx.alpha = px
              }
            },
            metadata: Ux
          }, mx, Ex), (0, Zx.h)(null, null, gx, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: xx => "beta" in xx,
              get: xx => xx.beta,
              set: (xx, px) => {
                xx.beta = px
              }
            },
            metadata: Ux
          }, jx, Rx), (0, Zx.h)(null, null, fx, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: xx => "radius" in xx,
              get: xx => xx.radius,
              set: (xx, px) => {
                xx.radius = px
              }
            },
            metadata: Ux
          }, Ax, xp), (0, Zx.h)(null, null, kx, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: xx => "overrideCloneAlphaBetaRadius" in xx,
              get: xx => xx.overrideCloneAlphaBetaRadius,
              set: (xx, px) => {
                xx.overrideCloneAlphaBetaRadius = px
              }
            },
            metadata: Ux
          }, pp, gp), (0, Zx.h)(null, null, sx, {
            kind: "field",
            name: "Bs",
            static: !1,
            private: !1,
            access: {
              has: xx => "Bs" in xx,
              get: xx => xx.Bs,
              set: (xx, px) => {
                xx.Bs = px
              }
            },
            metadata: Ux
          }, Zp, Pp), (0, Zx.h)(null, null, Nx, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: xx => "_targetHost" in xx,
              get: xx => xx._targetHost,
              set: (xx, px) => {
                xx._targetHost = px
              }
            },
            metadata: Ux
          }, Up, bp), (0, Zx.h)(null, null, nx, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "lowerAlphaLimit" in xx,
              get: xx => xx.lowerAlphaLimit,
              set: (xx, px) => {
                xx.lowerAlphaLimit = px
              }
            },
            metadata: Ux
          }, Fp, fp), (0, Zx.h)(null, null, ox, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "upperAlphaLimit" in xx,
              get: xx => xx.upperAlphaLimit,
              set: (xx, px) => {
                xx.upperAlphaLimit = px
              }
            },
            metadata: Ux
          }, zp, kp), (0, Zx.h)(null, null, Lx, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "lowerBetaLimit" in xx,
              get: xx => xx.lowerBetaLimit,
              set: (xx, px) => {
                xx.lowerBetaLimit = px
              }
            },
            metadata: Ux
          }, sp, ap), (0, Zx.h)(null, null, Tx, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "upperBetaLimit" in xx,
              get: xx => xx.upperBetaLimit,
              set: (xx, px) => {
                xx.upperBetaLimit = px
              }
            },
            metadata: Ux
          }, wp, Np), (0, Zx.h)(null, null, Cx, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "lowerRadiusLimit" in xx,
              get: xx => xx.lowerRadiusLimit,
              set: (xx, px) => {
                xx.lowerRadiusLimit = px
              }
            },
            metadata: Ux
          }, lp, Ip), (0, Zx.h)(null, null, Hx, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "upperRadiusLimit" in xx,
              get: xx => xx.upperRadiusLimit,
              set: (xx, px) => {
                xx.upperRadiusLimit = px
              }
            },
            metadata: Ux
          }, cp, vp), (0, Zx.h)(null, null, Bx, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "lowerTargetYLimit" in xx,
              get: xx => xx.lowerTargetYLimit,
              set: (xx, px) => {
                xx.lowerTargetYLimit = px
              }
            },
            metadata: Ux
          }, dp, Yp), (0, Zx.h)(null, null, ex, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialPanningX" in xx,
              get: xx => xx.inertialPanningX,
              set: (xx, px) => {
                xx.inertialPanningX = px
              }
            },
            metadata: Ux
          }, qp, hp), (0, Zx.h)(null, null, Xx, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialPanningY" in xx,
              get: xx => xx.inertialPanningY,
              set: (xx, px) => {
                xx.inertialPanningY = px
              }
            },
            metadata: Ux
          }, np, op), (0, Zx.h)(null, null, yx, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: xx => "pinchToPanMaxDistance" in xx,
              get: xx => xx.pinchToPanMaxDistance,
              set: (xx, px) => {
                xx.pinchToPanMaxDistance = px
              }
            },
            metadata: Ux
          }, Lp, Tp), (0, Zx.h)(null, null, Jx, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "panningDistanceLimit" in xx,
              get: xx => xx.panningDistanceLimit,
              set: (xx, px) => {
                xx.panningDistanceLimit = px
              }
            },
            metadata: Ux
          }, Cp, Hp), (0, Zx.h)(null, null, Qx, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: xx => "panningOriginTarget" in xx,
              get: xx => xx.panningOriginTarget,
              set: (xx, px) => {
                xx.panningOriginTarget = px
              }
            },
            metadata: Ux
          }, Bp, ep), (0, Zx.h)(null, null, Vx, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: xx => "zoomOnFactor" in xx,
              get: xx => xx.zoomOnFactor,
              set: (xx, px) => {
                xx.zoomOnFactor = px
              }
            },
            metadata: Ux
          }, Xp, yp), (0, Zx.h)(null, null, Mx, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "targetScreenOffset" in xx,
              get: xx => xx.targetScreenOffset,
              set: (xx, px) => {
                xx.targetScreenOffset = px
              }
            },
            metadata: Ux
          }, Dp, Jp), (0, Zx.h)(null, null, Gx, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: xx => "allowUpsideDown" in xx,
              get: xx => xx.allowUpsideDown,
              set: (xx, px) => {
                xx.allowUpsideDown = px
              }
            },
            metadata: Ux
          }, Qp, Kp), (0, Zx.h)(null, null, Sx, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: xx => "useInputToRestoreState" in xx,
              get: xx => xx.useInputToRestoreState,
              set: (xx, px) => {
                xx.useInputToRestoreState = px
              }
            },
            metadata: Ux
          }, Wp, tp), (0, Zx.h)(null, null, ux, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: xx => "restoreStateInterpolationFactor" in xx,
              get: xx => xx.restoreStateInterpolationFactor,
              set: (xx, px) => {
                xx.restoreStateInterpolationFactor = px
              }
            },
            metadata: Ux
          }, Op, Vp), Ux && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ux
          })
        })(), xx
      })(),
      Vx = !1;
    Vx || (Vx = !0, fx.b.AddNodeConstructor("ArcRotateCamera", ((xx, px) => () => new Ox(xx, 0, 0, 1, bx.o.Zero(), px))), (0, Jx.f)("BABYLON.ArcRotateCamera", Ox))
  },
  44353: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx.c
    });
    var Zx = gx(44358);
    (0, Zx.d)()
  },
  44358: (xx, px, gx) => {
    gx.d(px, {
      c: () => kx,
      d: () => ax
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(40666),
      bx = gx(40779),
      Fx = gx(44362),
      fx = gx(44328),
      zx = gx(40711);
    let kx = (() => {
        var xx;
        let px, gx, fx = Fx.c,
          zx = [],
          kx = [],
          sx = [],
          ax = [];
        return xx = class extends fx {
          constructor(xx, px, gx, Px) {
            super(xx, gx, Px), this.groundColor = (0, Zx.l)(this, zx, new bx.b(0, 0, 0)), this.direction = ((0, Zx.l)(this, kx), (0, Zx.l)(this, sx, void 0)), (0, Zx.l)(this, ax), this.direction = px || Ux.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(xx) {
            return this.direction = Ux.o.Normalize(xx.subtract(Ux.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(xx, px) {
            const gx = Ux.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", gx.x, gx.y, gx.z, 0, px), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), px), this
          }
          transferToNodeMaterialEffect(xx, px) {
            const gx = Ux.o.Normalize(this.direction);
            return xx.setFloat3(px, gx.x, gx.y, gx.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Ux.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Fx.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(xx, px) {
            xx["HEMILIGHT" + px] = !0
          }
        }, (() => {
          const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(fx[Symbol.metadata] ?? null) : void 0;
          px = [(0, Px.p)()], gx = [(0, Px.H)()], (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "groundColor" in xx,
              get: xx => xx.groundColor,
              set: (xx, px) => {
                xx.groundColor = px
              }
            },
            metadata: Ux
          }, zx, kx), (0, Zx.h)(null, null, gx, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: xx => "direction" in xx,
              get: xx => xx.direction,
              set: (xx, px) => {
                xx.direction = px
              }
            },
            metadata: Ux
          }, sx, ax), Ux && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ux
          })
        })(), xx
      })(),
      sx = !1;

    function ax() {
      sx || (sx = !0, fx.b.AddNodeConstructor("Light_Type_3", ((xx, px) => () => new kx(xx, Ux.o.Zero(), px))), (0, zx.f)("BABYLON.HemisphericLight", kx))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);