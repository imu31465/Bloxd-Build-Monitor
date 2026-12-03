export const id = 322;
export const ids = [322];
export const modules = {
  44688: (II, RI, sI) => {
    sI.d(RI, {
      b: () => BI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(40266),
      eI = sI(40244),
      gI = sI(40271),
      MI = sI(43859),
      OI = sI(44045),
      lI = sI(43811),
      AI = sI(43529),
      cI = sI(40249);
    class zI {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(II) {
        this._zoomStopsAnimation = II
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(II) {
        this._idleRotationSpeed = II
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(II) {
        this._idleRotationWaitTime = II
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(II) {
        this._idleRotationSpinupTime = II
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
      attach(II) {
        this._attachedCamera = II;
        const RI = this._attachedCamera.rU();
        this._onPrePointerObservableObserver = RI.onPrePointerObservable.add((II => {
          II.type !== lI.b.POINTERDOWN ? II.type === lI.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = II.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const II = AI.d.Now;
          let RI = 0;
          null != this._lastFrameTime && (RI = II - this._lastFrameTime), this._lastFrameTime = II, this._applyUserInteraction();
          const sI = II - this._lastInteractionTime - this._idleRotationWaitTime,
            WI = Math.max(Math.min(sI / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * WI, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (RI / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const II = this._attachedCamera.rU();
        this._onPrePointerObservableObserver && II.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(II) {
        this._lastInteractionTime = II ?? AI.d.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < cI.c
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let II = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (II = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? II : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = AI.d.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    sI(44695);
    class JI {
      constructor() {
        this._easingMode = JI.EASINGMODE_EASEIN
      }
      setEasingMode(II) {
        const RI = Math.min(Math.max(II, 0), 2);
        this._easingMode = RI
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(II) {
        throw new Error("You must implement this method")
      }
      ease(II) {
        switch (this._easingMode) {
          case JI.EASINGMODE_EASEIN:
            return this.easeInCore(II);
          case JI.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - II)
        }
        return II >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - II))) + .5 : .5 * this.easeInCore(2 * II)
      }
    }
    JI.EASINGMODE_EASEIN = 0, JI.EASINGMODE_EASEOUT = 1, JI.EASINGMODE_EASEINOUT = 2;
    var qI = sI(44704);
    class XI {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(II) {
        if (this._autoTransitionRange === II) return;
        this._autoTransitionRange = II;
        const RI = this._attachedCamera;
        RI && (II ? this._onMeshTargetChangedObserver = RI.onMeshTargetChangedObservable.add((II => {
          if (II && (II.computeWorldMatrix(!0), II.kN)) {
            const RI = II.kN().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * RI, this.upperRadiusTransitionRange = .05 * RI
          }
        })) : this._onMeshTargetChangedObserver && RI.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(II) {
        this._attachedCamera = II, this._onAfterCheckInputsObserver = II.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(II) {
        return !!this._attachedCamera && (this._attachedCamera.radius === II && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(II) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (XI.EasingFunction.setEasingMode(XI.EasingMode), this._radiusBounceTransition = qI.d.CreateAnimation("radius", qI.d.ANIMATIONTYPE_FLOAT, 60, XI.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const RI = qI.d.TransitionTo("radius", this._attachedCamera.radius + II, this._attachedCamera, this._attachedCamera.rU(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        RI && this._animatables.push(RI)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    XI.EasingFunction = new class extends JI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = II
      }
      easeInCore(II) {
        const RI = Math.max(0, this.amplitude);
        return Math.pow(II, 3) - II * RI * Math.sin(3.141592653589793 * II)
      }
    }(.3), XI.EasingMode = JI.EASINGMODE_EASEOUT;
    class wI {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new TI.d, this._mode = wI.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(II) {
        this._mode = II
      }
      get mode() {
        return this._mode
      }
      set radiusScale(II) {
        this._radiusScale = II
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(II) {
        this._positionScale = II
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(II) {
        this._defaultElevation = II
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(II) {
        this._elevationReturnTime = II
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(II) {
        this._elevationReturnWaitTime = II
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(II) {
        this._zoomStopsAnimation = II
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(II) {
        this._framingTime = II
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(II) {
        this._attachedCamera = II;
        const RI = this._attachedCamera.rU();
        wI.EasingFunction.setEasingMode(wI.EasingMode), this._onPrePointerObservableObserver = RI.onPrePointerObservable.add((II => {
          II.type !== lI.b.POINTERDOWN ? II.type === lI.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = II.onMeshTargetChangedObservable.add((II => {
          II && II.kN && this.zoomOnMesh(II, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = II.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const II = this._attachedCamera.rU();
        this._onPrePointerObservableObserver && II.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        II.computeWorldMatrix(!0);
        const WI = II.kN().boundingBox;
        this.zoomOnBoundingInfo(WI.minimumWorld, WI.maximumWorld, RI, sI)
      }
      zoomOnMeshHierarchy(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        II.computeWorldMatrix(!0);
        const WI = II.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(WI.min, WI.max, RI, sI)
      }
      zoomOnMeshesHierarchy(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const WI = new eI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          QI = new eI.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let TI = 0; TI < II.length; TI++) {
          const RI = II[TI].getHierarchyBoundingVectors(!0);
          eI.n.CheckExtends(RI.min, WI, QI), eI.n.CheckExtends(RI.max, WI, QI)
        }
        this.zoomOnBoundingInfo(WI, QI, RI, sI)
      }
      zoomOnBoundingInfo(II, RI) {
        let sI, WI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const TI = II.y,
          gI = TI + (RI.y - TI) * this._positionScale,
          MI = RI.subtract(II).scale(.5);
        if (!isFinite(gI)) return !1;
        if (WI) sI = new eI.n(0, gI, 0);
        else {
          const RI = II.add(MI);
          sI = new eI.n(RI.x, gI, RI.z)
        }
        this._vectorTransition || (this._vectorTransition = qI.d.CreateAnimation("target", qI.d.ANIMATIONTYPE_VECTOR3, 60, wI.EasingFunction)), this._betaIsAnimating = !0;
        let OI = qI.d.TransitionTo("target", sI, this._attachedCamera, this._attachedCamera.rU(), 60, this._vectorTransition, this._framingTime);
        OI && this._animatables.push(OI);
        let lI = 0;
        if (this._mode === wI.FitFrustumSidesMode) {
          const sI = this._calculateLowerRadiusFromModelBoundingSphere(II, RI);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = MI.length() + this._attachedCamera.minZ), lI = sI
        } else this._mode === wI.IgnoreBoundsSizeMode && (lI = this._calculateLowerRadiusFromModelBoundingSphere(II, RI), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const sI = RI.subtract(II).length();
          this._attachedCamera.panningSensibility = 5e3 / sI, this._attachedCamera.wheelPrecision = 100 / lI
        }
        return this._radiusTransition || (this._radiusTransition = qI.d.CreateAnimation("radius", qI.d.ANIMATIONTYPE_FLOAT, 60, wI.EasingFunction)), OI = qI.d.TransitionTo("radius", lI, this._attachedCamera, this._attachedCamera.rU(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), QI && QI(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), OI && this._animatables.push(OI), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(II, RI) {
        const sI = this._attachedCamera;
        if (!sI) return 0;
        let WI = sI._calculateLowerRadiusFromModelBoundingSphere(II, RI, this._radiusScale);
        return sI.lowerRadiusLimit && this._mode === wI.IgnoreBoundsSizeMode && (WI = WI < sI.lowerRadiusLimit ? sI.lowerRadiusLimit : WI), sI.upperRadiusLimit && (WI = WI > sI.upperRadiusLimit ? sI.upperRadiusLimit : WI), WI
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const II = AI.d.Now - this._lastInteractionTime,
          RI = .5 * Math.PI - this._defaultElevation,
          sI = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > sI && II >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = qI.d.CreateAnimation("beta", qI.d.ANIMATIONTYPE_FLOAT, 60, wI.EasingFunction));
          const II = qI.d.TransitionTo("beta", RI, this._attachedCamera, this._attachedCamera.rU(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          II && this._animatables.push(II)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = AI.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    wI.EasingFunction = new class extends JI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = II
      }
      easeInCore(II) {
        return this.exponent <= 0 ? II : (Math.exp(this.exponent * II) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, wI.EasingMode = JI.EASINGMODE_EASEINOUT, wI.IgnoreBoundsSizeMode = 0, wI.FitFrustumSidesMode = 1;
    var EI = sI(43853),
      kI = sI(43847),
      bI = sI(43881),
      xI = sI(43721);
    let SI = (() => {
        var II;
        let RI, sI = [],
          TI = [];
        return II = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, WI.l)(this, sI, [0, 1, 2]), this._pointerInput = (0, WI.l)(this, TI)
          }
          attachControl(II) {
            II = xI.j.BackCompatCameraNoPreventDefault(arguments);
            const RI = this.camera.iJ(),
              sI = RI.getInputElement();
            let WI = 0,
              QI = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = TI => {
              const eI = TI.event,
                gI = "touch" === eI.pointerType;
              if (TI.type !== lI.b.POINTERMOVE && -1 === this.buttons.indexOf(eI.button)) return;
              const MI = eI.target;
              if (this._altKey = eI.altKey, this._ctrlKey = eI.ctrlKey, this._metaKey = eI.metaKey, this._shiftKey = eI.shiftKey, this._buttonsPressed = eI.buttons, RI.isPointerLock) {
                const II = eI.movementX,
                  RI = eI.movementY;
                this.onTouch(null, II, RI), this._pointA = null, this._pointB = null
              } else {
                if (TI.type !== lI.b.POINTERDOWN && TI.type !== lI.b.POINTERDOUBLETAP && gI && this._pointA?.pointerId !== eI.pointerId && this._pointB?.pointerId !== eI.pointerId) return;
                if (TI.type !== lI.b.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !gI)
                  if (TI.type === lI.b.POINTERDOUBLETAP) this.onDoubleTap(eI.pointerType, eI);
                  else if (TI.type !== lI.b.POINTERUP || this._currentMousePointerIdDown !== eI.pointerId && !gI) {
                  if (TI.type === lI.b.POINTERMOVE)
                    if (II || eI.preventDefault(), this._pointA && null === this._pointB) {
                      const II = eI.clientX - this._pointA.x,
                        RI = eI.clientY - this._pointA.y;
                      this._pointA.x = eI.clientX, this._pointA.y = eI.clientY, this.onTouch(this._pointA, II, RI)
                    } else if (this._pointA && this._pointB) {
                    const II = this._pointA.pointerId === eI.pointerId ? this._pointA : this._pointB;
                    II.x = eI.clientX, II.y = eI.clientY;
                    const RI = this._pointA.x - this._pointB.x,
                      sI = this._pointA.y - this._pointB.y,
                      gI = RI * RI + sI * sI,
                      MI = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: eI.pointerId,
                        type: TI.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, WI, gI, QI, MI), QI = MI, WI = gI
                  }
                } else {
                  try {
                    MI?.releasePointerCapture(eI.pointerId)
                  } catch (OI) {}
                  gI || (this._pointB = null), RI._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == eI.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == eI.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== WI || QI) && (this.onMultiTouch(this._pointA, this._pointB, WI, 0, QI, null), WI = 0, QI = null), this._currentMousePointerIdDown = -1, this.onButtonUp(eI), II || eI.preventDefault()
                } else {
                  try {
                    MI?.setPointerCapture(eI.pointerId)
                  } catch (OI) {}
                  if (null === this._pointA) this._pointA = {
                    x: eI.clientX,
                    y: eI.clientY,
                    pointerId: eI.pointerId,
                    type: eI.pointerType,
                    button: eI.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: eI.clientX,
                      y: eI.clientY,
                      pointerId: eI.pointerId,
                      type: eI.pointerType,
                      button: eI.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || gI || (this._currentMousePointerIdDown = eI.pointerId), this.onButtonDown(eI), II || (eI.preventDefault(), sI && sI.focus())
                }
              }
            }, this._observer = this.camera.rU()._inputManager._addCameraPointerObserver(this._pointerInput, lI.b.POINTERDOWN | lI.b.POINTERUP | lI.b.POINTERMOVE | lI.b.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, WI = 0, QI = null, this.onLostFocus()
            }, this._contextMenuBind = II => this.onContextMenu(II), sI && sI.addEventListener("contextmenu", this._contextMenuBind, !1);
            const TI = this.camera.rU().iJ().getHostWindow();
            TI && xI.j.RegisterTopRootEvents(TI, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const II = this.camera.rU().iJ().getHostWindow();
              II && xI.j.UnregisterTopRootEvents(II, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.rU()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const II = this.camera.rU().iJ().getInputElement();
                II && II.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(II, RI) {}
          onTouch(II, RI, sI) {}
          onMultiTouch(II, RI, sI, WI, QI, TI) {}
          onContextMenu(II) {
            II.preventDefault()
          }
          onButtonDown(II) {}
          onButtonUp(II) {}
          onLostFocus() {}
        }, (() => {
          const eI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: II => "buttons" in II,
              get: II => II.buttons,
              set: (II, RI) => {
                II.buttons = RI
              }
            },
            metadata: eI
          }, sI, TI), eI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: eI
          })
        })(), II
      })(),
      HI = (() => {
        var II;
        let RI, sI, TI, eI = SI,
          gI = [],
          MI = [],
          OI = [],
          lI = [],
          AI = [],
          cI = [];
        return II = class extends eI {
          constructor() {
            super(...arguments), this.pinchZoom = (0, WI.l)(this, gI, !0), this.multiTouchPanning = ((0, WI.l)(this, MI), (0, WI.l)(this, OI, !0)), this.multiTouchPanAndZoom = ((0, WI.l)(this, lI), (0, WI.l)(this, AI, !0)), this._isPinching = ((0, WI.l)(this, cI), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(II, RI) {}
          _computeMultiTouchPanning(II, RI) {}
          onMultiTouch(II, RI, sI, WI, QI, TI) {
            0 === sI && null === QI || 0 === WI && null === TI || (this.multiTouchPanAndZoom ? (this._computePinchZoom(sI, WI), this._computeMultiTouchPanning(QI, TI)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(sI, WI), this._isPinching = !0) : this._computeMultiTouchPanning(QI, TI)) : this.multiTouchPanning ? this._computeMultiTouchPanning(QI, TI) : this.pinchZoom && this._computePinchZoom(sI, WI))
          }
          onButtonUp(II) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const zI = "function" === typeof Symbol && Symbol.metadata ? Object.create(eI[Symbol.metadata] ?? null) : void 0;
          RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: II => "pinchZoom" in II,
              get: II => II.pinchZoom,
              set: (II, RI) => {
                II.pinchZoom = RI
              }
            },
            metadata: zI
          }, gI, MI), (0, WI.k)(null, null, sI, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: II => "multiTouchPanning" in II,
              get: II => II.multiTouchPanning,
              set: (II, RI) => {
                II.multiTouchPanning = RI
              }
            },
            metadata: zI
          }, OI, lI), (0, WI.k)(null, null, TI, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: II => "multiTouchPanAndZoom" in II,
              get: II => II.multiTouchPanAndZoom,
              set: (II, RI) => {
                II.multiTouchPanAndZoom = RI
              }
            },
            metadata: zI
          }, AI, cI), zI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zI
          })
        })(), II
      })(),
      pI = (() => {
        var II;
        let RI, sI, TI, eI, gI, MI, OI, lI = HI,
          AI = [],
          cI = [],
          zI = [],
          JI = [],
          qI = [],
          XI = [],
          wI = [],
          EI = [],
          kI = [],
          bI = [],
          xI = [],
          SI = [],
          pI = [],
          vI = [];
        return II = class extends lI {
          constructor() {
            super(...arguments), this.buttons = (0, WI.l)(this, AI, [0, 1, 2]), this.angularSensibilityX = ((0, WI.l)(this, cI), (0, WI.l)(this, zI, 1e3)), this.angularSensibilityY = ((0, WI.l)(this, JI), (0, WI.l)(this, qI, 1e3)), this.pinchPrecision = ((0, WI.l)(this, XI), (0, WI.l)(this, wI, 12)), this.pinchDeltaPercentage = ((0, WI.l)(this, EI), (0, WI.l)(this, kI, 0)), this.useNaturalPinchZoom = ((0, WI.l)(this, bI), (0, WI.l)(this, xI, !1)), this.panningSensibility = ((0, WI.l)(this, SI), (0, WI.l)(this, pI, 1e3)), this.pinchInwards = ((0, WI.l)(this, vI), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(II, RI) {
            if (II && RI) {
              const sI = RI.x - II.x,
                WI = RI.y - II.y,
                QI = this.camera.movement.input.getEntry("pointer", "pan"),
                TI = QI?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== TI && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -sI * TI, this.camera.movement.panAccumulatedPixels.y += WI * TI)
            }
          }
          _computePinchZoom(RI, sI) {
            const WI = this.camera.radius || II.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = WI * Math.sqrt(RI) / Math.sqrt(sI);
            else if (this.pinchDeltaPercentage) {
              const II = .001 * (sI - RI) * WI * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += II
            } else {
              const II = (sI - RI) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += II
            }
          }
          onTouch(II, RI, sI) {
            const WI = this._activeEntry ?? (this.camera.iJ().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (WI)
              if ("pan" === WI.interaction) {
                const II = WI.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== II && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -RI * II, this.camera.movement.panAccumulatedPixels.y += sI * II)
              } else if ("rotate" === WI.interaction) {
              const II = WI.JII ?? WI.sensitivity ?? 1 / this.angularSensibilityX,
                QI = WI.qII ?? WI.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -RI * II, this.camera.movement.rotationAccumulatedPixels.y += -sI * QI
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(II, RI, sI, WI, QI, TI) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(WI) - Math.sqrt(sI)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(II, RI, sI, WI, QI, TI)
          }
          onButtonDown(II) {
            this._pointerConditions.button = II.button, this._pointerModifiers.ctrl = II.ctrlKey, this._pointerModifiers.alt = II.altKey, this._pointerModifiers.shift = II.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(II)
          }
          onButtonUp(II) {
            this._activeEntry = null, super.onButtonUp(II)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const HI = "function" === typeof Symbol && Symbol.metadata ? Object.create(lI[Symbol.metadata] ?? null) : void 0;
          RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], eI = [(0, QI.D)()], gI = [(0, QI.D)()], MI = [(0, QI.D)()], OI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: II => "buttons" in II,
              get: II => II.buttons,
              set: (II, RI) => {
                II.buttons = RI
              }
            },
            metadata: HI
          }, AI, cI), (0, WI.k)(null, null, sI, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: II => "angularSensibilityX" in II,
              get: II => II.angularSensibilityX,
              set: (II, RI) => {
                II.angularSensibilityX = RI
              }
            },
            metadata: HI
          }, zI, JI), (0, WI.k)(null, null, TI, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: II => "angularSensibilityY" in II,
              get: II => II.angularSensibilityY,
              set: (II, RI) => {
                II.angularSensibilityY = RI
              }
            },
            metadata: HI
          }, qI, XI), (0, WI.k)(null, null, eI, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: II => "pinchPrecision" in II,
              get: II => II.pinchPrecision,
              set: (II, RI) => {
                II.pinchPrecision = RI
              }
            },
            metadata: HI
          }, wI, EI), (0, WI.k)(null, null, gI, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: II => "pinchDeltaPercentage" in II,
              get: II => II.pinchDeltaPercentage,
              set: (II, RI) => {
                II.pinchDeltaPercentage = RI
              }
            },
            metadata: HI
          }, kI, bI), (0, WI.k)(null, null, MI, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: II => "useNaturalPinchZoom" in II,
              get: II => II.useNaturalPinchZoom,
              set: (II, RI) => {
                II.useNaturalPinchZoom = RI
              }
            },
            metadata: HI
          }, xI, SI), (0, WI.k)(null, null, OI, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: II => "panningSensibility" in II,
              get: II => II.panningSensibility,
              set: (II, RI) => {
                II.panningSensibility = RI
              }
            },
            metadata: HI
          }, pI, vI), HI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: HI
          })
        })(), II.MinimumRadiusForPinch = .001, II
      })();
    bI.b.ArcRotateCameraPointersInput = pI;
    var vI = sI(43818);
    let KI = (() => {
      var II;
      let RI, sI, TI, gI, MI, OI, lI, AI, cI, zI, JI, qI = [],
        XI = [],
        wI = [],
        EI = [],
        kI = [],
        bI = [],
        SI = [],
        HI = [],
        pI = [],
        KI = [],
        rI = [],
        dI = [],
        jI = [],
        nI = [],
        ZI = [],
        LI = [],
        CI = [],
        FI = [],
        iI = [],
        mI = [],
        VI = [];
      return II = class {
        constructor() {
          this.camera = (0, WI.l)(this, qI), this.keysUp = (0, WI.l)(this, XI, [38]), this.keysDown = ((0, WI.l)(this, wI), (0, WI.l)(this, EI, [40])), this.keysLeft = ((0, WI.l)(this, kI), (0, WI.l)(this, bI, [37])), this.keysRight = ((0, WI.l)(this, SI), (0, WI.l)(this, HI, [39])), this.keysReset = ((0, WI.l)(this, pI), (0, WI.l)(this, KI, [220])), this.keysZoomIn = ((0, WI.l)(this, rI), (0, WI.l)(this, dI, [187, 107])), this.keysZoomOut = ((0, WI.l)(this, jI), (0, WI.l)(this, nI, [189, 109])), this.panningSensibility = ((0, WI.l)(this, ZI), (0, WI.l)(this, LI, 50)), this.zoomingSensibility = ((0, WI.l)(this, CI), (0, WI.l)(this, FI, 25)), this.angularSpeed = ((0, WI.l)(this, iI), (0, WI.l)(this, mI, .01)), this._useAltToZoom = ((0, WI.l)(this, VI), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new eI.j, this._panDirection = new eI.j
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(II) {
          this._useAltToZoom = II, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const II = this.camera.movement.input,
            RI = II.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && RI ? II.inputMap.splice(II.inputMap.indexOf(RI), 1) : this._useAltToZoom && !RI && II.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(II) {
          II = xI.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.rU(), this._engine = this._scene.iJ(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((RI => {
            const sI = RI.event;
            if (!sI.metaKey)
              if (RI.type === vI.c.KEYDOWN) {
                if (this._ctrlPressed = sI.ctrlKey, this._altPressed = sI.altKey, -1 !== this.keysUp.indexOf(sI.keyCode) || -1 !== this.keysDown.indexOf(sI.keyCode) || -1 !== this.keysLeft.indexOf(sI.keyCode) || -1 !== this.keysRight.indexOf(sI.keyCode) || -1 !== this.keysReset.indexOf(sI.keyCode) || -1 !== this.keysZoomIn.indexOf(sI.keyCode) || -1 !== this.keysZoomOut.indexOf(sI.keyCode)) {
                  -1 === this._keys.indexOf(sI.keyCode) && this._keys.push(sI.keyCode), sI.preventDefault && (II || sI.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(sI.keyCode) || -1 !== this.keysDown.indexOf(sI.keyCode) || -1 !== this.keysLeft.indexOf(sI.keyCode) || -1 !== this.keysRight.indexOf(sI.keyCode) || -1 !== this.keysReset.indexOf(sI.keyCode) || -1 !== this.keysZoomIn.indexOf(sI.keyCode) || -1 !== this.keysZoomOut.indexOf(sI.keyCode)) {
              const RI = this._keys.indexOf(sI.keyCode);
              RI >= 0 && this._keys.splice(RI, 1), sI.preventDefault && (II || sI.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const II = this.camera,
              RI = II.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const sI = this._rotateDirection.set(0, 0),
              WI = this._panDirection.set(0, 0);
            let QI = 0,
              TI = 0;
            for (let eI = 0; eI < this._keys.length; eI++) {
              const gI = this._keys[eI];
              if (this._keyboardConditions.key = gI, -1 === this.keysReset.indexOf(gI)) {
                const II = RI.resolveInteraction("keyboard", this._keyboardConditions);
                if (II)
                  if ("pan" === II.interaction) TI = Math.max(TI, II.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(gI) ? WI.x -= 1 : -1 !== this.keysRight.indexOf(gI) ? WI.x += 1 : -1 !== this.keysUp.indexOf(gI) ? WI.y += 1 : -1 !== this.keysDown.indexOf(gI) && (WI.y -= 1);
                  else if ("zoom" === II.interaction) {
                  const sI = II.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(gI) || -1 !== this.keysZoomIn.indexOf(gI) ? RI.handlers.zoom(sI) : -1 === this.keysDown.indexOf(gI) && -1 === this.keysZoomOut.indexOf(gI) || RI.handlers.zoom(-sI)
                } else "rotate" === II.interaction && (QI = Math.max(QI, II.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(gI) ? sI.x -= 1 : -1 !== this.keysRight.indexOf(gI) ? sI.x += 1 : -1 !== this.keysUp.indexOf(gI) ? sI.y -= 1 : -1 !== this.keysDown.indexOf(gI) && (sI.y += 1))
              } - 1 !== this.keysReset.indexOf(gI) && II.useInputToRestoreState && II.restoreState()
            }
            0 === sI.x && 0 === sI.y || (sI.normalize().scaleInPlace(QI), RI.handlers.rotate(sI.x, sI.y)), 0 === WI.x && 0 === WI.y || (WI.normalize().scaleInPlace(TI), RI.handlers.pan(WI.x, WI.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const eI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], gI = [(0, QI.D)()], MI = [(0, QI.D)()], OI = [(0, QI.D)()], lI = [(0, QI.D)()], AI = [(0, QI.D)()], cI = [(0, QI.D)()], zI = [(0, QI.D)()], JI = [(0, QI.D)()], (0, WI.k)(II, null, JI, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: II => "useAltToZoom" in II,
            get: II => II.useAltToZoom
          },
          metadata: eI
        }, null, qI), (0, WI.k)(null, null, RI, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: II => "keysUp" in II,
            get: II => II.keysUp,
            set: (II, RI) => {
              II.keysUp = RI
            }
          },
          metadata: eI
        }, XI, wI), (0, WI.k)(null, null, sI, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: II => "keysDown" in II,
            get: II => II.keysDown,
            set: (II, RI) => {
              II.keysDown = RI
            }
          },
          metadata: eI
        }, EI, kI), (0, WI.k)(null, null, TI, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: II => "keysLeft" in II,
            get: II => II.keysLeft,
            set: (II, RI) => {
              II.keysLeft = RI
            }
          },
          metadata: eI
        }, bI, SI), (0, WI.k)(null, null, gI, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: II => "keysRight" in II,
            get: II => II.keysRight,
            set: (II, RI) => {
              II.keysRight = RI
            }
          },
          metadata: eI
        }, HI, pI), (0, WI.k)(null, null, MI, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: II => "keysReset" in II,
            get: II => II.keysReset,
            set: (II, RI) => {
              II.keysReset = RI
            }
          },
          metadata: eI
        }, KI, rI), (0, WI.k)(null, null, OI, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: II => "keysZoomIn" in II,
            get: II => II.keysZoomIn,
            set: (II, RI) => {
              II.keysZoomIn = RI
            }
          },
          metadata: eI
        }, dI, jI), (0, WI.k)(null, null, lI, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: II => "keysZoomOut" in II,
            get: II => II.keysZoomOut,
            set: (II, RI) => {
              II.keysZoomOut = RI
            }
          },
          metadata: eI
        }, nI, ZI), (0, WI.k)(null, null, AI, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: II => "panningSensibility" in II,
            get: II => II.panningSensibility,
            set: (II, RI) => {
              II.panningSensibility = RI
            }
          },
          metadata: eI
        }, LI, CI), (0, WI.k)(null, null, cI, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: II => "zoomingSensibility" in II,
            get: II => II.zoomingSensibility,
            set: (II, RI) => {
              II.zoomingSensibility = RI
            }
          },
          metadata: eI
        }, FI, iI), (0, WI.k)(null, null, zI, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: II => "angularSpeed" in II,
            get: II => II.angularSpeed,
            set: (II, RI) => {
              II.angularSpeed = RI
            }
          },
          metadata: eI
        }, mI, VI), eI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: eI
        })
      })(), II
    })();
    bI.b.ArcRotateCameraKeyboardMoveInput = KI;
    var rI = sI(40938),
      dI = sI(43821);
    let jI = (() => {
      var II;
      let RI, sI, TI, MI = [],
        OI = [],
        AI = [],
        zI = [],
        JI = [],
        qI = [];
      return II = class {
        constructor() {
          this.wheelPrecision = (0, WI.l)(this, MI, 3), this.zoomToMouseLocation = ((0, WI.l)(this, OI), (0, WI.l)(this, AI, !1)), this.wheelDeltaPercentage = ((0, WI.l)(this, zI), (0, WI.l)(this, JI, 0)), this.customComputeDeltaFromMouseWheel = ((0, WI.l)(this, qI), null), this._viewOffset = new eI.n(0, 0, 0), this._globalOffset = new eI.n(0, 0, 0), this._inertialPanning = eI.n.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(II, RI) {
          let sI;
          const WI = .01 * II * this.wheelDeltaPercentage * RI;
          return sI = II > 0 ? WI / (1 + this.wheelDeltaPercentage) : WI * (1 + this.wheelDeltaPercentage), sI
        }
        attachControl(II) {
          II = xI.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = RI => {
            if (RI.type !== lI.b.POINTERWHEEL) return;
            const sI = RI.event;
            let WI;
            const QI = sI.deltaMode === dI.d.DOM_DELTA_LINE ? 40 : 1,
              TI = -sI.deltaY * QI;
            if (this.customComputeDeltaFromMouseWheel) WI = this.customComputeDeltaFromMouseWheel(TI, this, sI);
            else if (this.wheelDeltaPercentage) {
              if (WI = this._computeDeltaFromMouseWheelLegacyEvent(TI, this.camera.radius), WI > 0) {
                const II = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let RI = this.camera.radius,
                  sI = II + WI;
                for (let WI = 0; WI < 20 && !(RI <= sI) && !(Math.abs(sI * this.camera.inertia) < .001); WI++) RI -= sI, sI *= this.camera.inertia;
                RI = (0, gI.Clamp)(RI, 0, Number.MAX_VALUE), WI = this._computeDeltaFromMouseWheelLegacyEvent(TI, RI)
              }
            } else {
              const II = this.camera.movement.input.getEntry("wheel", "zoom");
              WI = TI * (II?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            WI && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(WI)) : this.camera.movement.zoomAccumulatedPixels += WI), sI.preventDefault && (II || sI.preventDefault())
          }, this._observer = this.camera.rU()._inputManager._addCameraPointerObserver(this._wheel, lI.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.qsI(0)
        }
        detachControl() {
          this._observer && (this.camera.rU()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const II = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(II.inertialAlphaOffset) + Math.abs(II.inertialBetaOffset) + Math.abs(II.inertialRadiusOffset)) {
            this._updateHitPlane(), II.target.addInPlace(this._inertialPanning), II.radius -= this._zoomToMouseRadiusOffset;
            const RI = II.movement.getFrameIndependentDecay(II.inertia);
            this._inertialPanning.scaleInPlace(RI), this._zoomToMouseRadiusOffset *= RI, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < cI.c && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const II = this.camera,
            RI = II.target.subtract(II.position);
          this._hitPlane = rI.c.FromPositionAndNormal(II.target, RI)
        }
        _getPosition() {
          const II = this.camera,
            RI = II.rU(),
            sI = RI.createPickingRay(RI.pointerX, RI.pointerY, eI.c.Identity(), II, !1);
          0 === II.targetScreenOffset.x && 0 === II.targetScreenOffset.y || (this._viewOffset.set(II.targetScreenOffset.x, II.targetScreenOffset.y, 0), II.getViewMatrix().invertToRef(II._cameraTransformMatrix), this._globalOffset = eI.n.TransformNormal(this._viewOffset, II._cameraTransformMatrix), sI.origin.addInPlace(this._globalOffset));
          let WI = 0;
          return this._hitPlane && (WI = sI.intersectsPlane(this._hitPlane) ?? 0), sI.origin.addInPlace(sI.direction.scaleInPlace(WI))
        }
        _zoomToMouse(II) {
          const RI = this.camera,
            sI = 1 - RI.inertia,
            WI = RI.movement.getFrameIndependentInputScale(RI.inertia);
          if (RI.lowerRadiusLimit) {
            const QI = RI.lowerRadiusLimit ?? 0;
            RI.radius - (this._zoomToMouseRadiusOffset + II * WI) / sI < QI && (II = ((RI.radius - QI) * sI - this._zoomToMouseRadiusOffset) / WI)
          }
          if (RI.upperRadiusLimit) {
            const QI = RI.upperRadiusLimit ?? 0;
            RI.radius - (this._zoomToMouseRadiusOffset + II * WI) / sI > QI && (II = ((RI.radius - QI) * sI - this._zoomToMouseRadiusOffset) / WI)
          }
          const QI = II / sI / RI.radius,
            TI = this._getPosition(),
            gI = eI.i.VJ[6];
          TI.subtractToRef(RI.target, gI), gI.scaleInPlace(QI), gI.scaleInPlace(sI), gI.scaleInPlace(WI), this._inertialPanning.addInPlace(gI), this._zoomToMouseRadiusOffset += II * WI
        }
        _zeroIfClose(II) {
          Math.abs(II.x) < cI.c && (II.x = 0), Math.abs(II.y) < cI.c && (II.y = 0), Math.abs(II.z) < cI.c && (II.z = 0)
        }
      }, (() => {
        const eI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelPrecision" in II,
            get: II => II.wheelPrecision,
            set: (II, RI) => {
              II.wheelPrecision = RI
            }
          },
          metadata: eI
        }, MI, OI), (0, WI.k)(null, null, sI, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: II => "zoomToMouseLocation" in II,
            get: II => II.zoomToMouseLocation,
            set: (II, RI) => {
              II.zoomToMouseLocation = RI
            }
          },
          metadata: eI
        }, AI, zI), (0, WI.k)(null, null, TI, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelDeltaPercentage" in II,
            get: II => II.wheelDeltaPercentage,
            set: (II, RI) => {
              II.wheelDeltaPercentage = RI
            }
          },
          metadata: eI
        }, JI, qI), eI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: eI
        })
      })(), II
    })();
    bI.b.ArcRotateCameraMouseWheelInput = jI;
    var nI, ZI, LI = sI(43516);
    class CI extends bI.c {
      constructor(II) {
        super(II)
      }
      addMouseWheel() {
        return this.add(new jI), this
      }
      addPointers() {
        return this.add(new pI), this
      }
      addKeyboard() {
        return this.add(new KI), this
      }
    }(nI = CI.prototype).addVRDeviceOrientation ?? (nI.addVRDeviceOrientation = (0, LI.h)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (ZI = CI.prototype).addGamepad ?? (ZI.addGamepad = (0, LI.h)("ArcRotateCameraInputsManager", "addGamepad"));
    var FI = sI(40277),
      iI = sI(43870),
      mI = sI(43873);
    class VI extends iI.d {
      constructor(II, RI, sI) {
        super(II, RI, sI), this.input = new mI.b({
          pan: (II, RI) => {
            this.panAccumulatedPixels.x += II, this.panAccumulatedPixels.y += RI
          },
          rotate: (II, RI) => {
            this.rotationAccumulatedPixels.x += II, this.rotationAccumulatedPixels.y += RI
          },
          zoom: II => {
            this.zoomAccumulatedPixels += II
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

    function DI(II, RI) {
      return isNaN(II) ? RI : II
    }
    let BI = (() => {
        var II;
        let RI, sI, MI, lI, AI, JI, qI, bI, SI, HI, pI, vI, KI, rI, dI, jI, nI, ZI, LI, FI, iI, mI, BI, tI, fI, YI, UI, GI, uI = kI.c,
          NI = [],
          aI = [],
          oI = [],
          PI = [],
          yI = [],
          hI = [],
          IR = [],
          RR = [],
          sR = [],
          WR = [],
          QR = [],
          TR = [],
          eR = [],
          gR = [],
          MR = [],
          OR = [],
          lR = [],
          AR = [],
          cR = [],
          zR = [],
          JR = [],
          qR = [],
          XR = [],
          wR = [],
          ER = [],
          kR = [],
          bR = [],
          xR = [],
          SR = [],
          HR = [],
          pR = [],
          vR = [],
          KR = [],
          rR = [],
          dR = [],
          jR = [],
          nR = [],
          ZR = [],
          LR = [],
          CR = [],
          FR = [],
          iR = [],
          mR = [],
          VR = [],
          DR = [],
          BR = [],
          tR = [];
        return II = class extends uI {
          get target() {
            return this.ZA
          }
          set target(II) {
            this.setTarget(II)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(II) {
            II && this.setTarget(II)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(II) {
            this.setPosition(II)
          }
          set upVector(II) {
            this._upToYMatrix || (this._yToUpMatrix = new eI.c, this._upToYMatrix = new eI.c, this._upVector = eI.n.Zero()), II.normalize(), this._upVector.VV(II), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            eI.c.RotationAlignToRef(eI.n.UpReadOnly, this._upVector, this._yToUpMatrix), eI.c.RotationAlignToRef(this._upVector, eI.n.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const II = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(II) < this._rotationEpsilon ? 0 : II
          }
          set inertialAlphaOffset(II) {
            this._inertialAlphaOffset = II, 0 === II && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const II = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(II) < this._rotationEpsilon ? 0 : II
          }
          set inertialBetaOffset(II) {
            this._inertialBetaOffset = II, 0 === II && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const II = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(II) < this._rotationEpsilon ? 0 : II
          }
          set inertialRadiusOffset(II) {
            this._inertialRadiusOffset = II, 0 === II && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(II) {
            this._panningInertia = II, this.movement && (this.movement.panInertia = II)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(II) {
            this._inertia = II, this.movement && (this.movement.rotationInertia = II, this.movement.zoomInertia = II)
          }
          get angularSensibilityX() {
            const II = this.inputs.attached.pointers;
            return II ? II.angularSensibilityX : 0
          }
          set angularSensibilityX(II) {
            const RI = this.inputs.attached.pointers;
            RI && (RI.angularSensibilityX = II)
          }
          get angularSensibilityY() {
            const II = this.inputs.attached.pointers;
            return II ? II.angularSensibilityY : 0
          }
          set angularSensibilityY(II) {
            const RI = this.inputs.attached.pointers;
            RI && (RI.angularSensibilityY = II)
          }
          get pinchPrecision() {
            const II = this.inputs.attached.pointers;
            return II ? II.pinchPrecision : 0
          }
          set pinchPrecision(II) {
            const RI = this.inputs.attached.pointers;
            RI && (RI.pinchPrecision = II)
          }
          get pinchDeltaPercentage() {
            const II = this.inputs.attached.pointers;
            return II ? II.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(II) {
            const RI = this.inputs.attached.pointers;
            RI && (RI.pinchDeltaPercentage = II)
          }
          get useNaturalPinchZoom() {
            const II = this.inputs.attached.pointers;
            return !!II && II.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(II) {
            const RI = this.inputs.attached.pointers;
            RI && (RI.useNaturalPinchZoom = II)
          }
          get panningSensibility() {
            const II = this.inputs.attached.pointers;
            return II ? II.panningSensibility : 0
          }
          set panningSensibility(II) {
            const RI = this.inputs.attached.pointers;
            RI && (RI.panningSensibility = II)
          }
          get keysUp() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysUp : []
          }
          set keysUp(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysUp = II)
          }
          get keysDown() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysDown : []
          }
          set keysDown(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysDown = II)
          }
          get keysLeft() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysLeft : []
          }
          set keysLeft(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysLeft = II)
          }
          get keysRight() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysRight : []
          }
          set keysRight(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysRight = II)
          }
          get wheelPrecision() {
            const II = this.inputs.attached.mousewheel;
            return II ? II.wheelPrecision : 0
          }
          set wheelPrecision(II) {
            const RI = this.inputs.attached.mousewheel;
            RI && (RI.wheelPrecision = II)
          }
          get zoomToMouseLocation() {
            const II = this.inputs.attached.mousewheel;
            return !!II && II.zoomToMouseLocation
          }
          set zoomToMouseLocation(II) {
            const RI = this.inputs.attached.mousewheel;
            RI && (RI.zoomToMouseLocation = II)
          }
          get wheelDeltaPercentage() {
            const II = this.inputs.attached.mousewheel;
            return II ? II.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(II) {
            const RI = this.inputs.attached.mousewheel;
            RI && (RI.wheelDeltaPercentage = II)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(II) {
            this._useCtrlForPanningInternal = II;
            const RI = this.movement.input,
              sI = RI.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !II && sI ? RI.inputMap.splice(RI.inputMap.indexOf(sI), 1) : II && !sI && RI.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const WI = RI.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !II && WI ? RI.inputMap.splice(RI.inputMap.indexOf(WI), 1) : II && !WI && RI.addEntry({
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
          set _panningMouseButton(II) {
            this._panningMouseButtonInternal = II;
            const RI = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            RI && (RI.button = II)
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
          set useBouncingBehavior(II) {
            II !== this.useBouncingBehavior && (II ? (this._bouncingBehavior = new XI, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(II) {
            II !== this.useFramingBehavior && (II ? (this._framingBehavior = new wI, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(II) {
            II !== this.useAutoRotationBehavior && (II ? (this._autoRotationBehavior = new zI, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(II, RI, sI, QI, gI, MI) {
            var OI;
            let lI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(II, eI.n.Zero(), MI, lI), OI = this, this.alpha = ((0, WI.l)(this, NI), (0, WI.l)(this, aI, void 0)), this.beta = ((0, WI.l)(this, oI), (0, WI.l)(this, PI, void 0)), this.radius = ((0, WI.l)(this, yI), (0, WI.l)(this, hI, void 0)), this.overrideCloneAlphaBetaRadius = ((0, WI.l)(this, IR), (0, WI.l)(this, RR, void 0)), this.ZA = ((0, WI.l)(this, sR), (0, WI.l)(this, WR, void 0)), this._targetHost = ((0, WI.l)(this, QR), (0, WI.l)(this, TR, void 0)), this._upToYMatrix = (0, WI.l)(this, eR), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, WI.l)(this, gR, null), this.upperAlphaLimit = ((0, WI.l)(this, MR), (0, WI.l)(this, OR, null)), this.lowerBetaLimit = ((0, WI.l)(this, lR), (0, WI.l)(this, AR, .01)), this.upperBetaLimit = ((0, WI.l)(this, cR), (0, WI.l)(this, zR, Math.PI - .01)), this.lowerRadiusLimit = ((0, WI.l)(this, JR), (0, WI.l)(this, qR, null)), this.upperRadiusLimit = ((0, WI.l)(this, XR), (0, WI.l)(this, wR, null)), this.lowerTargetYLimit = ((0, WI.l)(this, ER), (0, WI.l)(this, kR, -1 / 0)), this.inertialPanningX = ((0, WI.l)(this, bR), (0, WI.l)(this, xR, 0)), this.inertialPanningY = ((0, WI.l)(this, SR), (0, WI.l)(this, HR, 0)), this.pinchToPanMaxDistance = ((0, WI.l)(this, pR), (0, WI.l)(this, vR, 20)), this.panningDistanceLimit = ((0, WI.l)(this, KR), (0, WI.l)(this, rR, null)), this.panningOriginTarget = ((0, WI.l)(this, dR), (0, WI.l)(this, jR, eI.n.Zero())), this._panningInertia = ((0, WI.l)(this, nR), .9), this._inertia = .9, this.zoomOnFactor = (0, WI.l)(this, ZR, 1), this.targetScreenOffset = ((0, WI.l)(this, LR), (0, WI.l)(this, CR, eI.j.Zero())), this.allowUpsideDown = ((0, WI.l)(this, FR), (0, WI.l)(this, iR, !0)), this.useInputToRestoreState = ((0, WI.l)(this, mR), (0, WI.l)(this, VR, !0)), this.restoreStateInterpolationFactor = ((0, WI.l)(this, DR), (0, WI.l)(this, BR, 0)), this._currentInterpolationFactor = ((0, WI.l)(this, tR), 0), this._viewMatrix = new eI.c, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new eI.n(1, 1, 0), this._transformedDirection = new eI.n, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new TI.d, this.checkCollisions = !1, this.collisionRadius = new eI.n(.5, .5, .5), this._previousPosition = eI.n.Zero(), this._collisionVelocity = eI.n.Zero(), this._newPosition = eI.n.Zero(), this._computationVector = eI.n.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new eI.n(NaN, NaN, NaN), this._goalTargetScreenOffset = new eI.j(NaN, NaN), this._onCollisionPositionChange = function(II, RI) {
              let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              sI ? (OI.setPosition(RI), OI.Cc && OI.Cc(sI)) : OI._previousPosition.VV(OI._position);
              const WI = Math.cos(OI.alpha),
                QI = Math.sin(OI.alpha),
                TI = Math.cos(OI.beta);
              let eI = Math.sin(OI.beta);
              0 === eI && (eI = 1e-4);
              const gI = OI._getTargetPosition();
              OI._computationVector.GsI(OI.radius * WI * eI, OI.radius * TI, OI.radius * QI * eI), gI.addToRef(OI._computationVector, OI._newPosition), OI._position.VV(OI._newPosition);
              let MI = OI.upVector;
              OI.allowUpsideDown && OI.beta < 0 && (MI = MI.clone(), MI = MI.gq()), OI._computeViewMatrix(OI._position, gI, MI), OI._viewMatrix.addAtIndex(12, OI.targetScreenOffset.x), OI._viewMatrix.addAtIndex(13, OI.targetScreenOffset.y), OI._collisionTriggered = !1
            }, this.ZA = eI.n.Zero(), gI && this.setTarget(gI), this.alpha = RI, this.beta = sI, this.radius = QI, this.getViewMatrix(), this.inputs = new CI(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new VI(this.rU(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.ZA = new eI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = eI.j.Zero()
          }
          _updateCache(II) {
            II || super._updateCache(), this._cache.ZA.VV(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.VV(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const II = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? II.addToRef(this._targetBoundingCenter, this.ZA) : this.ZA.VV(II)
            }
            const II = this._getLockedTargetPosition();
            return II || this.ZA
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > cI.c && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              TI = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != TI ? this._currentInterpolationFactor = TI : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = DI(II, this._goalAlpha), this._goalBeta = DI(RI, this._goalBeta), this._goalRadius = DI(sI, this._goalRadius), this._goalTarget.set(DI(WI.x, this._goalTarget.x), DI(WI.y, this._goalTarget.y), DI(WI.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(DI(QI.x, this._goalTargetScreenOffset.x), DI(QI.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, gI.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, gI.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, gI.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, gI.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.ZA.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(II, RI) {
            let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const QI = arguments;
            RI = xI.j.BackCompatCameraNoPreventDefault(QI), this._useCtrlForPanning = sI, this._panningMouseButton = WI, "boolean" === typeof QI[0] && (QI.length > 1 && (this._useCtrlForPanning = QI[1]), QI.length > 2 && (this._panningMouseButton = QI[2])), this.inputs.attachElement(RI), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(II, RI, sI) {
            const WI = this.invertRotation ? -1 : 1;
            let QI = II * this._calculateHandednessMultiplier();
            this.beta < 0 && (QI *= -1), this.alpha += QI * WI, this.beta += RI * WI, this.radius -= sI
          }
          _applyPanDelta(II, RI) {
            const sI = eI.i.VJ[0].GsI(II, RI, RI);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), sI.multiplyInPlace(this.panningAxis), eI.n.TransformNormalToRef(sI, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const II = this.upVector,
                RI = eI.n.CrossToRef(this._transformedDirection, II, this._transformedDirection);
              eI.n.CrossToRef(II, RI, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.ZA);
                eI.n.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.ZA.VV(this._transformedDirection)
              } else {
                if (this.parent) {
                  const II = eI.i.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(II), II.transposeToRef(II), eI.n.TransformCoordinatesToRef(this._transformedDirection, II, this._transformedDirection)
                }
                this.ZA.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let II = !1;
            this.movement.computeCurrentFrameDeltas();
            const RI = this.movement.rotationDeltaCurrentFrame,
              sI = this.movement.zoomDeltaCurrentFrame,
              WI = this.movement.panDeltaCurrentFrame;
            if (0 === RI.x && 0 === RI.y && 0 === sI && 0 === WI.x && 0 === WI.y || (II = !0, 0 === RI.x && 0 === RI.y && 0 === sI || this._applyRotationAndZoomDelta(RI.x, RI.y, sI), 0 === WI.x && 0 === WI.y || this._applyPanDelta(WI.x, WI.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), II = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const RI = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < RI && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < RI && (this.inertialPanningY = 0), II = !0
            }
            if (II) this.stopInterpolation();
            else if (this._isInterpolating) {
              let II = !1;
              const RI = this._scene.iJ().getDeltaTime() / 1e3,
                sI = 1 - Math.pow(2, -RI / this._currentInterpolationFactor),
                WI = DI(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const RI = eI.i.VJ[0].set(DI(this._goalTarget.x, this.ZA.x), DI(this._goalTarget.y, this.ZA.y), DI(this._goalTarget.z, this.ZA.z));
                eI.n.LerpToRef(this.target, RI, sI, this.ZA), 10 * eI.n.Distance(this.target, RI) / WI < cI.c ? (this._goalTarget.set(NaN, NaN, NaN), this.target.VV(RI), this.setTarget(this.target, !1, !0, !0)) : II = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const RI = eI.d.RotationAlphaBetaGammaToRef(DI(this._goalAlpha, this.alpha), DI(this._goalBeta, this.beta), 0, eI.i.Quaternion[0]),
                  WI = eI.d.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, eI.i.Quaternion[1]),
                  QI = eI.d.SlerpToRef(WI, RI, sI, eI.i.Quaternion[2]);
                QI.normalize();
                const TI = QI.toAlphaBetaGammaToRef(eI.i.VJ[0]);
                if (this.alpha = TI.x, this.beta = TI.y, QI.isApprox(RI, cI.c / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const II = RI.toAlphaBetaGammaToRef(eI.i.VJ[0]);
                  this.alpha = II.x, this.beta = II.y
                } else II = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (WI - this.radius) * sI, Math.abs(WI / this.radius - 1) < cI.c ? (this._goalRadius = NaN, this.radius = WI) : II = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const RI = eI.i.Vector2[0].set(DI(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), DI(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                eI.j.LerpToRef(this.targetScreenOffset, RI, sI, this.targetScreenOffset), eI.j.Distance(this.targetScreenOffset, RI) < cI.c ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.VV(RI)) : II = !0
              }
              this._isInterpolating = II
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || eI.n.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const II = this.alpha;
            var RI, sI;
            this.alpha = function(II) {
              let RI = Math.PI / 2;
              return 0 === II.x && 0 === II.z || (RI = Math.acos(II.x / Math.sqrt(Math.pow(II.x, 2) + Math.pow(II.z, 2)))), II.z < 0 && (RI = 2 * Math.PI - RI), RI
            }(this._computationVector), this.beta = (RI = this._computationVector.y, sI = this.radius, Math.acos(RI / sI));
            const WI = Math.round((II - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * WI * Math.PI, this._checkLimits()
          }
          setPosition(II) {
            this._position.equals(II) || (this._position.VV(II), this.rebuildAnglesAndRadius())
          }
          setTarget(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (WI = this.overrideCloneAlphaBetaRadius ?? WI, II.computeWorldMatrix) RI && II.kN ? this._targetBoundingCenter = II.kN().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, II.computeWorldMatrix(), this._targetHost = II, this.ZA = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const RI = II,
                WI = this._getTargetPosition();
              if (WI && !sI && WI.equals(RI)) return;
              this._targetHost = null, this.ZA = RI, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            WI || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const II = Math.cos(this.alpha),
              RI = Math.sin(this.alpha),
              sI = Math.cos(this.beta);
            let WI = Math.sin(this.beta);
            0 === WI && (WI = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const QI = this._getTargetPosition();
            if (this._computationVector.GsI(this.radius * II * WI, this.radius * sI, this.radius * RI * WI), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || eI.n.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), QI.addToRef(this._computationVector, this._newPosition), this.rU().collisionsEnabled && this.checkCollisions) {
              const II = this.rU().collisionCoordinator;
              this._collider || (this._collider = II.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, II.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.VV(this._newPosition);
              let II = this.upVector;
              this.allowUpsideDown && WI < 0 && (II = II.gq()), this._computeViewMatrix(this._position, QI, II), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.VV(QI), this._viewMatrix
          }
          zoomOn(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            II = II || this.rU().meshes;
            const sI = OI.d.MinMax(II);
            let WI = this._calculateLowerRadiusFromModelBoundingSphere(sI.min, sI.max);
            if (WI = Math.max(Math.min(WI, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = WI * this.zoomOnFactor, this.mode === EI.d.ORTHOGRAPHIC_CAMERA) {
              const II = this.rU().iJ().getAspectRatio(this),
                RI = WI * this.zoomOnFactor / 2;
              this.orthoLeft = -RI * II, this.orthoRight = RI * II, this.orthoBottom = -RI, this.orthoTop = RI
            }
            this.focusOn({
              min: sI.min,
              max: sI.max,
              distance: WI
            }, RI)
          }
          focusOn(II) {
            let RI, sI, WI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === II.min) {
              const WI = II || this.rU().meshes;
              RI = OI.d.MinMax(WI), sI = eI.n.Distance(RI.min, RI.max)
            } else {
              RI = II, sI = II.distance
            }
            this.ZA = OI.d.Center(RI), WI || (this.maxZ = 2 * sI)
          }
          createRigCamera(RI, sI) {
            let WI = 0;
            switch (this.cameraRigMode) {
              case EI.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case EI.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case EI.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case EI.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case EI.d.RIG_MODE_VR:
                WI = this._cameraRigParams.stereoHalfAngle * (0 === sI ? 1 : -1);
                break;
              case EI.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                WI = this._cameraRigParams.stereoHalfAngle * (0 === sI ? -1 : 1)
            }
            const QI = new II(RI, this.alpha + WI, this.beta, this.radius, this.ZA, this.rU());
            return QI._cameraRigParams = {}, QI.isRigCamera = !0, QI.rigParent = this, QI.upVector = this.upVector, QI.mode = this.mode, QI.orthoLeft = this.orthoLeft, QI.orthoRight = this.orthoRight, QI.orthoBottom = this.orthoBottom, QI.orthoTop = this.orthoTop, QI
          }
          _updateRigCameras() {
            const II = this._rigCameras[0],
              RI = this._rigCameras[1];
            switch (II.beta = RI.beta = this.beta, this.cameraRigMode) {
              case EI.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case EI.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case EI.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case EI.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case EI.d.RIG_MODE_VR:
                II.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, RI.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case EI.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                II.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, RI.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(II, RI) {
            let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const WI = eI.n.Distance(II, RI),
              QI = this.rU().iJ().getAspectRatio(this),
              TI = Math.tan(this.fov / 2),
              gI = TI * QI,
              MI = .5 * WI * sI,
              OI = MI * Math.sqrt(1 + 1 / (gI * gI)),
              lI = MI * Math.sqrt(1 + 1 / (TI * TI));
            return Math.max(OI, lI)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(uI[Symbol.metadata] ?? null) : void 0;
          RI = [(0, QI.D)()], sI = [(0, QI.D)()], MI = [(0, QI.D)()], lI = [(0, QI.D)()], AI = [(0, QI.z)("target")], JI = [(0, QI.q)("targetHost")], qI = [(0, QI.D)()], bI = [(0, QI.D)()], SI = [(0, QI.D)()], HI = [(0, QI.D)()], pI = [(0, QI.D)()], vI = [(0, QI.D)()], KI = [(0, QI.D)()], rI = [(0, QI.D)()], dI = [(0, QI.D)()], jI = [(0, QI.D)()], nI = [(0, QI.D)()], ZI = [(0, QI.D)()], LI = [(0, QI.D)()], FI = [(0, QI.D)()], iI = [(0, QI.z)()], mI = [(0, QI.D)()], BI = [(0, QI.D)()], tI = [(0, QI.D)()], fI = [(0, QI.w)()], YI = [(0, QI.D)()], UI = [(0, QI.D)()], GI = [(0, QI.D)()], (0, WI.k)(II, null, qI, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "inertialAlphaOffset" in II,
              get: II => II.inertialAlphaOffset
            },
            metadata: TI
          }, null, NI), (0, WI.k)(II, null, bI, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "inertialBetaOffset" in II,
              get: II => II.inertialBetaOffset
            },
            metadata: TI
          }, null, NI), (0, WI.k)(II, null, SI, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "inertialRadiusOffset" in II,
              get: II => II.inertialRadiusOffset
            },
            metadata: TI
          }, null, NI), (0, WI.k)(II, null, mI, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: II => "panningInertia" in II,
              get: II => II.panningInertia
            },
            metadata: TI
          }, null, NI), (0, WI.k)(II, null, BI, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: II => "zoomToMouseLocation" in II,
              get: II => II.zoomToMouseLocation
            },
            metadata: TI
          }, null, NI), (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: II => "alpha" in II,
              get: II => II.alpha,
              set: (II, RI) => {
                II.alpha = RI
              }
            },
            metadata: TI
          }, aI, oI), (0, WI.k)(null, null, sI, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: II => "beta" in II,
              get: II => II.beta,
              set: (II, RI) => {
                II.beta = RI
              }
            },
            metadata: TI
          }, PI, yI), (0, WI.k)(null, null, MI, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: II => "radius" in II,
              get: II => II.radius,
              set: (II, RI) => {
                II.radius = RI
              }
            },
            metadata: TI
          }, hI, IR), (0, WI.k)(null, null, lI, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: II => "overrideCloneAlphaBetaRadius" in II,
              get: II => II.overrideCloneAlphaBetaRadius,
              set: (II, RI) => {
                II.overrideCloneAlphaBetaRadius = RI
              }
            },
            metadata: TI
          }, RR, sR), (0, WI.k)(null, null, AI, {
            kind: "field",
            name: "ZA",
            static: !1,
            private: !1,
            access: {
              has: II => "ZA" in II,
              get: II => II.ZA,
              set: (II, RI) => {
                II.ZA = RI
              }
            },
            metadata: TI
          }, WR, QR), (0, WI.k)(null, null, JI, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: II => "_targetHost" in II,
              get: II => II._targetHost,
              set: (II, RI) => {
                II._targetHost = RI
              }
            },
            metadata: TI
          }, TR, eR), (0, WI.k)(null, null, HI, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "lowerAlphaLimit" in II,
              get: II => II.lowerAlphaLimit,
              set: (II, RI) => {
                II.lowerAlphaLimit = RI
              }
            },
            metadata: TI
          }, gR, MR), (0, WI.k)(null, null, pI, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "upperAlphaLimit" in II,
              get: II => II.upperAlphaLimit,
              set: (II, RI) => {
                II.upperAlphaLimit = RI
              }
            },
            metadata: TI
          }, OR, lR), (0, WI.k)(null, null, vI, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "lowerBetaLimit" in II,
              get: II => II.lowerBetaLimit,
              set: (II, RI) => {
                II.lowerBetaLimit = RI
              }
            },
            metadata: TI
          }, AR, cR), (0, WI.k)(null, null, KI, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "upperBetaLimit" in II,
              get: II => II.upperBetaLimit,
              set: (II, RI) => {
                II.upperBetaLimit = RI
              }
            },
            metadata: TI
          }, zR, JR), (0, WI.k)(null, null, rI, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "lowerRadiusLimit" in II,
              get: II => II.lowerRadiusLimit,
              set: (II, RI) => {
                II.lowerRadiusLimit = RI
              }
            },
            metadata: TI
          }, qR, XR), (0, WI.k)(null, null, dI, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "upperRadiusLimit" in II,
              get: II => II.upperRadiusLimit,
              set: (II, RI) => {
                II.upperRadiusLimit = RI
              }
            },
            metadata: TI
          }, wR, ER), (0, WI.k)(null, null, jI, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "lowerTargetYLimit" in II,
              get: II => II.lowerTargetYLimit,
              set: (II, RI) => {
                II.lowerTargetYLimit = RI
              }
            },
            metadata: TI
          }, kR, bR), (0, WI.k)(null, null, nI, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: II => "inertialPanningX" in II,
              get: II => II.inertialPanningX,
              set: (II, RI) => {
                II.inertialPanningX = RI
              }
            },
            metadata: TI
          }, xR, SR), (0, WI.k)(null, null, ZI, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: II => "inertialPanningY" in II,
              get: II => II.inertialPanningY,
              set: (II, RI) => {
                II.inertialPanningY = RI
              }
            },
            metadata: TI
          }, HR, pR), (0, WI.k)(null, null, LI, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: II => "pinchToPanMaxDistance" in II,
              get: II => II.pinchToPanMaxDistance,
              set: (II, RI) => {
                II.pinchToPanMaxDistance = RI
              }
            },
            metadata: TI
          }, vR, KR), (0, WI.k)(null, null, FI, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "panningDistanceLimit" in II,
              get: II => II.panningDistanceLimit,
              set: (II, RI) => {
                II.panningDistanceLimit = RI
              }
            },
            metadata: TI
          }, rR, dR), (0, WI.k)(null, null, iI, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: II => "panningOriginTarget" in II,
              get: II => II.panningOriginTarget,
              set: (II, RI) => {
                II.panningOriginTarget = RI
              }
            },
            metadata: TI
          }, jR, nR), (0, WI.k)(null, null, tI, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: II => "zoomOnFactor" in II,
              get: II => II.zoomOnFactor,
              set: (II, RI) => {
                II.zoomOnFactor = RI
              }
            },
            metadata: TI
          }, ZR, LR), (0, WI.k)(null, null, fI, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "targetScreenOffset" in II,
              get: II => II.targetScreenOffset,
              set: (II, RI) => {
                II.targetScreenOffset = RI
              }
            },
            metadata: TI
          }, CR, FR), (0, WI.k)(null, null, YI, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: II => "allowUpsideDown" in II,
              get: II => II.allowUpsideDown,
              set: (II, RI) => {
                II.allowUpsideDown = RI
              }
            },
            metadata: TI
          }, iR, mR), (0, WI.k)(null, null, UI, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: II => "useInputToRestoreState" in II,
              get: II => II.useInputToRestoreState,
              set: (II, RI) => {
                II.useInputToRestoreState = RI
              }
            },
            metadata: TI
          }, VR, DR), (0, WI.k)(null, null, GI, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: II => "restoreStateInterpolationFactor" in II,
              get: II => II.restoreStateInterpolationFactor,
              set: (II, RI) => {
                II.restoreStateInterpolationFactor = RI
              }
            },
            metadata: TI
          }, BR, tR), TI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: TI
          })
        })(), II
      })(),
      tI = !1;
    tI || (tI = !0, MI.d.AddNodeConstructor("ArcRotateCamera", ((II, RI) => () => new BI(II, 0, 0, 1, eI.n.Zero(), RI))), (0, FI.e)("BABYLON.ArcRotateCamera", BI))
  },
  43887: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI.c
    });
    var WI = sI(43892);
    (0, WI.g)()
  },
  43892: (II, RI, sI) => {
    sI.d(RI, {
      c: () => lI,
      g: () => cI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(40244),
      eI = sI(40354),
      gI = sI(43897),
      MI = sI(43859),
      OI = sI(40277);
    let lI = (() => {
        var II;
        let RI, sI, MI = gI.d,
          OI = [],
          lI = [],
          AI = [],
          cI = [];
        return II = class extends MI {
          constructor(II, RI, sI, QI) {
            super(II, sI, QI), this.groundColor = (0, WI.l)(this, OI, new eI.e(0, 0, 0)), this.direction = ((0, WI.l)(this, lI), (0, WI.l)(this, AI, void 0)), (0, WI.l)(this, cI), this.direction = RI || TI.n.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(II) {
            return this.direction = TI.n.Normalize(II.subtract(TI.n.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(II, RI) {
            const sI = TI.n.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", sI.x, sI.y, sI.z, 0, RI), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), RI), this
          }
          transferToNodeMaterialEffect(II, RI) {
            const sI = TI.n.Normalize(this.direction);
            return II.setFloat3(RI, sI.x, sI.y, sI.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = TI.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return gI.d.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(II, RI) {
            II["HEMILIGHT" + RI] = !0
          }
        }, (() => {
          const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(MI[Symbol.metadata] ?? null) : void 0;
          RI = [(0, QI.h)()], sI = [(0, QI.z)()], (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: II => "groundColor" in II,
              get: II => II.groundColor,
              set: (II, RI) => {
                II.groundColor = RI
              }
            },
            metadata: TI
          }, OI, lI), (0, WI.k)(null, null, sI, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: II => "direction" in II,
              get: II => II.direction,
              set: (II, RI) => {
                II.direction = RI
              }
            },
            metadata: TI
          }, AI, cI), TI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: TI
          })
        })(), II
      })(),
      AI = !1;

    function cI() {
      AI || (AI = !0, MI.d.AddNodeConstructor("Light_Type_3", ((II, RI) => () => new lI(II, TI.n.Zero(), RI))), (0, OI.e)("BABYLON.HemisphericLight", lI))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);