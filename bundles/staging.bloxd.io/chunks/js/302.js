export const id = 302;
export const ids = [302];
export const modules = {
  43311: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Es
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(39081),
      Ks = fs(39049),
      ls = fs(39085),
      Fs = fs(42601),
      vs = fs(42789),
      Us = fs(42568),
      Hs = fs(42301),
      as = fs(39054);
    class Bs {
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
        const Qs = this._attachedCamera.Rm();
        this._onPrePointerObservableObserver = Qs.onPrePointerObservable.add((ss => {
          ss.type !== Us.b.POINTERDOWN ? ss.type === Us.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = ss.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const ss = Hs.d.Now;
          let Qs = 0;
          null != this._lastFrameTime && (Qs = ss - this._lastFrameTime), this._lastFrameTime = ss, this._applyUserInteraction();
          const fs = ss - this._lastInteractionTime - this._idleRotationWaitTime,
            Ts = Math.max(Math.min(fs / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * Ts, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Qs / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ss = this._attachedCamera.Rm();
        this._onPrePointerObservableObserver && ss.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(ss) {
        this._lastInteractionTime = ss ?? Hs.d.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < as.e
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
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = Hs.d.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    fs(43314);
    class Os {
      constructor() {
        this._easingMode = Os.EASINGMODE_EASEIN
      }
      setEasingMode(ss) {
        const Qs = Math.min(Math.max(ss, 0), 2);
        this._easingMode = Qs
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(ss) {
        throw new Error("You must implement this method")
      }
      ease(ss) {
        switch (this._easingMode) {
          case Os.EASINGMODE_EASEIN:
            return this.easeInCore(ss);
          case Os.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - ss)
        }
        return ss >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - ss))) + .5 : .5 * this.easeInCore(2 * ss)
      }
    }
    Os.EASINGMODE_EASEIN = 0, Os.EASINGMODE_EASEOUT = 1, Os.EASINGMODE_EASEINOUT = 2;
    var As = fs(43321);
    class Ms {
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
        const Qs = this._attachedCamera;
        Qs && (ss ? this._onMeshTargetChangedObserver = Qs.onMeshTargetChangedObservable.add((ss => {
          if (ss && (ss.computeWorldMatrix(!0), ss.XV)) {
            const Qs = ss.XV().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Qs, this.upperRadiusTransitionRange = .05 * Qs
          }
        })) : this._onMeshTargetChangedObserver && Qs.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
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
        this._radiusBounceTransition || (Ms.EasingFunction.setEasingMode(Ms.EasingMode), this._radiusBounceTransition = As.c.CreateAnimation("radius", As.c.ANIMATIONTYPE_FLOAT, 60, Ms.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Qs = As.c.TransitionTo("radius", this._attachedCamera.radius + ss, this._attachedCamera, this._attachedCamera.Rm(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Qs && this._animatables.push(Qs)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    Ms.EasingFunction = new class extends Os {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = ss
      }
      easeInCore(ss) {
        const Qs = Math.max(0, this.amplitude);
        return Math.pow(ss, 3) - ss * Qs * Math.sin(3.141592653589793 * ss)
      }
    }(.3), Ms.EasingMode = Os.EASINGMODE_EASEOUT;
    class ys {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Ds.e, this._mode = ys.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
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
        const Qs = this._attachedCamera.Rm();
        ys.EasingFunction.setEasingMode(ys.EasingMode), this._onPrePointerObservableObserver = Qs.onPrePointerObservable.add((ss => {
          ss.type !== Us.b.POINTERDOWN ? ss.type === Us.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = ss.onMeshTargetChangedObservable.add((ss => {
          ss && ss.XV && this.zoomOnMesh(ss, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = ss.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ss = this._attachedCamera.Rm();
        this._onPrePointerObservableObserver && ss.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ss.computeWorldMatrix(!0);
        const Ts = ss.XV().boundingBox;
        this.zoomOnBoundingInfo(Ts.minimumWorld, Ts.maximumWorld, Qs, fs)
      }
      zoomOnMeshHierarchy(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ss.computeWorldMatrix(!0);
        const Ts = ss.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(Ts.min, Ts.max, Qs, fs)
      }
      zoomOnMeshesHierarchy(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Ts = new Ks.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          ws = new Ks.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let Ds = 0; Ds < ss.length; Ds++) {
          const Qs = ss[Ds].getHierarchyBoundingVectors(!0);
          Ks.m.CheckExtends(Qs.min, Ts, ws), Ks.m.CheckExtends(Qs.max, Ts, ws)
        }
        this.zoomOnBoundingInfo(Ts, ws, Qs, fs)
      }
      zoomOnBoundingInfo(ss, Qs) {
        let fs, Ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const Ds = ss.y,
          ls = Ds + (Qs.y - Ds) * this._positionScale,
          Fs = Qs.subtract(ss).scale(.5);
        if (!isFinite(ls)) return !1;
        if (Ts) fs = new Ks.m(0, ls, 0);
        else {
          const Qs = ss.add(Fs);
          fs = new Ks.m(Qs.x, ls, Qs.z)
        }
        this._vectorTransition || (this._vectorTransition = As.c.CreateAnimation("target", As.c.ANIMATIONTYPE_VECTOR3, 60, ys.EasingFunction)), this._betaIsAnimating = !0;
        let vs = As.c.TransitionTo("target", fs, this._attachedCamera, this._attachedCamera.Rm(), 60, this._vectorTransition, this._framingTime);
        vs && this._animatables.push(vs);
        let Us = 0;
        if (this._mode === ys.FitFrustumSidesMode) {
          const fs = this._calculateLowerRadiusFromModelBoundingSphere(ss, Qs);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = Fs.length() + this._attachedCamera.minZ), Us = fs
        } else this._mode === ys.IgnoreBoundsSizeMode && (Us = this._calculateLowerRadiusFromModelBoundingSphere(ss, Qs), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const fs = Qs.subtract(ss).length();
          this._attachedCamera.panningSensibility = 5e3 / fs, this._attachedCamera.wheelPrecision = 100 / Us
        }
        return this._radiusTransition || (this._radiusTransition = As.c.CreateAnimation("radius", As.c.ANIMATIONTYPE_FLOAT, 60, ys.EasingFunction)), vs = As.c.TransitionTo("radius", Us, this._attachedCamera, this._attachedCamera.Rm(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), ws && ws(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), vs && this._animatables.push(vs), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(ss, Qs) {
        const fs = this._attachedCamera;
        if (!fs) return 0;
        let Ts = fs._calculateLowerRadiusFromModelBoundingSphere(ss, Qs, this._radiusScale);
        return fs.lowerRadiusLimit && this._mode === ys.IgnoreBoundsSizeMode && (Ts = Ts < fs.lowerRadiusLimit ? fs.lowerRadiusLimit : Ts), fs.upperRadiusLimit && (Ts = Ts > fs.upperRadiusLimit ? fs.upperRadiusLimit : Ts), Ts
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const ss = Hs.d.Now - this._lastInteractionTime,
          Qs = .5 * Math.PI - this._defaultElevation,
          fs = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > fs && ss >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = As.c.CreateAnimation("beta", As.c.ANIMATIONTYPE_FLOAT, 60, ys.EasingFunction));
          const ss = As.c.TransitionTo("beta", Qs, this._attachedCamera, this._attachedCamera.Rm(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          ss && this._animatables.push(ss)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = Hs.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    ys.EasingFunction = new class extends Os {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = ss
      }
      easeInCore(ss) {
        return this.exponent <= 0 ? ss : (Math.exp(this.exponent * ss) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, ys.EasingMode = Os.EASINGMODE_EASEINOUT, ys.IgnoreBoundsSizeMode = 0, ys.FitFrustumSidesMode = 1;
    var es = fs(42593),
      ns = fs(42587),
      Ns = fs(42624),
      cs = fs(42490);
    let Gs = (() => {
        var ss;
        let Qs, fs = [],
          Ds = [];
        return ss = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, Ts.l)(this, fs, [0, 1, 2]), this._pointerInput = (0, Ts.l)(this, Ds)
          }
          attachControl(ss) {
            ss = cs.k.BackCompatCameraNoPreventDefault(arguments);
            const Qs = this.camera.tO(),
              fs = Qs.getInputElement();
            let Ts = 0,
              ws = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Ds => {
              const Ks = Ds.event,
                ls = "touch" === Ks.pointerType;
              if (Ds.type !== Us.b.POINTERMOVE && -1 === this.buttons.indexOf(Ks.button)) return;
              const Fs = Ks.target;
              if (this._altKey = Ks.altKey, this._ctrlKey = Ks.ctrlKey, this._metaKey = Ks.metaKey, this._shiftKey = Ks.shiftKey, this._buttonsPressed = Ks.buttons, Qs.isPointerLock) {
                const ss = Ks.movementX,
                  Qs = Ks.movementY;
                this.onTouch(null, ss, Qs), this._pointA = null, this._pointB = null
              } else {
                if (Ds.type !== Us.b.POINTERDOWN && Ds.type !== Us.b.POINTERDOUBLETAP && ls && this._pointA?.pointerId !== Ks.pointerId && this._pointB?.pointerId !== Ks.pointerId) return;
                if (Ds.type !== Us.b.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !ls)
                  if (Ds.type === Us.b.POINTERDOUBLETAP) this.onDoubleTap(Ks.pointerType, Ks);
                  else if (Ds.type !== Us.b.POINTERUP || this._currentMousePointerIdDown !== Ks.pointerId && !ls) {
                  if (Ds.type === Us.b.POINTERMOVE)
                    if (ss || Ks.preventDefault(), this._pointA && null === this._pointB) {
                      const ss = Ks.clientX - this._pointA.x,
                        Qs = Ks.clientY - this._pointA.y;
                      this._pointA.x = Ks.clientX, this._pointA.y = Ks.clientY, this.onTouch(this._pointA, ss, Qs)
                    } else if (this._pointA && this._pointB) {
                    const ss = this._pointA.pointerId === Ks.pointerId ? this._pointA : this._pointB;
                    ss.x = Ks.clientX, ss.y = Ks.clientY;
                    const Qs = this._pointA.x - this._pointB.x,
                      fs = this._pointA.y - this._pointB.y,
                      ls = Qs * Qs + fs * fs,
                      Fs = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Ks.pointerId,
                        type: Ds.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, Ts, ls, ws, Fs), ws = Fs, Ts = ls
                  }
                } else {
                  try {
                    Fs?.releasePointerCapture(Ks.pointerId)
                  } catch (vs) {}
                  ls || (this._pointB = null), Qs._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Ks.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Ks.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== Ts || ws) && (this.onMultiTouch(this._pointA, this._pointB, Ts, 0, ws, null), Ts = 0, ws = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Ks), ss || Ks.preventDefault()
                } else {
                  try {
                    Fs?.setPointerCapture(Ks.pointerId)
                  } catch (vs) {}
                  if (null === this._pointA) this._pointA = {
                    x: Ks.clientX,
                    y: Ks.clientY,
                    pointerId: Ks.pointerId,
                    type: Ks.pointerType,
                    button: Ks.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Ks.clientX,
                      y: Ks.clientY,
                      pointerId: Ks.pointerId,
                      type: Ks.pointerType,
                      button: Ks.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || ls || (this._currentMousePointerIdDown = Ks.pointerId), this.onButtonDown(Ks), ss || (Ks.preventDefault(), fs && fs.focus())
                }
              }
            }, this._observer = this.camera.Rm()._inputManager._addCameraPointerObserver(this._pointerInput, Us.b.POINTERDOWN | Us.b.POINTERUP | Us.b.POINTERMOVE | Us.b.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, Ts = 0, ws = null, this.onLostFocus()
            }, this._contextMenuBind = ss => this.onContextMenu(ss), fs && fs.addEventListener("contextmenu", this._contextMenuBind, !1);
            const Ds = this.camera.Rm().tO().getHostWindow();
            Ds && cs.k.RegisterTopRootEvents(Ds, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const ss = this.camera.Rm().tO().getHostWindow();
              ss && cs.k.UnregisterTopRootEvents(ss, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.Rm()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const ss = this.camera.Rm().tO().getInputElement();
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
          onDoubleTap(ss, Qs) {}
          onTouch(ss, Qs, fs) {}
          onMultiTouch(ss, Qs, fs, Ts, ws, Ds) {}
          onContextMenu(ss) {
            ss.preventDefault()
          }
          onButtonDown(ss) {}
          onButtonUp(ss) {}
          onLostFocus() {}
        }, (() => {
          const Ks = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qs = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ss => "buttons" in ss,
              get: ss => ss.buttons,
              set: (ss, Qs) => {
                ss.buttons = Qs
              }
            },
            metadata: Ks
          }, fs, Ds), Ks && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ks
          })
        })(), ss
      })(),
      Cs = (() => {
        var ss;
        let Qs, fs, Ds, Ks = Gs,
          ls = [],
          Fs = [],
          vs = [],
          Us = [],
          Hs = [],
          as = [];
        return ss = class extends Ks {
          constructor() {
            super(...arguments), this.pinchZoom = (0, Ts.l)(this, ls, !0), this.multiTouchPanning = ((0, Ts.l)(this, Fs), (0, Ts.l)(this, vs, !0)), this.multiTouchPanAndZoom = ((0, Ts.l)(this, Us), (0, Ts.l)(this, Hs, !0)), this._isPinching = ((0, Ts.l)(this, as), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(ss, Qs) {}
          _computeMultiTouchPanning(ss, Qs) {}
          onMultiTouch(ss, Qs, fs, Ts, ws, Ds) {
            0 === fs && null === ws || 0 === Ts && null === Ds || (this.multiTouchPanAndZoom ? (this._computePinchZoom(fs, Ts), this._computeMultiTouchPanning(ws, Ds)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(fs, Ts), this._isPinching = !0) : this._computeMultiTouchPanning(ws, Ds)) : this.multiTouchPanning ? this._computeMultiTouchPanning(ws, Ds) : this.pinchZoom && this._computePinchZoom(fs, Ts))
          }
          onButtonUp(ss) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ks[Symbol.metadata] ?? null) : void 0;
          Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Ds = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchZoom" in ss,
              get: ss => ss.pinchZoom,
              set: (ss, Qs) => {
                ss.pinchZoom = Qs
              }
            },
            metadata: Bs
          }, ls, Fs), (0, Ts.i)(null, null, fs, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: ss => "multiTouchPanning" in ss,
              get: ss => ss.multiTouchPanning,
              set: (ss, Qs) => {
                ss.multiTouchPanning = Qs
              }
            },
            metadata: Bs
          }, vs, Us), (0, Ts.i)(null, null, Ds, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "multiTouchPanAndZoom" in ss,
              get: ss => ss.multiTouchPanAndZoom,
              set: (ss, Qs) => {
                ss.multiTouchPanAndZoom = Qs
              }
            },
            metadata: Bs
          }, Hs, as), Bs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bs
          })
        })(), ss
      })(),
      ks = (() => {
        var ss;
        let Qs, fs, Ds, Ks, ls, Fs, vs, Us = Cs,
          Hs = [],
          as = [],
          Bs = [],
          Os = [],
          As = [],
          Ms = [],
          ys = [],
          es = [],
          ns = [],
          Ns = [],
          cs = [],
          Gs = [],
          ks = [],
          hs = [];
        return ss = class extends Us {
          constructor() {
            super(...arguments), this.buttons = (0, Ts.l)(this, Hs, [0, 1, 2]), this.angularSensibilityX = ((0, Ts.l)(this, as), (0, Ts.l)(this, Bs, 1e3)), this.angularSensibilityY = ((0, Ts.l)(this, Os), (0, Ts.l)(this, As, 1e3)), this.pinchPrecision = ((0, Ts.l)(this, Ms), (0, Ts.l)(this, ys, 12)), this.pinchDeltaPercentage = ((0, Ts.l)(this, es), (0, Ts.l)(this, ns, 0)), this.useNaturalPinchZoom = ((0, Ts.l)(this, Ns), (0, Ts.l)(this, cs, !1)), this.panningSensibility = ((0, Ts.l)(this, Gs), (0, Ts.l)(this, ks, 1e3)), this.pinchInwards = ((0, Ts.l)(this, hs), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(ss, Qs) {
            if (ss && Qs) {
              const fs = Qs.x - ss.x,
                Ts = Qs.y - ss.y,
                ws = this.camera.movement.input.getEntry("pointer", "pan"),
                Ds = ws?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== Ds && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -fs * Ds, this.camera.movement.panAccumulatedPixels.y += Ts * Ds)
            }
          }
          _computePinchZoom(Qs, fs) {
            const Ts = this.camera.radius || ss.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = Ts * Math.sqrt(Qs) / Math.sqrt(fs);
            else if (this.pinchDeltaPercentage) {
              const ss = .001 * (fs - Qs) * Ts * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ss
            } else {
              const ss = (fs - Qs) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ss
            }
          }
          onTouch(ss, Qs, fs) {
            const Ts = this._activeEntry ?? (this.camera.tO().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (Ts)
              if ("pan" === Ts.interaction) {
                const ss = Ts.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== ss && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Qs * ss, this.camera.movement.panAccumulatedPixels.y += fs * ss)
              } else if ("rotate" === Ts.interaction) {
              const ss = Ts.L_ ?? Ts.sensitivity ?? 1 / this.angularSensibilityX,
                ws = Ts.J_ ?? Ts.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Qs * ss, this.camera.movement.rotationAccumulatedPixels.y += -fs * ws
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(ss, Qs, fs, Ts, ws, Ds) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(Ts) - Math.sqrt(fs)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(ss, Qs, fs, Ts, ws, Ds)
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
          const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Us[Symbol.metadata] ?? null) : void 0;
          Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Ds = [(0, ws.J)()], Ks = [(0, ws.J)()], ls = [(0, ws.J)()], Fs = [(0, ws.J)()], vs = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ss => "buttons" in ss,
              get: ss => ss.buttons,
              set: (ss, Qs) => {
                ss.buttons = Qs
              }
            },
            metadata: Cs
          }, Hs, as), (0, Ts.i)(null, null, fs, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: ss => "angularSensibilityX" in ss,
              get: ss => ss.angularSensibilityX,
              set: (ss, Qs) => {
                ss.angularSensibilityX = Qs
              }
            },
            metadata: Cs
          }, Bs, Os), (0, Ts.i)(null, null, Ds, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: ss => "angularSensibilityY" in ss,
              get: ss => ss.angularSensibilityY,
              set: (ss, Qs) => {
                ss.angularSensibilityY = Qs
              }
            },
            metadata: Cs
          }, As, Ms), (0, Ts.i)(null, null, Ks, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchPrecision" in ss,
              get: ss => ss.pinchPrecision,
              set: (ss, Qs) => {
                ss.pinchPrecision = Qs
              }
            },
            metadata: Cs
          }, ys, es), (0, Ts.i)(null, null, ls, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchDeltaPercentage" in ss,
              get: ss => ss.pinchDeltaPercentage,
              set: (ss, Qs) => {
                ss.pinchDeltaPercentage = Qs
              }
            },
            metadata: Cs
          }, ns, Ns), (0, Ts.i)(null, null, Fs, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "useNaturalPinchZoom" in ss,
              get: ss => ss.useNaturalPinchZoom,
              set: (ss, Qs) => {
                ss.useNaturalPinchZoom = Qs
              }
            },
            metadata: Cs
          }, cs, Gs), (0, Ts.i)(null, null, vs, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningSensibility" in ss,
              get: ss => ss.panningSensibility,
              set: (ss, Qs) => {
                ss.panningSensibility = Qs
              }
            },
            metadata: Cs
          }, ks, hs), Cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Cs
          })
        })(), ss.MinimumRadiusForPinch = .001, ss
      })();
    Ns.b.ArcRotateCameraPointersInput = ks;
    var hs = fs(42573);
    let Zs = (() => {
      var ss;
      let Qs, fs, Ds, ls, Fs, vs, Us, Hs, as, Bs, Os, As = [],
        Ms = [],
        ys = [],
        es = [],
        ns = [],
        Ns = [],
        Gs = [],
        Cs = [],
        ks = [],
        Zs = [],
        Ls = [],
        ds = [],
        ts = [],
        rs = [],
        us = [],
        Is = [],
        ps = [],
        xs = [],
        qs = [],
        ms = [],
        is = [];
      return ss = class {
        constructor() {
          this.camera = (0, Ts.l)(this, As), this.keysUp = (0, Ts.l)(this, Ms, [38]), this.keysDown = ((0, Ts.l)(this, ys), (0, Ts.l)(this, es, [40])), this.keysLeft = ((0, Ts.l)(this, ns), (0, Ts.l)(this, Ns, [37])), this.keysRight = ((0, Ts.l)(this, Gs), (0, Ts.l)(this, Cs, [39])), this.keysReset = ((0, Ts.l)(this, ks), (0, Ts.l)(this, Zs, [220])), this.keysZoomIn = ((0, Ts.l)(this, Ls), (0, Ts.l)(this, ds, [187, 107])), this.keysZoomOut = ((0, Ts.l)(this, ts), (0, Ts.l)(this, rs, [189, 109])), this.panningSensibility = ((0, Ts.l)(this, us), (0, Ts.l)(this, Is, 50)), this.zoomingSensibility = ((0, Ts.l)(this, ps), (0, Ts.l)(this, xs, 25)), this.angularSpeed = ((0, Ts.l)(this, qs), (0, Ts.l)(this, ms, .01)), this._useAltToZoom = ((0, Ts.l)(this, is), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new Ks.k, this._panDirection = new Ks.k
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
            Qs = ss.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Qs ? ss.inputMap.splice(ss.inputMap.indexOf(Qs), 1) : this._useAltToZoom && !Qs && ss.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(ss) {
          ss = cs.k.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.Rm(), this._engine = this._scene.tO(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Qs => {
            const fs = Qs.event;
            if (!fs.metaKey)
              if (Qs.type === hs.c.KEYDOWN) {
                if (this._ctrlPressed = fs.ctrlKey, this._altPressed = fs.altKey, -1 !== this.keysUp.indexOf(fs.keyCode) || -1 !== this.keysDown.indexOf(fs.keyCode) || -1 !== this.keysLeft.indexOf(fs.keyCode) || -1 !== this.keysRight.indexOf(fs.keyCode) || -1 !== this.keysReset.indexOf(fs.keyCode) || -1 !== this.keysZoomIn.indexOf(fs.keyCode) || -1 !== this.keysZoomOut.indexOf(fs.keyCode)) {
                  -1 === this._keys.indexOf(fs.keyCode) && this._keys.push(fs.keyCode), fs.preventDefault && (ss || fs.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(fs.keyCode) || -1 !== this.keysDown.indexOf(fs.keyCode) || -1 !== this.keysLeft.indexOf(fs.keyCode) || -1 !== this.keysRight.indexOf(fs.keyCode) || -1 !== this.keysReset.indexOf(fs.keyCode) || -1 !== this.keysZoomIn.indexOf(fs.keyCode) || -1 !== this.keysZoomOut.indexOf(fs.keyCode)) {
              const Qs = this._keys.indexOf(fs.keyCode);
              Qs >= 0 && this._keys.splice(Qs, 1), fs.preventDefault && (ss || fs.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ss = this.camera,
              Qs = ss.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const fs = this._rotateDirection.set(0, 0),
              Ts = this._panDirection.set(0, 0);
            let ws = 0,
              Ds = 0;
            for (let Ks = 0; Ks < this._keys.length; Ks++) {
              const ls = this._keys[Ks];
              if (this._keyboardConditions.key = ls, -1 === this.keysReset.indexOf(ls)) {
                const ss = Qs.resolveInteraction("keyboard", this._keyboardConditions);
                if (ss)
                  if ("pan" === ss.interaction) Ds = Math.max(Ds, ss.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(ls) ? Ts.x -= 1 : -1 !== this.keysRight.indexOf(ls) ? Ts.x += 1 : -1 !== this.keysUp.indexOf(ls) ? Ts.y += 1 : -1 !== this.keysDown.indexOf(ls) && (Ts.y -= 1);
                  else if ("zoom" === ss.interaction) {
                  const fs = ss.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(ls) || -1 !== this.keysZoomIn.indexOf(ls) ? Qs.handlers.zoom(fs) : -1 === this.keysDown.indexOf(ls) && -1 === this.keysZoomOut.indexOf(ls) || Qs.handlers.zoom(-fs)
                } else "rotate" === ss.interaction && (ws = Math.max(ws, ss.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(ls) ? fs.x -= 1 : -1 !== this.keysRight.indexOf(ls) ? fs.x += 1 : -1 !== this.keysUp.indexOf(ls) ? fs.y -= 1 : -1 !== this.keysDown.indexOf(ls) && (fs.y += 1))
              } - 1 !== this.keysReset.indexOf(ls) && ss.useInputToRestoreState && ss.restoreState()
            }
            0 === fs.x && 0 === fs.y || (fs.normalize().scaleInPlace(ws), Qs.handlers.rotate(fs.x, fs.y)), 0 === Ts.x && 0 === Ts.y || (Ts.normalize().scaleInPlace(Ds), Qs.handlers.pan(Ts.x, Ts.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const Ks = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Ds = [(0, ws.J)()], ls = [(0, ws.J)()], Fs = [(0, ws.J)()], vs = [(0, ws.J)()], Us = [(0, ws.J)()], Hs = [(0, ws.J)()], as = [(0, ws.J)()], Bs = [(0, ws.J)()], Os = [(0, ws.J)()], (0, Ts.i)(ss, null, Os, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAltToZoom" in ss,
            get: ss => ss.useAltToZoom
          },
          metadata: Ks
        }, null, As), (0, Ts.i)(null, null, Qs, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUp" in ss,
            get: ss => ss.keysUp,
            set: (ss, Qs) => {
              ss.keysUp = Qs
            }
          },
          metadata: Ks
        }, Ms, ys), (0, Ts.i)(null, null, fs, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDown" in ss,
            get: ss => ss.keysDown,
            set: (ss, Qs) => {
              ss.keysDown = Qs
            }
          },
          metadata: Ks
        }, es, ns), (0, Ts.i)(null, null, Ds, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysLeft" in ss,
            get: ss => ss.keysLeft,
            set: (ss, Qs) => {
              ss.keysLeft = Qs
            }
          },
          metadata: Ks
        }, Ns, Gs), (0, Ts.i)(null, null, ls, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRight" in ss,
            get: ss => ss.keysRight,
            set: (ss, Qs) => {
              ss.keysRight = Qs
            }
          },
          metadata: Ks
        }, Cs, ks), (0, Ts.i)(null, null, Fs, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysReset" in ss,
            get: ss => ss.keysReset,
            set: (ss, Qs) => {
              ss.keysReset = Qs
            }
          },
          metadata: Ks
        }, Zs, Ls), (0, Ts.i)(null, null, vs, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysZoomIn" in ss,
            get: ss => ss.keysZoomIn,
            set: (ss, Qs) => {
              ss.keysZoomIn = Qs
            }
          },
          metadata: Ks
        }, ds, ts), (0, Ts.i)(null, null, Us, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysZoomOut" in ss,
            get: ss => ss.keysZoomOut,
            set: (ss, Qs) => {
              ss.keysZoomOut = Qs
            }
          },
          metadata: Ks
        }, rs, us), (0, Ts.i)(null, null, Hs, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "panningSensibility" in ss,
            get: ss => ss.panningSensibility,
            set: (ss, Qs) => {
              ss.panningSensibility = Qs
            }
          },
          metadata: Ks
        }, Is, ps), (0, Ts.i)(null, null, as, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "zoomingSensibility" in ss,
            get: ss => ss.zoomingSensibility,
            set: (ss, Qs) => {
              ss.zoomingSensibility = Qs
            }
          },
          metadata: Ks
        }, xs, qs), (0, Ts.i)(null, null, Bs, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: ss => "angularSpeed" in ss,
            get: ss => ss.angularSpeed,
            set: (ss, Qs) => {
              ss.angularSpeed = Qs
            }
          },
          metadata: Ks
        }, ms, is), Ks && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ks
        })
      })(), ss
    })();
    Ns.b.ArcRotateCameraKeyboardMoveInput = Zs;
    var Ls = fs(39771),
      ds = fs(42575);
    let ts = (() => {
      var ss;
      let Qs, fs, Ds, Fs = [],
        vs = [],
        Hs = [],
        Bs = [],
        Os = [],
        As = [];
      return ss = class {
        constructor() {
          this.wheelPrecision = (0, Ts.l)(this, Fs, 3), this.zoomToMouseLocation = ((0, Ts.l)(this, vs), (0, Ts.l)(this, Hs, !1)), this.wheelDeltaPercentage = ((0, Ts.l)(this, Bs), (0, Ts.l)(this, Os, 0)), this.customComputeDeltaFromMouseWheel = ((0, Ts.l)(this, As), null), this._viewOffset = new Ks.m(0, 0, 0), this._globalOffset = new Ks.m(0, 0, 0), this._inertialPanning = Ks.m.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(ss, Qs) {
          let fs;
          const Ts = .01 * ss * this.wheelDeltaPercentage * Qs;
          return fs = ss > 0 ? Ts / (1 + this.wheelDeltaPercentage) : Ts * (1 + this.wheelDeltaPercentage), fs
        }
        attachControl(ss) {
          ss = cs.k.BackCompatCameraNoPreventDefault(arguments), this._wheel = Qs => {
            if (Qs.type !== Us.b.POINTERWHEEL) return;
            const fs = Qs.event;
            let Ts;
            const ws = fs.deltaMode === ds.c.DOM_DELTA_LINE ? 40 : 1,
              Ds = -fs.deltaY * ws;
            if (this.customComputeDeltaFromMouseWheel) Ts = this.customComputeDeltaFromMouseWheel(Ds, this, fs);
            else if (this.wheelDeltaPercentage) {
              if (Ts = this._computeDeltaFromMouseWheelLegacyEvent(Ds, this.camera.radius), Ts > 0) {
                const ss = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Qs = this.camera.radius,
                  fs = ss + Ts;
                for (let Ts = 0; Ts < 20 && !(Qs <= fs) && !(Math.abs(fs * this.camera.inertia) < .001); Ts++) Qs -= fs, fs *= this.camera.inertia;
                Qs = (0, ls.Clamp)(Qs, 0, Number.MAX_VALUE), Ts = this._computeDeltaFromMouseWheelLegacyEvent(Ds, Qs)
              }
            } else {
              const ss = this.camera.movement.input.getEntry("wheel", "zoom");
              Ts = Ds * (ss?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            Ts && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(Ts)) : this.camera.movement.zoomAccumulatedPixels += Ts), fs.preventDefault && (ss || fs.preventDefault())
          }, this._observer = this.camera.Rm()._inputManager._addCameraPointerObserver(this._wheel, Us.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.yQs(0)
        }
        detachControl() {
          this._observer && (this.camera.Rm()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const ss = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(ss.inertialAlphaOffset) + Math.abs(ss.inertialBetaOffset) + Math.abs(ss.inertialRadiusOffset)) {
            this._updateHitPlane(), ss.target.addInPlace(this._inertialPanning), ss.radius -= this._zoomToMouseRadiusOffset;
            const Qs = ss.movement.getFrameIndependentDecay(ss.inertia);
            this._inertialPanning.scaleInPlace(Qs), this._zoomToMouseRadiusOffset *= Qs, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < as.e && (this._zoomToMouseRadiusOffset = 0)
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
            Qs = ss.target.subtract(ss.position);
          this._hitPlane = Ls.c.FromPositionAndNormal(ss.target, Qs)
        }
        _getPosition() {
          const ss = this.camera,
            Qs = ss.Rm(),
            fs = Qs.createPickingRay(Qs.pointerX, Qs.pointerY, Ks.c.Identity(), ss, !1);
          0 === ss.targetScreenOffset.x && 0 === ss.targetScreenOffset.y || (this._viewOffset.set(ss.targetScreenOffset.x, ss.targetScreenOffset.y, 0), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), this._globalOffset = Ks.m.TransformNormal(this._viewOffset, ss._cameraTransformMatrix), fs.origin.addInPlace(this._globalOffset));
          let Ts = 0;
          return this._hitPlane && (Ts = fs.intersectsPlane(this._hitPlane) ?? 0), fs.origin.addInPlace(fs.direction.scaleInPlace(Ts))
        }
        _zoomToMouse(ss) {
          const Qs = this.camera,
            fs = 1 - Qs.inertia,
            Ts = Qs.movement.getFrameIndependentInputScale(Qs.inertia);
          if (Qs.lowerRadiusLimit) {
            const ws = Qs.lowerRadiusLimit ?? 0;
            Qs.radius - (this._zoomToMouseRadiusOffset + ss * Ts) / fs < ws && (ss = ((Qs.radius - ws) * fs - this._zoomToMouseRadiusOffset) / Ts)
          }
          if (Qs.upperRadiusLimit) {
            const ws = Qs.upperRadiusLimit ?? 0;
            Qs.radius - (this._zoomToMouseRadiusOffset + ss * Ts) / fs > ws && (ss = ((Qs.radius - ws) * fs - this._zoomToMouseRadiusOffset) / Ts)
          }
          const ws = ss / fs / Qs.radius,
            Ds = this._getPosition(),
            ls = Ks.i.rO[6];
          Ds.subtractToRef(Qs.target, ls), ls.scaleInPlace(ws), ls.scaleInPlace(fs), ls.scaleInPlace(Ts), this._inertialPanning.addInPlace(ls), this._zoomToMouseRadiusOffset += ss * Ts
        }
        _zeroIfClose(ss) {
          Math.abs(ss.x) < as.e && (ss.x = 0), Math.abs(ss.y) < as.e && (ss.y = 0), Math.abs(ss.z) < as.e && (ss.z = 0)
        }
      }, (() => {
        const Ks = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Ds = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecision" in ss,
            get: ss => ss.wheelPrecision,
            set: (ss, Qs) => {
              ss.wheelPrecision = Qs
            }
          },
          metadata: Ks
        }, Fs, vs), (0, Ts.i)(null, null, fs, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: ss => "zoomToMouseLocation" in ss,
            get: ss => ss.zoomToMouseLocation,
            set: (ss, Qs) => {
              ss.zoomToMouseLocation = Qs
            }
          },
          metadata: Ks
        }, Hs, Bs), (0, Ts.i)(null, null, Ds, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelDeltaPercentage" in ss,
            get: ss => ss.wheelDeltaPercentage,
            set: (ss, Qs) => {
              ss.wheelDeltaPercentage = Qs
            }
          },
          metadata: Ks
        }, Os, As), Ks && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ks
        })
      })(), ss
    })();
    Ns.b.ArcRotateCameraMouseWheelInput = ts;
    var rs, us, Is = fs(42282);
    class ps extends Ns.f {
      constructor(ss) {
        super(ss)
      }
      addMouseWheel() {
        return this.add(new ts), this
      }
      addPointers() {
        return this.add(new ks), this
      }
      addKeyboard() {
        return this.add(new Zs), this
      }
    }(rs = ps.prototype).addVRDeviceOrientation ?? (rs.addVRDeviceOrientation = (0, Is.h)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (us = ps.prototype).addGamepad ?? (us.addGamepad = (0, Is.h)("ArcRotateCameraInputsManager", "addGamepad"));
    var xs = fs(39095),
      qs = fs(42615),
      ms = fs(42619);
    class is extends qs.b {
      constructor(ss, Qs, fs) {
        super(ss, Qs, fs), this.input = new ms.c({
          pan: (ss, Qs) => {
            this.panAccumulatedPixels.x += ss, this.panAccumulatedPixels.y += Qs
          },
          rotate: (ss, Qs) => {
            this.rotationAccumulatedPixels.x += ss, this.rotationAccumulatedPixels.y += Qs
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

    function Vs(ss, Qs) {
      return isNaN(ss) ? Qs : ss
    }
    let Es = (() => {
        var ss;
        let Qs, fs, Fs, Us, Hs, Os, As, Ns, Gs, Cs, ks, hs, Zs, Ls, ds, ts, rs, us, Is, xs, qs, ms, Es, zs, Ys, gs, bs, Ws, Xs = ns.f,
          Rs = [],
          Ps = [],
          os = [],
          Ss = [],
          sQ = [],
          QQ = [],
          fQ = [],
          TQ = [],
          wQ = [],
          DQ = [],
          KQ = [],
          lQ = [],
          FQ = [],
          vQ = [],
          UQ = [],
          HQ = [],
          aQ = [],
          BQ = [],
          OQ = [],
          AQ = [],
          MQ = [],
          yQ = [],
          eQ = [],
          nQ = [],
          NQ = [],
          cQ = [],
          GQ = [],
          jQ = [],
          CQ = [],
          kQ = [],
          hQ = [],
          ZQ = [],
          LQ = [],
          dQ = [],
          tQ = [],
          JQ = [],
          rQ = [],
          uQ = [],
          IQ = [],
          pQ = [],
          xQ = [],
          qQ = [],
          mQ = [],
          iQ = [],
          VQ = [],
          EQ = [],
          zQ = [];
        return ss = class extends Xs {
          get target() {
            return this.hH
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
            this._upToYMatrix || (this._yToUpMatrix = new Ks.c, this._upToYMatrix = new Ks.c, this._upVector = Ks.m.Zero()), ss.normalize(), this._upVector.RJ(ss), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            Ks.c.RotationAlignToRef(Ks.m.UpReadOnly, this._upVector, this._yToUpMatrix), Ks.c.RotationAlignToRef(this._upVector, Ks.m.UpReadOnly, this._upToYMatrix)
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
            const Qs = this.inputs.attached.pointers;
            Qs && (Qs.angularSensibilityX = ss)
          }
          get angularSensibilityY() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.angularSensibilityY : 0
          }
          set angularSensibilityY(ss) {
            const Qs = this.inputs.attached.pointers;
            Qs && (Qs.angularSensibilityY = ss)
          }
          get pinchPrecision() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.pinchPrecision : 0
          }
          set pinchPrecision(ss) {
            const Qs = this.inputs.attached.pointers;
            Qs && (Qs.pinchPrecision = ss)
          }
          get pinchDeltaPercentage() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(ss) {
            const Qs = this.inputs.attached.pointers;
            Qs && (Qs.pinchDeltaPercentage = ss)
          }
          get useNaturalPinchZoom() {
            const ss = this.inputs.attached.pointers;
            return !!ss && ss.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(ss) {
            const Qs = this.inputs.attached.pointers;
            Qs && (Qs.useNaturalPinchZoom = ss)
          }
          get panningSensibility() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.panningSensibility : 0
          }
          set panningSensibility(ss) {
            const Qs = this.inputs.attached.pointers;
            Qs && (Qs.panningSensibility = ss)
          }
          get keysUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUp : []
          }
          set keysUp(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysUp = ss)
          }
          get keysDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDown : []
          }
          set keysDown(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysDown = ss)
          }
          get keysLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysLeft : []
          }
          set keysLeft(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysLeft = ss)
          }
          get keysRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRight : []
          }
          set keysRight(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysRight = ss)
          }
          get wheelPrecision() {
            const ss = this.inputs.attached.mousewheel;
            return ss ? ss.wheelPrecision : 0
          }
          set wheelPrecision(ss) {
            const Qs = this.inputs.attached.mousewheel;
            Qs && (Qs.wheelPrecision = ss)
          }
          get zoomToMouseLocation() {
            const ss = this.inputs.attached.mousewheel;
            return !!ss && ss.zoomToMouseLocation
          }
          set zoomToMouseLocation(ss) {
            const Qs = this.inputs.attached.mousewheel;
            Qs && (Qs.zoomToMouseLocation = ss)
          }
          get wheelDeltaPercentage() {
            const ss = this.inputs.attached.mousewheel;
            return ss ? ss.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(ss) {
            const Qs = this.inputs.attached.mousewheel;
            Qs && (Qs.wheelDeltaPercentage = ss)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(ss) {
            this._useCtrlForPanningInternal = ss;
            const Qs = this.movement.input,
              fs = Qs.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !ss && fs ? Qs.inputMap.splice(Qs.inputMap.indexOf(fs), 1) : ss && !fs && Qs.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const Ts = Qs.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !ss && Ts ? Qs.inputMap.splice(Qs.inputMap.indexOf(Ts), 1) : ss && !Ts && Qs.addEntry({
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
            const Qs = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Qs && (Qs.button = ss)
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
            ss !== this.useBouncingBehavior && (ss ? (this._bouncingBehavior = new Ms, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(ss) {
            ss !== this.useFramingBehavior && (ss ? (this._framingBehavior = new ys, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(ss) {
            ss !== this.useAutoRotationBehavior && (ss ? (this._autoRotationBehavior = new Bs, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(ss, Qs, fs, ws, ls, Fs) {
            var vs;
            let Us = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(ss, Ks.m.Zero(), Fs, Us), vs = this, this.alpha = ((0, Ts.l)(this, Rs), (0, Ts.l)(this, Ps, void 0)), this.beta = ((0, Ts.l)(this, os), (0, Ts.l)(this, Ss, void 0)), this.radius = ((0, Ts.l)(this, sQ), (0, Ts.l)(this, QQ, void 0)), this.overrideCloneAlphaBetaRadius = ((0, Ts.l)(this, fQ), (0, Ts.l)(this, TQ, void 0)), this.hH = ((0, Ts.l)(this, wQ), (0, Ts.l)(this, DQ, void 0)), this._targetHost = ((0, Ts.l)(this, KQ), (0, Ts.l)(this, lQ, void 0)), this._upToYMatrix = (0, Ts.l)(this, FQ), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, Ts.l)(this, vQ, null), this.upperAlphaLimit = ((0, Ts.l)(this, UQ), (0, Ts.l)(this, HQ, null)), this.lowerBetaLimit = ((0, Ts.l)(this, aQ), (0, Ts.l)(this, BQ, .01)), this.upperBetaLimit = ((0, Ts.l)(this, OQ), (0, Ts.l)(this, AQ, Math.PI - .01)), this.lowerRadiusLimit = ((0, Ts.l)(this, MQ), (0, Ts.l)(this, yQ, null)), this.upperRadiusLimit = ((0, Ts.l)(this, eQ), (0, Ts.l)(this, nQ, null)), this.lowerTargetYLimit = ((0, Ts.l)(this, NQ), (0, Ts.l)(this, cQ, -1 / 0)), this.inertialPanningX = ((0, Ts.l)(this, GQ), (0, Ts.l)(this, jQ, 0)), this.inertialPanningY = ((0, Ts.l)(this, CQ), (0, Ts.l)(this, kQ, 0)), this.pinchToPanMaxDistance = ((0, Ts.l)(this, hQ), (0, Ts.l)(this, ZQ, 20)), this.panningDistanceLimit = ((0, Ts.l)(this, LQ), (0, Ts.l)(this, dQ, null)), this.panningOriginTarget = ((0, Ts.l)(this, tQ), (0, Ts.l)(this, JQ, Ks.m.Zero())), this._panningInertia = ((0, Ts.l)(this, rQ), .9), this._inertia = .9, this.zoomOnFactor = (0, Ts.l)(this, uQ, 1), this.targetScreenOffset = ((0, Ts.l)(this, IQ), (0, Ts.l)(this, pQ, Ks.k.Zero())), this.allowUpsideDown = ((0, Ts.l)(this, xQ), (0, Ts.l)(this, qQ, !0)), this.useInputToRestoreState = ((0, Ts.l)(this, mQ), (0, Ts.l)(this, iQ, !0)), this.restoreStateInterpolationFactor = ((0, Ts.l)(this, VQ), (0, Ts.l)(this, EQ, 0)), this._currentInterpolationFactor = ((0, Ts.l)(this, zQ), 0), this._viewMatrix = new Ks.c, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new Ks.m(1, 1, 0), this._transformedDirection = new Ks.m, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Ds.e, this.checkCollisions = !1, this.collisionRadius = new Ks.m(.5, .5, .5), this._previousPosition = Ks.m.Zero(), this._collisionVelocity = Ks.m.Zero(), this._newPosition = Ks.m.Zero(), this._computationVector = Ks.m.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new Ks.m(NaN, NaN, NaN), this._goalTargetScreenOffset = new Ks.k(NaN, NaN), this._onCollisionPositionChange = function(ss, Qs) {
              let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              fs ? (vs.setPosition(Qs), vs.da && vs.da(fs)) : vs._previousPosition.RJ(vs._position);
              const Ts = Math.cos(vs.alpha),
                ws = Math.sin(vs.alpha),
                Ds = Math.cos(vs.beta);
              let Ks = Math.sin(vs.beta);
              0 === Ks && (Ks = 1e-4);
              const ls = vs._getTargetPosition();
              vs._computationVector.WQs(vs.radius * Ts * Ks, vs.radius * Ds, vs.radius * ws * Ks), ls.addToRef(vs._computationVector, vs._newPosition), vs._position.RJ(vs._newPosition);
              let Fs = vs.upVector;
              vs.allowUpsideDown && vs.beta < 0 && (Fs = Fs.clone(), Fs = Fs.GA()), vs._computeViewMatrix(vs._position, ls, Fs), vs._viewMatrix.addAtIndex(12, vs.targetScreenOffset.x), vs._viewMatrix.addAtIndex(13, vs.targetScreenOffset.y), vs._collisionTriggered = !1
            }, this.hH = Ks.m.Zero(), ls && this.setTarget(ls), this.alpha = Qs, this.beta = fs, this.radius = ws, this.getViewMatrix(), this.inputs = new ps(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new is(this.Rm(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.hH = new Ks.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Ks.k.Zero()
          }
          _updateCache(ss) {
            ss || super._updateCache(), this._cache.hH.RJ(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.RJ(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const ss = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? ss.addToRef(this._targetBoundingCenter, this.hH) : this.hH.RJ(ss)
            }
            const ss = this._getLockedTargetPosition();
            return ss || this.hH
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > as.e && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              Ds = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Ds ? this._currentInterpolationFactor = Ds : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = Vs(ss, this._goalAlpha), this._goalBeta = Vs(Qs, this._goalBeta), this._goalRadius = Vs(fs, this._goalRadius), this._goalTarget.set(Vs(Ts.x, this._goalTarget.x), Vs(Ts.y, this._goalTarget.y), Vs(Ts.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(Vs(ws.x, this._goalTargetScreenOffset.x), Vs(ws.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, ls.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, ls.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, ls.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, ls.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.hH.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(ss, Qs) {
            let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const ws = arguments;
            Qs = cs.k.BackCompatCameraNoPreventDefault(ws), this._useCtrlForPanning = fs, this._panningMouseButton = Ts, "boolean" === typeof ws[0] && (ws.length > 1 && (this._useCtrlForPanning = ws[1]), ws.length > 2 && (this._panningMouseButton = ws[2])), this.inputs.attachElement(Qs), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(ss, Qs, fs) {
            const Ts = this.invertRotation ? -1 : 1;
            let ws = ss * this._calculateHandednessMultiplier();
            this.beta < 0 && (ws *= -1), this.alpha += ws * Ts, this.beta += Qs * Ts, this.radius -= fs
          }
          _applyPanDelta(ss, Qs) {
            const fs = Ks.i.rO[0].WQs(ss, Qs, Qs);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), fs.multiplyInPlace(this.panningAxis), Ks.m.TransformNormalToRef(fs, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const ss = this.upVector,
                Qs = Ks.m.CrossToRef(this._transformedDirection, ss, this._transformedDirection);
              Ks.m.CrossToRef(ss, Qs, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.hH);
                Ks.m.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.hH.RJ(this._transformedDirection)
              } else {
                if (this.parent) {
                  const ss = Ks.i.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(ss), ss.transposeToRef(ss), Ks.m.TransformCoordinatesToRef(this._transformedDirection, ss, this._transformedDirection)
                }
                this.hH.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let ss = !1;
            this.movement.computeCurrentFrameDeltas();
            const Qs = this.movement.rotationDeltaCurrentFrame,
              fs = this.movement.zoomDeltaCurrentFrame,
              Ts = this.movement.panDeltaCurrentFrame;
            if (0 === Qs.x && 0 === Qs.y && 0 === fs && 0 === Ts.x && 0 === Ts.y || (ss = !0, 0 === Qs.x && 0 === Qs.y && 0 === fs || this._applyRotationAndZoomDelta(Qs.x, Qs.y, fs), 0 === Ts.x && 0 === Ts.y || this._applyPanDelta(Ts.x, Ts.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), ss = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Qs = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Qs && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Qs && (this.inertialPanningY = 0), ss = !0
            }
            if (ss) this.stopInterpolation();
            else if (this._isInterpolating) {
              let ss = !1;
              const Qs = this._scene.tO().getDeltaTime() / 1e3,
                fs = 1 - Math.pow(2, -Qs / this._currentInterpolationFactor),
                Ts = Vs(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Qs = Ks.i.rO[0].set(Vs(this._goalTarget.x, this.hH.x), Vs(this._goalTarget.y, this.hH.y), Vs(this._goalTarget.z, this.hH.z));
                Ks.m.LerpToRef(this.target, Qs, fs, this.hH), 10 * Ks.m.Distance(this.target, Qs) / Ts < as.e ? (this._goalTarget.set(NaN, NaN, NaN), this.target.RJ(Qs), this.setTarget(this.target, !1, !0, !0)) : ss = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Qs = Ks.d.RotationAlphaBetaGammaToRef(Vs(this._goalAlpha, this.alpha), Vs(this._goalBeta, this.beta), 0, Ks.i.Quaternion[0]),
                  Ts = Ks.d.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Ks.i.Quaternion[1]),
                  ws = Ks.d.SlerpToRef(Ts, Qs, fs, Ks.i.Quaternion[2]);
                ws.normalize();
                const Ds = ws.toAlphaBetaGammaToRef(Ks.i.rO[0]);
                if (this.alpha = Ds.x, this.beta = Ds.y, ws.isApprox(Qs, as.e / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const ss = Qs.toAlphaBetaGammaToRef(Ks.i.rO[0]);
                  this.alpha = ss.x, this.beta = ss.y
                } else ss = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (Ts - this.radius) * fs, Math.abs(Ts / this.radius - 1) < as.e ? (this._goalRadius = NaN, this.radius = Ts) : ss = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Qs = Ks.i.Vector2[0].set(Vs(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), Vs(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                Ks.k.LerpToRef(this.targetScreenOffset, Qs, fs, this.targetScreenOffset), Ks.k.Distance(this.targetScreenOffset, Qs) < as.e ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.RJ(Qs)) : ss = !0
              }
              this._isInterpolating = ss
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Ks.m.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const ss = this.alpha;
            var Qs, fs;
            this.alpha = function(ss) {
              let Qs = Math.PI / 2;
              return 0 === ss.x && 0 === ss.z || (Qs = Math.acos(ss.x / Math.sqrt(Math.pow(ss.x, 2) + Math.pow(ss.z, 2)))), ss.z < 0 && (Qs = 2 * Math.PI - Qs), Qs
            }(this._computationVector), this.beta = (Qs = this._computationVector.y, fs = this.radius, Math.acos(Qs / fs));
            const Ts = Math.round((ss - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * Ts * Math.PI, this._checkLimits()
          }
          setPosition(ss) {
            this._position.equals(ss) || (this._position.RJ(ss), this.rebuildAnglesAndRadius())
          }
          setTarget(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (Ts = this.overrideCloneAlphaBetaRadius ?? Ts, ss.computeWorldMatrix) Qs && ss.XV ? this._targetBoundingCenter = ss.XV().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, ss.computeWorldMatrix(), this._targetHost = ss, this.hH = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Qs = ss,
                Ts = this._getTargetPosition();
              if (Ts && !fs && Ts.equals(Qs)) return;
              this._targetHost = null, this.hH = Qs, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            Ts || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const ss = Math.cos(this.alpha),
              Qs = Math.sin(this.alpha),
              fs = Math.cos(this.beta);
            let Ts = Math.sin(this.beta);
            0 === Ts && (Ts = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const ws = this._getTargetPosition();
            if (this._computationVector.WQs(this.radius * ss * Ts, this.radius * fs, this.radius * Qs * Ts), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Ks.m.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), ws.addToRef(this._computationVector, this._newPosition), this.Rm().collisionsEnabled && this.checkCollisions) {
              const ss = this.Rm().collisionCoordinator;
              this._collider || (this._collider = ss.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, ss.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.RJ(this._newPosition);
              let ss = this.upVector;
              this.allowUpsideDown && Ts < 0 && (ss = ss.GA()), this._computeViewMatrix(this._position, ws, ss), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.RJ(ws), this._viewMatrix
          }
          zoomOn(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            ss = ss || this.Rm().meshes;
            const fs = vs.d.MinMax(ss);
            let Ts = this._calculateLowerRadiusFromModelBoundingSphere(fs.min, fs.max);
            if (Ts = Math.max(Math.min(Ts, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = Ts * this.zoomOnFactor, this.mode === es.b.ORTHOGRAPHIC_CAMERA) {
              const ss = this.Rm().tO().getAspectRatio(this),
                Qs = Ts * this.zoomOnFactor / 2;
              this.orthoLeft = -Qs * ss, this.orthoRight = Qs * ss, this.orthoBottom = -Qs, this.orthoTop = Qs
            }
            this.focusOn({
              min: fs.min,
              max: fs.max,
              distance: Ts
            }, Qs)
          }
          focusOn(ss) {
            let Qs, fs, Ts = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === ss.min) {
              const Ts = ss || this.Rm().meshes;
              Qs = vs.d.MinMax(Ts), fs = Ks.m.Distance(Qs.min, Qs.max)
            } else {
              Qs = ss, fs = ss.distance
            }
            this.hH = vs.d.Center(Qs), Ts || (this.maxZ = 2 * fs)
          }
          createRigCamera(Qs, fs) {
            let Ts = 0;
            switch (this.cameraRigMode) {
              case es.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case es.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case es.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case es.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case es.b.RIG_MODE_VR:
                Ts = this._cameraRigParams.stereoHalfAngle * (0 === fs ? 1 : -1);
                break;
              case es.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                Ts = this._cameraRigParams.stereoHalfAngle * (0 === fs ? -1 : 1)
            }
            const ws = new ss(Qs, this.alpha + Ts, this.beta, this.radius, this.hH, this.Rm());
            return ws._cameraRigParams = {}, ws.isRigCamera = !0, ws.rigParent = this, ws.upVector = this.upVector, ws.mode = this.mode, ws.orthoLeft = this.orthoLeft, ws.orthoRight = this.orthoRight, ws.orthoBottom = this.orthoBottom, ws.orthoTop = this.orthoTop, ws
          }
          _updateRigCameras() {
            const ss = this._rigCameras[0],
              Qs = this._rigCameras[1];
            switch (ss.beta = Qs.beta = this.beta, this.cameraRigMode) {
              case es.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case es.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case es.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case es.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case es.b.RIG_MODE_VR:
                ss.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Qs.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case es.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                ss.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Qs.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(ss, Qs) {
            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const Ts = Ks.m.Distance(ss, Qs),
              ws = this.Rm().tO().getAspectRatio(this),
              Ds = Math.tan(this.fov / 2),
              ls = Ds * ws,
              Fs = .5 * Ts * fs,
              vs = Fs * Math.sqrt(1 + 1 / (ls * ls)),
              Us = Fs * Math.sqrt(1 + 1 / (Ds * Ds));
            return Math.max(vs, Us)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xs[Symbol.metadata] ?? null) : void 0;
          Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Fs = [(0, ws.J)()], Us = [(0, ws.J)()], Hs = [(0, ws.F)("target")], Os = [(0, ws.y)("targetHost")], As = [(0, ws.J)()], Ns = [(0, ws.J)()], Gs = [(0, ws.J)()], Cs = [(0, ws.J)()], ks = [(0, ws.J)()], hs = [(0, ws.J)()], Zs = [(0, ws.J)()], Ls = [(0, ws.J)()], ds = [(0, ws.J)()], ts = [(0, ws.J)()], rs = [(0, ws.J)()], us = [(0, ws.J)()], Is = [(0, ws.J)()], xs = [(0, ws.J)()], qs = [(0, ws.F)()], ms = [(0, ws.J)()], Es = [(0, ws.J)()], zs = [(0, ws.J)()], Ys = [(0, ws.D)()], gs = [(0, ws.J)()], bs = [(0, ws.J)()], Ws = [(0, ws.J)()], (0, Ts.i)(ss, null, As, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialAlphaOffset" in ss,
              get: ss => ss.inertialAlphaOffset
            },
            metadata: Ds
          }, null, Rs), (0, Ts.i)(ss, null, Ns, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialBetaOffset" in ss,
              get: ss => ss.inertialBetaOffset
            },
            metadata: Ds
          }, null, Rs), (0, Ts.i)(ss, null, Gs, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialRadiusOffset" in ss,
              get: ss => ss.inertialRadiusOffset
            },
            metadata: Ds
          }, null, Rs), (0, Ts.i)(ss, null, ms, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningInertia" in ss,
              get: ss => ss.panningInertia
            },
            metadata: Ds
          }, null, Rs), (0, Ts.i)(ss, null, Es, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: ss => "zoomToMouseLocation" in ss,
              get: ss => ss.zoomToMouseLocation
            },
            metadata: Ds
          }, null, Rs), (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "alpha" in ss,
              get: ss => ss.alpha,
              set: (ss, Qs) => {
                ss.alpha = Qs
              }
            },
            metadata: Ds
          }, Ps, os), (0, Ts.i)(null, null, fs, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: ss => "beta" in ss,
              get: ss => ss.beta,
              set: (ss, Qs) => {
                ss.beta = Qs
              }
            },
            metadata: Ds
          }, Ss, sQ), (0, Ts.i)(null, null, Fs, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: ss => "radius" in ss,
              get: ss => ss.radius,
              set: (ss, Qs) => {
                ss.radius = Qs
              }
            },
            metadata: Ds
          }, QQ, fQ), (0, Ts.i)(null, null, Us, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: ss => "overrideCloneAlphaBetaRadius" in ss,
              get: ss => ss.overrideCloneAlphaBetaRadius,
              set: (ss, Qs) => {
                ss.overrideCloneAlphaBetaRadius = Qs
              }
            },
            metadata: Ds
          }, TQ, wQ), (0, Ts.i)(null, null, Hs, {
            kind: "field",
            name: "hH",
            static: !1,
            private: !1,
            access: {
              has: ss => "hH" in ss,
              get: ss => ss.hH,
              set: (ss, Qs) => {
                ss.hH = Qs
              }
            },
            metadata: Ds
          }, DQ, KQ), (0, Ts.i)(null, null, Os, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: ss => "_targetHost" in ss,
              get: ss => ss._targetHost,
              set: (ss, Qs) => {
                ss._targetHost = Qs
              }
            },
            metadata: Ds
          }, lQ, FQ), (0, Ts.i)(null, null, Cs, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerAlphaLimit" in ss,
              get: ss => ss.lowerAlphaLimit,
              set: (ss, Qs) => {
                ss.lowerAlphaLimit = Qs
              }
            },
            metadata: Ds
          }, vQ, UQ), (0, Ts.i)(null, null, ks, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperAlphaLimit" in ss,
              get: ss => ss.upperAlphaLimit,
              set: (ss, Qs) => {
                ss.upperAlphaLimit = Qs
              }
            },
            metadata: Ds
          }, HQ, aQ), (0, Ts.i)(null, null, hs, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerBetaLimit" in ss,
              get: ss => ss.lowerBetaLimit,
              set: (ss, Qs) => {
                ss.lowerBetaLimit = Qs
              }
            },
            metadata: Ds
          }, BQ, OQ), (0, Ts.i)(null, null, Zs, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperBetaLimit" in ss,
              get: ss => ss.upperBetaLimit,
              set: (ss, Qs) => {
                ss.upperBetaLimit = Qs
              }
            },
            metadata: Ds
          }, AQ, MQ), (0, Ts.i)(null, null, Ls, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerRadiusLimit" in ss,
              get: ss => ss.lowerRadiusLimit,
              set: (ss, Qs) => {
                ss.lowerRadiusLimit = Qs
              }
            },
            metadata: Ds
          }, yQ, eQ), (0, Ts.i)(null, null, ds, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperRadiusLimit" in ss,
              get: ss => ss.upperRadiusLimit,
              set: (ss, Qs) => {
                ss.upperRadiusLimit = Qs
              }
            },
            metadata: Ds
          }, nQ, NQ), (0, Ts.i)(null, null, ts, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerTargetYLimit" in ss,
              get: ss => ss.lowerTargetYLimit,
              set: (ss, Qs) => {
                ss.lowerTargetYLimit = Qs
              }
            },
            metadata: Ds
          }, cQ, GQ), (0, Ts.i)(null, null, rs, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialPanningX" in ss,
              get: ss => ss.inertialPanningX,
              set: (ss, Qs) => {
                ss.inertialPanningX = Qs
              }
            },
            metadata: Ds
          }, jQ, CQ), (0, Ts.i)(null, null, us, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialPanningY" in ss,
              get: ss => ss.inertialPanningY,
              set: (ss, Qs) => {
                ss.inertialPanningY = Qs
              }
            },
            metadata: Ds
          }, kQ, hQ), (0, Ts.i)(null, null, Is, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchToPanMaxDistance" in ss,
              get: ss => ss.pinchToPanMaxDistance,
              set: (ss, Qs) => {
                ss.pinchToPanMaxDistance = Qs
              }
            },
            metadata: Ds
          }, ZQ, LQ), (0, Ts.i)(null, null, xs, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningDistanceLimit" in ss,
              get: ss => ss.panningDistanceLimit,
              set: (ss, Qs) => {
                ss.panningDistanceLimit = Qs
              }
            },
            metadata: Ds
          }, dQ, tQ), (0, Ts.i)(null, null, qs, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningOriginTarget" in ss,
              get: ss => ss.panningOriginTarget,
              set: (ss, Qs) => {
                ss.panningOriginTarget = Qs
              }
            },
            metadata: Ds
          }, JQ, rQ), (0, Ts.i)(null, null, zs, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: ss => "zoomOnFactor" in ss,
              get: ss => ss.zoomOnFactor,
              set: (ss, Qs) => {
                ss.zoomOnFactor = Qs
              }
            },
            metadata: Ds
          }, uQ, IQ), (0, Ts.i)(null, null, Ys, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "targetScreenOffset" in ss,
              get: ss => ss.targetScreenOffset,
              set: (ss, Qs) => {
                ss.targetScreenOffset = Qs
              }
            },
            metadata: Ds
          }, pQ, xQ), (0, Ts.i)(null, null, gs, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: ss => "allowUpsideDown" in ss,
              get: ss => ss.allowUpsideDown,
              set: (ss, Qs) => {
                ss.allowUpsideDown = Qs
              }
            },
            metadata: Ds
          }, qQ, mQ), (0, Ts.i)(null, null, bs, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: ss => "useInputToRestoreState" in ss,
              get: ss => ss.useInputToRestoreState,
              set: (ss, Qs) => {
                ss.useInputToRestoreState = Qs
              }
            },
            metadata: Ds
          }, iQ, VQ), (0, Ts.i)(null, null, Ws, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: ss => "restoreStateInterpolationFactor" in ss,
              get: ss => ss.restoreStateInterpolationFactor,
              set: (ss, Qs) => {
                ss.restoreStateInterpolationFactor = Qs
              }
            },
            metadata: Ds
          }, EQ, zQ), Ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ds
          })
        })(), ss
      })(),
      zs = !1;
    zs || (zs = !0, Fs.b.AddNodeConstructor("ArcRotateCamera", ((ss, Qs) => () => new Es(ss, 0, 0, 1, Ks.m.Zero(), Qs))), (0, xs.h)("BABYLON.ArcRotateCamera", Es))
  },
  42632: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts.c
    });
    var Ts = fs(42641);
    (0, Ts.e)()
  },
  42641: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Us,
      e: () => as
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(39049),
      Ks = fs(39168),
      ls = fs(42644),
      Fs = fs(42601),
      vs = fs(39095);
    let Us = (() => {
        var ss;
        let Qs, fs, Fs = ls.c,
          vs = [],
          Us = [],
          Hs = [],
          as = [];
        return ss = class extends Fs {
          constructor(ss, Qs, fs, ws) {
            super(ss, fs, ws), this.groundColor = (0, Ts.l)(this, vs, new Ks.d(0, 0, 0)), this.direction = ((0, Ts.l)(this, Us), (0, Ts.l)(this, Hs, void 0)), (0, Ts.l)(this, as), this.direction = Qs || Ds.m.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = Ds.m.Normalize(ss.subtract(Ds.m.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, Qs) {
            const fs = Ds.m.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", fs.x, fs.y, fs.z, 0, Qs), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Qs), this
          }
          transferToNodeMaterialEffect(ss, Qs) {
            const fs = Ds.m.Normalize(this.direction);
            return ss.setFloat3(Qs, fs.x, fs.y, fs.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Ds.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return ls.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, Qs) {
            ss["HEMILIGHT" + Qs] = !0
          }
        }, (() => {
          const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fs[Symbol.metadata] ?? null) : void 0;
          Qs = [(0, ws.p)()], fs = [(0, ws.F)()], (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, Qs) => {
                ss.groundColor = Qs
              }
            },
            metadata: Ds
          }, vs, Us), (0, Ts.i)(null, null, fs, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, Qs) => {
                ss.direction = Qs
              }
            },
            metadata: Ds
          }, Hs, as), Ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ds
          })
        })(), ss
      })(),
      Hs = !1;

    function as() {
      Hs || (Hs = !0, Fs.b.AddNodeConstructor("Light_Type_3", ((ss, Qs) => () => new Us(ss, Ds.m.Zero(), Qs))), (0, vs.h)("BABYLON.HemisphericLight", Us))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);