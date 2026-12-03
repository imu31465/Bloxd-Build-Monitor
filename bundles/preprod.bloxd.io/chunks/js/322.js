export const id = 322;
export const ids = [322];
export const modules = {
  44862: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => MU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(40427),
      pU = FU(40401),
      nU = FU(40429),
      NU = FU(43979),
      dU = FU(44183),
      AU = FU(43936),
      oU = FU(43681),
      WU = FU(40409);
    class KU {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(UU) {
        this._zoomStopsAnimation = UU
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(UU) {
        this._idleRotationSpeed = UU
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(UU) {
        this._idleRotationWaitTime = UU
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(UU) {
        this._idleRotationSpinupTime = UU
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
      attach(UU) {
        this._attachedCamera = UU;
        const uU = this._attachedCamera.vY();
        this._onPrePointerObservableObserver = uU.onPrePointerObservable.add((UU => {
          UU.type !== AU.d.POINTERDOWN ? UU.type === AU.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = UU.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const UU = oU.b.Now;
          let uU = 0;
          null != this._lastFrameTime && (uU = UU - this._lastFrameTime), this._lastFrameTime = UU, this._applyUserInteraction();
          const FU = UU - this._lastInteractionTime - this._idleRotationWaitTime,
            tU = Math.max(Math.min(FU / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * tU, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (uU / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const UU = this._attachedCamera.vY();
        this._onPrePointerObservableObserver && UU.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(UU) {
        this._lastInteractionTime = UU ?? oU.b.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < WU.d
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let UU = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (UU = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? UU : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = oU.b.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    FU(44864);
    class xU {
      constructor() {
        this._easingMode = xU.EASINGMODE_EASEIN
      }
      setEasingMode(UU) {
        const uU = Math.min(Math.max(UU, 0), 2);
        this._easingMode = uU
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(UU) {
        throw new Error("You must implement this method")
      }
      ease(UU) {
        switch (this._easingMode) {
          case xU.EASINGMODE_EASEIN:
            return this.easeInCore(UU);
          case xU.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - UU)
        }
        return UU >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - UU))) + .5 : .5 * this.easeInCore(2 * UU)
      }
    }
    xU.EASINGMODE_EASEIN = 0, xU.EASINGMODE_EASEOUT = 1, xU.EASINGMODE_EASEINOUT = 2;
    var LU = FU(44872);
    class eU {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(UU) {
        if (this._autoTransitionRange === UU) return;
        this._autoTransitionRange = UU;
        const uU = this._attachedCamera;
        uU && (UU ? this._onMeshTargetChangedObserver = uU.onMeshTargetChangedObservable.add((UU => {
          if (UU && (UU.computeWorldMatrix(!0), UU.nD)) {
            const uU = UU.nD().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * uU, this.upperRadiusTransitionRange = .05 * uU
          }
        })) : this._onMeshTargetChangedObserver && uU.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(UU) {
        this._attachedCamera = UU, this._onAfterCheckInputsObserver = UU.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(UU) {
        return !!this._attachedCamera && (this._attachedCamera.radius === UU && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(UU) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (eU.EasingFunction.setEasingMode(eU.EasingMode), this._radiusBounceTransition = LU.c.CreateAnimation("radius", LU.c.ANIMATIONTYPE_FLOAT, 60, eU.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const uU = LU.c.TransitionTo("radius", this._attachedCamera.radius + UU, this._attachedCamera, this._attachedCamera.vY(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        uU && this._animatables.push(uU)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    eU.EasingFunction = new class extends xU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = UU
      }
      easeInCore(UU) {
        const uU = Math.max(0, this.amplitude);
        return Math.pow(UU, 3) - UU * uU * Math.sin(3.141592653589793 * UU)
      }
    }(.3), eU.EasingMode = xU.EASINGMODE_EASEOUT;
    class bU {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new gU.c, this._mode = bU.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(UU) {
        this._mode = UU
      }
      get mode() {
        return this._mode
      }
      set radiusScale(UU) {
        this._radiusScale = UU
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(UU) {
        this._positionScale = UU
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(UU) {
        this._defaultElevation = UU
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(UU) {
        this._elevationReturnTime = UU
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(UU) {
        this._elevationReturnWaitTime = UU
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(UU) {
        this._zoomStopsAnimation = UU
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(UU) {
        this._framingTime = UU
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(UU) {
        this._attachedCamera = UU;
        const uU = this._attachedCamera.vY();
        bU.EasingFunction.setEasingMode(bU.EasingMode), this._onPrePointerObservableObserver = uU.onPrePointerObservable.add((UU => {
          UU.type !== AU.d.POINTERDOWN ? UU.type === AU.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = UU.onMeshTargetChangedObservable.add((UU => {
          UU && UU.nD && this.zoomOnMesh(UU, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = UU.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const UU = this._attachedCamera.vY();
        this._onPrePointerObservableObserver && UU.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        UU.computeWorldMatrix(!0);
        const tU = UU.nD().boundingBox;
        this.zoomOnBoundingInfo(tU.minimumWorld, tU.maximumWorld, uU, FU)
      }
      zoomOnMeshHierarchy(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        UU.computeWorldMatrix(!0);
        const tU = UU.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(tU.min, tU.max, uU, FU)
      }
      zoomOnMeshesHierarchy(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const tU = new pU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          aU = new pU.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let gU = 0; gU < UU.length; gU++) {
          const uU = UU[gU].getHierarchyBoundingVectors(!0);
          pU.p.CheckExtends(uU.min, tU, aU), pU.p.CheckExtends(uU.max, tU, aU)
        }
        this.zoomOnBoundingInfo(tU, aU, uU, FU)
      }
      zoomOnBoundingInfo(UU, uU) {
        let FU, tU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const gU = UU.y,
          nU = gU + (uU.y - gU) * this._positionScale,
          NU = uU.subtract(UU).scale(.5);
        if (!isFinite(nU)) return !1;
        if (tU) FU = new pU.p(0, nU, 0);
        else {
          const uU = UU.add(NU);
          FU = new pU.p(uU.x, nU, uU.z)
        }
        this._vectorTransition || (this._vectorTransition = LU.c.CreateAnimation("target", LU.c.ANIMATIONTYPE_VECTOR3, 60, bU.EasingFunction)), this._betaIsAnimating = !0;
        let dU = LU.c.TransitionTo("target", FU, this._attachedCamera, this._attachedCamera.vY(), 60, this._vectorTransition, this._framingTime);
        dU && this._animatables.push(dU);
        let AU = 0;
        if (this._mode === bU.FitFrustumSidesMode) {
          const FU = this._calculateLowerRadiusFromModelBoundingSphere(UU, uU);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = NU.length() + this._attachedCamera.minZ), AU = FU
        } else this._mode === bU.IgnoreBoundsSizeMode && (AU = this._calculateLowerRadiusFromModelBoundingSphere(UU, uU), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const FU = uU.subtract(UU).length();
          this._attachedCamera.panningSensibility = 5e3 / FU, this._attachedCamera.wheelPrecision = 100 / AU
        }
        return this._radiusTransition || (this._radiusTransition = LU.c.CreateAnimation("radius", LU.c.ANIMATIONTYPE_FLOAT, 60, bU.EasingFunction)), dU = LU.c.TransitionTo("radius", AU, this._attachedCamera, this._attachedCamera.vY(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), aU && aU(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), dU && this._animatables.push(dU), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(UU, uU) {
        const FU = this._attachedCamera;
        if (!FU) return 0;
        let tU = FU._calculateLowerRadiusFromModelBoundingSphere(UU, uU, this._radiusScale);
        return FU.lowerRadiusLimit && this._mode === bU.IgnoreBoundsSizeMode && (tU = tU < FU.lowerRadiusLimit ? FU.lowerRadiusLimit : tU), FU.upperRadiusLimit && (tU = tU > FU.upperRadiusLimit ? FU.upperRadiusLimit : tU), tU
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const UU = oU.b.Now - this._lastInteractionTime,
          uU = .5 * Math.PI - this._defaultElevation,
          FU = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > FU && UU >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = LU.c.CreateAnimation("beta", LU.c.ANIMATIONTYPE_FLOAT, 60, bU.EasingFunction));
          const UU = LU.c.TransitionTo("beta", uU, this._attachedCamera, this._attachedCamera.vY(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          UU && this._animatables.push(UU)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = oU.b.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    bU.EasingFunction = new class extends xU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = UU
      }
      easeInCore(UU) {
        return this.exponent <= 0 ? UU : (Math.exp(this.exponent * UU) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, bU.EasingMode = xU.EASINGMODE_EASEINOUT, bU.IgnoreBoundsSizeMode = 0, bU.FitFrustumSidesMode = 1;
    var qU = FU(43972),
      CU = FU(43968),
      vU = FU(44008),
      iU = FU(43859);
    let sU = (() => {
        var UU;
        let uU, FU = [],
          gU = [];
        return UU = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, tU.l)(this, FU, [0, 1, 2]), this._pointerInput = (0, tU.l)(this, gU)
          }
          attachControl(UU) {
            UU = iU.i.BackCompatCameraNoPreventDefault(arguments);
            const uU = this.camera.uL(),
              FU = uU.getInputElement();
            let tU = 0,
              aU = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = gU => {
              const pU = gU.event,
                nU = "touch" === pU.pointerType;
              if (gU.type !== AU.d.POINTERMOVE && -1 === this.buttons.indexOf(pU.button)) return;
              const NU = pU.target;
              if (this._altKey = pU.altKey, this._ctrlKey = pU.ctrlKey, this._metaKey = pU.metaKey, this._shiftKey = pU.shiftKey, this._buttonsPressed = pU.buttons, uU.isPointerLock) {
                const UU = pU.movementX,
                  uU = pU.movementY;
                this.onTouch(null, UU, uU), this._pointA = null, this._pointB = null
              } else {
                if (gU.type !== AU.d.POINTERDOWN && gU.type !== AU.d.POINTERDOUBLETAP && nU && this._pointA?.pointerId !== pU.pointerId && this._pointB?.pointerId !== pU.pointerId) return;
                if (gU.type !== AU.d.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !nU)
                  if (gU.type === AU.d.POINTERDOUBLETAP) this.onDoubleTap(pU.pointerType, pU);
                  else if (gU.type !== AU.d.POINTERUP || this._currentMousePointerIdDown !== pU.pointerId && !nU) {
                  if (gU.type === AU.d.POINTERMOVE)
                    if (UU || pU.preventDefault(), this._pointA && null === this._pointB) {
                      const UU = pU.clientX - this._pointA.x,
                        uU = pU.clientY - this._pointA.y;
                      this._pointA.x = pU.clientX, this._pointA.y = pU.clientY, this.onTouch(this._pointA, UU, uU)
                    } else if (this._pointA && this._pointB) {
                    const UU = this._pointA.pointerId === pU.pointerId ? this._pointA : this._pointB;
                    UU.x = pU.clientX, UU.y = pU.clientY;
                    const uU = this._pointA.x - this._pointB.x,
                      FU = this._pointA.y - this._pointB.y,
                      nU = uU * uU + FU * FU,
                      NU = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: pU.pointerId,
                        type: gU.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, tU, nU, aU, NU), aU = NU, tU = nU
                  }
                } else {
                  try {
                    NU?.releasePointerCapture(pU.pointerId)
                  } catch (dU) {}
                  nU || (this._pointB = null), uU._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == pU.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == pU.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== tU || aU) && (this.onMultiTouch(this._pointA, this._pointB, tU, 0, aU, null), tU = 0, aU = null), this._currentMousePointerIdDown = -1, this.onButtonUp(pU), UU || pU.preventDefault()
                } else {
                  try {
                    NU?.setPointerCapture(pU.pointerId)
                  } catch (dU) {}
                  if (null === this._pointA) this._pointA = {
                    x: pU.clientX,
                    y: pU.clientY,
                    pointerId: pU.pointerId,
                    type: pU.pointerType,
                    button: pU.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: pU.clientX,
                      y: pU.clientY,
                      pointerId: pU.pointerId,
                      type: pU.pointerType,
                      button: pU.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || nU || (this._currentMousePointerIdDown = pU.pointerId), this.onButtonDown(pU), UU || (pU.preventDefault(), FU && FU.focus())
                }
              }
            }, this._observer = this.camera.vY()._inputManager._addCameraPointerObserver(this._pointerInput, AU.d.POINTERDOWN | AU.d.POINTERUP | AU.d.POINTERMOVE | AU.d.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, tU = 0, aU = null, this.onLostFocus()
            }, this._contextMenuBind = UU => this.onContextMenu(UU), FU && FU.addEventListener("contextmenu", this._contextMenuBind, !1);
            const gU = this.camera.vY().uL().getHostWindow();
            gU && iU.i.RegisterTopRootEvents(gU, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const UU = this.camera.vY().uL().getHostWindow();
              UU && iU.i.UnregisterTopRootEvents(UU, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.vY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const UU = this.camera.vY().uL().getInputElement();
                UU && UU.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(UU, uU) {}
          onTouch(UU, uU, FU) {}
          onMultiTouch(UU, uU, FU, tU, aU, gU) {}
          onContextMenu(UU) {
            UU.preventDefault()
          }
          onButtonDown(UU) {}
          onButtonUp(UU) {}
          onLostFocus() {}
        }, (() => {
          const pU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          uU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: UU => "buttons" in UU,
              get: UU => UU.buttons,
              set: (UU, uU) => {
                UU.buttons = uU
              }
            },
            metadata: pU
          }, FU, gU), pU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pU
          })
        })(), UU
      })(),
      GU = (() => {
        var UU;
        let uU, FU, gU, pU = sU,
          nU = [],
          NU = [],
          dU = [],
          AU = [],
          oU = [],
          WU = [];
        return UU = class extends pU {
          constructor() {
            super(...arguments), this.pinchZoom = (0, tU.l)(this, nU, !0), this.multiTouchPanning = ((0, tU.l)(this, NU), (0, tU.l)(this, dU, !0)), this.multiTouchPanAndZoom = ((0, tU.l)(this, AU), (0, tU.l)(this, oU, !0)), this._isPinching = ((0, tU.l)(this, WU), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(UU, uU) {}
          _computeMultiTouchPanning(UU, uU) {}
          onMultiTouch(UU, uU, FU, tU, aU, gU) {
            0 === FU && null === aU || 0 === tU && null === gU || (this.multiTouchPanAndZoom ? (this._computePinchZoom(FU, tU), this._computeMultiTouchPanning(aU, gU)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(FU, tU), this._isPinching = !0) : this._computeMultiTouchPanning(aU, gU)) : this.multiTouchPanning ? this._computeMultiTouchPanning(aU, gU) : this.pinchZoom && this._computePinchZoom(FU, tU))
          }
          onButtonUp(UU) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const KU = "function" === typeof Symbol && Symbol.metadata ? Object.create(pU[Symbol.metadata] ?? null) : void 0;
          uU = [(0, aU.K)()], FU = [(0, aU.K)()], gU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: UU => "pinchZoom" in UU,
              get: UU => UU.pinchZoom,
              set: (UU, uU) => {
                UU.pinchZoom = uU
              }
            },
            metadata: KU
          }, nU, NU), (0, tU.j)(null, null, FU, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: UU => "multiTouchPanning" in UU,
              get: UU => UU.multiTouchPanning,
              set: (UU, uU) => {
                UU.multiTouchPanning = uU
              }
            },
            metadata: KU
          }, dU, AU), (0, tU.j)(null, null, gU, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: UU => "multiTouchPanAndZoom" in UU,
              get: UU => UU.multiTouchPanAndZoom,
              set: (UU, uU) => {
                UU.multiTouchPanAndZoom = uU
              }
            },
            metadata: KU
          }, oU, WU), KU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: KU
          })
        })(), UU
      })(),
      PU = (() => {
        var UU;
        let uU, FU, gU, pU, nU, NU, dU, AU = GU,
          oU = [],
          WU = [],
          KU = [],
          xU = [],
          LU = [],
          eU = [],
          bU = [],
          qU = [],
          CU = [],
          vU = [],
          iU = [],
          sU = [],
          PU = [],
          hU = [];
        return UU = class extends AU {
          constructor() {
            super(...arguments), this.buttons = (0, tU.l)(this, oU, [0, 1, 2]), this.angularSensibilityX = ((0, tU.l)(this, WU), (0, tU.l)(this, KU, 1e3)), this.angularSensibilityY = ((0, tU.l)(this, xU), (0, tU.l)(this, LU, 1e3)), this.pinchPrecision = ((0, tU.l)(this, eU), (0, tU.l)(this, bU, 12)), this.pinchDeltaPercentage = ((0, tU.l)(this, qU), (0, tU.l)(this, CU, 0)), this.useNaturalPinchZoom = ((0, tU.l)(this, vU), (0, tU.l)(this, iU, !1)), this.panningSensibility = ((0, tU.l)(this, sU), (0, tU.l)(this, PU, 1e3)), this.pinchInwards = ((0, tU.l)(this, hU), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(UU, uU) {
            if (UU && uU) {
              const FU = uU.x - UU.x,
                tU = uU.y - UU.y,
                aU = this.camera.movement.input.getEntry("pointer", "pan"),
                gU = aU?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== gU && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -FU * gU, this.camera.movement.panAccumulatedPixels.y += tU * gU)
            }
          }
          _computePinchZoom(uU, FU) {
            const tU = this.camera.radius || UU.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = tU * Math.sqrt(uU) / Math.sqrt(FU);
            else if (this.pinchDeltaPercentage) {
              const UU = .001 * (FU - uU) * tU * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += UU
            } else {
              const UU = (FU - uU) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += UU
            }
          }
          onTouch(UU, uU, FU) {
            const tU = this._activeEntry ?? (this.camera.uL().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (tU)
              if ("pan" === tU.interaction) {
                const UU = tU.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== UU && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -uU * UU, this.camera.movement.panAccumulatedPixels.y += FU * UU)
              } else if ("rotate" === tU.interaction) {
              const UU = tU.eUU ?? tU.sensitivity ?? 1 / this.angularSensibilityX,
                aU = tU.bUU ?? tU.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -uU * UU, this.camera.movement.rotationAccumulatedPixels.y += -FU * aU
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(UU, uU, FU, tU, aU, gU) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(tU) - Math.sqrt(FU)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(UU, uU, FU, tU, aU, gU)
          }
          onButtonDown(UU) {
            this._pointerConditions.button = UU.button, this._pointerModifiers.ctrl = UU.ctrlKey, this._pointerModifiers.alt = UU.altKey, this._pointerModifiers.shift = UU.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(UU)
          }
          onButtonUp(UU) {
            this._activeEntry = null, super.onButtonUp(UU)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const GU = "function" === typeof Symbol && Symbol.metadata ? Object.create(AU[Symbol.metadata] ?? null) : void 0;
          uU = [(0, aU.K)()], FU = [(0, aU.K)()], gU = [(0, aU.K)()], pU = [(0, aU.K)()], nU = [(0, aU.K)()], NU = [(0, aU.K)()], dU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: UU => "buttons" in UU,
              get: UU => UU.buttons,
              set: (UU, uU) => {
                UU.buttons = uU
              }
            },
            metadata: GU
          }, oU, WU), (0, tU.j)(null, null, FU, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: UU => "angularSensibilityX" in UU,
              get: UU => UU.angularSensibilityX,
              set: (UU, uU) => {
                UU.angularSensibilityX = uU
              }
            },
            metadata: GU
          }, KU, xU), (0, tU.j)(null, null, gU, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: UU => "angularSensibilityY" in UU,
              get: UU => UU.angularSensibilityY,
              set: (UU, uU) => {
                UU.angularSensibilityY = uU
              }
            },
            metadata: GU
          }, LU, eU), (0, tU.j)(null, null, pU, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: UU => "pinchPrecision" in UU,
              get: UU => UU.pinchPrecision,
              set: (UU, uU) => {
                UU.pinchPrecision = uU
              }
            },
            metadata: GU
          }, bU, qU), (0, tU.j)(null, null, nU, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: UU => "pinchDeltaPercentage" in UU,
              get: UU => UU.pinchDeltaPercentage,
              set: (UU, uU) => {
                UU.pinchDeltaPercentage = uU
              }
            },
            metadata: GU
          }, CU, vU), (0, tU.j)(null, null, NU, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: UU => "useNaturalPinchZoom" in UU,
              get: UU => UU.useNaturalPinchZoom,
              set: (UU, uU) => {
                UU.useNaturalPinchZoom = uU
              }
            },
            metadata: GU
          }, iU, sU), (0, tU.j)(null, null, dU, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: UU => "panningSensibility" in UU,
              get: UU => UU.panningSensibility,
              set: (UU, uU) => {
                UU.panningSensibility = uU
              }
            },
            metadata: GU
          }, PU, hU), GU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: GU
          })
        })(), UU.MinimumRadiusForPinch = .001, UU
      })();
    vU.d.ArcRotateCameraPointersInput = PU;
    var hU = FU(43943);
    let EU = (() => {
      var UU;
      let uU, FU, gU, nU, NU, dU, AU, oU, WU, KU, xU, LU = [],
        eU = [],
        bU = [],
        qU = [],
        CU = [],
        vU = [],
        sU = [],
        GU = [],
        PU = [],
        EU = [],
        yU = [],
        cU = [],
        zU = [],
        JU = [],
        SU = [],
        ZU = [],
        jU = [],
        QU = [],
        rU = [],
        IU = [],
        kU = [];
      return UU = class {
        constructor() {
          this.camera = (0, tU.l)(this, LU), this.keysUp = (0, tU.l)(this, eU, [38]), this.keysDown = ((0, tU.l)(this, bU), (0, tU.l)(this, qU, [40])), this.keysLeft = ((0, tU.l)(this, CU), (0, tU.l)(this, vU, [37])), this.keysRight = ((0, tU.l)(this, sU), (0, tU.l)(this, GU, [39])), this.keysReset = ((0, tU.l)(this, PU), (0, tU.l)(this, EU, [220])), this.keysZoomIn = ((0, tU.l)(this, yU), (0, tU.l)(this, cU, [187, 107])), this.keysZoomOut = ((0, tU.l)(this, zU), (0, tU.l)(this, JU, [189, 109])), this.panningSensibility = ((0, tU.l)(this, SU), (0, tU.l)(this, ZU, 50)), this.zoomingSensibility = ((0, tU.l)(this, jU), (0, tU.l)(this, QU, 25)), this.angularSpeed = ((0, tU.l)(this, rU), (0, tU.l)(this, IU, .01)), this._useAltToZoom = ((0, tU.l)(this, kU), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new pU.n, this._panDirection = new pU.n
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(UU) {
          this._useAltToZoom = UU, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const UU = this.camera.movement.input,
            uU = UU.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && uU ? UU.inputMap.splice(UU.inputMap.indexOf(uU), 1) : this._useAltToZoom && !uU && UU.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(UU) {
          UU = iU.i.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.vY(), this._engine = this._scene.uL(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((uU => {
            const FU = uU.event;
            if (!FU.metaKey)
              if (uU.type === hU.c.KEYDOWN) {
                if (this._ctrlPressed = FU.ctrlKey, this._altPressed = FU.altKey, -1 !== this.keysUp.indexOf(FU.keyCode) || -1 !== this.keysDown.indexOf(FU.keyCode) || -1 !== this.keysLeft.indexOf(FU.keyCode) || -1 !== this.keysRight.indexOf(FU.keyCode) || -1 !== this.keysReset.indexOf(FU.keyCode) || -1 !== this.keysZoomIn.indexOf(FU.keyCode) || -1 !== this.keysZoomOut.indexOf(FU.keyCode)) {
                  -1 === this._keys.indexOf(FU.keyCode) && this._keys.push(FU.keyCode), FU.preventDefault && (UU || FU.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(FU.keyCode) || -1 !== this.keysDown.indexOf(FU.keyCode) || -1 !== this.keysLeft.indexOf(FU.keyCode) || -1 !== this.keysRight.indexOf(FU.keyCode) || -1 !== this.keysReset.indexOf(FU.keyCode) || -1 !== this.keysZoomIn.indexOf(FU.keyCode) || -1 !== this.keysZoomOut.indexOf(FU.keyCode)) {
              const uU = this._keys.indexOf(FU.keyCode);
              uU >= 0 && this._keys.splice(uU, 1), FU.preventDefault && (UU || FU.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const UU = this.camera,
              uU = UU.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const FU = this._rotateDirection.set(0, 0),
              tU = this._panDirection.set(0, 0);
            let aU = 0,
              gU = 0;
            for (let pU = 0; pU < this._keys.length; pU++) {
              const nU = this._keys[pU];
              if (this._keyboardConditions.key = nU, -1 === this.keysReset.indexOf(nU)) {
                const UU = uU.resolveInteraction("keyboard", this._keyboardConditions);
                if (UU)
                  if ("pan" === UU.interaction) gU = Math.max(gU, UU.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(nU) ? tU.x -= 1 : -1 !== this.keysRight.indexOf(nU) ? tU.x += 1 : -1 !== this.keysUp.indexOf(nU) ? tU.y += 1 : -1 !== this.keysDown.indexOf(nU) && (tU.y -= 1);
                  else if ("zoom" === UU.interaction) {
                  const FU = UU.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(nU) || -1 !== this.keysZoomIn.indexOf(nU) ? uU.handlers.zoom(FU) : -1 === this.keysDown.indexOf(nU) && -1 === this.keysZoomOut.indexOf(nU) || uU.handlers.zoom(-FU)
                } else "rotate" === UU.interaction && (aU = Math.max(aU, UU.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(nU) ? FU.x -= 1 : -1 !== this.keysRight.indexOf(nU) ? FU.x += 1 : -1 !== this.keysUp.indexOf(nU) ? FU.y -= 1 : -1 !== this.keysDown.indexOf(nU) && (FU.y += 1))
              } - 1 !== this.keysReset.indexOf(nU) && UU.useInputToRestoreState && UU.restoreState()
            }
            0 === FU.x && 0 === FU.y || (FU.normalize().scaleInPlace(aU), uU.handlers.rotate(FU.x, FU.y)), 0 === tU.x && 0 === tU.y || (tU.normalize().scaleInPlace(gU), uU.handlers.pan(tU.x, tU.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const pU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [(0, aU.K)()], FU = [(0, aU.K)()], gU = [(0, aU.K)()], nU = [(0, aU.K)()], NU = [(0, aU.K)()], dU = [(0, aU.K)()], AU = [(0, aU.K)()], oU = [(0, aU.K)()], WU = [(0, aU.K)()], KU = [(0, aU.K)()], xU = [(0, aU.K)()], (0, tU.j)(UU, null, xU, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: UU => "useAltToZoom" in UU,
            get: UU => UU.useAltToZoom
          },
          metadata: pU
        }, null, LU), (0, tU.j)(null, null, uU, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysUp" in UU,
            get: UU => UU.keysUp,
            set: (UU, uU) => {
              UU.keysUp = uU
            }
          },
          metadata: pU
        }, eU, bU), (0, tU.j)(null, null, FU, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysDown" in UU,
            get: UU => UU.keysDown,
            set: (UU, uU) => {
              UU.keysDown = uU
            }
          },
          metadata: pU
        }, qU, CU), (0, tU.j)(null, null, gU, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysLeft" in UU,
            get: UU => UU.keysLeft,
            set: (UU, uU) => {
              UU.keysLeft = uU
            }
          },
          metadata: pU
        }, vU, sU), (0, tU.j)(null, null, nU, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysRight" in UU,
            get: UU => UU.keysRight,
            set: (UU, uU) => {
              UU.keysRight = uU
            }
          },
          metadata: pU
        }, GU, PU), (0, tU.j)(null, null, NU, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysReset" in UU,
            get: UU => UU.keysReset,
            set: (UU, uU) => {
              UU.keysReset = uU
            }
          },
          metadata: pU
        }, EU, yU), (0, tU.j)(null, null, dU, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysZoomIn" in UU,
            get: UU => UU.keysZoomIn,
            set: (UU, uU) => {
              UU.keysZoomIn = uU
            }
          },
          metadata: pU
        }, cU, zU), (0, tU.j)(null, null, AU, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysZoomOut" in UU,
            get: UU => UU.keysZoomOut,
            set: (UU, uU) => {
              UU.keysZoomOut = uU
            }
          },
          metadata: pU
        }, JU, SU), (0, tU.j)(null, null, oU, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: UU => "panningSensibility" in UU,
            get: UU => UU.panningSensibility,
            set: (UU, uU) => {
              UU.panningSensibility = uU
            }
          },
          metadata: pU
        }, ZU, jU), (0, tU.j)(null, null, WU, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: UU => "zoomingSensibility" in UU,
            get: UU => UU.zoomingSensibility,
            set: (UU, uU) => {
              UU.zoomingSensibility = uU
            }
          },
          metadata: pU
        }, QU, rU), (0, tU.j)(null, null, KU, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: UU => "angularSpeed" in UU,
            get: UU => UU.angularSpeed,
            set: (UU, uU) => {
              UU.angularSpeed = uU
            }
          },
          metadata: pU
        }, IU, kU), pU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pU
        })
      })(), UU
    })();
    vU.d.ArcRotateCameraKeyboardMoveInput = EU;
    var yU = FU(41083),
      cU = FU(43945);
    let zU = (() => {
      var UU;
      let uU, FU, gU, NU = [],
        dU = [],
        oU = [],
        KU = [],
        xU = [],
        LU = [];
      return UU = class {
        constructor() {
          this.wheelPrecision = (0, tU.l)(this, NU, 3), this.zoomToMouseLocation = ((0, tU.l)(this, dU), (0, tU.l)(this, oU, !1)), this.wheelDeltaPercentage = ((0, tU.l)(this, KU), (0, tU.l)(this, xU, 0)), this.customComputeDeltaFromMouseWheel = ((0, tU.l)(this, LU), null), this._viewOffset = new pU.p(0, 0, 0), this._globalOffset = new pU.p(0, 0, 0), this._inertialPanning = pU.p.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(UU, uU) {
          let FU;
          const tU = .01 * UU * this.wheelDeltaPercentage * uU;
          return FU = UU > 0 ? tU / (1 + this.wheelDeltaPercentage) : tU * (1 + this.wheelDeltaPercentage), FU
        }
        attachControl(UU) {
          UU = iU.i.BackCompatCameraNoPreventDefault(arguments), this._wheel = uU => {
            if (uU.type !== AU.d.POINTERWHEEL) return;
            const FU = uU.event;
            let tU;
            const aU = FU.deltaMode === cU.e.DOM_DELTA_LINE ? 40 : 1,
              gU = -FU.deltaY * aU;
            if (this.customComputeDeltaFromMouseWheel) tU = this.customComputeDeltaFromMouseWheel(gU, this, FU);
            else if (this.wheelDeltaPercentage) {
              if (tU = this._computeDeltaFromMouseWheelLegacyEvent(gU, this.camera.radius), tU > 0) {
                const UU = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let uU = this.camera.radius,
                  FU = UU + tU;
                for (let tU = 0; tU < 20 && !(uU <= FU) && !(Math.abs(FU * this.camera.inertia) < .001); tU++) uU -= FU, FU *= this.camera.inertia;
                uU = (0, nU.Clamp)(uU, 0, Number.MAX_VALUE), tU = this._computeDeltaFromMouseWheelLegacyEvent(gU, uU)
              }
            } else {
              const UU = this.camera.movement.input.getEntry("wheel", "zoom");
              tU = gU * (UU?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            tU && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(tU)) : this.camera.movement.zoomAccumulatedPixels += tU), FU.preventDefault && (UU || FU.preventDefault())
          }, this._observer = this.camera.vY()._inputManager._addCameraPointerObserver(this._wheel, AU.d.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.xFU(0)
        }
        detachControl() {
          this._observer && (this.camera.vY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const UU = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(UU.inertialAlphaOffset) + Math.abs(UU.inertialBetaOffset) + Math.abs(UU.inertialRadiusOffset)) {
            this._updateHitPlane(), UU.target.addInPlace(this._inertialPanning), UU.radius -= this._zoomToMouseRadiusOffset;
            const uU = UU.movement.getFrameIndependentDecay(UU.inertia);
            this._inertialPanning.scaleInPlace(uU), this._zoomToMouseRadiusOffset *= uU, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < WU.d && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const UU = this.camera,
            uU = UU.target.subtract(UU.position);
          this._hitPlane = yU.b.FromPositionAndNormal(UU.target, uU)
        }
        _getPosition() {
          const UU = this.camera,
            uU = UU.vY(),
            FU = uU.createPickingRay(uU.pointerX, uU.pointerY, pU.e.Identity(), UU, !1);
          0 === UU.targetScreenOffset.x && 0 === UU.targetScreenOffset.y || (this._viewOffset.set(UU.targetScreenOffset.x, UU.targetScreenOffset.y, 0), UU.getViewMatrix().invertToRef(UU._cameraTransformMatrix), this._globalOffset = pU.p.TransformNormal(this._viewOffset, UU._cameraTransformMatrix), FU.origin.addInPlace(this._globalOffset));
          let tU = 0;
          return this._hitPlane && (tU = FU.intersectsPlane(this._hitPlane) ?? 0), FU.origin.addInPlace(FU.direction.scaleInPlace(tU))
        }
        _zoomToMouse(UU) {
          const uU = this.camera,
            FU = 1 - uU.inertia,
            tU = uU.movement.getFrameIndependentInputScale(uU.inertia);
          if (uU.lowerRadiusLimit) {
            const aU = uU.lowerRadiusLimit ?? 0;
            uU.radius - (this._zoomToMouseRadiusOffset + UU * tU) / FU < aU && (UU = ((uU.radius - aU) * FU - this._zoomToMouseRadiusOffset) / tU)
          }
          if (uU.upperRadiusLimit) {
            const aU = uU.upperRadiusLimit ?? 0;
            uU.radius - (this._zoomToMouseRadiusOffset + UU * tU) / FU > aU && (UU = ((uU.radius - aU) * FU - this._zoomToMouseRadiusOffset) / tU)
          }
          const aU = UU / FU / uU.radius,
            gU = this._getPosition(),
            nU = pU.m.tL[6];
          gU.subtractToRef(uU.target, nU), nU.scaleInPlace(aU), nU.scaleInPlace(FU), nU.scaleInPlace(tU), this._inertialPanning.addInPlace(nU), this._zoomToMouseRadiusOffset += UU * tU
        }
        _zeroIfClose(UU) {
          Math.abs(UU.x) < WU.d && (UU.x = 0), Math.abs(UU.y) < WU.d && (UU.y = 0), Math.abs(UU.z) < WU.d && (UU.z = 0)
        }
      }, (() => {
        const pU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [(0, aU.K)()], FU = [(0, aU.K)()], gU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelPrecision" in UU,
            get: UU => UU.wheelPrecision,
            set: (UU, uU) => {
              UU.wheelPrecision = uU
            }
          },
          metadata: pU
        }, NU, dU), (0, tU.j)(null, null, FU, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: UU => "zoomToMouseLocation" in UU,
            get: UU => UU.zoomToMouseLocation,
            set: (UU, uU) => {
              UU.zoomToMouseLocation = uU
            }
          },
          metadata: pU
        }, oU, KU), (0, tU.j)(null, null, gU, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelDeltaPercentage" in UU,
            get: UU => UU.wheelDeltaPercentage,
            set: (UU, uU) => {
              UU.wheelDeltaPercentage = uU
            }
          },
          metadata: pU
        }, xU, LU), pU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pU
        })
      })(), UU
    })();
    vU.d.ArcRotateCameraMouseWheelInput = zU;
    var JU, SU, ZU = FU(43658);
    class jU extends vU.e {
      constructor(UU) {
        super(UU)
      }
      addMouseWheel() {
        return this.add(new zU), this
      }
      addPointers() {
        return this.add(new PU), this
      }
      addKeyboard() {
        return this.add(new EU), this
      }
    }(JU = jU.prototype).addVRDeviceOrientation ?? (JU.addVRDeviceOrientation = (0, ZU.g)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (SU = jU.prototype).addGamepad ?? (SU.addGamepad = (0, ZU.g)("ArcRotateCameraInputsManager", "addGamepad"));
    var QU = FU(40440),
      rU = FU(43994),
      IU = FU(44001);
    class kU extends rU.e {
      constructor(UU, uU, FU) {
        super(UU, uU, FU), this.input = new IU.b({
          pan: (UU, uU) => {
            this.panAccumulatedPixels.x += UU, this.panAccumulatedPixels.y += uU
          },
          rotate: (UU, uU) => {
            this.rotationAccumulatedPixels.x += UU, this.rotationAccumulatedPixels.y += uU
          },
          zoom: UU => {
            this.zoomAccumulatedPixels += UU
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

    function BU(UU, uU) {
      return isNaN(UU) ? uU : UU
    }
    let MU = (() => {
        var UU;
        let uU, FU, NU, AU, oU, xU, LU, vU, sU, GU, PU, hU, EU, yU, cU, zU, JU, SU, ZU, QU, rU, IU, MU, XU, RU, fU, lU, OU, TU = CU.e,
          HU = [],
          mU = [],
          wU = [],
          YU = [],
          VU = [],
          DU = [],
          Uu = [],
          uu = [],
          Fu = [],
          tu = [],
          au = [],
          gu = [],
          pu = [],
          nu = [],
          Nu = [],
          du = [],
          Au = [],
          ou = [],
          Wu = [],
          Ku = [],
          xu = [],
          Lu = [],
          eu = [],
          bu = [],
          qu = [],
          Cu = [],
          vu = [],
          iu = [],
          su = [],
          Gu = [],
          Pu = [],
          hu = [],
          Eu = [],
          yu = [],
          cu = [],
          zu = [],
          Ju = [],
          Su = [],
          Zu = [],
          ju = [],
          Qu = [],
          ru = [],
          Iu = [],
          ku = [],
          Bu = [],
          Mu = [],
          Xu = [];
        return UU = class extends TU {
          get target() {
            return this.Mo
          }
          set target(UU) {
            this.setTarget(UU)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(UU) {
            UU && this.setTarget(UU)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(UU) {
            this.setPosition(UU)
          }
          set upVector(UU) {
            this._upToYMatrix || (this._yToUpMatrix = new pU.e, this._upToYMatrix = new pU.e, this._upVector = pU.p.Zero()), UU.normalize(), this._upVector.XM(UU), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            pU.e.RotationAlignToRef(pU.p.UpReadOnly, this._upVector, this._yToUpMatrix), pU.e.RotationAlignToRef(this._upVector, pU.p.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const UU = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(UU) < this._rotationEpsilon ? 0 : UU
          }
          set inertialAlphaOffset(UU) {
            this._inertialAlphaOffset = UU, 0 === UU && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const UU = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(UU) < this._rotationEpsilon ? 0 : UU
          }
          set inertialBetaOffset(UU) {
            this._inertialBetaOffset = UU, 0 === UU && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const UU = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(UU) < this._rotationEpsilon ? 0 : UU
          }
          set inertialRadiusOffset(UU) {
            this._inertialRadiusOffset = UU, 0 === UU && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(UU) {
            this._panningInertia = UU, this.movement && (this.movement.panInertia = UU)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(UU) {
            this._inertia = UU, this.movement && (this.movement.rotationInertia = UU, this.movement.zoomInertia = UU)
          }
          get angularSensibilityX() {
            const UU = this.inputs.attached.pointers;
            return UU ? UU.angularSensibilityX : 0
          }
          set angularSensibilityX(UU) {
            const uU = this.inputs.attached.pointers;
            uU && (uU.angularSensibilityX = UU)
          }
          get angularSensibilityY() {
            const UU = this.inputs.attached.pointers;
            return UU ? UU.angularSensibilityY : 0
          }
          set angularSensibilityY(UU) {
            const uU = this.inputs.attached.pointers;
            uU && (uU.angularSensibilityY = UU)
          }
          get pinchPrecision() {
            const UU = this.inputs.attached.pointers;
            return UU ? UU.pinchPrecision : 0
          }
          set pinchPrecision(UU) {
            const uU = this.inputs.attached.pointers;
            uU && (uU.pinchPrecision = UU)
          }
          get pinchDeltaPercentage() {
            const UU = this.inputs.attached.pointers;
            return UU ? UU.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(UU) {
            const uU = this.inputs.attached.pointers;
            uU && (uU.pinchDeltaPercentage = UU)
          }
          get useNaturalPinchZoom() {
            const UU = this.inputs.attached.pointers;
            return !!UU && UU.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(UU) {
            const uU = this.inputs.attached.pointers;
            uU && (uU.useNaturalPinchZoom = UU)
          }
          get panningSensibility() {
            const UU = this.inputs.attached.pointers;
            return UU ? UU.panningSensibility : 0
          }
          set panningSensibility(UU) {
            const uU = this.inputs.attached.pointers;
            uU && (uU.panningSensibility = UU)
          }
          get keysUp() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysUp : []
          }
          set keysUp(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysUp = UU)
          }
          get keysDown() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysDown : []
          }
          set keysDown(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysDown = UU)
          }
          get keysLeft() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysLeft : []
          }
          set keysLeft(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysLeft = UU)
          }
          get keysRight() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysRight : []
          }
          set keysRight(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysRight = UU)
          }
          get wheelPrecision() {
            const UU = this.inputs.attached.mousewheel;
            return UU ? UU.wheelPrecision : 0
          }
          set wheelPrecision(UU) {
            const uU = this.inputs.attached.mousewheel;
            uU && (uU.wheelPrecision = UU)
          }
          get zoomToMouseLocation() {
            const UU = this.inputs.attached.mousewheel;
            return !!UU && UU.zoomToMouseLocation
          }
          set zoomToMouseLocation(UU) {
            const uU = this.inputs.attached.mousewheel;
            uU && (uU.zoomToMouseLocation = UU)
          }
          get wheelDeltaPercentage() {
            const UU = this.inputs.attached.mousewheel;
            return UU ? UU.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(UU) {
            const uU = this.inputs.attached.mousewheel;
            uU && (uU.wheelDeltaPercentage = UU)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(UU) {
            this._useCtrlForPanningInternal = UU;
            const uU = this.movement.input,
              FU = uU.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !UU && FU ? uU.inputMap.splice(uU.inputMap.indexOf(FU), 1) : UU && !FU && uU.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const tU = uU.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !UU && tU ? uU.inputMap.splice(uU.inputMap.indexOf(tU), 1) : UU && !tU && uU.addEntry({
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
          set _panningMouseButton(UU) {
            this._panningMouseButtonInternal = UU;
            const uU = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            uU && (uU.button = UU)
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
          set useBouncingBehavior(UU) {
            UU !== this.useBouncingBehavior && (UU ? (this._bouncingBehavior = new eU, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(UU) {
            UU !== this.useFramingBehavior && (UU ? (this._framingBehavior = new bU, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(UU) {
            UU !== this.useAutoRotationBehavior && (UU ? (this._autoRotationBehavior = new KU, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(UU, uU, FU, aU, nU, NU) {
            var dU;
            let AU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(UU, pU.p.Zero(), NU, AU), dU = this, this.alpha = ((0, tU.l)(this, HU), (0, tU.l)(this, mU, void 0)), this.beta = ((0, tU.l)(this, wU), (0, tU.l)(this, YU, void 0)), this.radius = ((0, tU.l)(this, VU), (0, tU.l)(this, DU, void 0)), this.overrideCloneAlphaBetaRadius = ((0, tU.l)(this, Uu), (0, tU.l)(this, uu, void 0)), this.Mo = ((0, tU.l)(this, Fu), (0, tU.l)(this, tu, void 0)), this._targetHost = ((0, tU.l)(this, au), (0, tU.l)(this, gu, void 0)), this._upToYMatrix = (0, tU.l)(this, pu), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, tU.l)(this, nu, null), this.upperAlphaLimit = ((0, tU.l)(this, Nu), (0, tU.l)(this, du, null)), this.lowerBetaLimit = ((0, tU.l)(this, Au), (0, tU.l)(this, ou, .01)), this.upperBetaLimit = ((0, tU.l)(this, Wu), (0, tU.l)(this, Ku, Math.PI - .01)), this.lowerRadiusLimit = ((0, tU.l)(this, xu), (0, tU.l)(this, Lu, null)), this.upperRadiusLimit = ((0, tU.l)(this, eu), (0, tU.l)(this, bu, null)), this.lowerTargetYLimit = ((0, tU.l)(this, qu), (0, tU.l)(this, Cu, -1 / 0)), this.inertialPanningX = ((0, tU.l)(this, vu), (0, tU.l)(this, iu, 0)), this.inertialPanningY = ((0, tU.l)(this, su), (0, tU.l)(this, Gu, 0)), this.pinchToPanMaxDistance = ((0, tU.l)(this, Pu), (0, tU.l)(this, hu, 20)), this.panningDistanceLimit = ((0, tU.l)(this, Eu), (0, tU.l)(this, yu, null)), this.panningOriginTarget = ((0, tU.l)(this, cu), (0, tU.l)(this, zu, pU.p.Zero())), this._panningInertia = ((0, tU.l)(this, Ju), .9), this._inertia = .9, this.zoomOnFactor = (0, tU.l)(this, Su, 1), this.targetScreenOffset = ((0, tU.l)(this, Zu), (0, tU.l)(this, ju, pU.n.Zero())), this.allowUpsideDown = ((0, tU.l)(this, Qu), (0, tU.l)(this, ru, !0)), this.useInputToRestoreState = ((0, tU.l)(this, Iu), (0, tU.l)(this, ku, !0)), this.restoreStateInterpolationFactor = ((0, tU.l)(this, Bu), (0, tU.l)(this, Mu, 0)), this._currentInterpolationFactor = ((0, tU.l)(this, Xu), 0), this._viewMatrix = new pU.e, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new pU.p(1, 1, 0), this._transformedDirection = new pU.p, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new gU.c, this.checkCollisions = !1, this.collisionRadius = new pU.p(.5, .5, .5), this._previousPosition = pU.p.Zero(), this._collisionVelocity = pU.p.Zero(), this._newPosition = pU.p.Zero(), this._computationVector = pU.p.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new pU.p(NaN, NaN, NaN), this._goalTargetScreenOffset = new pU.n(NaN, NaN), this._onCollisionPositionChange = function(UU, uU) {
              let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              FU ? (dU.setPosition(uU), dU.TW && dU.TW(FU)) : dU._previousPosition.XM(dU._position);
              const tU = Math.cos(dU.alpha),
                aU = Math.sin(dU.alpha),
                gU = Math.cos(dU.beta);
              let pU = Math.sin(dU.beta);
              0 === pU && (pU = 1e-4);
              const nU = dU._getTargetPosition();
              dU._computationVector.lFU(dU.radius * tU * pU, dU.radius * gU, dU.radius * aU * pU), nU.addToRef(dU._computationVector, dU._newPosition), dU._position.XM(dU._newPosition);
              let NU = dU.upVector;
              dU.allowUpsideDown && dU.beta < 0 && (NU = NU.clone(), NU = NU.Pe()), dU._computeViewMatrix(dU._position, nU, NU), dU._viewMatrix.addAtIndex(12, dU.targetScreenOffset.x), dU._viewMatrix.addAtIndex(13, dU.targetScreenOffset.y), dU._collisionTriggered = !1
            }, this.Mo = pU.p.Zero(), nU && this.setTarget(nU), this.alpha = uU, this.beta = FU, this.radius = aU, this.getViewMatrix(), this.inputs = new jU(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new kU(this.vY(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Mo = new pU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = pU.n.Zero()
          }
          _updateCache(UU) {
            UU || super._updateCache(), this._cache.Mo.XM(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.XM(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const UU = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? UU.addToRef(this._targetBoundingCenter, this.Mo) : this.Mo.XM(UU)
            }
            const UU = this._getLockedTargetPosition();
            return UU || this.Mo
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > WU.d && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              gU = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != gU ? this._currentInterpolationFactor = gU : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = BU(UU, this._goalAlpha), this._goalBeta = BU(uU, this._goalBeta), this._goalRadius = BU(FU, this._goalRadius), this._goalTarget.set(BU(tU.x, this._goalTarget.x), BU(tU.y, this._goalTarget.y), BU(tU.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(BU(aU.x, this._goalTargetScreenOffset.x), BU(aU.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, nU.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, nU.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, nU.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, nU.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Mo.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(UU, uU) {
            let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const aU = arguments;
            uU = iU.i.BackCompatCameraNoPreventDefault(aU), this._useCtrlForPanning = FU, this._panningMouseButton = tU, "boolean" === typeof aU[0] && (aU.length > 1 && (this._useCtrlForPanning = aU[1]), aU.length > 2 && (this._panningMouseButton = aU[2])), this.inputs.attachElement(uU), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(UU, uU, FU) {
            const tU = this.invertRotation ? -1 : 1;
            let aU = UU * this._calculateHandednessMultiplier();
            this.beta < 0 && (aU *= -1), this.alpha += aU * tU, this.beta += uU * tU, this.radius -= FU
          }
          _applyPanDelta(UU, uU) {
            const FU = pU.m.tL[0].lFU(UU, uU, uU);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), FU.multiplyInPlace(this.panningAxis), pU.p.TransformNormalToRef(FU, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const UU = this.upVector,
                uU = pU.p.CrossToRef(this._transformedDirection, UU, this._transformedDirection);
              pU.p.CrossToRef(UU, uU, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Mo);
                pU.p.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Mo.XM(this._transformedDirection)
              } else {
                if (this.parent) {
                  const UU = pU.m.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(UU), UU.transposeToRef(UU), pU.p.TransformCoordinatesToRef(this._transformedDirection, UU, this._transformedDirection)
                }
                this.Mo.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let UU = !1;
            this.movement.computeCurrentFrameDeltas();
            const uU = this.movement.rotationDeltaCurrentFrame,
              FU = this.movement.zoomDeltaCurrentFrame,
              tU = this.movement.panDeltaCurrentFrame;
            if (0 === uU.x && 0 === uU.y && 0 === FU && 0 === tU.x && 0 === tU.y || (UU = !0, 0 === uU.x && 0 === uU.y && 0 === FU || this._applyRotationAndZoomDelta(uU.x, uU.y, FU), 0 === tU.x && 0 === tU.y || this._applyPanDelta(tU.x, tU.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), UU = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const uU = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < uU && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < uU && (this.inertialPanningY = 0), UU = !0
            }
            if (UU) this.stopInterpolation();
            else if (this._isInterpolating) {
              let UU = !1;
              const uU = this._scene.uL().getDeltaTime() / 1e3,
                FU = 1 - Math.pow(2, -uU / this._currentInterpolationFactor),
                tU = BU(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const uU = pU.m.tL[0].set(BU(this._goalTarget.x, this.Mo.x), BU(this._goalTarget.y, this.Mo.y), BU(this._goalTarget.z, this.Mo.z));
                pU.p.LerpToRef(this.target, uU, FU, this.Mo), 10 * pU.p.Distance(this.target, uU) / tU < WU.d ? (this._goalTarget.set(NaN, NaN, NaN), this.target.XM(uU), this.setTarget(this.target, !1, !0, !0)) : UU = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const uU = pU.h.RotationAlphaBetaGammaToRef(BU(this._goalAlpha, this.alpha), BU(this._goalBeta, this.beta), 0, pU.m.Quaternion[0]),
                  tU = pU.h.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, pU.m.Quaternion[1]),
                  aU = pU.h.SlerpToRef(tU, uU, FU, pU.m.Quaternion[2]);
                aU.normalize();
                const gU = aU.toAlphaBetaGammaToRef(pU.m.tL[0]);
                if (this.alpha = gU.x, this.beta = gU.y, aU.isApprox(uU, WU.d / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const UU = uU.toAlphaBetaGammaToRef(pU.m.tL[0]);
                  this.alpha = UU.x, this.beta = UU.y
                } else UU = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (tU - this.radius) * FU, Math.abs(tU / this.radius - 1) < WU.d ? (this._goalRadius = NaN, this.radius = tU) : UU = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const uU = pU.m.Vector2[0].set(BU(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), BU(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                pU.n.LerpToRef(this.targetScreenOffset, uU, FU, this.targetScreenOffset), pU.n.Distance(this.targetScreenOffset, uU) < WU.d ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.XM(uU)) : UU = !0
              }
              this._isInterpolating = UU
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || pU.p.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const UU = this.alpha;
            var uU, FU;
            this.alpha = function(UU) {
              let uU = Math.PI / 2;
              return 0 === UU.x && 0 === UU.z || (uU = Math.acos(UU.x / Math.sqrt(Math.pow(UU.x, 2) + Math.pow(UU.z, 2)))), UU.z < 0 && (uU = 2 * Math.PI - uU), uU
            }(this._computationVector), this.beta = (uU = this._computationVector.y, FU = this.radius, Math.acos(uU / FU));
            const tU = Math.round((UU - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * tU * Math.PI, this._checkLimits()
          }
          setPosition(UU) {
            this._position.equals(UU) || (this._position.XM(UU), this.rebuildAnglesAndRadius())
          }
          setTarget(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (tU = this.overrideCloneAlphaBetaRadius ?? tU, UU.computeWorldMatrix) uU && UU.nD ? this._targetBoundingCenter = UU.nD().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, UU.computeWorldMatrix(), this._targetHost = UU, this.Mo = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const uU = UU,
                tU = this._getTargetPosition();
              if (tU && !FU && tU.equals(uU)) return;
              this._targetHost = null, this.Mo = uU, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            tU || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const UU = Math.cos(this.alpha),
              uU = Math.sin(this.alpha),
              FU = Math.cos(this.beta);
            let tU = Math.sin(this.beta);
            0 === tU && (tU = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const aU = this._getTargetPosition();
            if (this._computationVector.lFU(this.radius * UU * tU, this.radius * FU, this.radius * uU * tU), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || pU.p.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), aU.addToRef(this._computationVector, this._newPosition), this.vY().collisionsEnabled && this.checkCollisions) {
              const UU = this.vY().collisionCoordinator;
              this._collider || (this._collider = UU.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, UU.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.XM(this._newPosition);
              let UU = this.upVector;
              this.allowUpsideDown && tU < 0 && (UU = UU.Pe()), this._computeViewMatrix(this._position, aU, UU), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.XM(aU), this._viewMatrix
          }
          zoomOn(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            UU = UU || this.vY().meshes;
            const FU = dU.e.MinMax(UU);
            let tU = this._calculateLowerRadiusFromModelBoundingSphere(FU.min, FU.max);
            if (tU = Math.max(Math.min(tU, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = tU * this.zoomOnFactor, this.mode === qU.d.ORTHOGRAPHIC_CAMERA) {
              const UU = this.vY().uL().getAspectRatio(this),
                uU = tU * this.zoomOnFactor / 2;
              this.orthoLeft = -uU * UU, this.orthoRight = uU * UU, this.orthoBottom = -uU, this.orthoTop = uU
            }
            this.focusOn({
              min: FU.min,
              max: FU.max,
              distance: tU
            }, uU)
          }
          focusOn(UU) {
            let uU, FU, tU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === UU.min) {
              const tU = UU || this.vY().meshes;
              uU = dU.e.MinMax(tU), FU = pU.p.Distance(uU.min, uU.max)
            } else {
              uU = UU, FU = UU.distance
            }
            this.Mo = dU.e.Center(uU), tU || (this.maxZ = 2 * FU)
          }
          createRigCamera(uU, FU) {
            let tU = 0;
            switch (this.cameraRigMode) {
              case qU.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case qU.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case qU.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case qU.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case qU.d.RIG_MODE_VR:
                tU = this._cameraRigParams.stereoHalfAngle * (0 === FU ? 1 : -1);
                break;
              case qU.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                tU = this._cameraRigParams.stereoHalfAngle * (0 === FU ? -1 : 1)
            }
            const aU = new UU(uU, this.alpha + tU, this.beta, this.radius, this.Mo, this.vY());
            return aU._cameraRigParams = {}, aU.isRigCamera = !0, aU.rigParent = this, aU.upVector = this.upVector, aU.mode = this.mode, aU.orthoLeft = this.orthoLeft, aU.orthoRight = this.orthoRight, aU.orthoBottom = this.orthoBottom, aU.orthoTop = this.orthoTop, aU
          }
          _updateRigCameras() {
            const UU = this._rigCameras[0],
              uU = this._rigCameras[1];
            switch (UU.beta = uU.beta = this.beta, this.cameraRigMode) {
              case qU.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case qU.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case qU.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case qU.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case qU.d.RIG_MODE_VR:
                UU.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, uU.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case qU.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                UU.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, uU.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(UU, uU) {
            let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const tU = pU.p.Distance(UU, uU),
              aU = this.vY().uL().getAspectRatio(this),
              gU = Math.tan(this.fov / 2),
              nU = gU * aU,
              NU = .5 * tU * FU,
              dU = NU * Math.sqrt(1 + 1 / (nU * nU)),
              AU = NU * Math.sqrt(1 + 1 / (gU * gU));
            return Math.max(dU, AU)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(TU[Symbol.metadata] ?? null) : void 0;
          uU = [(0, aU.K)()], FU = [(0, aU.K)()], NU = [(0, aU.K)()], AU = [(0, aU.K)()], oU = [(0, aU.I)("target")], xU = [(0, aU.x)("targetHost")], LU = [(0, aU.K)()], vU = [(0, aU.K)()], sU = [(0, aU.K)()], GU = [(0, aU.K)()], PU = [(0, aU.K)()], hU = [(0, aU.K)()], EU = [(0, aU.K)()], yU = [(0, aU.K)()], cU = [(0, aU.K)()], zU = [(0, aU.K)()], JU = [(0, aU.K)()], SU = [(0, aU.K)()], ZU = [(0, aU.K)()], QU = [(0, aU.K)()], rU = [(0, aU.I)()], IU = [(0, aU.K)()], MU = [(0, aU.K)()], XU = [(0, aU.K)()], RU = [(0, aU.F)()], fU = [(0, aU.K)()], lU = [(0, aU.K)()], OU = [(0, aU.K)()], (0, tU.j)(UU, null, LU, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "inertialAlphaOffset" in UU,
              get: UU => UU.inertialAlphaOffset
            },
            metadata: gU
          }, null, HU), (0, tU.j)(UU, null, vU, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "inertialBetaOffset" in UU,
              get: UU => UU.inertialBetaOffset
            },
            metadata: gU
          }, null, HU), (0, tU.j)(UU, null, sU, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "inertialRadiusOffset" in UU,
              get: UU => UU.inertialRadiusOffset
            },
            metadata: gU
          }, null, HU), (0, tU.j)(UU, null, IU, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: UU => "panningInertia" in UU,
              get: UU => UU.panningInertia
            },
            metadata: gU
          }, null, HU), (0, tU.j)(UU, null, MU, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: UU => "zoomToMouseLocation" in UU,
              get: UU => UU.zoomToMouseLocation
            },
            metadata: gU
          }, null, HU), (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: UU => "alpha" in UU,
              get: UU => UU.alpha,
              set: (UU, uU) => {
                UU.alpha = uU
              }
            },
            metadata: gU
          }, mU, wU), (0, tU.j)(null, null, FU, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: UU => "beta" in UU,
              get: UU => UU.beta,
              set: (UU, uU) => {
                UU.beta = uU
              }
            },
            metadata: gU
          }, YU, VU), (0, tU.j)(null, null, NU, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: UU => "radius" in UU,
              get: UU => UU.radius,
              set: (UU, uU) => {
                UU.radius = uU
              }
            },
            metadata: gU
          }, DU, Uu), (0, tU.j)(null, null, AU, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: UU => "overrideCloneAlphaBetaRadius" in UU,
              get: UU => UU.overrideCloneAlphaBetaRadius,
              set: (UU, uU) => {
                UU.overrideCloneAlphaBetaRadius = uU
              }
            },
            metadata: gU
          }, uu, Fu), (0, tU.j)(null, null, oU, {
            kind: "field",
            name: "Mo",
            static: !1,
            private: !1,
            access: {
              has: UU => "Mo" in UU,
              get: UU => UU.Mo,
              set: (UU, uU) => {
                UU.Mo = uU
              }
            },
            metadata: gU
          }, tu, au), (0, tU.j)(null, null, xU, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: UU => "_targetHost" in UU,
              get: UU => UU._targetHost,
              set: (UU, uU) => {
                UU._targetHost = uU
              }
            },
            metadata: gU
          }, gu, pu), (0, tU.j)(null, null, GU, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "lowerAlphaLimit" in UU,
              get: UU => UU.lowerAlphaLimit,
              set: (UU, uU) => {
                UU.lowerAlphaLimit = uU
              }
            },
            metadata: gU
          }, nu, Nu), (0, tU.j)(null, null, PU, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "upperAlphaLimit" in UU,
              get: UU => UU.upperAlphaLimit,
              set: (UU, uU) => {
                UU.upperAlphaLimit = uU
              }
            },
            metadata: gU
          }, du, Au), (0, tU.j)(null, null, hU, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "lowerBetaLimit" in UU,
              get: UU => UU.lowerBetaLimit,
              set: (UU, uU) => {
                UU.lowerBetaLimit = uU
              }
            },
            metadata: gU
          }, ou, Wu), (0, tU.j)(null, null, EU, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "upperBetaLimit" in UU,
              get: UU => UU.upperBetaLimit,
              set: (UU, uU) => {
                UU.upperBetaLimit = uU
              }
            },
            metadata: gU
          }, Ku, xu), (0, tU.j)(null, null, yU, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "lowerRadiusLimit" in UU,
              get: UU => UU.lowerRadiusLimit,
              set: (UU, uU) => {
                UU.lowerRadiusLimit = uU
              }
            },
            metadata: gU
          }, Lu, eu), (0, tU.j)(null, null, cU, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "upperRadiusLimit" in UU,
              get: UU => UU.upperRadiusLimit,
              set: (UU, uU) => {
                UU.upperRadiusLimit = uU
              }
            },
            metadata: gU
          }, bu, qu), (0, tU.j)(null, null, zU, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "lowerTargetYLimit" in UU,
              get: UU => UU.lowerTargetYLimit,
              set: (UU, uU) => {
                UU.lowerTargetYLimit = uU
              }
            },
            metadata: gU
          }, Cu, vu), (0, tU.j)(null, null, JU, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: UU => "inertialPanningX" in UU,
              get: UU => UU.inertialPanningX,
              set: (UU, uU) => {
                UU.inertialPanningX = uU
              }
            },
            metadata: gU
          }, iu, su), (0, tU.j)(null, null, SU, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: UU => "inertialPanningY" in UU,
              get: UU => UU.inertialPanningY,
              set: (UU, uU) => {
                UU.inertialPanningY = uU
              }
            },
            metadata: gU
          }, Gu, Pu), (0, tU.j)(null, null, ZU, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: UU => "pinchToPanMaxDistance" in UU,
              get: UU => UU.pinchToPanMaxDistance,
              set: (UU, uU) => {
                UU.pinchToPanMaxDistance = uU
              }
            },
            metadata: gU
          }, hu, Eu), (0, tU.j)(null, null, QU, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "panningDistanceLimit" in UU,
              get: UU => UU.panningDistanceLimit,
              set: (UU, uU) => {
                UU.panningDistanceLimit = uU
              }
            },
            metadata: gU
          }, yu, cu), (0, tU.j)(null, null, rU, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: UU => "panningOriginTarget" in UU,
              get: UU => UU.panningOriginTarget,
              set: (UU, uU) => {
                UU.panningOriginTarget = uU
              }
            },
            metadata: gU
          }, zu, Ju), (0, tU.j)(null, null, XU, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: UU => "zoomOnFactor" in UU,
              get: UU => UU.zoomOnFactor,
              set: (UU, uU) => {
                UU.zoomOnFactor = uU
              }
            },
            metadata: gU
          }, Su, Zu), (0, tU.j)(null, null, RU, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "targetScreenOffset" in UU,
              get: UU => UU.targetScreenOffset,
              set: (UU, uU) => {
                UU.targetScreenOffset = uU
              }
            },
            metadata: gU
          }, ju, Qu), (0, tU.j)(null, null, fU, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: UU => "allowUpsideDown" in UU,
              get: UU => UU.allowUpsideDown,
              set: (UU, uU) => {
                UU.allowUpsideDown = uU
              }
            },
            metadata: gU
          }, ru, Iu), (0, tU.j)(null, null, lU, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: UU => "useInputToRestoreState" in UU,
              get: UU => UU.useInputToRestoreState,
              set: (UU, uU) => {
                UU.useInputToRestoreState = uU
              }
            },
            metadata: gU
          }, ku, Bu), (0, tU.j)(null, null, OU, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: UU => "restoreStateInterpolationFactor" in UU,
              get: UU => UU.restoreStateInterpolationFactor,
              set: (UU, uU) => {
                UU.restoreStateInterpolationFactor = uU
              }
            },
            metadata: gU
          }, Mu, Xu), gU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gU
          })
        })(), UU
      })(),
      XU = !1;
    XU || (XU = !0, NU.b.AddNodeConstructor("ArcRotateCamera", ((UU, uU) => () => new MU(UU, 0, 0, 1, pU.p.Zero(), uU))), (0, QU.f)("BABYLON.ArcRotateCamera", MU))
  },
  44014: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU.c
    });
    var tU = FU(44019);
    (0, tU.e)()
  },
  44019: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      e: () => WU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(40401),
      pU = FU(40516),
      nU = FU(44027),
      NU = FU(43979),
      dU = FU(40440);
    let AU = (() => {
        var UU;
        let uU, FU, NU = nU.c,
          dU = [],
          AU = [],
          oU = [],
          WU = [];
        return UU = class extends NU {
          constructor(UU, uU, FU, aU) {
            super(UU, FU, aU), this.groundColor = (0, tU.l)(this, dU, new pU.c(0, 0, 0)), this.direction = ((0, tU.l)(this, AU), (0, tU.l)(this, oU, void 0)), (0, tU.l)(this, WU), this.direction = uU || gU.p.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(UU) {
            return this.direction = gU.p.Normalize(UU.subtract(gU.p.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(UU, uU) {
            const FU = gU.p.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", FU.x, FU.y, FU.z, 0, uU), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), uU), this
          }
          transferToNodeMaterialEffect(UU, uU) {
            const FU = gU.p.Normalize(this.direction);
            return UU.setFloat3(uU, FU.x, FU.y, FU.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = gU.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return nU.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(UU, uU) {
            UU["HEMILIGHT" + uU] = !0
          }
        }, (() => {
          const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(NU[Symbol.metadata] ?? null) : void 0;
          uU = [(0, aU.m)()], FU = [(0, aU.I)()], (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "groundColor" in UU,
              get: UU => UU.groundColor,
              set: (UU, uU) => {
                UU.groundColor = uU
              }
            },
            metadata: gU
          }, dU, AU), (0, tU.j)(null, null, FU, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: UU => "direction" in UU,
              get: UU => UU.direction,
              set: (UU, uU) => {
                UU.direction = uU
              }
            },
            metadata: gU
          }, oU, WU), gU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gU
          })
        })(), UU
      })(),
      oU = !1;

    function WU() {
      oU || (oU = !0, NU.b.AddNodeConstructor("Light_Type_3", ((UU, uU) => () => new AU(UU, gU.p.Zero(), uU))), (0, dU.f)("BABYLON.HemisphericLight", AU))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);