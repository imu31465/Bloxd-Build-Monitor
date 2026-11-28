export const id = 296;
export const ids = [296];
export const modules = {
  42918: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Pt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(38578),
      Wt = bt(38548),
      Dt = bt(38584),
      Qt = bt(42037),
      Ct = bt(42224),
      Jt = bt(41990),
      Vt = bt(41723),
      pt = bt(38553);
    class It {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(tt) {
        this._zoomStopsAnimation = tt
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(tt) {
        this._idleRotationSpeed = tt
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(tt) {
        this._idleRotationWaitTime = tt
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(tt) {
        this._idleRotationSpinupTime = tt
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
      attach(tt) {
        this._attachedCamera = tt;
        const jt = this._attachedCamera.Hx();
        this._onPrePointerObservableObserver = jt.onPrePointerObservable.add((tt => {
          tt.type !== Jt.d.POINTERDOWN ? tt.type === Jt.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = tt.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const tt = Vt.d.Now;
          let jt = 0;
          null != this._lastFrameTime && (jt = tt - this._lastFrameTime), this._lastFrameTime = tt, this._applyUserInteraction();
          const bt = tt - this._lastInteractionTime - this._idleRotationWaitTime,
            dt = Math.max(Math.min(bt / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * dt, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (jt / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const tt = this._attachedCamera.Hx();
        this._onPrePointerObservableObserver && tt.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(tt) {
        this._lastInteractionTime = tt ?? Vt.d.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < pt.b
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let tt = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (tt = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? tt : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = Vt.d.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    bt(42921);
    class Tt {
      constructor() {
        this._easingMode = Tt.EASINGMODE_EASEIN
      }
      setEasingMode(tt) {
        const jt = Math.min(Math.max(tt, 0), 2);
        this._easingMode = jt
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(tt) {
        throw new Error("You must implement this method")
      }
      ease(tt) {
        switch (this._easingMode) {
          case Tt.EASINGMODE_EASEIN:
            return this.easeInCore(tt);
          case Tt.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - tt)
        }
        return tt >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - tt))) + .5 : .5 * this.easeInCore(2 * tt)
      }
    }
    Tt.EASINGMODE_EASEIN = 0, Tt.EASINGMODE_EASEOUT = 1, Tt.EASINGMODE_EASEINOUT = 2;
    var nt = bt(42930);
    class ot {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(tt) {
        if (this._autoTransitionRange === tt) return;
        this._autoTransitionRange = tt;
        const jt = this._attachedCamera;
        jt && (tt ? this._onMeshTargetChangedObserver = jt.onMeshTargetChangedObservable.add((tt => {
          if (tt && (tt.computeWorldMatrix(!0), tt.aE)) {
            const jt = tt.aE().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * jt, this.upperRadiusTransitionRange = .05 * jt
          }
        })) : this._onMeshTargetChangedObserver && jt.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(tt) {
        this._attachedCamera = tt, this._onAfterCheckInputsObserver = tt.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(tt) {
        return !!this._attachedCamera && (this._attachedCamera.radius === tt && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(tt) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (ot.EasingFunction.setEasingMode(ot.EasingMode), this._radiusBounceTransition = nt.b.CreateAnimation("radius", nt.b.ANIMATIONTYPE_FLOAT, 60, ot.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const jt = nt.b.TransitionTo("radius", this._attachedCamera.radius + tt, this._attachedCamera, this._attachedCamera.Hx(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        jt && this._animatables.push(jt)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    ot.EasingFunction = new class extends Tt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = tt
      }
      easeInCore(tt) {
        const jt = Math.max(0, this.amplitude);
        return Math.pow(tt, 3) - tt * jt * Math.sin(3.141592653589793 * tt)
      }
    }(.3), ot.EasingMode = Tt.EASINGMODE_EASEOUT;
    class rt {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Kt.d, this._mode = rt.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(tt) {
        this._mode = tt
      }
      get mode() {
        return this._mode
      }
      set radiusScale(tt) {
        this._radiusScale = tt
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(tt) {
        this._positionScale = tt
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(tt) {
        this._defaultElevation = tt
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(tt) {
        this._elevationReturnTime = tt
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(tt) {
        this._elevationReturnWaitTime = tt
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(tt) {
        this._zoomStopsAnimation = tt
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(tt) {
        this._framingTime = tt
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(tt) {
        this._attachedCamera = tt;
        const jt = this._attachedCamera.Hx();
        rt.EasingFunction.setEasingMode(rt.EasingMode), this._onPrePointerObservableObserver = jt.onPrePointerObservable.add((tt => {
          tt.type !== Jt.d.POINTERDOWN ? tt.type === Jt.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = tt.onMeshTargetChangedObservable.add((tt => {
          tt && tt.aE && this.zoomOnMesh(tt, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = tt.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const tt = this._attachedCamera.Hx();
        this._onPrePointerObservableObserver && tt.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        tt.computeWorldMatrix(!0);
        const dt = tt.aE().boundingBox;
        this.zoomOnBoundingInfo(dt.minimumWorld, dt.maximumWorld, jt, bt)
      }
      zoomOnMeshHierarchy(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        tt.computeWorldMatrix(!0);
        const dt = tt.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(dt.min, dt.max, jt, bt)
      }
      zoomOnMeshesHierarchy(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const dt = new Wt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          qt = new Wt.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let Kt = 0; Kt < tt.length; Kt++) {
          const jt = tt[Kt].getHierarchyBoundingVectors(!0);
          Wt.o.CheckExtends(jt.min, dt, qt), Wt.o.CheckExtends(jt.max, dt, qt)
        }
        this.zoomOnBoundingInfo(dt, qt, jt, bt)
      }
      zoomOnBoundingInfo(tt, jt) {
        let bt, dt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const Kt = tt.y,
          Dt = Kt + (jt.y - Kt) * this._positionScale,
          Qt = jt.subtract(tt).scale(.5);
        if (!isFinite(Dt)) return !1;
        if (dt) bt = new Wt.o(0, Dt, 0);
        else {
          const jt = tt.add(Qt);
          bt = new Wt.o(jt.x, Dt, jt.z)
        }
        this._vectorTransition || (this._vectorTransition = nt.b.CreateAnimation("target", nt.b.ANIMATIONTYPE_VECTOR3, 60, rt.EasingFunction)), this._betaIsAnimating = !0;
        let Ct = nt.b.TransitionTo("target", bt, this._attachedCamera, this._attachedCamera.Hx(), 60, this._vectorTransition, this._framingTime);
        Ct && this._animatables.push(Ct);
        let Jt = 0;
        if (this._mode === rt.FitFrustumSidesMode) {
          const bt = this._calculateLowerRadiusFromModelBoundingSphere(tt, jt);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = Qt.length() + this._attachedCamera.minZ), Jt = bt
        } else this._mode === rt.IgnoreBoundsSizeMode && (Jt = this._calculateLowerRadiusFromModelBoundingSphere(tt, jt), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const bt = jt.subtract(tt).length();
          this._attachedCamera.panningSensibility = 5e3 / bt, this._attachedCamera.wheelPrecision = 100 / Jt
        }
        return this._radiusTransition || (this._radiusTransition = nt.b.CreateAnimation("radius", nt.b.ANIMATIONTYPE_FLOAT, 60, rt.EasingFunction)), Ct = nt.b.TransitionTo("radius", Jt, this._attachedCamera, this._attachedCamera.Hx(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), qt && qt(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), Ct && this._animatables.push(Ct), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(tt, jt) {
        const bt = this._attachedCamera;
        if (!bt) return 0;
        let dt = bt._calculateLowerRadiusFromModelBoundingSphere(tt, jt, this._radiusScale);
        return bt.lowerRadiusLimit && this._mode === rt.IgnoreBoundsSizeMode && (dt = dt < bt.lowerRadiusLimit ? bt.lowerRadiusLimit : dt), bt.upperRadiusLimit && (dt = dt > bt.upperRadiusLimit ? bt.upperRadiusLimit : dt), dt
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const tt = Vt.d.Now - this._lastInteractionTime,
          jt = .5 * Math.PI - this._defaultElevation,
          bt = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > bt && tt >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = nt.b.CreateAnimation("beta", nt.b.ANIMATIONTYPE_FLOAT, 60, rt.EasingFunction));
          const tt = nt.b.TransitionTo("beta", jt, this._attachedCamera, this._attachedCamera.Hx(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          tt && this._animatables.push(tt)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = Vt.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    rt.EasingFunction = new class extends Tt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = tt
      }
      easeInCore(tt) {
        return this.exponent <= 0 ? tt : (Math.exp(this.exponent * tt) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, rt.EasingMode = Tt.EASINGMODE_EASEINOUT, rt.IgnoreBoundsSizeMode = 0, rt.FitFrustumSidesMode = 1;
    var it = bt(42030),
      Rt = bt(42022),
      zt = bt(42054),
      lt = bt(41912);
    let Bt = (() => {
        var tt;
        let jt, bt = [],
          Kt = [];
        return tt = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, dt.l)(this, bt, [0, 1, 2]), this._pointerInput = (0, dt.l)(this, Kt)
          }
          attachControl(tt) {
            tt = lt.e.BackCompatCameraNoPreventDefault(arguments);
            const jt = this.camera.HI(),
              bt = jt.getInputElement();
            let dt = 0,
              qt = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Kt => {
              const Wt = Kt.event,
                Dt = "touch" === Wt.pointerType;
              if (Kt.type !== Jt.d.POINTERMOVE && -1 === this.buttons.indexOf(Wt.button)) return;
              const Qt = Wt.target;
              if (this._altKey = Wt.altKey, this._ctrlKey = Wt.ctrlKey, this._metaKey = Wt.metaKey, this._shiftKey = Wt.shiftKey, this._buttonsPressed = Wt.buttons, jt.isPointerLock) {
                const tt = Wt.movementX,
                  jt = Wt.movementY;
                this.onTouch(null, tt, jt), this._pointA = null, this._pointB = null
              } else {
                if (Kt.type !== Jt.d.POINTERDOWN && Kt.type !== Jt.d.POINTERDOUBLETAP && Dt && this._pointA?.pointerId !== Wt.pointerId && this._pointB?.pointerId !== Wt.pointerId) return;
                if (Kt.type !== Jt.d.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Dt)
                  if (Kt.type === Jt.d.POINTERDOUBLETAP) this.onDoubleTap(Wt.pointerType, Wt);
                  else if (Kt.type !== Jt.d.POINTERUP || this._currentMousePointerIdDown !== Wt.pointerId && !Dt) {
                  if (Kt.type === Jt.d.POINTERMOVE)
                    if (tt || Wt.preventDefault(), this._pointA && null === this._pointB) {
                      const tt = Wt.clientX - this._pointA.x,
                        jt = Wt.clientY - this._pointA.y;
                      this._pointA.x = Wt.clientX, this._pointA.y = Wt.clientY, this.onTouch(this._pointA, tt, jt)
                    } else if (this._pointA && this._pointB) {
                    const tt = this._pointA.pointerId === Wt.pointerId ? this._pointA : this._pointB;
                    tt.x = Wt.clientX, tt.y = Wt.clientY;
                    const jt = this._pointA.x - this._pointB.x,
                      bt = this._pointA.y - this._pointB.y,
                      Dt = jt * jt + bt * bt,
                      Qt = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Wt.pointerId,
                        type: Kt.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, dt, Dt, qt, Qt), qt = Qt, dt = Dt
                  }
                } else {
                  try {
                    Qt?.releasePointerCapture(Wt.pointerId)
                  } catch (Ct) {}
                  Dt || (this._pointB = null), jt._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Wt.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Wt.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== dt || qt) && (this.onMultiTouch(this._pointA, this._pointB, dt, 0, qt, null), dt = 0, qt = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Wt), tt || Wt.preventDefault()
                } else {
                  try {
                    Qt?.setPointerCapture(Wt.pointerId)
                  } catch (Ct) {}
                  if (null === this._pointA) this._pointA = {
                    x: Wt.clientX,
                    y: Wt.clientY,
                    pointerId: Wt.pointerId,
                    type: Wt.pointerType,
                    button: Wt.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Wt.clientX,
                      y: Wt.clientY,
                      pointerId: Wt.pointerId,
                      type: Wt.pointerType,
                      button: Wt.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || Dt || (this._currentMousePointerIdDown = Wt.pointerId), this.onButtonDown(Wt), tt || (Wt.preventDefault(), bt && bt.focus())
                }
              }
            }, this._observer = this.camera.Hx()._inputManager._addCameraPointerObserver(this._pointerInput, Jt.d.POINTERDOWN | Jt.d.POINTERUP | Jt.d.POINTERMOVE | Jt.d.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, dt = 0, qt = null, this.onLostFocus()
            }, this._contextMenuBind = tt => this.onContextMenu(tt), bt && bt.addEventListener("contextmenu", this._contextMenuBind, !1);
            const Kt = this.camera.Hx().HI().getHostWindow();
            Kt && lt.e.RegisterTopRootEvents(Kt, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const tt = this.camera.Hx().HI().getHostWindow();
              tt && lt.e.UnregisterTopRootEvents(tt, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.Hx()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const tt = this.camera.Hx().HI().getInputElement();
                tt && tt.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(tt, jt) {}
          onTouch(tt, jt, bt) {}
          onMultiTouch(tt, jt, bt, dt, qt, Kt) {}
          onContextMenu(tt) {
            tt.preventDefault()
          }
          onButtonDown(tt) {}
          onButtonUp(tt) {}
          onLostFocus() {}
        }, (() => {
          const Wt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          jt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: tt => "buttons" in tt,
              get: tt => tt.buttons,
              set: (tt, jt) => {
                tt.buttons = jt
              }
            },
            metadata: Wt
          }, bt, Kt), Wt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Wt
          })
        })(), tt
      })(),
      Yt = (() => {
        var tt;
        let jt, bt, Kt, Wt = Bt,
          Dt = [],
          Qt = [],
          Ct = [],
          Jt = [],
          Vt = [],
          pt = [];
        return tt = class extends Wt {
          constructor() {
            super(...arguments), this.pinchZoom = (0, dt.l)(this, Dt, !0), this.multiTouchPanning = ((0, dt.l)(this, Qt), (0, dt.l)(this, Ct, !0)), this.multiTouchPanAndZoom = ((0, dt.l)(this, Jt), (0, dt.l)(this, Vt, !0)), this._isPinching = ((0, dt.l)(this, pt), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(tt, jt) {}
          _computeMultiTouchPanning(tt, jt) {}
          onMultiTouch(tt, jt, bt, dt, qt, Kt) {
            0 === bt && null === qt || 0 === dt && null === Kt || (this.multiTouchPanAndZoom ? (this._computePinchZoom(bt, dt), this._computeMultiTouchPanning(qt, Kt)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(bt, dt), this._isPinching = !0) : this._computeMultiTouchPanning(qt, Kt)) : this.multiTouchPanning ? this._computeMultiTouchPanning(qt, Kt) : this.pinchZoom && this._computePinchZoom(bt, dt))
          }
          onButtonUp(tt) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const It = "function" === typeof Symbol && Symbol.metadata ? Object.create(Wt[Symbol.metadata] ?? null) : void 0;
          jt = [(0, qt.J)()], bt = [(0, qt.J)()], Kt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: tt => "pinchZoom" in tt,
              get: tt => tt.pinchZoom,
              set: (tt, jt) => {
                tt.pinchZoom = jt
              }
            },
            metadata: It
          }, Dt, Qt), (0, dt.i)(null, null, bt, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: tt => "multiTouchPanning" in tt,
              get: tt => tt.multiTouchPanning,
              set: (tt, jt) => {
                tt.multiTouchPanning = jt
              }
            },
            metadata: It
          }, Ct, Jt), (0, dt.i)(null, null, Kt, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: tt => "multiTouchPanAndZoom" in tt,
              get: tt => tt.multiTouchPanAndZoom,
              set: (tt, jt) => {
                tt.multiTouchPanAndZoom = jt
              }
            },
            metadata: It
          }, Vt, pt), It && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: It
          })
        })(), tt
      })(),
      Nt = (() => {
        var tt;
        let jt, bt, Kt, Wt, Dt, Qt, Ct, Jt = Yt,
          Vt = [],
          pt = [],
          It = [],
          Tt = [],
          nt = [],
          ot = [],
          rt = [],
          it = [],
          Rt = [],
          zt = [],
          lt = [],
          Bt = [],
          Nt = [],
          vt = [];
        return tt = class extends Jt {
          constructor() {
            super(...arguments), this.buttons = (0, dt.l)(this, Vt, [0, 1, 2]), this.angularSensibilityX = ((0, dt.l)(this, pt), (0, dt.l)(this, It, 1e3)), this.angularSensibilityY = ((0, dt.l)(this, Tt), (0, dt.l)(this, nt, 1e3)), this.pinchPrecision = ((0, dt.l)(this, ot), (0, dt.l)(this, rt, 12)), this.pinchDeltaPercentage = ((0, dt.l)(this, it), (0, dt.l)(this, Rt, 0)), this.useNaturalPinchZoom = ((0, dt.l)(this, zt), (0, dt.l)(this, lt, !1)), this.panningSensibility = ((0, dt.l)(this, Bt), (0, dt.l)(this, Nt, 1e3)), this.pinchInwards = ((0, dt.l)(this, vt), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(tt, jt) {
            if (tt && jt) {
              const bt = jt.x - tt.x,
                dt = jt.y - tt.y,
                qt = this.camera.movement.input.getEntry("pointer", "pan"),
                Kt = qt?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== Kt && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -bt * Kt, this.camera.movement.panAccumulatedPixels.y += dt * Kt)
            }
          }
          _computePinchZoom(jt, bt) {
            const dt = this.camera.radius || tt.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = dt * Math.sqrt(jt) / Math.sqrt(bt);
            else if (this.pinchDeltaPercentage) {
              const tt = .001 * (bt - jt) * dt * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += tt
            } else {
              const tt = (bt - jt) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += tt
            }
          }
          onTouch(tt, jt, bt) {
            const dt = this._activeEntry ?? (this.camera.HI().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (dt)
              if ("pan" === dt.interaction) {
                const tt = dt.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== tt && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -jt * tt, this.camera.movement.panAccumulatedPixels.y += bt * tt)
              } else if ("rotate" === dt.interaction) {
              const tt = dt.K3 ?? dt.sensitivity ?? 1 / this.angularSensibilityX,
                qt = dt.I3 ?? dt.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -jt * tt, this.camera.movement.rotationAccumulatedPixels.y += -bt * qt
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(tt, jt, bt, dt, qt, Kt) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(dt) - Math.sqrt(bt)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(tt, jt, bt, dt, qt, Kt)
          }
          onButtonDown(tt) {
            this._pointerConditions.button = tt.button, this._pointerModifiers.ctrl = tt.ctrlKey, this._pointerModifiers.alt = tt.altKey, this._pointerModifiers.shift = tt.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(tt)
          }
          onButtonUp(tt) {
            this._activeEntry = null, super.onButtonUp(tt)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const Yt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Jt[Symbol.metadata] ?? null) : void 0;
          jt = [(0, qt.J)()], bt = [(0, qt.J)()], Kt = [(0, qt.J)()], Wt = [(0, qt.J)()], Dt = [(0, qt.J)()], Qt = [(0, qt.J)()], Ct = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: tt => "buttons" in tt,
              get: tt => tt.buttons,
              set: (tt, jt) => {
                tt.buttons = jt
              }
            },
            metadata: Yt
          }, Vt, pt), (0, dt.i)(null, null, bt, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: tt => "angularSensibilityX" in tt,
              get: tt => tt.angularSensibilityX,
              set: (tt, jt) => {
                tt.angularSensibilityX = jt
              }
            },
            metadata: Yt
          }, It, Tt), (0, dt.i)(null, null, Kt, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: tt => "angularSensibilityY" in tt,
              get: tt => tt.angularSensibilityY,
              set: (tt, jt) => {
                tt.angularSensibilityY = jt
              }
            },
            metadata: Yt
          }, nt, ot), (0, dt.i)(null, null, Wt, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: tt => "pinchPrecision" in tt,
              get: tt => tt.pinchPrecision,
              set: (tt, jt) => {
                tt.pinchPrecision = jt
              }
            },
            metadata: Yt
          }, rt, it), (0, dt.i)(null, null, Dt, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: tt => "pinchDeltaPercentage" in tt,
              get: tt => tt.pinchDeltaPercentage,
              set: (tt, jt) => {
                tt.pinchDeltaPercentage = jt
              }
            },
            metadata: Yt
          }, Rt, zt), (0, dt.i)(null, null, Qt, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: tt => "useNaturalPinchZoom" in tt,
              get: tt => tt.useNaturalPinchZoom,
              set: (tt, jt) => {
                tt.useNaturalPinchZoom = jt
              }
            },
            metadata: Yt
          }, lt, Bt), (0, dt.i)(null, null, Ct, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: tt => "panningSensibility" in tt,
              get: tt => tt.panningSensibility,
              set: (tt, jt) => {
                tt.panningSensibility = jt
              }
            },
            metadata: Yt
          }, Nt, vt), Yt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Yt
          })
        })(), tt.MinimumRadiusForPinch = .001, tt
      })();
    zt.e.ArcRotateCameraPointersInput = Nt;
    var vt = bt(41992);
    let Ot = (() => {
      var tt;
      let jt, bt, Kt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt = [],
        ot = [],
        rt = [],
        it = [],
        Rt = [],
        zt = [],
        Bt = [],
        Yt = [],
        Nt = [],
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
        ht = [];
      return tt = class {
        constructor() {
          this.camera = (0, dt.l)(this, nt), this.keysUp = (0, dt.l)(this, ot, [38]), this.keysDown = ((0, dt.l)(this, rt), (0, dt.l)(this, it, [40])), this.keysLeft = ((0, dt.l)(this, Rt), (0, dt.l)(this, zt, [37])), this.keysRight = ((0, dt.l)(this, Bt), (0, dt.l)(this, Yt, [39])), this.keysReset = ((0, dt.l)(this, Nt), (0, dt.l)(this, Ot, [220])), this.keysZoomIn = ((0, dt.l)(this, St), (0, dt.l)(this, Mt, [187, 107])), this.keysZoomOut = ((0, dt.l)(this, Ht), (0, dt.l)(this, ct, [189, 109])), this.panningSensibility = ((0, dt.l)(this, st), (0, dt.l)(this, mt, 50)), this.zoomingSensibility = ((0, dt.l)(this, et), (0, dt.l)(this, Ut, 25)), this.angularSpeed = ((0, dt.l)(this, Gt), (0, dt.l)(this, xt, .01)), this._useAltToZoom = ((0, dt.l)(this, ht), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new Wt.n, this._panDirection = new Wt.n
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(tt) {
          this._useAltToZoom = tt, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const tt = this.camera.movement.input,
            jt = tt.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && jt ? tt.inputMap.splice(tt.inputMap.indexOf(jt), 1) : this._useAltToZoom && !jt && tt.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(tt) {
          tt = lt.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.Hx(), this._engine = this._scene.HI(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((jt => {
            const bt = jt.event;
            if (!bt.metaKey)
              if (jt.type === vt.d.KEYDOWN) {
                if (this._ctrlPressed = bt.ctrlKey, this._altPressed = bt.altKey, -1 !== this.keysUp.indexOf(bt.keyCode) || -1 !== this.keysDown.indexOf(bt.keyCode) || -1 !== this.keysLeft.indexOf(bt.keyCode) || -1 !== this.keysRight.indexOf(bt.keyCode) || -1 !== this.keysReset.indexOf(bt.keyCode) || -1 !== this.keysZoomIn.indexOf(bt.keyCode) || -1 !== this.keysZoomOut.indexOf(bt.keyCode)) {
                  -1 === this._keys.indexOf(bt.keyCode) && this._keys.push(bt.keyCode), bt.preventDefault && (tt || bt.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(bt.keyCode) || -1 !== this.keysDown.indexOf(bt.keyCode) || -1 !== this.keysLeft.indexOf(bt.keyCode) || -1 !== this.keysRight.indexOf(bt.keyCode) || -1 !== this.keysReset.indexOf(bt.keyCode) || -1 !== this.keysZoomIn.indexOf(bt.keyCode) || -1 !== this.keysZoomOut.indexOf(bt.keyCode)) {
              const jt = this._keys.indexOf(bt.keyCode);
              jt >= 0 && this._keys.splice(jt, 1), bt.preventDefault && (tt || bt.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const tt = this.camera,
              jt = tt.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const bt = this._rotateDirection.set(0, 0),
              dt = this._panDirection.set(0, 0);
            let qt = 0,
              Kt = 0;
            for (let Wt = 0; Wt < this._keys.length; Wt++) {
              const Dt = this._keys[Wt];
              if (this._keyboardConditions.key = Dt, -1 === this.keysReset.indexOf(Dt)) {
                const tt = jt.resolveInteraction("keyboard", this._keyboardConditions);
                if (tt)
                  if ("pan" === tt.interaction) Kt = Math.max(Kt, tt.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Dt) ? dt.x -= 1 : -1 !== this.keysRight.indexOf(Dt) ? dt.x += 1 : -1 !== this.keysUp.indexOf(Dt) ? dt.y += 1 : -1 !== this.keysDown.indexOf(Dt) && (dt.y -= 1);
                  else if ("zoom" === tt.interaction) {
                  const bt = tt.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(Dt) || -1 !== this.keysZoomIn.indexOf(Dt) ? jt.handlers.zoom(bt) : -1 === this.keysDown.indexOf(Dt) && -1 === this.keysZoomOut.indexOf(Dt) || jt.handlers.zoom(-bt)
                } else "rotate" === tt.interaction && (qt = Math.max(qt, tt.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(Dt) ? bt.x -= 1 : -1 !== this.keysRight.indexOf(Dt) ? bt.x += 1 : -1 !== this.keysUp.indexOf(Dt) ? bt.y -= 1 : -1 !== this.keysDown.indexOf(Dt) && (bt.y += 1))
              } - 1 !== this.keysReset.indexOf(Dt) && tt.useInputToRestoreState && tt.restoreState()
            }
            0 === bt.x && 0 === bt.y || (bt.normalize().scaleInPlace(qt), jt.handlers.rotate(bt.x, bt.y)), 0 === dt.x && 0 === dt.y || (dt.normalize().scaleInPlace(Kt), jt.handlers.pan(dt.x, dt.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const Wt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [(0, qt.J)()], bt = [(0, qt.J)()], Kt = [(0, qt.J)()], Dt = [(0, qt.J)()], Qt = [(0, qt.J)()], Ct = [(0, qt.J)()], Jt = [(0, qt.J)()], Vt = [(0, qt.J)()], pt = [(0, qt.J)()], It = [(0, qt.J)()], Tt = [(0, qt.J)()], (0, dt.i)(tt, null, Tt, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAltToZoom" in tt,
            get: tt => tt.useAltToZoom
          },
          metadata: Wt
        }, null, nt), (0, dt.i)(null, null, jt, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysUp" in tt,
            get: tt => tt.keysUp,
            set: (tt, jt) => {
              tt.keysUp = jt
            }
          },
          metadata: Wt
        }, ot, rt), (0, dt.i)(null, null, bt, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysDown" in tt,
            get: tt => tt.keysDown,
            set: (tt, jt) => {
              tt.keysDown = jt
            }
          },
          metadata: Wt
        }, it, Rt), (0, dt.i)(null, null, Kt, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysLeft" in tt,
            get: tt => tt.keysLeft,
            set: (tt, jt) => {
              tt.keysLeft = jt
            }
          },
          metadata: Wt
        }, zt, Bt), (0, dt.i)(null, null, Dt, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysRight" in tt,
            get: tt => tt.keysRight,
            set: (tt, jt) => {
              tt.keysRight = jt
            }
          },
          metadata: Wt
        }, Yt, Nt), (0, dt.i)(null, null, Qt, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysReset" in tt,
            get: tt => tt.keysReset,
            set: (tt, jt) => {
              tt.keysReset = jt
            }
          },
          metadata: Wt
        }, Ot, St), (0, dt.i)(null, null, Ct, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysZoomIn" in tt,
            get: tt => tt.keysZoomIn,
            set: (tt, jt) => {
              tt.keysZoomIn = jt
            }
          },
          metadata: Wt
        }, Mt, Ht), (0, dt.i)(null, null, Jt, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysZoomOut" in tt,
            get: tt => tt.keysZoomOut,
            set: (tt, jt) => {
              tt.keysZoomOut = jt
            }
          },
          metadata: Wt
        }, ct, st), (0, dt.i)(null, null, Vt, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: tt => "panningSensibility" in tt,
            get: tt => tt.panningSensibility,
            set: (tt, jt) => {
              tt.panningSensibility = jt
            }
          },
          metadata: Wt
        }, mt, et), (0, dt.i)(null, null, pt, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: tt => "zoomingSensibility" in tt,
            get: tt => tt.zoomingSensibility,
            set: (tt, jt) => {
              tt.zoomingSensibility = jt
            }
          },
          metadata: Wt
        }, Ut, Gt), (0, dt.i)(null, null, It, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: tt => "angularSpeed" in tt,
            get: tt => tt.angularSpeed,
            set: (tt, jt) => {
              tt.angularSpeed = jt
            }
          },
          metadata: Wt
        }, xt, ht), Wt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Wt
        })
      })(), tt
    })();
    zt.e.ArcRotateCameraKeyboardMoveInput = Ot;
    var St = bt(39243),
      Mt = bt(41999);
    let Ht = (() => {
      var tt;
      let jt, bt, Kt, Qt = [],
        Ct = [],
        Vt = [],
        It = [],
        Tt = [],
        nt = [];
      return tt = class {
        constructor() {
          this.wheelPrecision = (0, dt.l)(this, Qt, 3), this.zoomToMouseLocation = ((0, dt.l)(this, Ct), (0, dt.l)(this, Vt, !1)), this.wheelDeltaPercentage = ((0, dt.l)(this, It), (0, dt.l)(this, Tt, 0)), this.customComputeDeltaFromMouseWheel = ((0, dt.l)(this, nt), null), this._viewOffset = new Wt.o(0, 0, 0), this._globalOffset = new Wt.o(0, 0, 0), this._inertialPanning = Wt.o.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(tt, jt) {
          let bt;
          const dt = .01 * tt * this.wheelDeltaPercentage * jt;
          return bt = tt > 0 ? dt / (1 + this.wheelDeltaPercentage) : dt * (1 + this.wheelDeltaPercentage), bt
        }
        attachControl(tt) {
          tt = lt.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = jt => {
            if (jt.type !== Jt.d.POINTERWHEEL) return;
            const bt = jt.event;
            let dt;
            const qt = bt.deltaMode === Mt.e.DOM_DELTA_LINE ? 40 : 1,
              Kt = -bt.deltaY * qt;
            if (this.customComputeDeltaFromMouseWheel) dt = this.customComputeDeltaFromMouseWheel(Kt, this, bt);
            else if (this.wheelDeltaPercentage) {
              if (dt = this._computeDeltaFromMouseWheelLegacyEvent(Kt, this.camera.radius), dt > 0) {
                const tt = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let jt = this.camera.radius,
                  bt = tt + dt;
                for (let dt = 0; dt < 20 && !(jt <= bt) && !(Math.abs(bt * this.camera.inertia) < .001); dt++) jt -= bt, bt *= this.camera.inertia;
                jt = (0, Dt.Clamp)(jt, 0, Number.MAX_VALUE), dt = this._computeDeltaFromMouseWheelLegacyEvent(Kt, jt)
              }
            } else {
              const tt = this.camera.movement.input.getEntry("wheel", "zoom");
              dt = Kt * (tt?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            dt && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(dt)) : this.camera.movement.zoomAccumulatedPixels += dt), bt.preventDefault && (tt || bt.preventDefault())
          }, this._observer = this.camera.Hx()._inputManager._addCameraPointerObserver(this._wheel, Jt.d.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.Ett(0)
        }
        detachControl() {
          this._observer && (this.camera.Hx()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const tt = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(tt.inertialAlphaOffset) + Math.abs(tt.inertialBetaOffset) + Math.abs(tt.inertialRadiusOffset)) {
            this._updateHitPlane(), tt.target.addInPlace(this._inertialPanning), tt.radius -= this._zoomToMouseRadiusOffset;
            const jt = tt.movement.getFrameIndependentDecay(tt.inertia);
            this._inertialPanning.scaleInPlace(jt), this._zoomToMouseRadiusOffset *= jt, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < pt.b && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const tt = this.camera,
            jt = tt.target.subtract(tt.position);
          this._hitPlane = St.c.FromPositionAndNormal(tt.target, jt)
        }
        _getPosition() {
          const tt = this.camera,
            jt = tt.Hx(),
            bt = jt.createPickingRay(jt.pointerX, jt.pointerY, Wt.c.Identity(), tt, !1);
          0 === tt.targetScreenOffset.x && 0 === tt.targetScreenOffset.y || (this._viewOffset.set(tt.targetScreenOffset.x, tt.targetScreenOffset.y, 0), tt.getViewMatrix().invertToRef(tt._cameraTransformMatrix), this._globalOffset = Wt.o.TransformNormal(this._viewOffset, tt._cameraTransformMatrix), bt.origin.addInPlace(this._globalOffset));
          let dt = 0;
          return this._hitPlane && (dt = bt.intersectsPlane(this._hitPlane) ?? 0), bt.origin.addInPlace(bt.direction.scaleInPlace(dt))
        }
        _zoomToMouse(tt) {
          const jt = this.camera,
            bt = 1 - jt.inertia,
            dt = jt.movement.getFrameIndependentInputScale(jt.inertia);
          if (jt.lowerRadiusLimit) {
            const qt = jt.lowerRadiusLimit ?? 0;
            jt.radius - (this._zoomToMouseRadiusOffset + tt * dt) / bt < qt && (tt = ((jt.radius - qt) * bt - this._zoomToMouseRadiusOffset) / dt)
          }
          if (jt.upperRadiusLimit) {
            const qt = jt.upperRadiusLimit ?? 0;
            jt.radius - (this._zoomToMouseRadiusOffset + tt * dt) / bt > qt && (tt = ((jt.radius - qt) * bt - this._zoomToMouseRadiusOffset) / dt)
          }
          const qt = tt / bt / jt.radius,
            Kt = this._getPosition(),
            Dt = Wt.j.sI[6];
          Kt.subtractToRef(jt.target, Dt), Dt.scaleInPlace(qt), Dt.scaleInPlace(bt), Dt.scaleInPlace(dt), this._inertialPanning.addInPlace(Dt), this._zoomToMouseRadiusOffset += tt * dt
        }
        _zeroIfClose(tt) {
          Math.abs(tt.x) < pt.b && (tt.x = 0), Math.abs(tt.y) < pt.b && (tt.y = 0), Math.abs(tt.z) < pt.b && (tt.z = 0)
        }
      }, (() => {
        const Wt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [(0, qt.J)()], bt = [(0, qt.J)()], Kt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelPrecision" in tt,
            get: tt => tt.wheelPrecision,
            set: (tt, jt) => {
              tt.wheelPrecision = jt
            }
          },
          metadata: Wt
        }, Qt, Ct), (0, dt.i)(null, null, bt, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: tt => "zoomToMouseLocation" in tt,
            get: tt => tt.zoomToMouseLocation,
            set: (tt, jt) => {
              tt.zoomToMouseLocation = jt
            }
          },
          metadata: Wt
        }, Vt, It), (0, dt.i)(null, null, Kt, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelDeltaPercentage" in tt,
            get: tt => tt.wheelDeltaPercentage,
            set: (tt, jt) => {
              tt.wheelDeltaPercentage = jt
            }
          },
          metadata: Wt
        }, Tt, nt), Wt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Wt
        })
      })(), tt
    })();
    zt.e.ArcRotateCameraMouseWheelInput = Ht;
    var ct, st, mt = bt(41707);
    class et extends zt.i {
      constructor(tt) {
        super(tt)
      }
      addMouseWheel() {
        return this.add(new Ht), this
      }
      addPointers() {
        return this.add(new Nt), this
      }
      addKeyboard() {
        return this.add(new Ot), this
      }
    }(ct = et.prototype).addVRDeviceOrientation ?? (ct.addVRDeviceOrientation = (0, mt.j)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (st = et.prototype).addGamepad ?? (st.addGamepad = (0, mt.j)("ArcRotateCameraInputsManager", "addGamepad"));
    var Ut = bt(38591),
      Gt = bt(42045),
      xt = bt(42051);
    class ht extends Gt.e {
      constructor(tt, jt, bt) {
        super(tt, jt, bt), this.input = new xt.b({
          pan: (tt, jt) => {
            this.panAccumulatedPixels.x += tt, this.panAccumulatedPixels.y += jt
          },
          rotate: (tt, jt) => {
            this.rotationAccumulatedPixels.x += tt, this.rotationAccumulatedPixels.y += jt
          },
          zoom: tt => {
            this.zoomAccumulatedPixels += tt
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

    function Zt(tt, jt) {
      return isNaN(tt) ? jt : tt
    }
    let Pt = (() => {
        var tt;
        let jt, bt, Qt, Jt, Vt, Tt, nt, zt, Bt, Yt, Nt, vt, Ot, St, Mt, Ht, ct, st, mt, Ut, Gt, xt, Pt, ut, gt, Xt, Et, Ft, yt = Rt.i,
          Lt = [],
          kt = [],
          ft = [],
          wt = [],
          At = [],
          tj = [],
          jj = [],
          bj = [],
          dj = [],
          qj = [],
          Kj = [],
          Wj = [],
          Dj = [],
          aj = [],
          Qj = [],
          Cj = [],
          Jj = [],
          Vj = [],
          pj = [],
          Ij = [],
          Tj = [],
          nj = [],
          oj = [],
          rj = [],
          ij = [],
          Rj = [],
          zj = [],
          lj = [],
          Bj = [],
          Yj = [],
          Nj = [],
          vj = [],
          Oj = [],
          Sj = [],
          Mj = [],
          Hj = [],
          cj = [],
          sj = [],
          mj = [],
          ej = [],
          Uj = [],
          Gj = [],
          xj = [],
          hj = [],
          Zj = [],
          Pj = [],
          uj = [];
        return tt = class extends yt {
          get target() {
            return this.YJ
          }
          set target(tt) {
            this.setTarget(tt)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(tt) {
            tt && this.setTarget(tt)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(tt) {
            this.setPosition(tt)
          }
          set upVector(tt) {
            this._upToYMatrix || (this._yToUpMatrix = new Wt.c, this._upToYMatrix = new Wt.c, this._upVector = Wt.o.Zero()), tt.normalize(), this._upVector.Tm(tt), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            Wt.c.RotationAlignToRef(Wt.o.UpReadOnly, this._upVector, this._yToUpMatrix), Wt.c.RotationAlignToRef(this._upVector, Wt.o.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const tt = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(tt) < this._rotationEpsilon ? 0 : tt
          }
          set inertialAlphaOffset(tt) {
            this._inertialAlphaOffset = tt, 0 === tt && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const tt = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(tt) < this._rotationEpsilon ? 0 : tt
          }
          set inertialBetaOffset(tt) {
            this._inertialBetaOffset = tt, 0 === tt && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const tt = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(tt) < this._rotationEpsilon ? 0 : tt
          }
          set inertialRadiusOffset(tt) {
            this._inertialRadiusOffset = tt, 0 === tt && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(tt) {
            this._panningInertia = tt, this.movement && (this.movement.panInertia = tt)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(tt) {
            this._inertia = tt, this.movement && (this.movement.rotationInertia = tt, this.movement.zoomInertia = tt)
          }
          get angularSensibilityX() {
            const tt = this.inputs.attached.pointers;
            return tt ? tt.angularSensibilityX : 0
          }
          set angularSensibilityX(tt) {
            const jt = this.inputs.attached.pointers;
            jt && (jt.angularSensibilityX = tt)
          }
          get angularSensibilityY() {
            const tt = this.inputs.attached.pointers;
            return tt ? tt.angularSensibilityY : 0
          }
          set angularSensibilityY(tt) {
            const jt = this.inputs.attached.pointers;
            jt && (jt.angularSensibilityY = tt)
          }
          get pinchPrecision() {
            const tt = this.inputs.attached.pointers;
            return tt ? tt.pinchPrecision : 0
          }
          set pinchPrecision(tt) {
            const jt = this.inputs.attached.pointers;
            jt && (jt.pinchPrecision = tt)
          }
          get pinchDeltaPercentage() {
            const tt = this.inputs.attached.pointers;
            return tt ? tt.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(tt) {
            const jt = this.inputs.attached.pointers;
            jt && (jt.pinchDeltaPercentage = tt)
          }
          get useNaturalPinchZoom() {
            const tt = this.inputs.attached.pointers;
            return !!tt && tt.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(tt) {
            const jt = this.inputs.attached.pointers;
            jt && (jt.useNaturalPinchZoom = tt)
          }
          get panningSensibility() {
            const tt = this.inputs.attached.pointers;
            return tt ? tt.panningSensibility : 0
          }
          set panningSensibility(tt) {
            const jt = this.inputs.attached.pointers;
            jt && (jt.panningSensibility = tt)
          }
          get keysUp() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysUp : []
          }
          set keysUp(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysUp = tt)
          }
          get keysDown() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysDown : []
          }
          set keysDown(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysDown = tt)
          }
          get keysLeft() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysLeft : []
          }
          set keysLeft(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysLeft = tt)
          }
          get keysRight() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysRight : []
          }
          set keysRight(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysRight = tt)
          }
          get wheelPrecision() {
            const tt = this.inputs.attached.mousewheel;
            return tt ? tt.wheelPrecision : 0
          }
          set wheelPrecision(tt) {
            const jt = this.inputs.attached.mousewheel;
            jt && (jt.wheelPrecision = tt)
          }
          get zoomToMouseLocation() {
            const tt = this.inputs.attached.mousewheel;
            return !!tt && tt.zoomToMouseLocation
          }
          set zoomToMouseLocation(tt) {
            const jt = this.inputs.attached.mousewheel;
            jt && (jt.zoomToMouseLocation = tt)
          }
          get wheelDeltaPercentage() {
            const tt = this.inputs.attached.mousewheel;
            return tt ? tt.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(tt) {
            const jt = this.inputs.attached.mousewheel;
            jt && (jt.wheelDeltaPercentage = tt)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(tt) {
            this._useCtrlForPanningInternal = tt;
            const jt = this.movement.input,
              bt = jt.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !tt && bt ? jt.inputMap.splice(jt.inputMap.indexOf(bt), 1) : tt && !bt && jt.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const dt = jt.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !tt && dt ? jt.inputMap.splice(jt.inputMap.indexOf(dt), 1) : tt && !dt && jt.addEntry({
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
          set _panningMouseButton(tt) {
            this._panningMouseButtonInternal = tt;
            const jt = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            jt && (jt.button = tt)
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
          set useBouncingBehavior(tt) {
            tt !== this.useBouncingBehavior && (tt ? (this._bouncingBehavior = new ot, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(tt) {
            tt !== this.useFramingBehavior && (tt ? (this._framingBehavior = new rt, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(tt) {
            tt !== this.useAutoRotationBehavior && (tt ? (this._autoRotationBehavior = new It, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(tt, jt, bt, qt, Dt, Qt) {
            var Ct;
            let Jt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(tt, Wt.o.Zero(), Qt, Jt), Ct = this, this.alpha = ((0, dt.l)(this, Lt), (0, dt.l)(this, kt, void 0)), this.beta = ((0, dt.l)(this, ft), (0, dt.l)(this, wt, void 0)), this.radius = ((0, dt.l)(this, At), (0, dt.l)(this, tj, void 0)), this.overrideCloneAlphaBetaRadius = ((0, dt.l)(this, jj), (0, dt.l)(this, bj, void 0)), this.YJ = ((0, dt.l)(this, dj), (0, dt.l)(this, qj, void 0)), this._targetHost = ((0, dt.l)(this, Kj), (0, dt.l)(this, Wj, void 0)), this._upToYMatrix = (0, dt.l)(this, Dj), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, dt.l)(this, aj, null), this.upperAlphaLimit = ((0, dt.l)(this, Qj), (0, dt.l)(this, Cj, null)), this.lowerBetaLimit = ((0, dt.l)(this, Jj), (0, dt.l)(this, Vj, .01)), this.upperBetaLimit = ((0, dt.l)(this, pj), (0, dt.l)(this, Ij, Math.PI - .01)), this.lowerRadiusLimit = ((0, dt.l)(this, Tj), (0, dt.l)(this, nj, null)), this.upperRadiusLimit = ((0, dt.l)(this, oj), (0, dt.l)(this, rj, null)), this.lowerTargetYLimit = ((0, dt.l)(this, ij), (0, dt.l)(this, Rj, -1 / 0)), this.inertialPanningX = ((0, dt.l)(this, zj), (0, dt.l)(this, lj, 0)), this.inertialPanningY = ((0, dt.l)(this, Bj), (0, dt.l)(this, Yj, 0)), this.pinchToPanMaxDistance = ((0, dt.l)(this, Nj), (0, dt.l)(this, vj, 20)), this.panningDistanceLimit = ((0, dt.l)(this, Oj), (0, dt.l)(this, Sj, null)), this.panningOriginTarget = ((0, dt.l)(this, Mj), (0, dt.l)(this, Hj, Wt.o.Zero())), this._panningInertia = ((0, dt.l)(this, cj), .9), this._inertia = .9, this.zoomOnFactor = (0, dt.l)(this, sj, 1), this.targetScreenOffset = ((0, dt.l)(this, mj), (0, dt.l)(this, ej, Wt.n.Zero())), this.allowUpsideDown = ((0, dt.l)(this, Uj), (0, dt.l)(this, Gj, !0)), this.useInputToRestoreState = ((0, dt.l)(this, xj), (0, dt.l)(this, hj, !0)), this.restoreStateInterpolationFactor = ((0, dt.l)(this, Zj), (0, dt.l)(this, Pj, 0)), this._currentInterpolationFactor = ((0, dt.l)(this, uj), 0), this._viewMatrix = new Wt.c, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new Wt.o(1, 1, 0), this._transformedDirection = new Wt.o, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Kt.d, this.checkCollisions = !1, this.collisionRadius = new Wt.o(.5, .5, .5), this._previousPosition = Wt.o.Zero(), this._collisionVelocity = Wt.o.Zero(), this._newPosition = Wt.o.Zero(), this._computationVector = Wt.o.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new Wt.o(NaN, NaN, NaN), this._goalTargetScreenOffset = new Wt.n(NaN, NaN), this._onCollisionPositionChange = function(tt, jt) {
              let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              bt ? (Ct.setPosition(jt), Ct.SV && Ct.SV(bt)) : Ct._previousPosition.Tm(Ct._position);
              const dt = Math.cos(Ct.alpha),
                qt = Math.sin(Ct.alpha),
                Kt = Math.cos(Ct.beta);
              let Wt = Math.sin(Ct.beta);
              0 === Wt && (Wt = 1e-4);
              const Dt = Ct._getTargetPosition();
              Ct._computationVector.ljt(Ct.radius * dt * Wt, Ct.radius * Kt, Ct.radius * qt * Wt), Dt.addToRef(Ct._computationVector, Ct._newPosition), Ct._position.Tm(Ct._newPosition);
              let Qt = Ct.upVector;
              Ct.allowUpsideDown && Ct.beta < 0 && (Qt = Qt.clone(), Qt = Qt.kT()), Ct._computeViewMatrix(Ct._position, Dt, Qt), Ct._viewMatrix.addAtIndex(12, Ct.targetScreenOffset.x), Ct._viewMatrix.addAtIndex(13, Ct.targetScreenOffset.y), Ct._collisionTriggered = !1
            }, this.YJ = Wt.o.Zero(), Dt && this.setTarget(Dt), this.alpha = jt, this.beta = bt, this.radius = qt, this.getViewMatrix(), this.inputs = new et(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new ht(this.Hx(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.YJ = new Wt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Wt.n.Zero()
          }
          _updateCache(tt) {
            tt || super._updateCache(), this._cache.YJ.Tm(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.Tm(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const tt = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? tt.addToRef(this._targetBoundingCenter, this.YJ) : this.YJ.Tm(tt)
            }
            const tt = this._getLockedTargetPosition();
            return tt || this.YJ
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > pt.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              Kt = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Kt ? this._currentInterpolationFactor = Kt : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = Zt(tt, this._goalAlpha), this._goalBeta = Zt(jt, this._goalBeta), this._goalRadius = Zt(bt, this._goalRadius), this._goalTarget.set(Zt(dt.x, this._goalTarget.x), Zt(dt.y, this._goalTarget.y), Zt(dt.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(Zt(qt.x, this._goalTargetScreenOffset.x), Zt(qt.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, Dt.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, Dt.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, Dt.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, Dt.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.YJ.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(tt, jt) {
            let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const qt = arguments;
            jt = lt.e.BackCompatCameraNoPreventDefault(qt), this._useCtrlForPanning = bt, this._panningMouseButton = dt, "boolean" === typeof qt[0] && (qt.length > 1 && (this._useCtrlForPanning = qt[1]), qt.length > 2 && (this._panningMouseButton = qt[2])), this.inputs.attachElement(jt), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(tt, jt, bt) {
            const dt = this.invertRotation ? -1 : 1;
            let qt = tt * this._calculateHandednessMultiplier();
            this.beta < 0 && (qt *= -1), this.alpha += qt * dt, this.beta += jt * dt, this.radius -= bt
          }
          _applyPanDelta(tt, jt) {
            const bt = Wt.j.sI[0].ljt(tt, jt, jt);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), bt.multiplyInPlace(this.panningAxis), Wt.o.TransformNormalToRef(bt, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const tt = this.upVector,
                jt = Wt.o.CrossToRef(this._transformedDirection, tt, this._transformedDirection);
              Wt.o.CrossToRef(tt, jt, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.YJ);
                Wt.o.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.YJ.Tm(this._transformedDirection)
              } else {
                if (this.parent) {
                  const tt = Wt.j.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(tt), tt.transposeToRef(tt), Wt.o.TransformCoordinatesToRef(this._transformedDirection, tt, this._transformedDirection)
                }
                this.YJ.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let tt = !1;
            this.movement.computeCurrentFrameDeltas();
            const jt = this.movement.rotationDeltaCurrentFrame,
              bt = this.movement.zoomDeltaCurrentFrame,
              dt = this.movement.panDeltaCurrentFrame;
            if (0 === jt.x && 0 === jt.y && 0 === bt && 0 === dt.x && 0 === dt.y || (tt = !0, 0 === jt.x && 0 === jt.y && 0 === bt || this._applyRotationAndZoomDelta(jt.x, jt.y, bt), 0 === dt.x && 0 === dt.y || this._applyPanDelta(dt.x, dt.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), tt = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const jt = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < jt && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < jt && (this.inertialPanningY = 0), tt = !0
            }
            if (tt) this.stopInterpolation();
            else if (this._isInterpolating) {
              let tt = !1;
              const jt = this._scene.HI().getDeltaTime() / 1e3,
                bt = 1 - Math.pow(2, -jt / this._currentInterpolationFactor),
                dt = Zt(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const jt = Wt.j.sI[0].set(Zt(this._goalTarget.x, this.YJ.x), Zt(this._goalTarget.y, this.YJ.y), Zt(this._goalTarget.z, this.YJ.z));
                Wt.o.LerpToRef(this.target, jt, bt, this.YJ), 10 * Wt.o.Distance(this.target, jt) / dt < pt.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.Tm(jt), this.setTarget(this.target, !1, !0, !0)) : tt = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const jt = Wt.e.RotationAlphaBetaGammaToRef(Zt(this._goalAlpha, this.alpha), Zt(this._goalBeta, this.beta), 0, Wt.j.Quaternion[0]),
                  dt = Wt.e.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Wt.j.Quaternion[1]),
                  qt = Wt.e.SlerpToRef(dt, jt, bt, Wt.j.Quaternion[2]);
                qt.normalize();
                const Kt = qt.toAlphaBetaGammaToRef(Wt.j.sI[0]);
                if (this.alpha = Kt.x, this.beta = Kt.y, qt.isApprox(jt, pt.b / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const tt = jt.toAlphaBetaGammaToRef(Wt.j.sI[0]);
                  this.alpha = tt.x, this.beta = tt.y
                } else tt = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (dt - this.radius) * bt, Math.abs(dt / this.radius - 1) < pt.b ? (this._goalRadius = NaN, this.radius = dt) : tt = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const jt = Wt.j.Vector2[0].set(Zt(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), Zt(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                Wt.n.LerpToRef(this.targetScreenOffset, jt, bt, this.targetScreenOffset), Wt.n.Distance(this.targetScreenOffset, jt) < pt.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.Tm(jt)) : tt = !0
              }
              this._isInterpolating = tt
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Wt.o.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const tt = this.alpha;
            var jt, bt;
            this.alpha = function(tt) {
              let jt = Math.PI / 2;
              return 0 === tt.x && 0 === tt.z || (jt = Math.acos(tt.x / Math.sqrt(Math.pow(tt.x, 2) + Math.pow(tt.z, 2)))), tt.z < 0 && (jt = 2 * Math.PI - jt), jt
            }(this._computationVector), this.beta = (jt = this._computationVector.y, bt = this.radius, Math.acos(jt / bt));
            const dt = Math.round((tt - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * dt * Math.PI, this._checkLimits()
          }
          setPosition(tt) {
            this._position.equals(tt) || (this._position.Tm(tt), this.rebuildAnglesAndRadius())
          }
          setTarget(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (dt = this.overrideCloneAlphaBetaRadius ?? dt, tt.computeWorldMatrix) jt && tt.aE ? this._targetBoundingCenter = tt.aE().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, tt.computeWorldMatrix(), this._targetHost = tt, this.YJ = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const jt = tt,
                dt = this._getTargetPosition();
              if (dt && !bt && dt.equals(jt)) return;
              this._targetHost = null, this.YJ = jt, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            dt || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const tt = Math.cos(this.alpha),
              jt = Math.sin(this.alpha),
              bt = Math.cos(this.beta);
            let dt = Math.sin(this.beta);
            0 === dt && (dt = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const qt = this._getTargetPosition();
            if (this._computationVector.ljt(this.radius * tt * dt, this.radius * bt, this.radius * jt * dt), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Wt.o.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), qt.addToRef(this._computationVector, this._newPosition), this.Hx().collisionsEnabled && this.checkCollisions) {
              const tt = this.Hx().collisionCoordinator;
              this._collider || (this._collider = tt.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, tt.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.Tm(this._newPosition);
              let tt = this.upVector;
              this.allowUpsideDown && dt < 0 && (tt = tt.kT()), this._computeViewMatrix(this._position, qt, tt), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.Tm(qt), this._viewMatrix
          }
          zoomOn(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            tt = tt || this.Hx().meshes;
            const bt = Ct.d.MinMax(tt);
            let dt = this._calculateLowerRadiusFromModelBoundingSphere(bt.min, bt.max);
            if (dt = Math.max(Math.min(dt, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = dt * this.zoomOnFactor, this.mode === it.d.ORTHOGRAPHIC_CAMERA) {
              const tt = this.Hx().HI().getAspectRatio(this),
                jt = dt * this.zoomOnFactor / 2;
              this.orthoLeft = -jt * tt, this.orthoRight = jt * tt, this.orthoBottom = -jt, this.orthoTop = jt
            }
            this.focusOn({
              min: bt.min,
              max: bt.max,
              distance: dt
            }, jt)
          }
          focusOn(tt) {
            let jt, bt, dt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === tt.min) {
              const dt = tt || this.Hx().meshes;
              jt = Ct.d.MinMax(dt), bt = Wt.o.Distance(jt.min, jt.max)
            } else {
              jt = tt, bt = tt.distance
            }
            this.YJ = Ct.d.Center(jt), dt || (this.maxZ = 2 * bt)
          }
          createRigCamera(jt, bt) {
            let dt = 0;
            switch (this.cameraRigMode) {
              case it.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case it.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case it.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case it.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case it.d.RIG_MODE_VR:
                dt = this._cameraRigParams.stereoHalfAngle * (0 === bt ? 1 : -1);
                break;
              case it.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                dt = this._cameraRigParams.stereoHalfAngle * (0 === bt ? -1 : 1)
            }
            const qt = new tt(jt, this.alpha + dt, this.beta, this.radius, this.YJ, this.Hx());
            return qt._cameraRigParams = {}, qt.isRigCamera = !0, qt.rigParent = this, qt.upVector = this.upVector, qt.mode = this.mode, qt.orthoLeft = this.orthoLeft, qt.orthoRight = this.orthoRight, qt.orthoBottom = this.orthoBottom, qt.orthoTop = this.orthoTop, qt
          }
          _updateRigCameras() {
            const tt = this._rigCameras[0],
              jt = this._rigCameras[1];
            switch (tt.beta = jt.beta = this.beta, this.cameraRigMode) {
              case it.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case it.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case it.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case it.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case it.d.RIG_MODE_VR:
                tt.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, jt.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case it.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                tt.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, jt.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(tt, jt) {
            let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const dt = Wt.o.Distance(tt, jt),
              qt = this.Hx().HI().getAspectRatio(this),
              Kt = Math.tan(this.fov / 2),
              Dt = Kt * qt,
              Qt = .5 * dt * bt,
              Ct = Qt * Math.sqrt(1 + 1 / (Dt * Dt)),
              Jt = Qt * Math.sqrt(1 + 1 / (Kt * Kt));
            return Math.max(Ct, Jt)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(yt[Symbol.metadata] ?? null) : void 0;
          jt = [(0, qt.J)()], bt = [(0, qt.J)()], Qt = [(0, qt.J)()], Jt = [(0, qt.J)()], Vt = [(0, qt.I)("target")], Tt = [(0, qt.v)("targetHost")], nt = [(0, qt.J)()], zt = [(0, qt.J)()], Bt = [(0, qt.J)()], Yt = [(0, qt.J)()], Nt = [(0, qt.J)()], vt = [(0, qt.J)()], Ot = [(0, qt.J)()], St = [(0, qt.J)()], Mt = [(0, qt.J)()], Ht = [(0, qt.J)()], ct = [(0, qt.J)()], st = [(0, qt.J)()], mt = [(0, qt.J)()], Ut = [(0, qt.J)()], Gt = [(0, qt.I)()], xt = [(0, qt.J)()], Pt = [(0, qt.J)()], ut = [(0, qt.J)()], gt = [(0, qt.G)()], Xt = [(0, qt.J)()], Et = [(0, qt.J)()], Ft = [(0, qt.J)()], (0, dt.i)(tt, null, nt, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "inertialAlphaOffset" in tt,
              get: tt => tt.inertialAlphaOffset
            },
            metadata: Kt
          }, null, Lt), (0, dt.i)(tt, null, zt, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "inertialBetaOffset" in tt,
              get: tt => tt.inertialBetaOffset
            },
            metadata: Kt
          }, null, Lt), (0, dt.i)(tt, null, Bt, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "inertialRadiusOffset" in tt,
              get: tt => tt.inertialRadiusOffset
            },
            metadata: Kt
          }, null, Lt), (0, dt.i)(tt, null, xt, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: tt => "panningInertia" in tt,
              get: tt => tt.panningInertia
            },
            metadata: Kt
          }, null, Lt), (0, dt.i)(tt, null, Pt, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: tt => "zoomToMouseLocation" in tt,
              get: tt => tt.zoomToMouseLocation
            },
            metadata: Kt
          }, null, Lt), (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "alpha" in tt,
              get: tt => tt.alpha,
              set: (tt, jt) => {
                tt.alpha = jt
              }
            },
            metadata: Kt
          }, kt, ft), (0, dt.i)(null, null, bt, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: tt => "beta" in tt,
              get: tt => tt.beta,
              set: (tt, jt) => {
                tt.beta = jt
              }
            },
            metadata: Kt
          }, wt, At), (0, dt.i)(null, null, Qt, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: tt => "radius" in tt,
              get: tt => tt.radius,
              set: (tt, jt) => {
                tt.radius = jt
              }
            },
            metadata: Kt
          }, tj, jj), (0, dt.i)(null, null, Jt, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: tt => "overrideCloneAlphaBetaRadius" in tt,
              get: tt => tt.overrideCloneAlphaBetaRadius,
              set: (tt, jt) => {
                tt.overrideCloneAlphaBetaRadius = jt
              }
            },
            metadata: Kt
          }, bj, dj), (0, dt.i)(null, null, Vt, {
            kind: "field",
            name: "YJ",
            static: !1,
            private: !1,
            access: {
              has: tt => "YJ" in tt,
              get: tt => tt.YJ,
              set: (tt, jt) => {
                tt.YJ = jt
              }
            },
            metadata: Kt
          }, qj, Kj), (0, dt.i)(null, null, Tt, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: tt => "_targetHost" in tt,
              get: tt => tt._targetHost,
              set: (tt, jt) => {
                tt._targetHost = jt
              }
            },
            metadata: Kt
          }, Wj, Dj), (0, dt.i)(null, null, Yt, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "lowerAlphaLimit" in tt,
              get: tt => tt.lowerAlphaLimit,
              set: (tt, jt) => {
                tt.lowerAlphaLimit = jt
              }
            },
            metadata: Kt
          }, aj, Qj), (0, dt.i)(null, null, Nt, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "upperAlphaLimit" in tt,
              get: tt => tt.upperAlphaLimit,
              set: (tt, jt) => {
                tt.upperAlphaLimit = jt
              }
            },
            metadata: Kt
          }, Cj, Jj), (0, dt.i)(null, null, vt, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "lowerBetaLimit" in tt,
              get: tt => tt.lowerBetaLimit,
              set: (tt, jt) => {
                tt.lowerBetaLimit = jt
              }
            },
            metadata: Kt
          }, Vj, pj), (0, dt.i)(null, null, Ot, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "upperBetaLimit" in tt,
              get: tt => tt.upperBetaLimit,
              set: (tt, jt) => {
                tt.upperBetaLimit = jt
              }
            },
            metadata: Kt
          }, Ij, Tj), (0, dt.i)(null, null, St, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "lowerRadiusLimit" in tt,
              get: tt => tt.lowerRadiusLimit,
              set: (tt, jt) => {
                tt.lowerRadiusLimit = jt
              }
            },
            metadata: Kt
          }, nj, oj), (0, dt.i)(null, null, Mt, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "upperRadiusLimit" in tt,
              get: tt => tt.upperRadiusLimit,
              set: (tt, jt) => {
                tt.upperRadiusLimit = jt
              }
            },
            metadata: Kt
          }, rj, ij), (0, dt.i)(null, null, Ht, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "lowerTargetYLimit" in tt,
              get: tt => tt.lowerTargetYLimit,
              set: (tt, jt) => {
                tt.lowerTargetYLimit = jt
              }
            },
            metadata: Kt
          }, Rj, zj), (0, dt.i)(null, null, ct, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: tt => "inertialPanningX" in tt,
              get: tt => tt.inertialPanningX,
              set: (tt, jt) => {
                tt.inertialPanningX = jt
              }
            },
            metadata: Kt
          }, lj, Bj), (0, dt.i)(null, null, st, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: tt => "inertialPanningY" in tt,
              get: tt => tt.inertialPanningY,
              set: (tt, jt) => {
                tt.inertialPanningY = jt
              }
            },
            metadata: Kt
          }, Yj, Nj), (0, dt.i)(null, null, mt, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: tt => "pinchToPanMaxDistance" in tt,
              get: tt => tt.pinchToPanMaxDistance,
              set: (tt, jt) => {
                tt.pinchToPanMaxDistance = jt
              }
            },
            metadata: Kt
          }, vj, Oj), (0, dt.i)(null, null, Ut, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "panningDistanceLimit" in tt,
              get: tt => tt.panningDistanceLimit,
              set: (tt, jt) => {
                tt.panningDistanceLimit = jt
              }
            },
            metadata: Kt
          }, Sj, Mj), (0, dt.i)(null, null, Gt, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: tt => "panningOriginTarget" in tt,
              get: tt => tt.panningOriginTarget,
              set: (tt, jt) => {
                tt.panningOriginTarget = jt
              }
            },
            metadata: Kt
          }, Hj, cj), (0, dt.i)(null, null, ut, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: tt => "zoomOnFactor" in tt,
              get: tt => tt.zoomOnFactor,
              set: (tt, jt) => {
                tt.zoomOnFactor = jt
              }
            },
            metadata: Kt
          }, sj, mj), (0, dt.i)(null, null, gt, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "targetScreenOffset" in tt,
              get: tt => tt.targetScreenOffset,
              set: (tt, jt) => {
                tt.targetScreenOffset = jt
              }
            },
            metadata: Kt
          }, ej, Uj), (0, dt.i)(null, null, Xt, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: tt => "allowUpsideDown" in tt,
              get: tt => tt.allowUpsideDown,
              set: (tt, jt) => {
                tt.allowUpsideDown = jt
              }
            },
            metadata: Kt
          }, Gj, xj), (0, dt.i)(null, null, Et, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: tt => "useInputToRestoreState" in tt,
              get: tt => tt.useInputToRestoreState,
              set: (tt, jt) => {
                tt.useInputToRestoreState = jt
              }
            },
            metadata: Kt
          }, hj, Zj), (0, dt.i)(null, null, Ft, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: tt => "restoreStateInterpolationFactor" in tt,
              get: tt => tt.restoreStateInterpolationFactor,
              set: (tt, jt) => {
                tt.restoreStateInterpolationFactor = jt
              }
            },
            metadata: Kt
          }, Pj, uj), Kt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kt
          })
        })(), tt
      })(),
      ut = !1;
    ut || (ut = !0, Qt.b.AddNodeConstructor("ArcRotateCamera", ((tt, jt) => () => new Pt(tt, 0, 0, 1, Wt.o.Zero(), jt))), (0, Ut.g)("BABYLON.ArcRotateCamera", Pt))
  },
  42063: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt.d
    });
    var dt = bt(42070);
    (0, dt.e)()
  },
  42070: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Jt,
      e: () => pt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(38548),
      Wt = bt(38663),
      Dt = bt(42073),
      Qt = bt(42037),
      Ct = bt(38591);
    let Jt = (() => {
        var tt;
        let jt, bt, Qt = Dt.c,
          Ct = [],
          Jt = [],
          Vt = [],
          pt = [];
        return tt = class extends Qt {
          constructor(tt, jt, bt, qt) {
            super(tt, bt, qt), this.groundColor = (0, dt.l)(this, Ct, new Wt.b(0, 0, 0)), this.direction = ((0, dt.l)(this, Jt), (0, dt.l)(this, Vt, void 0)), (0, dt.l)(this, pt), this.direction = jt || Kt.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(tt) {
            return this.direction = Kt.o.Normalize(tt.subtract(Kt.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(tt, jt) {
            const bt = Kt.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", bt.x, bt.y, bt.z, 0, jt), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), jt), this
          }
          transferToNodeMaterialEffect(tt, jt) {
            const bt = Kt.o.Normalize(this.direction);
            return tt.setFloat3(jt, bt.x, bt.y, bt.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Kt.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Dt.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(tt, jt) {
            tt["HEMILIGHT" + jt] = !0
          }
        }, (() => {
          const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qt[Symbol.metadata] ?? null) : void 0;
          jt = [(0, qt.n)()], bt = [(0, qt.I)()], (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "groundColor" in tt,
              get: tt => tt.groundColor,
              set: (tt, jt) => {
                tt.groundColor = jt
              }
            },
            metadata: Kt
          }, Ct, Jt), (0, dt.i)(null, null, bt, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: tt => "direction" in tt,
              get: tt => tt.direction,
              set: (tt, jt) => {
                tt.direction = jt
              }
            },
            metadata: Kt
          }, Vt, pt), Kt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kt
          })
        })(), tt
      })(),
      Vt = !1;

    function pt() {
      Vt || (Vt = !0, Qt.b.AddNodeConstructor("Light_Type_3", ((tt, jt) => () => new Jt(tt, Kt.o.Zero(), jt))), (0, Ct.g)("BABYLON.HemisphericLight", Jt))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);