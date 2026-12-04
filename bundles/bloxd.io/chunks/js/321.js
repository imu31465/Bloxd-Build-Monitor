export const id = 321;
export const ids = [321];
export const modules = {
  44453: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => OF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(40097),
      uF = IF(40071),
      iF = IF(40104),
      bF = IF(43675),
      oF = IF(43865),
      rF = IF(43623),
      GF = IF(43371),
      kF = IF(40076);
    class QF {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(FF) {
        this._zoomStopsAnimation = FF
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(FF) {
        this._idleRotationSpeed = FF
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(FF) {
        this._idleRotationWaitTime = FF
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(FF) {
        this._idleRotationSpinupTime = FF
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
      attach(FF) {
        this._attachedCamera = FF;
        const cF = this._attachedCamera.vN();
        this._onPrePointerObservableObserver = cF.onPrePointerObservable.add((FF => {
          FF.type !== rF.d.POINTERDOWN ? FF.type === rF.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = FF.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const FF = GF.e.Now;
          let cF = 0;
          null != this._lastFrameTime && (cF = FF - this._lastFrameTime), this._lastFrameTime = FF, this._applyUserInteraction();
          const IF = FF - this._lastInteractionTime - this._idleRotationWaitTime,
            KF = Math.max(Math.min(IF / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * KF, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (cF / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const FF = this._attachedCamera.vN();
        this._onPrePointerObservableObserver && FF.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(FF) {
        this._lastInteractionTime = FF ?? GF.e.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < kF.b
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let FF = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (FF = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? FF : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = GF.e.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    IF(44461);
    class YF {
      constructor() {
        this._easingMode = YF.EASINGMODE_EASEIN
      }
      setEasingMode(FF) {
        const cF = Math.min(Math.max(FF, 0), 2);
        this._easingMode = cF
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(FF) {
        throw new Error("You must implement this method")
      }
      ease(FF) {
        switch (this._easingMode) {
          case YF.EASINGMODE_EASEIN:
            return this.easeInCore(FF);
          case YF.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - FF)
        }
        return FF >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - FF))) + .5 : .5 * this.easeInCore(2 * FF)
      }
    }
    YF.EASINGMODE_EASEIN = 0, YF.EASINGMODE_EASEOUT = 1, YF.EASINGMODE_EASEINOUT = 2;
    var zF = IF(44468);
    class BF {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(FF) {
        if (this._autoTransitionRange === FF) return;
        this._autoTransitionRange = FF;
        const cF = this._attachedCamera;
        cF && (FF ? this._onMeshTargetChangedObserver = cF.onMeshTargetChangedObservable.add((FF => {
          if (FF && (FF.computeWorldMatrix(!0), FF.iW)) {
            const cF = FF.iW().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * cF, this.upperRadiusTransitionRange = .05 * cF
          }
        })) : this._onMeshTargetChangedObserver && cF.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(FF) {
        this._attachedCamera = FF, this._onAfterCheckInputsObserver = FF.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(FF) {
        return !!this._attachedCamera && (this._attachedCamera.radius === FF && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(FF) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (BF.EasingFunction.setEasingMode(BF.EasingMode), this._radiusBounceTransition = zF.d.CreateAnimation("radius", zF.d.ANIMATIONTYPE_FLOAT, 60, BF.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const cF = zF.d.TransitionTo("radius", this._attachedCamera.radius + FF, this._attachedCamera, this._attachedCamera.vN(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        cF && this._animatables.push(cF)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    BF.EasingFunction = new class extends YF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = FF
      }
      easeInCore(FF) {
        const cF = Math.max(0, this.amplitude);
        return Math.pow(FF, 3) - FF * cF * Math.sin(3.141592653589793 * FF)
      }
    }(.3), BF.EasingMode = YF.EASINGMODE_EASEOUT;
    class JF {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new AF.c, this._mode = JF.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(FF) {
        this._mode = FF
      }
      get mode() {
        return this._mode
      }
      set radiusScale(FF) {
        this._radiusScale = FF
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(FF) {
        this._positionScale = FF
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(FF) {
        this._defaultElevation = FF
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(FF) {
        this._elevationReturnTime = FF
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(FF) {
        this._elevationReturnWaitTime = FF
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(FF) {
        this._zoomStopsAnimation = FF
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(FF) {
        this._framingTime = FF
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(FF) {
        this._attachedCamera = FF;
        const cF = this._attachedCamera.vN();
        JF.EasingFunction.setEasingMode(JF.EasingMode), this._onPrePointerObservableObserver = cF.onPrePointerObservable.add((FF => {
          FF.type !== rF.d.POINTERDOWN ? FF.type === rF.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = FF.onMeshTargetChangedObservable.add((FF => {
          FF && FF.iW && this.zoomOnMesh(FF, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = FF.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const FF = this._attachedCamera.vN();
        this._onPrePointerObservableObserver && FF.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        FF.computeWorldMatrix(!0);
        const KF = FF.iW().boundingBox;
        this.zoomOnBoundingInfo(KF.minimumWorld, KF.maximumWorld, cF, IF)
      }
      zoomOnMeshHierarchy(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        FF.computeWorldMatrix(!0);
        const KF = FF.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(KF.min, KF.max, cF, IF)
      }
      zoomOnMeshesHierarchy(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const KF = new uF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          sF = new uF.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let AF = 0; AF < FF.length; AF++) {
          const cF = FF[AF].getHierarchyBoundingVectors(!0);
          uF.o.CheckExtends(cF.min, KF, sF), uF.o.CheckExtends(cF.max, KF, sF)
        }
        this.zoomOnBoundingInfo(KF, sF, cF, IF)
      }
      zoomOnBoundingInfo(FF, cF) {
        let IF, KF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const AF = FF.y,
          iF = AF + (cF.y - AF) * this._positionScale,
          bF = cF.subtract(FF).scale(.5);
        if (!isFinite(iF)) return !1;
        if (KF) IF = new uF.o(0, iF, 0);
        else {
          const cF = FF.add(bF);
          IF = new uF.o(cF.x, iF, cF.z)
        }
        this._vectorTransition || (this._vectorTransition = zF.d.CreateAnimation("target", zF.d.ANIMATIONTYPE_VECTOR3, 60, JF.EasingFunction)), this._betaIsAnimating = !0;
        let oF = zF.d.TransitionTo("target", IF, this._attachedCamera, this._attachedCamera.vN(), 60, this._vectorTransition, this._framingTime);
        oF && this._animatables.push(oF);
        let rF = 0;
        if (this._mode === JF.FitFrustumSidesMode) {
          const IF = this._calculateLowerRadiusFromModelBoundingSphere(FF, cF);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = bF.length() + this._attachedCamera.minZ), rF = IF
        } else this._mode === JF.IgnoreBoundsSizeMode && (rF = this._calculateLowerRadiusFromModelBoundingSphere(FF, cF), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const IF = cF.subtract(FF).length();
          this._attachedCamera.panningSensibility = 5e3 / IF, this._attachedCamera.wheelPrecision = 100 / rF
        }
        return this._radiusTransition || (this._radiusTransition = zF.d.CreateAnimation("radius", zF.d.ANIMATIONTYPE_FLOAT, 60, JF.EasingFunction)), oF = zF.d.TransitionTo("radius", rF, this._attachedCamera, this._attachedCamera.vN(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), sF && sF(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), oF && this._animatables.push(oF), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(FF, cF) {
        const IF = this._attachedCamera;
        if (!IF) return 0;
        let KF = IF._calculateLowerRadiusFromModelBoundingSphere(FF, cF, this._radiusScale);
        return IF.lowerRadiusLimit && this._mode === JF.IgnoreBoundsSizeMode && (KF = KF < IF.lowerRadiusLimit ? IF.lowerRadiusLimit : KF), IF.upperRadiusLimit && (KF = KF > IF.upperRadiusLimit ? IF.upperRadiusLimit : KF), KF
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const FF = GF.e.Now - this._lastInteractionTime,
          cF = .5 * Math.PI - this._defaultElevation,
          IF = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > IF && FF >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = zF.d.CreateAnimation("beta", zF.d.ANIMATIONTYPE_FLOAT, 60, JF.EasingFunction));
          const FF = zF.d.TransitionTo("beta", cF, this._attachedCamera, this._attachedCamera.vN(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          FF && this._animatables.push(FF)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = GF.e.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    JF.EasingFunction = new class extends YF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = FF
      }
      easeInCore(FF) {
        return this.exponent <= 0 ? FF : (Math.exp(this.exponent * FF) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, JF.EasingMode = YF.EASINGMODE_EASEINOUT, JF.IgnoreBoundsSizeMode = 0, JF.FitFrustumSidesMode = 1;
    var SF = IF(43672),
      VF = IF(43663),
      tF = IF(43700),
      RF = IF(43558);
    let pF = (() => {
        var FF;
        let cF, IF = [],
          AF = [];
        return FF = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, KF.h)(this, IF, [0, 1, 2]), this._pointerInput = (0, KF.h)(this, AF)
          }
          attachControl(FF) {
            FF = RF.l.BackCompatCameraNoPreventDefault(arguments);
            const cF = this.camera.gY(),
              IF = cF.getInputElement();
            let KF = 0,
              sF = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = AF => {
              const uF = AF.event,
                iF = "touch" === uF.pointerType;
              if (AF.type !== rF.d.POINTERMOVE && -1 === this.buttons.indexOf(uF.button)) return;
              const bF = uF.target;
              if (this._altKey = uF.altKey, this._ctrlKey = uF.ctrlKey, this._metaKey = uF.metaKey, this._shiftKey = uF.shiftKey, this._buttonsPressed = uF.buttons, cF.isPointerLock) {
                const FF = uF.movementX,
                  cF = uF.movementY;
                this.onTouch(null, FF, cF), this._pointA = null, this._pointB = null
              } else {
                if (AF.type !== rF.d.POINTERDOWN && AF.type !== rF.d.POINTERDOUBLETAP && iF && this._pointA?.pointerId !== uF.pointerId && this._pointB?.pointerId !== uF.pointerId) return;
                if (AF.type !== rF.d.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !iF)
                  if (AF.type === rF.d.POINTERDOUBLETAP) this.onDoubleTap(uF.pointerType, uF);
                  else if (AF.type !== rF.d.POINTERUP || this._currentMousePointerIdDown !== uF.pointerId && !iF) {
                  if (AF.type === rF.d.POINTERMOVE)
                    if (FF || uF.preventDefault(), this._pointA && null === this._pointB) {
                      const FF = uF.clientX - this._pointA.x,
                        cF = uF.clientY - this._pointA.y;
                      this._pointA.x = uF.clientX, this._pointA.y = uF.clientY, this.onTouch(this._pointA, FF, cF)
                    } else if (this._pointA && this._pointB) {
                    const FF = this._pointA.pointerId === uF.pointerId ? this._pointA : this._pointB;
                    FF.x = uF.clientX, FF.y = uF.clientY;
                    const cF = this._pointA.x - this._pointB.x,
                      IF = this._pointA.y - this._pointB.y,
                      iF = cF * cF + IF * IF,
                      bF = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: uF.pointerId,
                        type: AF.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, KF, iF, sF, bF), sF = bF, KF = iF
                  }
                } else {
                  try {
                    bF?.releasePointerCapture(uF.pointerId)
                  } catch (oF) {}
                  iF || (this._pointB = null), cF._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == uF.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == uF.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== KF || sF) && (this.onMultiTouch(this._pointA, this._pointB, KF, 0, sF, null), KF = 0, sF = null), this._currentMousePointerIdDown = -1, this.onButtonUp(uF), FF || uF.preventDefault()
                } else {
                  try {
                    bF?.setPointerCapture(uF.pointerId)
                  } catch (oF) {}
                  if (null === this._pointA) this._pointA = {
                    x: uF.clientX,
                    y: uF.clientY,
                    pointerId: uF.pointerId,
                    type: uF.pointerType,
                    button: uF.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: uF.clientX,
                      y: uF.clientY,
                      pointerId: uF.pointerId,
                      type: uF.pointerType,
                      button: uF.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || iF || (this._currentMousePointerIdDown = uF.pointerId), this.onButtonDown(uF), FF || (uF.preventDefault(), IF && IF.focus())
                }
              }
            }, this._observer = this.camera.vN()._inputManager._addCameraPointerObserver(this._pointerInput, rF.d.POINTERDOWN | rF.d.POINTERUP | rF.d.POINTERMOVE | rF.d.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, KF = 0, sF = null, this.onLostFocus()
            }, this._contextMenuBind = FF => this.onContextMenu(FF), IF && IF.addEventListener("contextmenu", this._contextMenuBind, !1);
            const AF = this.camera.vN().gY().getHostWindow();
            AF && RF.l.RegisterTopRootEvents(AF, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const FF = this.camera.vN().gY().getHostWindow();
              FF && RF.l.UnregisterTopRootEvents(FF, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.vN()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const FF = this.camera.vN().gY().getInputElement();
                FF && FF.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(FF, cF) {}
          onTouch(FF, cF, IF) {}
          onMultiTouch(FF, cF, IF, KF, sF, AF) {}
          onContextMenu(FF) {
            FF.preventDefault()
          }
          onButtonDown(FF) {}
          onButtonUp(FF) {}
          onLostFocus() {}
        }, (() => {
          const uF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          cF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: FF => "buttons" in FF,
              get: FF => FF.buttons,
              set: (FF, cF) => {
                FF.buttons = cF
              }
            },
            metadata: uF
          }, IF, AF), uF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: uF
          })
        })(), FF
      })(),
      fF = (() => {
        var FF;
        let cF, IF, AF, uF = pF,
          iF = [],
          bF = [],
          oF = [],
          rF = [],
          GF = [],
          kF = [];
        return FF = class extends uF {
          constructor() {
            super(...arguments), this.pinchZoom = (0, KF.h)(this, iF, !0), this.multiTouchPanning = ((0, KF.h)(this, bF), (0, KF.h)(this, oF, !0)), this.multiTouchPanAndZoom = ((0, KF.h)(this, rF), (0, KF.h)(this, GF, !0)), this._isPinching = ((0, KF.h)(this, kF), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(FF, cF) {}
          _computeMultiTouchPanning(FF, cF) {}
          onMultiTouch(FF, cF, IF, KF, sF, AF) {
            0 === IF && null === sF || 0 === KF && null === AF || (this.multiTouchPanAndZoom ? (this._computePinchZoom(IF, KF), this._computeMultiTouchPanning(sF, AF)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(IF, KF), this._isPinching = !0) : this._computeMultiTouchPanning(sF, AF)) : this.multiTouchPanning ? this._computeMultiTouchPanning(sF, AF) : this.pinchZoom && this._computePinchZoom(IF, KF))
          }
          onButtonUp(FF) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const QF = "function" === typeof Symbol && Symbol.metadata ? Object.create(uF[Symbol.metadata] ?? null) : void 0;
          cF = [(0, sF.K)()], IF = [(0, sF.K)()], AF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: FF => "pinchZoom" in FF,
              get: FF => FF.pinchZoom,
              set: (FF, cF) => {
                FF.pinchZoom = cF
              }
            },
            metadata: QF
          }, iF, bF), (0, KF.f)(null, null, IF, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: FF => "multiTouchPanning" in FF,
              get: FF => FF.multiTouchPanning,
              set: (FF, cF) => {
                FF.multiTouchPanning = cF
              }
            },
            metadata: QF
          }, oF, rF), (0, KF.f)(null, null, AF, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: FF => "multiTouchPanAndZoom" in FF,
              get: FF => FF.multiTouchPanAndZoom,
              set: (FF, cF) => {
                FF.multiTouchPanAndZoom = cF
              }
            },
            metadata: QF
          }, GF, kF), QF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QF
          })
        })(), FF
      })(),
      MF = (() => {
        var FF;
        let cF, IF, AF, uF, iF, bF, oF, rF = fF,
          GF = [],
          kF = [],
          QF = [],
          YF = [],
          zF = [],
          BF = [],
          JF = [],
          SF = [],
          VF = [],
          tF = [],
          RF = [],
          pF = [],
          MF = [],
          eF = [];
        return FF = class extends rF {
          constructor() {
            super(...arguments), this.buttons = (0, KF.h)(this, GF, [0, 1, 2]), this.angularSensibilityX = ((0, KF.h)(this, kF), (0, KF.h)(this, QF, 1e3)), this.angularSensibilityY = ((0, KF.h)(this, YF), (0, KF.h)(this, zF, 1e3)), this.pinchPrecision = ((0, KF.h)(this, BF), (0, KF.h)(this, JF, 12)), this.pinchDeltaPercentage = ((0, KF.h)(this, SF), (0, KF.h)(this, VF, 0)), this.useNaturalPinchZoom = ((0, KF.h)(this, tF), (0, KF.h)(this, RF, !1)), this.panningSensibility = ((0, KF.h)(this, pF), (0, KF.h)(this, MF, 1e3)), this.pinchInwards = ((0, KF.h)(this, eF), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(FF, cF) {
            if (FF && cF) {
              const IF = cF.x - FF.x,
                KF = cF.y - FF.y,
                sF = this.camera.movement.input.getEntry("pointer", "pan"),
                AF = sF?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== AF && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -IF * AF, this.camera.movement.panAccumulatedPixels.y += KF * AF)
            }
          }
          _computePinchZoom(cF, IF) {
            const KF = this.camera.radius || FF.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = KF * Math.sqrt(cF) / Math.sqrt(IF);
            else if (this.pinchDeltaPercentage) {
              const FF = .001 * (IF - cF) * KF * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += FF
            } else {
              const FF = (IF - cF) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += FF
            }
          }
          onTouch(FF, cF, IF) {
            const KF = this._activeEntry ?? (this.camera.gY().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (KF)
              if ("pan" === KF.interaction) {
                const FF = KF.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== FF && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -cF * FF, this.camera.movement.panAccumulatedPixels.y += IF * FF)
              } else if ("rotate" === KF.interaction) {
              const FF = KF.JFF ?? KF.sensitivity ?? 1 / this.angularSensibilityX,
                sF = KF.SFF ?? KF.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -cF * FF, this.camera.movement.rotationAccumulatedPixels.y += -IF * sF
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(FF, cF, IF, KF, sF, AF) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(KF) - Math.sqrt(IF)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(FF, cF, IF, KF, sF, AF)
          }
          onButtonDown(FF) {
            this._pointerConditions.button = FF.button, this._pointerModifiers.ctrl = FF.ctrlKey, this._pointerModifiers.alt = FF.altKey, this._pointerModifiers.shift = FF.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(FF)
          }
          onButtonUp(FF) {
            this._activeEntry = null, super.onButtonUp(FF)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const fF = "function" === typeof Symbol && Symbol.metadata ? Object.create(rF[Symbol.metadata] ?? null) : void 0;
          cF = [(0, sF.K)()], IF = [(0, sF.K)()], AF = [(0, sF.K)()], uF = [(0, sF.K)()], iF = [(0, sF.K)()], bF = [(0, sF.K)()], oF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: FF => "buttons" in FF,
              get: FF => FF.buttons,
              set: (FF, cF) => {
                FF.buttons = cF
              }
            },
            metadata: fF
          }, GF, kF), (0, KF.f)(null, null, IF, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: FF => "angularSensibilityX" in FF,
              get: FF => FF.angularSensibilityX,
              set: (FF, cF) => {
                FF.angularSensibilityX = cF
              }
            },
            metadata: fF
          }, QF, YF), (0, KF.f)(null, null, AF, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: FF => "angularSensibilityY" in FF,
              get: FF => FF.angularSensibilityY,
              set: (FF, cF) => {
                FF.angularSensibilityY = cF
              }
            },
            metadata: fF
          }, zF, BF), (0, KF.f)(null, null, uF, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: FF => "pinchPrecision" in FF,
              get: FF => FF.pinchPrecision,
              set: (FF, cF) => {
                FF.pinchPrecision = cF
              }
            },
            metadata: fF
          }, JF, SF), (0, KF.f)(null, null, iF, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: FF => "pinchDeltaPercentage" in FF,
              get: FF => FF.pinchDeltaPercentage,
              set: (FF, cF) => {
                FF.pinchDeltaPercentage = cF
              }
            },
            metadata: fF
          }, VF, tF), (0, KF.f)(null, null, bF, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: FF => "useNaturalPinchZoom" in FF,
              get: FF => FF.useNaturalPinchZoom,
              set: (FF, cF) => {
                FF.useNaturalPinchZoom = cF
              }
            },
            metadata: fF
          }, RF, pF), (0, KF.f)(null, null, oF, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: FF => "panningSensibility" in FF,
              get: FF => FF.panningSensibility,
              set: (FF, cF) => {
                FF.panningSensibility = cF
              }
            },
            metadata: fF
          }, MF, eF), fF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fF
          })
        })(), FF.MinimumRadiusForPinch = .001, FF
      })();
    tF.d.ArcRotateCameraPointersInput = MF;
    var eF = IF(43628);
    let DF = (() => {
      var FF;
      let cF, IF, AF, iF, bF, oF, rF, GF, kF, QF, YF, zF = [],
        BF = [],
        JF = [],
        SF = [],
        VF = [],
        tF = [],
        pF = [],
        fF = [],
        MF = [],
        DF = [],
        LF = [],
        CF = [],
        xF = [],
        aF = [],
        qF = [],
        PF = [],
        TF = [],
        dF = [],
        XF = [],
        yF = [],
        lF = [];
      return FF = class {
        constructor() {
          this.camera = (0, KF.h)(this, zF), this.keysUp = (0, KF.h)(this, BF, [38]), this.keysDown = ((0, KF.h)(this, JF), (0, KF.h)(this, SF, [40])), this.keysLeft = ((0, KF.h)(this, VF), (0, KF.h)(this, tF, [37])), this.keysRight = ((0, KF.h)(this, pF), (0, KF.h)(this, fF, [39])), this.keysReset = ((0, KF.h)(this, MF), (0, KF.h)(this, DF, [220])), this.keysZoomIn = ((0, KF.h)(this, LF), (0, KF.h)(this, CF, [187, 107])), this.keysZoomOut = ((0, KF.h)(this, xF), (0, KF.h)(this, aF, [189, 109])), this.panningSensibility = ((0, KF.h)(this, qF), (0, KF.h)(this, PF, 50)), this.zoomingSensibility = ((0, KF.h)(this, TF), (0, KF.h)(this, dF, 25)), this.angularSpeed = ((0, KF.h)(this, XF), (0, KF.h)(this, yF, .01)), this._useAltToZoom = ((0, KF.h)(this, lF), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new uF.n, this._panDirection = new uF.n
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(FF) {
          this._useAltToZoom = FF, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const FF = this.camera.movement.input,
            cF = FF.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && cF ? FF.inputMap.splice(FF.inputMap.indexOf(cF), 1) : this._useAltToZoom && !cF && FF.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(FF) {
          FF = RF.l.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.vN(), this._engine = this._scene.gY(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((cF => {
            const IF = cF.event;
            if (!IF.metaKey)
              if (cF.type === eF.d.KEYDOWN) {
                if (this._ctrlPressed = IF.ctrlKey, this._altPressed = IF.altKey, -1 !== this.keysUp.indexOf(IF.keyCode) || -1 !== this.keysDown.indexOf(IF.keyCode) || -1 !== this.keysLeft.indexOf(IF.keyCode) || -1 !== this.keysRight.indexOf(IF.keyCode) || -1 !== this.keysReset.indexOf(IF.keyCode) || -1 !== this.keysZoomIn.indexOf(IF.keyCode) || -1 !== this.keysZoomOut.indexOf(IF.keyCode)) {
                  -1 === this._keys.indexOf(IF.keyCode) && this._keys.push(IF.keyCode), IF.preventDefault && (FF || IF.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(IF.keyCode) || -1 !== this.keysDown.indexOf(IF.keyCode) || -1 !== this.keysLeft.indexOf(IF.keyCode) || -1 !== this.keysRight.indexOf(IF.keyCode) || -1 !== this.keysReset.indexOf(IF.keyCode) || -1 !== this.keysZoomIn.indexOf(IF.keyCode) || -1 !== this.keysZoomOut.indexOf(IF.keyCode)) {
              const cF = this._keys.indexOf(IF.keyCode);
              cF >= 0 && this._keys.splice(cF, 1), IF.preventDefault && (FF || IF.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const FF = this.camera,
              cF = FF.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const IF = this._rotateDirection.set(0, 0),
              KF = this._panDirection.set(0, 0);
            let sF = 0,
              AF = 0;
            for (let uF = 0; uF < this._keys.length; uF++) {
              const iF = this._keys[uF];
              if (this._keyboardConditions.key = iF, -1 === this.keysReset.indexOf(iF)) {
                const FF = cF.resolveInteraction("keyboard", this._keyboardConditions);
                if (FF)
                  if ("pan" === FF.interaction) AF = Math.max(AF, FF.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(iF) ? KF.x -= 1 : -1 !== this.keysRight.indexOf(iF) ? KF.x += 1 : -1 !== this.keysUp.indexOf(iF) ? KF.y += 1 : -1 !== this.keysDown.indexOf(iF) && (KF.y -= 1);
                  else if ("zoom" === FF.interaction) {
                  const IF = FF.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(iF) || -1 !== this.keysZoomIn.indexOf(iF) ? cF.handlers.zoom(IF) : -1 === this.keysDown.indexOf(iF) && -1 === this.keysZoomOut.indexOf(iF) || cF.handlers.zoom(-IF)
                } else "rotate" === FF.interaction && (sF = Math.max(sF, FF.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(iF) ? IF.x -= 1 : -1 !== this.keysRight.indexOf(iF) ? IF.x += 1 : -1 !== this.keysUp.indexOf(iF) ? IF.y -= 1 : -1 !== this.keysDown.indexOf(iF) && (IF.y += 1))
              } - 1 !== this.keysReset.indexOf(iF) && FF.useInputToRestoreState && FF.restoreState()
            }
            0 === IF.x && 0 === IF.y || (IF.normalize().scaleInPlace(sF), cF.handlers.rotate(IF.x, IF.y)), 0 === KF.x && 0 === KF.y || (KF.normalize().scaleInPlace(AF), cF.handlers.pan(KF.x, KF.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const uF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [(0, sF.K)()], IF = [(0, sF.K)()], AF = [(0, sF.K)()], iF = [(0, sF.K)()], bF = [(0, sF.K)()], oF = [(0, sF.K)()], rF = [(0, sF.K)()], GF = [(0, sF.K)()], kF = [(0, sF.K)()], QF = [(0, sF.K)()], YF = [(0, sF.K)()], (0, KF.f)(FF, null, YF, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAltToZoom" in FF,
            get: FF => FF.useAltToZoom
          },
          metadata: uF
        }, null, zF), (0, KF.f)(null, null, cF, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysUp" in FF,
            get: FF => FF.keysUp,
            set: (FF, cF) => {
              FF.keysUp = cF
            }
          },
          metadata: uF
        }, BF, JF), (0, KF.f)(null, null, IF, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysDown" in FF,
            get: FF => FF.keysDown,
            set: (FF, cF) => {
              FF.keysDown = cF
            }
          },
          metadata: uF
        }, SF, VF), (0, KF.f)(null, null, AF, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysLeft" in FF,
            get: FF => FF.keysLeft,
            set: (FF, cF) => {
              FF.keysLeft = cF
            }
          },
          metadata: uF
        }, tF, pF), (0, KF.f)(null, null, iF, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysRight" in FF,
            get: FF => FF.keysRight,
            set: (FF, cF) => {
              FF.keysRight = cF
            }
          },
          metadata: uF
        }, fF, MF), (0, KF.f)(null, null, bF, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysReset" in FF,
            get: FF => FF.keysReset,
            set: (FF, cF) => {
              FF.keysReset = cF
            }
          },
          metadata: uF
        }, DF, LF), (0, KF.f)(null, null, oF, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysZoomIn" in FF,
            get: FF => FF.keysZoomIn,
            set: (FF, cF) => {
              FF.keysZoomIn = cF
            }
          },
          metadata: uF
        }, CF, xF), (0, KF.f)(null, null, rF, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysZoomOut" in FF,
            get: FF => FF.keysZoomOut,
            set: (FF, cF) => {
              FF.keysZoomOut = cF
            }
          },
          metadata: uF
        }, aF, qF), (0, KF.f)(null, null, GF, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: FF => "panningSensibility" in FF,
            get: FF => FF.panningSensibility,
            set: (FF, cF) => {
              FF.panningSensibility = cF
            }
          },
          metadata: uF
        }, PF, TF), (0, KF.f)(null, null, kF, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: FF => "zoomingSensibility" in FF,
            get: FF => FF.zoomingSensibility,
            set: (FF, cF) => {
              FF.zoomingSensibility = cF
            }
          },
          metadata: uF
        }, dF, XF), (0, KF.f)(null, null, QF, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: FF => "angularSpeed" in FF,
            get: FF => FF.angularSpeed,
            set: (FF, cF) => {
              FF.angularSpeed = cF
            }
          },
          metadata: uF
        }, yF, lF), uF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uF
        })
      })(), FF
    })();
    tF.d.ArcRotateCameraKeyboardMoveInput = DF;
    var LF = IF(40762),
      CF = IF(43637);
    let xF = (() => {
      var FF;
      let cF, IF, AF, bF = [],
        oF = [],
        GF = [],
        QF = [],
        YF = [],
        zF = [];
      return FF = class {
        constructor() {
          this.wheelPrecision = (0, KF.h)(this, bF, 3), this.zoomToMouseLocation = ((0, KF.h)(this, oF), (0, KF.h)(this, GF, !1)), this.wheelDeltaPercentage = ((0, KF.h)(this, QF), (0, KF.h)(this, YF, 0)), this.customComputeDeltaFromMouseWheel = ((0, KF.h)(this, zF), null), this._viewOffset = new uF.o(0, 0, 0), this._globalOffset = new uF.o(0, 0, 0), this._inertialPanning = uF.o.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(FF, cF) {
          let IF;
          const KF = .01 * FF * this.wheelDeltaPercentage * cF;
          return IF = FF > 0 ? KF / (1 + this.wheelDeltaPercentage) : KF * (1 + this.wheelDeltaPercentage), IF
        }
        attachControl(FF) {
          FF = RF.l.BackCompatCameraNoPreventDefault(arguments), this._wheel = cF => {
            if (cF.type !== rF.d.POINTERWHEEL) return;
            const IF = cF.event;
            let KF;
            const sF = IF.deltaMode === CF.e.DOM_DELTA_LINE ? 40 : 1,
              AF = -IF.deltaY * sF;
            if (this.customComputeDeltaFromMouseWheel) KF = this.customComputeDeltaFromMouseWheel(AF, this, IF);
            else if (this.wheelDeltaPercentage) {
              if (KF = this._computeDeltaFromMouseWheelLegacyEvent(AF, this.camera.radius), KF > 0) {
                const FF = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let cF = this.camera.radius,
                  IF = FF + KF;
                for (let KF = 0; KF < 20 && !(cF <= IF) && !(Math.abs(IF * this.camera.inertia) < .001); KF++) cF -= IF, IF *= this.camera.inertia;
                cF = (0, iF.Clamp)(cF, 0, Number.MAX_VALUE), KF = this._computeDeltaFromMouseWheelLegacyEvent(AF, cF)
              }
            } else {
              const FF = this.camera.movement.input.getEntry("wheel", "zoom");
              KF = AF * (FF?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            KF && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(KF)) : this.camera.movement.zoomAccumulatedPixels += KF), IF.preventDefault && (FF || IF.preventDefault())
          }, this._observer = this.camera.vN()._inputManager._addCameraPointerObserver(this._wheel, rF.d.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.RIF(0)
        }
        detachControl() {
          this._observer && (this.camera.vN()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const FF = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(FF.inertialAlphaOffset) + Math.abs(FF.inertialBetaOffset) + Math.abs(FF.inertialRadiusOffset)) {
            this._updateHitPlane(), FF.target.addInPlace(this._inertialPanning), FF.radius -= this._zoomToMouseRadiusOffset;
            const cF = FF.movement.getFrameIndependentDecay(FF.inertia);
            this._inertialPanning.scaleInPlace(cF), this._zoomToMouseRadiusOffset *= cF, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < kF.b && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const FF = this.camera,
            cF = FF.target.subtract(FF.position);
          this._hitPlane = LF.d.FromPositionAndNormal(FF.target, cF)
        }
        _getPosition() {
          const FF = this.camera,
            cF = FF.vN(),
            IF = cF.createPickingRay(cF.pointerX, cF.pointerY, uF.e.Identity(), FF, !1);
          0 === FF.targetScreenOffset.x && 0 === FF.targetScreenOffset.y || (this._viewOffset.set(FF.targetScreenOffset.x, FF.targetScreenOffset.y, 0), FF.getViewMatrix().invertToRef(FF._cameraTransformMatrix), this._globalOffset = uF.o.TransformNormal(this._viewOffset, FF._cameraTransformMatrix), IF.origin.addInPlace(this._globalOffset));
          let KF = 0;
          return this._hitPlane && (KF = IF.intersectsPlane(this._hitPlane) ?? 0), IF.origin.addInPlace(IF.direction.scaleInPlace(KF))
        }
        _zoomToMouse(FF) {
          const cF = this.camera,
            IF = 1 - cF.inertia,
            KF = cF.movement.getFrameIndependentInputScale(cF.inertia);
          if (cF.lowerRadiusLimit) {
            const sF = cF.lowerRadiusLimit ?? 0;
            cF.radius - (this._zoomToMouseRadiusOffset + FF * KF) / IF < sF && (FF = ((cF.radius - sF) * IF - this._zoomToMouseRadiusOffset) / KF)
          }
          if (cF.upperRadiusLimit) {
            const sF = cF.upperRadiusLimit ?? 0;
            cF.radius - (this._zoomToMouseRadiusOffset + FF * KF) / IF > sF && (FF = ((cF.radius - sF) * IF - this._zoomToMouseRadiusOffset) / KF)
          }
          const sF = FF / IF / cF.radius,
            AF = this._getPosition(),
            iF = uF.l.vY[6];
          AF.subtractToRef(cF.target, iF), iF.scaleInPlace(sF), iF.scaleInPlace(IF), iF.scaleInPlace(KF), this._inertialPanning.addInPlace(iF), this._zoomToMouseRadiusOffset += FF * KF
        }
        _zeroIfClose(FF) {
          Math.abs(FF.x) < kF.b && (FF.x = 0), Math.abs(FF.y) < kF.b && (FF.y = 0), Math.abs(FF.z) < kF.b && (FF.z = 0)
        }
      }, (() => {
        const uF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [(0, sF.K)()], IF = [(0, sF.K)()], AF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelPrecision" in FF,
            get: FF => FF.wheelPrecision,
            set: (FF, cF) => {
              FF.wheelPrecision = cF
            }
          },
          metadata: uF
        }, bF, oF), (0, KF.f)(null, null, IF, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: FF => "zoomToMouseLocation" in FF,
            get: FF => FF.zoomToMouseLocation,
            set: (FF, cF) => {
              FF.zoomToMouseLocation = cF
            }
          },
          metadata: uF
        }, GF, QF), (0, KF.f)(null, null, AF, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelDeltaPercentage" in FF,
            get: FF => FF.wheelDeltaPercentage,
            set: (FF, cF) => {
              FF.wheelDeltaPercentage = cF
            }
          },
          metadata: uF
        }, YF, zF), uF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uF
        })
      })(), FF
    })();
    tF.d.ArcRotateCameraMouseWheelInput = xF;
    var aF, qF, PF = IF(43351);
    class TF extends tF.f {
      constructor(FF) {
        super(FF)
      }
      addMouseWheel() {
        return this.add(new xF), this
      }
      addPointers() {
        return this.add(new MF), this
      }
      addKeyboard() {
        return this.add(new DF), this
      }
    }(aF = TF.prototype).addVRDeviceOrientation ?? (aF.addVRDeviceOrientation = (0, PF.h)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (qF = TF.prototype).addGamepad ?? (qF.addGamepad = (0, PF.h)("ArcRotateCameraInputsManager", "addGamepad"));
    var dF = IF(40111),
      XF = IF(43686),
      yF = IF(43691);
    class lF extends XF.d {
      constructor(FF, cF, IF) {
        super(FF, cF, IF), this.input = new yF.c({
          pan: (FF, cF) => {
            this.panAccumulatedPixels.x += FF, this.panAccumulatedPixels.y += cF
          },
          rotate: (FF, cF) => {
            this.rotationAccumulatedPixels.x += FF, this.rotationAccumulatedPixels.y += cF
          },
          zoom: FF => {
            this.zoomAccumulatedPixels += FF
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

    function HF(FF, cF) {
      return isNaN(FF) ? cF : FF
    }
    let OF = (() => {
        var FF;
        let cF, IF, bF, rF, GF, YF, zF, tF, pF, fF, MF, eF, DF, LF, CF, xF, aF, qF, PF, dF, XF, yF, OF, UF, hF, mF, nF, ZF, jF = VF.e,
          NF = [],
          wF = [],
          EF = [],
          gF = [],
          WF = [],
          vF = [],
          Fc = [],
          cc = [],
          Ic = [],
          Kc = [],
          sc = [],
          Ac = [],
          uc = [],
          ic = [],
          bc = [],
          oc = [],
          rc = [],
          Gc = [],
          kc = [],
          Qc = [],
          Yc = [],
          zc = [],
          Bc = [],
          Jc = [],
          Sc = [],
          Vc = [],
          tc = [],
          Rc = [],
          pc = [],
          fc = [],
          Mc = [],
          ec = [],
          Dc = [],
          Lc = [],
          Cc = [],
          xc = [],
          ac = [],
          qc = [],
          Pc = [],
          Tc = [],
          dc = [],
          Xc = [],
          yc = [],
          lc = [],
          Hc = [],
          Oc = [],
          Uc = [];
        return FF = class extends jF {
          get target() {
            return this.nG
          }
          set target(FF) {
            this.setTarget(FF)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(FF) {
            FF && this.setTarget(FF)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(FF) {
            this.setPosition(FF)
          }
          set upVector(FF) {
            this._upToYMatrix || (this._yToUpMatrix = new uF.e, this._upToYMatrix = new uF.e, this._upVector = uF.o.Zero()), FF.normalize(), this._upVector.vy(FF), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            uF.e.RotationAlignToRef(uF.o.UpReadOnly, this._upVector, this._yToUpMatrix), uF.e.RotationAlignToRef(this._upVector, uF.o.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const FF = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(FF) < this._rotationEpsilon ? 0 : FF
          }
          set inertialAlphaOffset(FF) {
            this._inertialAlphaOffset = FF, 0 === FF && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const FF = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(FF) < this._rotationEpsilon ? 0 : FF
          }
          set inertialBetaOffset(FF) {
            this._inertialBetaOffset = FF, 0 === FF && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const FF = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(FF) < this._rotationEpsilon ? 0 : FF
          }
          set inertialRadiusOffset(FF) {
            this._inertialRadiusOffset = FF, 0 === FF && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(FF) {
            this._panningInertia = FF, this.movement && (this.movement.panInertia = FF)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(FF) {
            this._inertia = FF, this.movement && (this.movement.rotationInertia = FF, this.movement.zoomInertia = FF)
          }
          get angularSensibilityX() {
            const FF = this.inputs.attached.pointers;
            return FF ? FF.angularSensibilityX : 0
          }
          set angularSensibilityX(FF) {
            const cF = this.inputs.attached.pointers;
            cF && (cF.angularSensibilityX = FF)
          }
          get angularSensibilityY() {
            const FF = this.inputs.attached.pointers;
            return FF ? FF.angularSensibilityY : 0
          }
          set angularSensibilityY(FF) {
            const cF = this.inputs.attached.pointers;
            cF && (cF.angularSensibilityY = FF)
          }
          get pinchPrecision() {
            const FF = this.inputs.attached.pointers;
            return FF ? FF.pinchPrecision : 0
          }
          set pinchPrecision(FF) {
            const cF = this.inputs.attached.pointers;
            cF && (cF.pinchPrecision = FF)
          }
          get pinchDeltaPercentage() {
            const FF = this.inputs.attached.pointers;
            return FF ? FF.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(FF) {
            const cF = this.inputs.attached.pointers;
            cF && (cF.pinchDeltaPercentage = FF)
          }
          get useNaturalPinchZoom() {
            const FF = this.inputs.attached.pointers;
            return !!FF && FF.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(FF) {
            const cF = this.inputs.attached.pointers;
            cF && (cF.useNaturalPinchZoom = FF)
          }
          get panningSensibility() {
            const FF = this.inputs.attached.pointers;
            return FF ? FF.panningSensibility : 0
          }
          set panningSensibility(FF) {
            const cF = this.inputs.attached.pointers;
            cF && (cF.panningSensibility = FF)
          }
          get keysUp() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysUp : []
          }
          set keysUp(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysUp = FF)
          }
          get keysDown() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysDown : []
          }
          set keysDown(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysDown = FF)
          }
          get keysLeft() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysLeft : []
          }
          set keysLeft(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysLeft = FF)
          }
          get keysRight() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysRight : []
          }
          set keysRight(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysRight = FF)
          }
          get wheelPrecision() {
            const FF = this.inputs.attached.mousewheel;
            return FF ? FF.wheelPrecision : 0
          }
          set wheelPrecision(FF) {
            const cF = this.inputs.attached.mousewheel;
            cF && (cF.wheelPrecision = FF)
          }
          get zoomToMouseLocation() {
            const FF = this.inputs.attached.mousewheel;
            return !!FF && FF.zoomToMouseLocation
          }
          set zoomToMouseLocation(FF) {
            const cF = this.inputs.attached.mousewheel;
            cF && (cF.zoomToMouseLocation = FF)
          }
          get wheelDeltaPercentage() {
            const FF = this.inputs.attached.mousewheel;
            return FF ? FF.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(FF) {
            const cF = this.inputs.attached.mousewheel;
            cF && (cF.wheelDeltaPercentage = FF)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(FF) {
            this._useCtrlForPanningInternal = FF;
            const cF = this.movement.input,
              IF = cF.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !FF && IF ? cF.inputMap.splice(cF.inputMap.indexOf(IF), 1) : FF && !IF && cF.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const KF = cF.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !FF && KF ? cF.inputMap.splice(cF.inputMap.indexOf(KF), 1) : FF && !KF && cF.addEntry({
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
          set _panningMouseButton(FF) {
            this._panningMouseButtonInternal = FF;
            const cF = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            cF && (cF.button = FF)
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
          set useBouncingBehavior(FF) {
            FF !== this.useBouncingBehavior && (FF ? (this._bouncingBehavior = new BF, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(FF) {
            FF !== this.useFramingBehavior && (FF ? (this._framingBehavior = new JF, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(FF) {
            FF !== this.useAutoRotationBehavior && (FF ? (this._autoRotationBehavior = new QF, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(FF, cF, IF, sF, iF, bF) {
            var oF;
            let rF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(FF, uF.o.Zero(), bF, rF), oF = this, this.alpha = ((0, KF.h)(this, NF), (0, KF.h)(this, wF, void 0)), this.beta = ((0, KF.h)(this, EF), (0, KF.h)(this, gF, void 0)), this.radius = ((0, KF.h)(this, WF), (0, KF.h)(this, vF, void 0)), this.overrideCloneAlphaBetaRadius = ((0, KF.h)(this, Fc), (0, KF.h)(this, cc, void 0)), this.nG = ((0, KF.h)(this, Ic), (0, KF.h)(this, Kc, void 0)), this._targetHost = ((0, KF.h)(this, sc), (0, KF.h)(this, Ac, void 0)), this._upToYMatrix = (0, KF.h)(this, uc), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, KF.h)(this, ic, null), this.upperAlphaLimit = ((0, KF.h)(this, bc), (0, KF.h)(this, oc, null)), this.lowerBetaLimit = ((0, KF.h)(this, rc), (0, KF.h)(this, Gc, .01)), this.upperBetaLimit = ((0, KF.h)(this, kc), (0, KF.h)(this, Qc, Math.PI - .01)), this.lowerRadiusLimit = ((0, KF.h)(this, Yc), (0, KF.h)(this, zc, null)), this.upperRadiusLimit = ((0, KF.h)(this, Bc), (0, KF.h)(this, Jc, null)), this.lowerTargetYLimit = ((0, KF.h)(this, Sc), (0, KF.h)(this, Vc, -1 / 0)), this.inertialPanningX = ((0, KF.h)(this, tc), (0, KF.h)(this, Rc, 0)), this.inertialPanningY = ((0, KF.h)(this, pc), (0, KF.h)(this, fc, 0)), this.pinchToPanMaxDistance = ((0, KF.h)(this, Mc), (0, KF.h)(this, ec, 20)), this.panningDistanceLimit = ((0, KF.h)(this, Dc), (0, KF.h)(this, Lc, null)), this.panningOriginTarget = ((0, KF.h)(this, Cc), (0, KF.h)(this, xc, uF.o.Zero())), this._panningInertia = ((0, KF.h)(this, ac), .9), this._inertia = .9, this.zoomOnFactor = (0, KF.h)(this, qc, 1), this.targetScreenOffset = ((0, KF.h)(this, Pc), (0, KF.h)(this, Tc, uF.n.Zero())), this.allowUpsideDown = ((0, KF.h)(this, dc), (0, KF.h)(this, Xc, !0)), this.useInputToRestoreState = ((0, KF.h)(this, yc), (0, KF.h)(this, lc, !0)), this.restoreStateInterpolationFactor = ((0, KF.h)(this, Hc), (0, KF.h)(this, Oc, 0)), this._currentInterpolationFactor = ((0, KF.h)(this, Uc), 0), this._viewMatrix = new uF.e, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new uF.o(1, 1, 0), this._transformedDirection = new uF.o, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new AF.c, this.checkCollisions = !1, this.collisionRadius = new uF.o(.5, .5, .5), this._previousPosition = uF.o.Zero(), this._collisionVelocity = uF.o.Zero(), this._newPosition = uF.o.Zero(), this._computationVector = uF.o.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new uF.o(NaN, NaN, NaN), this._goalTargetScreenOffset = new uF.n(NaN, NaN), this._onCollisionPositionChange = function(FF, cF) {
              let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              IF ? (oF.setPosition(cF), oF.vk && oF.vk(IF)) : oF._previousPosition.vy(oF._position);
              const KF = Math.cos(oF.alpha),
                sF = Math.sin(oF.alpha),
                AF = Math.cos(oF.beta);
              let uF = Math.sin(oF.beta);
              0 === uF && (uF = 1e-4);
              const iF = oF._getTargetPosition();
              oF._computationVector.gIF(oF.radius * KF * uF, oF.radius * AF, oF.radius * sF * uF), iF.addToRef(oF._computationVector, oF._newPosition), oF._position.vy(oF._newPosition);
              let bF = oF.upVector;
              oF.allowUpsideDown && oF.beta < 0 && (bF = bF.clone(), bF = bF.nY()), oF._computeViewMatrix(oF._position, iF, bF), oF._viewMatrix.addAtIndex(12, oF.targetScreenOffset.x), oF._viewMatrix.addAtIndex(13, oF.targetScreenOffset.y), oF._collisionTriggered = !1
            }, this.nG = uF.o.Zero(), iF && this.setTarget(iF), this.alpha = cF, this.beta = IF, this.radius = sF, this.getViewMatrix(), this.inputs = new TF(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new lF(this.vN(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.nG = new uF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = uF.n.Zero()
          }
          _updateCache(FF) {
            FF || super._updateCache(), this._cache.nG.vy(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.vy(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const FF = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? FF.addToRef(this._targetBoundingCenter, this.nG) : this.nG.vy(FF)
            }
            const FF = this._getLockedTargetPosition();
            return FF || this.nG
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > kF.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              AF = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != AF ? this._currentInterpolationFactor = AF : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = HF(FF, this._goalAlpha), this._goalBeta = HF(cF, this._goalBeta), this._goalRadius = HF(IF, this._goalRadius), this._goalTarget.set(HF(KF.x, this._goalTarget.x), HF(KF.y, this._goalTarget.y), HF(KF.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(HF(sF.x, this._goalTargetScreenOffset.x), HF(sF.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, iF.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, iF.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, iF.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, iF.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.nG.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(FF, cF) {
            let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const sF = arguments;
            cF = RF.l.BackCompatCameraNoPreventDefault(sF), this._useCtrlForPanning = IF, this._panningMouseButton = KF, "boolean" === typeof sF[0] && (sF.length > 1 && (this._useCtrlForPanning = sF[1]), sF.length > 2 && (this._panningMouseButton = sF[2])), this.inputs.attachElement(cF), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(FF, cF, IF) {
            const KF = this.invertRotation ? -1 : 1;
            let sF = FF * this._calculateHandednessMultiplier();
            this.beta < 0 && (sF *= -1), this.alpha += sF * KF, this.beta += cF * KF, this.radius -= IF
          }
          _applyPanDelta(FF, cF) {
            const IF = uF.l.vY[0].gIF(FF, cF, cF);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), IF.multiplyInPlace(this.panningAxis), uF.o.TransformNormalToRef(IF, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const FF = this.upVector,
                cF = uF.o.CrossToRef(this._transformedDirection, FF, this._transformedDirection);
              uF.o.CrossToRef(FF, cF, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.nG);
                uF.o.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.nG.vy(this._transformedDirection)
              } else {
                if (this.parent) {
                  const FF = uF.l.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(FF), FF.transposeToRef(FF), uF.o.TransformCoordinatesToRef(this._transformedDirection, FF, this._transformedDirection)
                }
                this.nG.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let FF = !1;
            this.movement.computeCurrentFrameDeltas();
            const cF = this.movement.rotationDeltaCurrentFrame,
              IF = this.movement.zoomDeltaCurrentFrame,
              KF = this.movement.panDeltaCurrentFrame;
            if (0 === cF.x && 0 === cF.y && 0 === IF && 0 === KF.x && 0 === KF.y || (FF = !0, 0 === cF.x && 0 === cF.y && 0 === IF || this._applyRotationAndZoomDelta(cF.x, cF.y, IF), 0 === KF.x && 0 === KF.y || this._applyPanDelta(KF.x, KF.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), FF = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const cF = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < cF && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < cF && (this.inertialPanningY = 0), FF = !0
            }
            if (FF) this.stopInterpolation();
            else if (this._isInterpolating) {
              let FF = !1;
              const cF = this._scene.gY().getDeltaTime() / 1e3,
                IF = 1 - Math.pow(2, -cF / this._currentInterpolationFactor),
                KF = HF(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const cF = uF.l.vY[0].set(HF(this._goalTarget.x, this.nG.x), HF(this._goalTarget.y, this.nG.y), HF(this._goalTarget.z, this.nG.z));
                uF.o.LerpToRef(this.target, cF, IF, this.nG), 10 * uF.o.Distance(this.target, cF) / KF < kF.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.vy(cF), this.setTarget(this.target, !1, !0, !0)) : FF = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const cF = uF.h.RotationAlphaBetaGammaToRef(HF(this._goalAlpha, this.alpha), HF(this._goalBeta, this.beta), 0, uF.l.Quaternion[0]),
                  KF = uF.h.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, uF.l.Quaternion[1]),
                  sF = uF.h.SlerpToRef(KF, cF, IF, uF.l.Quaternion[2]);
                sF.normalize();
                const AF = sF.toAlphaBetaGammaToRef(uF.l.vY[0]);
                if (this.alpha = AF.x, this.beta = AF.y, sF.isApprox(cF, kF.b / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const FF = cF.toAlphaBetaGammaToRef(uF.l.vY[0]);
                  this.alpha = FF.x, this.beta = FF.y
                } else FF = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (KF - this.radius) * IF, Math.abs(KF / this.radius - 1) < kF.b ? (this._goalRadius = NaN, this.radius = KF) : FF = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const cF = uF.l.Vector2[0].set(HF(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), HF(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                uF.n.LerpToRef(this.targetScreenOffset, cF, IF, this.targetScreenOffset), uF.n.Distance(this.targetScreenOffset, cF) < kF.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.vy(cF)) : FF = !0
              }
              this._isInterpolating = FF
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || uF.o.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const FF = this.alpha;
            var cF, IF;
            this.alpha = function(FF) {
              let cF = Math.PI / 2;
              return 0 === FF.x && 0 === FF.z || (cF = Math.acos(FF.x / Math.sqrt(Math.pow(FF.x, 2) + Math.pow(FF.z, 2)))), FF.z < 0 && (cF = 2 * Math.PI - cF), cF
            }(this._computationVector), this.beta = (cF = this._computationVector.y, IF = this.radius, Math.acos(cF / IF));
            const KF = Math.round((FF - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * KF * Math.PI, this._checkLimits()
          }
          setPosition(FF) {
            this._position.equals(FF) || (this._position.vy(FF), this.rebuildAnglesAndRadius())
          }
          setTarget(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (KF = this.overrideCloneAlphaBetaRadius ?? KF, FF.computeWorldMatrix) cF && FF.iW ? this._targetBoundingCenter = FF.iW().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, FF.computeWorldMatrix(), this._targetHost = FF, this.nG = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const cF = FF,
                KF = this._getTargetPosition();
              if (KF && !IF && KF.equals(cF)) return;
              this._targetHost = null, this.nG = cF, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            KF || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const FF = Math.cos(this.alpha),
              cF = Math.sin(this.alpha),
              IF = Math.cos(this.beta);
            let KF = Math.sin(this.beta);
            0 === KF && (KF = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const sF = this._getTargetPosition();
            if (this._computationVector.gIF(this.radius * FF * KF, this.radius * IF, this.radius * cF * KF), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || uF.o.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), sF.addToRef(this._computationVector, this._newPosition), this.vN().collisionsEnabled && this.checkCollisions) {
              const FF = this.vN().collisionCoordinator;
              this._collider || (this._collider = FF.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, FF.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.vy(this._newPosition);
              let FF = this.upVector;
              this.allowUpsideDown && KF < 0 && (FF = FF.nY()), this._computeViewMatrix(this._position, sF, FF), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.vy(sF), this._viewMatrix
          }
          zoomOn(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            FF = FF || this.vN().meshes;
            const IF = oF.b.MinMax(FF);
            let KF = this._calculateLowerRadiusFromModelBoundingSphere(IF.min, IF.max);
            if (KF = Math.max(Math.min(KF, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = KF * this.zoomOnFactor, this.mode === SF.d.ORTHOGRAPHIC_CAMERA) {
              const FF = this.vN().gY().getAspectRatio(this),
                cF = KF * this.zoomOnFactor / 2;
              this.orthoLeft = -cF * FF, this.orthoRight = cF * FF, this.orthoBottom = -cF, this.orthoTop = cF
            }
            this.focusOn({
              min: IF.min,
              max: IF.max,
              distance: KF
            }, cF)
          }
          focusOn(FF) {
            let cF, IF, KF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === FF.min) {
              const KF = FF || this.vN().meshes;
              cF = oF.b.MinMax(KF), IF = uF.o.Distance(cF.min, cF.max)
            } else {
              cF = FF, IF = FF.distance
            }
            this.nG = oF.b.Center(cF), KF || (this.maxZ = 2 * IF)
          }
          createRigCamera(cF, IF) {
            let KF = 0;
            switch (this.cameraRigMode) {
              case SF.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case SF.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case SF.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case SF.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case SF.d.RIG_MODE_VR:
                KF = this._cameraRigParams.stereoHalfAngle * (0 === IF ? 1 : -1);
                break;
              case SF.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                KF = this._cameraRigParams.stereoHalfAngle * (0 === IF ? -1 : 1)
            }
            const sF = new FF(cF, this.alpha + KF, this.beta, this.radius, this.nG, this.vN());
            return sF._cameraRigParams = {}, sF.isRigCamera = !0, sF.rigParent = this, sF.upVector = this.upVector, sF.mode = this.mode, sF.orthoLeft = this.orthoLeft, sF.orthoRight = this.orthoRight, sF.orthoBottom = this.orthoBottom, sF.orthoTop = this.orthoTop, sF
          }
          _updateRigCameras() {
            const FF = this._rigCameras[0],
              cF = this._rigCameras[1];
            switch (FF.beta = cF.beta = this.beta, this.cameraRigMode) {
              case SF.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case SF.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case SF.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case SF.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case SF.d.RIG_MODE_VR:
                FF.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, cF.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case SF.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                FF.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, cF.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(FF, cF) {
            let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const KF = uF.o.Distance(FF, cF),
              sF = this.vN().gY().getAspectRatio(this),
              AF = Math.tan(this.fov / 2),
              iF = AF * sF,
              bF = .5 * KF * IF,
              oF = bF * Math.sqrt(1 + 1 / (iF * iF)),
              rF = bF * Math.sqrt(1 + 1 / (AF * AF));
            return Math.max(oF, rF)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(jF[Symbol.metadata] ?? null) : void 0;
          cF = [(0, sF.K)()], IF = [(0, sF.K)()], bF = [(0, sF.K)()], rF = [(0, sF.K)()], GF = [(0, sF.I)("target")], YF = [(0, sF.u)("targetHost")], zF = [(0, sF.K)()], tF = [(0, sF.K)()], pF = [(0, sF.K)()], fF = [(0, sF.K)()], MF = [(0, sF.K)()], eF = [(0, sF.K)()], DF = [(0, sF.K)()], LF = [(0, sF.K)()], CF = [(0, sF.K)()], xF = [(0, sF.K)()], aF = [(0, sF.K)()], qF = [(0, sF.K)()], PF = [(0, sF.K)()], dF = [(0, sF.K)()], XF = [(0, sF.I)()], yF = [(0, sF.K)()], OF = [(0, sF.K)()], UF = [(0, sF.K)()], hF = [(0, sF.E)()], mF = [(0, sF.K)()], nF = [(0, sF.K)()], ZF = [(0, sF.K)()], (0, KF.f)(FF, null, zF, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "inertialAlphaOffset" in FF,
              get: FF => FF.inertialAlphaOffset
            },
            metadata: AF
          }, null, NF), (0, KF.f)(FF, null, tF, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "inertialBetaOffset" in FF,
              get: FF => FF.inertialBetaOffset
            },
            metadata: AF
          }, null, NF), (0, KF.f)(FF, null, pF, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "inertialRadiusOffset" in FF,
              get: FF => FF.inertialRadiusOffset
            },
            metadata: AF
          }, null, NF), (0, KF.f)(FF, null, yF, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: FF => "panningInertia" in FF,
              get: FF => FF.panningInertia
            },
            metadata: AF
          }, null, NF), (0, KF.f)(FF, null, OF, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: FF => "zoomToMouseLocation" in FF,
              get: FF => FF.zoomToMouseLocation
            },
            metadata: AF
          }, null, NF), (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "alpha" in FF,
              get: FF => FF.alpha,
              set: (FF, cF) => {
                FF.alpha = cF
              }
            },
            metadata: AF
          }, wF, EF), (0, KF.f)(null, null, IF, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: FF => "beta" in FF,
              get: FF => FF.beta,
              set: (FF, cF) => {
                FF.beta = cF
              }
            },
            metadata: AF
          }, gF, WF), (0, KF.f)(null, null, bF, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: FF => "radius" in FF,
              get: FF => FF.radius,
              set: (FF, cF) => {
                FF.radius = cF
              }
            },
            metadata: AF
          }, vF, Fc), (0, KF.f)(null, null, rF, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: FF => "overrideCloneAlphaBetaRadius" in FF,
              get: FF => FF.overrideCloneAlphaBetaRadius,
              set: (FF, cF) => {
                FF.overrideCloneAlphaBetaRadius = cF
              }
            },
            metadata: AF
          }, cc, Ic), (0, KF.f)(null, null, GF, {
            kind: "field",
            name: "nG",
            static: !1,
            private: !1,
            access: {
              has: FF => "nG" in FF,
              get: FF => FF.nG,
              set: (FF, cF) => {
                FF.nG = cF
              }
            },
            metadata: AF
          }, Kc, sc), (0, KF.f)(null, null, YF, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: FF => "_targetHost" in FF,
              get: FF => FF._targetHost,
              set: (FF, cF) => {
                FF._targetHost = cF
              }
            },
            metadata: AF
          }, Ac, uc), (0, KF.f)(null, null, fF, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "lowerAlphaLimit" in FF,
              get: FF => FF.lowerAlphaLimit,
              set: (FF, cF) => {
                FF.lowerAlphaLimit = cF
              }
            },
            metadata: AF
          }, ic, bc), (0, KF.f)(null, null, MF, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "upperAlphaLimit" in FF,
              get: FF => FF.upperAlphaLimit,
              set: (FF, cF) => {
                FF.upperAlphaLimit = cF
              }
            },
            metadata: AF
          }, oc, rc), (0, KF.f)(null, null, eF, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "lowerBetaLimit" in FF,
              get: FF => FF.lowerBetaLimit,
              set: (FF, cF) => {
                FF.lowerBetaLimit = cF
              }
            },
            metadata: AF
          }, Gc, kc), (0, KF.f)(null, null, DF, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "upperBetaLimit" in FF,
              get: FF => FF.upperBetaLimit,
              set: (FF, cF) => {
                FF.upperBetaLimit = cF
              }
            },
            metadata: AF
          }, Qc, Yc), (0, KF.f)(null, null, LF, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "lowerRadiusLimit" in FF,
              get: FF => FF.lowerRadiusLimit,
              set: (FF, cF) => {
                FF.lowerRadiusLimit = cF
              }
            },
            metadata: AF
          }, zc, Bc), (0, KF.f)(null, null, CF, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "upperRadiusLimit" in FF,
              get: FF => FF.upperRadiusLimit,
              set: (FF, cF) => {
                FF.upperRadiusLimit = cF
              }
            },
            metadata: AF
          }, Jc, Sc), (0, KF.f)(null, null, xF, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "lowerTargetYLimit" in FF,
              get: FF => FF.lowerTargetYLimit,
              set: (FF, cF) => {
                FF.lowerTargetYLimit = cF
              }
            },
            metadata: AF
          }, Vc, tc), (0, KF.f)(null, null, aF, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: FF => "inertialPanningX" in FF,
              get: FF => FF.inertialPanningX,
              set: (FF, cF) => {
                FF.inertialPanningX = cF
              }
            },
            metadata: AF
          }, Rc, pc), (0, KF.f)(null, null, qF, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: FF => "inertialPanningY" in FF,
              get: FF => FF.inertialPanningY,
              set: (FF, cF) => {
                FF.inertialPanningY = cF
              }
            },
            metadata: AF
          }, fc, Mc), (0, KF.f)(null, null, PF, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: FF => "pinchToPanMaxDistance" in FF,
              get: FF => FF.pinchToPanMaxDistance,
              set: (FF, cF) => {
                FF.pinchToPanMaxDistance = cF
              }
            },
            metadata: AF
          }, ec, Dc), (0, KF.f)(null, null, dF, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "panningDistanceLimit" in FF,
              get: FF => FF.panningDistanceLimit,
              set: (FF, cF) => {
                FF.panningDistanceLimit = cF
              }
            },
            metadata: AF
          }, Lc, Cc), (0, KF.f)(null, null, XF, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: FF => "panningOriginTarget" in FF,
              get: FF => FF.panningOriginTarget,
              set: (FF, cF) => {
                FF.panningOriginTarget = cF
              }
            },
            metadata: AF
          }, xc, ac), (0, KF.f)(null, null, UF, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: FF => "zoomOnFactor" in FF,
              get: FF => FF.zoomOnFactor,
              set: (FF, cF) => {
                FF.zoomOnFactor = cF
              }
            },
            metadata: AF
          }, qc, Pc), (0, KF.f)(null, null, hF, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "targetScreenOffset" in FF,
              get: FF => FF.targetScreenOffset,
              set: (FF, cF) => {
                FF.targetScreenOffset = cF
              }
            },
            metadata: AF
          }, Tc, dc), (0, KF.f)(null, null, mF, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: FF => "allowUpsideDown" in FF,
              get: FF => FF.allowUpsideDown,
              set: (FF, cF) => {
                FF.allowUpsideDown = cF
              }
            },
            metadata: AF
          }, Xc, yc), (0, KF.f)(null, null, nF, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: FF => "useInputToRestoreState" in FF,
              get: FF => FF.useInputToRestoreState,
              set: (FF, cF) => {
                FF.useInputToRestoreState = cF
              }
            },
            metadata: AF
          }, lc, Hc), (0, KF.f)(null, null, ZF, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: FF => "restoreStateInterpolationFactor" in FF,
              get: FF => FF.restoreStateInterpolationFactor,
              set: (FF, cF) => {
                FF.restoreStateInterpolationFactor = cF
              }
            },
            metadata: AF
          }, Oc, Uc), AF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AF
          })
        })(), FF
      })(),
      UF = !1;
    UF || (UF = !0, bF.c.AddNodeConstructor("ArcRotateCamera", ((FF, cF) => () => new OF(FF, 0, 0, 1, uF.o.Zero(), cF))), (0, dF.i)("BABYLON.ArcRotateCamera", OF))
  },
  43705: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF.e
    });
    var KF = IF(43708);
    (0, KF.g)()
  },
  43708: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      g: () => kF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(40071),
      uF = IF(40184),
      iF = IF(43715),
      bF = IF(43675),
      oF = IF(40111);
    let rF = (() => {
        var FF;
        let cF, IF, bF = iF.c,
          oF = [],
          rF = [],
          GF = [],
          kF = [];
        return FF = class extends bF {
          constructor(FF, cF, IF, sF) {
            super(FF, IF, sF), this.groundColor = (0, KF.h)(this, oF, new uF.d(0, 0, 0)), this.direction = ((0, KF.h)(this, rF), (0, KF.h)(this, GF, void 0)), (0, KF.h)(this, kF), this.direction = cF || AF.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(FF) {
            return this.direction = AF.o.Normalize(FF.subtract(AF.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(FF, cF) {
            const IF = AF.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", IF.x, IF.y, IF.z, 0, cF), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), cF), this
          }
          transferToNodeMaterialEffect(FF, cF) {
            const IF = AF.o.Normalize(this.direction);
            return FF.setFloat3(cF, IF.x, IF.y, IF.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = AF.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return iF.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(FF, cF) {
            FF["HEMILIGHT" + cF] = !0
          }
        }, (() => {
          const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(bF[Symbol.metadata] ?? null) : void 0;
          cF = [(0, sF.k)()], IF = [(0, sF.I)()], (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "groundColor" in FF,
              get: FF => FF.groundColor,
              set: (FF, cF) => {
                FF.groundColor = cF
              }
            },
            metadata: AF
          }, oF, rF), (0, KF.f)(null, null, IF, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: FF => "direction" in FF,
              get: FF => FF.direction,
              set: (FF, cF) => {
                FF.direction = cF
              }
            },
            metadata: AF
          }, GF, kF), AF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AF
          })
        })(), FF
      })(),
      GF = !1;

    function kF() {
      GF || (GF = !0, bF.c.AddNodeConstructor("Light_Type_3", ((FF, cF) => () => new rF(FF, AF.o.Zero(), cF))), (0, oF.i)("BABYLON.HemisphericLight", rF))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);