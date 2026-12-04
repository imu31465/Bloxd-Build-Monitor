export const id = 321;
export const ids = [321];
export const modules = {
  44564: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Rs
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(40093),
      bs = qs(40067),
      gs = qs(40101),
      vs = qs(43753),
      Fs = qs(43943),
      zs = qs(43720),
      Xs = qs(43434),
      ds = qs(40076);
    class os {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(ss) {
        this._zoomStopsAnimation = ss
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(ss) {
        this._idleRotationSpeed = ss
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(ss) {
        this._idleRotationWaitTime = ss
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(ss) {
        this._idleRotationSpinupTime = ss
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
      attach(ss) {
        this._attachedCamera = ss;
        const Ms = this._attachedCamera.kN();
        this._onPrePointerObservableObserver = Ms.onPrePointerObservable.add((ss => {
          ss.type !== zs.e.POINTERDOWN ? ss.type === zs.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = ss.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const ss = Xs.b.Now;
          let Ms = 0;
          null != this._lastFrameTime && (Ms = ss - this._lastFrameTime), this._lastFrameTime = ss, this._applyUserInteraction();
          const qs = ss - this._lastInteractionTime - this._idleRotationWaitTime,
            Ps = Math.max(Math.min(qs / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * Ps, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Ms / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ss = this._attachedCamera.kN();
        this._onPrePointerObservableObserver && ss.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(ss) {
        this._lastInteractionTime = ss ?? Xs.b.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < ds.c
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let ss = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (ss = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? ss : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = Xs.b.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    qs(44570);
    class Bs {
      constructor() {
        this._easingMode = Bs.EASINGMODE_EASEIN
      }
      setEasingMode(ss) {
        const Ms = Math.min(Math.max(ss, 0), 2);
        this._easingMode = Ms
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(ss) {
        throw new Error("You must implement this method")
      }
      ease(ss) {
        switch (this._easingMode) {
          case Bs.EASINGMODE_EASEIN:
            return this.easeInCore(ss);
          case Bs.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - ss)
        }
        return ss >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - ss))) + .5 : .5 * this.easeInCore(2 * ss)
      }
    }
    Bs.EASINGMODE_EASEIN = 0, Bs.EASINGMODE_EASEOUT = 1, Bs.EASINGMODE_EASEINOUT = 2;
    var Os = qs(44578);
    class is {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(ss) {
        if (this._autoTransitionRange === ss) return;
        this._autoTransitionRange = ss;
        const Ms = this._attachedCamera;
        Ms && (ss ? this._onMeshTargetChangedObserver = Ms.onMeshTargetChangedObservable.add((ss => {
          if (ss && (ss.computeWorldMatrix(!0), ss.mw)) {
            const Ms = ss.mw().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Ms, this.upperRadiusTransitionRange = .05 * Ms
          }
        })) : this._onMeshTargetChangedObserver && Ms.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ss) {
        this._attachedCamera = ss, this._onAfterCheckInputsObserver = ss.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(ss) {
        return !!this._attachedCamera && (this._attachedCamera.radius === ss && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(ss) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (is.EasingFunction.setEasingMode(is.EasingMode), this._radiusBounceTransition = Os.e.CreateAnimation("radius", Os.e.ANIMATIONTYPE_FLOAT, 60, is.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Ms = Os.e.TransitionTo("radius", this._attachedCamera.radius + ss, this._attachedCamera, this._attachedCamera.kN(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Ms && this._animatables.push(Ms)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    is.EasingFunction = new class extends Bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = ss
      }
      easeInCore(ss) {
        const Ms = Math.max(0, this.amplitude);
        return Math.pow(ss, 3) - ss * Ms * Math.sin(3.141592653589793 * ss)
      }
    }(.3), is.EasingMode = Bs.EASINGMODE_EASEOUT;
    class Ds {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Ys.d, this._mode = Ds.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(ss) {
        this._mode = ss
      }
      get mode() {
        return this._mode
      }
      set radiusScale(ss) {
        this._radiusScale = ss
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(ss) {
        this._positionScale = ss
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(ss) {
        this._defaultElevation = ss
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(ss) {
        this._elevationReturnTime = ss
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(ss) {
        this._elevationReturnWaitTime = ss
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(ss) {
        this._zoomStopsAnimation = ss
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(ss) {
        this._framingTime = ss
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ss) {
        this._attachedCamera = ss;
        const Ms = this._attachedCamera.kN();
        Ds.EasingFunction.setEasingMode(Ds.EasingMode), this._onPrePointerObservableObserver = Ms.onPrePointerObservable.add((ss => {
          ss.type !== zs.e.POINTERDOWN ? ss.type === zs.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = ss.onMeshTargetChangedObservable.add((ss => {
          ss && ss.mw && this.zoomOnMesh(ss, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = ss.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ss = this._attachedCamera.kN();
        this._onPrePointerObservableObserver && ss.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ss.computeWorldMatrix(!0);
        const Ps = ss.mw().boundingBox;
        this.zoomOnBoundingInfo(Ps.minimumWorld, Ps.maximumWorld, Ms, qs)
      }
      zoomOnMeshHierarchy(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ss.computeWorldMatrix(!0);
        const Ps = ss.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(Ps.min, Ps.max, Ms, qs)
      }
      zoomOnMeshesHierarchy(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Ps = new bs.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          as = new bs.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let Ys = 0; Ys < ss.length; Ys++) {
          const Ms = ss[Ys].getHierarchyBoundingVectors(!0);
          bs.l.CheckExtends(Ms.min, Ps, as), bs.l.CheckExtends(Ms.max, Ps, as)
        }
        this.zoomOnBoundingInfo(Ps, as, Ms, qs)
      }
      zoomOnBoundingInfo(ss, Ms) {
        let qs, Ps = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const Ys = ss.y,
          gs = Ys + (Ms.y - Ys) * this._positionScale,
          vs = Ms.subtract(ss).scale(.5);
        if (!isFinite(gs)) return !1;
        if (Ps) qs = new bs.l(0, gs, 0);
        else {
          const Ms = ss.add(vs);
          qs = new bs.l(Ms.x, gs, Ms.z)
        }
        this._vectorTransition || (this._vectorTransition = Os.e.CreateAnimation("target", Os.e.ANIMATIONTYPE_VECTOR3, 60, Ds.EasingFunction)), this._betaIsAnimating = !0;
        let Fs = Os.e.TransitionTo("target", qs, this._attachedCamera, this._attachedCamera.kN(), 60, this._vectorTransition, this._framingTime);
        Fs && this._animatables.push(Fs);
        let zs = 0;
        if (this._mode === Ds.FitFrustumSidesMode) {
          const qs = this._calculateLowerRadiusFromModelBoundingSphere(ss, Ms);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = vs.length() + this._attachedCamera.minZ), zs = qs
        } else this._mode === Ds.IgnoreBoundsSizeMode && (zs = this._calculateLowerRadiusFromModelBoundingSphere(ss, Ms), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const qs = Ms.subtract(ss).length();
          this._attachedCamera.panningSensibility = 5e3 / qs, this._attachedCamera.wheelPrecision = 100 / zs
        }
        return this._radiusTransition || (this._radiusTransition = Os.e.CreateAnimation("radius", Os.e.ANIMATIONTYPE_FLOAT, 60, Ds.EasingFunction)), Fs = Os.e.TransitionTo("radius", zs, this._attachedCamera, this._attachedCamera.kN(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), as && as(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), Fs && this._animatables.push(Fs), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(ss, Ms) {
        const qs = this._attachedCamera;
        if (!qs) return 0;
        let Ps = qs._calculateLowerRadiusFromModelBoundingSphere(ss, Ms, this._radiusScale);
        return qs.lowerRadiusLimit && this._mode === Ds.IgnoreBoundsSizeMode && (Ps = Ps < qs.lowerRadiusLimit ? qs.lowerRadiusLimit : Ps), qs.upperRadiusLimit && (Ps = Ps > qs.upperRadiusLimit ? qs.upperRadiusLimit : Ps), Ps
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const ss = Xs.b.Now - this._lastInteractionTime,
          Ms = .5 * Math.PI - this._defaultElevation,
          qs = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > qs && ss >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = Os.e.CreateAnimation("beta", Os.e.ANIMATIONTYPE_FLOAT, 60, Ds.EasingFunction));
          const ss = Os.e.TransitionTo("beta", Ms, this._attachedCamera, this._attachedCamera.kN(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          ss && this._animatables.push(ss)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = Xs.b.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Ds.EasingFunction = new class extends Bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = ss
      }
      easeInCore(ss) {
        return this.exponent <= 0 ? ss : (Math.exp(this.exponent * ss) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, Ds.EasingMode = Bs.EASINGMODE_EASEINOUT, Ds.IgnoreBoundsSizeMode = 0, Ds.FitFrustumSidesMode = 1;
    var ts = qs(43751),
      Gs = qs(43745),
      Zs = qs(43766),
      Us = qs(43637);
    let Qs = (() => {
        var ss;
        let Ms, qs = [],
          Ys = [];
        return ss = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, Ps.m)(this, qs, [0, 1, 2]), this._pointerInput = (0, Ps.m)(this, Ys)
          }
          attachControl(ss) {
            ss = Us.j.BackCompatCameraNoPreventDefault(arguments);
            const Ms = this.camera.hB(),
              qs = Ms.getInputElement();
            let Ps = 0,
              as = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Ys => {
              const bs = Ys.event,
                gs = "touch" === bs.pointerType;
              if (Ys.type !== zs.e.POINTERMOVE && -1 === this.buttons.indexOf(bs.button)) return;
              const vs = bs.target;
              if (this._altKey = bs.altKey, this._ctrlKey = bs.ctrlKey, this._metaKey = bs.metaKey, this._shiftKey = bs.shiftKey, this._buttonsPressed = bs.buttons, Ms.isPointerLock) {
                const ss = bs.movementX,
                  Ms = bs.movementY;
                this.onTouch(null, ss, Ms), this._pointA = null, this._pointB = null
              } else {
                if (Ys.type !== zs.e.POINTERDOWN && Ys.type !== zs.e.POINTERDOUBLETAP && gs && this._pointA?.pointerId !== bs.pointerId && this._pointB?.pointerId !== bs.pointerId) return;
                if (Ys.type !== zs.e.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !gs)
                  if (Ys.type === zs.e.POINTERDOUBLETAP) this.onDoubleTap(bs.pointerType, bs);
                  else if (Ys.type !== zs.e.POINTERUP || this._currentMousePointerIdDown !== bs.pointerId && !gs) {
                  if (Ys.type === zs.e.POINTERMOVE)
                    if (ss || bs.preventDefault(), this._pointA && null === this._pointB) {
                      const ss = bs.clientX - this._pointA.x,
                        Ms = bs.clientY - this._pointA.y;
                      this._pointA.x = bs.clientX, this._pointA.y = bs.clientY, this.onTouch(this._pointA, ss, Ms)
                    } else if (this._pointA && this._pointB) {
                    const ss = this._pointA.pointerId === bs.pointerId ? this._pointA : this._pointB;
                    ss.x = bs.clientX, ss.y = bs.clientY;
                    const Ms = this._pointA.x - this._pointB.x,
                      qs = this._pointA.y - this._pointB.y,
                      gs = Ms * Ms + qs * qs,
                      vs = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: bs.pointerId,
                        type: Ys.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, Ps, gs, as, vs), as = vs, Ps = gs
                  }
                } else {
                  try {
                    vs?.releasePointerCapture(bs.pointerId)
                  } catch (Fs) {}
                  gs || (this._pointB = null), Ms._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == bs.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == bs.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== Ps || as) && (this.onMultiTouch(this._pointA, this._pointB, Ps, 0, as, null), Ps = 0, as = null), this._currentMousePointerIdDown = -1, this.onButtonUp(bs), ss || bs.preventDefault()
                } else {
                  try {
                    vs?.setPointerCapture(bs.pointerId)
                  } catch (Fs) {}
                  if (null === this._pointA) this._pointA = {
                    x: bs.clientX,
                    y: bs.clientY,
                    pointerId: bs.pointerId,
                    type: bs.pointerType,
                    button: bs.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: bs.clientX,
                      y: bs.clientY,
                      pointerId: bs.pointerId,
                      type: bs.pointerType,
                      button: bs.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || gs || (this._currentMousePointerIdDown = bs.pointerId), this.onButtonDown(bs), ss || (bs.preventDefault(), qs && qs.focus())
                }
              }
            }, this._observer = this.camera.kN()._inputManager._addCameraPointerObserver(this._pointerInput, zs.e.POINTERDOWN | zs.e.POINTERUP | zs.e.POINTERMOVE | zs.e.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, Ps = 0, as = null, this.onLostFocus()
            }, this._contextMenuBind = ss => this.onContextMenu(ss), qs && qs.addEventListener("contextmenu", this._contextMenuBind, !1);
            const Ys = this.camera.kN().hB().getHostWindow();
            Ys && Us.j.RegisterTopRootEvents(Ys, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const ss = this.camera.kN().hB().getHostWindow();
              ss && Us.j.UnregisterTopRootEvents(ss, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.kN()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const ss = this.camera.kN().hB().getInputElement();
                ss && ss.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(ss, Ms) {}
          onTouch(ss, Ms, qs) {}
          onMultiTouch(ss, Ms, qs, Ps, as, Ys) {}
          onContextMenu(ss) {
            ss.preventDefault()
          }
          onButtonDown(ss) {}
          onButtonUp(ss) {}
          onLostFocus() {}
        }, (() => {
          const bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ms = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ss => "buttons" in ss,
              get: ss => ss.buttons,
              set: (ss, Ms) => {
                ss.buttons = Ms
              }
            },
            metadata: bs
          }, qs, Ys), bs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bs
          })
        })(), ss
      })(),
      Ws = (() => {
        var ss;
        let Ms, qs, Ys, bs = Qs,
          gs = [],
          vs = [],
          Fs = [],
          zs = [],
          Xs = [],
          ds = [];
        return ss = class extends bs {
          constructor() {
            super(...arguments), this.pinchZoom = (0, Ps.m)(this, gs, !0), this.multiTouchPanning = ((0, Ps.m)(this, vs), (0, Ps.m)(this, Fs, !0)), this.multiTouchPanAndZoom = ((0, Ps.m)(this, zs), (0, Ps.m)(this, Xs, !0)), this._isPinching = ((0, Ps.m)(this, ds), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(ss, Ms) {}
          _computeMultiTouchPanning(ss, Ms) {}
          onMultiTouch(ss, Ms, qs, Ps, as, Ys) {
            0 === qs && null === as || 0 === Ps && null === Ys || (this.multiTouchPanAndZoom ? (this._computePinchZoom(qs, Ps), this._computeMultiTouchPanning(as, Ys)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(qs, Ps), this._isPinching = !0) : this._computeMultiTouchPanning(as, Ys)) : this.multiTouchPanning ? this._computeMultiTouchPanning(as, Ys) : this.pinchZoom && this._computePinchZoom(qs, Ps))
          }
          onButtonUp(ss) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(bs[Symbol.metadata] ?? null) : void 0;
          Ms = [(0, as.M)()], qs = [(0, as.M)()], Ys = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchZoom" in ss,
              get: ss => ss.pinchZoom,
              set: (ss, Ms) => {
                ss.pinchZoom = Ms
              }
            },
            metadata: os
          }, gs, vs), (0, Ps.i)(null, null, qs, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: ss => "multiTouchPanning" in ss,
              get: ss => ss.multiTouchPanning,
              set: (ss, Ms) => {
                ss.multiTouchPanning = Ms
              }
            },
            metadata: os
          }, Fs, zs), (0, Ps.i)(null, null, Ys, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "multiTouchPanAndZoom" in ss,
              get: ss => ss.multiTouchPanAndZoom,
              set: (ss, Ms) => {
                ss.multiTouchPanAndZoom = Ms
              }
            },
            metadata: os
          }, Xs, ds), os && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: os
          })
        })(), ss
      })(),
      Es = (() => {
        var ss;
        let Ms, qs, Ys, bs, gs, vs, Fs, zs = Ws,
          Xs = [],
          ds = [],
          os = [],
          Bs = [],
          Os = [],
          is = [],
          Ds = [],
          ts = [],
          Gs = [],
          Zs = [],
          Us = [],
          Qs = [],
          Es = [],
          cs = [];
        return ss = class extends zs {
          constructor() {
            super(...arguments), this.buttons = (0, Ps.m)(this, Xs, [0, 1, 2]), this.angularSensibilityX = ((0, Ps.m)(this, ds), (0, Ps.m)(this, os, 1e3)), this.angularSensibilityY = ((0, Ps.m)(this, Bs), (0, Ps.m)(this, Os, 1e3)), this.pinchPrecision = ((0, Ps.m)(this, is), (0, Ps.m)(this, Ds, 12)), this.pinchDeltaPercentage = ((0, Ps.m)(this, ts), (0, Ps.m)(this, Gs, 0)), this.useNaturalPinchZoom = ((0, Ps.m)(this, Zs), (0, Ps.m)(this, Us, !1)), this.panningSensibility = ((0, Ps.m)(this, Qs), (0, Ps.m)(this, Es, 1e3)), this.pinchInwards = ((0, Ps.m)(this, cs), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(ss, Ms) {
            if (ss && Ms) {
              const qs = Ms.x - ss.x,
                Ps = Ms.y - ss.y,
                as = this.camera.movement.input.getEntry("pointer", "pan"),
                Ys = as?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== Ys && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -qs * Ys, this.camera.movement.panAccumulatedPixels.y += Ps * Ys)
            }
          }
          _computePinchZoom(Ms, qs) {
            const Ps = this.camera.radius || ss.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = Ps * Math.sqrt(Ms) / Math.sqrt(qs);
            else if (this.pinchDeltaPercentage) {
              const ss = .001 * (qs - Ms) * Ps * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ss
            } else {
              const ss = (qs - Ms) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ss
            }
          }
          onTouch(ss, Ms, qs) {
            const Ps = this._activeEntry ?? (this.camera.hB().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (Ps)
              if ("pan" === Ps.interaction) {
                const ss = Ps.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== ss && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Ms * ss, this.camera.movement.panAccumulatedPixels.y += qs * ss)
              } else if ("rotate" === Ps.interaction) {
              const ss = Ps.Ess ?? Ps.sensitivity ?? 1 / this.angularSensibilityX,
                as = Ps.Sss ?? Ps.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Ms * ss, this.camera.movement.rotationAccumulatedPixels.y += -qs * as
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(ss, Ms, qs, Ps, as, Ys) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(Ps) - Math.sqrt(qs)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(ss, Ms, qs, Ps, as, Ys)
          }
          onButtonDown(ss) {
            this._pointerConditions.button = ss.button, this._pointerModifiers.ctrl = ss.ctrlKey, this._pointerModifiers.alt = ss.altKey, this._pointerModifiers.shift = ss.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(ss)
          }
          onButtonUp(ss) {
            this._activeEntry = null, super.onButtonUp(ss)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const Ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(zs[Symbol.metadata] ?? null) : void 0;
          Ms = [(0, as.M)()], qs = [(0, as.M)()], Ys = [(0, as.M)()], bs = [(0, as.M)()], gs = [(0, as.M)()], vs = [(0, as.M)()], Fs = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ss => "buttons" in ss,
              get: ss => ss.buttons,
              set: (ss, Ms) => {
                ss.buttons = Ms
              }
            },
            metadata: Ws
          }, Xs, ds), (0, Ps.i)(null, null, qs, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: ss => "angularSensibilityX" in ss,
              get: ss => ss.angularSensibilityX,
              set: (ss, Ms) => {
                ss.angularSensibilityX = Ms
              }
            },
            metadata: Ws
          }, os, Bs), (0, Ps.i)(null, null, Ys, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: ss => "angularSensibilityY" in ss,
              get: ss => ss.angularSensibilityY,
              set: (ss, Ms) => {
                ss.angularSensibilityY = Ms
              }
            },
            metadata: Ws
          }, Os, is), (0, Ps.i)(null, null, bs, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchPrecision" in ss,
              get: ss => ss.pinchPrecision,
              set: (ss, Ms) => {
                ss.pinchPrecision = Ms
              }
            },
            metadata: Ws
          }, Ds, ts), (0, Ps.i)(null, null, gs, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchDeltaPercentage" in ss,
              get: ss => ss.pinchDeltaPercentage,
              set: (ss, Ms) => {
                ss.pinchDeltaPercentage = Ms
              }
            },
            metadata: Ws
          }, Gs, Zs), (0, Ps.i)(null, null, vs, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "useNaturalPinchZoom" in ss,
              get: ss => ss.useNaturalPinchZoom,
              set: (ss, Ms) => {
                ss.useNaturalPinchZoom = Ms
              }
            },
            metadata: Ws
          }, Us, Qs), (0, Ps.i)(null, null, Fs, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningSensibility" in ss,
              get: ss => ss.panningSensibility,
              set: (ss, Ms) => {
                ss.panningSensibility = Ms
              }
            },
            metadata: Ws
          }, Es, cs), Ws && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ws
          })
        })(), ss.MinimumRadiusForPinch = .001, ss
      })();
    Zs.b.ArcRotateCameraPointersInput = Es;
    var cs = qs(43723);
    let Ss = (() => {
      var ss;
      let Ms, qs, Ys, gs, vs, Fs, zs, Xs, ds, os, Bs, Os = [],
        is = [],
        Ds = [],
        ts = [],
        Gs = [],
        Zs = [],
        Qs = [],
        Ws = [],
        Es = [],
        Ss = [],
        ps = [],
        Hs = [],
        Ks = [],
        ns = [],
        Is = [],
        ks = [],
        xs = [],
        Ls = [],
        Ts = [],
        ls = [],
        As = [];
      return ss = class {
        constructor() {
          this.camera = (0, Ps.m)(this, Os), this.keysUp = (0, Ps.m)(this, is, [38]), this.keysDown = ((0, Ps.m)(this, Ds), (0, Ps.m)(this, ts, [40])), this.keysLeft = ((0, Ps.m)(this, Gs), (0, Ps.m)(this, Zs, [37])), this.keysRight = ((0, Ps.m)(this, Qs), (0, Ps.m)(this, Ws, [39])), this.keysReset = ((0, Ps.m)(this, Es), (0, Ps.m)(this, Ss, [220])), this.keysZoomIn = ((0, Ps.m)(this, ps), (0, Ps.m)(this, Hs, [187, 107])), this.keysZoomOut = ((0, Ps.m)(this, Ks), (0, Ps.m)(this, ns, [189, 109])), this.panningSensibility = ((0, Ps.m)(this, Is), (0, Ps.m)(this, ks, 50)), this.zoomingSensibility = ((0, Ps.m)(this, xs), (0, Ps.m)(this, Ls, 25)), this.angularSpeed = ((0, Ps.m)(this, Ts), (0, Ps.m)(this, ls, .01)), this._useAltToZoom = ((0, Ps.m)(this, As), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new bs.k, this._panDirection = new bs.k
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(ss) {
          this._useAltToZoom = ss, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const ss = this.camera.movement.input,
            Ms = ss.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Ms ? ss.inputMap.splice(ss.inputMap.indexOf(Ms), 1) : this._useAltToZoom && !Ms && ss.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(ss) {
          ss = Us.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.kN(), this._engine = this._scene.hB(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Ms => {
            const qs = Ms.event;
            if (!qs.metaKey)
              if (Ms.type === cs.b.KEYDOWN) {
                if (this._ctrlPressed = qs.ctrlKey, this._altPressed = qs.altKey, -1 !== this.keysUp.indexOf(qs.keyCode) || -1 !== this.keysDown.indexOf(qs.keyCode) || -1 !== this.keysLeft.indexOf(qs.keyCode) || -1 !== this.keysRight.indexOf(qs.keyCode) || -1 !== this.keysReset.indexOf(qs.keyCode) || -1 !== this.keysZoomIn.indexOf(qs.keyCode) || -1 !== this.keysZoomOut.indexOf(qs.keyCode)) {
                  -1 === this._keys.indexOf(qs.keyCode) && this._keys.push(qs.keyCode), qs.preventDefault && (ss || qs.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(qs.keyCode) || -1 !== this.keysDown.indexOf(qs.keyCode) || -1 !== this.keysLeft.indexOf(qs.keyCode) || -1 !== this.keysRight.indexOf(qs.keyCode) || -1 !== this.keysReset.indexOf(qs.keyCode) || -1 !== this.keysZoomIn.indexOf(qs.keyCode) || -1 !== this.keysZoomOut.indexOf(qs.keyCode)) {
              const Ms = this._keys.indexOf(qs.keyCode);
              Ms >= 0 && this._keys.splice(Ms, 1), qs.preventDefault && (ss || qs.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ss = this.camera,
              Ms = ss.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const qs = this._rotateDirection.set(0, 0),
              Ps = this._panDirection.set(0, 0);
            let as = 0,
              Ys = 0;
            for (let bs = 0; bs < this._keys.length; bs++) {
              const gs = this._keys[bs];
              if (this._keyboardConditions.key = gs, -1 === this.keysReset.indexOf(gs)) {
                const ss = Ms.resolveInteraction("keyboard", this._keyboardConditions);
                if (ss)
                  if ("pan" === ss.interaction) Ys = Math.max(Ys, ss.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(gs) ? Ps.x -= 1 : -1 !== this.keysRight.indexOf(gs) ? Ps.x += 1 : -1 !== this.keysUp.indexOf(gs) ? Ps.y += 1 : -1 !== this.keysDown.indexOf(gs) && (Ps.y -= 1);
                  else if ("zoom" === ss.interaction) {
                  const qs = ss.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(gs) || -1 !== this.keysZoomIn.indexOf(gs) ? Ms.handlers.zoom(qs) : -1 === this.keysDown.indexOf(gs) && -1 === this.keysZoomOut.indexOf(gs) || Ms.handlers.zoom(-qs)
                } else "rotate" === ss.interaction && (as = Math.max(as, ss.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(gs) ? qs.x -= 1 : -1 !== this.keysRight.indexOf(gs) ? qs.x += 1 : -1 !== this.keysUp.indexOf(gs) ? qs.y -= 1 : -1 !== this.keysDown.indexOf(gs) && (qs.y += 1))
              } - 1 !== this.keysReset.indexOf(gs) && ss.useInputToRestoreState && ss.restoreState()
            }
            0 === qs.x && 0 === qs.y || (qs.normalize().scaleInPlace(as), Ms.handlers.rotate(qs.x, qs.y)), 0 === Ps.x && 0 === Ps.y || (Ps.normalize().scaleInPlace(Ys), Ms.handlers.pan(Ps.x, Ps.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [(0, as.M)()], qs = [(0, as.M)()], Ys = [(0, as.M)()], gs = [(0, as.M)()], vs = [(0, as.M)()], Fs = [(0, as.M)()], zs = [(0, as.M)()], Xs = [(0, as.M)()], ds = [(0, as.M)()], os = [(0, as.M)()], Bs = [(0, as.M)()], (0, Ps.i)(ss, null, Bs, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAltToZoom" in ss,
            get: ss => ss.useAltToZoom
          },
          metadata: bs
        }, null, Os), (0, Ps.i)(null, null, Ms, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUp" in ss,
            get: ss => ss.keysUp,
            set: (ss, Ms) => {
              ss.keysUp = Ms
            }
          },
          metadata: bs
        }, is, Ds), (0, Ps.i)(null, null, qs, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDown" in ss,
            get: ss => ss.keysDown,
            set: (ss, Ms) => {
              ss.keysDown = Ms
            }
          },
          metadata: bs
        }, ts, Gs), (0, Ps.i)(null, null, Ys, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysLeft" in ss,
            get: ss => ss.keysLeft,
            set: (ss, Ms) => {
              ss.keysLeft = Ms
            }
          },
          metadata: bs
        }, Zs, Qs), (0, Ps.i)(null, null, gs, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRight" in ss,
            get: ss => ss.keysRight,
            set: (ss, Ms) => {
              ss.keysRight = Ms
            }
          },
          metadata: bs
        }, Ws, Es), (0, Ps.i)(null, null, vs, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysReset" in ss,
            get: ss => ss.keysReset,
            set: (ss, Ms) => {
              ss.keysReset = Ms
            }
          },
          metadata: bs
        }, Ss, ps), (0, Ps.i)(null, null, Fs, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysZoomIn" in ss,
            get: ss => ss.keysZoomIn,
            set: (ss, Ms) => {
              ss.keysZoomIn = Ms
            }
          },
          metadata: bs
        }, Hs, Ks), (0, Ps.i)(null, null, zs, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysZoomOut" in ss,
            get: ss => ss.keysZoomOut,
            set: (ss, Ms) => {
              ss.keysZoomOut = Ms
            }
          },
          metadata: bs
        }, ns, Is), (0, Ps.i)(null, null, Xs, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "panningSensibility" in ss,
            get: ss => ss.panningSensibility,
            set: (ss, Ms) => {
              ss.panningSensibility = Ms
            }
          },
          metadata: bs
        }, ks, xs), (0, Ps.i)(null, null, ds, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "zoomingSensibility" in ss,
            get: ss => ss.zoomingSensibility,
            set: (ss, Ms) => {
              ss.zoomingSensibility = Ms
            }
          },
          metadata: bs
        }, Ls, Ts), (0, Ps.i)(null, null, os, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: ss => "angularSpeed" in ss,
            get: ss => ss.angularSpeed,
            set: (ss, Ms) => {
              ss.angularSpeed = Ms
            }
          },
          metadata: bs
        }, ls, As), bs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bs
        })
      })(), ss
    })();
    Zs.b.ArcRotateCameraKeyboardMoveInput = Ss;
    var ps = qs(40809),
      Hs = qs(43726);
    let Ks = (() => {
      var ss;
      let Ms, qs, Ys, vs = [],
        Fs = [],
        Xs = [],
        os = [],
        Bs = [],
        Os = [];
      return ss = class {
        constructor() {
          this.wheelPrecision = (0, Ps.m)(this, vs, 3), this.zoomToMouseLocation = ((0, Ps.m)(this, Fs), (0, Ps.m)(this, Xs, !1)), this.wheelDeltaPercentage = ((0, Ps.m)(this, os), (0, Ps.m)(this, Bs, 0)), this.customComputeDeltaFromMouseWheel = ((0, Ps.m)(this, Os), null), this._viewOffset = new bs.l(0, 0, 0), this._globalOffset = new bs.l(0, 0, 0), this._inertialPanning = bs.l.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(ss, Ms) {
          let qs;
          const Ps = .01 * ss * this.wheelDeltaPercentage * Ms;
          return qs = ss > 0 ? Ps / (1 + this.wheelDeltaPercentage) : Ps * (1 + this.wheelDeltaPercentage), qs
        }
        attachControl(ss) {
          ss = Us.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = Ms => {
            if (Ms.type !== zs.e.POINTERWHEEL) return;
            const qs = Ms.event;
            let Ps;
            const as = qs.deltaMode === Hs.d.DOM_DELTA_LINE ? 40 : 1,
              Ys = -qs.deltaY * as;
            if (this.customComputeDeltaFromMouseWheel) Ps = this.customComputeDeltaFromMouseWheel(Ys, this, qs);
            else if (this.wheelDeltaPercentage) {
              if (Ps = this._computeDeltaFromMouseWheelLegacyEvent(Ys, this.camera.radius), Ps > 0) {
                const ss = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Ms = this.camera.radius,
                  qs = ss + Ps;
                for (let Ps = 0; Ps < 20 && !(Ms <= qs) && !(Math.abs(qs * this.camera.inertia) < .001); Ps++) Ms -= qs, qs *= this.camera.inertia;
                Ms = (0, gs.Clamp)(Ms, 0, Number.MAX_VALUE), Ps = this._computeDeltaFromMouseWheelLegacyEvent(Ys, Ms)
              }
            } else {
              const ss = this.camera.movement.input.getEntry("wheel", "zoom");
              Ps = Ys * (ss?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            Ps && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(Ps)) : this.camera.movement.zoomAccumulatedPixels += Ps), qs.preventDefault && (ss || qs.preventDefault())
          }, this._observer = this.camera.kN()._inputManager._addCameraPointerObserver(this._wheel, zs.e.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.lqs(0)
        }
        detachControl() {
          this._observer && (this.camera.kN()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const ss = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(ss.inertialAlphaOffset) + Math.abs(ss.inertialBetaOffset) + Math.abs(ss.inertialRadiusOffset)) {
            this._updateHitPlane(), ss.target.addInPlace(this._inertialPanning), ss.radius -= this._zoomToMouseRadiusOffset;
            const Ms = ss.movement.getFrameIndependentDecay(ss.inertia);
            this._inertialPanning.scaleInPlace(Ms), this._zoomToMouseRadiusOffset *= Ms, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < ds.c && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const ss = this.camera,
            Ms = ss.target.subtract(ss.position);
          this._hitPlane = ps.b.FromPositionAndNormal(ss.target, Ms)
        }
        _getPosition() {
          const ss = this.camera,
            Ms = ss.kN(),
            qs = Ms.createPickingRay(Ms.pointerX, Ms.pointerY, bs.c.Identity(), ss, !1);
          0 === ss.targetScreenOffset.x && 0 === ss.targetScreenOffset.y || (this._viewOffset.set(ss.targetScreenOffset.x, ss.targetScreenOffset.y, 0), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), this._globalOffset = bs.l.TransformNormal(this._viewOffset, ss._cameraTransformMatrix), qs.origin.addInPlace(this._globalOffset));
          let Ps = 0;
          return this._hitPlane && (Ps = qs.intersectsPlane(this._hitPlane) ?? 0), qs.origin.addInPlace(qs.direction.scaleInPlace(Ps))
        }
        _zoomToMouse(ss) {
          const Ms = this.camera,
            qs = 1 - Ms.inertia,
            Ps = Ms.movement.getFrameIndependentInputScale(Ms.inertia);
          if (Ms.lowerRadiusLimit) {
            const as = Ms.lowerRadiusLimit ?? 0;
            Ms.radius - (this._zoomToMouseRadiusOffset + ss * Ps) / qs < as && (ss = ((Ms.radius - as) * qs - this._zoomToMouseRadiusOffset) / Ps)
          }
          if (Ms.upperRadiusLimit) {
            const as = Ms.upperRadiusLimit ?? 0;
            Ms.radius - (this._zoomToMouseRadiusOffset + ss * Ps) / qs > as && (ss = ((Ms.radius - as) * qs - this._zoomToMouseRadiusOffset) / Ps)
          }
          const as = ss / qs / Ms.radius,
            Ys = this._getPosition(),
            gs = bs.i.uB[6];
          Ys.subtractToRef(Ms.target, gs), gs.scaleInPlace(as), gs.scaleInPlace(qs), gs.scaleInPlace(Ps), this._inertialPanning.addInPlace(gs), this._zoomToMouseRadiusOffset += ss * Ps
        }
        _zeroIfClose(ss) {
          Math.abs(ss.x) < ds.c && (ss.x = 0), Math.abs(ss.y) < ds.c && (ss.y = 0), Math.abs(ss.z) < ds.c && (ss.z = 0)
        }
      }, (() => {
        const bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [(0, as.M)()], qs = [(0, as.M)()], Ys = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecision" in ss,
            get: ss => ss.wheelPrecision,
            set: (ss, Ms) => {
              ss.wheelPrecision = Ms
            }
          },
          metadata: bs
        }, vs, Fs), (0, Ps.i)(null, null, qs, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: ss => "zoomToMouseLocation" in ss,
            get: ss => ss.zoomToMouseLocation,
            set: (ss, Ms) => {
              ss.zoomToMouseLocation = Ms
            }
          },
          metadata: bs
        }, Xs, os), (0, Ps.i)(null, null, Ys, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelDeltaPercentage" in ss,
            get: ss => ss.wheelDeltaPercentage,
            set: (ss, Ms) => {
              ss.wheelDeltaPercentage = Ms
            }
          },
          metadata: bs
        }, Bs, Os), bs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bs
        })
      })(), ss
    })();
    Zs.b.ArcRotateCameraMouseWheelInput = Ks;
    var ns, Is, ks = qs(43408);
    class xs extends Zs.f {
      constructor(ss) {
        super(ss)
      }
      addMouseWheel() {
        return this.add(new Ks), this
      }
      addPointers() {
        return this.add(new Es), this
      }
      addKeyboard() {
        return this.add(new Ss), this
      }
    }(ns = xs.prototype).addVRDeviceOrientation ?? (ns.addVRDeviceOrientation = (0, ks.k)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (Is = xs.prototype).addGamepad ?? (Is.addGamepad = (0, ks.k)("ArcRotateCameraInputsManager", "addGamepad"));
    var Ls = qs(40115),
      Ts = qs(43761),
      ls = qs(43764);
    class As extends Ts.d {
      constructor(ss, Ms, qs) {
        super(ss, Ms, qs), this.input = new ls.c({
          pan: (ss, Ms) => {
            this.panAccumulatedPixels.x += ss, this.panAccumulatedPixels.y += Ms
          },
          rotate: (ss, Ms) => {
            this.rotationAccumulatedPixels.x += ss, this.rotationAccumulatedPixels.y += Ms
          },
          zoom: ss => {
            this.zoomAccumulatedPixels += ss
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

    function fs(ss, Ms) {
      return isNaN(ss) ? Ms : ss
    }
    let Rs = (() => {
        var ss;
        let Ms, qs, vs, zs, Xs, Bs, Os, Zs, Qs, Ws, Es, cs, Ss, ps, Hs, Ks, ns, Is, ks, Ls, Ts, ls, Rs, ys, Cs, es, hs, Ns, us = Gs.e,
          Vs = [],
          ws = [],
          rs = [],
          ms = [],
          sM = [],
          MM = [],
          qM = [],
          PM = [],
          aM = [],
          YM = [],
          bM = [],
          gM = [],
          vM = [],
          FM = [],
          zM = [],
          XM = [],
          dM = [],
          oM = [],
          BM = [],
          OM = [],
          JM = [],
          iM = [],
          DM = [],
          tM = [],
          GM = [],
          ZM = [],
          UM = [],
          QM = [],
          WM = [],
          EM = [],
          cM = [],
          SM = [],
          pM = [],
          HM = [],
          KM = [],
          nM = [],
          IM = [],
          kM = [],
          xM = [],
          LM = [],
          TM = [],
          lM = [],
          AM = [],
          fM = [],
          RM = [],
          yM = [],
          CM = [];
        return ss = class extends us {
          get target() {
            return this.DX
          }
          set target(ss) {
            this.setTarget(ss)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(ss) {
            ss && this.setTarget(ss)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(ss) {
            this.setPosition(ss)
          }
          set upVector(ss) {
            this._upToYMatrix || (this._yToUpMatrix = new bs.c, this._upToYMatrix = new bs.c, this._upVector = bs.l.Zero()), ss.normalize(), this._upVector.uL(ss), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            bs.c.RotationAlignToRef(bs.l.UpReadOnly, this._upVector, this._yToUpMatrix), bs.c.RotationAlignToRef(this._upVector, bs.l.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const ss = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(ss) < this._rotationEpsilon ? 0 : ss
          }
          set inertialAlphaOffset(ss) {
            this._inertialAlphaOffset = ss, 0 === ss && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const ss = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(ss) < this._rotationEpsilon ? 0 : ss
          }
          set inertialBetaOffset(ss) {
            this._inertialBetaOffset = ss, 0 === ss && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const ss = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(ss) < this._rotationEpsilon ? 0 : ss
          }
          set inertialRadiusOffset(ss) {
            this._inertialRadiusOffset = ss, 0 === ss && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(ss) {
            this._panningInertia = ss, this.movement && (this.movement.panInertia = ss)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(ss) {
            this._inertia = ss, this.movement && (this.movement.rotationInertia = ss, this.movement.zoomInertia = ss)
          }
          get angularSensibilityX() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.angularSensibilityX : 0
          }
          set angularSensibilityX(ss) {
            const Ms = this.inputs.attached.pointers;
            Ms && (Ms.angularSensibilityX = ss)
          }
          get angularSensibilityY() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.angularSensibilityY : 0
          }
          set angularSensibilityY(ss) {
            const Ms = this.inputs.attached.pointers;
            Ms && (Ms.angularSensibilityY = ss)
          }
          get pinchPrecision() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.pinchPrecision : 0
          }
          set pinchPrecision(ss) {
            const Ms = this.inputs.attached.pointers;
            Ms && (Ms.pinchPrecision = ss)
          }
          get pinchDeltaPercentage() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(ss) {
            const Ms = this.inputs.attached.pointers;
            Ms && (Ms.pinchDeltaPercentage = ss)
          }
          get useNaturalPinchZoom() {
            const ss = this.inputs.attached.pointers;
            return !!ss && ss.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(ss) {
            const Ms = this.inputs.attached.pointers;
            Ms && (Ms.useNaturalPinchZoom = ss)
          }
          get panningSensibility() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.panningSensibility : 0
          }
          set panningSensibility(ss) {
            const Ms = this.inputs.attached.pointers;
            Ms && (Ms.panningSensibility = ss)
          }
          get keysUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUp : []
          }
          set keysUp(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysUp = ss)
          }
          get keysDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDown : []
          }
          set keysDown(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysDown = ss)
          }
          get keysLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysLeft : []
          }
          set keysLeft(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysLeft = ss)
          }
          get keysRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRight : []
          }
          set keysRight(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysRight = ss)
          }
          get wheelPrecision() {
            const ss = this.inputs.attached.mousewheel;
            return ss ? ss.wheelPrecision : 0
          }
          set wheelPrecision(ss) {
            const Ms = this.inputs.attached.mousewheel;
            Ms && (Ms.wheelPrecision = ss)
          }
          get zoomToMouseLocation() {
            const ss = this.inputs.attached.mousewheel;
            return !!ss && ss.zoomToMouseLocation
          }
          set zoomToMouseLocation(ss) {
            const Ms = this.inputs.attached.mousewheel;
            Ms && (Ms.zoomToMouseLocation = ss)
          }
          get wheelDeltaPercentage() {
            const ss = this.inputs.attached.mousewheel;
            return ss ? ss.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(ss) {
            const Ms = this.inputs.attached.mousewheel;
            Ms && (Ms.wheelDeltaPercentage = ss)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(ss) {
            this._useCtrlForPanningInternal = ss;
            const Ms = this.movement.input,
              qs = Ms.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !ss && qs ? Ms.inputMap.splice(Ms.inputMap.indexOf(qs), 1) : ss && !qs && Ms.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const Ps = Ms.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !ss && Ps ? Ms.inputMap.splice(Ms.inputMap.indexOf(Ps), 1) : ss && !Ps && Ms.addEntry({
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
          set _panningMouseButton(ss) {
            this._panningMouseButtonInternal = ss;
            const Ms = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Ms && (Ms.button = ss)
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
          set useBouncingBehavior(ss) {
            ss !== this.useBouncingBehavior && (ss ? (this._bouncingBehavior = new is, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(ss) {
            ss !== this.useFramingBehavior && (ss ? (this._framingBehavior = new Ds, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(ss) {
            ss !== this.useAutoRotationBehavior && (ss ? (this._autoRotationBehavior = new os, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(ss, Ms, qs, as, gs, vs) {
            var Fs;
            let zs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(ss, bs.l.Zero(), vs, zs), Fs = this, this.alpha = ((0, Ps.m)(this, Vs), (0, Ps.m)(this, ws, void 0)), this.beta = ((0, Ps.m)(this, rs), (0, Ps.m)(this, ms, void 0)), this.radius = ((0, Ps.m)(this, sM), (0, Ps.m)(this, MM, void 0)), this.overrideCloneAlphaBetaRadius = ((0, Ps.m)(this, qM), (0, Ps.m)(this, PM, void 0)), this.DX = ((0, Ps.m)(this, aM), (0, Ps.m)(this, YM, void 0)), this._targetHost = ((0, Ps.m)(this, bM), (0, Ps.m)(this, gM, void 0)), this._upToYMatrix = (0, Ps.m)(this, vM), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, Ps.m)(this, FM, null), this.upperAlphaLimit = ((0, Ps.m)(this, zM), (0, Ps.m)(this, XM, null)), this.lowerBetaLimit = ((0, Ps.m)(this, dM), (0, Ps.m)(this, oM, .01)), this.upperBetaLimit = ((0, Ps.m)(this, BM), (0, Ps.m)(this, OM, Math.PI - .01)), this.lowerRadiusLimit = ((0, Ps.m)(this, JM), (0, Ps.m)(this, iM, null)), this.upperRadiusLimit = ((0, Ps.m)(this, DM), (0, Ps.m)(this, tM, null)), this.lowerTargetYLimit = ((0, Ps.m)(this, GM), (0, Ps.m)(this, ZM, -1 / 0)), this.inertialPanningX = ((0, Ps.m)(this, UM), (0, Ps.m)(this, QM, 0)), this.inertialPanningY = ((0, Ps.m)(this, WM), (0, Ps.m)(this, EM, 0)), this.pinchToPanMaxDistance = ((0, Ps.m)(this, cM), (0, Ps.m)(this, SM, 20)), this.panningDistanceLimit = ((0, Ps.m)(this, pM), (0, Ps.m)(this, HM, null)), this.panningOriginTarget = ((0, Ps.m)(this, KM), (0, Ps.m)(this, nM, bs.l.Zero())), this._panningInertia = ((0, Ps.m)(this, IM), .9), this._inertia = .9, this.zoomOnFactor = (0, Ps.m)(this, kM, 1), this.targetScreenOffset = ((0, Ps.m)(this, xM), (0, Ps.m)(this, LM, bs.k.Zero())), this.allowUpsideDown = ((0, Ps.m)(this, TM), (0, Ps.m)(this, lM, !0)), this.useInputToRestoreState = ((0, Ps.m)(this, AM), (0, Ps.m)(this, fM, !0)), this.restoreStateInterpolationFactor = ((0, Ps.m)(this, RM), (0, Ps.m)(this, yM, 0)), this._currentInterpolationFactor = ((0, Ps.m)(this, CM), 0), this._viewMatrix = new bs.c, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new bs.l(1, 1, 0), this._transformedDirection = new bs.l, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Ys.d, this.checkCollisions = !1, this.collisionRadius = new bs.l(.5, .5, .5), this._previousPosition = bs.l.Zero(), this._collisionVelocity = bs.l.Zero(), this._newPosition = bs.l.Zero(), this._computationVector = bs.l.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new bs.l(NaN, NaN, NaN), this._goalTargetScreenOffset = new bs.k(NaN, NaN), this._onCollisionPositionChange = function(ss, Ms) {
              let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              qs ? (Fs.setPosition(Ms), Fs.Kd && Fs.Kd(qs)) : Fs._previousPosition.uL(Fs._position);
              const Ps = Math.cos(Fs.alpha),
                as = Math.sin(Fs.alpha),
                Ys = Math.cos(Fs.beta);
              let bs = Math.sin(Fs.beta);
              0 === bs && (bs = 1e-4);
              const gs = Fs._getTargetPosition();
              Fs._computationVector.BPs(Fs.radius * Ps * bs, Fs.radius * Ys, Fs.radius * as * bs), gs.addToRef(Fs._computationVector, Fs._newPosition), Fs._position.uL(Fs._newPosition);
              let vs = Fs.upVector;
              Fs.allowUpsideDown && Fs.beta < 0 && (vs = vs.clone(), vs = vs.zJ()), Fs._computeViewMatrix(Fs._position, gs, vs), Fs._viewMatrix.addAtIndex(12, Fs.targetScreenOffset.x), Fs._viewMatrix.addAtIndex(13, Fs.targetScreenOffset.y), Fs._collisionTriggered = !1
            }, this.DX = bs.l.Zero(), gs && this.setTarget(gs), this.alpha = Ms, this.beta = qs, this.radius = as, this.getViewMatrix(), this.inputs = new xs(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new As(this.kN(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.DX = new bs.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = bs.k.Zero()
          }
          _updateCache(ss) {
            ss || super._updateCache(), this._cache.DX.uL(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.uL(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const ss = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? ss.addToRef(this._targetBoundingCenter, this.DX) : this.DX.uL(ss)
            }
            const ss = this._getLockedTargetPosition();
            return ss || this.DX
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > ds.c && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              Ys = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Ys ? this._currentInterpolationFactor = Ys : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = fs(ss, this._goalAlpha), this._goalBeta = fs(Ms, this._goalBeta), this._goalRadius = fs(qs, this._goalRadius), this._goalTarget.set(fs(Ps.x, this._goalTarget.x), fs(Ps.y, this._goalTarget.y), fs(Ps.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(fs(as.x, this._goalTargetScreenOffset.x), fs(as.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, gs.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, gs.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, gs.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, gs.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.DX.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(ss, Ms) {
            let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const as = arguments;
            Ms = Us.j.BackCompatCameraNoPreventDefault(as), this._useCtrlForPanning = qs, this._panningMouseButton = Ps, "boolean" === typeof as[0] && (as.length > 1 && (this._useCtrlForPanning = as[1]), as.length > 2 && (this._panningMouseButton = as[2])), this.inputs.attachElement(Ms), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(ss, Ms, qs) {
            const Ps = this.invertRotation ? -1 : 1;
            let as = ss * this._calculateHandednessMultiplier();
            this.beta < 0 && (as *= -1), this.alpha += as * Ps, this.beta += Ms * Ps, this.radius -= qs
          }
          _applyPanDelta(ss, Ms) {
            const qs = bs.i.uB[0].BPs(ss, Ms, Ms);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), qs.multiplyInPlace(this.panningAxis), bs.l.TransformNormalToRef(qs, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const ss = this.upVector,
                Ms = bs.l.CrossToRef(this._transformedDirection, ss, this._transformedDirection);
              bs.l.CrossToRef(ss, Ms, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.DX);
                bs.l.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.DX.uL(this._transformedDirection)
              } else {
                if (this.parent) {
                  const ss = bs.i.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(ss), ss.transposeToRef(ss), bs.l.TransformCoordinatesToRef(this._transformedDirection, ss, this._transformedDirection)
                }
                this.DX.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let ss = !1;
            this.movement.computeCurrentFrameDeltas();
            const Ms = this.movement.rotationDeltaCurrentFrame,
              qs = this.movement.zoomDeltaCurrentFrame,
              Ps = this.movement.panDeltaCurrentFrame;
            if (0 === Ms.x && 0 === Ms.y && 0 === qs && 0 === Ps.x && 0 === Ps.y || (ss = !0, 0 === Ms.x && 0 === Ms.y && 0 === qs || this._applyRotationAndZoomDelta(Ms.x, Ms.y, qs), 0 === Ps.x && 0 === Ps.y || this._applyPanDelta(Ps.x, Ps.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), ss = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Ms = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Ms && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Ms && (this.inertialPanningY = 0), ss = !0
            }
            if (ss) this.stopInterpolation();
            else if (this._isInterpolating) {
              let ss = !1;
              const Ms = this._scene.hB().getDeltaTime() / 1e3,
                qs = 1 - Math.pow(2, -Ms / this._currentInterpolationFactor),
                Ps = fs(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Ms = bs.i.uB[0].set(fs(this._goalTarget.x, this.DX.x), fs(this._goalTarget.y, this.DX.y), fs(this._goalTarget.z, this.DX.z));
                bs.l.LerpToRef(this.target, Ms, qs, this.DX), 10 * bs.l.Distance(this.target, Ms) / Ps < ds.c ? (this._goalTarget.set(NaN, NaN, NaN), this.target.uL(Ms), this.setTarget(this.target, !1, !0, !0)) : ss = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Ms = bs.f.RotationAlphaBetaGammaToRef(fs(this._goalAlpha, this.alpha), fs(this._goalBeta, this.beta), 0, bs.i.Quaternion[0]),
                  Ps = bs.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, bs.i.Quaternion[1]),
                  as = bs.f.SlerpToRef(Ps, Ms, qs, bs.i.Quaternion[2]);
                as.normalize();
                const Ys = as.toAlphaBetaGammaToRef(bs.i.uB[0]);
                if (this.alpha = Ys.x, this.beta = Ys.y, as.isApprox(Ms, ds.c / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const ss = Ms.toAlphaBetaGammaToRef(bs.i.uB[0]);
                  this.alpha = ss.x, this.beta = ss.y
                } else ss = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (Ps - this.radius) * qs, Math.abs(Ps / this.radius - 1) < ds.c ? (this._goalRadius = NaN, this.radius = Ps) : ss = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Ms = bs.i.Vector2[0].set(fs(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), fs(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                bs.k.LerpToRef(this.targetScreenOffset, Ms, qs, this.targetScreenOffset), bs.k.Distance(this.targetScreenOffset, Ms) < ds.c ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.uL(Ms)) : ss = !0
              }
              this._isInterpolating = ss
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || bs.l.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const ss = this.alpha;
            var Ms, qs;
            this.alpha = function(ss) {
              let Ms = Math.PI / 2;
              return 0 === ss.x && 0 === ss.z || (Ms = Math.acos(ss.x / Math.sqrt(Math.pow(ss.x, 2) + Math.pow(ss.z, 2)))), ss.z < 0 && (Ms = 2 * Math.PI - Ms), Ms
            }(this._computationVector), this.beta = (Ms = this._computationVector.y, qs = this.radius, Math.acos(Ms / qs));
            const Ps = Math.round((ss - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * Ps * Math.PI, this._checkLimits()
          }
          setPosition(ss) {
            this._position.equals(ss) || (this._position.uL(ss), this.rebuildAnglesAndRadius())
          }
          setTarget(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (Ps = this.overrideCloneAlphaBetaRadius ?? Ps, ss.computeWorldMatrix) Ms && ss.mw ? this._targetBoundingCenter = ss.mw().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, ss.computeWorldMatrix(), this._targetHost = ss, this.DX = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Ms = ss,
                Ps = this._getTargetPosition();
              if (Ps && !qs && Ps.equals(Ms)) return;
              this._targetHost = null, this.DX = Ms, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            Ps || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const ss = Math.cos(this.alpha),
              Ms = Math.sin(this.alpha),
              qs = Math.cos(this.beta);
            let Ps = Math.sin(this.beta);
            0 === Ps && (Ps = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const as = this._getTargetPosition();
            if (this._computationVector.BPs(this.radius * ss * Ps, this.radius * qs, this.radius * Ms * Ps), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || bs.l.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), as.addToRef(this._computationVector, this._newPosition), this.kN().collisionsEnabled && this.checkCollisions) {
              const ss = this.kN().collisionCoordinator;
              this._collider || (this._collider = ss.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, ss.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.uL(this._newPosition);
              let ss = this.upVector;
              this.allowUpsideDown && Ps < 0 && (ss = ss.zJ()), this._computeViewMatrix(this._position, as, ss), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.uL(as), this._viewMatrix
          }
          zoomOn(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            ss = ss || this.kN().meshes;
            const qs = Fs.b.MinMax(ss);
            let Ps = this._calculateLowerRadiusFromModelBoundingSphere(qs.min, qs.max);
            if (Ps = Math.max(Math.min(Ps, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = Ps * this.zoomOnFactor, this.mode === ts.b.ORTHOGRAPHIC_CAMERA) {
              const ss = this.kN().hB().getAspectRatio(this),
                Ms = Ps * this.zoomOnFactor / 2;
              this.orthoLeft = -Ms * ss, this.orthoRight = Ms * ss, this.orthoBottom = -Ms, this.orthoTop = Ms
            }
            this.focusOn({
              min: qs.min,
              max: qs.max,
              distance: Ps
            }, Ms)
          }
          focusOn(ss) {
            let Ms, qs, Ps = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === ss.min) {
              const Ps = ss || this.kN().meshes;
              Ms = Fs.b.MinMax(Ps), qs = bs.l.Distance(Ms.min, Ms.max)
            } else {
              Ms = ss, qs = ss.distance
            }
            this.DX = Fs.b.Center(Ms), Ps || (this.maxZ = 2 * qs)
          }
          createRigCamera(Ms, qs) {
            let Ps = 0;
            switch (this.cameraRigMode) {
              case ts.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case ts.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case ts.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case ts.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case ts.b.RIG_MODE_VR:
                Ps = this._cameraRigParams.stereoHalfAngle * (0 === qs ? 1 : -1);
                break;
              case ts.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                Ps = this._cameraRigParams.stereoHalfAngle * (0 === qs ? -1 : 1)
            }
            const as = new ss(Ms, this.alpha + Ps, this.beta, this.radius, this.DX, this.kN());
            return as._cameraRigParams = {}, as.isRigCamera = !0, as.rigParent = this, as.upVector = this.upVector, as.mode = this.mode, as.orthoLeft = this.orthoLeft, as.orthoRight = this.orthoRight, as.orthoBottom = this.orthoBottom, as.orthoTop = this.orthoTop, as
          }
          _updateRigCameras() {
            const ss = this._rigCameras[0],
              Ms = this._rigCameras[1];
            switch (ss.beta = Ms.beta = this.beta, this.cameraRigMode) {
              case ts.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case ts.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case ts.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case ts.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case ts.b.RIG_MODE_VR:
                ss.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Ms.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case ts.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                ss.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Ms.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(ss, Ms) {
            let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const Ps = bs.l.Distance(ss, Ms),
              as = this.kN().hB().getAspectRatio(this),
              Ys = Math.tan(this.fov / 2),
              gs = Ys * as,
              vs = .5 * Ps * qs,
              Fs = vs * Math.sqrt(1 + 1 / (gs * gs)),
              zs = vs * Math.sqrt(1 + 1 / (Ys * Ys));
            return Math.max(Fs, zs)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(us[Symbol.metadata] ?? null) : void 0;
          Ms = [(0, as.M)()], qs = [(0, as.M)()], vs = [(0, as.M)()], zs = [(0, as.M)()], Xs = [(0, as.L)("target")], Bs = [(0, as.A)("targetHost")], Os = [(0, as.M)()], Zs = [(0, as.M)()], Qs = [(0, as.M)()], Ws = [(0, as.M)()], Es = [(0, as.M)()], cs = [(0, as.M)()], Ss = [(0, as.M)()], ps = [(0, as.M)()], Hs = [(0, as.M)()], Ks = [(0, as.M)()], ns = [(0, as.M)()], Is = [(0, as.M)()], ks = [(0, as.M)()], Ls = [(0, as.M)()], Ts = [(0, as.L)()], ls = [(0, as.M)()], Rs = [(0, as.M)()], ys = [(0, as.M)()], Cs = [(0, as.I)()], es = [(0, as.M)()], hs = [(0, as.M)()], Ns = [(0, as.M)()], (0, Ps.i)(ss, null, Os, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialAlphaOffset" in ss,
              get: ss => ss.inertialAlphaOffset
            },
            metadata: Ys
          }, null, Vs), (0, Ps.i)(ss, null, Zs, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialBetaOffset" in ss,
              get: ss => ss.inertialBetaOffset
            },
            metadata: Ys
          }, null, Vs), (0, Ps.i)(ss, null, Qs, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialRadiusOffset" in ss,
              get: ss => ss.inertialRadiusOffset
            },
            metadata: Ys
          }, null, Vs), (0, Ps.i)(ss, null, ls, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningInertia" in ss,
              get: ss => ss.panningInertia
            },
            metadata: Ys
          }, null, Vs), (0, Ps.i)(ss, null, Rs, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: ss => "zoomToMouseLocation" in ss,
              get: ss => ss.zoomToMouseLocation
            },
            metadata: Ys
          }, null, Vs), (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "alpha" in ss,
              get: ss => ss.alpha,
              set: (ss, Ms) => {
                ss.alpha = Ms
              }
            },
            metadata: Ys
          }, ws, rs), (0, Ps.i)(null, null, qs, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: ss => "beta" in ss,
              get: ss => ss.beta,
              set: (ss, Ms) => {
                ss.beta = Ms
              }
            },
            metadata: Ys
          }, ms, sM), (0, Ps.i)(null, null, vs, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: ss => "radius" in ss,
              get: ss => ss.radius,
              set: (ss, Ms) => {
                ss.radius = Ms
              }
            },
            metadata: Ys
          }, MM, qM), (0, Ps.i)(null, null, zs, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: ss => "overrideCloneAlphaBetaRadius" in ss,
              get: ss => ss.overrideCloneAlphaBetaRadius,
              set: (ss, Ms) => {
                ss.overrideCloneAlphaBetaRadius = Ms
              }
            },
            metadata: Ys
          }, PM, aM), (0, Ps.i)(null, null, Xs, {
            kind: "field",
            name: "DX",
            static: !1,
            private: !1,
            access: {
              has: ss => "DX" in ss,
              get: ss => ss.DX,
              set: (ss, Ms) => {
                ss.DX = Ms
              }
            },
            metadata: Ys
          }, YM, bM), (0, Ps.i)(null, null, Bs, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: ss => "_targetHost" in ss,
              get: ss => ss._targetHost,
              set: (ss, Ms) => {
                ss._targetHost = Ms
              }
            },
            metadata: Ys
          }, gM, vM), (0, Ps.i)(null, null, Ws, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerAlphaLimit" in ss,
              get: ss => ss.lowerAlphaLimit,
              set: (ss, Ms) => {
                ss.lowerAlphaLimit = Ms
              }
            },
            metadata: Ys
          }, FM, zM), (0, Ps.i)(null, null, Es, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperAlphaLimit" in ss,
              get: ss => ss.upperAlphaLimit,
              set: (ss, Ms) => {
                ss.upperAlphaLimit = Ms
              }
            },
            metadata: Ys
          }, XM, dM), (0, Ps.i)(null, null, cs, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerBetaLimit" in ss,
              get: ss => ss.lowerBetaLimit,
              set: (ss, Ms) => {
                ss.lowerBetaLimit = Ms
              }
            },
            metadata: Ys
          }, oM, BM), (0, Ps.i)(null, null, Ss, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperBetaLimit" in ss,
              get: ss => ss.upperBetaLimit,
              set: (ss, Ms) => {
                ss.upperBetaLimit = Ms
              }
            },
            metadata: Ys
          }, OM, JM), (0, Ps.i)(null, null, ps, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerRadiusLimit" in ss,
              get: ss => ss.lowerRadiusLimit,
              set: (ss, Ms) => {
                ss.lowerRadiusLimit = Ms
              }
            },
            metadata: Ys
          }, iM, DM), (0, Ps.i)(null, null, Hs, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperRadiusLimit" in ss,
              get: ss => ss.upperRadiusLimit,
              set: (ss, Ms) => {
                ss.upperRadiusLimit = Ms
              }
            },
            metadata: Ys
          }, tM, GM), (0, Ps.i)(null, null, Ks, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerTargetYLimit" in ss,
              get: ss => ss.lowerTargetYLimit,
              set: (ss, Ms) => {
                ss.lowerTargetYLimit = Ms
              }
            },
            metadata: Ys
          }, ZM, UM), (0, Ps.i)(null, null, ns, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialPanningX" in ss,
              get: ss => ss.inertialPanningX,
              set: (ss, Ms) => {
                ss.inertialPanningX = Ms
              }
            },
            metadata: Ys
          }, QM, WM), (0, Ps.i)(null, null, Is, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialPanningY" in ss,
              get: ss => ss.inertialPanningY,
              set: (ss, Ms) => {
                ss.inertialPanningY = Ms
              }
            },
            metadata: Ys
          }, EM, cM), (0, Ps.i)(null, null, ks, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchToPanMaxDistance" in ss,
              get: ss => ss.pinchToPanMaxDistance,
              set: (ss, Ms) => {
                ss.pinchToPanMaxDistance = Ms
              }
            },
            metadata: Ys
          }, SM, pM), (0, Ps.i)(null, null, Ls, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningDistanceLimit" in ss,
              get: ss => ss.panningDistanceLimit,
              set: (ss, Ms) => {
                ss.panningDistanceLimit = Ms
              }
            },
            metadata: Ys
          }, HM, KM), (0, Ps.i)(null, null, Ts, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningOriginTarget" in ss,
              get: ss => ss.panningOriginTarget,
              set: (ss, Ms) => {
                ss.panningOriginTarget = Ms
              }
            },
            metadata: Ys
          }, nM, IM), (0, Ps.i)(null, null, ys, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: ss => "zoomOnFactor" in ss,
              get: ss => ss.zoomOnFactor,
              set: (ss, Ms) => {
                ss.zoomOnFactor = Ms
              }
            },
            metadata: Ys
          }, kM, xM), (0, Ps.i)(null, null, Cs, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "targetScreenOffset" in ss,
              get: ss => ss.targetScreenOffset,
              set: (ss, Ms) => {
                ss.targetScreenOffset = Ms
              }
            },
            metadata: Ys
          }, LM, TM), (0, Ps.i)(null, null, es, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: ss => "allowUpsideDown" in ss,
              get: ss => ss.allowUpsideDown,
              set: (ss, Ms) => {
                ss.allowUpsideDown = Ms
              }
            },
            metadata: Ys
          }, lM, AM), (0, Ps.i)(null, null, hs, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: ss => "useInputToRestoreState" in ss,
              get: ss => ss.useInputToRestoreState,
              set: (ss, Ms) => {
                ss.useInputToRestoreState = Ms
              }
            },
            metadata: Ys
          }, fM, RM), (0, Ps.i)(null, null, Ns, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: ss => "restoreStateInterpolationFactor" in ss,
              get: ss => ss.restoreStateInterpolationFactor,
              set: (ss, Ms) => {
                ss.restoreStateInterpolationFactor = Ms
              }
            },
            metadata: Ys
          }, yM, CM), Ys && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ys
          })
        })(), ss
      })(),
      ys = !1;
    ys || (ys = !0, vs.c.AddNodeConstructor("ArcRotateCamera", ((ss, Ms) => () => new Rs(ss, 0, 0, 1, bs.l.Zero(), Ms))), (0, Ls.e)("BABYLON.ArcRotateCamera", Rs))
  },
  43774: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps.c
    });
    var Ps = qs(43782);
    (0, Ps.f)()
  },
  43782: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs,
      f: () => ds
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(40067),
      bs = qs(40196),
      gs = qs(43785),
      vs = qs(43753),
      Fs = qs(40115);
    let zs = (() => {
        var ss;
        let Ms, qs, vs = gs.e,
          Fs = [],
          zs = [],
          Xs = [],
          ds = [];
        return ss = class extends vs {
          constructor(ss, Ms, qs, as) {
            super(ss, qs, as), this.groundColor = (0, Ps.m)(this, Fs, new bs.c(0, 0, 0)), this.direction = ((0, Ps.m)(this, zs), (0, Ps.m)(this, Xs, void 0)), (0, Ps.m)(this, ds), this.direction = Ms || Ys.l.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = Ys.l.Normalize(ss.subtract(Ys.l.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, Ms) {
            const qs = Ys.l.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", qs.x, qs.y, qs.z, 0, Ms), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Ms), this
          }
          transferToNodeMaterialEffect(ss, Ms) {
            const qs = Ys.l.Normalize(this.direction);
            return ss.setFloat3(Ms, qs.x, qs.y, qs.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Ys.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return gs.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, Ms) {
            ss["HEMILIGHT" + Ms] = !0
          }
        }, (() => {
          const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(vs[Symbol.metadata] ?? null) : void 0;
          Ms = [(0, as.o)()], qs = [(0, as.L)()], (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, Ms) => {
                ss.groundColor = Ms
              }
            },
            metadata: Ys
          }, Fs, zs), (0, Ps.i)(null, null, qs, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, Ms) => {
                ss.direction = Ms
              }
            },
            metadata: Ys
          }, Xs, ds), Ys && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ys
          })
        })(), ss
      })(),
      Xs = !1;

    function ds() {
      Xs || (Xs = !0, vs.c.AddNodeConstructor("Light_Type_3", ((ss, Ms) => () => new zs(ss, Ys.l.Zero(), Ms))), (0, Fs.e)("BABYLON.HemisphericLight", zs))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);