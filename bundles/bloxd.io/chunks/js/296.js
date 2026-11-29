export const id = 296;
export const ids = [296];
export const modules = {
  43101: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => qX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(38580),
      AX = CX(38547),
      oX = CX(38584),
      iX = CX(42184),
      LX = CX(42381),
      cX = CX(42147),
      dX = CX(41882),
      hX = CX(38552);
    class PX {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(XX) {
        this._zoomStopsAnimation = XX
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(XX) {
        this._idleRotationSpeed = XX
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(XX) {
        this._idleRotationWaitTime = XX
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(XX) {
        this._idleRotationSpinupTime = XX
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
      attach(XX) {
        this._attachedCamera = XX;
        const RX = this._attachedCamera.Bx();
        this._onPrePointerObservableObserver = RX.onPrePointerObservable.add((XX => {
          XX.type !== cX.e.POINTERDOWN ? XX.type === cX.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = XX.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const XX = dX.d.Now;
          let RX = 0;
          null != this._lastFrameTime && (RX = XX - this._lastFrameTime), this._lastFrameTime = XX, this._applyUserInteraction();
          const CX = XX - this._lastInteractionTime - this._idleRotationWaitTime,
            fX = Math.max(Math.min(CX / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * fX, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (RX / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const XX = this._attachedCamera.Bx();
        this._onPrePointerObservableObserver && XX.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(XX) {
        this._lastInteractionTime = XX ?? dX.d.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < hX.b
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let XX = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (XX = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? XX : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = dX.d.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    CX(43105);
    class GX {
      constructor() {
        this._easingMode = GX.EASINGMODE_EASEIN
      }
      setEasingMode(XX) {
        const RX = Math.min(Math.max(XX, 0), 2);
        this._easingMode = RX
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(XX) {
        throw new Error("You must implement this method")
      }
      ease(XX) {
        switch (this._easingMode) {
          case GX.EASINGMODE_EASEIN:
            return this.easeInCore(XX);
          case GX.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - XX)
        }
        return XX >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - XX))) + .5 : .5 * this.easeInCore(2 * XX)
      }
    }
    GX.EASINGMODE_EASEIN = 0, GX.EASINGMODE_EASEOUT = 1, GX.EASINGMODE_EASEINOUT = 2;
    var NX = CX(43110);
    class eX {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(XX) {
        if (this._autoTransitionRange === XX) return;
        this._autoTransitionRange = XX;
        const RX = this._attachedCamera;
        RX && (XX ? this._onMeshTargetChangedObserver = RX.onMeshTargetChangedObservable.add((XX => {
          if (XX && (XX.computeWorldMatrix(!0), XX.Zk)) {
            const RX = XX.Zk().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * RX, this.upperRadiusTransitionRange = .05 * RX
          }
        })) : this._onMeshTargetChangedObserver && RX.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(XX) {
        this._attachedCamera = XX, this._onAfterCheckInputsObserver = XX.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(XX) {
        return !!this._attachedCamera && (this._attachedCamera.radius === XX && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(XX) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (eX.EasingFunction.setEasingMode(eX.EasingMode), this._radiusBounceTransition = NX.b.CreateAnimation("radius", NX.b.ANIMATIONTYPE_FLOAT, 60, eX.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const RX = NX.b.TransitionTo("radius", this._attachedCamera.radius + XX, this._attachedCamera, this._attachedCamera.Bx(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        RX && this._animatables.push(RX)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    eX.EasingFunction = new class extends GX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = XX
      }
      easeInCore(XX) {
        const RX = Math.max(0, this.amplitude);
        return Math.pow(XX, 3) - XX * RX * Math.sin(3.141592653589793 * XX)
      }
    }(.3), eX.EasingMode = GX.EASINGMODE_EASEOUT;
    class bX {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new nX.d, this._mode = bX.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(XX) {
        this._mode = XX
      }
      get mode() {
        return this._mode
      }
      set radiusScale(XX) {
        this._radiusScale = XX
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(XX) {
        this._positionScale = XX
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(XX) {
        this._defaultElevation = XX
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(XX) {
        this._elevationReturnTime = XX
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(XX) {
        this._elevationReturnWaitTime = XX
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(XX) {
        this._zoomStopsAnimation = XX
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(XX) {
        this._framingTime = XX
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(XX) {
        this._attachedCamera = XX;
        const RX = this._attachedCamera.Bx();
        bX.EasingFunction.setEasingMode(bX.EasingMode), this._onPrePointerObservableObserver = RX.onPrePointerObservable.add((XX => {
          XX.type !== cX.e.POINTERDOWN ? XX.type === cX.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = XX.onMeshTargetChangedObservable.add((XX => {
          XX && XX.Zk && this.zoomOnMesh(XX, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = XX.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const XX = this._attachedCamera.Bx();
        this._onPrePointerObservableObserver && XX.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        XX.computeWorldMatrix(!0);
        const fX = XX.Zk().boundingBox;
        this.zoomOnBoundingInfo(fX.minimumWorld, fX.maximumWorld, RX, CX)
      }
      zoomOnMeshHierarchy(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        XX.computeWorldMatrix(!0);
        const fX = XX.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(fX.min, fX.max, RX, CX)
      }
      zoomOnMeshesHierarchy(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const fX = new AX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          aX = new AX.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let nX = 0; nX < XX.length; nX++) {
          const RX = XX[nX].getHierarchyBoundingVectors(!0);
          AX.r.CheckExtends(RX.min, fX, aX), AX.r.CheckExtends(RX.max, fX, aX)
        }
        this.zoomOnBoundingInfo(fX, aX, RX, CX)
      }
      zoomOnBoundingInfo(XX, RX) {
        let CX, fX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const nX = XX.y,
          oX = nX + (RX.y - nX) * this._positionScale,
          iX = RX.subtract(XX).scale(.5);
        if (!isFinite(oX)) return !1;
        if (fX) CX = new AX.r(0, oX, 0);
        else {
          const RX = XX.add(iX);
          CX = new AX.r(RX.x, oX, RX.z)
        }
        this._vectorTransition || (this._vectorTransition = NX.b.CreateAnimation("target", NX.b.ANIMATIONTYPE_VECTOR3, 60, bX.EasingFunction)), this._betaIsAnimating = !0;
        let LX = NX.b.TransitionTo("target", CX, this._attachedCamera, this._attachedCamera.Bx(), 60, this._vectorTransition, this._framingTime);
        LX && this._animatables.push(LX);
        let cX = 0;
        if (this._mode === bX.FitFrustumSidesMode) {
          const CX = this._calculateLowerRadiusFromModelBoundingSphere(XX, RX);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = iX.length() + this._attachedCamera.minZ), cX = CX
        } else this._mode === bX.IgnoreBoundsSizeMode && (cX = this._calculateLowerRadiusFromModelBoundingSphere(XX, RX), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const CX = RX.subtract(XX).length();
          this._attachedCamera.panningSensibility = 5e3 / CX, this._attachedCamera.wheelPrecision = 100 / cX
        }
        return this._radiusTransition || (this._radiusTransition = NX.b.CreateAnimation("radius", NX.b.ANIMATIONTYPE_FLOAT, 60, bX.EasingFunction)), LX = NX.b.TransitionTo("radius", cX, this._attachedCamera, this._attachedCamera.Bx(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), aX && aX(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), LX && this._animatables.push(LX), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(XX, RX) {
        const CX = this._attachedCamera;
        if (!CX) return 0;
        let fX = CX._calculateLowerRadiusFromModelBoundingSphere(XX, RX, this._radiusScale);
        return CX.lowerRadiusLimit && this._mode === bX.IgnoreBoundsSizeMode && (fX = fX < CX.lowerRadiusLimit ? CX.lowerRadiusLimit : fX), CX.upperRadiusLimit && (fX = fX > CX.upperRadiusLimit ? CX.upperRadiusLimit : fX), fX
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const XX = dX.d.Now - this._lastInteractionTime,
          RX = .5 * Math.PI - this._defaultElevation,
          CX = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > CX && XX >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = NX.b.CreateAnimation("beta", NX.b.ANIMATIONTYPE_FLOAT, 60, bX.EasingFunction));
          const XX = NX.b.TransitionTo("beta", RX, this._attachedCamera, this._attachedCamera.Bx(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          XX && this._animatables.push(XX)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = dX.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    bX.EasingFunction = new class extends GX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = XX
      }
      easeInCore(XX) {
        return this.exponent <= 0 ? XX : (Math.exp(this.exponent * XX) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, bX.EasingMode = GX.EASINGMODE_EASEINOUT, bX.IgnoreBoundsSizeMode = 0, bX.FitFrustumSidesMode = 1;
    var QX = CX(42181),
      TX = CX(42176),
      uX = CX(42208),
      jX = CX(42064);
    let SX = (() => {
        var XX;
        let RX, CX = [],
          nX = [];
        return XX = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, fX.k)(this, CX, [0, 1, 2]), this._pointerInput = (0, fX.k)(this, nX)
          }
          attachControl(XX) {
            XX = jX.h.BackCompatCameraNoPreventDefault(arguments);
            const RX = this.camera.gG(),
              CX = RX.getInputElement();
            let fX = 0,
              aX = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = nX => {
              const AX = nX.event,
                oX = "touch" === AX.pointerType;
              if (nX.type !== cX.e.POINTERMOVE && -1 === this.buttons.indexOf(AX.button)) return;
              const iX = AX.target;
              if (this._altKey = AX.altKey, this._ctrlKey = AX.ctrlKey, this._metaKey = AX.metaKey, this._shiftKey = AX.shiftKey, this._buttonsPressed = AX.buttons, RX.isPointerLock) {
                const XX = AX.movementX,
                  RX = AX.movementY;
                this.onTouch(null, XX, RX), this._pointA = null, this._pointB = null
              } else {
                if (nX.type !== cX.e.POINTERDOWN && nX.type !== cX.e.POINTERDOUBLETAP && oX && this._pointA?.pointerId !== AX.pointerId && this._pointB?.pointerId !== AX.pointerId) return;
                if (nX.type !== cX.e.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !oX)
                  if (nX.type === cX.e.POINTERDOUBLETAP) this.onDoubleTap(AX.pointerType, AX);
                  else if (nX.type !== cX.e.POINTERUP || this._currentMousePointerIdDown !== AX.pointerId && !oX) {
                  if (nX.type === cX.e.POINTERMOVE)
                    if (XX || AX.preventDefault(), this._pointA && null === this._pointB) {
                      const XX = AX.clientX - this._pointA.x,
                        RX = AX.clientY - this._pointA.y;
                      this._pointA.x = AX.clientX, this._pointA.y = AX.clientY, this.onTouch(this._pointA, XX, RX)
                    } else if (this._pointA && this._pointB) {
                    const XX = this._pointA.pointerId === AX.pointerId ? this._pointA : this._pointB;
                    XX.x = AX.clientX, XX.y = AX.clientY;
                    const RX = this._pointA.x - this._pointB.x,
                      CX = this._pointA.y - this._pointB.y,
                      oX = RX * RX + CX * CX,
                      iX = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: AX.pointerId,
                        type: nX.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, fX, oX, aX, iX), aX = iX, fX = oX
                  }
                } else {
                  try {
                    iX?.releasePointerCapture(AX.pointerId)
                  } catch (LX) {}
                  oX || (this._pointB = null), RX._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == AX.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == AX.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== fX || aX) && (this.onMultiTouch(this._pointA, this._pointB, fX, 0, aX, null), fX = 0, aX = null), this._currentMousePointerIdDown = -1, this.onButtonUp(AX), XX || AX.preventDefault()
                } else {
                  try {
                    iX?.setPointerCapture(AX.pointerId)
                  } catch (LX) {}
                  if (null === this._pointA) this._pointA = {
                    x: AX.clientX,
                    y: AX.clientY,
                    pointerId: AX.pointerId,
                    type: AX.pointerType,
                    button: AX.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: AX.clientX,
                      y: AX.clientY,
                      pointerId: AX.pointerId,
                      type: AX.pointerType,
                      button: AX.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || oX || (this._currentMousePointerIdDown = AX.pointerId), this.onButtonDown(AX), XX || (AX.preventDefault(), CX && CX.focus())
                }
              }
            }, this._observer = this.camera.Bx()._inputManager._addCameraPointerObserver(this._pointerInput, cX.e.POINTERDOWN | cX.e.POINTERUP | cX.e.POINTERMOVE | cX.e.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, fX = 0, aX = null, this.onLostFocus()
            }, this._contextMenuBind = XX => this.onContextMenu(XX), CX && CX.addEventListener("contextmenu", this._contextMenuBind, !1);
            const nX = this.camera.Bx().gG().getHostWindow();
            nX && jX.h.RegisterTopRootEvents(nX, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const XX = this.camera.Bx().gG().getHostWindow();
              XX && jX.h.UnregisterTopRootEvents(XX, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.Bx()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const XX = this.camera.Bx().gG().getInputElement();
                XX && XX.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(XX, RX) {}
          onTouch(XX, RX, CX) {}
          onMultiTouch(XX, RX, CX, fX, aX, nX) {}
          onContextMenu(XX) {
            XX.preventDefault()
          }
          onButtonDown(XX) {}
          onButtonUp(XX) {}
          onLostFocus() {}
        }, (() => {
          const AX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: XX => "buttons" in XX,
              get: XX => XX.buttons,
              set: (XX, RX) => {
                XX.buttons = RX
              }
            },
            metadata: AX
          }, CX, nX), AX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AX
          })
        })(), XX
      })(),
      zX = (() => {
        var XX;
        let RX, CX, nX, AX = SX,
          oX = [],
          iX = [],
          LX = [],
          cX = [],
          dX = [],
          hX = [];
        return XX = class extends AX {
          constructor() {
            super(...arguments), this.pinchZoom = (0, fX.k)(this, oX, !0), this.multiTouchPanning = ((0, fX.k)(this, iX), (0, fX.k)(this, LX, !0)), this.multiTouchPanAndZoom = ((0, fX.k)(this, cX), (0, fX.k)(this, dX, !0)), this._isPinching = ((0, fX.k)(this, hX), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(XX, RX) {}
          _computeMultiTouchPanning(XX, RX) {}
          onMultiTouch(XX, RX, CX, fX, aX, nX) {
            0 === CX && null === aX || 0 === fX && null === nX || (this.multiTouchPanAndZoom ? (this._computePinchZoom(CX, fX), this._computeMultiTouchPanning(aX, nX)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(CX, fX), this._isPinching = !0) : this._computeMultiTouchPanning(aX, nX)) : this.multiTouchPanning ? this._computeMultiTouchPanning(aX, nX) : this.pinchZoom && this._computePinchZoom(CX, fX))
          }
          onButtonUp(XX) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const PX = "function" === typeof Symbol && Symbol.metadata ? Object.create(AX[Symbol.metadata] ?? null) : void 0;
          RX = [(0, aX.H)()], CX = [(0, aX.H)()], nX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: XX => "pinchZoom" in XX,
              get: XX => XX.pinchZoom,
              set: (XX, RX) => {
                XX.pinchZoom = RX
              }
            },
            metadata: PX
          }, oX, iX), (0, fX.j)(null, null, CX, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: XX => "multiTouchPanning" in XX,
              get: XX => XX.multiTouchPanning,
              set: (XX, RX) => {
                XX.multiTouchPanning = RX
              }
            },
            metadata: PX
          }, LX, cX), (0, fX.j)(null, null, nX, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: XX => "multiTouchPanAndZoom" in XX,
              get: XX => XX.multiTouchPanAndZoom,
              set: (XX, RX) => {
                XX.multiTouchPanAndZoom = RX
              }
            },
            metadata: PX
          }, dX, hX), PX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PX
          })
        })(), XX
      })(),
      WX = (() => {
        var XX;
        let RX, CX, nX, AX, oX, iX, LX, cX = zX,
          dX = [],
          hX = [],
          PX = [],
          GX = [],
          NX = [],
          eX = [],
          bX = [],
          QX = [],
          TX = [],
          uX = [],
          jX = [],
          SX = [],
          WX = [],
          ZX = [];
        return XX = class extends cX {
          constructor() {
            super(...arguments), this.buttons = (0, fX.k)(this, dX, [0, 1, 2]), this.angularSensibilityX = ((0, fX.k)(this, hX), (0, fX.k)(this, PX, 1e3)), this.angularSensibilityY = ((0, fX.k)(this, GX), (0, fX.k)(this, NX, 1e3)), this.pinchPrecision = ((0, fX.k)(this, eX), (0, fX.k)(this, bX, 12)), this.pinchDeltaPercentage = ((0, fX.k)(this, QX), (0, fX.k)(this, TX, 0)), this.useNaturalPinchZoom = ((0, fX.k)(this, uX), (0, fX.k)(this, jX, !1)), this.panningSensibility = ((0, fX.k)(this, SX), (0, fX.k)(this, WX, 1e3)), this.pinchInwards = ((0, fX.k)(this, ZX), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(XX, RX) {
            if (XX && RX) {
              const CX = RX.x - XX.x,
                fX = RX.y - XX.y,
                aX = this.camera.movement.input.getEntry("pointer", "pan"),
                nX = aX?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== nX && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -CX * nX, this.camera.movement.panAccumulatedPixels.y += fX * nX)
            }
          }
          _computePinchZoom(RX, CX) {
            const fX = this.camera.radius || XX.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = fX * Math.sqrt(RX) / Math.sqrt(CX);
            else if (this.pinchDeltaPercentage) {
              const XX = .001 * (CX - RX) * fX * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += XX
            } else {
              const XX = (CX - RX) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += XX
            }
          }
          onTouch(XX, RX, CX) {
            const fX = this._activeEntry ?? (this.camera.gG().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (fX)
              if ("pan" === fX.interaction) {
                const XX = fX.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== XX && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -RX * XX, this.camera.movement.panAccumulatedPixels.y += CX * XX)
              } else if ("rotate" === fX.interaction) {
              const XX = fX.KD ?? fX.sensitivity ?? 1 / this.angularSensibilityX,
                aX = fX.qD ?? fX.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -RX * XX, this.camera.movement.rotationAccumulatedPixels.y += -CX * aX
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(XX, RX, CX, fX, aX, nX) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(fX) - Math.sqrt(CX)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(XX, RX, CX, fX, aX, nX)
          }
          onButtonDown(XX) {
            this._pointerConditions.button = XX.button, this._pointerModifiers.ctrl = XX.ctrlKey, this._pointerModifiers.alt = XX.altKey, this._pointerModifiers.shift = XX.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(XX)
          }
          onButtonUp(XX) {
            this._activeEntry = null, super.onButtonUp(XX)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const zX = "function" === typeof Symbol && Symbol.metadata ? Object.create(cX[Symbol.metadata] ?? null) : void 0;
          RX = [(0, aX.H)()], CX = [(0, aX.H)()], nX = [(0, aX.H)()], AX = [(0, aX.H)()], oX = [(0, aX.H)()], iX = [(0, aX.H)()], LX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: XX => "buttons" in XX,
              get: XX => XX.buttons,
              set: (XX, RX) => {
                XX.buttons = RX
              }
            },
            metadata: zX
          }, dX, hX), (0, fX.j)(null, null, CX, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: XX => "angularSensibilityX" in XX,
              get: XX => XX.angularSensibilityX,
              set: (XX, RX) => {
                XX.angularSensibilityX = RX
              }
            },
            metadata: zX
          }, PX, GX), (0, fX.j)(null, null, nX, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: XX => "angularSensibilityY" in XX,
              get: XX => XX.angularSensibilityY,
              set: (XX, RX) => {
                XX.angularSensibilityY = RX
              }
            },
            metadata: zX
          }, NX, eX), (0, fX.j)(null, null, AX, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: XX => "pinchPrecision" in XX,
              get: XX => XX.pinchPrecision,
              set: (XX, RX) => {
                XX.pinchPrecision = RX
              }
            },
            metadata: zX
          }, bX, QX), (0, fX.j)(null, null, oX, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: XX => "pinchDeltaPercentage" in XX,
              get: XX => XX.pinchDeltaPercentage,
              set: (XX, RX) => {
                XX.pinchDeltaPercentage = RX
              }
            },
            metadata: zX
          }, TX, uX), (0, fX.j)(null, null, iX, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: XX => "useNaturalPinchZoom" in XX,
              get: XX => XX.useNaturalPinchZoom,
              set: (XX, RX) => {
                XX.useNaturalPinchZoom = RX
              }
            },
            metadata: zX
          }, jX, SX), (0, fX.j)(null, null, LX, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: XX => "panningSensibility" in XX,
              get: XX => XX.panningSensibility,
              set: (XX, RX) => {
                XX.panningSensibility = RX
              }
            },
            metadata: zX
          }, WX, ZX), zX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zX
          })
        })(), XX.MinimumRadiusForPinch = .001, XX
      })();
    uX.c.ArcRotateCameraPointersInput = WX;
    var ZX = CX(42150);
    let JX = (() => {
      var XX;
      let RX, CX, nX, oX, iX, LX, cX, dX, hX, PX, GX, NX = [],
        eX = [],
        bX = [],
        QX = [],
        TX = [],
        uX = [],
        SX = [],
        zX = [],
        WX = [],
        JX = [],
        pX = [],
        BX = [],
        VX = [],
        MX = [],
        UX = [],
        FX = [],
        xX = [],
        yX = [],
        kX = [],
        mX = [],
        vX = [];
      return XX = class {
        constructor() {
          this.camera = (0, fX.k)(this, NX), this.keysUp = (0, fX.k)(this, eX, [38]), this.keysDown = ((0, fX.k)(this, bX), (0, fX.k)(this, QX, [40])), this.keysLeft = ((0, fX.k)(this, TX), (0, fX.k)(this, uX, [37])), this.keysRight = ((0, fX.k)(this, SX), (0, fX.k)(this, zX, [39])), this.keysReset = ((0, fX.k)(this, WX), (0, fX.k)(this, JX, [220])), this.keysZoomIn = ((0, fX.k)(this, pX), (0, fX.k)(this, BX, [187, 107])), this.keysZoomOut = ((0, fX.k)(this, VX), (0, fX.k)(this, MX, [189, 109])), this.panningSensibility = ((0, fX.k)(this, UX), (0, fX.k)(this, FX, 50)), this.zoomingSensibility = ((0, fX.k)(this, xX), (0, fX.k)(this, yX, 25)), this.angularSpeed = ((0, fX.k)(this, kX), (0, fX.k)(this, mX, .01)), this._useAltToZoom = ((0, fX.k)(this, vX), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new AX.n, this._panDirection = new AX.n
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(XX) {
          this._useAltToZoom = XX, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const XX = this.camera.movement.input,
            RX = XX.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && RX ? XX.inputMap.splice(XX.inputMap.indexOf(RX), 1) : this._useAltToZoom && !RX && XX.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(XX) {
          XX = jX.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.Bx(), this._engine = this._scene.gG(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((RX => {
            const CX = RX.event;
            if (!CX.metaKey)
              if (RX.type === ZX.c.KEYDOWN) {
                if (this._ctrlPressed = CX.ctrlKey, this._altPressed = CX.altKey, -1 !== this.keysUp.indexOf(CX.keyCode) || -1 !== this.keysDown.indexOf(CX.keyCode) || -1 !== this.keysLeft.indexOf(CX.keyCode) || -1 !== this.keysRight.indexOf(CX.keyCode) || -1 !== this.keysReset.indexOf(CX.keyCode) || -1 !== this.keysZoomIn.indexOf(CX.keyCode) || -1 !== this.keysZoomOut.indexOf(CX.keyCode)) {
                  -1 === this._keys.indexOf(CX.keyCode) && this._keys.push(CX.keyCode), CX.preventDefault && (XX || CX.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(CX.keyCode) || -1 !== this.keysDown.indexOf(CX.keyCode) || -1 !== this.keysLeft.indexOf(CX.keyCode) || -1 !== this.keysRight.indexOf(CX.keyCode) || -1 !== this.keysReset.indexOf(CX.keyCode) || -1 !== this.keysZoomIn.indexOf(CX.keyCode) || -1 !== this.keysZoomOut.indexOf(CX.keyCode)) {
              const RX = this._keys.indexOf(CX.keyCode);
              RX >= 0 && this._keys.splice(RX, 1), CX.preventDefault && (XX || CX.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const XX = this.camera,
              RX = XX.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const CX = this._rotateDirection.set(0, 0),
              fX = this._panDirection.set(0, 0);
            let aX = 0,
              nX = 0;
            for (let AX = 0; AX < this._keys.length; AX++) {
              const oX = this._keys[AX];
              if (this._keyboardConditions.key = oX, -1 === this.keysReset.indexOf(oX)) {
                const XX = RX.resolveInteraction("keyboard", this._keyboardConditions);
                if (XX)
                  if ("pan" === XX.interaction) nX = Math.max(nX, XX.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(oX) ? fX.x -= 1 : -1 !== this.keysRight.indexOf(oX) ? fX.x += 1 : -1 !== this.keysUp.indexOf(oX) ? fX.y += 1 : -1 !== this.keysDown.indexOf(oX) && (fX.y -= 1);
                  else if ("zoom" === XX.interaction) {
                  const CX = XX.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(oX) || -1 !== this.keysZoomIn.indexOf(oX) ? RX.handlers.zoom(CX) : -1 === this.keysDown.indexOf(oX) && -1 === this.keysZoomOut.indexOf(oX) || RX.handlers.zoom(-CX)
                } else "rotate" === XX.interaction && (aX = Math.max(aX, XX.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(oX) ? CX.x -= 1 : -1 !== this.keysRight.indexOf(oX) ? CX.x += 1 : -1 !== this.keysUp.indexOf(oX) ? CX.y -= 1 : -1 !== this.keysDown.indexOf(oX) && (CX.y += 1))
              } - 1 !== this.keysReset.indexOf(oX) && XX.useInputToRestoreState && XX.restoreState()
            }
            0 === CX.x && 0 === CX.y || (CX.normalize().scaleInPlace(aX), RX.handlers.rotate(CX.x, CX.y)), 0 === fX.x && 0 === fX.y || (fX.normalize().scaleInPlace(nX), RX.handlers.pan(fX.x, fX.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const AX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [(0, aX.H)()], CX = [(0, aX.H)()], nX = [(0, aX.H)()], oX = [(0, aX.H)()], iX = [(0, aX.H)()], LX = [(0, aX.H)()], cX = [(0, aX.H)()], dX = [(0, aX.H)()], hX = [(0, aX.H)()], PX = [(0, aX.H)()], GX = [(0, aX.H)()], (0, fX.j)(XX, null, GX, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: XX => "useAltToZoom" in XX,
            get: XX => XX.useAltToZoom
          },
          metadata: AX
        }, null, NX), (0, fX.j)(null, null, RX, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysUp" in XX,
            get: XX => XX.keysUp,
            set: (XX, RX) => {
              XX.keysUp = RX
            }
          },
          metadata: AX
        }, eX, bX), (0, fX.j)(null, null, CX, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysDown" in XX,
            get: XX => XX.keysDown,
            set: (XX, RX) => {
              XX.keysDown = RX
            }
          },
          metadata: AX
        }, QX, TX), (0, fX.j)(null, null, nX, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysLeft" in XX,
            get: XX => XX.keysLeft,
            set: (XX, RX) => {
              XX.keysLeft = RX
            }
          },
          metadata: AX
        }, uX, SX), (0, fX.j)(null, null, oX, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysRight" in XX,
            get: XX => XX.keysRight,
            set: (XX, RX) => {
              XX.keysRight = RX
            }
          },
          metadata: AX
        }, zX, WX), (0, fX.j)(null, null, iX, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysReset" in XX,
            get: XX => XX.keysReset,
            set: (XX, RX) => {
              XX.keysReset = RX
            }
          },
          metadata: AX
        }, JX, pX), (0, fX.j)(null, null, LX, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysZoomIn" in XX,
            get: XX => XX.keysZoomIn,
            set: (XX, RX) => {
              XX.keysZoomIn = RX
            }
          },
          metadata: AX
        }, BX, VX), (0, fX.j)(null, null, cX, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysZoomOut" in XX,
            get: XX => XX.keysZoomOut,
            set: (XX, RX) => {
              XX.keysZoomOut = RX
            }
          },
          metadata: AX
        }, MX, UX), (0, fX.j)(null, null, dX, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: XX => "panningSensibility" in XX,
            get: XX => XX.panningSensibility,
            set: (XX, RX) => {
              XX.panningSensibility = RX
            }
          },
          metadata: AX
        }, FX, xX), (0, fX.j)(null, null, hX, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: XX => "zoomingSensibility" in XX,
            get: XX => XX.zoomingSensibility,
            set: (XX, RX) => {
              XX.zoomingSensibility = RX
            }
          },
          metadata: AX
        }, yX, kX), (0, fX.j)(null, null, PX, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: XX => "angularSpeed" in XX,
            get: XX => XX.angularSpeed,
            set: (XX, RX) => {
              XX.angularSpeed = RX
            }
          },
          metadata: AX
        }, mX, vX), AX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AX
        })
      })(), XX
    })();
    uX.c.ArcRotateCameraKeyboardMoveInput = JX;
    var pX = CX(39263),
      BX = CX(42154);
    let VX = (() => {
      var XX;
      let RX, CX, nX, iX = [],
        LX = [],
        dX = [],
        PX = [],
        GX = [],
        NX = [];
      return XX = class {
        constructor() {
          this.wheelPrecision = (0, fX.k)(this, iX, 3), this.zoomToMouseLocation = ((0, fX.k)(this, LX), (0, fX.k)(this, dX, !1)), this.wheelDeltaPercentage = ((0, fX.k)(this, PX), (0, fX.k)(this, GX, 0)), this.customComputeDeltaFromMouseWheel = ((0, fX.k)(this, NX), null), this._viewOffset = new AX.r(0, 0, 0), this._globalOffset = new AX.r(0, 0, 0), this._inertialPanning = AX.r.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(XX, RX) {
          let CX;
          const fX = .01 * XX * this.wheelDeltaPercentage * RX;
          return CX = XX > 0 ? fX / (1 + this.wheelDeltaPercentage) : fX * (1 + this.wheelDeltaPercentage), CX
        }
        attachControl(XX) {
          XX = jX.h.BackCompatCameraNoPreventDefault(arguments), this._wheel = RX => {
            if (RX.type !== cX.e.POINTERWHEEL) return;
            const CX = RX.event;
            let fX;
            const aX = CX.deltaMode === BX.e.DOM_DELTA_LINE ? 40 : 1,
              nX = -CX.deltaY * aX;
            if (this.customComputeDeltaFromMouseWheel) fX = this.customComputeDeltaFromMouseWheel(nX, this, CX);
            else if (this.wheelDeltaPercentage) {
              if (fX = this._computeDeltaFromMouseWheelLegacyEvent(nX, this.camera.radius), fX > 0) {
                const XX = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let RX = this.camera.radius,
                  CX = XX + fX;
                for (let fX = 0; fX < 20 && !(RX <= CX) && !(Math.abs(CX * this.camera.inertia) < .001); fX++) RX -= CX, CX *= this.camera.inertia;
                RX = (0, oX.Clamp)(RX, 0, Number.MAX_VALUE), fX = this._computeDeltaFromMouseWheelLegacyEvent(nX, RX)
              }
            } else {
              const XX = this.camera.movement.input.getEntry("wheel", "zoom");
              fX = nX * (XX?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            fX && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(fX)) : this.camera.movement.zoomAccumulatedPixels += fX), CX.preventDefault && (XX || CX.preventDefault())
          }, this._observer = this.camera.Bx()._inputManager._addCameraPointerObserver(this._wheel, cX.e.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.v_(0)
        }
        detachControl() {
          this._observer && (this.camera.Bx()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const XX = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(XX.inertialAlphaOffset) + Math.abs(XX.inertialBetaOffset) + Math.abs(XX.inertialRadiusOffset)) {
            this._updateHitPlane(), XX.target.addInPlace(this._inertialPanning), XX.radius -= this._zoomToMouseRadiusOffset;
            const RX = XX.movement.getFrameIndependentDecay(XX.inertia);
            this._inertialPanning.scaleInPlace(RX), this._zoomToMouseRadiusOffset *= RX, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < hX.b && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const XX = this.camera,
            RX = XX.target.subtract(XX.position);
          this._hitPlane = pX.b.FromPositionAndNormal(XX.target, RX)
        }
        _getPosition() {
          const XX = this.camera,
            RX = XX.Bx(),
            CX = RX.createPickingRay(RX.pointerX, RX.pointerY, AX.b.Identity(), XX, !1);
          0 === XX.targetScreenOffset.x && 0 === XX.targetScreenOffset.y || (this._viewOffset.set(XX.targetScreenOffset.x, XX.targetScreenOffset.y, 0), XX.getViewMatrix().invertToRef(XX._cameraTransformMatrix), this._globalOffset = AX.r.TransformNormal(this._viewOffset, XX._cameraTransformMatrix), CX.origin.addInPlace(this._globalOffset));
          let fX = 0;
          return this._hitPlane && (fX = CX.intersectsPlane(this._hitPlane) ?? 0), CX.origin.addInPlace(CX.direction.scaleInPlace(fX))
        }
        _zoomToMouse(XX) {
          const RX = this.camera,
            CX = 1 - RX.inertia,
            fX = RX.movement.getFrameIndependentInputScale(RX.inertia);
          if (RX.lowerRadiusLimit) {
            const aX = RX.lowerRadiusLimit ?? 0;
            RX.radius - (this._zoomToMouseRadiusOffset + XX * fX) / CX < aX && (XX = ((RX.radius - aX) * CX - this._zoomToMouseRadiusOffset) / fX)
          }
          if (RX.upperRadiusLimit) {
            const aX = RX.upperRadiusLimit ?? 0;
            RX.radius - (this._zoomToMouseRadiusOffset + XX * fX) / CX > aX && (XX = ((RX.radius - aX) * CX - this._zoomToMouseRadiusOffset) / fX)
          }
          const aX = XX / CX / RX.radius,
            nX = this._getPosition(),
            oX = AX.m.tG[6];
          nX.subtractToRef(RX.target, oX), oX.scaleInPlace(aX), oX.scaleInPlace(CX), oX.scaleInPlace(fX), this._inertialPanning.addInPlace(oX), this._zoomToMouseRadiusOffset += XX * fX
        }
        _zeroIfClose(XX) {
          Math.abs(XX.x) < hX.b && (XX.x = 0), Math.abs(XX.y) < hX.b && (XX.y = 0), Math.abs(XX.z) < hX.b && (XX.z = 0)
        }
      }, (() => {
        const AX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [(0, aX.H)()], CX = [(0, aX.H)()], nX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelPrecision" in XX,
            get: XX => XX.wheelPrecision,
            set: (XX, RX) => {
              XX.wheelPrecision = RX
            }
          },
          metadata: AX
        }, iX, LX), (0, fX.j)(null, null, CX, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: XX => "zoomToMouseLocation" in XX,
            get: XX => XX.zoomToMouseLocation,
            set: (XX, RX) => {
              XX.zoomToMouseLocation = RX
            }
          },
          metadata: AX
        }, dX, PX), (0, fX.j)(null, null, nX, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelDeltaPercentage" in XX,
            get: XX => XX.wheelDeltaPercentage,
            set: (XX, RX) => {
              XX.wheelDeltaPercentage = RX
            }
          },
          metadata: AX
        }, GX, NX), AX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AX
        })
      })(), XX
    })();
    uX.c.ArcRotateCameraMouseWheelInput = VX;
    var MX, UX, FX = CX(41861);
    class xX extends uX.d {
      constructor(XX) {
        super(XX)
      }
      addMouseWheel() {
        return this.add(new VX), this
      }
      addPointers() {
        return this.add(new WX), this
      }
      addKeyboard() {
        return this.add(new JX), this
      }
    }(MX = xX.prototype).addVRDeviceOrientation ?? (MX.addVRDeviceOrientation = (0, FX.g)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (UX = xX.prototype).addGamepad ?? (UX.addGamepad = (0, FX.g)("ArcRotateCameraInputsManager", "addGamepad"));
    var yX = CX(38593),
      kX = CX(42196),
      mX = CX(42204);
    class vX extends kX.e {
      constructor(XX, RX, CX) {
        super(XX, RX, CX), this.input = new mX.c({
          pan: (XX, RX) => {
            this.panAccumulatedPixels.x += XX, this.panAccumulatedPixels.y += RX
          },
          rotate: (XX, RX) => {
            this.rotationAccumulatedPixels.x += XX, this.rotationAccumulatedPixels.y += RX
          },
          zoom: XX => {
            this.zoomAccumulatedPixels += XX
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

    function KX(XX, RX) {
      return isNaN(XX) ? RX : XX
    }
    let qX = (() => {
        var XX;
        let RX, CX, iX, cX, dX, GX, NX, uX, SX, zX, WX, ZX, JX, pX, BX, VX, MX, UX, FX, yX, kX, mX, qX, lX, YX, DX, IX, wX, HX = TX.e,
          sX = [],
          OX = [],
          gX = [],
          EX = [],
          tX = [],
          rX = [],
          XR = [],
          RR = [],
          CR = [],
          fR = [],
          aR = [],
          nR = [],
          AR = [],
          oR = [],
          iR = [],
          LR = [],
          cR = [],
          dR = [],
          hR = [],
          PR = [],
          GR = [],
          NR = [],
          eR = [],
          bR = [],
          QR = [],
          TR = [],
          uR = [],
          jR = [],
          SR = [],
          zR = [],
          WR = [],
          ZR = [],
          JR = [],
          pR = [],
          BR = [],
          VR = [],
          MR = [],
          UR = [],
          FR = [],
          xR = [],
          yR = [],
          kR = [],
          mR = [],
          vR = [],
          KR = [],
          qR = [],
          lR = [];
        return XX = class extends HX {
          get target() {
            return this.wd
          }
          set target(XX) {
            this.setTarget(XX)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(XX) {
            XX && this.setTarget(XX)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(XX) {
            this.setPosition(XX)
          }
          set upVector(XX) {
            this._upToYMatrix || (this._yToUpMatrix = new AX.b, this._upToYMatrix = new AX.b, this._upVector = AX.r.Zero()), XX.normalize(), this._upVector.YV(XX), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            AX.b.RotationAlignToRef(AX.r.UpReadOnly, this._upVector, this._yToUpMatrix), AX.b.RotationAlignToRef(this._upVector, AX.r.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const XX = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(XX) < this._rotationEpsilon ? 0 : XX
          }
          set inertialAlphaOffset(XX) {
            this._inertialAlphaOffset = XX, 0 === XX && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const XX = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(XX) < this._rotationEpsilon ? 0 : XX
          }
          set inertialBetaOffset(XX) {
            this._inertialBetaOffset = XX, 0 === XX && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const XX = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(XX) < this._rotationEpsilon ? 0 : XX
          }
          set inertialRadiusOffset(XX) {
            this._inertialRadiusOffset = XX, 0 === XX && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(XX) {
            this._panningInertia = XX, this.movement && (this.movement.panInertia = XX)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(XX) {
            this._inertia = XX, this.movement && (this.movement.rotationInertia = XX, this.movement.zoomInertia = XX)
          }
          get angularSensibilityX() {
            const XX = this.inputs.attached.pointers;
            return XX ? XX.angularSensibilityX : 0
          }
          set angularSensibilityX(XX) {
            const RX = this.inputs.attached.pointers;
            RX && (RX.angularSensibilityX = XX)
          }
          get angularSensibilityY() {
            const XX = this.inputs.attached.pointers;
            return XX ? XX.angularSensibilityY : 0
          }
          set angularSensibilityY(XX) {
            const RX = this.inputs.attached.pointers;
            RX && (RX.angularSensibilityY = XX)
          }
          get pinchPrecision() {
            const XX = this.inputs.attached.pointers;
            return XX ? XX.pinchPrecision : 0
          }
          set pinchPrecision(XX) {
            const RX = this.inputs.attached.pointers;
            RX && (RX.pinchPrecision = XX)
          }
          get pinchDeltaPercentage() {
            const XX = this.inputs.attached.pointers;
            return XX ? XX.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(XX) {
            const RX = this.inputs.attached.pointers;
            RX && (RX.pinchDeltaPercentage = XX)
          }
          get useNaturalPinchZoom() {
            const XX = this.inputs.attached.pointers;
            return !!XX && XX.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(XX) {
            const RX = this.inputs.attached.pointers;
            RX && (RX.useNaturalPinchZoom = XX)
          }
          get panningSensibility() {
            const XX = this.inputs.attached.pointers;
            return XX ? XX.panningSensibility : 0
          }
          set panningSensibility(XX) {
            const RX = this.inputs.attached.pointers;
            RX && (RX.panningSensibility = XX)
          }
          get keysUp() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysUp : []
          }
          set keysUp(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysUp = XX)
          }
          get keysDown() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysDown : []
          }
          set keysDown(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysDown = XX)
          }
          get keysLeft() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysLeft : []
          }
          set keysLeft(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysLeft = XX)
          }
          get keysRight() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysRight : []
          }
          set keysRight(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysRight = XX)
          }
          get wheelPrecision() {
            const XX = this.inputs.attached.mousewheel;
            return XX ? XX.wheelPrecision : 0
          }
          set wheelPrecision(XX) {
            const RX = this.inputs.attached.mousewheel;
            RX && (RX.wheelPrecision = XX)
          }
          get zoomToMouseLocation() {
            const XX = this.inputs.attached.mousewheel;
            return !!XX && XX.zoomToMouseLocation
          }
          set zoomToMouseLocation(XX) {
            const RX = this.inputs.attached.mousewheel;
            RX && (RX.zoomToMouseLocation = XX)
          }
          get wheelDeltaPercentage() {
            const XX = this.inputs.attached.mousewheel;
            return XX ? XX.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(XX) {
            const RX = this.inputs.attached.mousewheel;
            RX && (RX.wheelDeltaPercentage = XX)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(XX) {
            this._useCtrlForPanningInternal = XX;
            const RX = this.movement.input,
              CX = RX.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !XX && CX ? RX.inputMap.splice(RX.inputMap.indexOf(CX), 1) : XX && !CX && RX.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const fX = RX.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !XX && fX ? RX.inputMap.splice(RX.inputMap.indexOf(fX), 1) : XX && !fX && RX.addEntry({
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
          set _panningMouseButton(XX) {
            this._panningMouseButtonInternal = XX;
            const RX = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            RX && (RX.button = XX)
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
          set useBouncingBehavior(XX) {
            XX !== this.useBouncingBehavior && (XX ? (this._bouncingBehavior = new eX, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(XX) {
            XX !== this.useFramingBehavior && (XX ? (this._framingBehavior = new bX, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(XX) {
            XX !== this.useAutoRotationBehavior && (XX ? (this._autoRotationBehavior = new PX, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(XX, RX, CX, aX, oX, iX) {
            var LX;
            let cX = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(XX, AX.r.Zero(), iX, cX), LX = this, this.alpha = ((0, fX.k)(this, sX), (0, fX.k)(this, OX, void 0)), this.beta = ((0, fX.k)(this, gX), (0, fX.k)(this, EX, void 0)), this.radius = ((0, fX.k)(this, tX), (0, fX.k)(this, rX, void 0)), this.overrideCloneAlphaBetaRadius = ((0, fX.k)(this, XR), (0, fX.k)(this, RR, void 0)), this.wd = ((0, fX.k)(this, CR), (0, fX.k)(this, fR, void 0)), this._targetHost = ((0, fX.k)(this, aR), (0, fX.k)(this, nR, void 0)), this._upToYMatrix = (0, fX.k)(this, AR), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, fX.k)(this, oR, null), this.upperAlphaLimit = ((0, fX.k)(this, iR), (0, fX.k)(this, LR, null)), this.lowerBetaLimit = ((0, fX.k)(this, cR), (0, fX.k)(this, dR, .01)), this.upperBetaLimit = ((0, fX.k)(this, hR), (0, fX.k)(this, PR, Math.PI - .01)), this.lowerRadiusLimit = ((0, fX.k)(this, GR), (0, fX.k)(this, NR, null)), this.upperRadiusLimit = ((0, fX.k)(this, eR), (0, fX.k)(this, bR, null)), this.lowerTargetYLimit = ((0, fX.k)(this, QR), (0, fX.k)(this, TR, -1 / 0)), this.inertialPanningX = ((0, fX.k)(this, uR), (0, fX.k)(this, jR, 0)), this.inertialPanningY = ((0, fX.k)(this, SR), (0, fX.k)(this, zR, 0)), this.pinchToPanMaxDistance = ((0, fX.k)(this, WR), (0, fX.k)(this, ZR, 20)), this.panningDistanceLimit = ((0, fX.k)(this, JR), (0, fX.k)(this, pR, null)), this.panningOriginTarget = ((0, fX.k)(this, BR), (0, fX.k)(this, VR, AX.r.Zero())), this._panningInertia = ((0, fX.k)(this, MR), .9), this._inertia = .9, this.zoomOnFactor = (0, fX.k)(this, UR, 1), this.targetScreenOffset = ((0, fX.k)(this, FR), (0, fX.k)(this, xR, AX.n.Zero())), this.allowUpsideDown = ((0, fX.k)(this, yR), (0, fX.k)(this, kR, !0)), this.useInputToRestoreState = ((0, fX.k)(this, mR), (0, fX.k)(this, vR, !0)), this.restoreStateInterpolationFactor = ((0, fX.k)(this, KR), (0, fX.k)(this, qR, 0)), this._currentInterpolationFactor = ((0, fX.k)(this, lR), 0), this._viewMatrix = new AX.b, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new AX.r(1, 1, 0), this._transformedDirection = new AX.r, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new nX.d, this.checkCollisions = !1, this.collisionRadius = new AX.r(.5, .5, .5), this._previousPosition = AX.r.Zero(), this._collisionVelocity = AX.r.Zero(), this._newPosition = AX.r.Zero(), this._computationVector = AX.r.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new AX.r(NaN, NaN, NaN), this._goalTargetScreenOffset = new AX.n(NaN, NaN), this._onCollisionPositionChange = function(XX, RX) {
              let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              CX ? (LX.setPosition(RX), LX.rh && LX.rh(CX)) : LX._previousPosition.YV(LX._position);
              const fX = Math.cos(LX.alpha),
                aX = Math.sin(LX.alpha),
                nX = Math.cos(LX.beta);
              let AX = Math.sin(LX.beta);
              0 === AX && (AX = 1e-4);
              const oX = LX._getTargetPosition();
              LX._computationVector.LXX(LX.radius * fX * AX, LX.radius * nX, LX.radius * aX * AX), oX.addToRef(LX._computationVector, LX._newPosition), LX._position.YV(LX._newPosition);
              let iX = LX.upVector;
              LX.allowUpsideDown && LX.beta < 0 && (iX = iX.clone(), iX = iX.Ge()), LX._computeViewMatrix(LX._position, oX, iX), LX._viewMatrix.addAtIndex(12, LX.targetScreenOffset.x), LX._viewMatrix.addAtIndex(13, LX.targetScreenOffset.y), LX._collisionTriggered = !1
            }, this.wd = AX.r.Zero(), oX && this.setTarget(oX), this.alpha = RX, this.beta = CX, this.radius = aX, this.getViewMatrix(), this.inputs = new xX(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new vX(this.Bx(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.wd = new AX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = AX.n.Zero()
          }
          _updateCache(XX) {
            XX || super._updateCache(), this._cache.wd.YV(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.YV(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const XX = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? XX.addToRef(this._targetBoundingCenter, this.wd) : this.wd.YV(XX)
            }
            const XX = this._getLockedTargetPosition();
            return XX || this.wd
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > hX.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              nX = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != nX ? this._currentInterpolationFactor = nX : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = KX(XX, this._goalAlpha), this._goalBeta = KX(RX, this._goalBeta), this._goalRadius = KX(CX, this._goalRadius), this._goalTarget.set(KX(fX.x, this._goalTarget.x), KX(fX.y, this._goalTarget.y), KX(fX.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(KX(aX.x, this._goalTargetScreenOffset.x), KX(aX.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, oX.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, oX.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, oX.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, oX.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.wd.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(XX, RX) {
            let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const aX = arguments;
            RX = jX.h.BackCompatCameraNoPreventDefault(aX), this._useCtrlForPanning = CX, this._panningMouseButton = fX, "boolean" === typeof aX[0] && (aX.length > 1 && (this._useCtrlForPanning = aX[1]), aX.length > 2 && (this._panningMouseButton = aX[2])), this.inputs.attachElement(RX), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(XX, RX, CX) {
            const fX = this.invertRotation ? -1 : 1;
            let aX = XX * this._calculateHandednessMultiplier();
            this.beta < 0 && (aX *= -1), this.alpha += aX * fX, this.beta += RX * fX, this.radius -= CX
          }
          _applyPanDelta(XX, RX) {
            const CX = AX.m.tG[0].LXX(XX, RX, RX);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), CX.multiplyInPlace(this.panningAxis), AX.r.TransformNormalToRef(CX, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const XX = this.upVector,
                RX = AX.r.CrossToRef(this._transformedDirection, XX, this._transformedDirection);
              AX.r.CrossToRef(XX, RX, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.wd);
                AX.r.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.wd.YV(this._transformedDirection)
              } else {
                if (this.parent) {
                  const XX = AX.m.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(XX), XX.transposeToRef(XX), AX.r.TransformCoordinatesToRef(this._transformedDirection, XX, this._transformedDirection)
                }
                this.wd.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let XX = !1;
            this.movement.computeCurrentFrameDeltas();
            const RX = this.movement.rotationDeltaCurrentFrame,
              CX = this.movement.zoomDeltaCurrentFrame,
              fX = this.movement.panDeltaCurrentFrame;
            if (0 === RX.x && 0 === RX.y && 0 === CX && 0 === fX.x && 0 === fX.y || (XX = !0, 0 === RX.x && 0 === RX.y && 0 === CX || this._applyRotationAndZoomDelta(RX.x, RX.y, CX), 0 === fX.x && 0 === fX.y || this._applyPanDelta(fX.x, fX.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), XX = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const RX = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < RX && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < RX && (this.inertialPanningY = 0), XX = !0
            }
            if (XX) this.stopInterpolation();
            else if (this._isInterpolating) {
              let XX = !1;
              const RX = this._scene.gG().getDeltaTime() / 1e3,
                CX = 1 - Math.pow(2, -RX / this._currentInterpolationFactor),
                fX = KX(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const RX = AX.m.tG[0].set(KX(this._goalTarget.x, this.wd.x), KX(this._goalTarget.y, this.wd.y), KX(this._goalTarget.z, this.wd.z));
                AX.r.LerpToRef(this.target, RX, CX, this.wd), 10 * AX.r.Distance(this.target, RX) / fX < hX.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.YV(RX), this.setTarget(this.target, !1, !0, !0)) : XX = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const RX = AX.f.RotationAlphaBetaGammaToRef(KX(this._goalAlpha, this.alpha), KX(this._goalBeta, this.beta), 0, AX.m.Quaternion[0]),
                  fX = AX.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, AX.m.Quaternion[1]),
                  aX = AX.f.SlerpToRef(fX, RX, CX, AX.m.Quaternion[2]);
                aX.normalize();
                const nX = aX.toAlphaBetaGammaToRef(AX.m.tG[0]);
                if (this.alpha = nX.x, this.beta = nX.y, aX.isApprox(RX, hX.b / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const XX = RX.toAlphaBetaGammaToRef(AX.m.tG[0]);
                  this.alpha = XX.x, this.beta = XX.y
                } else XX = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (fX - this.radius) * CX, Math.abs(fX / this.radius - 1) < hX.b ? (this._goalRadius = NaN, this.radius = fX) : XX = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const RX = AX.m.Vector2[0].set(KX(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), KX(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                AX.n.LerpToRef(this.targetScreenOffset, RX, CX, this.targetScreenOffset), AX.n.Distance(this.targetScreenOffset, RX) < hX.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.YV(RX)) : XX = !0
              }
              this._isInterpolating = XX
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || AX.r.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const XX = this.alpha;
            var RX, CX;
            this.alpha = function(XX) {
              let RX = Math.PI / 2;
              return 0 === XX.x && 0 === XX.z || (RX = Math.acos(XX.x / Math.sqrt(Math.pow(XX.x, 2) + Math.pow(XX.z, 2)))), XX.z < 0 && (RX = 2 * Math.PI - RX), RX
            }(this._computationVector), this.beta = (RX = this._computationVector.y, CX = this.radius, Math.acos(RX / CX));
            const fX = Math.round((XX - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * fX * Math.PI, this._checkLimits()
          }
          setPosition(XX) {
            this._position.equals(XX) || (this._position.YV(XX), this.rebuildAnglesAndRadius())
          }
          setTarget(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (fX = this.overrideCloneAlphaBetaRadius ?? fX, XX.computeWorldMatrix) RX && XX.Zk ? this._targetBoundingCenter = XX.Zk().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, XX.computeWorldMatrix(), this._targetHost = XX, this.wd = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const RX = XX,
                fX = this._getTargetPosition();
              if (fX && !CX && fX.equals(RX)) return;
              this._targetHost = null, this.wd = RX, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            fX || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const XX = Math.cos(this.alpha),
              RX = Math.sin(this.alpha),
              CX = Math.cos(this.beta);
            let fX = Math.sin(this.beta);
            0 === fX && (fX = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const aX = this._getTargetPosition();
            if (this._computationVector.LXX(this.radius * XX * fX, this.radius * CX, this.radius * RX * fX), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || AX.r.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), aX.addToRef(this._computationVector, this._newPosition), this.Bx().collisionsEnabled && this.checkCollisions) {
              const XX = this.Bx().collisionCoordinator;
              this._collider || (this._collider = XX.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, XX.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.YV(this._newPosition);
              let XX = this.upVector;
              this.allowUpsideDown && fX < 0 && (XX = XX.Ge()), this._computeViewMatrix(this._position, aX, XX), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.YV(aX), this._viewMatrix
          }
          zoomOn(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            XX = XX || this.Bx().meshes;
            const CX = LX.e.MinMax(XX);
            let fX = this._calculateLowerRadiusFromModelBoundingSphere(CX.min, CX.max);
            if (fX = Math.max(Math.min(fX, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = fX * this.zoomOnFactor, this.mode === QX.c.ORTHOGRAPHIC_CAMERA) {
              const XX = this.Bx().gG().getAspectRatio(this),
                RX = fX * this.zoomOnFactor / 2;
              this.orthoLeft = -RX * XX, this.orthoRight = RX * XX, this.orthoBottom = -RX, this.orthoTop = RX
            }
            this.focusOn({
              min: CX.min,
              max: CX.max,
              distance: fX
            }, RX)
          }
          focusOn(XX) {
            let RX, CX, fX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === XX.min) {
              const fX = XX || this.Bx().meshes;
              RX = LX.e.MinMax(fX), CX = AX.r.Distance(RX.min, RX.max)
            } else {
              RX = XX, CX = XX.distance
            }
            this.wd = LX.e.Center(RX), fX || (this.maxZ = 2 * CX)
          }
          createRigCamera(RX, CX) {
            let fX = 0;
            switch (this.cameraRigMode) {
              case QX.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case QX.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case QX.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case QX.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case QX.c.RIG_MODE_VR:
                fX = this._cameraRigParams.stereoHalfAngle * (0 === CX ? 1 : -1);
                break;
              case QX.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                fX = this._cameraRigParams.stereoHalfAngle * (0 === CX ? -1 : 1)
            }
            const aX = new XX(RX, this.alpha + fX, this.beta, this.radius, this.wd, this.Bx());
            return aX._cameraRigParams = {}, aX.isRigCamera = !0, aX.rigParent = this, aX.upVector = this.upVector, aX.mode = this.mode, aX.orthoLeft = this.orthoLeft, aX.orthoRight = this.orthoRight, aX.orthoBottom = this.orthoBottom, aX.orthoTop = this.orthoTop, aX
          }
          _updateRigCameras() {
            const XX = this._rigCameras[0],
              RX = this._rigCameras[1];
            switch (XX.beta = RX.beta = this.beta, this.cameraRigMode) {
              case QX.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case QX.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case QX.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case QX.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case QX.c.RIG_MODE_VR:
                XX.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, RX.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case QX.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                XX.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, RX.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(XX, RX) {
            let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const fX = AX.r.Distance(XX, RX),
              aX = this.Bx().gG().getAspectRatio(this),
              nX = Math.tan(this.fov / 2),
              oX = nX * aX,
              iX = .5 * fX * CX,
              LX = iX * Math.sqrt(1 + 1 / (oX * oX)),
              cX = iX * Math.sqrt(1 + 1 / (nX * nX));
            return Math.max(LX, cX)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(HX[Symbol.metadata] ?? null) : void 0;
          RX = [(0, aX.H)()], CX = [(0, aX.H)()], iX = [(0, aX.H)()], cX = [(0, aX.H)()], dX = [(0, aX.G)("target")], GX = [(0, aX.v)("targetHost")], NX = [(0, aX.H)()], uX = [(0, aX.H)()], SX = [(0, aX.H)()], zX = [(0, aX.H)()], WX = [(0, aX.H)()], ZX = [(0, aX.H)()], JX = [(0, aX.H)()], pX = [(0, aX.H)()], BX = [(0, aX.H)()], VX = [(0, aX.H)()], MX = [(0, aX.H)()], UX = [(0, aX.H)()], FX = [(0, aX.H)()], yX = [(0, aX.H)()], kX = [(0, aX.G)()], mX = [(0, aX.H)()], qX = [(0, aX.H)()], lX = [(0, aX.H)()], YX = [(0, aX.D)()], DX = [(0, aX.H)()], IX = [(0, aX.H)()], wX = [(0, aX.H)()], (0, fX.j)(XX, null, NX, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: XX => "inertialAlphaOffset" in XX,
              get: XX => XX.inertialAlphaOffset
            },
            metadata: nX
          }, null, sX), (0, fX.j)(XX, null, uX, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: XX => "inertialBetaOffset" in XX,
              get: XX => XX.inertialBetaOffset
            },
            metadata: nX
          }, null, sX), (0, fX.j)(XX, null, SX, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: XX => "inertialRadiusOffset" in XX,
              get: XX => XX.inertialRadiusOffset
            },
            metadata: nX
          }, null, sX), (0, fX.j)(XX, null, mX, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: XX => "panningInertia" in XX,
              get: XX => XX.panningInertia
            },
            metadata: nX
          }, null, sX), (0, fX.j)(XX, null, qX, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: XX => "zoomToMouseLocation" in XX,
              get: XX => XX.zoomToMouseLocation
            },
            metadata: nX
          }, null, sX), (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: XX => "alpha" in XX,
              get: XX => XX.alpha,
              set: (XX, RX) => {
                XX.alpha = RX
              }
            },
            metadata: nX
          }, OX, gX), (0, fX.j)(null, null, CX, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: XX => "beta" in XX,
              get: XX => XX.beta,
              set: (XX, RX) => {
                XX.beta = RX
              }
            },
            metadata: nX
          }, EX, tX), (0, fX.j)(null, null, iX, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: XX => "radius" in XX,
              get: XX => XX.radius,
              set: (XX, RX) => {
                XX.radius = RX
              }
            },
            metadata: nX
          }, rX, XR), (0, fX.j)(null, null, cX, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: XX => "overrideCloneAlphaBetaRadius" in XX,
              get: XX => XX.overrideCloneAlphaBetaRadius,
              set: (XX, RX) => {
                XX.overrideCloneAlphaBetaRadius = RX
              }
            },
            metadata: nX
          }, RR, CR), (0, fX.j)(null, null, dX, {
            kind: "field",
            name: "wd",
            static: !1,
            private: !1,
            access: {
              has: XX => "wd" in XX,
              get: XX => XX.wd,
              set: (XX, RX) => {
                XX.wd = RX
              }
            },
            metadata: nX
          }, fR, aR), (0, fX.j)(null, null, GX, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: XX => "_targetHost" in XX,
              get: XX => XX._targetHost,
              set: (XX, RX) => {
                XX._targetHost = RX
              }
            },
            metadata: nX
          }, nR, AR), (0, fX.j)(null, null, zX, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: XX => "lowerAlphaLimit" in XX,
              get: XX => XX.lowerAlphaLimit,
              set: (XX, RX) => {
                XX.lowerAlphaLimit = RX
              }
            },
            metadata: nX
          }, oR, iR), (0, fX.j)(null, null, WX, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: XX => "upperAlphaLimit" in XX,
              get: XX => XX.upperAlphaLimit,
              set: (XX, RX) => {
                XX.upperAlphaLimit = RX
              }
            },
            metadata: nX
          }, LR, cR), (0, fX.j)(null, null, ZX, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: XX => "lowerBetaLimit" in XX,
              get: XX => XX.lowerBetaLimit,
              set: (XX, RX) => {
                XX.lowerBetaLimit = RX
              }
            },
            metadata: nX
          }, dR, hR), (0, fX.j)(null, null, JX, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: XX => "upperBetaLimit" in XX,
              get: XX => XX.upperBetaLimit,
              set: (XX, RX) => {
                XX.upperBetaLimit = RX
              }
            },
            metadata: nX
          }, PR, GR), (0, fX.j)(null, null, pX, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: XX => "lowerRadiusLimit" in XX,
              get: XX => XX.lowerRadiusLimit,
              set: (XX, RX) => {
                XX.lowerRadiusLimit = RX
              }
            },
            metadata: nX
          }, NR, eR), (0, fX.j)(null, null, BX, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: XX => "upperRadiusLimit" in XX,
              get: XX => XX.upperRadiusLimit,
              set: (XX, RX) => {
                XX.upperRadiusLimit = RX
              }
            },
            metadata: nX
          }, bR, QR), (0, fX.j)(null, null, VX, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: XX => "lowerTargetYLimit" in XX,
              get: XX => XX.lowerTargetYLimit,
              set: (XX, RX) => {
                XX.lowerTargetYLimit = RX
              }
            },
            metadata: nX
          }, TR, uR), (0, fX.j)(null, null, MX, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: XX => "inertialPanningX" in XX,
              get: XX => XX.inertialPanningX,
              set: (XX, RX) => {
                XX.inertialPanningX = RX
              }
            },
            metadata: nX
          }, jR, SR), (0, fX.j)(null, null, UX, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: XX => "inertialPanningY" in XX,
              get: XX => XX.inertialPanningY,
              set: (XX, RX) => {
                XX.inertialPanningY = RX
              }
            },
            metadata: nX
          }, zR, WR), (0, fX.j)(null, null, FX, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: XX => "pinchToPanMaxDistance" in XX,
              get: XX => XX.pinchToPanMaxDistance,
              set: (XX, RX) => {
                XX.pinchToPanMaxDistance = RX
              }
            },
            metadata: nX
          }, ZR, JR), (0, fX.j)(null, null, yX, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: XX => "panningDistanceLimit" in XX,
              get: XX => XX.panningDistanceLimit,
              set: (XX, RX) => {
                XX.panningDistanceLimit = RX
              }
            },
            metadata: nX
          }, pR, BR), (0, fX.j)(null, null, kX, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: XX => "panningOriginTarget" in XX,
              get: XX => XX.panningOriginTarget,
              set: (XX, RX) => {
                XX.panningOriginTarget = RX
              }
            },
            metadata: nX
          }, VR, MR), (0, fX.j)(null, null, lX, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: XX => "zoomOnFactor" in XX,
              get: XX => XX.zoomOnFactor,
              set: (XX, RX) => {
                XX.zoomOnFactor = RX
              }
            },
            metadata: nX
          }, UR, FR), (0, fX.j)(null, null, YX, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: XX => "targetScreenOffset" in XX,
              get: XX => XX.targetScreenOffset,
              set: (XX, RX) => {
                XX.targetScreenOffset = RX
              }
            },
            metadata: nX
          }, xR, yR), (0, fX.j)(null, null, DX, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: XX => "allowUpsideDown" in XX,
              get: XX => XX.allowUpsideDown,
              set: (XX, RX) => {
                XX.allowUpsideDown = RX
              }
            },
            metadata: nX
          }, kR, mR), (0, fX.j)(null, null, IX, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: XX => "useInputToRestoreState" in XX,
              get: XX => XX.useInputToRestoreState,
              set: (XX, RX) => {
                XX.useInputToRestoreState = RX
              }
            },
            metadata: nX
          }, vR, KR), (0, fX.j)(null, null, wX, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: XX => "restoreStateInterpolationFactor" in XX,
              get: XX => XX.restoreStateInterpolationFactor,
              set: (XX, RX) => {
                XX.restoreStateInterpolationFactor = RX
              }
            },
            metadata: nX
          }, qR, lR), nX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nX
          })
        })(), XX
      })(),
      lX = !1;
    lX || (lX = !0, iX.e.AddNodeConstructor("ArcRotateCamera", ((XX, RX) => () => new qX(XX, 0, 0, 1, AX.r.Zero(), RX))), (0, yX.f)("BABYLON.ArcRotateCamera", qX))
  },
  42212: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX.c
    });
    var fX = CX(42217);
    (0, fX.d)()
  },
  42217: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => cX,
      d: () => hX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(38547),
      AX = CX(38664),
      oX = CX(42222),
      iX = CX(42184),
      LX = CX(38593);
    let cX = (() => {
        var XX;
        let RX, CX, iX = oX.b,
          LX = [],
          cX = [],
          dX = [],
          hX = [];
        return XX = class extends iX {
          constructor(XX, RX, CX, aX) {
            super(XX, CX, aX), this.groundColor = (0, fX.k)(this, LX, new AX.b(0, 0, 0)), this.direction = ((0, fX.k)(this, cX), (0, fX.k)(this, dX, void 0)), (0, fX.k)(this, hX), this.direction = RX || nX.r.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(XX) {
            return this.direction = nX.r.Normalize(XX.subtract(nX.r.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(XX, RX) {
            const CX = nX.r.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", CX.x, CX.y, CX.z, 0, RX), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), RX), this
          }
          transferToNodeMaterialEffect(XX, RX) {
            const CX = nX.r.Normalize(this.direction);
            return XX.setFloat3(RX, CX.x, CX.y, CX.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = nX.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return oX.b.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(XX, RX) {
            XX["HEMILIGHT" + RX] = !0
          }
        }, (() => {
          const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(iX[Symbol.metadata] ?? null) : void 0;
          RX = [(0, aX.j)()], CX = [(0, aX.G)()], (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "groundColor" in XX,
              get: XX => XX.groundColor,
              set: (XX, RX) => {
                XX.groundColor = RX
              }
            },
            metadata: nX
          }, LX, cX), (0, fX.j)(null, null, CX, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: XX => "direction" in XX,
              get: XX => XX.direction,
              set: (XX, RX) => {
                XX.direction = RX
              }
            },
            metadata: nX
          }, dX, hX), nX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nX
          })
        })(), XX
      })(),
      dX = !1;

    function hX() {
      dX || (dX = !0, iX.e.AddNodeConstructor("Light_Type_3", ((XX, RX) => () => new cX(XX, nX.r.Zero(), RX))), (0, LX.f)("BABYLON.HemisphericLight", cX))
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);