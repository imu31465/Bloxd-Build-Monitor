export const id = 322;
export const ids = [322];
export const modules = {
  44804: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => os
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(40298),
      Ys = xs(40273),
      Xs = xs(40301),
      rs = xs(43930),
      Es = xs(44140),
      qs = xs(43901),
      Ns = xs(43625),
      Ks = xs(40277);
    class ws {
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
        const ds = this._attachedCamera.x_();
        this._onPrePointerObservableObserver = ds.onPrePointerObservable.add((ss => {
          ss.type !== qs.c.POINTERDOWN ? ss.type === qs.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = ss.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const ss = Ns.c.Now;
          let ds = 0;
          null != this._lastFrameTime && (ds = ss - this._lastFrameTime), this._lastFrameTime = ss, this._applyUserInteraction();
          const xs = ss - this._lastInteractionTime - this._idleRotationWaitTime,
            fs = Math.max(Math.min(xs / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * fs, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (ds / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ss = this._attachedCamera.x_();
        this._onPrePointerObservableObserver && ss.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(ss) {
        this._lastInteractionTime = ss ?? Ns.c.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < Ks.b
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
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = Ns.c.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    xs(44811);
    class Ls {
      constructor() {
        this._easingMode = Ls.EASINGMODE_EASEIN
      }
      setEasingMode(ss) {
        const ds = Math.min(Math.max(ss, 0), 2);
        this._easingMode = ds
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(ss) {
        throw new Error("You must implement this method")
      }
      ease(ss) {
        switch (this._easingMode) {
          case Ls.EASINGMODE_EASEIN:
            return this.easeInCore(ss);
          case Ls.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - ss)
        }
        return ss >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - ss))) + .5 : .5 * this.easeInCore(2 * ss)
      }
    }
    Ls.EASINGMODE_EASEIN = 0, Ls.EASINGMODE_EASEOUT = 1, Ls.EASINGMODE_EASEINOUT = 2;
    var Vs = xs(44815);
    class Fs {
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
        const ds = this._attachedCamera;
        ds && (ss ? this._onMeshTargetChangedObserver = ds.onMeshTargetChangedObservable.add((ss => {
          if (ss && (ss.computeWorldMatrix(!0), ss.A_)) {
            const ds = ss.A_().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * ds, this.upperRadiusTransitionRange = .05 * ds
          }
        })) : this._onMeshTargetChangedObserver && ds.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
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
        this._radiusBounceTransition || (Fs.EasingFunction.setEasingMode(Fs.EasingMode), this._radiusBounceTransition = Vs.c.CreateAnimation("radius", Vs.c.ANIMATIONTYPE_FLOAT, 60, Fs.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const ds = Vs.c.TransitionTo("radius", this._attachedCamera.radius + ss, this._attachedCamera, this._attachedCamera.x_(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        ds && this._animatables.push(ds)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    Fs.EasingFunction = new class extends Ls {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = ss
      }
      easeInCore(ss) {
        const ds = Math.max(0, this.amplitude);
        return Math.pow(ss, 3) - ss * ds * Math.sin(3.141592653589793 * ss)
      }
    }(.3), Fs.EasingMode = Ls.EASINGMODE_EASEOUT;
    class is {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Gs.c, this._mode = is.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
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
        const ds = this._attachedCamera.x_();
        is.EasingFunction.setEasingMode(is.EasingMode), this._onPrePointerObservableObserver = ds.onPrePointerObservable.add((ss => {
          ss.type !== qs.c.POINTERDOWN ? ss.type === qs.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = ss.onMeshTargetChangedObservable.add((ss => {
          ss && ss.A_ && this.zoomOnMesh(ss, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = ss.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ss = this._attachedCamera.x_();
        this._onPrePointerObservableObserver && ss.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ss.computeWorldMatrix(!0);
        const fs = ss.A_().boundingBox;
        this.zoomOnBoundingInfo(fs.minimumWorld, fs.maximumWorld, ds, xs)
      }
      zoomOnMeshHierarchy(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ss.computeWorldMatrix(!0);
        const fs = ss.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(fs.min, fs.max, ds, xs)
      }
      zoomOnMeshesHierarchy(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const fs = new Ys.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Bs = new Ys.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let Gs = 0; Gs < ss.length; Gs++) {
          const ds = ss[Gs].getHierarchyBoundingVectors(!0);
          Ys.o.CheckExtends(ds.min, fs, Bs), Ys.o.CheckExtends(ds.max, fs, Bs)
        }
        this.zoomOnBoundingInfo(fs, Bs, ds, xs)
      }
      zoomOnBoundingInfo(ss, ds) {
        let xs, fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const Gs = ss.y,
          Xs = Gs + (ds.y - Gs) * this._positionScale,
          rs = ds.subtract(ss).scale(.5);
        if (!isFinite(Xs)) return !1;
        if (fs) xs = new Ys.o(0, Xs, 0);
        else {
          const ds = ss.add(rs);
          xs = new Ys.o(ds.x, Xs, ds.z)
        }
        this._vectorTransition || (this._vectorTransition = Vs.c.CreateAnimation("target", Vs.c.ANIMATIONTYPE_VECTOR3, 60, is.EasingFunction)), this._betaIsAnimating = !0;
        let Es = Vs.c.TransitionTo("target", xs, this._attachedCamera, this._attachedCamera.x_(), 60, this._vectorTransition, this._framingTime);
        Es && this._animatables.push(Es);
        let qs = 0;
        if (this._mode === is.FitFrustumSidesMode) {
          const xs = this._calculateLowerRadiusFromModelBoundingSphere(ss, ds);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = rs.length() + this._attachedCamera.minZ), qs = xs
        } else this._mode === is.IgnoreBoundsSizeMode && (qs = this._calculateLowerRadiusFromModelBoundingSphere(ss, ds), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const xs = ds.subtract(ss).length();
          this._attachedCamera.panningSensibility = 5e3 / xs, this._attachedCamera.wheelPrecision = 100 / qs
        }
        return this._radiusTransition || (this._radiusTransition = Vs.c.CreateAnimation("radius", Vs.c.ANIMATIONTYPE_FLOAT, 60, is.EasingFunction)), Es = Vs.c.TransitionTo("radius", qs, this._attachedCamera, this._attachedCamera.x_(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), Bs && Bs(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), Es && this._animatables.push(Es), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(ss, ds) {
        const xs = this._attachedCamera;
        if (!xs) return 0;
        let fs = xs._calculateLowerRadiusFromModelBoundingSphere(ss, ds, this._radiusScale);
        return xs.lowerRadiusLimit && this._mode === is.IgnoreBoundsSizeMode && (fs = fs < xs.lowerRadiusLimit ? xs.lowerRadiusLimit : fs), xs.upperRadiusLimit && (fs = fs > xs.upperRadiusLimit ? xs.upperRadiusLimit : fs), fs
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const ss = Ns.c.Now - this._lastInteractionTime,
          ds = .5 * Math.PI - this._defaultElevation,
          xs = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > xs && ss >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = Vs.c.CreateAnimation("beta", Vs.c.ANIMATIONTYPE_FLOAT, 60, is.EasingFunction));
          const ss = Vs.c.TransitionTo("beta", ds, this._attachedCamera, this._attachedCamera.x_(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          ss && this._animatables.push(ss)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = Ns.c.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    is.EasingFunction = new class extends Ls {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = ss
      }
      easeInCore(ss) {
        return this.exponent <= 0 ? ss : (Math.exp(this.exponent * ss) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, is.EasingMode = Ls.EASINGMODE_EASEINOUT, is.IgnoreBoundsSizeMode = 0, is.FitFrustumSidesMode = 1;
    var Os = xs(43928),
      ps = xs(43923),
      us = xs(43957),
      gs = xs(43823);
    let es = (() => {
        var ss;
        let ds, xs = [],
          Gs = [];
        return ss = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, fs.l)(this, xs, [0, 1, 2]), this._pointerInput = (0, fs.l)(this, Gs)
          }
          attachControl(ss) {
            ss = gs.f.BackCompatCameraNoPreventDefault(arguments);
            const ds = this.camera.IK(),
              xs = ds.getInputElement();
            let fs = 0,
              Bs = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Gs => {
              const Ys = Gs.event,
                Xs = "touch" === Ys.pointerType;
              if (Gs.type !== qs.c.POINTERMOVE && -1 === this.buttons.indexOf(Ys.button)) return;
              const rs = Ys.target;
              if (this._altKey = Ys.altKey, this._ctrlKey = Ys.ctrlKey, this._metaKey = Ys.metaKey, this._shiftKey = Ys.shiftKey, this._buttonsPressed = Ys.buttons, ds.isPointerLock) {
                const ss = Ys.movementX,
                  ds = Ys.movementY;
                this.onTouch(null, ss, ds), this._pointA = null, this._pointB = null
              } else {
                if (Gs.type !== qs.c.POINTERDOWN && Gs.type !== qs.c.POINTERDOUBLETAP && Xs && this._pointA?.pointerId !== Ys.pointerId && this._pointB?.pointerId !== Ys.pointerId) return;
                if (Gs.type !== qs.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Xs)
                  if (Gs.type === qs.c.POINTERDOUBLETAP) this.onDoubleTap(Ys.pointerType, Ys);
                  else if (Gs.type !== qs.c.POINTERUP || this._currentMousePointerIdDown !== Ys.pointerId && !Xs) {
                  if (Gs.type === qs.c.POINTERMOVE)
                    if (ss || Ys.preventDefault(), this._pointA && null === this._pointB) {
                      const ss = Ys.clientX - this._pointA.x,
                        ds = Ys.clientY - this._pointA.y;
                      this._pointA.x = Ys.clientX, this._pointA.y = Ys.clientY, this.onTouch(this._pointA, ss, ds)
                    } else if (this._pointA && this._pointB) {
                    const ss = this._pointA.pointerId === Ys.pointerId ? this._pointA : this._pointB;
                    ss.x = Ys.clientX, ss.y = Ys.clientY;
                    const ds = this._pointA.x - this._pointB.x,
                      xs = this._pointA.y - this._pointB.y,
                      Xs = ds * ds + xs * xs,
                      rs = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Ys.pointerId,
                        type: Gs.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, fs, Xs, Bs, rs), Bs = rs, fs = Xs
                  }
                } else {
                  try {
                    rs?.releasePointerCapture(Ys.pointerId)
                  } catch (Es) {}
                  Xs || (this._pointB = null), ds._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Ys.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Ys.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== fs || Bs) && (this.onMultiTouch(this._pointA, this._pointB, fs, 0, Bs, null), fs = 0, Bs = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Ys), ss || Ys.preventDefault()
                } else {
                  try {
                    rs?.setPointerCapture(Ys.pointerId)
                  } catch (Es) {}
                  if (null === this._pointA) this._pointA = {
                    x: Ys.clientX,
                    y: Ys.clientY,
                    pointerId: Ys.pointerId,
                    type: Ys.pointerType,
                    button: Ys.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Ys.clientX,
                      y: Ys.clientY,
                      pointerId: Ys.pointerId,
                      type: Ys.pointerType,
                      button: Ys.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || Xs || (this._currentMousePointerIdDown = Ys.pointerId), this.onButtonDown(Ys), ss || (Ys.preventDefault(), xs && xs.focus())
                }
              }
            }, this._observer = this.camera.x_()._inputManager._addCameraPointerObserver(this._pointerInput, qs.c.POINTERDOWN | qs.c.POINTERUP | qs.c.POINTERMOVE | qs.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, fs = 0, Bs = null, this.onLostFocus()
            }, this._contextMenuBind = ss => this.onContextMenu(ss), xs && xs.addEventListener("contextmenu", this._contextMenuBind, !1);
            const Gs = this.camera.x_().IK().getHostWindow();
            Gs && gs.f.RegisterTopRootEvents(Gs, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const ss = this.camera.x_().IK().getHostWindow();
              ss && gs.f.UnregisterTopRootEvents(ss, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.x_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const ss = this.camera.x_().IK().getInputElement();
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
          onDoubleTap(ss, ds) {}
          onTouch(ss, ds, xs) {}
          onMultiTouch(ss, ds, xs, fs, Bs, Gs) {}
          onContextMenu(ss) {
            ss.preventDefault()
          }
          onButtonDown(ss) {}
          onButtonUp(ss) {}
          onLostFocus() {}
        }, (() => {
          const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ds = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ss => "buttons" in ss,
              get: ss => ss.buttons,
              set: (ss, ds) => {
                ss.buttons = ds
              }
            },
            metadata: Ys
          }, xs, Gs), Ys && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ys
          })
        })(), ss
      })(),
      Rs = (() => {
        var ss;
        let ds, xs, Gs, Ys = es,
          Xs = [],
          rs = [],
          Es = [],
          qs = [],
          Ns = [],
          Ks = [];
        return ss = class extends Ys {
          constructor() {
            super(...arguments), this.pinchZoom = (0, fs.l)(this, Xs, !0), this.multiTouchPanning = ((0, fs.l)(this, rs), (0, fs.l)(this, Es, !0)), this.multiTouchPanAndZoom = ((0, fs.l)(this, qs), (0, fs.l)(this, Ns, !0)), this._isPinching = ((0, fs.l)(this, Ks), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(ss, ds) {}
          _computeMultiTouchPanning(ss, ds) {}
          onMultiTouch(ss, ds, xs, fs, Bs, Gs) {
            0 === xs && null === Bs || 0 === fs && null === Gs || (this.multiTouchPanAndZoom ? (this._computePinchZoom(xs, fs), this._computeMultiTouchPanning(Bs, Gs)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(xs, fs), this._isPinching = !0) : this._computeMultiTouchPanning(Bs, Gs)) : this.multiTouchPanning ? this._computeMultiTouchPanning(Bs, Gs) : this.pinchZoom && this._computePinchZoom(xs, fs))
          }
          onButtonUp(ss) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ys[Symbol.metadata] ?? null) : void 0;
          ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchZoom" in ss,
              get: ss => ss.pinchZoom,
              set: (ss, ds) => {
                ss.pinchZoom = ds
              }
            },
            metadata: ws
          }, Xs, rs), (0, fs.h)(null, null, xs, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: ss => "multiTouchPanning" in ss,
              get: ss => ss.multiTouchPanning,
              set: (ss, ds) => {
                ss.multiTouchPanning = ds
              }
            },
            metadata: ws
          }, Es, qs), (0, fs.h)(null, null, Gs, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "multiTouchPanAndZoom" in ss,
              get: ss => ss.multiTouchPanAndZoom,
              set: (ss, ds) => {
                ss.multiTouchPanAndZoom = ds
              }
            },
            metadata: ws
          }, Ns, Ks), ws && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ws
          })
        })(), ss
      })(),
      Ss = (() => {
        var ss;
        let ds, xs, Gs, Ys, Xs, rs, Es, qs = Rs,
          Ns = [],
          Ks = [],
          ws = [],
          Ls = [],
          Vs = [],
          Fs = [],
          is = [],
          Os = [],
          ps = [],
          us = [],
          gs = [],
          es = [],
          Ss = [],
          bs = [];
        return ss = class extends qs {
          constructor() {
            super(...arguments), this.buttons = (0, fs.l)(this, Ns, [0, 1, 2]), this.angularSensibilityX = ((0, fs.l)(this, Ks), (0, fs.l)(this, ws, 1e3)), this.angularSensibilityY = ((0, fs.l)(this, Ls), (0, fs.l)(this, Vs, 1e3)), this.pinchPrecision = ((0, fs.l)(this, Fs), (0, fs.l)(this, is, 12)), this.pinchDeltaPercentage = ((0, fs.l)(this, Os), (0, fs.l)(this, ps, 0)), this.useNaturalPinchZoom = ((0, fs.l)(this, us), (0, fs.l)(this, gs, !1)), this.panningSensibility = ((0, fs.l)(this, es), (0, fs.l)(this, Ss, 1e3)), this.pinchInwards = ((0, fs.l)(this, bs), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(ss, ds) {
            if (ss && ds) {
              const xs = ds.x - ss.x,
                fs = ds.y - ss.y,
                Bs = this.camera.movement.input.getEntry("pointer", "pan"),
                Gs = Bs?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== Gs && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -xs * Gs, this.camera.movement.panAccumulatedPixels.y += fs * Gs)
            }
          }
          _computePinchZoom(ds, xs) {
            const fs = this.camera.radius || ss.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = fs * Math.sqrt(ds) / Math.sqrt(xs);
            else if (this.pinchDeltaPercentage) {
              const ss = .001 * (xs - ds) * fs * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ss
            } else {
              const ss = (xs - ds) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ss
            }
          }
          onTouch(ss, ds, xs) {
            const fs = this._activeEntry ?? (this.camera.IK().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (fs)
              if ("pan" === fs.interaction) {
                const ss = fs.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== ss && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -ds * ss, this.camera.movement.panAccumulatedPixels.y += xs * ss)
              } else if ("rotate" === fs.interaction) {
              const ss = fs.Vjs ?? fs.sensitivity ?? 1 / this.angularSensibilityX,
                Bs = fs.Fjs ?? fs.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -ds * ss, this.camera.movement.rotationAccumulatedPixels.y += -xs * Bs
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(ss, ds, xs, fs, Bs, Gs) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(fs) - Math.sqrt(xs)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(ss, ds, xs, fs, Bs, Gs)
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
          const Rs = "function" === typeof Symbol && Symbol.metadata ? Object.create(qs[Symbol.metadata] ?? null) : void 0;
          ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], Ys = [(0, Bs.I)()], Xs = [(0, Bs.I)()], rs = [(0, Bs.I)()], Es = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ss => "buttons" in ss,
              get: ss => ss.buttons,
              set: (ss, ds) => {
                ss.buttons = ds
              }
            },
            metadata: Rs
          }, Ns, Ks), (0, fs.h)(null, null, xs, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: ss => "angularSensibilityX" in ss,
              get: ss => ss.angularSensibilityX,
              set: (ss, ds) => {
                ss.angularSensibilityX = ds
              }
            },
            metadata: Rs
          }, ws, Ls), (0, fs.h)(null, null, Gs, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: ss => "angularSensibilityY" in ss,
              get: ss => ss.angularSensibilityY,
              set: (ss, ds) => {
                ss.angularSensibilityY = ds
              }
            },
            metadata: Rs
          }, Vs, Fs), (0, fs.h)(null, null, Ys, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchPrecision" in ss,
              get: ss => ss.pinchPrecision,
              set: (ss, ds) => {
                ss.pinchPrecision = ds
              }
            },
            metadata: Rs
          }, is, Os), (0, fs.h)(null, null, Xs, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchDeltaPercentage" in ss,
              get: ss => ss.pinchDeltaPercentage,
              set: (ss, ds) => {
                ss.pinchDeltaPercentage = ds
              }
            },
            metadata: Rs
          }, ps, us), (0, fs.h)(null, null, rs, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "useNaturalPinchZoom" in ss,
              get: ss => ss.useNaturalPinchZoom,
              set: (ss, ds) => {
                ss.useNaturalPinchZoom = ds
              }
            },
            metadata: Rs
          }, gs, es), (0, fs.h)(null, null, Es, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningSensibility" in ss,
              get: ss => ss.panningSensibility,
              set: (ss, ds) => {
                ss.panningSensibility = ds
              }
            },
            metadata: Rs
          }, Ss, bs), Rs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rs
          })
        })(), ss.MinimumRadiusForPinch = .001, ss
      })();
    us.d.ArcRotateCameraPointersInput = Ss;
    var bs = xs(43904);
    let Ws = (() => {
      var ss;
      let ds, xs, Gs, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs = [],
        Fs = [],
        is = [],
        Os = [],
        ps = [],
        us = [],
        es = [],
        Rs = [],
        Ss = [],
        Ws = [],
        cs = [],
        Hs = [],
        vs = [],
        Us = [],
        Ts = [],
        ys = [],
        Zs = [],
        Cs = [],
        As = [],
        zs = [],
        as = [];
      return ss = class {
        constructor() {
          this.camera = (0, fs.l)(this, Vs), this.keysUp = (0, fs.l)(this, Fs, [38]), this.keysDown = ((0, fs.l)(this, is), (0, fs.l)(this, Os, [40])), this.keysLeft = ((0, fs.l)(this, ps), (0, fs.l)(this, us, [37])), this.keysRight = ((0, fs.l)(this, es), (0, fs.l)(this, Rs, [39])), this.keysReset = ((0, fs.l)(this, Ss), (0, fs.l)(this, Ws, [220])), this.keysZoomIn = ((0, fs.l)(this, cs), (0, fs.l)(this, Hs, [187, 107])), this.keysZoomOut = ((0, fs.l)(this, vs), (0, fs.l)(this, Us, [189, 109])), this.panningSensibility = ((0, fs.l)(this, Ts), (0, fs.l)(this, ys, 50)), this.zoomingSensibility = ((0, fs.l)(this, Zs), (0, fs.l)(this, Cs, 25)), this.angularSpeed = ((0, fs.l)(this, As), (0, fs.l)(this, zs, .01)), this._useAltToZoom = ((0, fs.l)(this, as), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new Ys.m, this._panDirection = new Ys.m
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
            ds = ss.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && ds ? ss.inputMap.splice(ss.inputMap.indexOf(ds), 1) : this._useAltToZoom && !ds && ss.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(ss) {
          ss = gs.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.x_(), this._engine = this._scene.IK(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((ds => {
            const xs = ds.event;
            if (!xs.metaKey)
              if (ds.type === bs.b.KEYDOWN) {
                if (this._ctrlPressed = xs.ctrlKey, this._altPressed = xs.altKey, -1 !== this.keysUp.indexOf(xs.keyCode) || -1 !== this.keysDown.indexOf(xs.keyCode) || -1 !== this.keysLeft.indexOf(xs.keyCode) || -1 !== this.keysRight.indexOf(xs.keyCode) || -1 !== this.keysReset.indexOf(xs.keyCode) || -1 !== this.keysZoomIn.indexOf(xs.keyCode) || -1 !== this.keysZoomOut.indexOf(xs.keyCode)) {
                  -1 === this._keys.indexOf(xs.keyCode) && this._keys.push(xs.keyCode), xs.preventDefault && (ss || xs.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(xs.keyCode) || -1 !== this.keysDown.indexOf(xs.keyCode) || -1 !== this.keysLeft.indexOf(xs.keyCode) || -1 !== this.keysRight.indexOf(xs.keyCode) || -1 !== this.keysReset.indexOf(xs.keyCode) || -1 !== this.keysZoomIn.indexOf(xs.keyCode) || -1 !== this.keysZoomOut.indexOf(xs.keyCode)) {
              const ds = this._keys.indexOf(xs.keyCode);
              ds >= 0 && this._keys.splice(ds, 1), xs.preventDefault && (ss || xs.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ss = this.camera,
              ds = ss.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const xs = this._rotateDirection.set(0, 0),
              fs = this._panDirection.set(0, 0);
            let Bs = 0,
              Gs = 0;
            for (let Ys = 0; Ys < this._keys.length; Ys++) {
              const Xs = this._keys[Ys];
              if (this._keyboardConditions.key = Xs, -1 === this.keysReset.indexOf(Xs)) {
                const ss = ds.resolveInteraction("keyboard", this._keyboardConditions);
                if (ss)
                  if ("pan" === ss.interaction) Gs = Math.max(Gs, ss.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Xs) ? fs.x -= 1 : -1 !== this.keysRight.indexOf(Xs) ? fs.x += 1 : -1 !== this.keysUp.indexOf(Xs) ? fs.y += 1 : -1 !== this.keysDown.indexOf(Xs) && (fs.y -= 1);
                  else if ("zoom" === ss.interaction) {
                  const xs = ss.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(Xs) || -1 !== this.keysZoomIn.indexOf(Xs) ? ds.handlers.zoom(xs) : -1 === this.keysDown.indexOf(Xs) && -1 === this.keysZoomOut.indexOf(Xs) || ds.handlers.zoom(-xs)
                } else "rotate" === ss.interaction && (Bs = Math.max(Bs, ss.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(Xs) ? xs.x -= 1 : -1 !== this.keysRight.indexOf(Xs) ? xs.x += 1 : -1 !== this.keysUp.indexOf(Xs) ? xs.y -= 1 : -1 !== this.keysDown.indexOf(Xs) && (xs.y += 1))
              } - 1 !== this.keysReset.indexOf(Xs) && ss.useInputToRestoreState && ss.restoreState()
            }
            0 === xs.x && 0 === xs.y || (xs.normalize().scaleInPlace(Bs), ds.handlers.rotate(xs.x, xs.y)), 0 === fs.x && 0 === fs.y || (fs.normalize().scaleInPlace(Gs), ds.handlers.pan(fs.x, fs.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], Xs = [(0, Bs.I)()], rs = [(0, Bs.I)()], Es = [(0, Bs.I)()], qs = [(0, Bs.I)()], Ns = [(0, Bs.I)()], Ks = [(0, Bs.I)()], ws = [(0, Bs.I)()], Ls = [(0, Bs.I)()], (0, fs.h)(ss, null, Ls, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAltToZoom" in ss,
            get: ss => ss.useAltToZoom
          },
          metadata: Ys
        }, null, Vs), (0, fs.h)(null, null, ds, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUp" in ss,
            get: ss => ss.keysUp,
            set: (ss, ds) => {
              ss.keysUp = ds
            }
          },
          metadata: Ys
        }, Fs, is), (0, fs.h)(null, null, xs, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDown" in ss,
            get: ss => ss.keysDown,
            set: (ss, ds) => {
              ss.keysDown = ds
            }
          },
          metadata: Ys
        }, Os, ps), (0, fs.h)(null, null, Gs, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysLeft" in ss,
            get: ss => ss.keysLeft,
            set: (ss, ds) => {
              ss.keysLeft = ds
            }
          },
          metadata: Ys
        }, us, es), (0, fs.h)(null, null, Xs, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRight" in ss,
            get: ss => ss.keysRight,
            set: (ss, ds) => {
              ss.keysRight = ds
            }
          },
          metadata: Ys
        }, Rs, Ss), (0, fs.h)(null, null, rs, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysReset" in ss,
            get: ss => ss.keysReset,
            set: (ss, ds) => {
              ss.keysReset = ds
            }
          },
          metadata: Ys
        }, Ws, cs), (0, fs.h)(null, null, Es, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysZoomIn" in ss,
            get: ss => ss.keysZoomIn,
            set: (ss, ds) => {
              ss.keysZoomIn = ds
            }
          },
          metadata: Ys
        }, Hs, vs), (0, fs.h)(null, null, qs, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysZoomOut" in ss,
            get: ss => ss.keysZoomOut,
            set: (ss, ds) => {
              ss.keysZoomOut = ds
            }
          },
          metadata: Ys
        }, Us, Ts), (0, fs.h)(null, null, Ns, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "panningSensibility" in ss,
            get: ss => ss.panningSensibility,
            set: (ss, ds) => {
              ss.panningSensibility = ds
            }
          },
          metadata: Ys
        }, ys, Zs), (0, fs.h)(null, null, Ks, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "zoomingSensibility" in ss,
            get: ss => ss.zoomingSensibility,
            set: (ss, ds) => {
              ss.zoomingSensibility = ds
            }
          },
          metadata: Ys
        }, Cs, As), (0, fs.h)(null, null, ws, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: ss => "angularSpeed" in ss,
            get: ss => ss.angularSpeed,
            set: (ss, ds) => {
              ss.angularSpeed = ds
            }
          },
          metadata: Ys
        }, zs, as), Ys && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ys
        })
      })(), ss
    })();
    us.d.ArcRotateCameraKeyboardMoveInput = Ws;
    var cs = xs(40997),
      Hs = xs(43908);
    let vs = (() => {
      var ss;
      let ds, xs, Gs, rs = [],
        Es = [],
        Ns = [],
        ws = [],
        Ls = [],
        Vs = [];
      return ss = class {
        constructor() {
          this.wheelPrecision = (0, fs.l)(this, rs, 3), this.zoomToMouseLocation = ((0, fs.l)(this, Es), (0, fs.l)(this, Ns, !1)), this.wheelDeltaPercentage = ((0, fs.l)(this, ws), (0, fs.l)(this, Ls, 0)), this.customComputeDeltaFromMouseWheel = ((0, fs.l)(this, Vs), null), this._viewOffset = new Ys.o(0, 0, 0), this._globalOffset = new Ys.o(0, 0, 0), this._inertialPanning = Ys.o.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(ss, ds) {
          let xs;
          const fs = .01 * ss * this.wheelDeltaPercentage * ds;
          return xs = ss > 0 ? fs / (1 + this.wheelDeltaPercentage) : fs * (1 + this.wheelDeltaPercentage), xs
        }
        attachControl(ss) {
          ss = gs.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = ds => {
            if (ds.type !== qs.c.POINTERWHEEL) return;
            const xs = ds.event;
            let fs;
            const Bs = xs.deltaMode === Hs.e.DOM_DELTA_LINE ? 40 : 1,
              Gs = -xs.deltaY * Bs;
            if (this.customComputeDeltaFromMouseWheel) fs = this.customComputeDeltaFromMouseWheel(Gs, this, xs);
            else if (this.wheelDeltaPercentage) {
              if (fs = this._computeDeltaFromMouseWheelLegacyEvent(Gs, this.camera.radius), fs > 0) {
                const ss = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let ds = this.camera.radius,
                  xs = ss + fs;
                for (let fs = 0; fs < 20 && !(ds <= xs) && !(Math.abs(xs * this.camera.inertia) < .001); fs++) ds -= xs, xs *= this.camera.inertia;
                ds = (0, Xs.Clamp)(ds, 0, Number.MAX_VALUE), fs = this._computeDeltaFromMouseWheelLegacyEvent(Gs, ds)
              }
            } else {
              const ss = this.camera.movement.input.getEntry("wheel", "zoom");
              fs = Gs * (ss?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            fs && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(fs)) : this.camera.movement.zoomAccumulatedPixels += fs), xs.preventDefault && (ss || xs.preventDefault())
          }, this._observer = this.camera.x_()._inputManager._addCameraPointerObserver(this._wheel, qs.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.vxs(0)
        }
        detachControl() {
          this._observer && (this.camera.x_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const ss = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(ss.inertialAlphaOffset) + Math.abs(ss.inertialBetaOffset) + Math.abs(ss.inertialRadiusOffset)) {
            this._updateHitPlane(), ss.target.addInPlace(this._inertialPanning), ss.radius -= this._zoomToMouseRadiusOffset;
            const ds = ss.movement.getFrameIndependentDecay(ss.inertia);
            this._inertialPanning.scaleInPlace(ds), this._zoomToMouseRadiusOffset *= ds, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < Ks.b && (this._zoomToMouseRadiusOffset = 0)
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
            ds = ss.target.subtract(ss.position);
          this._hitPlane = cs.b.FromPositionAndNormal(ss.target, ds)
        }
        _getPosition() {
          const ss = this.camera,
            ds = ss.x_(),
            xs = ds.createPickingRay(ds.pointerX, ds.pointerY, Ys.d.Identity(), ss, !1);
          0 === ss.targetScreenOffset.x && 0 === ss.targetScreenOffset.y || (this._viewOffset.set(ss.targetScreenOffset.x, ss.targetScreenOffset.y, 0), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), this._globalOffset = Ys.o.TransformNormal(this._viewOffset, ss._cameraTransformMatrix), xs.origin.addInPlace(this._globalOffset));
          let fs = 0;
          return this._hitPlane && (fs = xs.intersectsPlane(this._hitPlane) ?? 0), xs.origin.addInPlace(xs.direction.scaleInPlace(fs))
        }
        _zoomToMouse(ss) {
          const ds = this.camera,
            xs = 1 - ds.inertia,
            fs = ds.movement.getFrameIndependentInputScale(ds.inertia);
          if (ds.lowerRadiusLimit) {
            const Bs = ds.lowerRadiusLimit ?? 0;
            ds.radius - (this._zoomToMouseRadiusOffset + ss * fs) / xs < Bs && (ss = ((ds.radius - Bs) * xs - this._zoomToMouseRadiusOffset) / fs)
          }
          if (ds.upperRadiusLimit) {
            const Bs = ds.upperRadiusLimit ?? 0;
            ds.radius - (this._zoomToMouseRadiusOffset + ss * fs) / xs > Bs && (ss = ((ds.radius - Bs) * xs - this._zoomToMouseRadiusOffset) / fs)
          }
          const Bs = ss / xs / ds.radius,
            Gs = this._getPosition(),
            Xs = Ys.k.kK[6];
          Gs.subtractToRef(ds.target, Xs), Xs.scaleInPlace(Bs), Xs.scaleInPlace(xs), Xs.scaleInPlace(fs), this._inertialPanning.addInPlace(Xs), this._zoomToMouseRadiusOffset += ss * fs
        }
        _zeroIfClose(ss) {
          Math.abs(ss.x) < Ks.b && (ss.x = 0), Math.abs(ss.y) < Ks.b && (ss.y = 0), Math.abs(ss.z) < Ks.b && (ss.z = 0)
        }
      }, (() => {
        const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecision" in ss,
            get: ss => ss.wheelPrecision,
            set: (ss, ds) => {
              ss.wheelPrecision = ds
            }
          },
          metadata: Ys
        }, rs, Es), (0, fs.h)(null, null, xs, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: ss => "zoomToMouseLocation" in ss,
            get: ss => ss.zoomToMouseLocation,
            set: (ss, ds) => {
              ss.zoomToMouseLocation = ds
            }
          },
          metadata: Ys
        }, Ns, ws), (0, fs.h)(null, null, Gs, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelDeltaPercentage" in ss,
            get: ss => ss.wheelDeltaPercentage,
            set: (ss, ds) => {
              ss.wheelDeltaPercentage = ds
            }
          },
          metadata: Ys
        }, Ls, Vs), Ys && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ys
        })
      })(), ss
    })();
    us.d.ArcRotateCameraMouseWheelInput = vs;
    var Us, Ts, ys = xs(43610);
    class Zs extends us.h {
      constructor(ss) {
        super(ss)
      }
      addMouseWheel() {
        return this.add(new vs), this
      }
      addPointers() {
        return this.add(new Ss), this
      }
      addKeyboard() {
        return this.add(new Ws), this
      }
    }(Us = Zs.prototype).addVRDeviceOrientation ?? (Us.addVRDeviceOrientation = (0, ys.g)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (Ts = Zs.prototype).addGamepad ?? (Ts.addGamepad = (0, ys.g)("ArcRotateCameraInputsManager", "addGamepad"));
    var Cs = xs(40317),
      As = xs(43944),
      zs = xs(43949);
    class as extends As.b {
      constructor(ss, ds, xs) {
        super(ss, ds, xs), this.input = new zs.e({
          pan: (ss, ds) => {
            this.panAccumulatedPixels.x += ss, this.panAccumulatedPixels.y += ds
          },
          rotate: (ss, ds) => {
            this.rotationAccumulatedPixels.x += ss, this.rotationAccumulatedPixels.y += ds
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

    function ls(ss, ds) {
      return isNaN(ss) ? ds : ss
    }
    let os = (() => {
        var ss;
        let ds, xs, rs, qs, Ns, Ls, Vs, us, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us, Ts, ys, Cs, As, zs, os, ms, Is, Qs, ks, Ps, ns = ps.h,
          Ms = [],
          ts = [],
          hs = [],
          Ds = [],
          sj = [],
          jj = [],
          dj = [],
          xj = [],
          fj = [],
          Jj = [],
          Bj = [],
          Gj = [],
          Yj = [],
          Xj = [],
          rj = [],
          Ej = [],
          qj = [],
          Nj = [],
          Kj = [],
          wj = [],
          Lj = [],
          Vj = [],
          Fj = [],
          ij = [],
          Oj = [],
          pj = [],
          uj = [],
          gj = [],
          ej = [],
          Rj = [],
          Sj = [],
          bj = [],
          Wj = [],
          cj = [],
          Hj = [],
          vj = [],
          Uj = [],
          Tj = [],
          yj = [],
          Zj = [],
          Cj = [],
          Aj = [],
          zj = [],
          aj = [],
          lj = [],
          oj = [],
          mj = [];
        return ss = class extends ns {
          get target() {
            return this.aE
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
            this._upToYMatrix || (this._yToUpMatrix = new Ys.d, this._upToYMatrix = new Ys.d, this._upVector = Ys.o.Zero()), ss.normalize(), this._upVector.Xk(ss), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            Ys.d.RotationAlignToRef(Ys.o.UpReadOnly, this._upVector, this._yToUpMatrix), Ys.d.RotationAlignToRef(this._upVector, Ys.o.UpReadOnly, this._upToYMatrix)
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
            const ds = this.inputs.attached.pointers;
            ds && (ds.angularSensibilityX = ss)
          }
          get angularSensibilityY() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.angularSensibilityY : 0
          }
          set angularSensibilityY(ss) {
            const ds = this.inputs.attached.pointers;
            ds && (ds.angularSensibilityY = ss)
          }
          get pinchPrecision() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.pinchPrecision : 0
          }
          set pinchPrecision(ss) {
            const ds = this.inputs.attached.pointers;
            ds && (ds.pinchPrecision = ss)
          }
          get pinchDeltaPercentage() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(ss) {
            const ds = this.inputs.attached.pointers;
            ds && (ds.pinchDeltaPercentage = ss)
          }
          get useNaturalPinchZoom() {
            const ss = this.inputs.attached.pointers;
            return !!ss && ss.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(ss) {
            const ds = this.inputs.attached.pointers;
            ds && (ds.useNaturalPinchZoom = ss)
          }
          get panningSensibility() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.panningSensibility : 0
          }
          set panningSensibility(ss) {
            const ds = this.inputs.attached.pointers;
            ds && (ds.panningSensibility = ss)
          }
          get keysUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUp : []
          }
          set keysUp(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysUp = ss)
          }
          get keysDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDown : []
          }
          set keysDown(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysDown = ss)
          }
          get keysLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysLeft : []
          }
          set keysLeft(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysLeft = ss)
          }
          get keysRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRight : []
          }
          set keysRight(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysRight = ss)
          }
          get wheelPrecision() {
            const ss = this.inputs.attached.mousewheel;
            return ss ? ss.wheelPrecision : 0
          }
          set wheelPrecision(ss) {
            const ds = this.inputs.attached.mousewheel;
            ds && (ds.wheelPrecision = ss)
          }
          get zoomToMouseLocation() {
            const ss = this.inputs.attached.mousewheel;
            return !!ss && ss.zoomToMouseLocation
          }
          set zoomToMouseLocation(ss) {
            const ds = this.inputs.attached.mousewheel;
            ds && (ds.zoomToMouseLocation = ss)
          }
          get wheelDeltaPercentage() {
            const ss = this.inputs.attached.mousewheel;
            return ss ? ss.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(ss) {
            const ds = this.inputs.attached.mousewheel;
            ds && (ds.wheelDeltaPercentage = ss)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(ss) {
            this._useCtrlForPanningInternal = ss;
            const ds = this.movement.input,
              xs = ds.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !ss && xs ? ds.inputMap.splice(ds.inputMap.indexOf(xs), 1) : ss && !xs && ds.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const fs = ds.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !ss && fs ? ds.inputMap.splice(ds.inputMap.indexOf(fs), 1) : ss && !fs && ds.addEntry({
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
            const ds = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            ds && (ds.button = ss)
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
            ss !== this.useBouncingBehavior && (ss ? (this._bouncingBehavior = new Fs, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(ss) {
            ss !== this.useFramingBehavior && (ss ? (this._framingBehavior = new is, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(ss) {
            ss !== this.useAutoRotationBehavior && (ss ? (this._autoRotationBehavior = new ws, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(ss, ds, xs, Bs, Xs, rs) {
            var Es;
            let qs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(ss, Ys.o.Zero(), rs, qs), Es = this, this.alpha = ((0, fs.l)(this, Ms), (0, fs.l)(this, ts, void 0)), this.beta = ((0, fs.l)(this, hs), (0, fs.l)(this, Ds, void 0)), this.radius = ((0, fs.l)(this, sj), (0, fs.l)(this, jj, void 0)), this.overrideCloneAlphaBetaRadius = ((0, fs.l)(this, dj), (0, fs.l)(this, xj, void 0)), this.aE = ((0, fs.l)(this, fj), (0, fs.l)(this, Jj, void 0)), this._targetHost = ((0, fs.l)(this, Bj), (0, fs.l)(this, Gj, void 0)), this._upToYMatrix = (0, fs.l)(this, Yj), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, fs.l)(this, Xj, null), this.upperAlphaLimit = ((0, fs.l)(this, rj), (0, fs.l)(this, Ej, null)), this.lowerBetaLimit = ((0, fs.l)(this, qj), (0, fs.l)(this, Nj, .01)), this.upperBetaLimit = ((0, fs.l)(this, Kj), (0, fs.l)(this, wj, Math.PI - .01)), this.lowerRadiusLimit = ((0, fs.l)(this, Lj), (0, fs.l)(this, Vj, null)), this.upperRadiusLimit = ((0, fs.l)(this, Fj), (0, fs.l)(this, ij, null)), this.lowerTargetYLimit = ((0, fs.l)(this, Oj), (0, fs.l)(this, pj, -1 / 0)), this.inertialPanningX = ((0, fs.l)(this, uj), (0, fs.l)(this, gj, 0)), this.inertialPanningY = ((0, fs.l)(this, ej), (0, fs.l)(this, Rj, 0)), this.pinchToPanMaxDistance = ((0, fs.l)(this, Sj), (0, fs.l)(this, bj, 20)), this.panningDistanceLimit = ((0, fs.l)(this, Wj), (0, fs.l)(this, cj, null)), this.panningOriginTarget = ((0, fs.l)(this, Hj), (0, fs.l)(this, vj, Ys.o.Zero())), this._panningInertia = ((0, fs.l)(this, Uj), .9), this._inertia = .9, this.zoomOnFactor = (0, fs.l)(this, Tj, 1), this.targetScreenOffset = ((0, fs.l)(this, yj), (0, fs.l)(this, Zj, Ys.m.Zero())), this.allowUpsideDown = ((0, fs.l)(this, Cj), (0, fs.l)(this, Aj, !0)), this.useInputToRestoreState = ((0, fs.l)(this, zj), (0, fs.l)(this, aj, !0)), this.restoreStateInterpolationFactor = ((0, fs.l)(this, lj), (0, fs.l)(this, oj, 0)), this._currentInterpolationFactor = ((0, fs.l)(this, mj), 0), this._viewMatrix = new Ys.d, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new Ys.o(1, 1, 0), this._transformedDirection = new Ys.o, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Gs.c, this.checkCollisions = !1, this.collisionRadius = new Ys.o(.5, .5, .5), this._previousPosition = Ys.o.Zero(), this._collisionVelocity = Ys.o.Zero(), this._newPosition = Ys.o.Zero(), this._computationVector = Ys.o.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new Ys.o(NaN, NaN, NaN), this._goalTargetScreenOffset = new Ys.m(NaN, NaN), this._onCollisionPositionChange = function(ss, ds) {
              let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              xs ? (Es.setPosition(ds), Es.kq && Es.kq(xs)) : Es._previousPosition.Xk(Es._position);
              const fs = Math.cos(Es.alpha),
                Bs = Math.sin(Es.alpha),
                Gs = Math.cos(Es.beta);
              let Ys = Math.sin(Es.beta);
              0 === Ys && (Ys = 1e-4);
              const Xs = Es._getTargetPosition();
              Es._computationVector.Bfs(Es.radius * fs * Ys, Es.radius * Gs, Es.radius * Bs * Ys), Xs.addToRef(Es._computationVector, Es._newPosition), Es._position.Xk(Es._newPosition);
              let rs = Es.upVector;
              Es.allowUpsideDown && Es.beta < 0 && (rs = rs.clone(), rs = rs.EL()), Es._computeViewMatrix(Es._position, Xs, rs), Es._viewMatrix.addAtIndex(12, Es.targetScreenOffset.x), Es._viewMatrix.addAtIndex(13, Es.targetScreenOffset.y), Es._collisionTriggered = !1
            }, this.aE = Ys.o.Zero(), Xs && this.setTarget(Xs), this.alpha = ds, this.beta = xs, this.radius = Bs, this.getViewMatrix(), this.inputs = new Zs(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new as(this.x_(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.aE = new Ys.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Ys.m.Zero()
          }
          _updateCache(ss) {
            ss || super._updateCache(), this._cache.aE.Xk(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.Xk(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const ss = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? ss.addToRef(this._targetBoundingCenter, this.aE) : this.aE.Xk(ss)
            }
            const ss = this._getLockedTargetPosition();
            return ss || this.aE
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > Ks.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              Gs = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Gs ? this._currentInterpolationFactor = Gs : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = ls(ss, this._goalAlpha), this._goalBeta = ls(ds, this._goalBeta), this._goalRadius = ls(xs, this._goalRadius), this._goalTarget.set(ls(fs.x, this._goalTarget.x), ls(fs.y, this._goalTarget.y), ls(fs.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(ls(Bs.x, this._goalTargetScreenOffset.x), ls(Bs.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, Xs.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, Xs.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, Xs.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, Xs.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.aE.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(ss, ds) {
            let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const Bs = arguments;
            ds = gs.f.BackCompatCameraNoPreventDefault(Bs), this._useCtrlForPanning = xs, this._panningMouseButton = fs, "boolean" === typeof Bs[0] && (Bs.length > 1 && (this._useCtrlForPanning = Bs[1]), Bs.length > 2 && (this._panningMouseButton = Bs[2])), this.inputs.attachElement(ds), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(ss, ds, xs) {
            const fs = this.invertRotation ? -1 : 1;
            let Bs = ss * this._calculateHandednessMultiplier();
            this.beta < 0 && (Bs *= -1), this.alpha += Bs * fs, this.beta += ds * fs, this.radius -= xs
          }
          _applyPanDelta(ss, ds) {
            const xs = Ys.k.kK[0].Bfs(ss, ds, ds);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), xs.multiplyInPlace(this.panningAxis), Ys.o.TransformNormalToRef(xs, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const ss = this.upVector,
                ds = Ys.o.CrossToRef(this._transformedDirection, ss, this._transformedDirection);
              Ys.o.CrossToRef(ss, ds, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.aE);
                Ys.o.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.aE.Xk(this._transformedDirection)
              } else {
                if (this.parent) {
                  const ss = Ys.k.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(ss), ss.transposeToRef(ss), Ys.o.TransformCoordinatesToRef(this._transformedDirection, ss, this._transformedDirection)
                }
                this.aE.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let ss = !1;
            this.movement.computeCurrentFrameDeltas();
            const ds = this.movement.rotationDeltaCurrentFrame,
              xs = this.movement.zoomDeltaCurrentFrame,
              fs = this.movement.panDeltaCurrentFrame;
            if (0 === ds.x && 0 === ds.y && 0 === xs && 0 === fs.x && 0 === fs.y || (ss = !0, 0 === ds.x && 0 === ds.y && 0 === xs || this._applyRotationAndZoomDelta(ds.x, ds.y, xs), 0 === fs.x && 0 === fs.y || this._applyPanDelta(fs.x, fs.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), ss = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const ds = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < ds && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < ds && (this.inertialPanningY = 0), ss = !0
            }
            if (ss) this.stopInterpolation();
            else if (this._isInterpolating) {
              let ss = !1;
              const ds = this._scene.IK().getDeltaTime() / 1e3,
                xs = 1 - Math.pow(2, -ds / this._currentInterpolationFactor),
                fs = ls(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const ds = Ys.k.kK[0].set(ls(this._goalTarget.x, this.aE.x), ls(this._goalTarget.y, this.aE.y), ls(this._goalTarget.z, this.aE.z));
                Ys.o.LerpToRef(this.target, ds, xs, this.aE), 10 * Ys.o.Distance(this.target, ds) / fs < Ks.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.Xk(ds), this.setTarget(this.target, !1, !0, !0)) : ss = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const ds = Ys.f.RotationAlphaBetaGammaToRef(ls(this._goalAlpha, this.alpha), ls(this._goalBeta, this.beta), 0, Ys.k.Quaternion[0]),
                  fs = Ys.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Ys.k.Quaternion[1]),
                  Bs = Ys.f.SlerpToRef(fs, ds, xs, Ys.k.Quaternion[2]);
                Bs.normalize();
                const Gs = Bs.toAlphaBetaGammaToRef(Ys.k.kK[0]);
                if (this.alpha = Gs.x, this.beta = Gs.y, Bs.isApprox(ds, Ks.b / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const ss = ds.toAlphaBetaGammaToRef(Ys.k.kK[0]);
                  this.alpha = ss.x, this.beta = ss.y
                } else ss = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (fs - this.radius) * xs, Math.abs(fs / this.radius - 1) < Ks.b ? (this._goalRadius = NaN, this.radius = fs) : ss = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const ds = Ys.k.Vector2[0].set(ls(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), ls(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                Ys.m.LerpToRef(this.targetScreenOffset, ds, xs, this.targetScreenOffset), Ys.m.Distance(this.targetScreenOffset, ds) < Ks.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.Xk(ds)) : ss = !0
              }
              this._isInterpolating = ss
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Ys.o.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const ss = this.alpha;
            var ds, xs;
            this.alpha = function(ss) {
              let ds = Math.PI / 2;
              return 0 === ss.x && 0 === ss.z || (ds = Math.acos(ss.x / Math.sqrt(Math.pow(ss.x, 2) + Math.pow(ss.z, 2)))), ss.z < 0 && (ds = 2 * Math.PI - ds), ds
            }(this._computationVector), this.beta = (ds = this._computationVector.y, xs = this.radius, Math.acos(ds / xs));
            const fs = Math.round((ss - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * fs * Math.PI, this._checkLimits()
          }
          setPosition(ss) {
            this._position.equals(ss) || (this._position.Xk(ss), this.rebuildAnglesAndRadius())
          }
          setTarget(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (fs = this.overrideCloneAlphaBetaRadius ?? fs, ss.computeWorldMatrix) ds && ss.A_ ? this._targetBoundingCenter = ss.A_().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, ss.computeWorldMatrix(), this._targetHost = ss, this.aE = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const ds = ss,
                fs = this._getTargetPosition();
              if (fs && !xs && fs.equals(ds)) return;
              this._targetHost = null, this.aE = ds, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            fs || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const ss = Math.cos(this.alpha),
              ds = Math.sin(this.alpha),
              xs = Math.cos(this.beta);
            let fs = Math.sin(this.beta);
            0 === fs && (fs = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const Bs = this._getTargetPosition();
            if (this._computationVector.Bfs(this.radius * ss * fs, this.radius * xs, this.radius * ds * fs), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Ys.o.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), Bs.addToRef(this._computationVector, this._newPosition), this.x_().collisionsEnabled && this.checkCollisions) {
              const ss = this.x_().collisionCoordinator;
              this._collider || (this._collider = ss.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, ss.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.Xk(this._newPosition);
              let ss = this.upVector;
              this.allowUpsideDown && fs < 0 && (ss = ss.EL()), this._computeViewMatrix(this._position, Bs, ss), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.Xk(Bs), this._viewMatrix
          }
          zoomOn(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            ss = ss || this.x_().meshes;
            const xs = Es.b.MinMax(ss);
            let fs = this._calculateLowerRadiusFromModelBoundingSphere(xs.min, xs.max);
            if (fs = Math.max(Math.min(fs, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = fs * this.zoomOnFactor, this.mode === Os.b.ORTHOGRAPHIC_CAMERA) {
              const ss = this.x_().IK().getAspectRatio(this),
                ds = fs * this.zoomOnFactor / 2;
              this.orthoLeft = -ds * ss, this.orthoRight = ds * ss, this.orthoBottom = -ds, this.orthoTop = ds
            }
            this.focusOn({
              min: xs.min,
              max: xs.max,
              distance: fs
            }, ds)
          }
          focusOn(ss) {
            let ds, xs, fs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === ss.min) {
              const fs = ss || this.x_().meshes;
              ds = Es.b.MinMax(fs), xs = Ys.o.Distance(ds.min, ds.max)
            } else {
              ds = ss, xs = ss.distance
            }
            this.aE = Es.b.Center(ds), fs || (this.maxZ = 2 * xs)
          }
          createRigCamera(ds, xs) {
            let fs = 0;
            switch (this.cameraRigMode) {
              case Os.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Os.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Os.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Os.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case Os.b.RIG_MODE_VR:
                fs = this._cameraRigParams.stereoHalfAngle * (0 === xs ? 1 : -1);
                break;
              case Os.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                fs = this._cameraRigParams.stereoHalfAngle * (0 === xs ? -1 : 1)
            }
            const Bs = new ss(ds, this.alpha + fs, this.beta, this.radius, this.aE, this.x_());
            return Bs._cameraRigParams = {}, Bs.isRigCamera = !0, Bs.rigParent = this, Bs.upVector = this.upVector, Bs.mode = this.mode, Bs.orthoLeft = this.orthoLeft, Bs.orthoRight = this.orthoRight, Bs.orthoBottom = this.orthoBottom, Bs.orthoTop = this.orthoTop, Bs
          }
          _updateRigCameras() {
            const ss = this._rigCameras[0],
              ds = this._rigCameras[1];
            switch (ss.beta = ds.beta = this.beta, this.cameraRigMode) {
              case Os.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Os.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Os.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Os.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case Os.b.RIG_MODE_VR:
                ss.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, ds.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case Os.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                ss.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, ds.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(ss, ds) {
            let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const fs = Ys.o.Distance(ss, ds),
              Bs = this.x_().IK().getAspectRatio(this),
              Gs = Math.tan(this.fov / 2),
              Xs = Gs * Bs,
              rs = .5 * fs * xs,
              Es = rs * Math.sqrt(1 + 1 / (Xs * Xs)),
              qs = rs * Math.sqrt(1 + 1 / (Gs * Gs));
            return Math.max(Es, qs)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(ns[Symbol.metadata] ?? null) : void 0;
          ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], rs = [(0, Bs.I)()], qs = [(0, Bs.I)()], Ns = [(0, Bs.H)("target")], Ls = [(0, Bs.u)("targetHost")], Vs = [(0, Bs.I)()], us = [(0, Bs.I)()], es = [(0, Bs.I)()], Rs = [(0, Bs.I)()], Ss = [(0, Bs.I)()], bs = [(0, Bs.I)()], Ws = [(0, Bs.I)()], cs = [(0, Bs.I)()], Hs = [(0, Bs.I)()], vs = [(0, Bs.I)()], Us = [(0, Bs.I)()], Ts = [(0, Bs.I)()], ys = [(0, Bs.I)()], Cs = [(0, Bs.I)()], As = [(0, Bs.H)()], zs = [(0, Bs.I)()], os = [(0, Bs.I)()], ms = [(0, Bs.I)()], Is = [(0, Bs.E)()], Qs = [(0, Bs.I)()], ks = [(0, Bs.I)()], Ps = [(0, Bs.I)()], (0, fs.h)(ss, null, Vs, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialAlphaOffset" in ss,
              get: ss => ss.inertialAlphaOffset
            },
            metadata: Gs
          }, null, Ms), (0, fs.h)(ss, null, us, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialBetaOffset" in ss,
              get: ss => ss.inertialBetaOffset
            },
            metadata: Gs
          }, null, Ms), (0, fs.h)(ss, null, es, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialRadiusOffset" in ss,
              get: ss => ss.inertialRadiusOffset
            },
            metadata: Gs
          }, null, Ms), (0, fs.h)(ss, null, zs, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningInertia" in ss,
              get: ss => ss.panningInertia
            },
            metadata: Gs
          }, null, Ms), (0, fs.h)(ss, null, os, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: ss => "zoomToMouseLocation" in ss,
              get: ss => ss.zoomToMouseLocation
            },
            metadata: Gs
          }, null, Ms), (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "alpha" in ss,
              get: ss => ss.alpha,
              set: (ss, ds) => {
                ss.alpha = ds
              }
            },
            metadata: Gs
          }, ts, hs), (0, fs.h)(null, null, xs, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: ss => "beta" in ss,
              get: ss => ss.beta,
              set: (ss, ds) => {
                ss.beta = ds
              }
            },
            metadata: Gs
          }, Ds, sj), (0, fs.h)(null, null, rs, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: ss => "radius" in ss,
              get: ss => ss.radius,
              set: (ss, ds) => {
                ss.radius = ds
              }
            },
            metadata: Gs
          }, jj, dj), (0, fs.h)(null, null, qs, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: ss => "overrideCloneAlphaBetaRadius" in ss,
              get: ss => ss.overrideCloneAlphaBetaRadius,
              set: (ss, ds) => {
                ss.overrideCloneAlphaBetaRadius = ds
              }
            },
            metadata: Gs
          }, xj, fj), (0, fs.h)(null, null, Ns, {
            kind: "field",
            name: "aE",
            static: !1,
            private: !1,
            access: {
              has: ss => "aE" in ss,
              get: ss => ss.aE,
              set: (ss, ds) => {
                ss.aE = ds
              }
            },
            metadata: Gs
          }, Jj, Bj), (0, fs.h)(null, null, Ls, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: ss => "_targetHost" in ss,
              get: ss => ss._targetHost,
              set: (ss, ds) => {
                ss._targetHost = ds
              }
            },
            metadata: Gs
          }, Gj, Yj), (0, fs.h)(null, null, Rs, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerAlphaLimit" in ss,
              get: ss => ss.lowerAlphaLimit,
              set: (ss, ds) => {
                ss.lowerAlphaLimit = ds
              }
            },
            metadata: Gs
          }, Xj, rj), (0, fs.h)(null, null, Ss, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperAlphaLimit" in ss,
              get: ss => ss.upperAlphaLimit,
              set: (ss, ds) => {
                ss.upperAlphaLimit = ds
              }
            },
            metadata: Gs
          }, Ej, qj), (0, fs.h)(null, null, bs, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerBetaLimit" in ss,
              get: ss => ss.lowerBetaLimit,
              set: (ss, ds) => {
                ss.lowerBetaLimit = ds
              }
            },
            metadata: Gs
          }, Nj, Kj), (0, fs.h)(null, null, Ws, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperBetaLimit" in ss,
              get: ss => ss.upperBetaLimit,
              set: (ss, ds) => {
                ss.upperBetaLimit = ds
              }
            },
            metadata: Gs
          }, wj, Lj), (0, fs.h)(null, null, cs, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerRadiusLimit" in ss,
              get: ss => ss.lowerRadiusLimit,
              set: (ss, ds) => {
                ss.lowerRadiusLimit = ds
              }
            },
            metadata: Gs
          }, Vj, Fj), (0, fs.h)(null, null, Hs, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperRadiusLimit" in ss,
              get: ss => ss.upperRadiusLimit,
              set: (ss, ds) => {
                ss.upperRadiusLimit = ds
              }
            },
            metadata: Gs
          }, ij, Oj), (0, fs.h)(null, null, vs, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerTargetYLimit" in ss,
              get: ss => ss.lowerTargetYLimit,
              set: (ss, ds) => {
                ss.lowerTargetYLimit = ds
              }
            },
            metadata: Gs
          }, pj, uj), (0, fs.h)(null, null, Us, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialPanningX" in ss,
              get: ss => ss.inertialPanningX,
              set: (ss, ds) => {
                ss.inertialPanningX = ds
              }
            },
            metadata: Gs
          }, gj, ej), (0, fs.h)(null, null, Ts, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialPanningY" in ss,
              get: ss => ss.inertialPanningY,
              set: (ss, ds) => {
                ss.inertialPanningY = ds
              }
            },
            metadata: Gs
          }, Rj, Sj), (0, fs.h)(null, null, ys, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchToPanMaxDistance" in ss,
              get: ss => ss.pinchToPanMaxDistance,
              set: (ss, ds) => {
                ss.pinchToPanMaxDistance = ds
              }
            },
            metadata: Gs
          }, bj, Wj), (0, fs.h)(null, null, Cs, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningDistanceLimit" in ss,
              get: ss => ss.panningDistanceLimit,
              set: (ss, ds) => {
                ss.panningDistanceLimit = ds
              }
            },
            metadata: Gs
          }, cj, Hj), (0, fs.h)(null, null, As, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningOriginTarget" in ss,
              get: ss => ss.panningOriginTarget,
              set: (ss, ds) => {
                ss.panningOriginTarget = ds
              }
            },
            metadata: Gs
          }, vj, Uj), (0, fs.h)(null, null, ms, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: ss => "zoomOnFactor" in ss,
              get: ss => ss.zoomOnFactor,
              set: (ss, ds) => {
                ss.zoomOnFactor = ds
              }
            },
            metadata: Gs
          }, Tj, yj), (0, fs.h)(null, null, Is, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "targetScreenOffset" in ss,
              get: ss => ss.targetScreenOffset,
              set: (ss, ds) => {
                ss.targetScreenOffset = ds
              }
            },
            metadata: Gs
          }, Zj, Cj), (0, fs.h)(null, null, Qs, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: ss => "allowUpsideDown" in ss,
              get: ss => ss.allowUpsideDown,
              set: (ss, ds) => {
                ss.allowUpsideDown = ds
              }
            },
            metadata: Gs
          }, Aj, zj), (0, fs.h)(null, null, ks, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: ss => "useInputToRestoreState" in ss,
              get: ss => ss.useInputToRestoreState,
              set: (ss, ds) => {
                ss.useInputToRestoreState = ds
              }
            },
            metadata: Gs
          }, aj, lj), (0, fs.h)(null, null, Ps, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: ss => "restoreStateInterpolationFactor" in ss,
              get: ss => ss.restoreStateInterpolationFactor,
              set: (ss, ds) => {
                ss.restoreStateInterpolationFactor = ds
              }
            },
            metadata: Gs
          }, oj, mj), Gs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gs
          })
        })(), ss
      })(),
      ms = !1;
    ms || (ms = !0, rs.e.AddNodeConstructor("ArcRotateCamera", ((ss, ds) => () => new os(ss, 0, 0, 1, Ys.o.Zero(), ds))), (0, Cs.e)("BABYLON.ArcRotateCamera", os))
  },
  43965: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs.b
    });
    var fs = xs(43970);
    (0, fs.c)()
  },
  43970: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      c: () => Ks
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(40273),
      Ys = xs(40390),
      Xs = xs(43974),
      rs = xs(43930),
      Es = xs(40317);
    let qs = (() => {
        var ss;
        let ds, xs, rs = Xs.e,
          Es = [],
          qs = [],
          Ns = [],
          Ks = [];
        return ss = class extends rs {
          constructor(ss, ds, xs, Bs) {
            super(ss, xs, Bs), this.groundColor = (0, fs.l)(this, Es, new Ys.c(0, 0, 0)), this.direction = ((0, fs.l)(this, qs), (0, fs.l)(this, Ns, void 0)), (0, fs.l)(this, Ks), this.direction = ds || Gs.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = Gs.o.Normalize(ss.subtract(Gs.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, ds) {
            const xs = Gs.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", xs.x, xs.y, xs.z, 0, ds), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), ds), this
          }
          transferToNodeMaterialEffect(ss, ds) {
            const xs = Gs.o.Normalize(this.direction);
            return ss.setFloat3(ds, xs.x, xs.y, xs.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Gs.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Xs.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, ds) {
            ss["HEMILIGHT" + ds] = !0
          }
        }, (() => {
          const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(rs[Symbol.metadata] ?? null) : void 0;
          ds = [(0, Bs.p)()], xs = [(0, Bs.H)()], (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, ds) => {
                ss.groundColor = ds
              }
            },
            metadata: Gs
          }, Es, qs), (0, fs.h)(null, null, xs, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, ds) => {
                ss.direction = ds
              }
            },
            metadata: Gs
          }, Ns, Ks), Gs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gs
          })
        })(), ss
      })(),
      Ns = !1;

    function Ks() {
      Ns || (Ns = !0, rs.e.AddNodeConstructor("Light_Type_3", ((ss, ds) => () => new qs(ss, Gs.o.Zero(), ds))), (0, Es.e)("BABYLON.HemisphericLight", qs))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);