export const id = 321;
export const ids = [321];
export const modules = {
  44618: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ws
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(40199),
      Ps = ts(40170),
      Os = ts(40206),
      zs = ts(43787),
      hs = ts(43954),
      ps = ts(43744),
      xs = ts(43492),
      Ds = ts(40179);
    class qs {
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
        const Cs = this._attachedCamera.JY();
        this._onPrePointerObservableObserver = Cs.onPrePointerObservable.add((ss => {
          ss.type !== ps.c.POINTERDOWN ? ss.type === ps.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = ss.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const ss = xs.b.Now;
          let Cs = 0;
          null != this._lastFrameTime && (Cs = ss - this._lastFrameTime), this._lastFrameTime = ss, this._applyUserInteraction();
          const ts = ss - this._lastInteractionTime - this._idleRotationWaitTime,
            ks = Math.max(Math.min(ts / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * ks, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Cs / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ss = this._attachedCamera.JY();
        this._onPrePointerObservableObserver && ss.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(ss) {
        this._lastInteractionTime = ss ?? xs.b.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < Ds.d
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
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = xs.b.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    ts(44624);
    class fs {
      constructor() {
        this._easingMode = fs.EASINGMODE_EASEIN
      }
      setEasingMode(ss) {
        const Cs = Math.min(Math.max(ss, 0), 2);
        this._easingMode = Cs
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(ss) {
        throw new Error("You must implement this method")
      }
      ease(ss) {
        switch (this._easingMode) {
          case fs.EASINGMODE_EASEIN:
            return this.easeInCore(ss);
          case fs.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - ss)
        }
        return ss >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - ss))) + .5 : .5 * this.easeInCore(2 * ss)
      }
    }
    fs.EASINGMODE_EASEIN = 0, fs.EASINGMODE_EASEOUT = 1, fs.EASINGMODE_EASEINOUT = 2;
    var Hs = ts(44630);
    class Ts {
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
        const Cs = this._attachedCamera;
        Cs && (ss ? this._onMeshTargetChangedObserver = Cs.onMeshTargetChangedObservable.add((ss => {
          if (ss && (ss.computeWorldMatrix(!0), ss.P_)) {
            const Cs = ss.P_().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Cs, this.upperRadiusTransitionRange = .05 * Cs
          }
        })) : this._onMeshTargetChangedObserver && Cs.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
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
        this._radiusBounceTransition || (Ts.EasingFunction.setEasingMode(Ts.EasingMode), this._radiusBounceTransition = Hs.c.CreateAnimation("radius", Hs.c.ANIMATIONTYPE_FLOAT, 60, Ts.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Cs = Hs.c.TransitionTo("radius", this._attachedCamera.radius + ss, this._attachedCamera, this._attachedCamera.JY(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Cs && this._animatables.push(Cs)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    Ts.EasingFunction = new class extends fs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = ss
      }
      easeInCore(ss) {
        const Cs = Math.max(0, this.amplitude);
        return Math.pow(ss, 3) - ss * Cs * Math.sin(3.141592653589793 * ss)
      }
    }(.3), Ts.EasingMode = fs.EASINGMODE_EASEOUT;
    class Ms {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Es.e, this._mode = Ms.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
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
        const Cs = this._attachedCamera.JY();
        Ms.EasingFunction.setEasingMode(Ms.EasingMode), this._onPrePointerObservableObserver = Cs.onPrePointerObservable.add((ss => {
          ss.type !== ps.c.POINTERDOWN ? ss.type === ps.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = ss.onMeshTargetChangedObservable.add((ss => {
          ss && ss.P_ && this.zoomOnMesh(ss, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = ss.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ss = this._attachedCamera.JY();
        this._onPrePointerObservableObserver && ss.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ss.computeWorldMatrix(!0);
        const ks = ss.P_().boundingBox;
        this.zoomOnBoundingInfo(ks.minimumWorld, ks.maximumWorld, Cs, ts)
      }
      zoomOnMeshHierarchy(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ss.computeWorldMatrix(!0);
        const ks = ss.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(ks.min, ks.max, Cs, ts)
      }
      zoomOnMeshesHierarchy(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const ks = new Ps.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          os = new Ps.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let Es = 0; Es < ss.length; Es++) {
          const Cs = ss[Es].getHierarchyBoundingVectors(!0);
          Ps.r.CheckExtends(Cs.min, ks, os), Ps.r.CheckExtends(Cs.max, ks, os)
        }
        this.zoomOnBoundingInfo(ks, os, Cs, ts)
      }
      zoomOnBoundingInfo(ss, Cs) {
        let ts, ks = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const Es = ss.y,
          Os = Es + (Cs.y - Es) * this._positionScale,
          zs = Cs.subtract(ss).scale(.5);
        if (!isFinite(Os)) return !1;
        if (ks) ts = new Ps.r(0, Os, 0);
        else {
          const Cs = ss.add(zs);
          ts = new Ps.r(Cs.x, Os, Cs.z)
        }
        this._vectorTransition || (this._vectorTransition = Hs.c.CreateAnimation("target", Hs.c.ANIMATIONTYPE_VECTOR3, 60, Ms.EasingFunction)), this._betaIsAnimating = !0;
        let hs = Hs.c.TransitionTo("target", ts, this._attachedCamera, this._attachedCamera.JY(), 60, this._vectorTransition, this._framingTime);
        hs && this._animatables.push(hs);
        let ps = 0;
        if (this._mode === Ms.FitFrustumSidesMode) {
          const ts = this._calculateLowerRadiusFromModelBoundingSphere(ss, Cs);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = zs.length() + this._attachedCamera.minZ), ps = ts
        } else this._mode === Ms.IgnoreBoundsSizeMode && (ps = this._calculateLowerRadiusFromModelBoundingSphere(ss, Cs), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const ts = Cs.subtract(ss).length();
          this._attachedCamera.panningSensibility = 5e3 / ts, this._attachedCamera.wheelPrecision = 100 / ps
        }
        return this._radiusTransition || (this._radiusTransition = Hs.c.CreateAnimation("radius", Hs.c.ANIMATIONTYPE_FLOAT, 60, Ms.EasingFunction)), hs = Hs.c.TransitionTo("radius", ps, this._attachedCamera, this._attachedCamera.JY(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), os && os(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), hs && this._animatables.push(hs), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(ss, Cs) {
        const ts = this._attachedCamera;
        if (!ts) return 0;
        let ks = ts._calculateLowerRadiusFromModelBoundingSphere(ss, Cs, this._radiusScale);
        return ts.lowerRadiusLimit && this._mode === Ms.IgnoreBoundsSizeMode && (ks = ks < ts.lowerRadiusLimit ? ts.lowerRadiusLimit : ks), ts.upperRadiusLimit && (ks = ks > ts.upperRadiusLimit ? ts.upperRadiusLimit : ks), ks
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const ss = xs.b.Now - this._lastInteractionTime,
          Cs = .5 * Math.PI - this._defaultElevation,
          ts = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > ts && ss >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = Hs.c.CreateAnimation("beta", Hs.c.ANIMATIONTYPE_FLOAT, 60, Ms.EasingFunction));
          const ss = Hs.c.TransitionTo("beta", Cs, this._attachedCamera, this._attachedCamera.JY(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          ss && this._animatables.push(ss)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = xs.b.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Ms.EasingFunction = new class extends fs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = ss
      }
      easeInCore(ss) {
        return this.exponent <= 0 ? ss : (Math.exp(this.exponent * ss) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, Ms.EasingMode = fs.EASINGMODE_EASEINOUT, Ms.IgnoreBoundsSizeMode = 0, Ms.FitFrustumSidesMode = 1;
    var ws = ts(43782),
      Xs = ts(43779),
      As = ts(43799),
      Ss = ts(43686);
    let us = (() => {
        var ss;
        let Cs, ts = [],
          Es = [];
        return ss = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, ks.k)(this, ts, [0, 1, 2]), this._pointerInput = (0, ks.k)(this, Es)
          }
          attachControl(ss) {
            ss = Ss.h.BackCompatCameraNoPreventDefault(arguments);
            const Cs = this.camera.zH(),
              ts = Cs.getInputElement();
            let ks = 0,
              os = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Es => {
              const Ps = Es.event,
                Os = "touch" === Ps.pointerType;
              if (Es.type !== ps.c.POINTERMOVE && -1 === this.buttons.indexOf(Ps.button)) return;
              const zs = Ps.target;
              if (this._altKey = Ps.altKey, this._ctrlKey = Ps.ctrlKey, this._metaKey = Ps.metaKey, this._shiftKey = Ps.shiftKey, this._buttonsPressed = Ps.buttons, Cs.isPointerLock) {
                const ss = Ps.movementX,
                  Cs = Ps.movementY;
                this.onTouch(null, ss, Cs), this._pointA = null, this._pointB = null
              } else {
                if (Es.type !== ps.c.POINTERDOWN && Es.type !== ps.c.POINTERDOUBLETAP && Os && this._pointA?.pointerId !== Ps.pointerId && this._pointB?.pointerId !== Ps.pointerId) return;
                if (Es.type !== ps.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Os)
                  if (Es.type === ps.c.POINTERDOUBLETAP) this.onDoubleTap(Ps.pointerType, Ps);
                  else if (Es.type !== ps.c.POINTERUP || this._currentMousePointerIdDown !== Ps.pointerId && !Os) {
                  if (Es.type === ps.c.POINTERMOVE)
                    if (ss || Ps.preventDefault(), this._pointA && null === this._pointB) {
                      const ss = Ps.clientX - this._pointA.x,
                        Cs = Ps.clientY - this._pointA.y;
                      this._pointA.x = Ps.clientX, this._pointA.y = Ps.clientY, this.onTouch(this._pointA, ss, Cs)
                    } else if (this._pointA && this._pointB) {
                    const ss = this._pointA.pointerId === Ps.pointerId ? this._pointA : this._pointB;
                    ss.x = Ps.clientX, ss.y = Ps.clientY;
                    const Cs = this._pointA.x - this._pointB.x,
                      ts = this._pointA.y - this._pointB.y,
                      Os = Cs * Cs + ts * ts,
                      zs = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Ps.pointerId,
                        type: Es.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, ks, Os, os, zs), os = zs, ks = Os
                  }
                } else {
                  try {
                    zs?.releasePointerCapture(Ps.pointerId)
                  } catch (hs) {}
                  Os || (this._pointB = null), Cs._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Ps.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Ps.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== ks || os) && (this.onMultiTouch(this._pointA, this._pointB, ks, 0, os, null), ks = 0, os = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Ps), ss || Ps.preventDefault()
                } else {
                  try {
                    zs?.setPointerCapture(Ps.pointerId)
                  } catch (hs) {}
                  if (null === this._pointA) this._pointA = {
                    x: Ps.clientX,
                    y: Ps.clientY,
                    pointerId: Ps.pointerId,
                    type: Ps.pointerType,
                    button: Ps.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Ps.clientX,
                      y: Ps.clientY,
                      pointerId: Ps.pointerId,
                      type: Ps.pointerType,
                      button: Ps.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || Os || (this._currentMousePointerIdDown = Ps.pointerId), this.onButtonDown(Ps), ss || (Ps.preventDefault(), ts && ts.focus())
                }
              }
            }, this._observer = this.camera.JY()._inputManager._addCameraPointerObserver(this._pointerInput, ps.c.POINTERDOWN | ps.c.POINTERUP | ps.c.POINTERMOVE | ps.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, ks = 0, os = null, this.onLostFocus()
            }, this._contextMenuBind = ss => this.onContextMenu(ss), ts && ts.addEventListener("contextmenu", this._contextMenuBind, !1);
            const Es = this.camera.JY().zH().getHostWindow();
            Es && Ss.h.RegisterTopRootEvents(Es, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const ss = this.camera.JY().zH().getHostWindow();
              ss && Ss.h.UnregisterTopRootEvents(ss, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.JY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const ss = this.camera.JY().zH().getInputElement();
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
          onDoubleTap(ss, Cs) {}
          onTouch(ss, Cs, ts) {}
          onMultiTouch(ss, Cs, ts, ks, os, Es) {}
          onContextMenu(ss) {
            ss.preventDefault()
          }
          onButtonDown(ss) {}
          onButtonUp(ss) {}
          onLostFocus() {}
        }, (() => {
          const Ps = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Cs = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ss => "buttons" in ss,
              get: ss => ss.buttons,
              set: (ss, Cs) => {
                ss.buttons = Cs
              }
            },
            metadata: Ps
          }, ts, Es), Ps && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ps
          })
        })(), ss
      })(),
      ns = (() => {
        var ss;
        let Cs, ts, Es, Ps = us,
          Os = [],
          zs = [],
          hs = [],
          ps = [],
          xs = [],
          Ds = [];
        return ss = class extends Ps {
          constructor() {
            super(...arguments), this.pinchZoom = (0, ks.k)(this, Os, !0), this.multiTouchPanning = ((0, ks.k)(this, zs), (0, ks.k)(this, hs, !0)), this.multiTouchPanAndZoom = ((0, ks.k)(this, ps), (0, ks.k)(this, xs, !0)), this._isPinching = ((0, ks.k)(this, Ds), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(ss, Cs) {}
          _computeMultiTouchPanning(ss, Cs) {}
          onMultiTouch(ss, Cs, ts, ks, os, Es) {
            0 === ts && null === os || 0 === ks && null === Es || (this.multiTouchPanAndZoom ? (this._computePinchZoom(ts, ks), this._computeMultiTouchPanning(os, Es)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(ts, ks), this._isPinching = !0) : this._computeMultiTouchPanning(os, Es)) : this.multiTouchPanning ? this._computeMultiTouchPanning(os, Es) : this.pinchZoom && this._computePinchZoom(ts, ks))
          }
          onButtonUp(ss) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ps[Symbol.metadata] ?? null) : void 0;
          Cs = [(0, os.C)()], ts = [(0, os.C)()], Es = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchZoom" in ss,
              get: ss => ss.pinchZoom,
              set: (ss, Cs) => {
                ss.pinchZoom = Cs
              }
            },
            metadata: qs
          }, Os, zs), (0, ks.h)(null, null, ts, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: ss => "multiTouchPanning" in ss,
              get: ss => ss.multiTouchPanning,
              set: (ss, Cs) => {
                ss.multiTouchPanning = Cs
              }
            },
            metadata: qs
          }, hs, ps), (0, ks.h)(null, null, Es, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "multiTouchPanAndZoom" in ss,
              get: ss => ss.multiTouchPanAndZoom,
              set: (ss, Cs) => {
                ss.multiTouchPanAndZoom = Cs
              }
            },
            metadata: qs
          }, xs, Ds), qs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qs
          })
        })(), ss
      })(),
      vs = (() => {
        var ss;
        let Cs, ts, Es, Ps, Os, zs, hs, ps = ns,
          xs = [],
          Ds = [],
          qs = [],
          fs = [],
          Hs = [],
          Ts = [],
          Ms = [],
          ws = [],
          Xs = [],
          As = [],
          Ss = [],
          us = [],
          vs = [],
          ls = [];
        return ss = class extends ps {
          constructor() {
            super(...arguments), this.buttons = (0, ks.k)(this, xs, [0, 1, 2]), this.angularSensibilityX = ((0, ks.k)(this, Ds), (0, ks.k)(this, qs, 1e3)), this.angularSensibilityY = ((0, ks.k)(this, fs), (0, ks.k)(this, Hs, 1e3)), this.pinchPrecision = ((0, ks.k)(this, Ts), (0, ks.k)(this, Ms, 12)), this.pinchDeltaPercentage = ((0, ks.k)(this, ws), (0, ks.k)(this, Xs, 0)), this.useNaturalPinchZoom = ((0, ks.k)(this, As), (0, ks.k)(this, Ss, !1)), this.panningSensibility = ((0, ks.k)(this, us), (0, ks.k)(this, vs, 1e3)), this.pinchInwards = ((0, ks.k)(this, ls), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(ss, Cs) {
            if (ss && Cs) {
              const ts = Cs.x - ss.x,
                ks = Cs.y - ss.y,
                os = this.camera.movement.input.getEntry("pointer", "pan"),
                Es = os?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== Es && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -ts * Es, this.camera.movement.panAccumulatedPixels.y += ks * Es)
            }
          }
          _computePinchZoom(Cs, ts) {
            const ks = this.camera.radius || ss.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = ks * Math.sqrt(Cs) / Math.sqrt(ts);
            else if (this.pinchDeltaPercentage) {
              const ss = .001 * (ts - Cs) * ks * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ss
            } else {
              const ss = (ts - Cs) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ss
            }
          }
          onTouch(ss, Cs, ts) {
            const ks = this._activeEntry ?? (this.camera.zH().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (ks)
              if ("pan" === ks.interaction) {
                const ss = ks.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== ss && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Cs * ss, this.camera.movement.panAccumulatedPixels.y += ts * ss)
              } else if ("rotate" === ks.interaction) {
              const ss = ks.Lss ?? ks.sensitivity ?? 1 / this.angularSensibilityX,
                os = ks.gss ?? ks.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Cs * ss, this.camera.movement.rotationAccumulatedPixels.y += -ts * os
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(ss, Cs, ts, ks, os, Es) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(ks) - Math.sqrt(ts)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(ss, Cs, ts, ks, os, Es)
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
          const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(ps[Symbol.metadata] ?? null) : void 0;
          Cs = [(0, os.C)()], ts = [(0, os.C)()], Es = [(0, os.C)()], Ps = [(0, os.C)()], Os = [(0, os.C)()], zs = [(0, os.C)()], hs = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ss => "buttons" in ss,
              get: ss => ss.buttons,
              set: (ss, Cs) => {
                ss.buttons = Cs
              }
            },
            metadata: ns
          }, xs, Ds), (0, ks.h)(null, null, ts, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: ss => "angularSensibilityX" in ss,
              get: ss => ss.angularSensibilityX,
              set: (ss, Cs) => {
                ss.angularSensibilityX = Cs
              }
            },
            metadata: ns
          }, qs, fs), (0, ks.h)(null, null, Es, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: ss => "angularSensibilityY" in ss,
              get: ss => ss.angularSensibilityY,
              set: (ss, Cs) => {
                ss.angularSensibilityY = Cs
              }
            },
            metadata: ns
          }, Hs, Ts), (0, ks.h)(null, null, Ps, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchPrecision" in ss,
              get: ss => ss.pinchPrecision,
              set: (ss, Cs) => {
                ss.pinchPrecision = Cs
              }
            },
            metadata: ns
          }, Ms, ws), (0, ks.h)(null, null, Os, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchDeltaPercentage" in ss,
              get: ss => ss.pinchDeltaPercentage,
              set: (ss, Cs) => {
                ss.pinchDeltaPercentage = Cs
              }
            },
            metadata: ns
          }, Xs, As), (0, ks.h)(null, null, zs, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "useNaturalPinchZoom" in ss,
              get: ss => ss.useNaturalPinchZoom,
              set: (ss, Cs) => {
                ss.useNaturalPinchZoom = Cs
              }
            },
            metadata: ns
          }, Ss, us), (0, ks.h)(null, null, hs, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningSensibility" in ss,
              get: ss => ss.panningSensibility,
              set: (ss, Cs) => {
                ss.panningSensibility = Cs
              }
            },
            metadata: ns
          }, vs, ls), ns && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ns
          })
        })(), ss.MinimumRadiusForPinch = .001, ss
      })();
    As.e.ArcRotateCameraPointersInput = vs;
    var ls = ts(43752);
    let Vs = (() => {
      var ss;
      let Cs, ts, Es, Os, zs, hs, ps, xs, Ds, qs, fs, Hs = [],
        Ts = [],
        Ms = [],
        ws = [],
        Xs = [],
        As = [],
        us = [],
        ns = [],
        vs = [],
        Vs = [],
        Gs = [],
        as = [],
        Fs = [],
        Bs = [],
        bs = [],
        cs = [],
        Ks = [],
        Rs = [],
        Ls = [],
        gs = [],
        Us = [];
      return ss = class {
        constructor() {
          this.camera = (0, ks.k)(this, Hs), this.keysUp = (0, ks.k)(this, Ts, [38]), this.keysDown = ((0, ks.k)(this, Ms), (0, ks.k)(this, ws, [40])), this.keysLeft = ((0, ks.k)(this, Xs), (0, ks.k)(this, As, [37])), this.keysRight = ((0, ks.k)(this, us), (0, ks.k)(this, ns, [39])), this.keysReset = ((0, ks.k)(this, vs), (0, ks.k)(this, Vs, [220])), this.keysZoomIn = ((0, ks.k)(this, Gs), (0, ks.k)(this, as, [187, 107])), this.keysZoomOut = ((0, ks.k)(this, Fs), (0, ks.k)(this, Bs, [189, 109])), this.panningSensibility = ((0, ks.k)(this, bs), (0, ks.k)(this, cs, 50)), this.zoomingSensibility = ((0, ks.k)(this, Ks), (0, ks.k)(this, Rs, 25)), this.angularSpeed = ((0, ks.k)(this, Ls), (0, ks.k)(this, gs, .01)), this._useAltToZoom = ((0, ks.k)(this, Us), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new Ps.n, this._panDirection = new Ps.n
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
            Cs = ss.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Cs ? ss.inputMap.splice(ss.inputMap.indexOf(Cs), 1) : this._useAltToZoom && !Cs && ss.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(ss) {
          ss = Ss.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.JY(), this._engine = this._scene.zH(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Cs => {
            const ts = Cs.event;
            if (!ts.metaKey)
              if (Cs.type === ls.d.KEYDOWN) {
                if (this._ctrlPressed = ts.ctrlKey, this._altPressed = ts.altKey, -1 !== this.keysUp.indexOf(ts.keyCode) || -1 !== this.keysDown.indexOf(ts.keyCode) || -1 !== this.keysLeft.indexOf(ts.keyCode) || -1 !== this.keysRight.indexOf(ts.keyCode) || -1 !== this.keysReset.indexOf(ts.keyCode) || -1 !== this.keysZoomIn.indexOf(ts.keyCode) || -1 !== this.keysZoomOut.indexOf(ts.keyCode)) {
                  -1 === this._keys.indexOf(ts.keyCode) && this._keys.push(ts.keyCode), ts.preventDefault && (ss || ts.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(ts.keyCode) || -1 !== this.keysDown.indexOf(ts.keyCode) || -1 !== this.keysLeft.indexOf(ts.keyCode) || -1 !== this.keysRight.indexOf(ts.keyCode) || -1 !== this.keysReset.indexOf(ts.keyCode) || -1 !== this.keysZoomIn.indexOf(ts.keyCode) || -1 !== this.keysZoomOut.indexOf(ts.keyCode)) {
              const Cs = this._keys.indexOf(ts.keyCode);
              Cs >= 0 && this._keys.splice(Cs, 1), ts.preventDefault && (ss || ts.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ss = this.camera,
              Cs = ss.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const ts = this._rotateDirection.set(0, 0),
              ks = this._panDirection.set(0, 0);
            let os = 0,
              Es = 0;
            for (let Ps = 0; Ps < this._keys.length; Ps++) {
              const Os = this._keys[Ps];
              if (this._keyboardConditions.key = Os, -1 === this.keysReset.indexOf(Os)) {
                const ss = Cs.resolveInteraction("keyboard", this._keyboardConditions);
                if (ss)
                  if ("pan" === ss.interaction) Es = Math.max(Es, ss.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Os) ? ks.x -= 1 : -1 !== this.keysRight.indexOf(Os) ? ks.x += 1 : -1 !== this.keysUp.indexOf(Os) ? ks.y += 1 : -1 !== this.keysDown.indexOf(Os) && (ks.y -= 1);
                  else if ("zoom" === ss.interaction) {
                  const ts = ss.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(Os) || -1 !== this.keysZoomIn.indexOf(Os) ? Cs.handlers.zoom(ts) : -1 === this.keysDown.indexOf(Os) && -1 === this.keysZoomOut.indexOf(Os) || Cs.handlers.zoom(-ts)
                } else "rotate" === ss.interaction && (os = Math.max(os, ss.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(Os) ? ts.x -= 1 : -1 !== this.keysRight.indexOf(Os) ? ts.x += 1 : -1 !== this.keysUp.indexOf(Os) ? ts.y -= 1 : -1 !== this.keysDown.indexOf(Os) && (ts.y += 1))
              } - 1 !== this.keysReset.indexOf(Os) && ss.useInputToRestoreState && ss.restoreState()
            }
            0 === ts.x && 0 === ts.y || (ts.normalize().scaleInPlace(os), Cs.handlers.rotate(ts.x, ts.y)), 0 === ks.x && 0 === ks.y || (ks.normalize().scaleInPlace(Es), Cs.handlers.pan(ks.x, ks.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const Ps = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [(0, os.C)()], ts = [(0, os.C)()], Es = [(0, os.C)()], Os = [(0, os.C)()], zs = [(0, os.C)()], hs = [(0, os.C)()], ps = [(0, os.C)()], xs = [(0, os.C)()], Ds = [(0, os.C)()], qs = [(0, os.C)()], fs = [(0, os.C)()], (0, ks.h)(ss, null, fs, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAltToZoom" in ss,
            get: ss => ss.useAltToZoom
          },
          metadata: Ps
        }, null, Hs), (0, ks.h)(null, null, Cs, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUp" in ss,
            get: ss => ss.keysUp,
            set: (ss, Cs) => {
              ss.keysUp = Cs
            }
          },
          metadata: Ps
        }, Ts, Ms), (0, ks.h)(null, null, ts, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDown" in ss,
            get: ss => ss.keysDown,
            set: (ss, Cs) => {
              ss.keysDown = Cs
            }
          },
          metadata: Ps
        }, ws, Xs), (0, ks.h)(null, null, Es, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysLeft" in ss,
            get: ss => ss.keysLeft,
            set: (ss, Cs) => {
              ss.keysLeft = Cs
            }
          },
          metadata: Ps
        }, As, us), (0, ks.h)(null, null, Os, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRight" in ss,
            get: ss => ss.keysRight,
            set: (ss, Cs) => {
              ss.keysRight = Cs
            }
          },
          metadata: Ps
        }, ns, vs), (0, ks.h)(null, null, zs, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysReset" in ss,
            get: ss => ss.keysReset,
            set: (ss, Cs) => {
              ss.keysReset = Cs
            }
          },
          metadata: Ps
        }, Vs, Gs), (0, ks.h)(null, null, hs, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysZoomIn" in ss,
            get: ss => ss.keysZoomIn,
            set: (ss, Cs) => {
              ss.keysZoomIn = Cs
            }
          },
          metadata: Ps
        }, as, Fs), (0, ks.h)(null, null, ps, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysZoomOut" in ss,
            get: ss => ss.keysZoomOut,
            set: (ss, Cs) => {
              ss.keysZoomOut = Cs
            }
          },
          metadata: Ps
        }, Bs, bs), (0, ks.h)(null, null, xs, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "panningSensibility" in ss,
            get: ss => ss.panningSensibility,
            set: (ss, Cs) => {
              ss.panningSensibility = Cs
            }
          },
          metadata: Ps
        }, cs, Ks), (0, ks.h)(null, null, Ds, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "zoomingSensibility" in ss,
            get: ss => ss.zoomingSensibility,
            set: (ss, Cs) => {
              ss.zoomingSensibility = Cs
            }
          },
          metadata: Ps
        }, Rs, Ls), (0, ks.h)(null, null, qs, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: ss => "angularSpeed" in ss,
            get: ss => ss.angularSpeed,
            set: (ss, Cs) => {
              ss.angularSpeed = Cs
            }
          },
          metadata: Ps
        }, gs, Us), Ps && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ps
        })
      })(), ss
    })();
    As.e.ArcRotateCameraKeyboardMoveInput = Vs;
    var Gs = ts(40841),
      as = ts(43756);
    let Fs = (() => {
      var ss;
      let Cs, ts, Es, zs = [],
        hs = [],
        xs = [],
        qs = [],
        fs = [],
        Hs = [];
      return ss = class {
        constructor() {
          this.wheelPrecision = (0, ks.k)(this, zs, 3), this.zoomToMouseLocation = ((0, ks.k)(this, hs), (0, ks.k)(this, xs, !1)), this.wheelDeltaPercentage = ((0, ks.k)(this, qs), (0, ks.k)(this, fs, 0)), this.customComputeDeltaFromMouseWheel = ((0, ks.k)(this, Hs), null), this._viewOffset = new Ps.r(0, 0, 0), this._globalOffset = new Ps.r(0, 0, 0), this._inertialPanning = Ps.r.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(ss, Cs) {
          let ts;
          const ks = .01 * ss * this.wheelDeltaPercentage * Cs;
          return ts = ss > 0 ? ks / (1 + this.wheelDeltaPercentage) : ks * (1 + this.wheelDeltaPercentage), ts
        }
        attachControl(ss) {
          ss = Ss.h.BackCompatCameraNoPreventDefault(arguments), this._wheel = Cs => {
            if (Cs.type !== ps.c.POINTERWHEEL) return;
            const ts = Cs.event;
            let ks;
            const os = ts.deltaMode === as.b.DOM_DELTA_LINE ? 40 : 1,
              Es = -ts.deltaY * os;
            if (this.customComputeDeltaFromMouseWheel) ks = this.customComputeDeltaFromMouseWheel(Es, this, ts);
            else if (this.wheelDeltaPercentage) {
              if (ks = this._computeDeltaFromMouseWheelLegacyEvent(Es, this.camera.radius), ks > 0) {
                const ss = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Cs = this.camera.radius,
                  ts = ss + ks;
                for (let ks = 0; ks < 20 && !(Cs <= ts) && !(Math.abs(ts * this.camera.inertia) < .001); ks++) Cs -= ts, ts *= this.camera.inertia;
                Cs = (0, Os.Clamp)(Cs, 0, Number.MAX_VALUE), ks = this._computeDeltaFromMouseWheelLegacyEvent(Es, Cs)
              }
            } else {
              const ss = this.camera.movement.input.getEntry("wheel", "zoom");
              ks = Es * (ss?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            ks && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(ks)) : this.camera.movement.zoomAccumulatedPixels += ks), ts.preventDefault && (ss || ts.preventDefault())
          }, this._observer = this.camera.JY()._inputManager._addCameraPointerObserver(this._wheel, ps.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.tks(0)
        }
        detachControl() {
          this._observer && (this.camera.JY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const ss = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(ss.inertialAlphaOffset) + Math.abs(ss.inertialBetaOffset) + Math.abs(ss.inertialRadiusOffset)) {
            this._updateHitPlane(), ss.target.addInPlace(this._inertialPanning), ss.radius -= this._zoomToMouseRadiusOffset;
            const Cs = ss.movement.getFrameIndependentDecay(ss.inertia);
            this._inertialPanning.scaleInPlace(Cs), this._zoomToMouseRadiusOffset *= Cs, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < Ds.d && (this._zoomToMouseRadiusOffset = 0)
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
            Cs = ss.target.subtract(ss.position);
          this._hitPlane = Gs.c.FromPositionAndNormal(ss.target, Cs)
        }
        _getPosition() {
          const ss = this.camera,
            Cs = ss.JY(),
            ts = Cs.createPickingRay(Cs.pointerX, Cs.pointerY, Ps.b.Identity(), ss, !1);
          0 === ss.targetScreenOffset.x && 0 === ss.targetScreenOffset.y || (this._viewOffset.set(ss.targetScreenOffset.x, ss.targetScreenOffset.y, 0), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), this._globalOffset = Ps.r.TransformNormal(this._viewOffset, ss._cameraTransformMatrix), ts.origin.addInPlace(this._globalOffset));
          let ks = 0;
          return this._hitPlane && (ks = ts.intersectsPlane(this._hitPlane) ?? 0), ts.origin.addInPlace(ts.direction.scaleInPlace(ks))
        }
        _zoomToMouse(ss) {
          const Cs = this.camera,
            ts = 1 - Cs.inertia,
            ks = Cs.movement.getFrameIndependentInputScale(Cs.inertia);
          if (Cs.lowerRadiusLimit) {
            const os = Cs.lowerRadiusLimit ?? 0;
            Cs.radius - (this._zoomToMouseRadiusOffset + ss * ks) / ts < os && (ss = ((Cs.radius - os) * ts - this._zoomToMouseRadiusOffset) / ks)
          }
          if (Cs.upperRadiusLimit) {
            const os = Cs.upperRadiusLimit ?? 0;
            Cs.radius - (this._zoomToMouseRadiusOffset + ss * ks) / ts > os && (ss = ((Cs.radius - os) * ts - this._zoomToMouseRadiusOffset) / ks)
          }
          const os = ss / ts / Cs.radius,
            Es = this._getPosition(),
            Os = Ps.j.pH[6];
          Es.subtractToRef(Cs.target, Os), Os.scaleInPlace(os), Os.scaleInPlace(ts), Os.scaleInPlace(ks), this._inertialPanning.addInPlace(Os), this._zoomToMouseRadiusOffset += ss * ks
        }
        _zeroIfClose(ss) {
          Math.abs(ss.x) < Ds.d && (ss.x = 0), Math.abs(ss.y) < Ds.d && (ss.y = 0), Math.abs(ss.z) < Ds.d && (ss.z = 0)
        }
      }, (() => {
        const Ps = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [(0, os.C)()], ts = [(0, os.C)()], Es = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecision" in ss,
            get: ss => ss.wheelPrecision,
            set: (ss, Cs) => {
              ss.wheelPrecision = Cs
            }
          },
          metadata: Ps
        }, zs, hs), (0, ks.h)(null, null, ts, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: ss => "zoomToMouseLocation" in ss,
            get: ss => ss.zoomToMouseLocation,
            set: (ss, Cs) => {
              ss.zoomToMouseLocation = Cs
            }
          },
          metadata: Ps
        }, xs, qs), (0, ks.h)(null, null, Es, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelDeltaPercentage" in ss,
            get: ss => ss.wheelDeltaPercentage,
            set: (ss, Cs) => {
              ss.wheelDeltaPercentage = Cs
            }
          },
          metadata: Ps
        }, fs, Hs), Ps && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ps
        })
      })(), ss
    })();
    As.e.ArcRotateCameraMouseWheelInput = Fs;
    var Bs, bs, cs = ts(43468);
    class Ks extends As.f {
      constructor(ss) {
        super(ss)
      }
      addMouseWheel() {
        return this.add(new Fs), this
      }
      addPointers() {
        return this.add(new vs), this
      }
      addKeyboard() {
        return this.add(new Vs), this
      }
    }(Bs = Ks.prototype).addVRDeviceOrientation ?? (Bs.addVRDeviceOrientation = (0, cs.i)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (bs = Ks.prototype).addGamepad ?? (bs.addGamepad = (0, cs.i)("ArcRotateCameraInputsManager", "addGamepad"));
    var Rs = ts(40220),
      Ls = ts(43792),
      gs = ts(43797);
    class Us extends Ls.b {
      constructor(ss, Cs, ts) {
        super(ss, Cs, ts), this.input = new gs.e({
          pan: (ss, Cs) => {
            this.panAccumulatedPixels.x += ss, this.panAccumulatedPixels.y += Cs
          },
          rotate: (ss, Cs) => {
            this.rotationAccumulatedPixels.x += ss, this.rotationAccumulatedPixels.y += Cs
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

    function ys(ss, Cs) {
      return isNaN(ss) ? Cs : ss
    }
    let Ws = (() => {
        var ss;
        let Cs, ts, zs, ps, xs, fs, Hs, As, us, ns, vs, ls, Vs, Gs, as, Fs, Bs, bs, cs, Rs, Ls, gs, Ws, is, rs, Zs, Qs, Is, Ys = Xs.h,
          ds = [],
          es = [],
          Ns = [],
          ms = [],
          sC = [],
          CC = [],
          tC = [],
          kC = [],
          oC = [],
          EC = [],
          PC = [],
          OC = [],
          zC = [],
          hC = [],
          pC = [],
          xC = [],
          DC = [],
          qC = [],
          fC = [],
          HC = [],
          TC = [],
          MC = [],
          wC = [],
          XC = [],
          AC = [],
          SC = [],
          uC = [],
          nC = [],
          vC = [],
          lC = [],
          VC = [],
          GC = [],
          aC = [],
          FC = [],
          BC = [],
          bC = [],
          cC = [],
          KC = [],
          RC = [],
          LC = [],
          gC = [],
          UC = [],
          yC = [],
          WC = [],
          iC = [],
          rC = [],
          ZC = [];
        return ss = class extends Ys {
          get target() {
            return this.oD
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
            this._upToYMatrix || (this._yToUpMatrix = new Ps.b, this._upToYMatrix = new Ps.b, this._upVector = Ps.r.Zero()), ss.normalize(), this._upVector.UW(ss), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            Ps.b.RotationAlignToRef(Ps.r.UpReadOnly, this._upVector, this._yToUpMatrix), Ps.b.RotationAlignToRef(this._upVector, Ps.r.UpReadOnly, this._upToYMatrix)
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
            const Cs = this.inputs.attached.pointers;
            Cs && (Cs.angularSensibilityX = ss)
          }
          get angularSensibilityY() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.angularSensibilityY : 0
          }
          set angularSensibilityY(ss) {
            const Cs = this.inputs.attached.pointers;
            Cs && (Cs.angularSensibilityY = ss)
          }
          get pinchPrecision() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.pinchPrecision : 0
          }
          set pinchPrecision(ss) {
            const Cs = this.inputs.attached.pointers;
            Cs && (Cs.pinchPrecision = ss)
          }
          get pinchDeltaPercentage() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(ss) {
            const Cs = this.inputs.attached.pointers;
            Cs && (Cs.pinchDeltaPercentage = ss)
          }
          get useNaturalPinchZoom() {
            const ss = this.inputs.attached.pointers;
            return !!ss && ss.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(ss) {
            const Cs = this.inputs.attached.pointers;
            Cs && (Cs.useNaturalPinchZoom = ss)
          }
          get panningSensibility() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.panningSensibility : 0
          }
          set panningSensibility(ss) {
            const Cs = this.inputs.attached.pointers;
            Cs && (Cs.panningSensibility = ss)
          }
          get keysUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUp : []
          }
          set keysUp(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysUp = ss)
          }
          get keysDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDown : []
          }
          set keysDown(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysDown = ss)
          }
          get keysLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysLeft : []
          }
          set keysLeft(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysLeft = ss)
          }
          get keysRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRight : []
          }
          set keysRight(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysRight = ss)
          }
          get wheelPrecision() {
            const ss = this.inputs.attached.mousewheel;
            return ss ? ss.wheelPrecision : 0
          }
          set wheelPrecision(ss) {
            const Cs = this.inputs.attached.mousewheel;
            Cs && (Cs.wheelPrecision = ss)
          }
          get zoomToMouseLocation() {
            const ss = this.inputs.attached.mousewheel;
            return !!ss && ss.zoomToMouseLocation
          }
          set zoomToMouseLocation(ss) {
            const Cs = this.inputs.attached.mousewheel;
            Cs && (Cs.zoomToMouseLocation = ss)
          }
          get wheelDeltaPercentage() {
            const ss = this.inputs.attached.mousewheel;
            return ss ? ss.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(ss) {
            const Cs = this.inputs.attached.mousewheel;
            Cs && (Cs.wheelDeltaPercentage = ss)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(ss) {
            this._useCtrlForPanningInternal = ss;
            const Cs = this.movement.input,
              ts = Cs.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !ss && ts ? Cs.inputMap.splice(Cs.inputMap.indexOf(ts), 1) : ss && !ts && Cs.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const ks = Cs.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !ss && ks ? Cs.inputMap.splice(Cs.inputMap.indexOf(ks), 1) : ss && !ks && Cs.addEntry({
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
            const Cs = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Cs && (Cs.button = ss)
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
            ss !== this.useBouncingBehavior && (ss ? (this._bouncingBehavior = new Ts, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(ss) {
            ss !== this.useFramingBehavior && (ss ? (this._framingBehavior = new Ms, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(ss) {
            ss !== this.useAutoRotationBehavior && (ss ? (this._autoRotationBehavior = new qs, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(ss, Cs, ts, os, Os, zs) {
            var hs;
            let ps = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(ss, Ps.r.Zero(), zs, ps), hs = this, this.alpha = ((0, ks.k)(this, ds), (0, ks.k)(this, es, void 0)), this.beta = ((0, ks.k)(this, Ns), (0, ks.k)(this, ms, void 0)), this.radius = ((0, ks.k)(this, sC), (0, ks.k)(this, CC, void 0)), this.overrideCloneAlphaBetaRadius = ((0, ks.k)(this, tC), (0, ks.k)(this, kC, void 0)), this.oD = ((0, ks.k)(this, oC), (0, ks.k)(this, EC, void 0)), this._targetHost = ((0, ks.k)(this, PC), (0, ks.k)(this, OC, void 0)), this._upToYMatrix = (0, ks.k)(this, zC), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, ks.k)(this, hC, null), this.upperAlphaLimit = ((0, ks.k)(this, pC), (0, ks.k)(this, xC, null)), this.lowerBetaLimit = ((0, ks.k)(this, DC), (0, ks.k)(this, qC, .01)), this.upperBetaLimit = ((0, ks.k)(this, fC), (0, ks.k)(this, HC, Math.PI - .01)), this.lowerRadiusLimit = ((0, ks.k)(this, TC), (0, ks.k)(this, MC, null)), this.upperRadiusLimit = ((0, ks.k)(this, wC), (0, ks.k)(this, XC, null)), this.lowerTargetYLimit = ((0, ks.k)(this, AC), (0, ks.k)(this, SC, -1 / 0)), this.inertialPanningX = ((0, ks.k)(this, uC), (0, ks.k)(this, nC, 0)), this.inertialPanningY = ((0, ks.k)(this, vC), (0, ks.k)(this, lC, 0)), this.pinchToPanMaxDistance = ((0, ks.k)(this, VC), (0, ks.k)(this, GC, 20)), this.panningDistanceLimit = ((0, ks.k)(this, aC), (0, ks.k)(this, FC, null)), this.panningOriginTarget = ((0, ks.k)(this, BC), (0, ks.k)(this, bC, Ps.r.Zero())), this._panningInertia = ((0, ks.k)(this, cC), .9), this._inertia = .9, this.zoomOnFactor = (0, ks.k)(this, KC, 1), this.targetScreenOffset = ((0, ks.k)(this, RC), (0, ks.k)(this, LC, Ps.n.Zero())), this.allowUpsideDown = ((0, ks.k)(this, gC), (0, ks.k)(this, UC, !0)), this.useInputToRestoreState = ((0, ks.k)(this, yC), (0, ks.k)(this, WC, !0)), this.restoreStateInterpolationFactor = ((0, ks.k)(this, iC), (0, ks.k)(this, rC, 0)), this._currentInterpolationFactor = ((0, ks.k)(this, ZC), 0), this._viewMatrix = new Ps.b, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new Ps.r(1, 1, 0), this._transformedDirection = new Ps.r, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Es.e, this.checkCollisions = !1, this.collisionRadius = new Ps.r(.5, .5, .5), this._previousPosition = Ps.r.Zero(), this._collisionVelocity = Ps.r.Zero(), this._newPosition = Ps.r.Zero(), this._computationVector = Ps.r.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new Ps.r(NaN, NaN, NaN), this._goalTargetScreenOffset = new Ps.n(NaN, NaN), this._onCollisionPositionChange = function(ss, Cs) {
              let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              ts ? (hs.setPosition(Cs), hs.oq && hs.oq(ts)) : hs._previousPosition.UW(hs._position);
              const ks = Math.cos(hs.alpha),
                os = Math.sin(hs.alpha),
                Es = Math.cos(hs.beta);
              let Ps = Math.sin(hs.beta);
              0 === Ps && (Ps = 1e-4);
              const Os = hs._getTargetPosition();
              hs._computationVector.Bks(hs.radius * ks * Ps, hs.radius * Es, hs.radius * os * Ps), Os.addToRef(hs._computationVector, hs._newPosition), hs._position.UW(hs._newPosition);
              let zs = hs.upVector;
              hs.allowUpsideDown && hs.beta < 0 && (zs = zs.clone(), zs = zs.lT()), hs._computeViewMatrix(hs._position, Os, zs), hs._viewMatrix.addAtIndex(12, hs.targetScreenOffset.x), hs._viewMatrix.addAtIndex(13, hs.targetScreenOffset.y), hs._collisionTriggered = !1
            }, this.oD = Ps.r.Zero(), Os && this.setTarget(Os), this.alpha = Cs, this.beta = ts, this.radius = os, this.getViewMatrix(), this.inputs = new Ks(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new Us(this.JY(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.oD = new Ps.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Ps.n.Zero()
          }
          _updateCache(ss) {
            ss || super._updateCache(), this._cache.oD.UW(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.UW(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const ss = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? ss.addToRef(this._targetBoundingCenter, this.oD) : this.oD.UW(ss)
            }
            const ss = this._getLockedTargetPosition();
            return ss || this.oD
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > Ds.d && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              Es = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Es ? this._currentInterpolationFactor = Es : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = ys(ss, this._goalAlpha), this._goalBeta = ys(Cs, this._goalBeta), this._goalRadius = ys(ts, this._goalRadius), this._goalTarget.set(ys(ks.x, this._goalTarget.x), ys(ks.y, this._goalTarget.y), ys(ks.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(ys(os.x, this._goalTargetScreenOffset.x), ys(os.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, Os.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, Os.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, Os.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, Os.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.oD.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(ss, Cs) {
            let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const os = arguments;
            Cs = Ss.h.BackCompatCameraNoPreventDefault(os), this._useCtrlForPanning = ts, this._panningMouseButton = ks, "boolean" === typeof os[0] && (os.length > 1 && (this._useCtrlForPanning = os[1]), os.length > 2 && (this._panningMouseButton = os[2])), this.inputs.attachElement(Cs), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(ss, Cs, ts) {
            const ks = this.invertRotation ? -1 : 1;
            let os = ss * this._calculateHandednessMultiplier();
            this.beta < 0 && (os *= -1), this.alpha += os * ks, this.beta += Cs * ks, this.radius -= ts
          }
          _applyPanDelta(ss, Cs) {
            const ts = Ps.j.pH[0].Bks(ss, Cs, Cs);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), ts.multiplyInPlace(this.panningAxis), Ps.r.TransformNormalToRef(ts, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const ss = this.upVector,
                Cs = Ps.r.CrossToRef(this._transformedDirection, ss, this._transformedDirection);
              Ps.r.CrossToRef(ss, Cs, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.oD);
                Ps.r.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.oD.UW(this._transformedDirection)
              } else {
                if (this.parent) {
                  const ss = Ps.j.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(ss), ss.transposeToRef(ss), Ps.r.TransformCoordinatesToRef(this._transformedDirection, ss, this._transformedDirection)
                }
                this.oD.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let ss = !1;
            this.movement.computeCurrentFrameDeltas();
            const Cs = this.movement.rotationDeltaCurrentFrame,
              ts = this.movement.zoomDeltaCurrentFrame,
              ks = this.movement.panDeltaCurrentFrame;
            if (0 === Cs.x && 0 === Cs.y && 0 === ts && 0 === ks.x && 0 === ks.y || (ss = !0, 0 === Cs.x && 0 === Cs.y && 0 === ts || this._applyRotationAndZoomDelta(Cs.x, Cs.y, ts), 0 === ks.x && 0 === ks.y || this._applyPanDelta(ks.x, ks.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), ss = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Cs = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Cs && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Cs && (this.inertialPanningY = 0), ss = !0
            }
            if (ss) this.stopInterpolation();
            else if (this._isInterpolating) {
              let ss = !1;
              const Cs = this._scene.zH().getDeltaTime() / 1e3,
                ts = 1 - Math.pow(2, -Cs / this._currentInterpolationFactor),
                ks = ys(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Cs = Ps.j.pH[0].set(ys(this._goalTarget.x, this.oD.x), ys(this._goalTarget.y, this.oD.y), ys(this._goalTarget.z, this.oD.z));
                Ps.r.LerpToRef(this.target, Cs, ts, this.oD), 10 * Ps.r.Distance(this.target, Cs) / ks < Ds.d ? (this._goalTarget.set(NaN, NaN, NaN), this.target.UW(Cs), this.setTarget(this.target, !1, !0, !0)) : ss = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Cs = Ps.d.RotationAlphaBetaGammaToRef(ys(this._goalAlpha, this.alpha), ys(this._goalBeta, this.beta), 0, Ps.j.Quaternion[0]),
                  ks = Ps.d.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Ps.j.Quaternion[1]),
                  os = Ps.d.SlerpToRef(ks, Cs, ts, Ps.j.Quaternion[2]);
                os.normalize();
                const Es = os.toAlphaBetaGammaToRef(Ps.j.pH[0]);
                if (this.alpha = Es.x, this.beta = Es.y, os.isApprox(Cs, Ds.d / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const ss = Cs.toAlphaBetaGammaToRef(Ps.j.pH[0]);
                  this.alpha = ss.x, this.beta = ss.y
                } else ss = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (ks - this.radius) * ts, Math.abs(ks / this.radius - 1) < Ds.d ? (this._goalRadius = NaN, this.radius = ks) : ss = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Cs = Ps.j.Vector2[0].set(ys(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), ys(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                Ps.n.LerpToRef(this.targetScreenOffset, Cs, ts, this.targetScreenOffset), Ps.n.Distance(this.targetScreenOffset, Cs) < Ds.d ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.UW(Cs)) : ss = !0
              }
              this._isInterpolating = ss
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Ps.r.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const ss = this.alpha;
            var Cs, ts;
            this.alpha = function(ss) {
              let Cs = Math.PI / 2;
              return 0 === ss.x && 0 === ss.z || (Cs = Math.acos(ss.x / Math.sqrt(Math.pow(ss.x, 2) + Math.pow(ss.z, 2)))), ss.z < 0 && (Cs = 2 * Math.PI - Cs), Cs
            }(this._computationVector), this.beta = (Cs = this._computationVector.y, ts = this.radius, Math.acos(Cs / ts));
            const ks = Math.round((ss - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * ks * Math.PI, this._checkLimits()
          }
          setPosition(ss) {
            this._position.equals(ss) || (this._position.UW(ss), this.rebuildAnglesAndRadius())
          }
          setTarget(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (ks = this.overrideCloneAlphaBetaRadius ?? ks, ss.computeWorldMatrix) Cs && ss.P_ ? this._targetBoundingCenter = ss.P_().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, ss.computeWorldMatrix(), this._targetHost = ss, this.oD = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Cs = ss,
                ks = this._getTargetPosition();
              if (ks && !ts && ks.equals(Cs)) return;
              this._targetHost = null, this.oD = Cs, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            ks || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const ss = Math.cos(this.alpha),
              Cs = Math.sin(this.alpha),
              ts = Math.cos(this.beta);
            let ks = Math.sin(this.beta);
            0 === ks && (ks = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const os = this._getTargetPosition();
            if (this._computationVector.Bks(this.radius * ss * ks, this.radius * ts, this.radius * Cs * ks), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Ps.r.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), os.addToRef(this._computationVector, this._newPosition), this.JY().collisionsEnabled && this.checkCollisions) {
              const ss = this.JY().collisionCoordinator;
              this._collider || (this._collider = ss.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, ss.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.UW(this._newPosition);
              let ss = this.upVector;
              this.allowUpsideDown && ks < 0 && (ss = ss.lT()), this._computeViewMatrix(this._position, os, ss), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.UW(os), this._viewMatrix
          }
          zoomOn(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            ss = ss || this.JY().meshes;
            const ts = hs.b.MinMax(ss);
            let ks = this._calculateLowerRadiusFromModelBoundingSphere(ts.min, ts.max);
            if (ks = Math.max(Math.min(ks, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = ks * this.zoomOnFactor, this.mode === ws.e.ORTHOGRAPHIC_CAMERA) {
              const ss = this.JY().zH().getAspectRatio(this),
                Cs = ks * this.zoomOnFactor / 2;
              this.orthoLeft = -Cs * ss, this.orthoRight = Cs * ss, this.orthoBottom = -Cs, this.orthoTop = Cs
            }
            this.focusOn({
              min: ts.min,
              max: ts.max,
              distance: ks
            }, Cs)
          }
          focusOn(ss) {
            let Cs, ts, ks = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === ss.min) {
              const ks = ss || this.JY().meshes;
              Cs = hs.b.MinMax(ks), ts = Ps.r.Distance(Cs.min, Cs.max)
            } else {
              Cs = ss, ts = ss.distance
            }
            this.oD = hs.b.Center(Cs), ks || (this.maxZ = 2 * ts)
          }
          createRigCamera(Cs, ts) {
            let ks = 0;
            switch (this.cameraRigMode) {
              case ws.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case ws.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case ws.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case ws.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case ws.e.RIG_MODE_VR:
                ks = this._cameraRigParams.stereoHalfAngle * (0 === ts ? 1 : -1);
                break;
              case ws.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                ks = this._cameraRigParams.stereoHalfAngle * (0 === ts ? -1 : 1)
            }
            const os = new ss(Cs, this.alpha + ks, this.beta, this.radius, this.oD, this.JY());
            return os._cameraRigParams = {}, os.isRigCamera = !0, os.rigParent = this, os.upVector = this.upVector, os.mode = this.mode, os.orthoLeft = this.orthoLeft, os.orthoRight = this.orthoRight, os.orthoBottom = this.orthoBottom, os.orthoTop = this.orthoTop, os
          }
          _updateRigCameras() {
            const ss = this._rigCameras[0],
              Cs = this._rigCameras[1];
            switch (ss.beta = Cs.beta = this.beta, this.cameraRigMode) {
              case ws.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case ws.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case ws.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case ws.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case ws.e.RIG_MODE_VR:
                ss.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Cs.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case ws.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                ss.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Cs.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(ss, Cs) {
            let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const ks = Ps.r.Distance(ss, Cs),
              os = this.JY().zH().getAspectRatio(this),
              Es = Math.tan(this.fov / 2),
              Os = Es * os,
              zs = .5 * ks * ts,
              hs = zs * Math.sqrt(1 + 1 / (Os * Os)),
              ps = zs * Math.sqrt(1 + 1 / (Es * Es));
            return Math.max(hs, ps)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ys[Symbol.metadata] ?? null) : void 0;
          Cs = [(0, os.C)()], ts = [(0, os.C)()], zs = [(0, os.C)()], ps = [(0, os.C)()], xs = [(0, os.A)("target")], fs = [(0, os.o)("targetHost")], Hs = [(0, os.C)()], As = [(0, os.C)()], us = [(0, os.C)()], ns = [(0, os.C)()], vs = [(0, os.C)()], ls = [(0, os.C)()], Vs = [(0, os.C)()], Gs = [(0, os.C)()], as = [(0, os.C)()], Fs = [(0, os.C)()], Bs = [(0, os.C)()], bs = [(0, os.C)()], cs = [(0, os.C)()], Rs = [(0, os.C)()], Ls = [(0, os.A)()], gs = [(0, os.C)()], Ws = [(0, os.C)()], is = [(0, os.C)()], rs = [(0, os.x)()], Zs = [(0, os.C)()], Qs = [(0, os.C)()], Is = [(0, os.C)()], (0, ks.h)(ss, null, Hs, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialAlphaOffset" in ss,
              get: ss => ss.inertialAlphaOffset
            },
            metadata: Es
          }, null, ds), (0, ks.h)(ss, null, As, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialBetaOffset" in ss,
              get: ss => ss.inertialBetaOffset
            },
            metadata: Es
          }, null, ds), (0, ks.h)(ss, null, us, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialRadiusOffset" in ss,
              get: ss => ss.inertialRadiusOffset
            },
            metadata: Es
          }, null, ds), (0, ks.h)(ss, null, gs, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningInertia" in ss,
              get: ss => ss.panningInertia
            },
            metadata: Es
          }, null, ds), (0, ks.h)(ss, null, Ws, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: ss => "zoomToMouseLocation" in ss,
              get: ss => ss.zoomToMouseLocation
            },
            metadata: Es
          }, null, ds), (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "alpha" in ss,
              get: ss => ss.alpha,
              set: (ss, Cs) => {
                ss.alpha = Cs
              }
            },
            metadata: Es
          }, es, Ns), (0, ks.h)(null, null, ts, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: ss => "beta" in ss,
              get: ss => ss.beta,
              set: (ss, Cs) => {
                ss.beta = Cs
              }
            },
            metadata: Es
          }, ms, sC), (0, ks.h)(null, null, zs, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: ss => "radius" in ss,
              get: ss => ss.radius,
              set: (ss, Cs) => {
                ss.radius = Cs
              }
            },
            metadata: Es
          }, CC, tC), (0, ks.h)(null, null, ps, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: ss => "overrideCloneAlphaBetaRadius" in ss,
              get: ss => ss.overrideCloneAlphaBetaRadius,
              set: (ss, Cs) => {
                ss.overrideCloneAlphaBetaRadius = Cs
              }
            },
            metadata: Es
          }, kC, oC), (0, ks.h)(null, null, xs, {
            kind: "field",
            name: "oD",
            static: !1,
            private: !1,
            access: {
              has: ss => "oD" in ss,
              get: ss => ss.oD,
              set: (ss, Cs) => {
                ss.oD = Cs
              }
            },
            metadata: Es
          }, EC, PC), (0, ks.h)(null, null, fs, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: ss => "_targetHost" in ss,
              get: ss => ss._targetHost,
              set: (ss, Cs) => {
                ss._targetHost = Cs
              }
            },
            metadata: Es
          }, OC, zC), (0, ks.h)(null, null, ns, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerAlphaLimit" in ss,
              get: ss => ss.lowerAlphaLimit,
              set: (ss, Cs) => {
                ss.lowerAlphaLimit = Cs
              }
            },
            metadata: Es
          }, hC, pC), (0, ks.h)(null, null, vs, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperAlphaLimit" in ss,
              get: ss => ss.upperAlphaLimit,
              set: (ss, Cs) => {
                ss.upperAlphaLimit = Cs
              }
            },
            metadata: Es
          }, xC, DC), (0, ks.h)(null, null, ls, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerBetaLimit" in ss,
              get: ss => ss.lowerBetaLimit,
              set: (ss, Cs) => {
                ss.lowerBetaLimit = Cs
              }
            },
            metadata: Es
          }, qC, fC), (0, ks.h)(null, null, Vs, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperBetaLimit" in ss,
              get: ss => ss.upperBetaLimit,
              set: (ss, Cs) => {
                ss.upperBetaLimit = Cs
              }
            },
            metadata: Es
          }, HC, TC), (0, ks.h)(null, null, Gs, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerRadiusLimit" in ss,
              get: ss => ss.lowerRadiusLimit,
              set: (ss, Cs) => {
                ss.lowerRadiusLimit = Cs
              }
            },
            metadata: Es
          }, MC, wC), (0, ks.h)(null, null, as, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperRadiusLimit" in ss,
              get: ss => ss.upperRadiusLimit,
              set: (ss, Cs) => {
                ss.upperRadiusLimit = Cs
              }
            },
            metadata: Es
          }, XC, AC), (0, ks.h)(null, null, Fs, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerTargetYLimit" in ss,
              get: ss => ss.lowerTargetYLimit,
              set: (ss, Cs) => {
                ss.lowerTargetYLimit = Cs
              }
            },
            metadata: Es
          }, SC, uC), (0, ks.h)(null, null, Bs, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialPanningX" in ss,
              get: ss => ss.inertialPanningX,
              set: (ss, Cs) => {
                ss.inertialPanningX = Cs
              }
            },
            metadata: Es
          }, nC, vC), (0, ks.h)(null, null, bs, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialPanningY" in ss,
              get: ss => ss.inertialPanningY,
              set: (ss, Cs) => {
                ss.inertialPanningY = Cs
              }
            },
            metadata: Es
          }, lC, VC), (0, ks.h)(null, null, cs, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchToPanMaxDistance" in ss,
              get: ss => ss.pinchToPanMaxDistance,
              set: (ss, Cs) => {
                ss.pinchToPanMaxDistance = Cs
              }
            },
            metadata: Es
          }, GC, aC), (0, ks.h)(null, null, Rs, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningDistanceLimit" in ss,
              get: ss => ss.panningDistanceLimit,
              set: (ss, Cs) => {
                ss.panningDistanceLimit = Cs
              }
            },
            metadata: Es
          }, FC, BC), (0, ks.h)(null, null, Ls, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningOriginTarget" in ss,
              get: ss => ss.panningOriginTarget,
              set: (ss, Cs) => {
                ss.panningOriginTarget = Cs
              }
            },
            metadata: Es
          }, bC, cC), (0, ks.h)(null, null, is, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: ss => "zoomOnFactor" in ss,
              get: ss => ss.zoomOnFactor,
              set: (ss, Cs) => {
                ss.zoomOnFactor = Cs
              }
            },
            metadata: Es
          }, KC, RC), (0, ks.h)(null, null, rs, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "targetScreenOffset" in ss,
              get: ss => ss.targetScreenOffset,
              set: (ss, Cs) => {
                ss.targetScreenOffset = Cs
              }
            },
            metadata: Es
          }, LC, gC), (0, ks.h)(null, null, Zs, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: ss => "allowUpsideDown" in ss,
              get: ss => ss.allowUpsideDown,
              set: (ss, Cs) => {
                ss.allowUpsideDown = Cs
              }
            },
            metadata: Es
          }, UC, yC), (0, ks.h)(null, null, Qs, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: ss => "useInputToRestoreState" in ss,
              get: ss => ss.useInputToRestoreState,
              set: (ss, Cs) => {
                ss.useInputToRestoreState = Cs
              }
            },
            metadata: Es
          }, WC, iC), (0, ks.h)(null, null, Is, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: ss => "restoreStateInterpolationFactor" in ss,
              get: ss => ss.restoreStateInterpolationFactor,
              set: (ss, Cs) => {
                ss.restoreStateInterpolationFactor = Cs
              }
            },
            metadata: Es
          }, rC, ZC), Es && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Es
          })
        })(), ss
      })(),
      is = !1;
    is || (is = !0, zs.e.AddNodeConstructor("ArcRotateCamera", ((ss, Cs) => () => new Ws(ss, 0, 0, 1, Ps.r.Zero(), Cs))), (0, Rs.g)("BABYLON.ArcRotateCamera", Ws))
  },
  43803: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks.e
    });
    var ks = ts(43808);
    (0, ks.h)()
  },
  43808: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      h: () => Ds
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(40170),
      Ps = ts(40282),
      Os = ts(43814),
      zs = ts(43787),
      hs = ts(40220);
    let ps = (() => {
        var ss;
        let Cs, ts, zs = Os.c,
          hs = [],
          ps = [],
          xs = [],
          Ds = [];
        return ss = class extends zs {
          constructor(ss, Cs, ts, os) {
            super(ss, ts, os), this.groundColor = (0, ks.k)(this, hs, new Ps.c(0, 0, 0)), this.direction = ((0, ks.k)(this, ps), (0, ks.k)(this, xs, void 0)), (0, ks.k)(this, Ds), this.direction = Cs || Es.r.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = Es.r.Normalize(ss.subtract(Es.r.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, Cs) {
            const ts = Es.r.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", ts.x, ts.y, ts.z, 0, Cs), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Cs), this
          }
          transferToNodeMaterialEffect(ss, Cs) {
            const ts = Es.r.Normalize(this.direction);
            return ss.setFloat3(Cs, ts.x, ts.y, ts.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Es.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Os.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, Cs) {
            ss["HEMILIGHT" + Cs] = !0
          }
        }, (() => {
          const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(zs[Symbol.metadata] ?? null) : void 0;
          Cs = [(0, os.f)()], ts = [(0, os.A)()], (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, Cs) => {
                ss.groundColor = Cs
              }
            },
            metadata: Es
          }, hs, ps), (0, ks.h)(null, null, ts, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, Cs) => {
                ss.direction = Cs
              }
            },
            metadata: Es
          }, xs, Ds), Es && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Es
          })
        })(), ss
      })(),
      xs = !1;

    function Ds() {
      xs || (xs = !0, zs.e.AddNodeConstructor("Light_Type_3", ((ss, Cs) => () => new ps(ss, Es.r.Zero(), Cs))), (0, hs.g)("BABYLON.HemisphericLight", ps))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);