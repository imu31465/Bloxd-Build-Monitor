export const id = 296;
export const ids = [296];
export const modules = {
  43053: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => KJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(38612),
      WJ = cJ(38579),
      PJ = cJ(38615),
      xJ = cJ(42162),
      FJ = cJ(42366),
      iJ = cJ(42123),
      hJ = cJ(41866),
      SJ = cJ(38584);
    class RJ {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(JJ) {
        this._zoomStopsAnimation = JJ
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(JJ) {
        this._idleRotationSpeed = JJ
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(JJ) {
        this._idleRotationWaitTime = JJ
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(JJ) {
        this._idleRotationSpinupTime = JJ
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
      attach(JJ) {
        this._attachedCamera = JJ;
        const ZJ = this._attachedCamera.rM();
        this._onPrePointerObservableObserver = ZJ.onPrePointerObservable.add((JJ => {
          JJ.type !== iJ.c.POINTERDOWN ? JJ.type === iJ.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = JJ.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const JJ = hJ.b.Now;
          let ZJ = 0;
          null != this._lastFrameTime && (ZJ = JJ - this._lastFrameTime), this._lastFrameTime = JJ, this._applyUserInteraction();
          const cJ = JJ - this._lastInteractionTime - this._idleRotationWaitTime,
            eJ = Math.max(Math.min(cJ / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * eJ, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (ZJ / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const JJ = this._attachedCamera.rM();
        this._onPrePointerObservableObserver && JJ.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(JJ) {
        this._lastInteractionTime = JJ ?? hJ.b.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < SJ.b
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let JJ = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (JJ = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? JJ : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = hJ.b.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    cJ(43058);
    class CJ {
      constructor() {
        this._easingMode = CJ.EASINGMODE_EASEIN
      }
      setEasingMode(JJ) {
        const ZJ = Math.min(Math.max(JJ, 0), 2);
        this._easingMode = ZJ
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(JJ) {
        throw new Error("You must implement this method")
      }
      ease(JJ) {
        switch (this._easingMode) {
          case CJ.EASINGMODE_EASEIN:
            return this.easeInCore(JJ);
          case CJ.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - JJ)
        }
        return JJ >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - JJ))) + .5 : .5 * this.easeInCore(2 * JJ)
      }
    }
    CJ.EASINGMODE_EASEIN = 0, CJ.EASINGMODE_EASEOUT = 1, CJ.EASINGMODE_EASEINOUT = 2;
    var tJ = cJ(43060);
    class gJ {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(JJ) {
        if (this._autoTransitionRange === JJ) return;
        this._autoTransitionRange = JJ;
        const ZJ = this._attachedCamera;
        ZJ && (JJ ? this._onMeshTargetChangedObserver = ZJ.onMeshTargetChangedObservable.add((JJ => {
          if (JJ && (JJ.computeWorldMatrix(!0), JJ.TY)) {
            const ZJ = JJ.TY().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * ZJ, this.upperRadiusTransitionRange = .05 * ZJ
          }
        })) : this._onMeshTargetChangedObserver && ZJ.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(JJ) {
        this._attachedCamera = JJ, this._onAfterCheckInputsObserver = JJ.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(JJ) {
        return !!this._attachedCamera && (this._attachedCamera.radius === JJ && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(JJ) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (gJ.EasingFunction.setEasingMode(gJ.EasingMode), this._radiusBounceTransition = tJ.b.CreateAnimation("radius", tJ.b.ANIMATIONTYPE_FLOAT, 60, gJ.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const ZJ = tJ.b.TransitionTo("radius", this._attachedCamera.radius + JJ, this._attachedCamera, this._attachedCamera.rM(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        ZJ && this._animatables.push(ZJ)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    gJ.EasingFunction = new class extends CJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = JJ
      }
      easeInCore(JJ) {
        const ZJ = Math.max(0, this.amplitude);
        return Math.pow(JJ, 3) - JJ * ZJ * Math.sin(3.141592653589793 * JJ)
      }
    }(.3), gJ.EasingMode = CJ.EASINGMODE_EASEOUT;
    class pJ {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new nJ.e, this._mode = pJ.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(JJ) {
        this._mode = JJ
      }
      get mode() {
        return this._mode
      }
      set radiusScale(JJ) {
        this._radiusScale = JJ
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(JJ) {
        this._positionScale = JJ
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(JJ) {
        this._defaultElevation = JJ
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(JJ) {
        this._elevationReturnTime = JJ
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(JJ) {
        this._elevationReturnWaitTime = JJ
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(JJ) {
        this._zoomStopsAnimation = JJ
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(JJ) {
        this._framingTime = JJ
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(JJ) {
        this._attachedCamera = JJ;
        const ZJ = this._attachedCamera.rM();
        pJ.EasingFunction.setEasingMode(pJ.EasingMode), this._onPrePointerObservableObserver = ZJ.onPrePointerObservable.add((JJ => {
          JJ.type !== iJ.c.POINTERDOWN ? JJ.type === iJ.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = JJ.onMeshTargetChangedObservable.add((JJ => {
          JJ && JJ.TY && this.zoomOnMesh(JJ, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = JJ.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const JJ = this._attachedCamera.rM();
        this._onPrePointerObservableObserver && JJ.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        JJ.computeWorldMatrix(!0);
        const eJ = JJ.TY().boundingBox;
        this.zoomOnBoundingInfo(eJ.minimumWorld, eJ.maximumWorld, ZJ, cJ)
      }
      zoomOnMeshHierarchy(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        JJ.computeWorldMatrix(!0);
        const eJ = JJ.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(eJ.min, eJ.max, ZJ, cJ)
      }
      zoomOnMeshesHierarchy(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const eJ = new WJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          sJ = new WJ.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let nJ = 0; nJ < JJ.length; nJ++) {
          const ZJ = JJ[nJ].getHierarchyBoundingVectors(!0);
          WJ.o.CheckExtends(ZJ.min, eJ, sJ), WJ.o.CheckExtends(ZJ.max, eJ, sJ)
        }
        this.zoomOnBoundingInfo(eJ, sJ, ZJ, cJ)
      }
      zoomOnBoundingInfo(JJ, ZJ) {
        let cJ, eJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const nJ = JJ.y,
          PJ = nJ + (ZJ.y - nJ) * this._positionScale,
          xJ = ZJ.subtract(JJ).scale(.5);
        if (!isFinite(PJ)) return !1;
        if (eJ) cJ = new WJ.o(0, PJ, 0);
        else {
          const ZJ = JJ.add(xJ);
          cJ = new WJ.o(ZJ.x, PJ, ZJ.z)
        }
        this._vectorTransition || (this._vectorTransition = tJ.b.CreateAnimation("target", tJ.b.ANIMATIONTYPE_VECTOR3, 60, pJ.EasingFunction)), this._betaIsAnimating = !0;
        let FJ = tJ.b.TransitionTo("target", cJ, this._attachedCamera, this._attachedCamera.rM(), 60, this._vectorTransition, this._framingTime);
        FJ && this._animatables.push(FJ);
        let iJ = 0;
        if (this._mode === pJ.FitFrustumSidesMode) {
          const cJ = this._calculateLowerRadiusFromModelBoundingSphere(JJ, ZJ);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = xJ.length() + this._attachedCamera.minZ), iJ = cJ
        } else this._mode === pJ.IgnoreBoundsSizeMode && (iJ = this._calculateLowerRadiusFromModelBoundingSphere(JJ, ZJ), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const cJ = ZJ.subtract(JJ).length();
          this._attachedCamera.panningSensibility = 5e3 / cJ, this._attachedCamera.wheelPrecision = 100 / iJ
        }
        return this._radiusTransition || (this._radiusTransition = tJ.b.CreateAnimation("radius", tJ.b.ANIMATIONTYPE_FLOAT, 60, pJ.EasingFunction)), FJ = tJ.b.TransitionTo("radius", iJ, this._attachedCamera, this._attachedCamera.rM(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), sJ && sJ(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), FJ && this._animatables.push(FJ), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(JJ, ZJ) {
        const cJ = this._attachedCamera;
        if (!cJ) return 0;
        let eJ = cJ._calculateLowerRadiusFromModelBoundingSphere(JJ, ZJ, this._radiusScale);
        return cJ.lowerRadiusLimit && this._mode === pJ.IgnoreBoundsSizeMode && (eJ = eJ < cJ.lowerRadiusLimit ? cJ.lowerRadiusLimit : eJ), cJ.upperRadiusLimit && (eJ = eJ > cJ.upperRadiusLimit ? cJ.upperRadiusLimit : eJ), eJ
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const JJ = hJ.b.Now - this._lastInteractionTime,
          ZJ = .5 * Math.PI - this._defaultElevation,
          cJ = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > cJ && JJ >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = tJ.b.CreateAnimation("beta", tJ.b.ANIMATIONTYPE_FLOAT, 60, pJ.EasingFunction));
          const JJ = tJ.b.TransitionTo("beta", ZJ, this._attachedCamera, this._attachedCamera.rM(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          JJ && this._animatables.push(JJ)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = hJ.b.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    pJ.EasingFunction = new class extends CJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = JJ
      }
      easeInCore(JJ) {
        return this.exponent <= 0 ? JJ : (Math.exp(this.exponent * JJ) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, pJ.EasingMode = CJ.EASINGMODE_EASEINOUT, pJ.IgnoreBoundsSizeMode = 0, pJ.FitFrustumSidesMode = 1;
    var qJ = cJ(42159),
      jJ = cJ(42157),
      IJ = cJ(42195),
      wJ = cJ(42042);
    let LJ = (() => {
        var JJ;
        let ZJ, cJ = [],
          nJ = [];
        return JJ = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, eJ.i)(this, cJ, [0, 1, 2]), this._pointerInput = (0, eJ.i)(this, nJ)
          }
          attachControl(JJ) {
            JJ = wJ.h.BackCompatCameraNoPreventDefault(arguments);
            const ZJ = this.camera.TC(),
              cJ = ZJ.getInputElement();
            let eJ = 0,
              sJ = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = nJ => {
              const WJ = nJ.event,
                PJ = "touch" === WJ.pointerType;
              if (nJ.type !== iJ.c.POINTERMOVE && -1 === this.buttons.indexOf(WJ.button)) return;
              const xJ = WJ.target;
              if (this._altKey = WJ.altKey, this._ctrlKey = WJ.ctrlKey, this._metaKey = WJ.metaKey, this._shiftKey = WJ.shiftKey, this._buttonsPressed = WJ.buttons, ZJ.isPointerLock) {
                const JJ = WJ.movementX,
                  ZJ = WJ.movementY;
                this.onTouch(null, JJ, ZJ), this._pointA = null, this._pointB = null
              } else {
                if (nJ.type !== iJ.c.POINTERDOWN && nJ.type !== iJ.c.POINTERDOUBLETAP && PJ && this._pointA?.pointerId !== WJ.pointerId && this._pointB?.pointerId !== WJ.pointerId) return;
                if (nJ.type !== iJ.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !PJ)
                  if (nJ.type === iJ.c.POINTERDOUBLETAP) this.onDoubleTap(WJ.pointerType, WJ);
                  else if (nJ.type !== iJ.c.POINTERUP || this._currentMousePointerIdDown !== WJ.pointerId && !PJ) {
                  if (nJ.type === iJ.c.POINTERMOVE)
                    if (JJ || WJ.preventDefault(), this._pointA && null === this._pointB) {
                      const JJ = WJ.clientX - this._pointA.x,
                        ZJ = WJ.clientY - this._pointA.y;
                      this._pointA.x = WJ.clientX, this._pointA.y = WJ.clientY, this.onTouch(this._pointA, JJ, ZJ)
                    } else if (this._pointA && this._pointB) {
                    const JJ = this._pointA.pointerId === WJ.pointerId ? this._pointA : this._pointB;
                    JJ.x = WJ.clientX, JJ.y = WJ.clientY;
                    const ZJ = this._pointA.x - this._pointB.x,
                      cJ = this._pointA.y - this._pointB.y,
                      PJ = ZJ * ZJ + cJ * cJ,
                      xJ = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: WJ.pointerId,
                        type: nJ.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, eJ, PJ, sJ, xJ), sJ = xJ, eJ = PJ
                  }
                } else {
                  try {
                    xJ?.releasePointerCapture(WJ.pointerId)
                  } catch (FJ) {}
                  PJ || (this._pointB = null), ZJ._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == WJ.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == WJ.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== eJ || sJ) && (this.onMultiTouch(this._pointA, this._pointB, eJ, 0, sJ, null), eJ = 0, sJ = null), this._currentMousePointerIdDown = -1, this.onButtonUp(WJ), JJ || WJ.preventDefault()
                } else {
                  try {
                    xJ?.setPointerCapture(WJ.pointerId)
                  } catch (FJ) {}
                  if (null === this._pointA) this._pointA = {
                    x: WJ.clientX,
                    y: WJ.clientY,
                    pointerId: WJ.pointerId,
                    type: WJ.pointerType,
                    button: WJ.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: WJ.clientX,
                      y: WJ.clientY,
                      pointerId: WJ.pointerId,
                      type: WJ.pointerType,
                      button: WJ.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || PJ || (this._currentMousePointerIdDown = WJ.pointerId), this.onButtonDown(WJ), JJ || (WJ.preventDefault(), cJ && cJ.focus())
                }
              }
            }, this._observer = this.camera.rM()._inputManager._addCameraPointerObserver(this._pointerInput, iJ.c.POINTERDOWN | iJ.c.POINTERUP | iJ.c.POINTERMOVE | iJ.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, eJ = 0, sJ = null, this.onLostFocus()
            }, this._contextMenuBind = JJ => this.onContextMenu(JJ), cJ && cJ.addEventListener("contextmenu", this._contextMenuBind, !1);
            const nJ = this.camera.rM().TC().getHostWindow();
            nJ && wJ.h.RegisterTopRootEvents(nJ, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const JJ = this.camera.rM().TC().getHostWindow();
              JJ && wJ.h.UnregisterTopRootEvents(JJ, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.rM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const JJ = this.camera.rM().TC().getInputElement();
                JJ && JJ.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(JJ, ZJ) {}
          onTouch(JJ, ZJ, cJ) {}
          onMultiTouch(JJ, ZJ, cJ, eJ, sJ, nJ) {}
          onContextMenu(JJ) {
            JJ.preventDefault()
          }
          onButtonDown(JJ) {}
          onButtonUp(JJ) {}
          onLostFocus() {}
        }, (() => {
          const WJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ZJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: JJ => "buttons" in JJ,
              get: JJ => JJ.buttons,
              set: (JJ, ZJ) => {
                JJ.buttons = ZJ
              }
            },
            metadata: WJ
          }, cJ, nJ), WJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: WJ
          })
        })(), JJ
      })(),
      AJ = (() => {
        var JJ;
        let ZJ, cJ, nJ, WJ = LJ,
          PJ = [],
          xJ = [],
          FJ = [],
          iJ = [],
          hJ = [],
          SJ = [];
        return JJ = class extends WJ {
          constructor() {
            super(...arguments), this.pinchZoom = (0, eJ.i)(this, PJ, !0), this.multiTouchPanning = ((0, eJ.i)(this, xJ), (0, eJ.i)(this, FJ, !0)), this.multiTouchPanAndZoom = ((0, eJ.i)(this, iJ), (0, eJ.i)(this, hJ, !0)), this._isPinching = ((0, eJ.i)(this, SJ), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(JJ, ZJ) {}
          _computeMultiTouchPanning(JJ, ZJ) {}
          onMultiTouch(JJ, ZJ, cJ, eJ, sJ, nJ) {
            0 === cJ && null === sJ || 0 === eJ && null === nJ || (this.multiTouchPanAndZoom ? (this._computePinchZoom(cJ, eJ), this._computeMultiTouchPanning(sJ, nJ)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(cJ, eJ), this._isPinching = !0) : this._computeMultiTouchPanning(sJ, nJ)) : this.multiTouchPanning ? this._computeMultiTouchPanning(sJ, nJ) : this.pinchZoom && this._computePinchZoom(cJ, eJ))
          }
          onButtonUp(JJ) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const RJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(WJ[Symbol.metadata] ?? null) : void 0;
          ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], nJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: JJ => "pinchZoom" in JJ,
              get: JJ => JJ.pinchZoom,
              set: (JJ, ZJ) => {
                JJ.pinchZoom = ZJ
              }
            },
            metadata: RJ
          }, PJ, xJ), (0, eJ.h)(null, null, cJ, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: JJ => "multiTouchPanning" in JJ,
              get: JJ => JJ.multiTouchPanning,
              set: (JJ, ZJ) => {
                JJ.multiTouchPanning = ZJ
              }
            },
            metadata: RJ
          }, FJ, iJ), (0, eJ.h)(null, null, nJ, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: JJ => "multiTouchPanAndZoom" in JJ,
              get: JJ => JJ.multiTouchPanAndZoom,
              set: (JJ, ZJ) => {
                JJ.multiTouchPanAndZoom = ZJ
              }
            },
            metadata: RJ
          }, hJ, SJ), RJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: RJ
          })
        })(), JJ
      })(),
      bJ = (() => {
        var JJ;
        let ZJ, cJ, nJ, WJ, PJ, xJ, FJ, iJ = AJ,
          hJ = [],
          SJ = [],
          RJ = [],
          CJ = [],
          tJ = [],
          gJ = [],
          pJ = [],
          qJ = [],
          jJ = [],
          IJ = [],
          wJ = [],
          LJ = [],
          bJ = [],
          EJ = [];
        return JJ = class extends iJ {
          constructor() {
            super(...arguments), this.buttons = (0, eJ.i)(this, hJ, [0, 1, 2]), this.angularSensibilityX = ((0, eJ.i)(this, SJ), (0, eJ.i)(this, RJ, 1e3)), this.angularSensibilityY = ((0, eJ.i)(this, CJ), (0, eJ.i)(this, tJ, 1e3)), this.pinchPrecision = ((0, eJ.i)(this, gJ), (0, eJ.i)(this, pJ, 12)), this.pinchDeltaPercentage = ((0, eJ.i)(this, qJ), (0, eJ.i)(this, jJ, 0)), this.useNaturalPinchZoom = ((0, eJ.i)(this, IJ), (0, eJ.i)(this, wJ, !1)), this.panningSensibility = ((0, eJ.i)(this, LJ), (0, eJ.i)(this, bJ, 1e3)), this.pinchInwards = ((0, eJ.i)(this, EJ), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(JJ, ZJ) {
            if (JJ && ZJ) {
              const cJ = ZJ.x - JJ.x,
                eJ = ZJ.y - JJ.y,
                sJ = this.camera.movement.input.getEntry("pointer", "pan"),
                nJ = sJ?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== nJ && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -cJ * nJ, this.camera.movement.panAccumulatedPixels.y += eJ * nJ)
            }
          }
          _computePinchZoom(ZJ, cJ) {
            const eJ = this.camera.radius || JJ.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = eJ * Math.sqrt(ZJ) / Math.sqrt(cJ);
            else if (this.pinchDeltaPercentage) {
              const JJ = .001 * (cJ - ZJ) * eJ * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += JJ
            } else {
              const JJ = (cJ - ZJ) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += JJ
            }
          }
          onTouch(JJ, ZJ, cJ) {
            const eJ = this._activeEntry ?? (this.camera.TC().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (eJ)
              if ("pan" === eJ.interaction) {
                const JJ = eJ.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== JJ && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -ZJ * JJ, this.camera.movement.panAccumulatedPixels.y += cJ * JJ)
              } else if ("rotate" === eJ.interaction) {
              const JJ = eJ.Km ?? eJ.sensitivity ?? 1 / this.angularSensibilityX,
                sJ = eJ.Tm ?? eJ.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -ZJ * JJ, this.camera.movement.rotationAccumulatedPixels.y += -cJ * sJ
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(JJ, ZJ, cJ, eJ, sJ, nJ) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(eJ) - Math.sqrt(cJ)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(JJ, ZJ, cJ, eJ, sJ, nJ)
          }
          onButtonDown(JJ) {
            this._pointerConditions.button = JJ.button, this._pointerModifiers.ctrl = JJ.ctrlKey, this._pointerModifiers.alt = JJ.altKey, this._pointerModifiers.shift = JJ.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(JJ)
          }
          onButtonUp(JJ) {
            this._activeEntry = null, super.onButtonUp(JJ)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const AJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(iJ[Symbol.metadata] ?? null) : void 0;
          ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], nJ = [(0, sJ.I)()], WJ = [(0, sJ.I)()], PJ = [(0, sJ.I)()], xJ = [(0, sJ.I)()], FJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: JJ => "buttons" in JJ,
              get: JJ => JJ.buttons,
              set: (JJ, ZJ) => {
                JJ.buttons = ZJ
              }
            },
            metadata: AJ
          }, hJ, SJ), (0, eJ.h)(null, null, cJ, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: JJ => "angularSensibilityX" in JJ,
              get: JJ => JJ.angularSensibilityX,
              set: (JJ, ZJ) => {
                JJ.angularSensibilityX = ZJ
              }
            },
            metadata: AJ
          }, RJ, CJ), (0, eJ.h)(null, null, nJ, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: JJ => "angularSensibilityY" in JJ,
              get: JJ => JJ.angularSensibilityY,
              set: (JJ, ZJ) => {
                JJ.angularSensibilityY = ZJ
              }
            },
            metadata: AJ
          }, tJ, gJ), (0, eJ.h)(null, null, WJ, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: JJ => "pinchPrecision" in JJ,
              get: JJ => JJ.pinchPrecision,
              set: (JJ, ZJ) => {
                JJ.pinchPrecision = ZJ
              }
            },
            metadata: AJ
          }, pJ, qJ), (0, eJ.h)(null, null, PJ, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: JJ => "pinchDeltaPercentage" in JJ,
              get: JJ => JJ.pinchDeltaPercentage,
              set: (JJ, ZJ) => {
                JJ.pinchDeltaPercentage = ZJ
              }
            },
            metadata: AJ
          }, jJ, IJ), (0, eJ.h)(null, null, xJ, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useNaturalPinchZoom" in JJ,
              get: JJ => JJ.useNaturalPinchZoom,
              set: (JJ, ZJ) => {
                JJ.useNaturalPinchZoom = ZJ
              }
            },
            metadata: AJ
          }, wJ, LJ), (0, eJ.h)(null, null, FJ, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: JJ => "panningSensibility" in JJ,
              get: JJ => JJ.panningSensibility,
              set: (JJ, ZJ) => {
                JJ.panningSensibility = ZJ
              }
            },
            metadata: AJ
          }, bJ, EJ), AJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AJ
          })
        })(), JJ.MinimumRadiusForPinch = .001, JJ
      })();
    IJ.d.ArcRotateCameraPointersInput = bJ;
    var EJ = cJ(42131);
    let HJ = (() => {
      var JJ;
      let ZJ, cJ, nJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ = [],
        gJ = [],
        pJ = [],
        qJ = [],
        jJ = [],
        IJ = [],
        LJ = [],
        AJ = [],
        bJ = [],
        HJ = [],
        aJ = [],
        vJ = [],
        zJ = [],
        QJ = [],
        VJ = [],
        GJ = [],
        kJ = [],
        dJ = [],
        MJ = [],
        YJ = [],
        uJ = [];
      return JJ = class {
        constructor() {
          this.camera = (0, eJ.i)(this, tJ), this.keysUp = (0, eJ.i)(this, gJ, [38]), this.keysDown = ((0, eJ.i)(this, pJ), (0, eJ.i)(this, qJ, [40])), this.keysLeft = ((0, eJ.i)(this, jJ), (0, eJ.i)(this, IJ, [37])), this.keysRight = ((0, eJ.i)(this, LJ), (0, eJ.i)(this, AJ, [39])), this.keysReset = ((0, eJ.i)(this, bJ), (0, eJ.i)(this, HJ, [220])), this.keysZoomIn = ((0, eJ.i)(this, aJ), (0, eJ.i)(this, vJ, [187, 107])), this.keysZoomOut = ((0, eJ.i)(this, zJ), (0, eJ.i)(this, QJ, [189, 109])), this.panningSensibility = ((0, eJ.i)(this, VJ), (0, eJ.i)(this, GJ, 50)), this.zoomingSensibility = ((0, eJ.i)(this, kJ), (0, eJ.i)(this, dJ, 25)), this.angularSpeed = ((0, eJ.i)(this, MJ), (0, eJ.i)(this, YJ, .01)), this._useAltToZoom = ((0, eJ.i)(this, uJ), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new WJ.n, this._panDirection = new WJ.n
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(JJ) {
          this._useAltToZoom = JJ, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const JJ = this.camera.movement.input,
            ZJ = JJ.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && ZJ ? JJ.inputMap.splice(JJ.inputMap.indexOf(ZJ), 1) : this._useAltToZoom && !ZJ && JJ.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(JJ) {
          JJ = wJ.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.rM(), this._engine = this._scene.TC(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((ZJ => {
            const cJ = ZJ.event;
            if (!cJ.metaKey)
              if (ZJ.type === EJ.d.KEYDOWN) {
                if (this._ctrlPressed = cJ.ctrlKey, this._altPressed = cJ.altKey, -1 !== this.keysUp.indexOf(cJ.keyCode) || -1 !== this.keysDown.indexOf(cJ.keyCode) || -1 !== this.keysLeft.indexOf(cJ.keyCode) || -1 !== this.keysRight.indexOf(cJ.keyCode) || -1 !== this.keysReset.indexOf(cJ.keyCode) || -1 !== this.keysZoomIn.indexOf(cJ.keyCode) || -1 !== this.keysZoomOut.indexOf(cJ.keyCode)) {
                  -1 === this._keys.indexOf(cJ.keyCode) && this._keys.push(cJ.keyCode), cJ.preventDefault && (JJ || cJ.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(cJ.keyCode) || -1 !== this.keysDown.indexOf(cJ.keyCode) || -1 !== this.keysLeft.indexOf(cJ.keyCode) || -1 !== this.keysRight.indexOf(cJ.keyCode) || -1 !== this.keysReset.indexOf(cJ.keyCode) || -1 !== this.keysZoomIn.indexOf(cJ.keyCode) || -1 !== this.keysZoomOut.indexOf(cJ.keyCode)) {
              const ZJ = this._keys.indexOf(cJ.keyCode);
              ZJ >= 0 && this._keys.splice(ZJ, 1), cJ.preventDefault && (JJ || cJ.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const JJ = this.camera,
              ZJ = JJ.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const cJ = this._rotateDirection.set(0, 0),
              eJ = this._panDirection.set(0, 0);
            let sJ = 0,
              nJ = 0;
            for (let WJ = 0; WJ < this._keys.length; WJ++) {
              const PJ = this._keys[WJ];
              if (this._keyboardConditions.key = PJ, -1 === this.keysReset.indexOf(PJ)) {
                const JJ = ZJ.resolveInteraction("keyboard", this._keyboardConditions);
                if (JJ)
                  if ("pan" === JJ.interaction) nJ = Math.max(nJ, JJ.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(PJ) ? eJ.x -= 1 : -1 !== this.keysRight.indexOf(PJ) ? eJ.x += 1 : -1 !== this.keysUp.indexOf(PJ) ? eJ.y += 1 : -1 !== this.keysDown.indexOf(PJ) && (eJ.y -= 1);
                  else if ("zoom" === JJ.interaction) {
                  const cJ = JJ.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(PJ) || -1 !== this.keysZoomIn.indexOf(PJ) ? ZJ.handlers.zoom(cJ) : -1 === this.keysDown.indexOf(PJ) && -1 === this.keysZoomOut.indexOf(PJ) || ZJ.handlers.zoom(-cJ)
                } else "rotate" === JJ.interaction && (sJ = Math.max(sJ, JJ.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(PJ) ? cJ.x -= 1 : -1 !== this.keysRight.indexOf(PJ) ? cJ.x += 1 : -1 !== this.keysUp.indexOf(PJ) ? cJ.y -= 1 : -1 !== this.keysDown.indexOf(PJ) && (cJ.y += 1))
              } - 1 !== this.keysReset.indexOf(PJ) && JJ.useInputToRestoreState && JJ.restoreState()
            }
            0 === cJ.x && 0 === cJ.y || (cJ.normalize().scaleInPlace(sJ), ZJ.handlers.rotate(cJ.x, cJ.y)), 0 === eJ.x && 0 === eJ.y || (eJ.normalize().scaleInPlace(nJ), ZJ.handlers.pan(eJ.x, eJ.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const WJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], nJ = [(0, sJ.I)()], PJ = [(0, sJ.I)()], xJ = [(0, sJ.I)()], FJ = [(0, sJ.I)()], iJ = [(0, sJ.I)()], hJ = [(0, sJ.I)()], SJ = [(0, sJ.I)()], RJ = [(0, sJ.I)()], CJ = [(0, sJ.I)()], (0, eJ.h)(JJ, null, CJ, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useAltToZoom" in JJ,
            get: JJ => JJ.useAltToZoom
          },
          metadata: WJ
        }, null, tJ), (0, eJ.h)(null, null, ZJ, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysUp" in JJ,
            get: JJ => JJ.keysUp,
            set: (JJ, ZJ) => {
              JJ.keysUp = ZJ
            }
          },
          metadata: WJ
        }, gJ, pJ), (0, eJ.h)(null, null, cJ, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysDown" in JJ,
            get: JJ => JJ.keysDown,
            set: (JJ, ZJ) => {
              JJ.keysDown = ZJ
            }
          },
          metadata: WJ
        }, qJ, jJ), (0, eJ.h)(null, null, nJ, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysLeft" in JJ,
            get: JJ => JJ.keysLeft,
            set: (JJ, ZJ) => {
              JJ.keysLeft = ZJ
            }
          },
          metadata: WJ
        }, IJ, LJ), (0, eJ.h)(null, null, PJ, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysRight" in JJ,
            get: JJ => JJ.keysRight,
            set: (JJ, ZJ) => {
              JJ.keysRight = ZJ
            }
          },
          metadata: WJ
        }, AJ, bJ), (0, eJ.h)(null, null, xJ, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysReset" in JJ,
            get: JJ => JJ.keysReset,
            set: (JJ, ZJ) => {
              JJ.keysReset = ZJ
            }
          },
          metadata: WJ
        }, HJ, aJ), (0, eJ.h)(null, null, FJ, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysZoomIn" in JJ,
            get: JJ => JJ.keysZoomIn,
            set: (JJ, ZJ) => {
              JJ.keysZoomIn = ZJ
            }
          },
          metadata: WJ
        }, vJ, zJ), (0, eJ.h)(null, null, iJ, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysZoomOut" in JJ,
            get: JJ => JJ.keysZoomOut,
            set: (JJ, ZJ) => {
              JJ.keysZoomOut = ZJ
            }
          },
          metadata: WJ
        }, QJ, VJ), (0, eJ.h)(null, null, hJ, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: JJ => "panningSensibility" in JJ,
            get: JJ => JJ.panningSensibility,
            set: (JJ, ZJ) => {
              JJ.panningSensibility = ZJ
            }
          },
          metadata: WJ
        }, GJ, kJ), (0, eJ.h)(null, null, SJ, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: JJ => "zoomingSensibility" in JJ,
            get: JJ => JJ.zoomingSensibility,
            set: (JJ, ZJ) => {
              JJ.zoomingSensibility = ZJ
            }
          },
          metadata: WJ
        }, dJ, MJ), (0, eJ.h)(null, null, RJ, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: JJ => "angularSpeed" in JJ,
            get: JJ => JJ.angularSpeed,
            set: (JJ, ZJ) => {
              JJ.angularSpeed = ZJ
            }
          },
          metadata: WJ
        }, YJ, uJ), WJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: WJ
        })
      })(), JJ
    })();
    IJ.d.ArcRotateCameraKeyboardMoveInput = HJ;
    var aJ = cJ(39268),
      vJ = cJ(42139);
    let zJ = (() => {
      var JJ;
      let ZJ, cJ, nJ, xJ = [],
        FJ = [],
        hJ = [],
        RJ = [],
        CJ = [],
        tJ = [];
      return JJ = class {
        constructor() {
          this.wheelPrecision = (0, eJ.i)(this, xJ, 3), this.zoomToMouseLocation = ((0, eJ.i)(this, FJ), (0, eJ.i)(this, hJ, !1)), this.wheelDeltaPercentage = ((0, eJ.i)(this, RJ), (0, eJ.i)(this, CJ, 0)), this.customComputeDeltaFromMouseWheel = ((0, eJ.i)(this, tJ), null), this._viewOffset = new WJ.o(0, 0, 0), this._globalOffset = new WJ.o(0, 0, 0), this._inertialPanning = WJ.o.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(JJ, ZJ) {
          let cJ;
          const eJ = .01 * JJ * this.wheelDeltaPercentage * ZJ;
          return cJ = JJ > 0 ? eJ / (1 + this.wheelDeltaPercentage) : eJ * (1 + this.wheelDeltaPercentage), cJ
        }
        attachControl(JJ) {
          JJ = wJ.h.BackCompatCameraNoPreventDefault(arguments), this._wheel = ZJ => {
            if (ZJ.type !== iJ.c.POINTERWHEEL) return;
            const cJ = ZJ.event;
            let eJ;
            const sJ = cJ.deltaMode === vJ.e.DOM_DELTA_LINE ? 40 : 1,
              nJ = -cJ.deltaY * sJ;
            if (this.customComputeDeltaFromMouseWheel) eJ = this.customComputeDeltaFromMouseWheel(nJ, this, cJ);
            else if (this.wheelDeltaPercentage) {
              if (eJ = this._computeDeltaFromMouseWheelLegacyEvent(nJ, this.camera.radius), eJ > 0) {
                const JJ = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let ZJ = this.camera.radius,
                  cJ = JJ + eJ;
                for (let eJ = 0; eJ < 20 && !(ZJ <= cJ) && !(Math.abs(cJ * this.camera.inertia) < .001); eJ++) ZJ -= cJ, cJ *= this.camera.inertia;
                ZJ = (0, PJ.Clamp)(ZJ, 0, Number.MAX_VALUE), eJ = this._computeDeltaFromMouseWheelLegacyEvent(nJ, ZJ)
              }
            } else {
              const JJ = this.camera.movement.input.getEntry("wheel", "zoom");
              eJ = nJ * (JJ?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            eJ && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(eJ)) : this.camera.movement.zoomAccumulatedPixels += eJ), cJ.preventDefault && (JJ || cJ.preventDefault())
          }, this._observer = this.camera.rM()._inputManager._addCameraPointerObserver(this._wheel, iJ.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.eJJ(0)
        }
        detachControl() {
          this._observer && (this.camera.rM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const JJ = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(JJ.inertialAlphaOffset) + Math.abs(JJ.inertialBetaOffset) + Math.abs(JJ.inertialRadiusOffset)) {
            this._updateHitPlane(), JJ.target.addInPlace(this._inertialPanning), JJ.radius -= this._zoomToMouseRadiusOffset;
            const ZJ = JJ.movement.getFrameIndependentDecay(JJ.inertia);
            this._inertialPanning.scaleInPlace(ZJ), this._zoomToMouseRadiusOffset *= ZJ, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < SJ.b && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const JJ = this.camera,
            ZJ = JJ.target.subtract(JJ.position);
          this._hitPlane = aJ.c.FromPositionAndNormal(JJ.target, ZJ)
        }
        _getPosition() {
          const JJ = this.camera,
            ZJ = JJ.rM(),
            cJ = ZJ.createPickingRay(ZJ.pointerX, ZJ.pointerY, WJ.e.Identity(), JJ, !1);
          0 === JJ.targetScreenOffset.x && 0 === JJ.targetScreenOffset.y || (this._viewOffset.set(JJ.targetScreenOffset.x, JJ.targetScreenOffset.y, 0), JJ.getViewMatrix().invertToRef(JJ._cameraTransformMatrix), this._globalOffset = WJ.o.TransformNormal(this._viewOffset, JJ._cameraTransformMatrix), cJ.origin.addInPlace(this._globalOffset));
          let eJ = 0;
          return this._hitPlane && (eJ = cJ.intersectsPlane(this._hitPlane) ?? 0), cJ.origin.addInPlace(cJ.direction.scaleInPlace(eJ))
        }
        _zoomToMouse(JJ) {
          const ZJ = this.camera,
            cJ = 1 - ZJ.inertia,
            eJ = ZJ.movement.getFrameIndependentInputScale(ZJ.inertia);
          if (ZJ.lowerRadiusLimit) {
            const sJ = ZJ.lowerRadiusLimit ?? 0;
            ZJ.radius - (this._zoomToMouseRadiusOffset + JJ * eJ) / cJ < sJ && (JJ = ((ZJ.radius - sJ) * cJ - this._zoomToMouseRadiusOffset) / eJ)
          }
          if (ZJ.upperRadiusLimit) {
            const sJ = ZJ.upperRadiusLimit ?? 0;
            ZJ.radius - (this._zoomToMouseRadiusOffset + JJ * eJ) / cJ > sJ && (JJ = ((ZJ.radius - sJ) * cJ - this._zoomToMouseRadiusOffset) / eJ)
          }
          const sJ = JJ / cJ / ZJ.radius,
            nJ = this._getPosition(),
            PJ = WJ.k.Jt[6];
          nJ.subtractToRef(ZJ.target, PJ), PJ.scaleInPlace(sJ), PJ.scaleInPlace(cJ), PJ.scaleInPlace(eJ), this._inertialPanning.addInPlace(PJ), this._zoomToMouseRadiusOffset += JJ * eJ
        }
        _zeroIfClose(JJ) {
          Math.abs(JJ.x) < SJ.b && (JJ.x = 0), Math.abs(JJ.y) < SJ.b && (JJ.y = 0), Math.abs(JJ.z) < SJ.b && (JJ.z = 0)
        }
      }, (() => {
        const WJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], nJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelPrecision" in JJ,
            get: JJ => JJ.wheelPrecision,
            set: (JJ, ZJ) => {
              JJ.wheelPrecision = ZJ
            }
          },
          metadata: WJ
        }, xJ, FJ), (0, eJ.h)(null, null, cJ, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: JJ => "zoomToMouseLocation" in JJ,
            get: JJ => JJ.zoomToMouseLocation,
            set: (JJ, ZJ) => {
              JJ.zoomToMouseLocation = ZJ
            }
          },
          metadata: WJ
        }, hJ, RJ), (0, eJ.h)(null, null, nJ, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelDeltaPercentage" in JJ,
            get: JJ => JJ.wheelDeltaPercentage,
            set: (JJ, ZJ) => {
              JJ.wheelDeltaPercentage = ZJ
            }
          },
          metadata: WJ
        }, CJ, tJ), WJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: WJ
        })
      })(), JJ
    })();
    IJ.d.ArcRotateCameraMouseWheelInput = zJ;
    var QJ, VJ, GJ = cJ(41835);
    class kJ extends IJ.g {
      constructor(JJ) {
        super(JJ)
      }
      addMouseWheel() {
        return this.add(new zJ), this
      }
      addPointers() {
        return this.add(new bJ), this
      }
      addKeyboard() {
        return this.add(new HJ), this
      }
    }(QJ = kJ.prototype).addVRDeviceOrientation ?? (QJ.addVRDeviceOrientation = (0, GJ.g)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (VJ = kJ.prototype).addGamepad ?? (VJ.addGamepad = (0, GJ.g)("ArcRotateCameraInputsManager", "addGamepad"));
    var dJ = cJ(38627),
      MJ = cJ(42179),
      YJ = cJ(42188);
    class uJ extends MJ.c {
      constructor(JJ, ZJ, cJ) {
        super(JJ, ZJ, cJ), this.input = new YJ.c({
          pan: (JJ, ZJ) => {
            this.panAccumulatedPixels.x += JJ, this.panAccumulatedPixels.y += ZJ
          },
          rotate: (JJ, ZJ) => {
            this.rotationAccumulatedPixels.x += JJ, this.rotationAccumulatedPixels.y += ZJ
          },
          zoom: JJ => {
            this.zoomAccumulatedPixels += JJ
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

    function OJ(JJ, ZJ) {
      return isNaN(JJ) ? ZJ : JJ
    }
    let KJ = (() => {
        var JJ;
        let ZJ, cJ, xJ, iJ, hJ, CJ, tJ, IJ, LJ, AJ, bJ, EJ, HJ, aJ, vJ, zJ, QJ, VJ, GJ, dJ, MJ, YJ, KJ, lJ, NJ, yJ, DJ, BJ, rJ = jJ.d,
          mJ = [],
          fJ = [],
          XJ = [],
          UJ = [],
          TJ = [],
          oJ = [],
          JZ = [],
          ZZ = [],
          cZ = [],
          eZ = [],
          sZ = [],
          nZ = [],
          WZ = [],
          PZ = [],
          xZ = [],
          FZ = [],
          iZ = [],
          hZ = [],
          SZ = [],
          RZ = [],
          CZ = [],
          tZ = [],
          gZ = [],
          pZ = [],
          qZ = [],
          jZ = [],
          IZ = [],
          wZ = [],
          LZ = [],
          AZ = [],
          bZ = [],
          EZ = [],
          HZ = [],
          aZ = [],
          vZ = [],
          zZ = [],
          QZ = [],
          VZ = [],
          GZ = [],
          kZ = [],
          dZ = [],
          MZ = [],
          YZ = [],
          uZ = [],
          OZ = [],
          KZ = [],
          lZ = [];
        return JJ = class extends rJ {
          get target() {
            return this.mh
          }
          set target(JJ) {
            this.setTarget(JJ)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(JJ) {
            JJ && this.setTarget(JJ)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(JJ) {
            this.setPosition(JJ)
          }
          set upVector(JJ) {
            this._upToYMatrix || (this._yToUpMatrix = new WJ.e, this._upToYMatrix = new WJ.e, this._upVector = WJ.o.Zero()), JJ.normalize(), this._upVector.yV(JJ), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            WJ.e.RotationAlignToRef(WJ.o.UpReadOnly, this._upVector, this._yToUpMatrix), WJ.e.RotationAlignToRef(this._upVector, WJ.o.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const JJ = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(JJ) < this._rotationEpsilon ? 0 : JJ
          }
          set inertialAlphaOffset(JJ) {
            this._inertialAlphaOffset = JJ, 0 === JJ && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const JJ = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(JJ) < this._rotationEpsilon ? 0 : JJ
          }
          set inertialBetaOffset(JJ) {
            this._inertialBetaOffset = JJ, 0 === JJ && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const JJ = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(JJ) < this._rotationEpsilon ? 0 : JJ
          }
          set inertialRadiusOffset(JJ) {
            this._inertialRadiusOffset = JJ, 0 === JJ && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(JJ) {
            this._panningInertia = JJ, this.movement && (this.movement.panInertia = JJ)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(JJ) {
            this._inertia = JJ, this.movement && (this.movement.rotationInertia = JJ, this.movement.zoomInertia = JJ)
          }
          get angularSensibilityX() {
            const JJ = this.inputs.attached.pointers;
            return JJ ? JJ.angularSensibilityX : 0
          }
          set angularSensibilityX(JJ) {
            const ZJ = this.inputs.attached.pointers;
            ZJ && (ZJ.angularSensibilityX = JJ)
          }
          get angularSensibilityY() {
            const JJ = this.inputs.attached.pointers;
            return JJ ? JJ.angularSensibilityY : 0
          }
          set angularSensibilityY(JJ) {
            const ZJ = this.inputs.attached.pointers;
            ZJ && (ZJ.angularSensibilityY = JJ)
          }
          get pinchPrecision() {
            const JJ = this.inputs.attached.pointers;
            return JJ ? JJ.pinchPrecision : 0
          }
          set pinchPrecision(JJ) {
            const ZJ = this.inputs.attached.pointers;
            ZJ && (ZJ.pinchPrecision = JJ)
          }
          get pinchDeltaPercentage() {
            const JJ = this.inputs.attached.pointers;
            return JJ ? JJ.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(JJ) {
            const ZJ = this.inputs.attached.pointers;
            ZJ && (ZJ.pinchDeltaPercentage = JJ)
          }
          get useNaturalPinchZoom() {
            const JJ = this.inputs.attached.pointers;
            return !!JJ && JJ.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(JJ) {
            const ZJ = this.inputs.attached.pointers;
            ZJ && (ZJ.useNaturalPinchZoom = JJ)
          }
          get panningSensibility() {
            const JJ = this.inputs.attached.pointers;
            return JJ ? JJ.panningSensibility : 0
          }
          set panningSensibility(JJ) {
            const ZJ = this.inputs.attached.pointers;
            ZJ && (ZJ.panningSensibility = JJ)
          }
          get keysUp() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysUp : []
          }
          set keysUp(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysUp = JJ)
          }
          get keysDown() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysDown : []
          }
          set keysDown(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysDown = JJ)
          }
          get keysLeft() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysLeft : []
          }
          set keysLeft(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysLeft = JJ)
          }
          get keysRight() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysRight : []
          }
          set keysRight(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysRight = JJ)
          }
          get wheelPrecision() {
            const JJ = this.inputs.attached.mousewheel;
            return JJ ? JJ.wheelPrecision : 0
          }
          set wheelPrecision(JJ) {
            const ZJ = this.inputs.attached.mousewheel;
            ZJ && (ZJ.wheelPrecision = JJ)
          }
          get zoomToMouseLocation() {
            const JJ = this.inputs.attached.mousewheel;
            return !!JJ && JJ.zoomToMouseLocation
          }
          set zoomToMouseLocation(JJ) {
            const ZJ = this.inputs.attached.mousewheel;
            ZJ && (ZJ.zoomToMouseLocation = JJ)
          }
          get wheelDeltaPercentage() {
            const JJ = this.inputs.attached.mousewheel;
            return JJ ? JJ.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(JJ) {
            const ZJ = this.inputs.attached.mousewheel;
            ZJ && (ZJ.wheelDeltaPercentage = JJ)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(JJ) {
            this._useCtrlForPanningInternal = JJ;
            const ZJ = this.movement.input,
              cJ = ZJ.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !JJ && cJ ? ZJ.inputMap.splice(ZJ.inputMap.indexOf(cJ), 1) : JJ && !cJ && ZJ.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const eJ = ZJ.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !JJ && eJ ? ZJ.inputMap.splice(ZJ.inputMap.indexOf(eJ), 1) : JJ && !eJ && ZJ.addEntry({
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
          set _panningMouseButton(JJ) {
            this._panningMouseButtonInternal = JJ;
            const ZJ = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            ZJ && (ZJ.button = JJ)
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
          set useBouncingBehavior(JJ) {
            JJ !== this.useBouncingBehavior && (JJ ? (this._bouncingBehavior = new gJ, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(JJ) {
            JJ !== this.useFramingBehavior && (JJ ? (this._framingBehavior = new pJ, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(JJ) {
            JJ !== this.useAutoRotationBehavior && (JJ ? (this._autoRotationBehavior = new RJ, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(JJ, ZJ, cJ, sJ, PJ, xJ) {
            var FJ;
            let iJ = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(JJ, WJ.o.Zero(), xJ, iJ), FJ = this, this.alpha = ((0, eJ.i)(this, mJ), (0, eJ.i)(this, fJ, void 0)), this.beta = ((0, eJ.i)(this, XJ), (0, eJ.i)(this, UJ, void 0)), this.radius = ((0, eJ.i)(this, TJ), (0, eJ.i)(this, oJ, void 0)), this.overrideCloneAlphaBetaRadius = ((0, eJ.i)(this, JZ), (0, eJ.i)(this, ZZ, void 0)), this.mh = ((0, eJ.i)(this, cZ), (0, eJ.i)(this, eZ, void 0)), this._targetHost = ((0, eJ.i)(this, sZ), (0, eJ.i)(this, nZ, void 0)), this._upToYMatrix = (0, eJ.i)(this, WZ), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, eJ.i)(this, PZ, null), this.upperAlphaLimit = ((0, eJ.i)(this, xZ), (0, eJ.i)(this, FZ, null)), this.lowerBetaLimit = ((0, eJ.i)(this, iZ), (0, eJ.i)(this, hZ, .01)), this.upperBetaLimit = ((0, eJ.i)(this, SZ), (0, eJ.i)(this, RZ, Math.PI - .01)), this.lowerRadiusLimit = ((0, eJ.i)(this, CZ), (0, eJ.i)(this, tZ, null)), this.upperRadiusLimit = ((0, eJ.i)(this, gZ), (0, eJ.i)(this, pZ, null)), this.lowerTargetYLimit = ((0, eJ.i)(this, qZ), (0, eJ.i)(this, jZ, -1 / 0)), this.inertialPanningX = ((0, eJ.i)(this, IZ), (0, eJ.i)(this, wZ, 0)), this.inertialPanningY = ((0, eJ.i)(this, LZ), (0, eJ.i)(this, AZ, 0)), this.pinchToPanMaxDistance = ((0, eJ.i)(this, bZ), (0, eJ.i)(this, EZ, 20)), this.panningDistanceLimit = ((0, eJ.i)(this, HZ), (0, eJ.i)(this, aZ, null)), this.panningOriginTarget = ((0, eJ.i)(this, vZ), (0, eJ.i)(this, zZ, WJ.o.Zero())), this._panningInertia = ((0, eJ.i)(this, QZ), .9), this._inertia = .9, this.zoomOnFactor = (0, eJ.i)(this, VZ, 1), this.targetScreenOffset = ((0, eJ.i)(this, GZ), (0, eJ.i)(this, kZ, WJ.n.Zero())), this.allowUpsideDown = ((0, eJ.i)(this, dZ), (0, eJ.i)(this, MZ, !0)), this.useInputToRestoreState = ((0, eJ.i)(this, YZ), (0, eJ.i)(this, uZ, !0)), this.restoreStateInterpolationFactor = ((0, eJ.i)(this, OZ), (0, eJ.i)(this, KZ, 0)), this._currentInterpolationFactor = ((0, eJ.i)(this, lZ), 0), this._viewMatrix = new WJ.e, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new WJ.o(1, 1, 0), this._transformedDirection = new WJ.o, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new nJ.e, this.checkCollisions = !1, this.collisionRadius = new WJ.o(.5, .5, .5), this._previousPosition = WJ.o.Zero(), this._collisionVelocity = WJ.o.Zero(), this._newPosition = WJ.o.Zero(), this._computationVector = WJ.o.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new WJ.o(NaN, NaN, NaN), this._goalTargetScreenOffset = new WJ.n(NaN, NaN), this._onCollisionPositionChange = function(JJ, ZJ) {
              let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              cJ ? (FJ.setPosition(ZJ), FJ.JR && FJ.JR(cJ)) : FJ._previousPosition.yV(FJ._position);
              const eJ = Math.cos(FJ.alpha),
                sJ = Math.sin(FJ.alpha),
                nJ = Math.cos(FJ.beta);
              let WJ = Math.sin(FJ.beta);
              0 === WJ && (WJ = 1e-4);
              const PJ = FJ._getTargetPosition();
              FJ._computationVector.VJJ(FJ.radius * eJ * WJ, FJ.radius * nJ, FJ.radius * sJ * WJ), PJ.addToRef(FJ._computationVector, FJ._newPosition), FJ._position.yV(FJ._newPosition);
              let xJ = FJ.upVector;
              FJ.allowUpsideDown && FJ.beta < 0 && (xJ = xJ.clone(), xJ = xJ.bg()), FJ._computeViewMatrix(FJ._position, PJ, xJ), FJ._viewMatrix.addAtIndex(12, FJ.targetScreenOffset.x), FJ._viewMatrix.addAtIndex(13, FJ.targetScreenOffset.y), FJ._collisionTriggered = !1
            }, this.mh = WJ.o.Zero(), PJ && this.setTarget(PJ), this.alpha = ZJ, this.beta = cJ, this.radius = sJ, this.getViewMatrix(), this.inputs = new kJ(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new uJ(this.rM(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.mh = new WJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = WJ.n.Zero()
          }
          _updateCache(JJ) {
            JJ || super._updateCache(), this._cache.mh.yV(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.yV(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const JJ = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? JJ.addToRef(this._targetBoundingCenter, this.mh) : this.mh.yV(JJ)
            }
            const JJ = this._getLockedTargetPosition();
            return JJ || this.mh
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > SJ.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              nJ = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != nJ ? this._currentInterpolationFactor = nJ : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = OJ(JJ, this._goalAlpha), this._goalBeta = OJ(ZJ, this._goalBeta), this._goalRadius = OJ(cJ, this._goalRadius), this._goalTarget.set(OJ(eJ.x, this._goalTarget.x), OJ(eJ.y, this._goalTarget.y), OJ(eJ.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(OJ(sJ.x, this._goalTargetScreenOffset.x), OJ(sJ.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, PJ.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, PJ.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, PJ.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, PJ.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.mh.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(JJ, ZJ) {
            let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const sJ = arguments;
            ZJ = wJ.h.BackCompatCameraNoPreventDefault(sJ), this._useCtrlForPanning = cJ, this._panningMouseButton = eJ, "boolean" === typeof sJ[0] && (sJ.length > 1 && (this._useCtrlForPanning = sJ[1]), sJ.length > 2 && (this._panningMouseButton = sJ[2])), this.inputs.attachElement(ZJ), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(JJ, ZJ, cJ) {
            const eJ = this.invertRotation ? -1 : 1;
            let sJ = JJ * this._calculateHandednessMultiplier();
            this.beta < 0 && (sJ *= -1), this.alpha += sJ * eJ, this.beta += ZJ * eJ, this.radius -= cJ
          }
          _applyPanDelta(JJ, ZJ) {
            const cJ = WJ.k.Jt[0].VJJ(JJ, ZJ, ZJ);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), cJ.multiplyInPlace(this.panningAxis), WJ.o.TransformNormalToRef(cJ, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const JJ = this.upVector,
                ZJ = WJ.o.CrossToRef(this._transformedDirection, JJ, this._transformedDirection);
              WJ.o.CrossToRef(JJ, ZJ, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.mh);
                WJ.o.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.mh.yV(this._transformedDirection)
              } else {
                if (this.parent) {
                  const JJ = WJ.k.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(JJ), JJ.transposeToRef(JJ), WJ.o.TransformCoordinatesToRef(this._transformedDirection, JJ, this._transformedDirection)
                }
                this.mh.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let JJ = !1;
            this.movement.computeCurrentFrameDeltas();
            const ZJ = this.movement.rotationDeltaCurrentFrame,
              cJ = this.movement.zoomDeltaCurrentFrame,
              eJ = this.movement.panDeltaCurrentFrame;
            if (0 === ZJ.x && 0 === ZJ.y && 0 === cJ && 0 === eJ.x && 0 === eJ.y || (JJ = !0, 0 === ZJ.x && 0 === ZJ.y && 0 === cJ || this._applyRotationAndZoomDelta(ZJ.x, ZJ.y, cJ), 0 === eJ.x && 0 === eJ.y || this._applyPanDelta(eJ.x, eJ.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), JJ = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const ZJ = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < ZJ && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < ZJ && (this.inertialPanningY = 0), JJ = !0
            }
            if (JJ) this.stopInterpolation();
            else if (this._isInterpolating) {
              let JJ = !1;
              const ZJ = this._scene.TC().getDeltaTime() / 1e3,
                cJ = 1 - Math.pow(2, -ZJ / this._currentInterpolationFactor),
                eJ = OJ(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const ZJ = WJ.k.Jt[0].set(OJ(this._goalTarget.x, this.mh.x), OJ(this._goalTarget.y, this.mh.y), OJ(this._goalTarget.z, this.mh.z));
                WJ.o.LerpToRef(this.target, ZJ, cJ, this.mh), 10 * WJ.o.Distance(this.target, ZJ) / eJ < SJ.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.yV(ZJ), this.setTarget(this.target, !1, !0, !0)) : JJ = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const ZJ = WJ.f.RotationAlphaBetaGammaToRef(OJ(this._goalAlpha, this.alpha), OJ(this._goalBeta, this.beta), 0, WJ.k.Quaternion[0]),
                  eJ = WJ.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, WJ.k.Quaternion[1]),
                  sJ = WJ.f.SlerpToRef(eJ, ZJ, cJ, WJ.k.Quaternion[2]);
                sJ.normalize();
                const nJ = sJ.toAlphaBetaGammaToRef(WJ.k.Jt[0]);
                if (this.alpha = nJ.x, this.beta = nJ.y, sJ.isApprox(ZJ, SJ.b / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const JJ = ZJ.toAlphaBetaGammaToRef(WJ.k.Jt[0]);
                  this.alpha = JJ.x, this.beta = JJ.y
                } else JJ = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (eJ - this.radius) * cJ, Math.abs(eJ / this.radius - 1) < SJ.b ? (this._goalRadius = NaN, this.radius = eJ) : JJ = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const ZJ = WJ.k.Vector2[0].set(OJ(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), OJ(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                WJ.n.LerpToRef(this.targetScreenOffset, ZJ, cJ, this.targetScreenOffset), WJ.n.Distance(this.targetScreenOffset, ZJ) < SJ.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.yV(ZJ)) : JJ = !0
              }
              this._isInterpolating = JJ
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || WJ.o.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const JJ = this.alpha;
            var ZJ, cJ;
            this.alpha = function(JJ) {
              let ZJ = Math.PI / 2;
              return 0 === JJ.x && 0 === JJ.z || (ZJ = Math.acos(JJ.x / Math.sqrt(Math.pow(JJ.x, 2) + Math.pow(JJ.z, 2)))), JJ.z < 0 && (ZJ = 2 * Math.PI - ZJ), ZJ
            }(this._computationVector), this.beta = (ZJ = this._computationVector.y, cJ = this.radius, Math.acos(ZJ / cJ));
            const eJ = Math.round((JJ - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * eJ * Math.PI, this._checkLimits()
          }
          setPosition(JJ) {
            this._position.equals(JJ) || (this._position.yV(JJ), this.rebuildAnglesAndRadius())
          }
          setTarget(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (eJ = this.overrideCloneAlphaBetaRadius ?? eJ, JJ.computeWorldMatrix) ZJ && JJ.TY ? this._targetBoundingCenter = JJ.TY().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, JJ.computeWorldMatrix(), this._targetHost = JJ, this.mh = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const ZJ = JJ,
                eJ = this._getTargetPosition();
              if (eJ && !cJ && eJ.equals(ZJ)) return;
              this._targetHost = null, this.mh = ZJ, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            eJ || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const JJ = Math.cos(this.alpha),
              ZJ = Math.sin(this.alpha),
              cJ = Math.cos(this.beta);
            let eJ = Math.sin(this.beta);
            0 === eJ && (eJ = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const sJ = this._getTargetPosition();
            if (this._computationVector.VJJ(this.radius * JJ * eJ, this.radius * cJ, this.radius * ZJ * eJ), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || WJ.o.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), sJ.addToRef(this._computationVector, this._newPosition), this.rM().collisionsEnabled && this.checkCollisions) {
              const JJ = this.rM().collisionCoordinator;
              this._collider || (this._collider = JJ.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, JJ.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.yV(this._newPosition);
              let JJ = this.upVector;
              this.allowUpsideDown && eJ < 0 && (JJ = JJ.bg()), this._computeViewMatrix(this._position, sJ, JJ), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.yV(sJ), this._viewMatrix
          }
          zoomOn(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            JJ = JJ || this.rM().meshes;
            const cJ = FJ.b.MinMax(JJ);
            let eJ = this._calculateLowerRadiusFromModelBoundingSphere(cJ.min, cJ.max);
            if (eJ = Math.max(Math.min(eJ, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = eJ * this.zoomOnFactor, this.mode === qJ.b.ORTHOGRAPHIC_CAMERA) {
              const JJ = this.rM().TC().getAspectRatio(this),
                ZJ = eJ * this.zoomOnFactor / 2;
              this.orthoLeft = -ZJ * JJ, this.orthoRight = ZJ * JJ, this.orthoBottom = -ZJ, this.orthoTop = ZJ
            }
            this.focusOn({
              min: cJ.min,
              max: cJ.max,
              distance: eJ
            }, ZJ)
          }
          focusOn(JJ) {
            let ZJ, cJ, eJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === JJ.min) {
              const eJ = JJ || this.rM().meshes;
              ZJ = FJ.b.MinMax(eJ), cJ = WJ.o.Distance(ZJ.min, ZJ.max)
            } else {
              ZJ = JJ, cJ = JJ.distance
            }
            this.mh = FJ.b.Center(ZJ), eJ || (this.maxZ = 2 * cJ)
          }
          createRigCamera(ZJ, cJ) {
            let eJ = 0;
            switch (this.cameraRigMode) {
              case qJ.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case qJ.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case qJ.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case qJ.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case qJ.b.RIG_MODE_VR:
                eJ = this._cameraRigParams.stereoHalfAngle * (0 === cJ ? 1 : -1);
                break;
              case qJ.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                eJ = this._cameraRigParams.stereoHalfAngle * (0 === cJ ? -1 : 1)
            }
            const sJ = new JJ(ZJ, this.alpha + eJ, this.beta, this.radius, this.mh, this.rM());
            return sJ._cameraRigParams = {}, sJ.isRigCamera = !0, sJ.rigParent = this, sJ.upVector = this.upVector, sJ.mode = this.mode, sJ.orthoLeft = this.orthoLeft, sJ.orthoRight = this.orthoRight, sJ.orthoBottom = this.orthoBottom, sJ.orthoTop = this.orthoTop, sJ
          }
          _updateRigCameras() {
            const JJ = this._rigCameras[0],
              ZJ = this._rigCameras[1];
            switch (JJ.beta = ZJ.beta = this.beta, this.cameraRigMode) {
              case qJ.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case qJ.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case qJ.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case qJ.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case qJ.b.RIG_MODE_VR:
                JJ.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, ZJ.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case qJ.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                JJ.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, ZJ.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(JJ, ZJ) {
            let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const eJ = WJ.o.Distance(JJ, ZJ),
              sJ = this.rM().TC().getAspectRatio(this),
              nJ = Math.tan(this.fov / 2),
              PJ = nJ * sJ,
              xJ = .5 * eJ * cJ,
              FJ = xJ * Math.sqrt(1 + 1 / (PJ * PJ)),
              iJ = xJ * Math.sqrt(1 + 1 / (nJ * nJ));
            return Math.max(FJ, iJ)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(rJ[Symbol.metadata] ?? null) : void 0;
          ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], xJ = [(0, sJ.I)()], iJ = [(0, sJ.I)()], hJ = [(0, sJ.F)("target")], CJ = [(0, sJ.u)("targetHost")], tJ = [(0, sJ.I)()], IJ = [(0, sJ.I)()], LJ = [(0, sJ.I)()], AJ = [(0, sJ.I)()], bJ = [(0, sJ.I)()], EJ = [(0, sJ.I)()], HJ = [(0, sJ.I)()], aJ = [(0, sJ.I)()], vJ = [(0, sJ.I)()], zJ = [(0, sJ.I)()], QJ = [(0, sJ.I)()], VJ = [(0, sJ.I)()], GJ = [(0, sJ.I)()], dJ = [(0, sJ.I)()], MJ = [(0, sJ.F)()], YJ = [(0, sJ.I)()], KJ = [(0, sJ.I)()], lJ = [(0, sJ.I)()], NJ = [(0, sJ.D)()], yJ = [(0, sJ.I)()], DJ = [(0, sJ.I)()], BJ = [(0, sJ.I)()], (0, eJ.h)(JJ, null, tJ, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: JJ => "inertialAlphaOffset" in JJ,
              get: JJ => JJ.inertialAlphaOffset
            },
            metadata: nJ
          }, null, mJ), (0, eJ.h)(JJ, null, IJ, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: JJ => "inertialBetaOffset" in JJ,
              get: JJ => JJ.inertialBetaOffset
            },
            metadata: nJ
          }, null, mJ), (0, eJ.h)(JJ, null, LJ, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: JJ => "inertialRadiusOffset" in JJ,
              get: JJ => JJ.inertialRadiusOffset
            },
            metadata: nJ
          }, null, mJ), (0, eJ.h)(JJ, null, YJ, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: JJ => "panningInertia" in JJ,
              get: JJ => JJ.panningInertia
            },
            metadata: nJ
          }, null, mJ), (0, eJ.h)(JJ, null, KJ, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: JJ => "zoomToMouseLocation" in JJ,
              get: JJ => JJ.zoomToMouseLocation
            },
            metadata: nJ
          }, null, mJ), (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: JJ => "alpha" in JJ,
              get: JJ => JJ.alpha,
              set: (JJ, ZJ) => {
                JJ.alpha = ZJ
              }
            },
            metadata: nJ
          }, fJ, XJ), (0, eJ.h)(null, null, cJ, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: JJ => "beta" in JJ,
              get: JJ => JJ.beta,
              set: (JJ, ZJ) => {
                JJ.beta = ZJ
              }
            },
            metadata: nJ
          }, UJ, TJ), (0, eJ.h)(null, null, xJ, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: JJ => "radius" in JJ,
              get: JJ => JJ.radius,
              set: (JJ, ZJ) => {
                JJ.radius = ZJ
              }
            },
            metadata: nJ
          }, oJ, JZ), (0, eJ.h)(null, null, iJ, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: JJ => "overrideCloneAlphaBetaRadius" in JJ,
              get: JJ => JJ.overrideCloneAlphaBetaRadius,
              set: (JJ, ZJ) => {
                JJ.overrideCloneAlphaBetaRadius = ZJ
              }
            },
            metadata: nJ
          }, ZZ, cZ), (0, eJ.h)(null, null, hJ, {
            kind: "field",
            name: "mh",
            static: !1,
            private: !1,
            access: {
              has: JJ => "mh" in JJ,
              get: JJ => JJ.mh,
              set: (JJ, ZJ) => {
                JJ.mh = ZJ
              }
            },
            metadata: nJ
          }, eZ, sZ), (0, eJ.h)(null, null, CJ, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_targetHost" in JJ,
              get: JJ => JJ._targetHost,
              set: (JJ, ZJ) => {
                JJ._targetHost = ZJ
              }
            },
            metadata: nJ
          }, nZ, WZ), (0, eJ.h)(null, null, AJ, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: JJ => "lowerAlphaLimit" in JJ,
              get: JJ => JJ.lowerAlphaLimit,
              set: (JJ, ZJ) => {
                JJ.lowerAlphaLimit = ZJ
              }
            },
            metadata: nJ
          }, PZ, xZ), (0, eJ.h)(null, null, bJ, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: JJ => "upperAlphaLimit" in JJ,
              get: JJ => JJ.upperAlphaLimit,
              set: (JJ, ZJ) => {
                JJ.upperAlphaLimit = ZJ
              }
            },
            metadata: nJ
          }, FZ, iZ), (0, eJ.h)(null, null, EJ, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: JJ => "lowerBetaLimit" in JJ,
              get: JJ => JJ.lowerBetaLimit,
              set: (JJ, ZJ) => {
                JJ.lowerBetaLimit = ZJ
              }
            },
            metadata: nJ
          }, hZ, SZ), (0, eJ.h)(null, null, HJ, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: JJ => "upperBetaLimit" in JJ,
              get: JJ => JJ.upperBetaLimit,
              set: (JJ, ZJ) => {
                JJ.upperBetaLimit = ZJ
              }
            },
            metadata: nJ
          }, RZ, CZ), (0, eJ.h)(null, null, aJ, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: JJ => "lowerRadiusLimit" in JJ,
              get: JJ => JJ.lowerRadiusLimit,
              set: (JJ, ZJ) => {
                JJ.lowerRadiusLimit = ZJ
              }
            },
            metadata: nJ
          }, tZ, gZ), (0, eJ.h)(null, null, vJ, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: JJ => "upperRadiusLimit" in JJ,
              get: JJ => JJ.upperRadiusLimit,
              set: (JJ, ZJ) => {
                JJ.upperRadiusLimit = ZJ
              }
            },
            metadata: nJ
          }, pZ, qZ), (0, eJ.h)(null, null, zJ, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: JJ => "lowerTargetYLimit" in JJ,
              get: JJ => JJ.lowerTargetYLimit,
              set: (JJ, ZJ) => {
                JJ.lowerTargetYLimit = ZJ
              }
            },
            metadata: nJ
          }, jZ, IZ), (0, eJ.h)(null, null, QJ, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: JJ => "inertialPanningX" in JJ,
              get: JJ => JJ.inertialPanningX,
              set: (JJ, ZJ) => {
                JJ.inertialPanningX = ZJ
              }
            },
            metadata: nJ
          }, wZ, LZ), (0, eJ.h)(null, null, VJ, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: JJ => "inertialPanningY" in JJ,
              get: JJ => JJ.inertialPanningY,
              set: (JJ, ZJ) => {
                JJ.inertialPanningY = ZJ
              }
            },
            metadata: nJ
          }, AZ, bZ), (0, eJ.h)(null, null, GJ, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: JJ => "pinchToPanMaxDistance" in JJ,
              get: JJ => JJ.pinchToPanMaxDistance,
              set: (JJ, ZJ) => {
                JJ.pinchToPanMaxDistance = ZJ
              }
            },
            metadata: nJ
          }, EZ, HZ), (0, eJ.h)(null, null, dJ, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: JJ => "panningDistanceLimit" in JJ,
              get: JJ => JJ.panningDistanceLimit,
              set: (JJ, ZJ) => {
                JJ.panningDistanceLimit = ZJ
              }
            },
            metadata: nJ
          }, aZ, vZ), (0, eJ.h)(null, null, MJ, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: JJ => "panningOriginTarget" in JJ,
              get: JJ => JJ.panningOriginTarget,
              set: (JJ, ZJ) => {
                JJ.panningOriginTarget = ZJ
              }
            },
            metadata: nJ
          }, zZ, QZ), (0, eJ.h)(null, null, lJ, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "zoomOnFactor" in JJ,
              get: JJ => JJ.zoomOnFactor,
              set: (JJ, ZJ) => {
                JJ.zoomOnFactor = ZJ
              }
            },
            metadata: nJ
          }, VZ, GZ), (0, eJ.h)(null, null, NJ, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: JJ => "targetScreenOffset" in JJ,
              get: JJ => JJ.targetScreenOffset,
              set: (JJ, ZJ) => {
                JJ.targetScreenOffset = ZJ
              }
            },
            metadata: nJ
          }, kZ, dZ), (0, eJ.h)(null, null, yJ, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: JJ => "allowUpsideDown" in JJ,
              get: JJ => JJ.allowUpsideDown,
              set: (JJ, ZJ) => {
                JJ.allowUpsideDown = ZJ
              }
            },
            metadata: nJ
          }, MZ, YZ), (0, eJ.h)(null, null, DJ, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: JJ => "useInputToRestoreState" in JJ,
              get: JJ => JJ.useInputToRestoreState,
              set: (JJ, ZJ) => {
                JJ.useInputToRestoreState = ZJ
              }
            },
            metadata: nJ
          }, uZ, OZ), (0, eJ.h)(null, null, BJ, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "restoreStateInterpolationFactor" in JJ,
              get: JJ => JJ.restoreStateInterpolationFactor,
              set: (JJ, ZJ) => {
                JJ.restoreStateInterpolationFactor = ZJ
              }
            },
            metadata: nJ
          }, KZ, lZ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nJ
          })
        })(), JJ
      })(),
      lJ = !1;
    lJ || (lJ = !0, xJ.c.AddNodeConstructor("ArcRotateCamera", ((JJ, ZJ) => () => new KJ(JJ, 0, 0, 1, WJ.o.Zero(), ZJ))), (0, dJ.f)("BABYLON.ArcRotateCamera", KJ))
  },
  42198: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ.d
    });
    var eJ = cJ(42205);
    (0, eJ.g)()
  },
  42205: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => iJ,
      g: () => SJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(38579),
      WJ = cJ(38702),
      PJ = cJ(42213),
      xJ = cJ(42162),
      FJ = cJ(38627);
    let iJ = (() => {
        var JJ;
        let ZJ, cJ, xJ = PJ.c,
          FJ = [],
          iJ = [],
          hJ = [],
          SJ = [];
        return JJ = class extends xJ {
          constructor(JJ, ZJ, cJ, sJ) {
            super(JJ, cJ, sJ), this.groundColor = (0, eJ.i)(this, FJ, new WJ.b(0, 0, 0)), this.direction = ((0, eJ.i)(this, iJ), (0, eJ.i)(this, hJ, void 0)), (0, eJ.i)(this, SJ), this.direction = ZJ || nJ.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(JJ) {
            return this.direction = nJ.o.Normalize(JJ.subtract(nJ.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(JJ, ZJ) {
            const cJ = nJ.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", cJ.x, cJ.y, cJ.z, 0, ZJ), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), ZJ), this
          }
          transferToNodeMaterialEffect(JJ, ZJ) {
            const cJ = nJ.o.Normalize(this.direction);
            return JJ.setFloat3(ZJ, cJ.x, cJ.y, cJ.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = nJ.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return PJ.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(JJ, ZJ) {
            JJ["HEMILIGHT" + ZJ] = !0
          }
        }, (() => {
          const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(xJ[Symbol.metadata] ?? null) : void 0;
          ZJ = [(0, sJ.l)()], cJ = [(0, sJ.F)()], (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "groundColor" in JJ,
              get: JJ => JJ.groundColor,
              set: (JJ, ZJ) => {
                JJ.groundColor = ZJ
              }
            },
            metadata: nJ
          }, FJ, iJ), (0, eJ.h)(null, null, cJ, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: JJ => "direction" in JJ,
              get: JJ => JJ.direction,
              set: (JJ, ZJ) => {
                JJ.direction = ZJ
              }
            },
            metadata: nJ
          }, hJ, SJ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nJ
          })
        })(), JJ
      })(),
      hJ = !1;

    function SJ() {
      hJ || (hJ = !0, xJ.c.AddNodeConstructor("Light_Type_3", ((JJ, ZJ) => () => new iJ(JJ, nJ.o.Zero(), ZJ))), (0, FJ.f)("BABYLON.HemisphericLight", iJ))
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);