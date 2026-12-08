export const id = 330;
export const ids = [330];
export const modules = {
  45597: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => eP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(40997),
      SP = RP(40968),
      GP = RP(41003),
      lP = RP(44769),
      wP = RP(44955),
      IP = RP(44722),
      gP = RP(44455),
      jP = RP(40976);
    class vP {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(PP) {
        this._zoomStopsAnimation = PP
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(PP) {
        this._idleRotationSpeed = PP
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(PP) {
        this._idleRotationWaitTime = PP
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(PP) {
        this._idleRotationSpinupTime = PP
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
      attach(PP) {
        this._attachedCamera = PP;
        const JP = this._attachedCamera.YM();
        this._onPrePointerObservableObserver = JP.onPrePointerObservable.add((PP => {
          PP.type !== IP.b.POINTERDOWN ? PP.type === IP.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = PP.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const PP = gP.e.Now;
          let JP = 0;
          null != this._lastFrameTime && (JP = PP - this._lastFrameTime), this._lastFrameTime = PP, this._applyUserInteraction();
          const RP = PP - this._lastInteractionTime - this._idleRotationWaitTime,
            AP = Math.max(Math.min(RP / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * AP, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (JP / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const PP = this._attachedCamera.YM();
        this._onPrePointerObservableObserver && PP.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(PP) {
        this._lastInteractionTime = PP ?? gP.e.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < jP.e
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let PP = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (PP = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? PP : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = gP.e.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    RP(45603);
    class yP {
      constructor() {
        this._easingMode = yP.EASINGMODE_EASEIN
      }
      setEasingMode(PP) {
        const JP = Math.min(Math.max(PP, 0), 2);
        this._easingMode = JP
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(PP) {
        throw new Error("You must implement this method")
      }
      ease(PP) {
        switch (this._easingMode) {
          case yP.EASINGMODE_EASEIN:
            return this.easeInCore(PP);
          case yP.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - PP)
        }
        return PP >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - PP))) + .5 : .5 * this.easeInCore(2 * PP)
      }
    }
    yP.EASINGMODE_EASEIN = 0, yP.EASINGMODE_EASEOUT = 1, yP.EASINGMODE_EASEINOUT = 2;
    var zP = RP(45608);
    class pP {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(PP) {
        if (this._autoTransitionRange === PP) return;
        this._autoTransitionRange = PP;
        const JP = this._attachedCamera;
        JP && (PP ? this._onMeshTargetChangedObserver = JP.onMeshTargetChangedObservable.add((PP => {
          if (PP && (PP.computeWorldMatrix(!0), PP.yE)) {
            const JP = PP.yE().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * JP, this.upperRadiusTransitionRange = .05 * JP
          }
        })) : this._onMeshTargetChangedObserver && JP.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(PP) {
        this._attachedCamera = PP, this._onAfterCheckInputsObserver = PP.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(PP) {
        return !!this._attachedCamera && (this._attachedCamera.radius === PP && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(PP) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (pP.EasingFunction.setEasingMode(pP.EasingMode), this._radiusBounceTransition = zP.c.CreateAnimation("radius", zP.c.ANIMATIONTYPE_FLOAT, 60, pP.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const JP = zP.c.TransitionTo("radius", this._attachedCamera.radius + PP, this._attachedCamera, this._attachedCamera.YM(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        JP && this._animatables.push(JP)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    pP.EasingFunction = new class extends yP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = PP
      }
      easeInCore(PP) {
        const JP = Math.max(0, this.amplitude);
        return Math.pow(PP, 3) - PP * JP * Math.sin(3.141592653589793 * PP)
      }
    }(.3), pP.EasingMode = yP.EASINGMODE_EASEOUT;
    class xP {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new sP.b, this._mode = xP.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(PP) {
        this._mode = PP
      }
      get mode() {
        return this._mode
      }
      set radiusScale(PP) {
        this._radiusScale = PP
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(PP) {
        this._positionScale = PP
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(PP) {
        this._defaultElevation = PP
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(PP) {
        this._elevationReturnTime = PP
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(PP) {
        this._elevationReturnWaitTime = PP
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(PP) {
        this._zoomStopsAnimation = PP
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(PP) {
        this._framingTime = PP
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(PP) {
        this._attachedCamera = PP;
        const JP = this._attachedCamera.YM();
        xP.EasingFunction.setEasingMode(xP.EasingMode), this._onPrePointerObservableObserver = JP.onPrePointerObservable.add((PP => {
          PP.type !== IP.b.POINTERDOWN ? PP.type === IP.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = PP.onMeshTargetChangedObservable.add((PP => {
          PP && PP.yE && this.zoomOnMesh(PP, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = PP.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const PP = this._attachedCamera.YM();
        this._onPrePointerObservableObserver && PP.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        PP.computeWorldMatrix(!0);
        const AP = PP.yE().boundingBox;
        this.zoomOnBoundingInfo(AP.minimumWorld, AP.maximumWorld, JP, RP)
      }
      zoomOnMeshHierarchy(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        PP.computeWorldMatrix(!0);
        const AP = PP.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(AP.min, AP.max, JP, RP)
      }
      zoomOnMeshesHierarchy(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const AP = new SP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          fP = new SP.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let sP = 0; sP < PP.length; sP++) {
          const JP = PP[sP].getHierarchyBoundingVectors(!0);
          SP.s.CheckExtends(JP.min, AP, fP), SP.s.CheckExtends(JP.max, AP, fP)
        }
        this.zoomOnBoundingInfo(AP, fP, JP, RP)
      }
      zoomOnBoundingInfo(PP, JP) {
        let RP, AP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const sP = PP.y,
          GP = sP + (JP.y - sP) * this._positionScale,
          lP = JP.subtract(PP).scale(.5);
        if (!isFinite(GP)) return !1;
        if (AP) RP = new SP.s(0, GP, 0);
        else {
          const JP = PP.add(lP);
          RP = new SP.s(JP.x, GP, JP.z)
        }
        this._vectorTransition || (this._vectorTransition = zP.c.CreateAnimation("target", zP.c.ANIMATIONTYPE_VECTOR3, 60, xP.EasingFunction)), this._betaIsAnimating = !0;
        let wP = zP.c.TransitionTo("target", RP, this._attachedCamera, this._attachedCamera.YM(), 60, this._vectorTransition, this._framingTime);
        wP && this._animatables.push(wP);
        let IP = 0;
        if (this._mode === xP.FitFrustumSidesMode) {
          const RP = this._calculateLowerRadiusFromModelBoundingSphere(PP, JP);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = lP.length() + this._attachedCamera.minZ), IP = RP
        } else this._mode === xP.IgnoreBoundsSizeMode && (IP = this._calculateLowerRadiusFromModelBoundingSphere(PP, JP), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const RP = JP.subtract(PP).length();
          this._attachedCamera.panningSensibility = 5e3 / RP, this._attachedCamera.wheelPrecision = 100 / IP
        }
        return this._radiusTransition || (this._radiusTransition = zP.c.CreateAnimation("radius", zP.c.ANIMATIONTYPE_FLOAT, 60, xP.EasingFunction)), wP = zP.c.TransitionTo("radius", IP, this._attachedCamera, this._attachedCamera.YM(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), fP && fP(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), wP && this._animatables.push(wP), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(PP, JP) {
        const RP = this._attachedCamera;
        if (!RP) return 0;
        let AP = RP._calculateLowerRadiusFromModelBoundingSphere(PP, JP, this._radiusScale);
        return RP.lowerRadiusLimit && this._mode === xP.IgnoreBoundsSizeMode && (AP = AP < RP.lowerRadiusLimit ? RP.lowerRadiusLimit : AP), RP.upperRadiusLimit && (AP = AP > RP.upperRadiusLimit ? RP.upperRadiusLimit : AP), AP
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const PP = gP.e.Now - this._lastInteractionTime,
          JP = .5 * Math.PI - this._defaultElevation,
          RP = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > RP && PP >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = zP.c.CreateAnimation("beta", zP.c.ANIMATIONTYPE_FLOAT, 60, xP.EasingFunction));
          const PP = zP.c.TransitionTo("beta", JP, this._attachedCamera, this._attachedCamera.YM(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          PP && this._animatables.push(PP)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = gP.e.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    xP.EasingFunction = new class extends yP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = PP
      }
      easeInCore(PP) {
        return this.exponent <= 0 ? PP : (Math.exp(this.exponent * PP) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, xP.EasingMode = yP.EASINGMODE_EASEINOUT, xP.IgnoreBoundsSizeMode = 0, xP.FitFrustumSidesMode = 1;
    var LP = RP(44764),
      HP = RP(44758),
      ZP = RP(44792),
      nP = RP(44651);
    let DP = (() => {
        var PP;
        let JP, RP = [],
          sP = [];
        return PP = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, AP.l)(this, RP, [0, 1, 2]), this._pointerInput = (0, AP.l)(this, sP)
          }
          attachControl(PP) {
            PP = nP.e.BackCompatCameraNoPreventDefault(arguments);
            const JP = this.camera.Ky(),
              RP = JP.getInputElement();
            let AP = 0,
              fP = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = sP => {
              const SP = sP.event,
                GP = "touch" === SP.pointerType;
              if (sP.type !== IP.b.POINTERMOVE && -1 === this.buttons.indexOf(SP.button)) return;
              const lP = SP.target;
              if (this._altKey = SP.altKey, this._ctrlKey = SP.ctrlKey, this._metaKey = SP.metaKey, this._shiftKey = SP.shiftKey, this._buttonsPressed = SP.buttons, JP.isPointerLock) {
                const PP = SP.movementX,
                  JP = SP.movementY;
                this.onTouch(null, PP, JP), this._pointA = null, this._pointB = null
              } else {
                if (sP.type !== IP.b.POINTERDOWN && sP.type !== IP.b.POINTERDOUBLETAP && GP && this._pointA?.pointerId !== SP.pointerId && this._pointB?.pointerId !== SP.pointerId) return;
                if (sP.type !== IP.b.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !GP)
                  if (sP.type === IP.b.POINTERDOUBLETAP) this.onDoubleTap(SP.pointerType, SP);
                  else if (sP.type !== IP.b.POINTERUP || this._currentMousePointerIdDown !== SP.pointerId && !GP) {
                  if (sP.type === IP.b.POINTERMOVE)
                    if (PP || SP.preventDefault(), this._pointA && null === this._pointB) {
                      const PP = SP.clientX - this._pointA.x,
                        JP = SP.clientY - this._pointA.y;
                      this._pointA.x = SP.clientX, this._pointA.y = SP.clientY, this.onTouch(this._pointA, PP, JP)
                    } else if (this._pointA && this._pointB) {
                    const PP = this._pointA.pointerId === SP.pointerId ? this._pointA : this._pointB;
                    PP.x = SP.clientX, PP.y = SP.clientY;
                    const JP = this._pointA.x - this._pointB.x,
                      RP = this._pointA.y - this._pointB.y,
                      GP = JP * JP + RP * RP,
                      lP = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: SP.pointerId,
                        type: sP.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, AP, GP, fP, lP), fP = lP, AP = GP
                  }
                } else {
                  try {
                    lP?.releasePointerCapture(SP.pointerId)
                  } catch (wP) {}
                  GP || (this._pointB = null), JP._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == SP.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == SP.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== AP || fP) && (this.onMultiTouch(this._pointA, this._pointB, AP, 0, fP, null), AP = 0, fP = null), this._currentMousePointerIdDown = -1, this.onButtonUp(SP), PP || SP.preventDefault()
                } else {
                  try {
                    lP?.setPointerCapture(SP.pointerId)
                  } catch (wP) {}
                  if (null === this._pointA) this._pointA = {
                    x: SP.clientX,
                    y: SP.clientY,
                    pointerId: SP.pointerId,
                    type: SP.pointerType,
                    button: SP.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: SP.clientX,
                      y: SP.clientY,
                      pointerId: SP.pointerId,
                      type: SP.pointerType,
                      button: SP.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || GP || (this._currentMousePointerIdDown = SP.pointerId), this.onButtonDown(SP), PP || (SP.preventDefault(), RP && RP.focus())
                }
              }
            }, this._observer = this.camera.YM()._inputManager._addCameraPointerObserver(this._pointerInput, IP.b.POINTERDOWN | IP.b.POINTERUP | IP.b.POINTERMOVE | IP.b.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, AP = 0, fP = null, this.onLostFocus()
            }, this._contextMenuBind = PP => this.onContextMenu(PP), RP && RP.addEventListener("contextmenu", this._contextMenuBind, !1);
            const sP = this.camera.YM().Ky().getHostWindow();
            sP && nP.e.RegisterTopRootEvents(sP, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const PP = this.camera.YM().Ky().getHostWindow();
              PP && nP.e.UnregisterTopRootEvents(PP, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.YM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const PP = this.camera.YM().Ky().getInputElement();
                PP && PP.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(PP, JP) {}
          onTouch(PP, JP, RP) {}
          onMultiTouch(PP, JP, RP, AP, fP, sP) {}
          onContextMenu(PP) {
            PP.preventDefault()
          }
          onButtonDown(PP) {}
          onButtonUp(PP) {}
          onLostFocus() {}
        }, (() => {
          const SP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          JP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: PP => "buttons" in PP,
              get: PP => PP.buttons,
              set: (PP, JP) => {
                PP.buttons = JP
              }
            },
            metadata: SP
          }, RP, sP), SP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: SP
          })
        })(), PP
      })(),
      TP = (() => {
        var PP;
        let JP, RP, sP, SP = DP,
          GP = [],
          lP = [],
          wP = [],
          IP = [],
          gP = [],
          jP = [];
        return PP = class extends SP {
          constructor() {
            super(...arguments), this.pinchZoom = (0, AP.l)(this, GP, !0), this.multiTouchPanning = ((0, AP.l)(this, lP), (0, AP.l)(this, wP, !0)), this.multiTouchPanAndZoom = ((0, AP.l)(this, IP), (0, AP.l)(this, gP, !0)), this._isPinching = ((0, AP.l)(this, jP), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(PP, JP) {}
          _computeMultiTouchPanning(PP, JP) {}
          onMultiTouch(PP, JP, RP, AP, fP, sP) {
            0 === RP && null === fP || 0 === AP && null === sP || (this.multiTouchPanAndZoom ? (this._computePinchZoom(RP, AP), this._computeMultiTouchPanning(fP, sP)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(RP, AP), this._isPinching = !0) : this._computeMultiTouchPanning(fP, sP)) : this.multiTouchPanning ? this._computeMultiTouchPanning(fP, sP) : this.pinchZoom && this._computePinchZoom(RP, AP))
          }
          onButtonUp(PP) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const vP = "function" === typeof Symbol && Symbol.metadata ? Object.create(SP[Symbol.metadata] ?? null) : void 0;
          JP = [(0, fP.F)()], RP = [(0, fP.F)()], sP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: PP => "pinchZoom" in PP,
              get: PP => PP.pinchZoom,
              set: (PP, JP) => {
                PP.pinchZoom = JP
              }
            },
            metadata: vP
          }, GP, lP), (0, AP.j)(null, null, RP, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: PP => "multiTouchPanning" in PP,
              get: PP => PP.multiTouchPanning,
              set: (PP, JP) => {
                PP.multiTouchPanning = JP
              }
            },
            metadata: vP
          }, wP, IP), (0, AP.j)(null, null, sP, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: PP => "multiTouchPanAndZoom" in PP,
              get: PP => PP.multiTouchPanAndZoom,
              set: (PP, JP) => {
                PP.multiTouchPanAndZoom = JP
              }
            },
            metadata: vP
          }, gP, jP), vP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vP
          })
        })(), PP
      })(),
      hP = (() => {
        var PP;
        let JP, RP, sP, SP, GP, lP, wP, IP = TP,
          gP = [],
          jP = [],
          vP = [],
          yP = [],
          zP = [],
          pP = [],
          xP = [],
          LP = [],
          HP = [],
          ZP = [],
          nP = [],
          DP = [],
          hP = [],
          aP = [];
        return PP = class extends IP {
          constructor() {
            super(...arguments), this.buttons = (0, AP.l)(this, gP, [0, 1, 2]), this.angularSensibilityX = ((0, AP.l)(this, jP), (0, AP.l)(this, vP, 1e3)), this.angularSensibilityY = ((0, AP.l)(this, yP), (0, AP.l)(this, zP, 1e3)), this.pinchPrecision = ((0, AP.l)(this, pP), (0, AP.l)(this, xP, 12)), this.pinchDeltaPercentage = ((0, AP.l)(this, LP), (0, AP.l)(this, HP, 0)), this.useNaturalPinchZoom = ((0, AP.l)(this, ZP), (0, AP.l)(this, nP, !1)), this.panningSensibility = ((0, AP.l)(this, DP), (0, AP.l)(this, hP, 1e3)), this.pinchInwards = ((0, AP.l)(this, aP), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(PP, JP) {
            if (PP && JP) {
              const RP = JP.x - PP.x,
                AP = JP.y - PP.y,
                fP = this.camera.movement.input.getEntry("pointer", "pan"),
                sP = fP?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== sP && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -RP * sP, this.camera.movement.panAccumulatedPixels.y += AP * sP)
            }
          }
          _computePinchZoom(JP, RP) {
            const AP = this.camera.radius || PP.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = AP * Math.sqrt(JP) / Math.sqrt(RP);
            else if (this.pinchDeltaPercentage) {
              const PP = .001 * (RP - JP) * AP * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += PP
            } else {
              const PP = (RP - JP) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += PP
            }
          }
          onTouch(PP, JP, RP) {
            const AP = this._activeEntry ?? (this.camera.Ky().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (AP)
              if ("pan" === AP.interaction) {
                const PP = AP.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== PP && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -JP * PP, this.camera.movement.panAccumulatedPixels.y += RP * PP)
              } else if ("rotate" === AP.interaction) {
              const PP = AP.mPP ?? AP.sensitivity ?? 1 / this.angularSensibilityX,
                fP = AP.OPP ?? AP.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -JP * PP, this.camera.movement.rotationAccumulatedPixels.y += -RP * fP
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(PP, JP, RP, AP, fP, sP) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(AP) - Math.sqrt(RP)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(PP, JP, RP, AP, fP, sP)
          }
          onButtonDown(PP) {
            this._pointerConditions.button = PP.button, this._pointerModifiers.ctrl = PP.ctrlKey, this._pointerModifiers.alt = PP.altKey, this._pointerModifiers.shift = PP.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(PP)
          }
          onButtonUp(PP) {
            this._activeEntry = null, super.onButtonUp(PP)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const TP = "function" === typeof Symbol && Symbol.metadata ? Object.create(IP[Symbol.metadata] ?? null) : void 0;
          JP = [(0, fP.F)()], RP = [(0, fP.F)()], sP = [(0, fP.F)()], SP = [(0, fP.F)()], GP = [(0, fP.F)()], lP = [(0, fP.F)()], wP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: PP => "buttons" in PP,
              get: PP => PP.buttons,
              set: (PP, JP) => {
                PP.buttons = JP
              }
            },
            metadata: TP
          }, gP, jP), (0, AP.j)(null, null, RP, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: PP => "angularSensibilityX" in PP,
              get: PP => PP.angularSensibilityX,
              set: (PP, JP) => {
                PP.angularSensibilityX = JP
              }
            },
            metadata: TP
          }, vP, yP), (0, AP.j)(null, null, sP, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: PP => "angularSensibilityY" in PP,
              get: PP => PP.angularSensibilityY,
              set: (PP, JP) => {
                PP.angularSensibilityY = JP
              }
            },
            metadata: TP
          }, zP, pP), (0, AP.j)(null, null, SP, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: PP => "pinchPrecision" in PP,
              get: PP => PP.pinchPrecision,
              set: (PP, JP) => {
                PP.pinchPrecision = JP
              }
            },
            metadata: TP
          }, xP, LP), (0, AP.j)(null, null, GP, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: PP => "pinchDeltaPercentage" in PP,
              get: PP => PP.pinchDeltaPercentage,
              set: (PP, JP) => {
                PP.pinchDeltaPercentage = JP
              }
            },
            metadata: TP
          }, HP, ZP), (0, AP.j)(null, null, lP, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: PP => "useNaturalPinchZoom" in PP,
              get: PP => PP.useNaturalPinchZoom,
              set: (PP, JP) => {
                PP.useNaturalPinchZoom = JP
              }
            },
            metadata: TP
          }, nP, DP), (0, AP.j)(null, null, wP, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: PP => "panningSensibility" in PP,
              get: PP => PP.panningSensibility,
              set: (PP, JP) => {
                PP.panningSensibility = JP
              }
            },
            metadata: TP
          }, hP, aP), TP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: TP
          })
        })(), PP.MinimumRadiusForPinch = .001, PP
      })();
    ZP.c.ArcRotateCameraPointersInput = hP;
    var aP = RP(44731);
    let YP = (() => {
      var PP;
      let JP, RP, sP, GP, lP, wP, IP, gP, jP, vP, yP, zP = [],
        pP = [],
        xP = [],
        LP = [],
        HP = [],
        ZP = [],
        DP = [],
        TP = [],
        hP = [],
        YP = [],
        iP = [],
        WP = [],
        mP = [],
        OP = [],
        rP = [],
        XP = [],
        oP = [],
        NP = [],
        cP = [],
        FP = [],
        kP = [];
      return PP = class {
        constructor() {
          this.camera = (0, AP.l)(this, zP), this.keysUp = (0, AP.l)(this, pP, [38]), this.keysDown = ((0, AP.l)(this, xP), (0, AP.l)(this, LP, [40])), this.keysLeft = ((0, AP.l)(this, HP), (0, AP.l)(this, ZP, [37])), this.keysRight = ((0, AP.l)(this, DP), (0, AP.l)(this, TP, [39])), this.keysReset = ((0, AP.l)(this, hP), (0, AP.l)(this, YP, [220])), this.keysZoomIn = ((0, AP.l)(this, iP), (0, AP.l)(this, WP, [187, 107])), this.keysZoomOut = ((0, AP.l)(this, mP), (0, AP.l)(this, OP, [189, 109])), this.panningSensibility = ((0, AP.l)(this, rP), (0, AP.l)(this, XP, 50)), this.zoomingSensibility = ((0, AP.l)(this, oP), (0, AP.l)(this, NP, 25)), this.angularSpeed = ((0, AP.l)(this, cP), (0, AP.l)(this, FP, .01)), this._useAltToZoom = ((0, AP.l)(this, kP), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new SP.o, this._panDirection = new SP.o
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(PP) {
          this._useAltToZoom = PP, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const PP = this.camera.movement.input,
            JP = PP.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && JP ? PP.inputMap.splice(PP.inputMap.indexOf(JP), 1) : this._useAltToZoom && !JP && PP.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(PP) {
          PP = nP.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.YM(), this._engine = this._scene.Ky(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((JP => {
            const RP = JP.event;
            if (!RP.metaKey)
              if (JP.type === aP.d.KEYDOWN) {
                if (this._ctrlPressed = RP.ctrlKey, this._altPressed = RP.altKey, -1 !== this.keysUp.indexOf(RP.keyCode) || -1 !== this.keysDown.indexOf(RP.keyCode) || -1 !== this.keysLeft.indexOf(RP.keyCode) || -1 !== this.keysRight.indexOf(RP.keyCode) || -1 !== this.keysReset.indexOf(RP.keyCode) || -1 !== this.keysZoomIn.indexOf(RP.keyCode) || -1 !== this.keysZoomOut.indexOf(RP.keyCode)) {
                  -1 === this._keys.indexOf(RP.keyCode) && this._keys.push(RP.keyCode), RP.preventDefault && (PP || RP.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(RP.keyCode) || -1 !== this.keysDown.indexOf(RP.keyCode) || -1 !== this.keysLeft.indexOf(RP.keyCode) || -1 !== this.keysRight.indexOf(RP.keyCode) || -1 !== this.keysReset.indexOf(RP.keyCode) || -1 !== this.keysZoomIn.indexOf(RP.keyCode) || -1 !== this.keysZoomOut.indexOf(RP.keyCode)) {
              const JP = this._keys.indexOf(RP.keyCode);
              JP >= 0 && this._keys.splice(JP, 1), RP.preventDefault && (PP || RP.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const PP = this.camera,
              JP = PP.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const RP = this._rotateDirection.set(0, 0),
              AP = this._panDirection.set(0, 0);
            let fP = 0,
              sP = 0;
            for (let SP = 0; SP < this._keys.length; SP++) {
              const GP = this._keys[SP];
              if (this._keyboardConditions.key = GP, -1 === this.keysReset.indexOf(GP)) {
                const PP = JP.resolveInteraction("keyboard", this._keyboardConditions);
                if (PP)
                  if ("pan" === PP.interaction) sP = Math.max(sP, PP.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(GP) ? AP.x -= 1 : -1 !== this.keysRight.indexOf(GP) ? AP.x += 1 : -1 !== this.keysUp.indexOf(GP) ? AP.y += 1 : -1 !== this.keysDown.indexOf(GP) && (AP.y -= 1);
                  else if ("zoom" === PP.interaction) {
                  const RP = PP.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(GP) || -1 !== this.keysZoomIn.indexOf(GP) ? JP.handlers.zoom(RP) : -1 === this.keysDown.indexOf(GP) && -1 === this.keysZoomOut.indexOf(GP) || JP.handlers.zoom(-RP)
                } else "rotate" === PP.interaction && (fP = Math.max(fP, PP.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(GP) ? RP.x -= 1 : -1 !== this.keysRight.indexOf(GP) ? RP.x += 1 : -1 !== this.keysUp.indexOf(GP) ? RP.y -= 1 : -1 !== this.keysDown.indexOf(GP) && (RP.y += 1))
              } - 1 !== this.keysReset.indexOf(GP) && PP.useInputToRestoreState && PP.restoreState()
            }
            0 === RP.x && 0 === RP.y || (RP.normalize().scaleInPlace(fP), JP.handlers.rotate(RP.x, RP.y)), 0 === AP.x && 0 === AP.y || (AP.normalize().scaleInPlace(sP), JP.handlers.pan(AP.x, AP.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const SP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [(0, fP.F)()], RP = [(0, fP.F)()], sP = [(0, fP.F)()], GP = [(0, fP.F)()], lP = [(0, fP.F)()], wP = [(0, fP.F)()], IP = [(0, fP.F)()], gP = [(0, fP.F)()], jP = [(0, fP.F)()], vP = [(0, fP.F)()], yP = [(0, fP.F)()], (0, AP.j)(PP, null, yP, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: PP => "useAltToZoom" in PP,
            get: PP => PP.useAltToZoom
          },
          metadata: SP
        }, null, zP), (0, AP.j)(null, null, JP, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysUp" in PP,
            get: PP => PP.keysUp,
            set: (PP, JP) => {
              PP.keysUp = JP
            }
          },
          metadata: SP
        }, pP, xP), (0, AP.j)(null, null, RP, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysDown" in PP,
            get: PP => PP.keysDown,
            set: (PP, JP) => {
              PP.keysDown = JP
            }
          },
          metadata: SP
        }, LP, HP), (0, AP.j)(null, null, sP, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysLeft" in PP,
            get: PP => PP.keysLeft,
            set: (PP, JP) => {
              PP.keysLeft = JP
            }
          },
          metadata: SP
        }, ZP, DP), (0, AP.j)(null, null, GP, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysRight" in PP,
            get: PP => PP.keysRight,
            set: (PP, JP) => {
              PP.keysRight = JP
            }
          },
          metadata: SP
        }, TP, hP), (0, AP.j)(null, null, lP, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysReset" in PP,
            get: PP => PP.keysReset,
            set: (PP, JP) => {
              PP.keysReset = JP
            }
          },
          metadata: SP
        }, YP, iP), (0, AP.j)(null, null, wP, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysZoomIn" in PP,
            get: PP => PP.keysZoomIn,
            set: (PP, JP) => {
              PP.keysZoomIn = JP
            }
          },
          metadata: SP
        }, WP, mP), (0, AP.j)(null, null, IP, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysZoomOut" in PP,
            get: PP => PP.keysZoomOut,
            set: (PP, JP) => {
              PP.keysZoomOut = JP
            }
          },
          metadata: SP
        }, OP, rP), (0, AP.j)(null, null, gP, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: PP => "panningSensibility" in PP,
            get: PP => PP.panningSensibility,
            set: (PP, JP) => {
              PP.panningSensibility = JP
            }
          },
          metadata: SP
        }, XP, oP), (0, AP.j)(null, null, jP, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: PP => "zoomingSensibility" in PP,
            get: PP => PP.zoomingSensibility,
            set: (PP, JP) => {
              PP.zoomingSensibility = JP
            }
          },
          metadata: SP
        }, NP, cP), (0, AP.j)(null, null, vP, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: PP => "angularSpeed" in PP,
            get: PP => PP.angularSpeed,
            set: (PP, JP) => {
              PP.angularSpeed = JP
            }
          },
          metadata: SP
        }, FP, kP), SP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: SP
        })
      })(), PP
    })();
    ZP.c.ArcRotateCameraKeyboardMoveInput = YP;
    var iP = RP(41688),
      WP = RP(44740);
    let mP = (() => {
      var PP;
      let JP, RP, sP, lP = [],
        wP = [],
        gP = [],
        vP = [],
        yP = [],
        zP = [];
      return PP = class {
        constructor() {
          this.wheelPrecision = (0, AP.l)(this, lP, 3), this.zoomToMouseLocation = ((0, AP.l)(this, wP), (0, AP.l)(this, gP, !1)), this.wheelDeltaPercentage = ((0, AP.l)(this, vP), (0, AP.l)(this, yP, 0)), this.customComputeDeltaFromMouseWheel = ((0, AP.l)(this, zP), null), this._viewOffset = new SP.s(0, 0, 0), this._globalOffset = new SP.s(0, 0, 0), this._inertialPanning = SP.s.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(PP, JP) {
          let RP;
          const AP = .01 * PP * this.wheelDeltaPercentage * JP;
          return RP = PP > 0 ? AP / (1 + this.wheelDeltaPercentage) : AP * (1 + this.wheelDeltaPercentage), RP
        }
        attachControl(PP) {
          PP = nP.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = JP => {
            if (JP.type !== IP.b.POINTERWHEEL) return;
            const RP = JP.event;
            let AP;
            const fP = RP.deltaMode === WP.c.DOM_DELTA_LINE ? 40 : 1,
              sP = -RP.deltaY * fP;
            if (this.customComputeDeltaFromMouseWheel) AP = this.customComputeDeltaFromMouseWheel(sP, this, RP);
            else if (this.wheelDeltaPercentage) {
              if (AP = this._computeDeltaFromMouseWheelLegacyEvent(sP, this.camera.radius), AP > 0) {
                const PP = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let JP = this.camera.radius,
                  RP = PP + AP;
                for (let AP = 0; AP < 20 && !(JP <= RP) && !(Math.abs(RP * this.camera.inertia) < .001); AP++) JP -= RP, RP *= this.camera.inertia;
                JP = (0, GP.Clamp)(JP, 0, Number.MAX_VALUE), AP = this._computeDeltaFromMouseWheelLegacyEvent(sP, JP)
              }
            } else {
              const PP = this.camera.movement.input.getEntry("wheel", "zoom");
              AP = sP * (PP?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            AP && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(AP)) : this.camera.movement.zoomAccumulatedPixels += AP), RP.preventDefault && (PP || RP.preventDefault())
          }, this._observer = this.camera.YM()._inputManager._addCameraPointerObserver(this._wheel, IP.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.BRP(0)
        }
        detachControl() {
          this._observer && (this.camera.YM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const PP = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(PP.inertialAlphaOffset) + Math.abs(PP.inertialBetaOffset) + Math.abs(PP.inertialRadiusOffset)) {
            this._updateHitPlane(), PP.target.addInPlace(this._inertialPanning), PP.radius -= this._zoomToMouseRadiusOffset;
            const JP = PP.movement.getFrameIndependentDecay(PP.inertia);
            this._inertialPanning.scaleInPlace(JP), this._zoomToMouseRadiusOffset *= JP, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < jP.e && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const PP = this.camera,
            JP = PP.target.subtract(PP.position);
          this._hitPlane = iP.b.FromPositionAndNormal(PP.target, JP)
        }
        _getPosition() {
          const PP = this.camera,
            JP = PP.YM(),
            RP = JP.createPickingRay(JP.pointerX, JP.pointerY, SP.d.Identity(), PP, !1);
          0 === PP.targetScreenOffset.x && 0 === PP.targetScreenOffset.y || (this._viewOffset.set(PP.targetScreenOffset.x, PP.targetScreenOffset.y, 0), PP.getViewMatrix().invertToRef(PP._cameraTransformMatrix), this._globalOffset = SP.s.TransformNormal(this._viewOffset, PP._cameraTransformMatrix), RP.origin.addInPlace(this._globalOffset));
          let AP = 0;
          return this._hitPlane && (AP = RP.intersectsPlane(this._hitPlane) ?? 0), RP.origin.addInPlace(RP.direction.scaleInPlace(AP))
        }
        _zoomToMouse(PP) {
          const JP = this.camera,
            RP = 1 - JP.inertia,
            AP = JP.movement.getFrameIndependentInputScale(JP.inertia);
          if (JP.lowerRadiusLimit) {
            const fP = JP.lowerRadiusLimit ?? 0;
            JP.radius - (this._zoomToMouseRadiusOffset + PP * AP) / RP < fP && (PP = ((JP.radius - fP) * RP - this._zoomToMouseRadiusOffset) / AP)
          }
          if (JP.upperRadiusLimit) {
            const fP = JP.upperRadiusLimit ?? 0;
            JP.radius - (this._zoomToMouseRadiusOffset + PP * AP) / RP > fP && (PP = ((JP.radius - fP) * RP - this._zoomToMouseRadiusOffset) / AP)
          }
          const fP = PP / RP / JP.radius,
            sP = this._getPosition(),
            GP = SP.m.Cy[6];
          sP.subtractToRef(JP.target, GP), GP.scaleInPlace(fP), GP.scaleInPlace(RP), GP.scaleInPlace(AP), this._inertialPanning.addInPlace(GP), this._zoomToMouseRadiusOffset += PP * AP
        }
        _zeroIfClose(PP) {
          Math.abs(PP.x) < jP.e && (PP.x = 0), Math.abs(PP.y) < jP.e && (PP.y = 0), Math.abs(PP.z) < jP.e && (PP.z = 0)
        }
      }, (() => {
        const SP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [(0, fP.F)()], RP = [(0, fP.F)()], sP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelPrecision" in PP,
            get: PP => PP.wheelPrecision,
            set: (PP, JP) => {
              PP.wheelPrecision = JP
            }
          },
          metadata: SP
        }, lP, wP), (0, AP.j)(null, null, RP, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: PP => "zoomToMouseLocation" in PP,
            get: PP => PP.zoomToMouseLocation,
            set: (PP, JP) => {
              PP.zoomToMouseLocation = JP
            }
          },
          metadata: SP
        }, gP, vP), (0, AP.j)(null, null, sP, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelDeltaPercentage" in PP,
            get: PP => PP.wheelDeltaPercentage,
            set: (PP, JP) => {
              PP.wheelDeltaPercentage = JP
            }
          },
          metadata: SP
        }, yP, zP), SP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: SP
        })
      })(), PP
    })();
    ZP.c.ArcRotateCameraMouseWheelInput = mP;
    var OP, rP, XP = RP(44430);
    class oP extends ZP.e {
      constructor(PP) {
        super(PP)
      }
      addMouseWheel() {
        return this.add(new mP), this
      }
      addPointers() {
        return this.add(new hP), this
      }
      addKeyboard() {
        return this.add(new YP), this
      }
    }(OP = oP.prototype).addVRDeviceOrientation ?? (OP.addVRDeviceOrientation = (0, XP.j)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (rP = oP.prototype).addGamepad ?? (rP.addGamepad = (0, XP.j)("ArcRotateCameraInputsManager", "addGamepad"));
    var NP = RP(41014),
      cP = RP(44779),
      FP = RP(44786);
    class kP extends cP.d {
      constructor(PP, JP, RP) {
        super(PP, JP, RP), this.input = new FP.d({
          pan: (PP, JP) => {
            this.panAccumulatedPixels.x += PP, this.panAccumulatedPixels.y += JP
          },
          rotate: (PP, JP) => {
            this.rotationAccumulatedPixels.x += PP, this.rotationAccumulatedPixels.y += JP
          },
          zoom: PP => {
            this.zoomAccumulatedPixels += PP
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

    function qP(PP, JP) {
      return isNaN(PP) ? JP : PP
    }
    let eP = (() => {
        var PP;
        let JP, RP, lP, IP, gP, yP, zP, ZP, DP, TP, hP, aP, YP, iP, WP, mP, OP, rP, XP, NP, cP, FP, eP, dP, KP, BP, QP, CP, MP = HP.g,
          UP = [],
          tP = [],
          bP = [],
          VP = [],
          EP = [],
          uP = [],
          PJ = [],
          JJ = [],
          RJ = [],
          AJ = [],
          fJ = [],
          sJ = [],
          SJ = [],
          GJ = [],
          lJ = [],
          wJ = [],
          IJ = [],
          gJ = [],
          jJ = [],
          vJ = [],
          yJ = [],
          zJ = [],
          pJ = [],
          xJ = [],
          LJ = [],
          HJ = [],
          ZJ = [],
          nJ = [],
          DJ = [],
          TJ = [],
          hJ = [],
          aJ = [],
          YJ = [],
          iJ = [],
          WJ = [],
          mJ = [],
          OJ = [],
          rJ = [],
          XJ = [],
          oJ = [],
          NJ = [],
          cJ = [],
          FJ = [],
          kJ = [],
          qJ = [],
          eJ = [],
          dJ = [];
        return PP = class extends MP {
          get target() {
            return this.Fg
          }
          set target(PP) {
            this.setTarget(PP)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(PP) {
            PP && this.setTarget(PP)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(PP) {
            this.setPosition(PP)
          }
          set upVector(PP) {
            this._upToYMatrix || (this._yToUpMatrix = new SP.d, this._upToYMatrix = new SP.d, this._upVector = SP.s.Zero()), PP.normalize(), this._upVector.Wk(PP), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            SP.d.RotationAlignToRef(SP.s.UpReadOnly, this._upVector, this._yToUpMatrix), SP.d.RotationAlignToRef(this._upVector, SP.s.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const PP = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(PP) < this._rotationEpsilon ? 0 : PP
          }
          set inertialAlphaOffset(PP) {
            this._inertialAlphaOffset = PP, 0 === PP && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const PP = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(PP) < this._rotationEpsilon ? 0 : PP
          }
          set inertialBetaOffset(PP) {
            this._inertialBetaOffset = PP, 0 === PP && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const PP = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(PP) < this._rotationEpsilon ? 0 : PP
          }
          set inertialRadiusOffset(PP) {
            this._inertialRadiusOffset = PP, 0 === PP && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(PP) {
            this._panningInertia = PP, this.movement && (this.movement.panInertia = PP)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(PP) {
            this._inertia = PP, this.movement && (this.movement.rotationInertia = PP, this.movement.zoomInertia = PP)
          }
          get angularSensibilityX() {
            const PP = this.inputs.attached.pointers;
            return PP ? PP.angularSensibilityX : 0
          }
          set angularSensibilityX(PP) {
            const JP = this.inputs.attached.pointers;
            JP && (JP.angularSensibilityX = PP)
          }
          get angularSensibilityY() {
            const PP = this.inputs.attached.pointers;
            return PP ? PP.angularSensibilityY : 0
          }
          set angularSensibilityY(PP) {
            const JP = this.inputs.attached.pointers;
            JP && (JP.angularSensibilityY = PP)
          }
          get pinchPrecision() {
            const PP = this.inputs.attached.pointers;
            return PP ? PP.pinchPrecision : 0
          }
          set pinchPrecision(PP) {
            const JP = this.inputs.attached.pointers;
            JP && (JP.pinchPrecision = PP)
          }
          get pinchDeltaPercentage() {
            const PP = this.inputs.attached.pointers;
            return PP ? PP.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(PP) {
            const JP = this.inputs.attached.pointers;
            JP && (JP.pinchDeltaPercentage = PP)
          }
          get useNaturalPinchZoom() {
            const PP = this.inputs.attached.pointers;
            return !!PP && PP.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(PP) {
            const JP = this.inputs.attached.pointers;
            JP && (JP.useNaturalPinchZoom = PP)
          }
          get panningSensibility() {
            const PP = this.inputs.attached.pointers;
            return PP ? PP.panningSensibility : 0
          }
          set panningSensibility(PP) {
            const JP = this.inputs.attached.pointers;
            JP && (JP.panningSensibility = PP)
          }
          get keysUp() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysUp : []
          }
          set keysUp(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysUp = PP)
          }
          get keysDown() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysDown : []
          }
          set keysDown(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysDown = PP)
          }
          get keysLeft() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysLeft : []
          }
          set keysLeft(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysLeft = PP)
          }
          get keysRight() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysRight : []
          }
          set keysRight(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysRight = PP)
          }
          get wheelPrecision() {
            const PP = this.inputs.attached.mousewheel;
            return PP ? PP.wheelPrecision : 0
          }
          set wheelPrecision(PP) {
            const JP = this.inputs.attached.mousewheel;
            JP && (JP.wheelPrecision = PP)
          }
          get zoomToMouseLocation() {
            const PP = this.inputs.attached.mousewheel;
            return !!PP && PP.zoomToMouseLocation
          }
          set zoomToMouseLocation(PP) {
            const JP = this.inputs.attached.mousewheel;
            JP && (JP.zoomToMouseLocation = PP)
          }
          get wheelDeltaPercentage() {
            const PP = this.inputs.attached.mousewheel;
            return PP ? PP.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(PP) {
            const JP = this.inputs.attached.mousewheel;
            JP && (JP.wheelDeltaPercentage = PP)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(PP) {
            this._useCtrlForPanningInternal = PP;
            const JP = this.movement.input,
              RP = JP.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !PP && RP ? JP.inputMap.splice(JP.inputMap.indexOf(RP), 1) : PP && !RP && JP.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const AP = JP.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !PP && AP ? JP.inputMap.splice(JP.inputMap.indexOf(AP), 1) : PP && !AP && JP.addEntry({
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
          set _panningMouseButton(PP) {
            this._panningMouseButtonInternal = PP;
            const JP = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            JP && (JP.button = PP)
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
          set useBouncingBehavior(PP) {
            PP !== this.useBouncingBehavior && (PP ? (this._bouncingBehavior = new pP, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(PP) {
            PP !== this.useFramingBehavior && (PP ? (this._framingBehavior = new xP, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(PP) {
            PP !== this.useAutoRotationBehavior && (PP ? (this._autoRotationBehavior = new vP, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(PP, JP, RP, fP, GP, lP) {
            var wP;
            let IP = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(PP, SP.s.Zero(), lP, IP), wP = this, this.alpha = ((0, AP.l)(this, UP), (0, AP.l)(this, tP, void 0)), this.beta = ((0, AP.l)(this, bP), (0, AP.l)(this, VP, void 0)), this.radius = ((0, AP.l)(this, EP), (0, AP.l)(this, uP, void 0)), this.overrideCloneAlphaBetaRadius = ((0, AP.l)(this, PJ), (0, AP.l)(this, JJ, void 0)), this.Fg = ((0, AP.l)(this, RJ), (0, AP.l)(this, AJ, void 0)), this._targetHost = ((0, AP.l)(this, fJ), (0, AP.l)(this, sJ, void 0)), this._upToYMatrix = (0, AP.l)(this, SJ), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, AP.l)(this, GJ, null), this.upperAlphaLimit = ((0, AP.l)(this, lJ), (0, AP.l)(this, wJ, null)), this.lowerBetaLimit = ((0, AP.l)(this, IJ), (0, AP.l)(this, gJ, .01)), this.upperBetaLimit = ((0, AP.l)(this, jJ), (0, AP.l)(this, vJ, Math.PI - .01)), this.lowerRadiusLimit = ((0, AP.l)(this, yJ), (0, AP.l)(this, zJ, null)), this.upperRadiusLimit = ((0, AP.l)(this, pJ), (0, AP.l)(this, xJ, null)), this.lowerTargetYLimit = ((0, AP.l)(this, LJ), (0, AP.l)(this, HJ, -1 / 0)), this.inertialPanningX = ((0, AP.l)(this, ZJ), (0, AP.l)(this, nJ, 0)), this.inertialPanningY = ((0, AP.l)(this, DJ), (0, AP.l)(this, TJ, 0)), this.pinchToPanMaxDistance = ((0, AP.l)(this, hJ), (0, AP.l)(this, aJ, 20)), this.panningDistanceLimit = ((0, AP.l)(this, YJ), (0, AP.l)(this, iJ, null)), this.panningOriginTarget = ((0, AP.l)(this, WJ), (0, AP.l)(this, mJ, SP.s.Zero())), this._panningInertia = ((0, AP.l)(this, OJ), .9), this._inertia = .9, this.zoomOnFactor = (0, AP.l)(this, rJ, 1), this.targetScreenOffset = ((0, AP.l)(this, XJ), (0, AP.l)(this, oJ, SP.o.Zero())), this.allowUpsideDown = ((0, AP.l)(this, NJ), (0, AP.l)(this, cJ, !0)), this.useInputToRestoreState = ((0, AP.l)(this, FJ), (0, AP.l)(this, kJ, !0)), this.restoreStateInterpolationFactor = ((0, AP.l)(this, qJ), (0, AP.l)(this, eJ, 0)), this._currentInterpolationFactor = ((0, AP.l)(this, dJ), 0), this._viewMatrix = new SP.d, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new SP.s(1, 1, 0), this._transformedDirection = new SP.s, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new sP.b, this.checkCollisions = !1, this.collisionRadius = new SP.s(.5, .5, .5), this._previousPosition = SP.s.Zero(), this._collisionVelocity = SP.s.Zero(), this._newPosition = SP.s.Zero(), this._computationVector = SP.s.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new SP.s(NaN, NaN, NaN), this._goalTargetScreenOffset = new SP.o(NaN, NaN), this._onCollisionPositionChange = function(PP, JP) {
              let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              RP ? (wP.setPosition(JP), wP.Nj && wP.Nj(RP)) : wP._previousPosition.Wk(wP._position);
              const AP = Math.cos(wP.alpha),
                fP = Math.sin(wP.alpha),
                sP = Math.cos(wP.beta);
              let SP = Math.sin(wP.beta);
              0 === SP && (SP = 1e-4);
              const GP = wP._getTargetPosition();
              wP._computationVector.nAP(wP.radius * AP * SP, wP.radius * sP, wP.radius * fP * SP), GP.addToRef(wP._computationVector, wP._newPosition), wP._position.Wk(wP._newPosition);
              let lP = wP.upVector;
              wP.allowUpsideDown && wP.beta < 0 && (lP = lP.clone(), lP = lP.By()), wP._computeViewMatrix(wP._position, GP, lP), wP._viewMatrix.addAtIndex(12, wP.targetScreenOffset.x), wP._viewMatrix.addAtIndex(13, wP.targetScreenOffset.y), wP._collisionTriggered = !1
            }, this.Fg = SP.s.Zero(), GP && this.setTarget(GP), this.alpha = JP, this.beta = RP, this.radius = fP, this.getViewMatrix(), this.inputs = new oP(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new kP(this.YM(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Fg = new SP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = SP.o.Zero()
          }
          _updateCache(PP) {
            PP || super._updateCache(), this._cache.Fg.Wk(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.Wk(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const PP = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? PP.addToRef(this._targetBoundingCenter, this.Fg) : this.Fg.Wk(PP)
            }
            const PP = this._getLockedTargetPosition();
            return PP || this.Fg
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > jP.e && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              sP = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != sP ? this._currentInterpolationFactor = sP : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = qP(PP, this._goalAlpha), this._goalBeta = qP(JP, this._goalBeta), this._goalRadius = qP(RP, this._goalRadius), this._goalTarget.set(qP(AP.x, this._goalTarget.x), qP(AP.y, this._goalTarget.y), qP(AP.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(qP(fP.x, this._goalTargetScreenOffset.x), qP(fP.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, GP.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, GP.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, GP.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, GP.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Fg.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(PP, JP) {
            let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const fP = arguments;
            JP = nP.e.BackCompatCameraNoPreventDefault(fP), this._useCtrlForPanning = RP, this._panningMouseButton = AP, "boolean" === typeof fP[0] && (fP.length > 1 && (this._useCtrlForPanning = fP[1]), fP.length > 2 && (this._panningMouseButton = fP[2])), this.inputs.attachElement(JP), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(PP, JP, RP) {
            const AP = this.invertRotation ? -1 : 1;
            let fP = PP * this._calculateHandednessMultiplier();
            this.beta < 0 && (fP *= -1), this.alpha += fP * AP, this.beta += JP * AP, this.radius -= RP
          }
          _applyPanDelta(PP, JP) {
            const RP = SP.m.Cy[0].nAP(PP, JP, JP);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), RP.multiplyInPlace(this.panningAxis), SP.s.TransformNormalToRef(RP, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const PP = this.upVector,
                JP = SP.s.CrossToRef(this._transformedDirection, PP, this._transformedDirection);
              SP.s.CrossToRef(PP, JP, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Fg);
                SP.s.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Fg.Wk(this._transformedDirection)
              } else {
                if (this.parent) {
                  const PP = SP.m.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(PP), PP.transposeToRef(PP), SP.s.TransformCoordinatesToRef(this._transformedDirection, PP, this._transformedDirection)
                }
                this.Fg.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let PP = !1;
            this.movement.computeCurrentFrameDeltas();
            const JP = this.movement.rotationDeltaCurrentFrame,
              RP = this.movement.zoomDeltaCurrentFrame,
              AP = this.movement.panDeltaCurrentFrame;
            if (0 === JP.x && 0 === JP.y && 0 === RP && 0 === AP.x && 0 === AP.y || (PP = !0, 0 === JP.x && 0 === JP.y && 0 === RP || this._applyRotationAndZoomDelta(JP.x, JP.y, RP), 0 === AP.x && 0 === AP.y || this._applyPanDelta(AP.x, AP.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), PP = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const JP = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < JP && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < JP && (this.inertialPanningY = 0), PP = !0
            }
            if (PP) this.stopInterpolation();
            else if (this._isInterpolating) {
              let PP = !1;
              const JP = this._scene.Ky().getDeltaTime() / 1e3,
                RP = 1 - Math.pow(2, -JP / this._currentInterpolationFactor),
                AP = qP(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const JP = SP.m.Cy[0].set(qP(this._goalTarget.x, this.Fg.x), qP(this._goalTarget.y, this.Fg.y), qP(this._goalTarget.z, this.Fg.z));
                SP.s.LerpToRef(this.target, JP, RP, this.Fg), 10 * SP.s.Distance(this.target, JP) / AP < jP.e ? (this._goalTarget.set(NaN, NaN, NaN), this.target.Wk(JP), this.setTarget(this.target, !1, !0, !0)) : PP = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const JP = SP.g.RotationAlphaBetaGammaToRef(qP(this._goalAlpha, this.alpha), qP(this._goalBeta, this.beta), 0, SP.m.Quaternion[0]),
                  AP = SP.g.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, SP.m.Quaternion[1]),
                  fP = SP.g.SlerpToRef(AP, JP, RP, SP.m.Quaternion[2]);
                fP.normalize();
                const sP = fP.toAlphaBetaGammaToRef(SP.m.Cy[0]);
                if (this.alpha = sP.x, this.beta = sP.y, fP.isApprox(JP, jP.e / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const PP = JP.toAlphaBetaGammaToRef(SP.m.Cy[0]);
                  this.alpha = PP.x, this.beta = PP.y
                } else PP = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (AP - this.radius) * RP, Math.abs(AP / this.radius - 1) < jP.e ? (this._goalRadius = NaN, this.radius = AP) : PP = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const JP = SP.m.Vector2[0].set(qP(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), qP(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                SP.o.LerpToRef(this.targetScreenOffset, JP, RP, this.targetScreenOffset), SP.o.Distance(this.targetScreenOffset, JP) < jP.e ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.Wk(JP)) : PP = !0
              }
              this._isInterpolating = PP
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || SP.s.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const PP = this.alpha;
            var JP, RP;
            this.alpha = function(PP) {
              let JP = Math.PI / 2;
              return 0 === PP.x && 0 === PP.z || (JP = Math.acos(PP.x / Math.sqrt(Math.pow(PP.x, 2) + Math.pow(PP.z, 2)))), PP.z < 0 && (JP = 2 * Math.PI - JP), JP
            }(this._computationVector), this.beta = (JP = this._computationVector.y, RP = this.radius, Math.acos(JP / RP));
            const AP = Math.round((PP - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * AP * Math.PI, this._checkLimits()
          }
          setPosition(PP) {
            this._position.equals(PP) || (this._position.Wk(PP), this.rebuildAnglesAndRadius())
          }
          setTarget(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (AP = this.overrideCloneAlphaBetaRadius ?? AP, PP.computeWorldMatrix) JP && PP.yE ? this._targetBoundingCenter = PP.yE().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, PP.computeWorldMatrix(), this._targetHost = PP, this.Fg = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const JP = PP,
                AP = this._getTargetPosition();
              if (AP && !RP && AP.equals(JP)) return;
              this._targetHost = null, this.Fg = JP, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            AP || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const PP = Math.cos(this.alpha),
              JP = Math.sin(this.alpha),
              RP = Math.cos(this.beta);
            let AP = Math.sin(this.beta);
            0 === AP && (AP = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const fP = this._getTargetPosition();
            if (this._computationVector.nAP(this.radius * PP * AP, this.radius * RP, this.radius * JP * AP), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || SP.s.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), fP.addToRef(this._computationVector, this._newPosition), this.YM().collisionsEnabled && this.checkCollisions) {
              const PP = this.YM().collisionCoordinator;
              this._collider || (this._collider = PP.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, PP.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.Wk(this._newPosition);
              let PP = this.upVector;
              this.allowUpsideDown && AP < 0 && (PP = PP.By()), this._computeViewMatrix(this._position, fP, PP), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.Wk(fP), this._viewMatrix
          }
          zoomOn(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            PP = PP || this.YM().meshes;
            const RP = wP.c.MinMax(PP);
            let AP = this._calculateLowerRadiusFromModelBoundingSphere(RP.min, RP.max);
            if (AP = Math.max(Math.min(AP, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = AP * this.zoomOnFactor, this.mode === LP.e.ORTHOGRAPHIC_CAMERA) {
              const PP = this.YM().Ky().getAspectRatio(this),
                JP = AP * this.zoomOnFactor / 2;
              this.orthoLeft = -JP * PP, this.orthoRight = JP * PP, this.orthoBottom = -JP, this.orthoTop = JP
            }
            this.focusOn({
              min: RP.min,
              max: RP.max,
              distance: AP
            }, JP)
          }
          focusOn(PP) {
            let JP, RP, AP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === PP.min) {
              const AP = PP || this.YM().meshes;
              JP = wP.c.MinMax(AP), RP = SP.s.Distance(JP.min, JP.max)
            } else {
              JP = PP, RP = PP.distance
            }
            this.Fg = wP.c.Center(JP), AP || (this.maxZ = 2 * RP)
          }
          createRigCamera(JP, RP) {
            let AP = 0;
            switch (this.cameraRigMode) {
              case LP.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case LP.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case LP.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case LP.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case LP.e.RIG_MODE_VR:
                AP = this._cameraRigParams.stereoHalfAngle * (0 === RP ? 1 : -1);
                break;
              case LP.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                AP = this._cameraRigParams.stereoHalfAngle * (0 === RP ? -1 : 1)
            }
            const fP = new PP(JP, this.alpha + AP, this.beta, this.radius, this.Fg, this.YM());
            return fP._cameraRigParams = {}, fP.isRigCamera = !0, fP.rigParent = this, fP.upVector = this.upVector, fP.mode = this.mode, fP.orthoLeft = this.orthoLeft, fP.orthoRight = this.orthoRight, fP.orthoBottom = this.orthoBottom, fP.orthoTop = this.orthoTop, fP
          }
          _updateRigCameras() {
            const PP = this._rigCameras[0],
              JP = this._rigCameras[1];
            switch (PP.beta = JP.beta = this.beta, this.cameraRigMode) {
              case LP.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case LP.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case LP.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case LP.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case LP.e.RIG_MODE_VR:
                PP.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, JP.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case LP.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                PP.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, JP.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(PP, JP) {
            let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const AP = SP.s.Distance(PP, JP),
              fP = this.YM().Ky().getAspectRatio(this),
              sP = Math.tan(this.fov / 2),
              GP = sP * fP,
              lP = .5 * AP * RP,
              wP = lP * Math.sqrt(1 + 1 / (GP * GP)),
              IP = lP * Math.sqrt(1 + 1 / (sP * sP));
            return Math.max(wP, IP)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(MP[Symbol.metadata] ?? null) : void 0;
          JP = [(0, fP.F)()], RP = [(0, fP.F)()], lP = [(0, fP.F)()], IP = [(0, fP.F)()], gP = [(0, fP.D)("target")], yP = [(0, fP.t)("targetHost")], zP = [(0, fP.F)()], ZP = [(0, fP.F)()], DP = [(0, fP.F)()], TP = [(0, fP.F)()], hP = [(0, fP.F)()], aP = [(0, fP.F)()], YP = [(0, fP.F)()], iP = [(0, fP.F)()], WP = [(0, fP.F)()], mP = [(0, fP.F)()], OP = [(0, fP.F)()], rP = [(0, fP.F)()], XP = [(0, fP.F)()], NP = [(0, fP.F)()], cP = [(0, fP.D)()], FP = [(0, fP.F)()], eP = [(0, fP.F)()], dP = [(0, fP.F)()], KP = [(0, fP.C)()], BP = [(0, fP.F)()], QP = [(0, fP.F)()], CP = [(0, fP.F)()], (0, AP.j)(PP, null, zP, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: PP => "inertialAlphaOffset" in PP,
              get: PP => PP.inertialAlphaOffset
            },
            metadata: sP
          }, null, UP), (0, AP.j)(PP, null, ZP, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: PP => "inertialBetaOffset" in PP,
              get: PP => PP.inertialBetaOffset
            },
            metadata: sP
          }, null, UP), (0, AP.j)(PP, null, DP, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: PP => "inertialRadiusOffset" in PP,
              get: PP => PP.inertialRadiusOffset
            },
            metadata: sP
          }, null, UP), (0, AP.j)(PP, null, FP, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: PP => "panningInertia" in PP,
              get: PP => PP.panningInertia
            },
            metadata: sP
          }, null, UP), (0, AP.j)(PP, null, eP, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: PP => "zoomToMouseLocation" in PP,
              get: PP => PP.zoomToMouseLocation
            },
            metadata: sP
          }, null, UP), (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: PP => "alpha" in PP,
              get: PP => PP.alpha,
              set: (PP, JP) => {
                PP.alpha = JP
              }
            },
            metadata: sP
          }, tP, bP), (0, AP.j)(null, null, RP, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: PP => "beta" in PP,
              get: PP => PP.beta,
              set: (PP, JP) => {
                PP.beta = JP
              }
            },
            metadata: sP
          }, VP, EP), (0, AP.j)(null, null, lP, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: PP => "radius" in PP,
              get: PP => PP.radius,
              set: (PP, JP) => {
                PP.radius = JP
              }
            },
            metadata: sP
          }, uP, PJ), (0, AP.j)(null, null, IP, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: PP => "overrideCloneAlphaBetaRadius" in PP,
              get: PP => PP.overrideCloneAlphaBetaRadius,
              set: (PP, JP) => {
                PP.overrideCloneAlphaBetaRadius = JP
              }
            },
            metadata: sP
          }, JJ, RJ), (0, AP.j)(null, null, gP, {
            kind: "field",
            name: "Fg",
            static: !1,
            private: !1,
            access: {
              has: PP => "Fg" in PP,
              get: PP => PP.Fg,
              set: (PP, JP) => {
                PP.Fg = JP
              }
            },
            metadata: sP
          }, AJ, fJ), (0, AP.j)(null, null, yP, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: PP => "_targetHost" in PP,
              get: PP => PP._targetHost,
              set: (PP, JP) => {
                PP._targetHost = JP
              }
            },
            metadata: sP
          }, sJ, SJ), (0, AP.j)(null, null, TP, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: PP => "lowerAlphaLimit" in PP,
              get: PP => PP.lowerAlphaLimit,
              set: (PP, JP) => {
                PP.lowerAlphaLimit = JP
              }
            },
            metadata: sP
          }, GJ, lJ), (0, AP.j)(null, null, hP, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: PP => "upperAlphaLimit" in PP,
              get: PP => PP.upperAlphaLimit,
              set: (PP, JP) => {
                PP.upperAlphaLimit = JP
              }
            },
            metadata: sP
          }, wJ, IJ), (0, AP.j)(null, null, aP, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: PP => "lowerBetaLimit" in PP,
              get: PP => PP.lowerBetaLimit,
              set: (PP, JP) => {
                PP.lowerBetaLimit = JP
              }
            },
            metadata: sP
          }, gJ, jJ), (0, AP.j)(null, null, YP, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: PP => "upperBetaLimit" in PP,
              get: PP => PP.upperBetaLimit,
              set: (PP, JP) => {
                PP.upperBetaLimit = JP
              }
            },
            metadata: sP
          }, vJ, yJ), (0, AP.j)(null, null, iP, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: PP => "lowerRadiusLimit" in PP,
              get: PP => PP.lowerRadiusLimit,
              set: (PP, JP) => {
                PP.lowerRadiusLimit = JP
              }
            },
            metadata: sP
          }, zJ, pJ), (0, AP.j)(null, null, WP, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: PP => "upperRadiusLimit" in PP,
              get: PP => PP.upperRadiusLimit,
              set: (PP, JP) => {
                PP.upperRadiusLimit = JP
              }
            },
            metadata: sP
          }, xJ, LJ), (0, AP.j)(null, null, mP, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: PP => "lowerTargetYLimit" in PP,
              get: PP => PP.lowerTargetYLimit,
              set: (PP, JP) => {
                PP.lowerTargetYLimit = JP
              }
            },
            metadata: sP
          }, HJ, ZJ), (0, AP.j)(null, null, OP, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: PP => "inertialPanningX" in PP,
              get: PP => PP.inertialPanningX,
              set: (PP, JP) => {
                PP.inertialPanningX = JP
              }
            },
            metadata: sP
          }, nJ, DJ), (0, AP.j)(null, null, rP, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: PP => "inertialPanningY" in PP,
              get: PP => PP.inertialPanningY,
              set: (PP, JP) => {
                PP.inertialPanningY = JP
              }
            },
            metadata: sP
          }, TJ, hJ), (0, AP.j)(null, null, XP, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: PP => "pinchToPanMaxDistance" in PP,
              get: PP => PP.pinchToPanMaxDistance,
              set: (PP, JP) => {
                PP.pinchToPanMaxDistance = JP
              }
            },
            metadata: sP
          }, aJ, YJ), (0, AP.j)(null, null, NP, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: PP => "panningDistanceLimit" in PP,
              get: PP => PP.panningDistanceLimit,
              set: (PP, JP) => {
                PP.panningDistanceLimit = JP
              }
            },
            metadata: sP
          }, iJ, WJ), (0, AP.j)(null, null, cP, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: PP => "panningOriginTarget" in PP,
              get: PP => PP.panningOriginTarget,
              set: (PP, JP) => {
                PP.panningOriginTarget = JP
              }
            },
            metadata: sP
          }, mJ, OJ), (0, AP.j)(null, null, dP, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: PP => "zoomOnFactor" in PP,
              get: PP => PP.zoomOnFactor,
              set: (PP, JP) => {
                PP.zoomOnFactor = JP
              }
            },
            metadata: sP
          }, rJ, XJ), (0, AP.j)(null, null, KP, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: PP => "targetScreenOffset" in PP,
              get: PP => PP.targetScreenOffset,
              set: (PP, JP) => {
                PP.targetScreenOffset = JP
              }
            },
            metadata: sP
          }, oJ, NJ), (0, AP.j)(null, null, BP, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: PP => "allowUpsideDown" in PP,
              get: PP => PP.allowUpsideDown,
              set: (PP, JP) => {
                PP.allowUpsideDown = JP
              }
            },
            metadata: sP
          }, cJ, FJ), (0, AP.j)(null, null, QP, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: PP => "useInputToRestoreState" in PP,
              get: PP => PP.useInputToRestoreState,
              set: (PP, JP) => {
                PP.useInputToRestoreState = JP
              }
            },
            metadata: sP
          }, kJ, qJ), (0, AP.j)(null, null, CP, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: PP => "restoreStateInterpolationFactor" in PP,
              get: PP => PP.restoreStateInterpolationFactor,
              set: (PP, JP) => {
                PP.restoreStateInterpolationFactor = JP
              }
            },
            metadata: sP
          }, eJ, dJ), sP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sP
          })
        })(), PP
      })(),
      dP = !1;
    dP || (dP = !0, lP.e.AddNodeConstructor("ArcRotateCamera", ((PP, JP) => () => new eP(PP, 0, 0, 1, SP.s.Zero(), JP))), (0, NP.f)("BABYLON.ArcRotateCamera", eP))
  },
  44799: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP.c
    });
    var AP = RP(44805);
    (0, AP.f)()
  },
  44805: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      f: () => jP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(40968),
      SP = RP(41088),
      GP = RP(44813),
      lP = RP(44769),
      wP = RP(41014);
    let IP = (() => {
        var PP;
        let JP, RP, lP = GP.d,
          wP = [],
          IP = [],
          gP = [],
          jP = [];
        return PP = class extends lP {
          constructor(PP, JP, RP, fP) {
            super(PP, RP, fP), this.groundColor = (0, AP.l)(this, wP, new SP.c(0, 0, 0)), this.direction = ((0, AP.l)(this, IP), (0, AP.l)(this, gP, void 0)), (0, AP.l)(this, jP), this.direction = JP || sP.s.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(PP) {
            return this.direction = sP.s.Normalize(PP.subtract(sP.s.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(PP, JP) {
            const RP = sP.s.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", RP.x, RP.y, RP.z, 0, JP), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), JP), this
          }
          transferToNodeMaterialEffect(PP, JP) {
            const RP = sP.s.Normalize(this.direction);
            return PP.setFloat3(JP, RP.x, RP.y, RP.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = sP.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return GP.d.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(PP, JP) {
            PP["HEMILIGHT" + JP] = !0
          }
        }, (() => {
          const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(lP[Symbol.metadata] ?? null) : void 0;
          JP = [(0, fP.k)()], RP = [(0, fP.D)()], (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "groundColor" in PP,
              get: PP => PP.groundColor,
              set: (PP, JP) => {
                PP.groundColor = JP
              }
            },
            metadata: sP
          }, wP, IP), (0, AP.j)(null, null, RP, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: PP => "direction" in PP,
              get: PP => PP.direction,
              set: (PP, JP) => {
                PP.direction = JP
              }
            },
            metadata: sP
          }, gP, jP), sP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sP
          })
        })(), PP
      })(),
      gP = !1;

    function jP() {
      gP || (gP = !0, lP.e.AddNodeConstructor("Light_Type_3", ((PP, JP) => () => new IP(PP, sP.s.Zero(), JP))), (0, wP.f)("BABYLON.HemisphericLight", IP))
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);