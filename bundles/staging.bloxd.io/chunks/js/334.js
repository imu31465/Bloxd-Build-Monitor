export const id = 334;
export const ids = [334];
export const modules = {
  45806: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => kN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(41280),
      uN = eN(41256),
      KN = eN(41289),
      HN = eN(44993),
      FN = eN(45169),
      fN = eN(44947),
      rN = eN(44681),
      dN = eN(41263);
    class LN {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(NN) {
        this._zoomStopsAnimation = NN
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(NN) {
        this._idleRotationSpeed = NN
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(NN) {
        this._idleRotationWaitTime = NN
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(NN) {
        this._idleRotationSpinupTime = NN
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
      attach(NN) {
        this._attachedCamera = NN;
        const nN = this._attachedCamera.UW();
        this._onPrePointerObservableObserver = nN.onPrePointerObservable.add((NN => {
          NN.type !== fN.c.POINTERDOWN ? NN.type === fN.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = NN.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const NN = rN.b.Now;
          let nN = 0;
          null != this._lastFrameTime && (nN = NN - this._lastFrameTime), this._lastFrameTime = NN, this._applyUserInteraction();
          const eN = NN - this._lastInteractionTime - this._idleRotationWaitTime,
            tN = Math.max(Math.min(eN / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * tN, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (nN / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const NN = this._attachedCamera.UW();
        this._onPrePointerObservableObserver && NN.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(NN) {
        this._lastInteractionTime = NN ?? rN.b.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < dN.e
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let NN = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (NN = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? NN : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = rN.b.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    eN(45813);
    class BN {
      constructor() {
        this._easingMode = BN.EASINGMODE_EASEIN
      }
      setEasingMode(NN) {
        const nN = Math.min(Math.max(NN, 0), 2);
        this._easingMode = nN
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(NN) {
        throw new Error("You must implement this method")
      }
      ease(NN) {
        switch (this._easingMode) {
          case BN.EASINGMODE_EASEIN:
            return this.easeInCore(NN);
          case BN.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - NN)
        }
        return NN >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - NN))) + .5 : .5 * this.easeInCore(2 * NN)
      }
    }
    BN.EASINGMODE_EASEIN = 0, BN.EASINGMODE_EASEOUT = 1, BN.EASINGMODE_EASEINOUT = 2;
    var jN = eN(45819);
    class TN {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(NN) {
        if (this._autoTransitionRange === NN) return;
        this._autoTransitionRange = NN;
        const nN = this._attachedCamera;
        nN && (NN ? this._onMeshTargetChangedObserver = nN.onMeshTargetChangedObservable.add((NN => {
          if (NN && (NN.computeWorldMatrix(!0), NN.L_)) {
            const nN = NN.L_().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * nN, this.upperRadiusTransitionRange = .05 * nN
          }
        })) : this._onMeshTargetChangedObserver && nN.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(NN) {
        this._attachedCamera = NN, this._onAfterCheckInputsObserver = NN.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(NN) {
        return !!this._attachedCamera && (this._attachedCamera.radius === NN && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(NN) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (TN.EasingFunction.setEasingMode(TN.EasingMode), this._radiusBounceTransition = jN.c.CreateAnimation("radius", jN.c.ANIMATIONTYPE_FLOAT, 60, TN.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const nN = jN.c.TransitionTo("radius", this._attachedCamera.radius + NN, this._attachedCamera, this._attachedCamera.UW(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        nN && this._animatables.push(nN)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    TN.EasingFunction = new class extends BN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = NN
      }
      easeInCore(NN) {
        const nN = Math.max(0, this.amplitude);
        return Math.pow(NN, 3) - NN * nN * Math.sin(3.141592653589793 * NN)
      }
    }(.3), TN.EasingMode = BN.EASINGMODE_EASEOUT;
    class hN {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new VN.c, this._mode = hN.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(NN) {
        this._mode = NN
      }
      get mode() {
        return this._mode
      }
      set radiusScale(NN) {
        this._radiusScale = NN
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(NN) {
        this._positionScale = NN
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(NN) {
        this._defaultElevation = NN
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(NN) {
        this._elevationReturnTime = NN
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(NN) {
        this._elevationReturnWaitTime = NN
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(NN) {
        this._zoomStopsAnimation = NN
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(NN) {
        this._framingTime = NN
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(NN) {
        this._attachedCamera = NN;
        const nN = this._attachedCamera.UW();
        hN.EasingFunction.setEasingMode(hN.EasingMode), this._onPrePointerObservableObserver = nN.onPrePointerObservable.add((NN => {
          NN.type !== fN.c.POINTERDOWN ? NN.type === fN.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = NN.onMeshTargetChangedObservable.add((NN => {
          NN && NN.L_ && this.zoomOnMesh(NN, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = NN.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const NN = this._attachedCamera.UW();
        this._onPrePointerObservableObserver && NN.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        NN.computeWorldMatrix(!0);
        const tN = NN.L_().boundingBox;
        this.zoomOnBoundingInfo(tN.minimumWorld, tN.maximumWorld, nN, eN)
      }
      zoomOnMeshHierarchy(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        NN.computeWorldMatrix(!0);
        const tN = NN.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(tN.min, tN.max, nN, eN)
      }
      zoomOnMeshesHierarchy(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const tN = new uN.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          ON = new uN.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let VN = 0; VN < NN.length; VN++) {
          const nN = NN[VN].getHierarchyBoundingVectors(!0);
          uN.q.CheckExtends(nN.min, tN, ON), uN.q.CheckExtends(nN.max, tN, ON)
        }
        this.zoomOnBoundingInfo(tN, ON, nN, eN)
      }
      zoomOnBoundingInfo(NN, nN) {
        let eN, tN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const VN = NN.y,
          KN = VN + (nN.y - VN) * this._positionScale,
          HN = nN.subtract(NN).scale(.5);
        if (!isFinite(KN)) return !1;
        if (tN) eN = new uN.q(0, KN, 0);
        else {
          const nN = NN.add(HN);
          eN = new uN.q(nN.x, KN, nN.z)
        }
        this._vectorTransition || (this._vectorTransition = jN.c.CreateAnimation("target", jN.c.ANIMATIONTYPE_VECTOR3, 60, hN.EasingFunction)), this._betaIsAnimating = !0;
        let FN = jN.c.TransitionTo("target", eN, this._attachedCamera, this._attachedCamera.UW(), 60, this._vectorTransition, this._framingTime);
        FN && this._animatables.push(FN);
        let fN = 0;
        if (this._mode === hN.FitFrustumSidesMode) {
          const eN = this._calculateLowerRadiusFromModelBoundingSphere(NN, nN);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = HN.length() + this._attachedCamera.minZ), fN = eN
        } else this._mode === hN.IgnoreBoundsSizeMode && (fN = this._calculateLowerRadiusFromModelBoundingSphere(NN, nN), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const eN = nN.subtract(NN).length();
          this._attachedCamera.panningSensibility = 5e3 / eN, this._attachedCamera.wheelPrecision = 100 / fN
        }
        return this._radiusTransition || (this._radiusTransition = jN.c.CreateAnimation("radius", jN.c.ANIMATIONTYPE_FLOAT, 60, hN.EasingFunction)), FN = jN.c.TransitionTo("radius", fN, this._attachedCamera, this._attachedCamera.UW(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), ON && ON(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), FN && this._animatables.push(FN), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(NN, nN) {
        const eN = this._attachedCamera;
        if (!eN) return 0;
        let tN = eN._calculateLowerRadiusFromModelBoundingSphere(NN, nN, this._radiusScale);
        return eN.lowerRadiusLimit && this._mode === hN.IgnoreBoundsSizeMode && (tN = tN < eN.lowerRadiusLimit ? eN.lowerRadiusLimit : tN), eN.upperRadiusLimit && (tN = tN > eN.upperRadiusLimit ? eN.upperRadiusLimit : tN), tN
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const NN = rN.b.Now - this._lastInteractionTime,
          nN = .5 * Math.PI - this._defaultElevation,
          eN = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > eN && NN >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = jN.c.CreateAnimation("beta", jN.c.ANIMATIONTYPE_FLOAT, 60, hN.EasingFunction));
          const NN = jN.c.TransitionTo("beta", nN, this._attachedCamera, this._attachedCamera.UW(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          NN && this._animatables.push(NN)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = rN.b.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    hN.EasingFunction = new class extends BN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = NN
      }
      easeInCore(NN) {
        return this.exponent <= 0 ? NN : (Math.exp(this.exponent * NN) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, hN.EasingMode = BN.EASINGMODE_EASEINOUT, hN.IgnoreBoundsSizeMode = 0, hN.FitFrustumSidesMode = 1;
    var RN = eN(44986),
      XN = eN(44979),
      YN = eN(45016),
      gN = eN(44874);
    let JN = (() => {
        var NN;
        let nN, eN = [],
          VN = [];
        return NN = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, tN.m)(this, eN, [0, 1, 2]), this._pointerInput = (0, tN.m)(this, VN)
          }
          attachControl(NN) {
            NN = gN.l.BackCompatCameraNoPreventDefault(arguments);
            const nN = this.camera.zB(),
              eN = nN.getInputElement();
            let tN = 0,
              ON = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = VN => {
              const uN = VN.event,
                KN = "touch" === uN.pointerType;
              if (VN.type !== fN.c.POINTERMOVE && -1 === this.buttons.indexOf(uN.button)) return;
              const HN = uN.target;
              if (this._altKey = uN.altKey, this._ctrlKey = uN.ctrlKey, this._metaKey = uN.metaKey, this._shiftKey = uN.shiftKey, this._buttonsPressed = uN.buttons, nN.isPointerLock) {
                const NN = uN.movementX,
                  nN = uN.movementY;
                this.onTouch(null, NN, nN), this._pointA = null, this._pointB = null
              } else {
                if (VN.type !== fN.c.POINTERDOWN && VN.type !== fN.c.POINTERDOUBLETAP && KN && this._pointA?.pointerId !== uN.pointerId && this._pointB?.pointerId !== uN.pointerId) return;
                if (VN.type !== fN.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !KN)
                  if (VN.type === fN.c.POINTERDOUBLETAP) this.onDoubleTap(uN.pointerType, uN);
                  else if (VN.type !== fN.c.POINTERUP || this._currentMousePointerIdDown !== uN.pointerId && !KN) {
                  if (VN.type === fN.c.POINTERMOVE)
                    if (NN || uN.preventDefault(), this._pointA && null === this._pointB) {
                      const NN = uN.clientX - this._pointA.x,
                        nN = uN.clientY - this._pointA.y;
                      this._pointA.x = uN.clientX, this._pointA.y = uN.clientY, this.onTouch(this._pointA, NN, nN)
                    } else if (this._pointA && this._pointB) {
                    const NN = this._pointA.pointerId === uN.pointerId ? this._pointA : this._pointB;
                    NN.x = uN.clientX, NN.y = uN.clientY;
                    const nN = this._pointA.x - this._pointB.x,
                      eN = this._pointA.y - this._pointB.y,
                      KN = nN * nN + eN * eN,
                      HN = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: uN.pointerId,
                        type: VN.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, tN, KN, ON, HN), ON = HN, tN = KN
                  }
                } else {
                  try {
                    HN?.releasePointerCapture(uN.pointerId)
                  } catch (FN) {}
                  KN || (this._pointB = null), nN._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == uN.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == uN.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== tN || ON) && (this.onMultiTouch(this._pointA, this._pointB, tN, 0, ON, null), tN = 0, ON = null), this._currentMousePointerIdDown = -1, this.onButtonUp(uN), NN || uN.preventDefault()
                } else {
                  try {
                    HN?.setPointerCapture(uN.pointerId)
                  } catch (FN) {}
                  if (null === this._pointA) this._pointA = {
                    x: uN.clientX,
                    y: uN.clientY,
                    pointerId: uN.pointerId,
                    type: uN.pointerType,
                    button: uN.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: uN.clientX,
                      y: uN.clientY,
                      pointerId: uN.pointerId,
                      type: uN.pointerType,
                      button: uN.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || KN || (this._currentMousePointerIdDown = uN.pointerId), this.onButtonDown(uN), NN || (uN.preventDefault(), eN && eN.focus())
                }
              }
            }, this._observer = this.camera.UW()._inputManager._addCameraPointerObserver(this._pointerInput, fN.c.POINTERDOWN | fN.c.POINTERUP | fN.c.POINTERMOVE | fN.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, tN = 0, ON = null, this.onLostFocus()
            }, this._contextMenuBind = NN => this.onContextMenu(NN), eN && eN.addEventListener("contextmenu", this._contextMenuBind, !1);
            const VN = this.camera.UW().zB().getHostWindow();
            VN && gN.l.RegisterTopRootEvents(VN, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const NN = this.camera.UW().zB().getHostWindow();
              NN && gN.l.UnregisterTopRootEvents(NN, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.UW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const NN = this.camera.UW().zB().getInputElement();
                NN && NN.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(NN, nN) {}
          onTouch(NN, nN, eN) {}
          onMultiTouch(NN, nN, eN, tN, ON, VN) {}
          onContextMenu(NN) {
            NN.preventDefault()
          }
          onButtonDown(NN) {}
          onButtonUp(NN) {}
          onLostFocus() {}
        }, (() => {
          const uN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          nN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: NN => "buttons" in NN,
              get: NN => NN.buttons,
              set: (NN, nN) => {
                NN.buttons = nN
              }
            },
            metadata: uN
          }, eN, VN), uN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: uN
          })
        })(), NN
      })(),
      iN = (() => {
        var NN;
        let nN, eN, VN, uN = JN,
          KN = [],
          HN = [],
          FN = [],
          fN = [],
          rN = [],
          dN = [];
        return NN = class extends uN {
          constructor() {
            super(...arguments), this.pinchZoom = (0, tN.m)(this, KN, !0), this.multiTouchPanning = ((0, tN.m)(this, HN), (0, tN.m)(this, FN, !0)), this.multiTouchPanAndZoom = ((0, tN.m)(this, fN), (0, tN.m)(this, rN, !0)), this._isPinching = ((0, tN.m)(this, dN), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(NN, nN) {}
          _computeMultiTouchPanning(NN, nN) {}
          onMultiTouch(NN, nN, eN, tN, ON, VN) {
            0 === eN && null === ON || 0 === tN && null === VN || (this.multiTouchPanAndZoom ? (this._computePinchZoom(eN, tN), this._computeMultiTouchPanning(ON, VN)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(eN, tN), this._isPinching = !0) : this._computeMultiTouchPanning(ON, VN)) : this.multiTouchPanning ? this._computeMultiTouchPanning(ON, VN) : this.pinchZoom && this._computePinchZoom(eN, tN))
          }
          onButtonUp(NN) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const LN = "function" === typeof Symbol && Symbol.metadata ? Object.create(uN[Symbol.metadata] ?? null) : void 0;
          nN = [(0, ON.A)()], eN = [(0, ON.A)()], VN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: NN => "pinchZoom" in NN,
              get: NN => NN.pinchZoom,
              set: (NN, nN) => {
                NN.pinchZoom = nN
              }
            },
            metadata: LN
          }, KN, HN), (0, tN.i)(null, null, eN, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: NN => "multiTouchPanning" in NN,
              get: NN => NN.multiTouchPanning,
              set: (NN, nN) => {
                NN.multiTouchPanning = nN
              }
            },
            metadata: LN
          }, FN, fN), (0, tN.i)(null, null, VN, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: NN => "multiTouchPanAndZoom" in NN,
              get: NN => NN.multiTouchPanAndZoom,
              set: (NN, nN) => {
                NN.multiTouchPanAndZoom = nN
              }
            },
            metadata: LN
          }, rN, dN), LN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: LN
          })
        })(), NN
      })(),
      wN = (() => {
        var NN;
        let nN, eN, VN, uN, KN, HN, FN, fN = iN,
          rN = [],
          dN = [],
          LN = [],
          BN = [],
          jN = [],
          TN = [],
          hN = [],
          RN = [],
          XN = [],
          YN = [],
          gN = [],
          JN = [],
          wN = [],
          ZN = [];
        return NN = class extends fN {
          constructor() {
            super(...arguments), this.buttons = (0, tN.m)(this, rN, [0, 1, 2]), this.angularSensibilityX = ((0, tN.m)(this, dN), (0, tN.m)(this, LN, 1e3)), this.angularSensibilityY = ((0, tN.m)(this, BN), (0, tN.m)(this, jN, 1e3)), this.pinchPrecision = ((0, tN.m)(this, TN), (0, tN.m)(this, hN, 12)), this.pinchDeltaPercentage = ((0, tN.m)(this, RN), (0, tN.m)(this, XN, 0)), this.useNaturalPinchZoom = ((0, tN.m)(this, YN), (0, tN.m)(this, gN, !1)), this.panningSensibility = ((0, tN.m)(this, JN), (0, tN.m)(this, wN, 1e3)), this.pinchInwards = ((0, tN.m)(this, ZN), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(NN, nN) {
            if (NN && nN) {
              const eN = nN.x - NN.x,
                tN = nN.y - NN.y,
                ON = this.camera.movement.input.getEntry("pointer", "pan"),
                VN = ON?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== VN && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -eN * VN, this.camera.movement.panAccumulatedPixels.y += tN * VN)
            }
          }
          _computePinchZoom(nN, eN) {
            const tN = this.camera.radius || NN.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = tN * Math.sqrt(nN) / Math.sqrt(eN);
            else if (this.pinchDeltaPercentage) {
              const NN = .001 * (eN - nN) * tN * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += NN
            } else {
              const NN = (eN - nN) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += NN
            }
          }
          onTouch(NN, nN, eN) {
            const tN = this._activeEntry ?? (this.camera.zB().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (tN)
              if ("pan" === tN.interaction) {
                const NN = tN.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== NN && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -nN * NN, this.camera.movement.panAccumulatedPixels.y += eN * NN)
              } else if ("rotate" === tN.interaction) {
              const NN = tN.kNN ?? tN.sensitivity ?? 1 / this.angularSensibilityX,
                ON = tN.UNN ?? tN.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -nN * NN, this.camera.movement.rotationAccumulatedPixels.y += -eN * ON
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(NN, nN, eN, tN, ON, VN) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(tN) - Math.sqrt(eN)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(NN, nN, eN, tN, ON, VN)
          }
          onButtonDown(NN) {
            this._pointerConditions.button = NN.button, this._pointerModifiers.ctrl = NN.ctrlKey, this._pointerModifiers.alt = NN.altKey, this._pointerModifiers.shift = NN.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(NN)
          }
          onButtonUp(NN) {
            this._activeEntry = null, super.onButtonUp(NN)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const iN = "function" === typeof Symbol && Symbol.metadata ? Object.create(fN[Symbol.metadata] ?? null) : void 0;
          nN = [(0, ON.A)()], eN = [(0, ON.A)()], VN = [(0, ON.A)()], uN = [(0, ON.A)()], KN = [(0, ON.A)()], HN = [(0, ON.A)()], FN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: NN => "buttons" in NN,
              get: NN => NN.buttons,
              set: (NN, nN) => {
                NN.buttons = nN
              }
            },
            metadata: iN
          }, rN, dN), (0, tN.i)(null, null, eN, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: NN => "angularSensibilityX" in NN,
              get: NN => NN.angularSensibilityX,
              set: (NN, nN) => {
                NN.angularSensibilityX = nN
              }
            },
            metadata: iN
          }, LN, BN), (0, tN.i)(null, null, VN, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: NN => "angularSensibilityY" in NN,
              get: NN => NN.angularSensibilityY,
              set: (NN, nN) => {
                NN.angularSensibilityY = nN
              }
            },
            metadata: iN
          }, jN, TN), (0, tN.i)(null, null, uN, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: NN => "pinchPrecision" in NN,
              get: NN => NN.pinchPrecision,
              set: (NN, nN) => {
                NN.pinchPrecision = nN
              }
            },
            metadata: iN
          }, hN, RN), (0, tN.i)(null, null, KN, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: NN => "pinchDeltaPercentage" in NN,
              get: NN => NN.pinchDeltaPercentage,
              set: (NN, nN) => {
                NN.pinchDeltaPercentage = nN
              }
            },
            metadata: iN
          }, XN, YN), (0, tN.i)(null, null, HN, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: NN => "useNaturalPinchZoom" in NN,
              get: NN => NN.useNaturalPinchZoom,
              set: (NN, nN) => {
                NN.useNaturalPinchZoom = nN
              }
            },
            metadata: iN
          }, gN, JN), (0, tN.i)(null, null, FN, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: NN => "panningSensibility" in NN,
              get: NN => NN.panningSensibility,
              set: (NN, nN) => {
                NN.panningSensibility = nN
              }
            },
            metadata: iN
          }, wN, ZN), iN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iN
          })
        })(), NN.MinimumRadiusForPinch = .001, NN
      })();
    YN.c.ArcRotateCameraPointersInput = wN;
    var ZN = eN(44952);
    let bN = (() => {
      var NN;
      let nN, eN, VN, KN, HN, FN, fN, rN, dN, LN, BN, jN = [],
        TN = [],
        hN = [],
        RN = [],
        XN = [],
        YN = [],
        JN = [],
        iN = [],
        wN = [],
        bN = [],
        GN = [],
        sN = [],
        cN = [],
        oN = [],
        yN = [],
        CN = [],
        MN = [],
        DN = [],
        pN = [],
        vN = [],
        IN = [];
      return NN = class {
        constructor() {
          this.camera = (0, tN.m)(this, jN), this.keysUp = (0, tN.m)(this, TN, [38]), this.keysDown = ((0, tN.m)(this, hN), (0, tN.m)(this, RN, [40])), this.keysLeft = ((0, tN.m)(this, XN), (0, tN.m)(this, YN, [37])), this.keysRight = ((0, tN.m)(this, JN), (0, tN.m)(this, iN, [39])), this.keysReset = ((0, tN.m)(this, wN), (0, tN.m)(this, bN, [220])), this.keysZoomIn = ((0, tN.m)(this, GN), (0, tN.m)(this, sN, [187, 107])), this.keysZoomOut = ((0, tN.m)(this, cN), (0, tN.m)(this, oN, [189, 109])), this.panningSensibility = ((0, tN.m)(this, yN), (0, tN.m)(this, CN, 50)), this.zoomingSensibility = ((0, tN.m)(this, MN), (0, tN.m)(this, DN, 25)), this.angularSpeed = ((0, tN.m)(this, pN), (0, tN.m)(this, vN, .01)), this._useAltToZoom = ((0, tN.m)(this, IN), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new uN.p, this._panDirection = new uN.p
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(NN) {
          this._useAltToZoom = NN, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const NN = this.camera.movement.input,
            nN = NN.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && nN ? NN.inputMap.splice(NN.inputMap.indexOf(nN), 1) : this._useAltToZoom && !nN && NN.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(NN) {
          NN = gN.l.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.UW(), this._engine = this._scene.zB(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((nN => {
            const eN = nN.event;
            if (!eN.metaKey)
              if (nN.type === ZN.e.KEYDOWN) {
                if (this._ctrlPressed = eN.ctrlKey, this._altPressed = eN.altKey, -1 !== this.keysUp.indexOf(eN.keyCode) || -1 !== this.keysDown.indexOf(eN.keyCode) || -1 !== this.keysLeft.indexOf(eN.keyCode) || -1 !== this.keysRight.indexOf(eN.keyCode) || -1 !== this.keysReset.indexOf(eN.keyCode) || -1 !== this.keysZoomIn.indexOf(eN.keyCode) || -1 !== this.keysZoomOut.indexOf(eN.keyCode)) {
                  -1 === this._keys.indexOf(eN.keyCode) && this._keys.push(eN.keyCode), eN.preventDefault && (NN || eN.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(eN.keyCode) || -1 !== this.keysDown.indexOf(eN.keyCode) || -1 !== this.keysLeft.indexOf(eN.keyCode) || -1 !== this.keysRight.indexOf(eN.keyCode) || -1 !== this.keysReset.indexOf(eN.keyCode) || -1 !== this.keysZoomIn.indexOf(eN.keyCode) || -1 !== this.keysZoomOut.indexOf(eN.keyCode)) {
              const nN = this._keys.indexOf(eN.keyCode);
              nN >= 0 && this._keys.splice(nN, 1), eN.preventDefault && (NN || eN.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const NN = this.camera,
              nN = NN.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const eN = this._rotateDirection.set(0, 0),
              tN = this._panDirection.set(0, 0);
            let ON = 0,
              VN = 0;
            for (let uN = 0; uN < this._keys.length; uN++) {
              const KN = this._keys[uN];
              if (this._keyboardConditions.key = KN, -1 === this.keysReset.indexOf(KN)) {
                const NN = nN.resolveInteraction("keyboard", this._keyboardConditions);
                if (NN)
                  if ("pan" === NN.interaction) VN = Math.max(VN, NN.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(KN) ? tN.x -= 1 : -1 !== this.keysRight.indexOf(KN) ? tN.x += 1 : -1 !== this.keysUp.indexOf(KN) ? tN.y += 1 : -1 !== this.keysDown.indexOf(KN) && (tN.y -= 1);
                  else if ("zoom" === NN.interaction) {
                  const eN = NN.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(KN) || -1 !== this.keysZoomIn.indexOf(KN) ? nN.handlers.zoom(eN) : -1 === this.keysDown.indexOf(KN) && -1 === this.keysZoomOut.indexOf(KN) || nN.handlers.zoom(-eN)
                } else "rotate" === NN.interaction && (ON = Math.max(ON, NN.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(KN) ? eN.x -= 1 : -1 !== this.keysRight.indexOf(KN) ? eN.x += 1 : -1 !== this.keysUp.indexOf(KN) ? eN.y -= 1 : -1 !== this.keysDown.indexOf(KN) && (eN.y += 1))
              } - 1 !== this.keysReset.indexOf(KN) && NN.useInputToRestoreState && NN.restoreState()
            }
            0 === eN.x && 0 === eN.y || (eN.normalize().scaleInPlace(ON), nN.handlers.rotate(eN.x, eN.y)), 0 === tN.x && 0 === tN.y || (tN.normalize().scaleInPlace(VN), nN.handlers.pan(tN.x, tN.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const uN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [(0, ON.A)()], eN = [(0, ON.A)()], VN = [(0, ON.A)()], KN = [(0, ON.A)()], HN = [(0, ON.A)()], FN = [(0, ON.A)()], fN = [(0, ON.A)()], rN = [(0, ON.A)()], dN = [(0, ON.A)()], LN = [(0, ON.A)()], BN = [(0, ON.A)()], (0, tN.i)(NN, null, BN, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: NN => "useAltToZoom" in NN,
            get: NN => NN.useAltToZoom
          },
          metadata: uN
        }, null, jN), (0, tN.i)(null, null, nN, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysUp" in NN,
            get: NN => NN.keysUp,
            set: (NN, nN) => {
              NN.keysUp = nN
            }
          },
          metadata: uN
        }, TN, hN), (0, tN.i)(null, null, eN, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysDown" in NN,
            get: NN => NN.keysDown,
            set: (NN, nN) => {
              NN.keysDown = nN
            }
          },
          metadata: uN
        }, RN, XN), (0, tN.i)(null, null, VN, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysLeft" in NN,
            get: NN => NN.keysLeft,
            set: (NN, nN) => {
              NN.keysLeft = nN
            }
          },
          metadata: uN
        }, YN, JN), (0, tN.i)(null, null, KN, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysRight" in NN,
            get: NN => NN.keysRight,
            set: (NN, nN) => {
              NN.keysRight = nN
            }
          },
          metadata: uN
        }, iN, wN), (0, tN.i)(null, null, HN, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysReset" in NN,
            get: NN => NN.keysReset,
            set: (NN, nN) => {
              NN.keysReset = nN
            }
          },
          metadata: uN
        }, bN, GN), (0, tN.i)(null, null, FN, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysZoomIn" in NN,
            get: NN => NN.keysZoomIn,
            set: (NN, nN) => {
              NN.keysZoomIn = nN
            }
          },
          metadata: uN
        }, sN, cN), (0, tN.i)(null, null, fN, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysZoomOut" in NN,
            get: NN => NN.keysZoomOut,
            set: (NN, nN) => {
              NN.keysZoomOut = nN
            }
          },
          metadata: uN
        }, oN, yN), (0, tN.i)(null, null, rN, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: NN => "panningSensibility" in NN,
            get: NN => NN.panningSensibility,
            set: (NN, nN) => {
              NN.panningSensibility = nN
            }
          },
          metadata: uN
        }, CN, MN), (0, tN.i)(null, null, dN, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: NN => "zoomingSensibility" in NN,
            get: NN => NN.zoomingSensibility,
            set: (NN, nN) => {
              NN.zoomingSensibility = nN
            }
          },
          metadata: uN
        }, DN, pN), (0, tN.i)(null, null, LN, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: NN => "angularSpeed" in NN,
            get: NN => NN.angularSpeed,
            set: (NN, nN) => {
              NN.angularSpeed = nN
            }
          },
          metadata: uN
        }, vN, IN), uN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uN
        })
      })(), NN
    })();
    YN.c.ArcRotateCameraKeyboardMoveInput = bN;
    var GN = eN(41965),
      sN = eN(44959);
    let cN = (() => {
      var NN;
      let nN, eN, VN, HN = [],
        FN = [],
        rN = [],
        LN = [],
        BN = [],
        jN = [];
      return NN = class {
        constructor() {
          this.wheelPrecision = (0, tN.m)(this, HN, 3), this.zoomToMouseLocation = ((0, tN.m)(this, FN), (0, tN.m)(this, rN, !1)), this.wheelDeltaPercentage = ((0, tN.m)(this, LN), (0, tN.m)(this, BN, 0)), this.customComputeDeltaFromMouseWheel = ((0, tN.m)(this, jN), null), this._viewOffset = new uN.q(0, 0, 0), this._globalOffset = new uN.q(0, 0, 0), this._inertialPanning = uN.q.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(NN, nN) {
          let eN;
          const tN = .01 * NN * this.wheelDeltaPercentage * nN;
          return eN = NN > 0 ? tN / (1 + this.wheelDeltaPercentage) : tN * (1 + this.wheelDeltaPercentage), eN
        }
        attachControl(NN) {
          NN = gN.l.BackCompatCameraNoPreventDefault(arguments), this._wheel = nN => {
            if (nN.type !== fN.c.POINTERWHEEL) return;
            const eN = nN.event;
            let tN;
            const ON = eN.deltaMode === sN.b.DOM_DELTA_LINE ? 40 : 1,
              VN = -eN.deltaY * ON;
            if (this.customComputeDeltaFromMouseWheel) tN = this.customComputeDeltaFromMouseWheel(VN, this, eN);
            else if (this.wheelDeltaPercentage) {
              if (tN = this._computeDeltaFromMouseWheelLegacyEvent(VN, this.camera.radius), tN > 0) {
                const NN = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let nN = this.camera.radius,
                  eN = NN + tN;
                for (let tN = 0; tN < 20 && !(nN <= eN) && !(Math.abs(eN * this.camera.inertia) < .001); tN++) nN -= eN, eN *= this.camera.inertia;
                nN = (0, KN.Clamp)(nN, 0, Number.MAX_VALUE), tN = this._computeDeltaFromMouseWheelLegacyEvent(VN, nN)
              }
            } else {
              const NN = this.camera.movement.input.getEntry("wheel", "zoom");
              tN = VN * (NN?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            tN && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(tN)) : this.camera.movement.zoomAccumulatedPixels += tN), eN.preventDefault && (NN || eN.preventDefault())
          }, this._observer = this.camera.UW()._inputManager._addCameraPointerObserver(this._wheel, fN.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.QeN(0)
        }
        detachControl() {
          this._observer && (this.camera.UW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const NN = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(NN.inertialAlphaOffset) + Math.abs(NN.inertialBetaOffset) + Math.abs(NN.inertialRadiusOffset)) {
            this._updateHitPlane(), NN.target.addInPlace(this._inertialPanning), NN.radius -= this._zoomToMouseRadiusOffset;
            const nN = NN.movement.getFrameIndependentDecay(NN.inertia);
            this._inertialPanning.scaleInPlace(nN), this._zoomToMouseRadiusOffset *= nN, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < dN.e && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const NN = this.camera,
            nN = NN.target.subtract(NN.position);
          this._hitPlane = GN.e.FromPositionAndNormal(NN.target, nN)
        }
        _getPosition() {
          const NN = this.camera,
            nN = NN.UW(),
            eN = nN.createPickingRay(nN.pointerX, nN.pointerY, uN.d.Identity(), NN, !1);
          0 === NN.targetScreenOffset.x && 0 === NN.targetScreenOffset.y || (this._viewOffset.set(NN.targetScreenOffset.x, NN.targetScreenOffset.y, 0), NN.getViewMatrix().invertToRef(NN._cameraTransformMatrix), this._globalOffset = uN.q.TransformNormal(this._viewOffset, NN._cameraTransformMatrix), eN.origin.addInPlace(this._globalOffset));
          let tN = 0;
          return this._hitPlane && (tN = eN.intersectsPlane(this._hitPlane) ?? 0), eN.origin.addInPlace(eN.direction.scaleInPlace(tN))
        }
        _zoomToMouse(NN) {
          const nN = this.camera,
            eN = 1 - nN.inertia,
            tN = nN.movement.getFrameIndependentInputScale(nN.inertia);
          if (nN.lowerRadiusLimit) {
            const ON = nN.lowerRadiusLimit ?? 0;
            nN.radius - (this._zoomToMouseRadiusOffset + NN * tN) / eN < ON && (NN = ((nN.radius - ON) * eN - this._zoomToMouseRadiusOffset) / tN)
          }
          if (nN.upperRadiusLimit) {
            const ON = nN.upperRadiusLimit ?? 0;
            nN.radius - (this._zoomToMouseRadiusOffset + NN * tN) / eN > ON && (NN = ((nN.radius - ON) * eN - this._zoomToMouseRadiusOffset) / tN)
          }
          const ON = NN / eN / nN.radius,
            VN = this._getPosition(),
            KN = uN.m.AB[6];
          VN.subtractToRef(nN.target, KN), KN.scaleInPlace(ON), KN.scaleInPlace(eN), KN.scaleInPlace(tN), this._inertialPanning.addInPlace(KN), this._zoomToMouseRadiusOffset += NN * tN
        }
        _zeroIfClose(NN) {
          Math.abs(NN.x) < dN.e && (NN.x = 0), Math.abs(NN.y) < dN.e && (NN.y = 0), Math.abs(NN.z) < dN.e && (NN.z = 0)
        }
      }, (() => {
        const uN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [(0, ON.A)()], eN = [(0, ON.A)()], VN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelPrecision" in NN,
            get: NN => NN.wheelPrecision,
            set: (NN, nN) => {
              NN.wheelPrecision = nN
            }
          },
          metadata: uN
        }, HN, FN), (0, tN.i)(null, null, eN, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: NN => "zoomToMouseLocation" in NN,
            get: NN => NN.zoomToMouseLocation,
            set: (NN, nN) => {
              NN.zoomToMouseLocation = nN
            }
          },
          metadata: uN
        }, rN, LN), (0, tN.i)(null, null, VN, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelDeltaPercentage" in NN,
            get: NN => NN.wheelDeltaPercentage,
            set: (NN, nN) => {
              NN.wheelDeltaPercentage = nN
            }
          },
          metadata: uN
        }, BN, jN), uN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uN
        })
      })(), NN
    })();
    YN.c.ArcRotateCameraMouseWheelInput = cN;
    var oN, yN, CN = eN(44658);
    class MN extends YN.f {
      constructor(NN) {
        super(NN)
      }
      addMouseWheel() {
        return this.add(new cN), this
      }
      addPointers() {
        return this.add(new wN), this
      }
      addKeyboard() {
        return this.add(new bN), this
      }
    }(oN = MN.prototype).addVRDeviceOrientation ?? (oN.addVRDeviceOrientation = (0, CN.i)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (yN = MN.prototype).addGamepad ?? (yN.addGamepad = (0, CN.i)("ArcRotateCameraInputsManager", "addGamepad"));
    var DN = eN(41304),
      pN = eN(45008),
      vN = eN(45014);
    class IN extends pN.b {
      constructor(NN, nN, eN) {
        super(NN, nN, eN), this.input = new vN.e({
          pan: (NN, nN) => {
            this.panAccumulatedPixels.x += NN, this.panAccumulatedPixels.y += nN
          },
          rotate: (NN, nN) => {
            this.rotationAccumulatedPixels.x += NN, this.rotationAccumulatedPixels.y += nN
          },
          zoom: NN => {
            this.zoomAccumulatedPixels += NN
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

    function SN(NN, nN) {
      return isNaN(NN) ? nN : NN
    }
    let kN = (() => {
        var NN;
        let nN, eN, HN, fN, rN, BN, jN, YN, JN, iN, wN, ZN, bN, GN, sN, cN, oN, yN, CN, DN, pN, vN, kN, UN, QN, lN, xN, aN, PN = XN.f,
          EN = [],
          mN = [],
          WN = [],
          zN = [],
          qN = [],
          AN = [],
          Nn = [],
          nn = [],
          en = [],
          tn = [],
          On = [],
          Vn = [],
          un = [],
          Kn = [],
          Hn = [],
          Fn = [],
          fn = [],
          rn = [],
          dn = [],
          Ln = [],
          Bn = [],
          jn = [],
          Tn = [],
          hn = [],
          Rn = [],
          Xn = [],
          Yn = [],
          gn = [],
          Jn = [],
          wn = [],
          Zn = [],
          bn = [],
          Gn = [],
          sn = [],
          cn = [],
          yn = [],
          Cn = [],
          Mn = [],
          Dn = [],
          pn = [],
          vn = [],
          In = [],
          Sn = [],
          kn = [],
          Un = [],
          Qn = [],
          xn = [];
        return NN = class extends PN {
          get target() {
            return this.Ur
          }
          set target(NN) {
            this.setTarget(NN)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(NN) {
            NN && this.setTarget(NN)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(NN) {
            this.setPosition(NN)
          }
          set upVector(NN) {
            this._upToYMatrix || (this._yToUpMatrix = new uN.d, this._upToYMatrix = new uN.d, this._upVector = uN.q.Zero()), NN.normalize(), this._upVector.bS(NN), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            uN.d.RotationAlignToRef(uN.q.UpReadOnly, this._upVector, this._yToUpMatrix), uN.d.RotationAlignToRef(this._upVector, uN.q.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const NN = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(NN) < this._rotationEpsilon ? 0 : NN
          }
          set inertialAlphaOffset(NN) {
            this._inertialAlphaOffset = NN, 0 === NN && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const NN = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(NN) < this._rotationEpsilon ? 0 : NN
          }
          set inertialBetaOffset(NN) {
            this._inertialBetaOffset = NN, 0 === NN && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const NN = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(NN) < this._rotationEpsilon ? 0 : NN
          }
          set inertialRadiusOffset(NN) {
            this._inertialRadiusOffset = NN, 0 === NN && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(NN) {
            this._panningInertia = NN, this.movement && (this.movement.panInertia = NN)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(NN) {
            this._inertia = NN, this.movement && (this.movement.rotationInertia = NN, this.movement.zoomInertia = NN)
          }
          get angularSensibilityX() {
            const NN = this.inputs.attached.pointers;
            return NN ? NN.angularSensibilityX : 0
          }
          set angularSensibilityX(NN) {
            const nN = this.inputs.attached.pointers;
            nN && (nN.angularSensibilityX = NN)
          }
          get angularSensibilityY() {
            const NN = this.inputs.attached.pointers;
            return NN ? NN.angularSensibilityY : 0
          }
          set angularSensibilityY(NN) {
            const nN = this.inputs.attached.pointers;
            nN && (nN.angularSensibilityY = NN)
          }
          get pinchPrecision() {
            const NN = this.inputs.attached.pointers;
            return NN ? NN.pinchPrecision : 0
          }
          set pinchPrecision(NN) {
            const nN = this.inputs.attached.pointers;
            nN && (nN.pinchPrecision = NN)
          }
          get pinchDeltaPercentage() {
            const NN = this.inputs.attached.pointers;
            return NN ? NN.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(NN) {
            const nN = this.inputs.attached.pointers;
            nN && (nN.pinchDeltaPercentage = NN)
          }
          get useNaturalPinchZoom() {
            const NN = this.inputs.attached.pointers;
            return !!NN && NN.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(NN) {
            const nN = this.inputs.attached.pointers;
            nN && (nN.useNaturalPinchZoom = NN)
          }
          get panningSensibility() {
            const NN = this.inputs.attached.pointers;
            return NN ? NN.panningSensibility : 0
          }
          set panningSensibility(NN) {
            const nN = this.inputs.attached.pointers;
            nN && (nN.panningSensibility = NN)
          }
          get keysUp() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysUp : []
          }
          set keysUp(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysUp = NN)
          }
          get keysDown() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysDown : []
          }
          set keysDown(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysDown = NN)
          }
          get keysLeft() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysLeft : []
          }
          set keysLeft(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysLeft = NN)
          }
          get keysRight() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysRight : []
          }
          set keysRight(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysRight = NN)
          }
          get wheelPrecision() {
            const NN = this.inputs.attached.mousewheel;
            return NN ? NN.wheelPrecision : 0
          }
          set wheelPrecision(NN) {
            const nN = this.inputs.attached.mousewheel;
            nN && (nN.wheelPrecision = NN)
          }
          get zoomToMouseLocation() {
            const NN = this.inputs.attached.mousewheel;
            return !!NN && NN.zoomToMouseLocation
          }
          set zoomToMouseLocation(NN) {
            const nN = this.inputs.attached.mousewheel;
            nN && (nN.zoomToMouseLocation = NN)
          }
          get wheelDeltaPercentage() {
            const NN = this.inputs.attached.mousewheel;
            return NN ? NN.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(NN) {
            const nN = this.inputs.attached.mousewheel;
            nN && (nN.wheelDeltaPercentage = NN)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(NN) {
            this._useCtrlForPanningInternal = NN;
            const nN = this.movement.input,
              eN = nN.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !NN && eN ? nN.inputMap.splice(nN.inputMap.indexOf(eN), 1) : NN && !eN && nN.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const tN = nN.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !NN && tN ? nN.inputMap.splice(nN.inputMap.indexOf(tN), 1) : NN && !tN && nN.addEntry({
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
          set _panningMouseButton(NN) {
            this._panningMouseButtonInternal = NN;
            const nN = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            nN && (nN.button = NN)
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
          set useBouncingBehavior(NN) {
            NN !== this.useBouncingBehavior && (NN ? (this._bouncingBehavior = new TN, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(NN) {
            NN !== this.useFramingBehavior && (NN ? (this._framingBehavior = new hN, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(NN) {
            NN !== this.useAutoRotationBehavior && (NN ? (this._autoRotationBehavior = new LN, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(NN, nN, eN, ON, KN, HN) {
            var FN;
            let fN = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(NN, uN.q.Zero(), HN, fN), FN = this, this.alpha = ((0, tN.m)(this, EN), (0, tN.m)(this, mN, void 0)), this.beta = ((0, tN.m)(this, WN), (0, tN.m)(this, zN, void 0)), this.radius = ((0, tN.m)(this, qN), (0, tN.m)(this, AN, void 0)), this.overrideCloneAlphaBetaRadius = ((0, tN.m)(this, Nn), (0, tN.m)(this, nn, void 0)), this.Ur = ((0, tN.m)(this, en), (0, tN.m)(this, tn, void 0)), this._targetHost = ((0, tN.m)(this, On), (0, tN.m)(this, Vn, void 0)), this._upToYMatrix = (0, tN.m)(this, un), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, tN.m)(this, Kn, null), this.upperAlphaLimit = ((0, tN.m)(this, Hn), (0, tN.m)(this, Fn, null)), this.lowerBetaLimit = ((0, tN.m)(this, fn), (0, tN.m)(this, rn, .01)), this.upperBetaLimit = ((0, tN.m)(this, dn), (0, tN.m)(this, Ln, Math.PI - .01)), this.lowerRadiusLimit = ((0, tN.m)(this, Bn), (0, tN.m)(this, jn, null)), this.upperRadiusLimit = ((0, tN.m)(this, Tn), (0, tN.m)(this, hn, null)), this.lowerTargetYLimit = ((0, tN.m)(this, Rn), (0, tN.m)(this, Xn, -1 / 0)), this.inertialPanningX = ((0, tN.m)(this, Yn), (0, tN.m)(this, gn, 0)), this.inertialPanningY = ((0, tN.m)(this, Jn), (0, tN.m)(this, wn, 0)), this.pinchToPanMaxDistance = ((0, tN.m)(this, Zn), (0, tN.m)(this, bn, 20)), this.panningDistanceLimit = ((0, tN.m)(this, Gn), (0, tN.m)(this, sn, null)), this.panningOriginTarget = ((0, tN.m)(this, cn), (0, tN.m)(this, yn, uN.q.Zero())), this._panningInertia = ((0, tN.m)(this, Cn), .9), this._inertia = .9, this.zoomOnFactor = (0, tN.m)(this, Mn, 1), this.targetScreenOffset = ((0, tN.m)(this, Dn), (0, tN.m)(this, pn, uN.p.Zero())), this.allowUpsideDown = ((0, tN.m)(this, vn), (0, tN.m)(this, In, !0)), this.useInputToRestoreState = ((0, tN.m)(this, Sn), (0, tN.m)(this, kn, !0)), this.restoreStateInterpolationFactor = ((0, tN.m)(this, Un), (0, tN.m)(this, Qn, 0)), this._currentInterpolationFactor = ((0, tN.m)(this, xn), 0), this._viewMatrix = new uN.d, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new uN.q(1, 1, 0), this._transformedDirection = new uN.q, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new VN.c, this.checkCollisions = !1, this.collisionRadius = new uN.q(.5, .5, .5), this._previousPosition = uN.q.Zero(), this._collisionVelocity = uN.q.Zero(), this._newPosition = uN.q.Zero(), this._computationVector = uN.q.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new uN.q(NaN, NaN, NaN), this._goalTargetScreenOffset = new uN.p(NaN, NaN), this._onCollisionPositionChange = function(NN, nN) {
              let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              eN ? (FN.setPosition(nN), FN.Wd && FN.Wd(eN)) : FN._previousPosition.bS(FN._position);
              const tN = Math.cos(FN.alpha),
                ON = Math.sin(FN.alpha),
                VN = Math.cos(FN.beta);
              let uN = Math.sin(FN.beta);
              0 === uN && (uN = 1e-4);
              const KN = FN._getTargetPosition();
              FN._computationVector.RtN(FN.radius * tN * uN, FN.radius * VN, FN.radius * ON * uN), KN.addToRef(FN._computationVector, FN._newPosition), FN._position.bS(FN._newPosition);
              let HN = FN.upVector;
              FN.allowUpsideDown && FN.beta < 0 && (HN = HN.clone(), HN = HN.TT()), FN._computeViewMatrix(FN._position, KN, HN), FN._viewMatrix.addAtIndex(12, FN.targetScreenOffset.x), FN._viewMatrix.addAtIndex(13, FN.targetScreenOffset.y), FN._collisionTriggered = !1
            }, this.Ur = uN.q.Zero(), KN && this.setTarget(KN), this.alpha = nN, this.beta = eN, this.radius = ON, this.getViewMatrix(), this.inputs = new MN(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new IN(this.UW(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Ur = new uN.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = uN.p.Zero()
          }
          _updateCache(NN) {
            NN || super._updateCache(), this._cache.Ur.bS(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.bS(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const NN = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? NN.addToRef(this._targetBoundingCenter, this.Ur) : this.Ur.bS(NN)
            }
            const NN = this._getLockedTargetPosition();
            return NN || this.Ur
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > dN.e && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              VN = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != VN ? this._currentInterpolationFactor = VN : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = SN(NN, this._goalAlpha), this._goalBeta = SN(nN, this._goalBeta), this._goalRadius = SN(eN, this._goalRadius), this._goalTarget.set(SN(tN.x, this._goalTarget.x), SN(tN.y, this._goalTarget.y), SN(tN.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(SN(ON.x, this._goalTargetScreenOffset.x), SN(ON.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, KN.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, KN.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, KN.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, KN.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Ur.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(NN, nN) {
            let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const ON = arguments;
            nN = gN.l.BackCompatCameraNoPreventDefault(ON), this._useCtrlForPanning = eN, this._panningMouseButton = tN, "boolean" === typeof ON[0] && (ON.length > 1 && (this._useCtrlForPanning = ON[1]), ON.length > 2 && (this._panningMouseButton = ON[2])), this.inputs.attachElement(nN), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(NN, nN, eN) {
            const tN = this.invertRotation ? -1 : 1;
            let ON = NN * this._calculateHandednessMultiplier();
            this.beta < 0 && (ON *= -1), this.alpha += ON * tN, this.beta += nN * tN, this.radius -= eN
          }
          _applyPanDelta(NN, nN) {
            const eN = uN.m.AB[0].RtN(NN, nN, nN);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), eN.multiplyInPlace(this.panningAxis), uN.q.TransformNormalToRef(eN, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const NN = this.upVector,
                nN = uN.q.CrossToRef(this._transformedDirection, NN, this._transformedDirection);
              uN.q.CrossToRef(NN, nN, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Ur);
                uN.q.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Ur.bS(this._transformedDirection)
              } else {
                if (this.parent) {
                  const NN = uN.m.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(NN), NN.transposeToRef(NN), uN.q.TransformCoordinatesToRef(this._transformedDirection, NN, this._transformedDirection)
                }
                this.Ur.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let NN = !1;
            this.movement.computeCurrentFrameDeltas();
            const nN = this.movement.rotationDeltaCurrentFrame,
              eN = this.movement.zoomDeltaCurrentFrame,
              tN = this.movement.panDeltaCurrentFrame;
            if (0 === nN.x && 0 === nN.y && 0 === eN && 0 === tN.x && 0 === tN.y || (NN = !0, 0 === nN.x && 0 === nN.y && 0 === eN || this._applyRotationAndZoomDelta(nN.x, nN.y, eN), 0 === tN.x && 0 === tN.y || this._applyPanDelta(tN.x, tN.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), NN = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const nN = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < nN && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < nN && (this.inertialPanningY = 0), NN = !0
            }
            if (NN) this.stopInterpolation();
            else if (this._isInterpolating) {
              let NN = !1;
              const nN = this._scene.zB().getDeltaTime() / 1e3,
                eN = 1 - Math.pow(2, -nN / this._currentInterpolationFactor),
                tN = SN(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const nN = uN.m.AB[0].set(SN(this._goalTarget.x, this.Ur.x), SN(this._goalTarget.y, this.Ur.y), SN(this._goalTarget.z, this.Ur.z));
                uN.q.LerpToRef(this.target, nN, eN, this.Ur), 10 * uN.q.Distance(this.target, nN) / tN < dN.e ? (this._goalTarget.set(NaN, NaN, NaN), this.target.bS(nN), this.setTarget(this.target, !1, !0, !0)) : NN = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const nN = uN.f.RotationAlphaBetaGammaToRef(SN(this._goalAlpha, this.alpha), SN(this._goalBeta, this.beta), 0, uN.m.Quaternion[0]),
                  tN = uN.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, uN.m.Quaternion[1]),
                  ON = uN.f.SlerpToRef(tN, nN, eN, uN.m.Quaternion[2]);
                ON.normalize();
                const VN = ON.toAlphaBetaGammaToRef(uN.m.AB[0]);
                if (this.alpha = VN.x, this.beta = VN.y, ON.isApprox(nN, dN.e / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const NN = nN.toAlphaBetaGammaToRef(uN.m.AB[0]);
                  this.alpha = NN.x, this.beta = NN.y
                } else NN = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (tN - this.radius) * eN, Math.abs(tN / this.radius - 1) < dN.e ? (this._goalRadius = NaN, this.radius = tN) : NN = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const nN = uN.m.Vector2[0].set(SN(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), SN(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                uN.p.LerpToRef(this.targetScreenOffset, nN, eN, this.targetScreenOffset), uN.p.Distance(this.targetScreenOffset, nN) < dN.e ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.bS(nN)) : NN = !0
              }
              this._isInterpolating = NN
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || uN.q.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const NN = this.alpha;
            var nN, eN;
            this.alpha = function(NN) {
              let nN = Math.PI / 2;
              return 0 === NN.x && 0 === NN.z || (nN = Math.acos(NN.x / Math.sqrt(Math.pow(NN.x, 2) + Math.pow(NN.z, 2)))), NN.z < 0 && (nN = 2 * Math.PI - nN), nN
            }(this._computationVector), this.beta = (nN = this._computationVector.y, eN = this.radius, Math.acos(nN / eN));
            const tN = Math.round((NN - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * tN * Math.PI, this._checkLimits()
          }
          setPosition(NN) {
            this._position.equals(NN) || (this._position.bS(NN), this.rebuildAnglesAndRadius())
          }
          setTarget(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (tN = this.overrideCloneAlphaBetaRadius ?? tN, NN.computeWorldMatrix) nN && NN.L_ ? this._targetBoundingCenter = NN.L_().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, NN.computeWorldMatrix(), this._targetHost = NN, this.Ur = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const nN = NN,
                tN = this._getTargetPosition();
              if (tN && !eN && tN.equals(nN)) return;
              this._targetHost = null, this.Ur = nN, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            tN || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const NN = Math.cos(this.alpha),
              nN = Math.sin(this.alpha),
              eN = Math.cos(this.beta);
            let tN = Math.sin(this.beta);
            0 === tN && (tN = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const ON = this._getTargetPosition();
            if (this._computationVector.RtN(this.radius * NN * tN, this.radius * eN, this.radius * nN * tN), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || uN.q.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), ON.addToRef(this._computationVector, this._newPosition), this.UW().collisionsEnabled && this.checkCollisions) {
              const NN = this.UW().collisionCoordinator;
              this._collider || (this._collider = NN.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, NN.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.bS(this._newPosition);
              let NN = this.upVector;
              this.allowUpsideDown && tN < 0 && (NN = NN.TT()), this._computeViewMatrix(this._position, ON, NN), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.bS(ON), this._viewMatrix
          }
          zoomOn(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            NN = NN || this.UW().meshes;
            const eN = FN.c.MinMax(NN);
            let tN = this._calculateLowerRadiusFromModelBoundingSphere(eN.min, eN.max);
            if (tN = Math.max(Math.min(tN, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = tN * this.zoomOnFactor, this.mode === RN.d.ORTHOGRAPHIC_CAMERA) {
              const NN = this.UW().zB().getAspectRatio(this),
                nN = tN * this.zoomOnFactor / 2;
              this.orthoLeft = -nN * NN, this.orthoRight = nN * NN, this.orthoBottom = -nN, this.orthoTop = nN
            }
            this.focusOn({
              min: eN.min,
              max: eN.max,
              fL: tN
            }, nN)
          }
          focusOn(NN) {
            let nN, eN, tN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === NN.min) {
              const tN = NN || this.UW().meshes;
              nN = FN.c.MinMax(tN), eN = uN.q.Distance(nN.min, nN.max)
            } else {
              nN = NN, eN = NN.fL
            }
            this.Ur = FN.c.Center(nN), tN || (this.maxZ = 2 * eN)
          }
          createRigCamera(nN, eN) {
            let tN = 0;
            switch (this.cameraRigMode) {
              case RN.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case RN.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case RN.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case RN.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case RN.d.RIG_MODE_VR:
                tN = this._cameraRigParams.stereoHalfAngle * (0 === eN ? 1 : -1);
                break;
              case RN.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                tN = this._cameraRigParams.stereoHalfAngle * (0 === eN ? -1 : 1)
            }
            const ON = new NN(nN, this.alpha + tN, this.beta, this.radius, this.Ur, this.UW());
            return ON._cameraRigParams = {}, ON.isRigCamera = !0, ON.rigParent = this, ON.upVector = this.upVector, ON.mode = this.mode, ON.orthoLeft = this.orthoLeft, ON.orthoRight = this.orthoRight, ON.orthoBottom = this.orthoBottom, ON.orthoTop = this.orthoTop, ON
          }
          _updateRigCameras() {
            const NN = this._rigCameras[0],
              nN = this._rigCameras[1];
            switch (NN.beta = nN.beta = this.beta, this.cameraRigMode) {
              case RN.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case RN.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case RN.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case RN.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case RN.d.RIG_MODE_VR:
                NN.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, nN.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case RN.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                NN.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, nN.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(NN, nN) {
            let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const tN = uN.q.Distance(NN, nN),
              ON = this.UW().zB().getAspectRatio(this),
              VN = Math.tan(this.fov / 2),
              KN = VN * ON,
              HN = .5 * tN * eN,
              FN = HN * Math.sqrt(1 + 1 / (KN * KN)),
              fN = HN * Math.sqrt(1 + 1 / (VN * VN));
            return Math.max(FN, fN)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(PN[Symbol.metadata] ?? null) : void 0;
          nN = [(0, ON.A)()], eN = [(0, ON.A)()], HN = [(0, ON.A)()], fN = [(0, ON.A)()], rN = [(0, ON.w)("target")], BN = [(0, ON.n)("targetHost")], jN = [(0, ON.A)()], YN = [(0, ON.A)()], JN = [(0, ON.A)()], iN = [(0, ON.A)()], wN = [(0, ON.A)()], ZN = [(0, ON.A)()], bN = [(0, ON.A)()], GN = [(0, ON.A)()], sN = [(0, ON.A)()], cN = [(0, ON.A)()], oN = [(0, ON.A)()], yN = [(0, ON.A)()], CN = [(0, ON.A)()], DN = [(0, ON.A)()], pN = [(0, ON.w)()], vN = [(0, ON.A)()], kN = [(0, ON.A)()], UN = [(0, ON.A)()], QN = [(0, ON.v)()], lN = [(0, ON.A)()], xN = [(0, ON.A)()], aN = [(0, ON.A)()], (0, tN.i)(NN, null, jN, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: NN => "inertialAlphaOffset" in NN,
              get: NN => NN.inertialAlphaOffset
            },
            metadata: VN
          }, null, EN), (0, tN.i)(NN, null, YN, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: NN => "inertialBetaOffset" in NN,
              get: NN => NN.inertialBetaOffset
            },
            metadata: VN
          }, null, EN), (0, tN.i)(NN, null, JN, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: NN => "inertialRadiusOffset" in NN,
              get: NN => NN.inertialRadiusOffset
            },
            metadata: VN
          }, null, EN), (0, tN.i)(NN, null, vN, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: NN => "panningInertia" in NN,
              get: NN => NN.panningInertia
            },
            metadata: VN
          }, null, EN), (0, tN.i)(NN, null, kN, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: NN => "zoomToMouseLocation" in NN,
              get: NN => NN.zoomToMouseLocation
            },
            metadata: VN
          }, null, EN), (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: NN => "alpha" in NN,
              get: NN => NN.alpha,
              set: (NN, nN) => {
                NN.alpha = nN
              }
            },
            metadata: VN
          }, mN, WN), (0, tN.i)(null, null, eN, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: NN => "beta" in NN,
              get: NN => NN.beta,
              set: (NN, nN) => {
                NN.beta = nN
              }
            },
            metadata: VN
          }, zN, qN), (0, tN.i)(null, null, HN, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: NN => "radius" in NN,
              get: NN => NN.radius,
              set: (NN, nN) => {
                NN.radius = nN
              }
            },
            metadata: VN
          }, AN, Nn), (0, tN.i)(null, null, fN, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: NN => "overrideCloneAlphaBetaRadius" in NN,
              get: NN => NN.overrideCloneAlphaBetaRadius,
              set: (NN, nN) => {
                NN.overrideCloneAlphaBetaRadius = nN
              }
            },
            metadata: VN
          }, nn, en), (0, tN.i)(null, null, rN, {
            kind: "field",
            name: "Ur",
            static: !1,
            private: !1,
            access: {
              has: NN => "Ur" in NN,
              get: NN => NN.Ur,
              set: (NN, nN) => {
                NN.Ur = nN
              }
            },
            metadata: VN
          }, tn, On), (0, tN.i)(null, null, BN, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: NN => "_targetHost" in NN,
              get: NN => NN._targetHost,
              set: (NN, nN) => {
                NN._targetHost = nN
              }
            },
            metadata: VN
          }, Vn, un), (0, tN.i)(null, null, iN, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: NN => "lowerAlphaLimit" in NN,
              get: NN => NN.lowerAlphaLimit,
              set: (NN, nN) => {
                NN.lowerAlphaLimit = nN
              }
            },
            metadata: VN
          }, Kn, Hn), (0, tN.i)(null, null, wN, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: NN => "upperAlphaLimit" in NN,
              get: NN => NN.upperAlphaLimit,
              set: (NN, nN) => {
                NN.upperAlphaLimit = nN
              }
            },
            metadata: VN
          }, Fn, fn), (0, tN.i)(null, null, ZN, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: NN => "lowerBetaLimit" in NN,
              get: NN => NN.lowerBetaLimit,
              set: (NN, nN) => {
                NN.lowerBetaLimit = nN
              }
            },
            metadata: VN
          }, rn, dn), (0, tN.i)(null, null, bN, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: NN => "upperBetaLimit" in NN,
              get: NN => NN.upperBetaLimit,
              set: (NN, nN) => {
                NN.upperBetaLimit = nN
              }
            },
            metadata: VN
          }, Ln, Bn), (0, tN.i)(null, null, GN, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: NN => "lowerRadiusLimit" in NN,
              get: NN => NN.lowerRadiusLimit,
              set: (NN, nN) => {
                NN.lowerRadiusLimit = nN
              }
            },
            metadata: VN
          }, jn, Tn), (0, tN.i)(null, null, sN, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: NN => "upperRadiusLimit" in NN,
              get: NN => NN.upperRadiusLimit,
              set: (NN, nN) => {
                NN.upperRadiusLimit = nN
              }
            },
            metadata: VN
          }, hn, Rn), (0, tN.i)(null, null, cN, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: NN => "lowerTargetYLimit" in NN,
              get: NN => NN.lowerTargetYLimit,
              set: (NN, nN) => {
                NN.lowerTargetYLimit = nN
              }
            },
            metadata: VN
          }, Xn, Yn), (0, tN.i)(null, null, oN, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: NN => "inertialPanningX" in NN,
              get: NN => NN.inertialPanningX,
              set: (NN, nN) => {
                NN.inertialPanningX = nN
              }
            },
            metadata: VN
          }, gn, Jn), (0, tN.i)(null, null, yN, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: NN => "inertialPanningY" in NN,
              get: NN => NN.inertialPanningY,
              set: (NN, nN) => {
                NN.inertialPanningY = nN
              }
            },
            metadata: VN
          }, wn, Zn), (0, tN.i)(null, null, CN, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: NN => "pinchToPanMaxDistance" in NN,
              get: NN => NN.pinchToPanMaxDistance,
              set: (NN, nN) => {
                NN.pinchToPanMaxDistance = nN
              }
            },
            metadata: VN
          }, bn, Gn), (0, tN.i)(null, null, DN, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: NN => "panningDistanceLimit" in NN,
              get: NN => NN.panningDistanceLimit,
              set: (NN, nN) => {
                NN.panningDistanceLimit = nN
              }
            },
            metadata: VN
          }, sn, cn), (0, tN.i)(null, null, pN, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: NN => "panningOriginTarget" in NN,
              get: NN => NN.panningOriginTarget,
              set: (NN, nN) => {
                NN.panningOriginTarget = nN
              }
            },
            metadata: VN
          }, yn, Cn), (0, tN.i)(null, null, UN, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: NN => "zoomOnFactor" in NN,
              get: NN => NN.zoomOnFactor,
              set: (NN, nN) => {
                NN.zoomOnFactor = nN
              }
            },
            metadata: VN
          }, Mn, Dn), (0, tN.i)(null, null, QN, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: NN => "targetScreenOffset" in NN,
              get: NN => NN.targetScreenOffset,
              set: (NN, nN) => {
                NN.targetScreenOffset = nN
              }
            },
            metadata: VN
          }, pn, vn), (0, tN.i)(null, null, lN, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: NN => "allowUpsideDown" in NN,
              get: NN => NN.allowUpsideDown,
              set: (NN, nN) => {
                NN.allowUpsideDown = nN
              }
            },
            metadata: VN
          }, In, Sn), (0, tN.i)(null, null, xN, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: NN => "useInputToRestoreState" in NN,
              get: NN => NN.useInputToRestoreState,
              set: (NN, nN) => {
                NN.useInputToRestoreState = nN
              }
            },
            metadata: VN
          }, kn, Un), (0, tN.i)(null, null, aN, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: NN => "restoreStateInterpolationFactor" in NN,
              get: NN => NN.restoreStateInterpolationFactor,
              set: (NN, nN) => {
                NN.restoreStateInterpolationFactor = nN
              }
            },
            metadata: VN
          }, Qn, xn), VN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: VN
          })
        })(), NN
      })(),
      UN = !1;
    UN || (UN = !0, HN.e.AddNodeConstructor("ArcRotateCamera", ((NN, nN) => () => new kN(NN, 0, 0, 1, uN.q.Zero(), nN))), (0, DN.e)("BABYLON.ArcRotateCamera", kN))
  },
  45022: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN.b
    });
    var tN = eN(45025);
    (0, tN.c)()
  },
  45025: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      c: () => dN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(41256),
      uN = eN(41365),
      KN = eN(45031),
      HN = eN(44993),
      FN = eN(41304);
    let fN = (() => {
        var NN;
        let nN, eN, HN = KN.e,
          FN = [],
          fN = [],
          rN = [],
          dN = [];
        return NN = class extends HN {
          constructor(NN, nN, eN, ON) {
            super(NN, eN, ON), this.groundColor = (0, tN.m)(this, FN, new uN.d(0, 0, 0)), this.direction = ((0, tN.m)(this, fN), (0, tN.m)(this, rN, void 0)), (0, tN.m)(this, dN), this.direction = nN || VN.q.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(NN) {
            return this.direction = VN.q.Normalize(NN.subtract(VN.q.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(NN, nN) {
            const eN = VN.q.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", eN.x, eN.y, eN.z, 0, nN), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), nN), this
          }
          transferToNodeMaterialEffect(NN, nN) {
            const eN = VN.q.Normalize(this.direction);
            return NN.setFloat3(nN, eN.x, eN.y, eN.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = VN.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return KN.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(NN, nN) {
            NN["HEMILIGHT" + nN] = !0
          }
        }, (() => {
          const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(HN[Symbol.metadata] ?? null) : void 0;
          nN = [(0, ON.h)()], eN = [(0, ON.w)()], (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "groundColor" in NN,
              get: NN => NN.groundColor,
              set: (NN, nN) => {
                NN.groundColor = nN
              }
            },
            metadata: VN
          }, FN, fN), (0, tN.i)(null, null, eN, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: NN => "direction" in NN,
              get: NN => NN.direction,
              set: (NN, nN) => {
                NN.direction = nN
              }
            },
            metadata: VN
          }, rN, dN), VN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: VN
          })
        })(), NN
      })(),
      rN = !1;

    function dN() {
      rN || (rN = !0, HN.e.AddNodeConstructor("Light_Type_3", ((NN, nN) => () => new fN(NN, VN.q.Zero(), nN))), (0, FN.e)("BABYLON.HemisphericLight", fN))
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);