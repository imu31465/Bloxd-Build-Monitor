export const id = 302;
export const ids = [302];
export const modules = {
  43429: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => JC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(39174),
      AC = lC(39144),
      KC = lC(39177),
      LC = lC(42763),
      vC = lC(42942),
      bC = lC(42724),
      cC = lC(42430),
      hC = lC(39147);
    class kC {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(CC) {
        this._zoomStopsAnimation = CC
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(CC) {
        this._idleRotationSpeed = CC
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(CC) {
        this._idleRotationWaitTime = CC
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(CC) {
        this._idleRotationSpinupTime = CC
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
      attach(CC) {
        this._attachedCamera = CC;
        const DC = this._attachedCamera.YV();
        this._onPrePointerObservableObserver = DC.onPrePointerObservable.add((CC => {
          CC.type !== bC.c.POINTERDOWN ? CC.type === bC.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = CC.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const CC = cC.c.Now;
          let DC = 0;
          null != this._lastFrameTime && (DC = CC - this._lastFrameTime), this._lastFrameTime = CC, this._applyUserInteraction();
          const lC = CC - this._lastInteractionTime - this._idleRotationWaitTime,
            oC = Math.max(Math.min(lC / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * oC, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (DC / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const CC = this._attachedCamera.YV();
        this._onPrePointerObservableObserver && CC.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(CC) {
        this._lastInteractionTime = CC ?? cC.c.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < hC.c
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let CC = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (CC = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? CC : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = cC.c.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    lC(43431);
    class QC {
      constructor() {
        this._easingMode = QC.EASINGMODE_EASEIN
      }
      setEasingMode(CC) {
        const DC = Math.min(Math.max(CC, 0), 2);
        this._easingMode = DC
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(CC) {
        throw new Error("You must implement this method")
      }
      ease(CC) {
        switch (this._easingMode) {
          case QC.EASINGMODE_EASEIN:
            return this.easeInCore(CC);
          case QC.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - CC)
        }
        return CC >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - CC))) + .5 : .5 * this.easeInCore(2 * CC)
      }
    }
    QC.EASINGMODE_EASEIN = 0, QC.EASINGMODE_EASEOUT = 1, QC.EASINGMODE_EASEINOUT = 2;
    var rC = lC(43433);
    class yC {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(CC) {
        if (this._autoTransitionRange === CC) return;
        this._autoTransitionRange = CC;
        const DC = this._attachedCamera;
        DC && (CC ? this._onMeshTargetChangedObserver = DC.onMeshTargetChangedObservable.add((CC => {
          if (CC && (CC.computeWorldMatrix(!0), CC.cW)) {
            const DC = CC.cW().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * DC, this.upperRadiusTransitionRange = .05 * DC
          }
        })) : this._onMeshTargetChangedObserver && DC.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(CC) {
        this._attachedCamera = CC, this._onAfterCheckInputsObserver = CC.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(CC) {
        return !!this._attachedCamera && (this._attachedCamera.radius === CC && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(CC) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (yC.EasingFunction.setEasingMode(yC.EasingMode), this._radiusBounceTransition = rC.c.CreateAnimation("radius", rC.c.ANIMATIONTYPE_FLOAT, 60, yC.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const DC = rC.c.TransitionTo("radius", this._attachedCamera.radius + CC, this._attachedCamera, this._attachedCamera.YV(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        DC && this._animatables.push(DC)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    yC.EasingFunction = new class extends QC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = CC
      }
      easeInCore(CC) {
        const DC = Math.max(0, this.amplitude);
        return Math.pow(CC, 3) - CC * DC * Math.sin(3.141592653589793 * CC)
      }
    }(.3), yC.EasingMode = QC.EASINGMODE_EASEOUT;
    class iC {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new PC.c, this._mode = iC.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(CC) {
        this._mode = CC
      }
      get mode() {
        return this._mode
      }
      set radiusScale(CC) {
        this._radiusScale = CC
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(CC) {
        this._positionScale = CC
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(CC) {
        this._defaultElevation = CC
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(CC) {
        this._elevationReturnTime = CC
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(CC) {
        this._elevationReturnWaitTime = CC
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(CC) {
        this._zoomStopsAnimation = CC
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(CC) {
        this._framingTime = CC
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(CC) {
        this._attachedCamera = CC;
        const DC = this._attachedCamera.YV();
        iC.EasingFunction.setEasingMode(iC.EasingMode), this._onPrePointerObservableObserver = DC.onPrePointerObservable.add((CC => {
          CC.type !== bC.c.POINTERDOWN ? CC.type === bC.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = CC.onMeshTargetChangedObservable.add((CC => {
          CC && CC.cW && this.zoomOnMesh(CC, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = CC.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const CC = this._attachedCamera.YV();
        this._onPrePointerObservableObserver && CC.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        CC.computeWorldMatrix(!0);
        const oC = CC.cW().boundingBox;
        this.zoomOnBoundingInfo(oC.minimumWorld, oC.maximumWorld, DC, lC)
      }
      zoomOnMeshHierarchy(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        CC.computeWorldMatrix(!0);
        const oC = CC.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(oC.min, oC.max, DC, lC)
      }
      zoomOnMeshesHierarchy(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const oC = new AC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          aC = new AC.k(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let PC = 0; PC < CC.length; PC++) {
          const DC = CC[PC].getHierarchyBoundingVectors(!0);
          AC.k.CheckExtends(DC.min, oC, aC), AC.k.CheckExtends(DC.max, oC, aC)
        }
        this.zoomOnBoundingInfo(oC, aC, DC, lC)
      }
      zoomOnBoundingInfo(CC, DC) {
        let lC, oC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const PC = CC.y,
          KC = PC + (DC.y - PC) * this._positionScale,
          LC = DC.subtract(CC).scale(.5);
        if (!isFinite(KC)) return !1;
        if (oC) lC = new AC.k(0, KC, 0);
        else {
          const DC = CC.add(LC);
          lC = new AC.k(DC.x, KC, DC.z)
        }
        this._vectorTransition || (this._vectorTransition = rC.c.CreateAnimation("target", rC.c.ANIMATIONTYPE_VECTOR3, 60, iC.EasingFunction)), this._betaIsAnimating = !0;
        let vC = rC.c.TransitionTo("target", lC, this._attachedCamera, this._attachedCamera.YV(), 60, this._vectorTransition, this._framingTime);
        vC && this._animatables.push(vC);
        let bC = 0;
        if (this._mode === iC.FitFrustumSidesMode) {
          const lC = this._calculateLowerRadiusFromModelBoundingSphere(CC, DC);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = LC.length() + this._attachedCamera.minZ), bC = lC
        } else this._mode === iC.IgnoreBoundsSizeMode && (bC = this._calculateLowerRadiusFromModelBoundingSphere(CC, DC), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const lC = DC.subtract(CC).length();
          this._attachedCamera.panningSensibility = 5e3 / lC, this._attachedCamera.wheelPrecision = 100 / bC
        }
        return this._radiusTransition || (this._radiusTransition = rC.c.CreateAnimation("radius", rC.c.ANIMATIONTYPE_FLOAT, 60, iC.EasingFunction)), vC = rC.c.TransitionTo("radius", bC, this._attachedCamera, this._attachedCamera.YV(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), aC && aC(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), vC && this._animatables.push(vC), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(CC, DC) {
        const lC = this._attachedCamera;
        if (!lC) return 0;
        let oC = lC._calculateLowerRadiusFromModelBoundingSphere(CC, DC, this._radiusScale);
        return lC.lowerRadiusLimit && this._mode === iC.IgnoreBoundsSizeMode && (oC = oC < lC.lowerRadiusLimit ? lC.lowerRadiusLimit : oC), lC.upperRadiusLimit && (oC = oC > lC.upperRadiusLimit ? lC.upperRadiusLimit : oC), oC
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const CC = cC.c.Now - this._lastInteractionTime,
          DC = .5 * Math.PI - this._defaultElevation,
          lC = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > lC && CC >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = rC.c.CreateAnimation("beta", rC.c.ANIMATIONTYPE_FLOAT, 60, iC.EasingFunction));
          const CC = rC.c.TransitionTo("beta", DC, this._attachedCamera, this._attachedCamera.YV(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          CC && this._animatables.push(CC)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = cC.c.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    iC.EasingFunction = new class extends QC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = CC
      }
      easeInCore(CC) {
        return this.exponent <= 0 ? CC : (Math.exp(this.exponent * CC) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, iC.EasingMode = QC.EASINGMODE_EASEINOUT, iC.IgnoreBoundsSizeMode = 0, iC.FitFrustumSidesMode = 1;
    var XC = lC(42756),
      RC = lC(42752),
      EC = lC(42781),
      xC = lC(42651);
    let nC = (() => {
        var CC;
        let DC, lC = [],
          PC = [];
        return CC = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, oC.k)(this, lC, [0, 1, 2]), this._pointerInput = (0, oC.k)(this, PC)
          }
          attachControl(CC) {
            CC = xC.j.BackCompatCameraNoPreventDefault(arguments);
            const DC = this.camera.eQ(),
              lC = DC.getInputElement();
            let oC = 0,
              aC = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = PC => {
              const AC = PC.event,
                KC = "touch" === AC.pointerType;
              if (PC.type !== bC.c.POINTERMOVE && -1 === this.buttons.indexOf(AC.button)) return;
              const LC = AC.target;
              if (this._altKey = AC.altKey, this._ctrlKey = AC.ctrlKey, this._metaKey = AC.metaKey, this._shiftKey = AC.shiftKey, this._buttonsPressed = AC.buttons, DC.isPointerLock) {
                const CC = AC.movementX,
                  DC = AC.movementY;
                this.onTouch(null, CC, DC), this._pointA = null, this._pointB = null
              } else {
                if (PC.type !== bC.c.POINTERDOWN && PC.type !== bC.c.POINTERDOUBLETAP && KC && this._pointA?.pointerId !== AC.pointerId && this._pointB?.pointerId !== AC.pointerId) return;
                if (PC.type !== bC.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !KC)
                  if (PC.type === bC.c.POINTERDOUBLETAP) this.onDoubleTap(AC.pointerType, AC);
                  else if (PC.type !== bC.c.POINTERUP || this._currentMousePointerIdDown !== AC.pointerId && !KC) {
                  if (PC.type === bC.c.POINTERMOVE)
                    if (CC || AC.preventDefault(), this._pointA && null === this._pointB) {
                      const CC = AC.clientX - this._pointA.x,
                        DC = AC.clientY - this._pointA.y;
                      this._pointA.x = AC.clientX, this._pointA.y = AC.clientY, this.onTouch(this._pointA, CC, DC)
                    } else if (this._pointA && this._pointB) {
                    const CC = this._pointA.pointerId === AC.pointerId ? this._pointA : this._pointB;
                    CC.x = AC.clientX, CC.y = AC.clientY;
                    const DC = this._pointA.x - this._pointB.x,
                      lC = this._pointA.y - this._pointB.y,
                      KC = DC * DC + lC * lC,
                      LC = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: AC.pointerId,
                        type: PC.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, oC, KC, aC, LC), aC = LC, oC = KC
                  }
                } else {
                  try {
                    LC?.releasePointerCapture(AC.pointerId)
                  } catch (vC) {}
                  KC || (this._pointB = null), DC._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == AC.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == AC.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== oC || aC) && (this.onMultiTouch(this._pointA, this._pointB, oC, 0, aC, null), oC = 0, aC = null), this._currentMousePointerIdDown = -1, this.onButtonUp(AC), CC || AC.preventDefault()
                } else {
                  try {
                    LC?.setPointerCapture(AC.pointerId)
                  } catch (vC) {}
                  if (null === this._pointA) this._pointA = {
                    x: AC.clientX,
                    y: AC.clientY,
                    pointerId: AC.pointerId,
                    type: AC.pointerType,
                    button: AC.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: AC.clientX,
                      y: AC.clientY,
                      pointerId: AC.pointerId,
                      type: AC.pointerType,
                      button: AC.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || KC || (this._currentMousePointerIdDown = AC.pointerId), this.onButtonDown(AC), CC || (AC.preventDefault(), lC && lC.focus())
                }
              }
            }, this._observer = this.camera.YV()._inputManager._addCameraPointerObserver(this._pointerInput, bC.c.POINTERDOWN | bC.c.POINTERUP | bC.c.POINTERMOVE | bC.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, oC = 0, aC = null, this.onLostFocus()
            }, this._contextMenuBind = CC => this.onContextMenu(CC), lC && lC.addEventListener("contextmenu", this._contextMenuBind, !1);
            const PC = this.camera.YV().eQ().getHostWindow();
            PC && xC.j.RegisterTopRootEvents(PC, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const CC = this.camera.YV().eQ().getHostWindow();
              CC && xC.j.UnregisterTopRootEvents(CC, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.YV()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const CC = this.camera.YV().eQ().getInputElement();
                CC && CC.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(CC, DC) {}
          onTouch(CC, DC, lC) {}
          onMultiTouch(CC, DC, lC, oC, aC, PC) {}
          onContextMenu(CC) {
            CC.preventDefault()
          }
          onButtonDown(CC) {}
          onButtonUp(CC) {}
          onLostFocus() {}
        }, (() => {
          const AC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          DC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: CC => "buttons" in CC,
              get: CC => CC.buttons,
              set: (CC, DC) => {
                CC.buttons = DC
              }
            },
            metadata: AC
          }, lC, PC), AC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AC
          })
        })(), CC
      })(),
      wC = (() => {
        var CC;
        let DC, lC, PC, AC = nC,
          KC = [],
          LC = [],
          vC = [],
          bC = [],
          cC = [],
          hC = [];
        return CC = class extends AC {
          constructor() {
            super(...arguments), this.pinchZoom = (0, oC.k)(this, KC, !0), this.multiTouchPanning = ((0, oC.k)(this, LC), (0, oC.k)(this, vC, !0)), this.multiTouchPanAndZoom = ((0, oC.k)(this, bC), (0, oC.k)(this, cC, !0)), this._isPinching = ((0, oC.k)(this, hC), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(CC, DC) {}
          _computeMultiTouchPanning(CC, DC) {}
          onMultiTouch(CC, DC, lC, oC, aC, PC) {
            0 === lC && null === aC || 0 === oC && null === PC || (this.multiTouchPanAndZoom ? (this._computePinchZoom(lC, oC), this._computeMultiTouchPanning(aC, PC)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(lC, oC), this._isPinching = !0) : this._computeMultiTouchPanning(aC, PC)) : this.multiTouchPanning ? this._computeMultiTouchPanning(aC, PC) : this.pinchZoom && this._computePinchZoom(lC, oC))
          }
          onButtonUp(CC) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const kC = "function" === typeof Symbol && Symbol.metadata ? Object.create(AC[Symbol.metadata] ?? null) : void 0;
          DC = [(0, aC.J)()], lC = [(0, aC.J)()], PC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: CC => "pinchZoom" in CC,
              get: CC => CC.pinchZoom,
              set: (CC, DC) => {
                CC.pinchZoom = DC
              }
            },
            metadata: kC
          }, KC, LC), (0, oC.g)(null, null, lC, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: CC => "multiTouchPanning" in CC,
              get: CC => CC.multiTouchPanning,
              set: (CC, DC) => {
                CC.multiTouchPanning = DC
              }
            },
            metadata: kC
          }, vC, bC), (0, oC.g)(null, null, PC, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: CC => "multiTouchPanAndZoom" in CC,
              get: CC => CC.multiTouchPanAndZoom,
              set: (CC, DC) => {
                CC.multiTouchPanAndZoom = DC
              }
            },
            metadata: kC
          }, cC, hC), kC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kC
          })
        })(), CC
      })(),
      uC = (() => {
        var CC;
        let DC, lC, PC, AC, KC, LC, vC, bC = wC,
          cC = [],
          hC = [],
          kC = [],
          QC = [],
          rC = [],
          yC = [],
          iC = [],
          XC = [],
          RC = [],
          EC = [],
          xC = [],
          nC = [],
          uC = [],
          jC = [];
        return CC = class extends bC {
          constructor() {
            super(...arguments), this.buttons = (0, oC.k)(this, cC, [0, 1, 2]), this.angularSensibilityX = ((0, oC.k)(this, hC), (0, oC.k)(this, kC, 1e3)), this.angularSensibilityY = ((0, oC.k)(this, QC), (0, oC.k)(this, rC, 1e3)), this.pinchPrecision = ((0, oC.k)(this, yC), (0, oC.k)(this, iC, 12)), this.pinchDeltaPercentage = ((0, oC.k)(this, XC), (0, oC.k)(this, RC, 0)), this.useNaturalPinchZoom = ((0, oC.k)(this, EC), (0, oC.k)(this, xC, !1)), this.panningSensibility = ((0, oC.k)(this, nC), (0, oC.k)(this, uC, 1e3)), this.pinchInwards = ((0, oC.k)(this, jC), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(CC, DC) {
            if (CC && DC) {
              const lC = DC.x - CC.x,
                oC = DC.y - CC.y,
                aC = this.camera.movement.input.getEntry("pointer", "pan"),
                PC = aC?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== PC && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -lC * PC, this.camera.movement.panAccumulatedPixels.y += oC * PC)
            }
          }
          _computePinchZoom(DC, lC) {
            const oC = this.camera.radius || CC.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = oC * Math.sqrt(DC) / Math.sqrt(lC);
            else if (this.pinchDeltaPercentage) {
              const CC = .001 * (lC - DC) * oC * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += CC
            } else {
              const CC = (lC - DC) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += CC
            }
          }
          onTouch(CC, DC, lC) {
            const oC = this._activeEntry ?? (this.camera.eQ().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (oC)
              if ("pan" === oC.interaction) {
                const CC = oC.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== CC && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -DC * CC, this.camera.movement.panAccumulatedPixels.y += lC * CC)
              } else if ("rotate" === oC.interaction) {
              const CC = oC.B3 ?? oC.sensitivity ?? 1 / this.angularSensibilityX,
                aC = oC.I3 ?? oC.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -DC * CC, this.camera.movement.rotationAccumulatedPixels.y += -lC * aC
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(CC, DC, lC, oC, aC, PC) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(oC) - Math.sqrt(lC)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(CC, DC, lC, oC, aC, PC)
          }
          onButtonDown(CC) {
            this._pointerConditions.button = CC.button, this._pointerModifiers.ctrl = CC.ctrlKey, this._pointerModifiers.alt = CC.altKey, this._pointerModifiers.shift = CC.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(CC)
          }
          onButtonUp(CC) {
            this._activeEntry = null, super.onButtonUp(CC)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const wC = "function" === typeof Symbol && Symbol.metadata ? Object.create(bC[Symbol.metadata] ?? null) : void 0;
          DC = [(0, aC.J)()], lC = [(0, aC.J)()], PC = [(0, aC.J)()], AC = [(0, aC.J)()], KC = [(0, aC.J)()], LC = [(0, aC.J)()], vC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: CC => "buttons" in CC,
              get: CC => CC.buttons,
              set: (CC, DC) => {
                CC.buttons = DC
              }
            },
            metadata: wC
          }, cC, hC), (0, oC.g)(null, null, lC, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: CC => "angularSensibilityX" in CC,
              get: CC => CC.angularSensibilityX,
              set: (CC, DC) => {
                CC.angularSensibilityX = DC
              }
            },
            metadata: wC
          }, kC, QC), (0, oC.g)(null, null, PC, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: CC => "angularSensibilityY" in CC,
              get: CC => CC.angularSensibilityY,
              set: (CC, DC) => {
                CC.angularSensibilityY = DC
              }
            },
            metadata: wC
          }, rC, yC), (0, oC.g)(null, null, AC, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: CC => "pinchPrecision" in CC,
              get: CC => CC.pinchPrecision,
              set: (CC, DC) => {
                CC.pinchPrecision = DC
              }
            },
            metadata: wC
          }, iC, XC), (0, oC.g)(null, null, KC, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: CC => "pinchDeltaPercentage" in CC,
              get: CC => CC.pinchDeltaPercentage,
              set: (CC, DC) => {
                CC.pinchDeltaPercentage = DC
              }
            },
            metadata: wC
          }, RC, EC), (0, oC.g)(null, null, LC, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: CC => "useNaturalPinchZoom" in CC,
              get: CC => CC.useNaturalPinchZoom,
              set: (CC, DC) => {
                CC.useNaturalPinchZoom = DC
              }
            },
            metadata: wC
          }, xC, nC), (0, oC.g)(null, null, vC, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: CC => "panningSensibility" in CC,
              get: CC => CC.panningSensibility,
              set: (CC, DC) => {
                CC.panningSensibility = DC
              }
            },
            metadata: wC
          }, uC, jC), wC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: wC
          })
        })(), CC.MinimumRadiusForPinch = .001, CC
      })();
    EC.b.ArcRotateCameraPointersInput = uC;
    var jC = lC(42726);
    let SC = (() => {
      var CC;
      let DC, lC, PC, KC, LC, vC, bC, cC, hC, kC, QC, rC = [],
        yC = [],
        iC = [],
        XC = [],
        RC = [],
        EC = [],
        nC = [],
        wC = [],
        uC = [],
        SC = [],
        BC = [],
        sC = [],
        ZC = [],
        UC = [],
        TC = [],
        dC = [],
        MC = [],
        IC = [],
        eC = [],
        qC = [],
        tC = [];
      return CC = class {
        constructor() {
          this.camera = (0, oC.k)(this, rC), this.keysUp = (0, oC.k)(this, yC, [38]), this.keysDown = ((0, oC.k)(this, iC), (0, oC.k)(this, XC, [40])), this.keysLeft = ((0, oC.k)(this, RC), (0, oC.k)(this, EC, [37])), this.keysRight = ((0, oC.k)(this, nC), (0, oC.k)(this, wC, [39])), this.keysReset = ((0, oC.k)(this, uC), (0, oC.k)(this, SC, [220])), this.keysZoomIn = ((0, oC.k)(this, BC), (0, oC.k)(this, sC, [187, 107])), this.keysZoomOut = ((0, oC.k)(this, ZC), (0, oC.k)(this, UC, [189, 109])), this.panningSensibility = ((0, oC.k)(this, TC), (0, oC.k)(this, dC, 50)), this.zoomingSensibility = ((0, oC.k)(this, MC), (0, oC.k)(this, IC, 25)), this.angularSpeed = ((0, oC.k)(this, eC), (0, oC.k)(this, qC, .01)), this._useAltToZoom = ((0, oC.k)(this, tC), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new AC.i, this._panDirection = new AC.i
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(CC) {
          this._useAltToZoom = CC, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const CC = this.camera.movement.input,
            DC = CC.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && DC ? CC.inputMap.splice(CC.inputMap.indexOf(DC), 1) : this._useAltToZoom && !DC && CC.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(CC) {
          CC = xC.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.YV(), this._engine = this._scene.eQ(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((DC => {
            const lC = DC.event;
            if (!lC.metaKey)
              if (DC.type === jC.b.KEYDOWN) {
                if (this._ctrlPressed = lC.ctrlKey, this._altPressed = lC.altKey, -1 !== this.keysUp.indexOf(lC.keyCode) || -1 !== this.keysDown.indexOf(lC.keyCode) || -1 !== this.keysLeft.indexOf(lC.keyCode) || -1 !== this.keysRight.indexOf(lC.keyCode) || -1 !== this.keysReset.indexOf(lC.keyCode) || -1 !== this.keysZoomIn.indexOf(lC.keyCode) || -1 !== this.keysZoomOut.indexOf(lC.keyCode)) {
                  -1 === this._keys.indexOf(lC.keyCode) && this._keys.push(lC.keyCode), lC.preventDefault && (CC || lC.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(lC.keyCode) || -1 !== this.keysDown.indexOf(lC.keyCode) || -1 !== this.keysLeft.indexOf(lC.keyCode) || -1 !== this.keysRight.indexOf(lC.keyCode) || -1 !== this.keysReset.indexOf(lC.keyCode) || -1 !== this.keysZoomIn.indexOf(lC.keyCode) || -1 !== this.keysZoomOut.indexOf(lC.keyCode)) {
              const DC = this._keys.indexOf(lC.keyCode);
              DC >= 0 && this._keys.splice(DC, 1), lC.preventDefault && (CC || lC.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const CC = this.camera,
              DC = CC.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const lC = this._rotateDirection.set(0, 0),
              oC = this._panDirection.set(0, 0);
            let aC = 0,
              PC = 0;
            for (let AC = 0; AC < this._keys.length; AC++) {
              const KC = this._keys[AC];
              if (this._keyboardConditions.key = KC, -1 === this.keysReset.indexOf(KC)) {
                const CC = DC.resolveInteraction("keyboard", this._keyboardConditions);
                if (CC)
                  if ("pan" === CC.interaction) PC = Math.max(PC, CC.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(KC) ? oC.x -= 1 : -1 !== this.keysRight.indexOf(KC) ? oC.x += 1 : -1 !== this.keysUp.indexOf(KC) ? oC.y += 1 : -1 !== this.keysDown.indexOf(KC) && (oC.y -= 1);
                  else if ("zoom" === CC.interaction) {
                  const lC = CC.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(KC) || -1 !== this.keysZoomIn.indexOf(KC) ? DC.handlers.zoom(lC) : -1 === this.keysDown.indexOf(KC) && -1 === this.keysZoomOut.indexOf(KC) || DC.handlers.zoom(-lC)
                } else "rotate" === CC.interaction && (aC = Math.max(aC, CC.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(KC) ? lC.x -= 1 : -1 !== this.keysRight.indexOf(KC) ? lC.x += 1 : -1 !== this.keysUp.indexOf(KC) ? lC.y -= 1 : -1 !== this.keysDown.indexOf(KC) && (lC.y += 1))
              } - 1 !== this.keysReset.indexOf(KC) && CC.useInputToRestoreState && CC.restoreState()
            }
            0 === lC.x && 0 === lC.y || (lC.normalize().scaleInPlace(aC), DC.handlers.rotate(lC.x, lC.y)), 0 === oC.x && 0 === oC.y || (oC.normalize().scaleInPlace(PC), DC.handlers.pan(oC.x, oC.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const AC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [(0, aC.J)()], lC = [(0, aC.J)()], PC = [(0, aC.J)()], KC = [(0, aC.J)()], LC = [(0, aC.J)()], vC = [(0, aC.J)()], bC = [(0, aC.J)()], cC = [(0, aC.J)()], hC = [(0, aC.J)()], kC = [(0, aC.J)()], QC = [(0, aC.J)()], (0, oC.g)(CC, null, QC, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: CC => "useAltToZoom" in CC,
            get: CC => CC.useAltToZoom
          },
          metadata: AC
        }, null, rC), (0, oC.g)(null, null, DC, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysUp" in CC,
            get: CC => CC.keysUp,
            set: (CC, DC) => {
              CC.keysUp = DC
            }
          },
          metadata: AC
        }, yC, iC), (0, oC.g)(null, null, lC, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysDown" in CC,
            get: CC => CC.keysDown,
            set: (CC, DC) => {
              CC.keysDown = DC
            }
          },
          metadata: AC
        }, XC, RC), (0, oC.g)(null, null, PC, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysLeft" in CC,
            get: CC => CC.keysLeft,
            set: (CC, DC) => {
              CC.keysLeft = DC
            }
          },
          metadata: AC
        }, EC, nC), (0, oC.g)(null, null, KC, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysRight" in CC,
            get: CC => CC.keysRight,
            set: (CC, DC) => {
              CC.keysRight = DC
            }
          },
          metadata: AC
        }, wC, uC), (0, oC.g)(null, null, LC, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysReset" in CC,
            get: CC => CC.keysReset,
            set: (CC, DC) => {
              CC.keysReset = DC
            }
          },
          metadata: AC
        }, SC, BC), (0, oC.g)(null, null, vC, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysZoomIn" in CC,
            get: CC => CC.keysZoomIn,
            set: (CC, DC) => {
              CC.keysZoomIn = DC
            }
          },
          metadata: AC
        }, sC, ZC), (0, oC.g)(null, null, bC, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysZoomOut" in CC,
            get: CC => CC.keysZoomOut,
            set: (CC, DC) => {
              CC.keysZoomOut = DC
            }
          },
          metadata: AC
        }, UC, TC), (0, oC.g)(null, null, cC, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: CC => "panningSensibility" in CC,
            get: CC => CC.panningSensibility,
            set: (CC, DC) => {
              CC.panningSensibility = DC
            }
          },
          metadata: AC
        }, dC, MC), (0, oC.g)(null, null, hC, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: CC => "zoomingSensibility" in CC,
            get: CC => CC.zoomingSensibility,
            set: (CC, DC) => {
              CC.zoomingSensibility = DC
            }
          },
          metadata: AC
        }, IC, eC), (0, oC.g)(null, null, kC, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: CC => "angularSpeed" in CC,
            get: CC => CC.angularSpeed,
            set: (CC, DC) => {
              CC.angularSpeed = DC
            }
          },
          metadata: AC
        }, qC, tC), AC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AC
        })
      })(), CC
    })();
    EC.b.ArcRotateCameraKeyboardMoveInput = SC;
    var BC = lC(39854),
      sC = lC(42730);
    let ZC = (() => {
      var CC;
      let DC, lC, PC, LC = [],
        vC = [],
        cC = [],
        kC = [],
        QC = [],
        rC = [];
      return CC = class {
        constructor() {
          this.wheelPrecision = (0, oC.k)(this, LC, 3), this.zoomToMouseLocation = ((0, oC.k)(this, vC), (0, oC.k)(this, cC, !1)), this.wheelDeltaPercentage = ((0, oC.k)(this, kC), (0, oC.k)(this, QC, 0)), this.customComputeDeltaFromMouseWheel = ((0, oC.k)(this, rC), null), this._viewOffset = new AC.k(0, 0, 0), this._globalOffset = new AC.k(0, 0, 0), this._inertialPanning = AC.k.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(CC, DC) {
          let lC;
          const oC = .01 * CC * this.wheelDeltaPercentage * DC;
          return lC = CC > 0 ? oC / (1 + this.wheelDeltaPercentage) : oC * (1 + this.wheelDeltaPercentage), lC
        }
        attachControl(CC) {
          CC = xC.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = DC => {
            if (DC.type !== bC.c.POINTERWHEEL) return;
            const lC = DC.event;
            let oC;
            const aC = lC.deltaMode === sC.d.DOM_DELTA_LINE ? 40 : 1,
              PC = -lC.deltaY * aC;
            if (this.customComputeDeltaFromMouseWheel) oC = this.customComputeDeltaFromMouseWheel(PC, this, lC);
            else if (this.wheelDeltaPercentage) {
              if (oC = this._computeDeltaFromMouseWheelLegacyEvent(PC, this.camera.radius), oC > 0) {
                const CC = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let DC = this.camera.radius,
                  lC = CC + oC;
                for (let oC = 0; oC < 20 && !(DC <= lC) && !(Math.abs(lC * this.camera.inertia) < .001); oC++) DC -= lC, lC *= this.camera.inertia;
                DC = (0, KC.Clamp)(DC, 0, Number.MAX_VALUE), oC = this._computeDeltaFromMouseWheelLegacyEvent(PC, DC)
              }
            } else {
              const CC = this.camera.movement.input.getEntry("wheel", "zoom");
              oC = PC * (CC?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            oC && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(oC)) : this.camera.movement.zoomAccumulatedPixels += oC), lC.preventDefault && (CC || lC.preventDefault())
          }, this._observer = this.camera.YV()._inputManager._addCameraPointerObserver(this._wheel, bC.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.pCC(0)
        }
        detachControl() {
          this._observer && (this.camera.YV()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const CC = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(CC.inertialAlphaOffset) + Math.abs(CC.inertialBetaOffset) + Math.abs(CC.inertialRadiusOffset)) {
            this._updateHitPlane(), CC.target.addInPlace(this._inertialPanning), CC.radius -= this._zoomToMouseRadiusOffset;
            const DC = CC.movement.getFrameIndependentDecay(CC.inertia);
            this._inertialPanning.scaleInPlace(DC), this._zoomToMouseRadiusOffset *= DC, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < hC.c && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const CC = this.camera,
            DC = CC.target.subtract(CC.position);
          this._hitPlane = BC.c.FromPositionAndNormal(CC.target, DC)
        }
        _getPosition() {
          const CC = this.camera,
            DC = CC.YV(),
            lC = DC.createPickingRay(DC.pointerX, DC.pointerY, AC.d.Identity(), CC, !1);
          0 === CC.targetScreenOffset.x && 0 === CC.targetScreenOffset.y || (this._viewOffset.set(CC.targetScreenOffset.x, CC.targetScreenOffset.y, 0), CC.getViewMatrix().invertToRef(CC._cameraTransformMatrix), this._globalOffset = AC.k.TransformNormal(this._viewOffset, CC._cameraTransformMatrix), lC.origin.addInPlace(this._globalOffset));
          let oC = 0;
          return this._hitPlane && (oC = lC.intersectsPlane(this._hitPlane) ?? 0), lC.origin.addInPlace(lC.direction.scaleInPlace(oC))
        }
        _zoomToMouse(CC) {
          const DC = this.camera,
            lC = 1 - DC.inertia,
            oC = DC.movement.getFrameIndependentInputScale(DC.inertia);
          if (DC.lowerRadiusLimit) {
            const aC = DC.lowerRadiusLimit ?? 0;
            DC.radius - (this._zoomToMouseRadiusOffset + CC * oC) / lC < aC && (CC = ((DC.radius - aC) * lC - this._zoomToMouseRadiusOffset) / oC)
          }
          if (DC.upperRadiusLimit) {
            const aC = DC.upperRadiusLimit ?? 0;
            DC.radius - (this._zoomToMouseRadiusOffset + CC * oC) / lC > aC && (CC = ((DC.radius - aC) * lC - this._zoomToMouseRadiusOffset) / oC)
          }
          const aC = CC / lC / DC.radius,
            PC = this._getPosition(),
            KC = AC.g.tQ[6];
          PC.subtractToRef(DC.target, KC), KC.scaleInPlace(aC), KC.scaleInPlace(lC), KC.scaleInPlace(oC), this._inertialPanning.addInPlace(KC), this._zoomToMouseRadiusOffset += CC * oC
        }
        _zeroIfClose(CC) {
          Math.abs(CC.x) < hC.c && (CC.x = 0), Math.abs(CC.y) < hC.c && (CC.y = 0), Math.abs(CC.z) < hC.c && (CC.z = 0)
        }
      }, (() => {
        const AC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [(0, aC.J)()], lC = [(0, aC.J)()], PC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelPrecision" in CC,
            get: CC => CC.wheelPrecision,
            set: (CC, DC) => {
              CC.wheelPrecision = DC
            }
          },
          metadata: AC
        }, LC, vC), (0, oC.g)(null, null, lC, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: CC => "zoomToMouseLocation" in CC,
            get: CC => CC.zoomToMouseLocation,
            set: (CC, DC) => {
              CC.zoomToMouseLocation = DC
            }
          },
          metadata: AC
        }, cC, kC), (0, oC.g)(null, null, PC, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelDeltaPercentage" in CC,
            get: CC => CC.wheelDeltaPercentage,
            set: (CC, DC) => {
              CC.wheelDeltaPercentage = DC
            }
          },
          metadata: AC
        }, QC, rC), AC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AC
        })
      })(), CC
    })();
    EC.b.ArcRotateCameraMouseWheelInput = ZC;
    var UC, TC, dC = lC(42405);
    class MC extends EC.d {
      constructor(CC) {
        super(CC)
      }
      addMouseWheel() {
        return this.add(new ZC), this
      }
      addPointers() {
        return this.add(new uC), this
      }
      addKeyboard() {
        return this.add(new SC), this
      }
    }(UC = MC.prototype).addVRDeviceOrientation ?? (UC.addVRDeviceOrientation = (0, dC.i)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (TC = MC.prototype).addGamepad ?? (TC.addGamepad = (0, dC.i)("ArcRotateCameraInputsManager", "addGamepad"));
    var IC = lC(39182),
      eC = lC(42774),
      qC = lC(42778);
    class tC extends eC.d {
      constructor(CC, DC, lC) {
        super(CC, DC, lC), this.input = new qC.e({
          pan: (CC, DC) => {
            this.panAccumulatedPixels.x += CC, this.panAccumulatedPixels.y += DC
          },
          rotate: (CC, DC) => {
            this.rotationAccumulatedPixels.x += CC, this.rotationAccumulatedPixels.y += DC
          },
          zoom: CC => {
            this.zoomAccumulatedPixels += CC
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

    function FC(CC, DC) {
      return isNaN(CC) ? DC : CC
    }
    let JC = (() => {
        var CC;
        let DC, lC, LC, bC, cC, QC, rC, EC, nC, wC, uC, jC, SC, BC, sC, ZC, UC, TC, dC, IC, eC, qC, JC, OC, VC, HC, WC, mC, fC = RC.f,
          GC = [],
          gC = [],
          zC = [],
          YC = [],
          NC = [],
          pC = [],
          CD = [],
          DD = [],
          lD = [],
          oD = [],
          aD = [],
          PD = [],
          AD = [],
          KD = [],
          LD = [],
          vD = [],
          bD = [],
          cD = [],
          hD = [],
          kD = [],
          QD = [],
          rD = [],
          yD = [],
          iD = [],
          XD = [],
          RD = [],
          ED = [],
          xD = [],
          nD = [],
          wD = [],
          uD = [],
          jD = [],
          SD = [],
          BD = [],
          sD = [],
          ZD = [],
          UD = [],
          TD = [],
          dD = [],
          MD = [],
          ID = [],
          eD = [],
          qD = [],
          tD = [],
          FD = [],
          JD = [],
          OD = [];
        return CC = class extends fC {
          get target() {
            return this.Sc
          }
          set target(CC) {
            this.setTarget(CC)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(CC) {
            CC && this.setTarget(CC)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(CC) {
            this.setPosition(CC)
          }
          set upVector(CC) {
            this._upToYMatrix || (this._yToUpMatrix = new AC.d, this._upToYMatrix = new AC.d, this._upVector = AC.k.Zero()), CC.normalize(), this._upVector.mF(CC), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            AC.d.RotationAlignToRef(AC.k.UpReadOnly, this._upVector, this._yToUpMatrix), AC.d.RotationAlignToRef(this._upVector, AC.k.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const CC = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(CC) < this._rotationEpsilon ? 0 : CC
          }
          set inertialAlphaOffset(CC) {
            this._inertialAlphaOffset = CC, 0 === CC && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const CC = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(CC) < this._rotationEpsilon ? 0 : CC
          }
          set inertialBetaOffset(CC) {
            this._inertialBetaOffset = CC, 0 === CC && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const CC = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(CC) < this._rotationEpsilon ? 0 : CC
          }
          set inertialRadiusOffset(CC) {
            this._inertialRadiusOffset = CC, 0 === CC && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(CC) {
            this._panningInertia = CC, this.movement && (this.movement.panInertia = CC)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(CC) {
            this._inertia = CC, this.movement && (this.movement.rotationInertia = CC, this.movement.zoomInertia = CC)
          }
          get angularSensibilityX() {
            const CC = this.inputs.attached.pointers;
            return CC ? CC.angularSensibilityX : 0
          }
          set angularSensibilityX(CC) {
            const DC = this.inputs.attached.pointers;
            DC && (DC.angularSensibilityX = CC)
          }
          get angularSensibilityY() {
            const CC = this.inputs.attached.pointers;
            return CC ? CC.angularSensibilityY : 0
          }
          set angularSensibilityY(CC) {
            const DC = this.inputs.attached.pointers;
            DC && (DC.angularSensibilityY = CC)
          }
          get pinchPrecision() {
            const CC = this.inputs.attached.pointers;
            return CC ? CC.pinchPrecision : 0
          }
          set pinchPrecision(CC) {
            const DC = this.inputs.attached.pointers;
            DC && (DC.pinchPrecision = CC)
          }
          get pinchDeltaPercentage() {
            const CC = this.inputs.attached.pointers;
            return CC ? CC.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(CC) {
            const DC = this.inputs.attached.pointers;
            DC && (DC.pinchDeltaPercentage = CC)
          }
          get useNaturalPinchZoom() {
            const CC = this.inputs.attached.pointers;
            return !!CC && CC.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(CC) {
            const DC = this.inputs.attached.pointers;
            DC && (DC.useNaturalPinchZoom = CC)
          }
          get panningSensibility() {
            const CC = this.inputs.attached.pointers;
            return CC ? CC.panningSensibility : 0
          }
          set panningSensibility(CC) {
            const DC = this.inputs.attached.pointers;
            DC && (DC.panningSensibility = CC)
          }
          get keysUp() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysUp : []
          }
          set keysUp(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysUp = CC)
          }
          get keysDown() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysDown : []
          }
          set keysDown(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysDown = CC)
          }
          get keysLeft() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysLeft : []
          }
          set keysLeft(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysLeft = CC)
          }
          get keysRight() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysRight : []
          }
          set keysRight(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysRight = CC)
          }
          get wheelPrecision() {
            const CC = this.inputs.attached.mousewheel;
            return CC ? CC.wheelPrecision : 0
          }
          set wheelPrecision(CC) {
            const DC = this.inputs.attached.mousewheel;
            DC && (DC.wheelPrecision = CC)
          }
          get zoomToMouseLocation() {
            const CC = this.inputs.attached.mousewheel;
            return !!CC && CC.zoomToMouseLocation
          }
          set zoomToMouseLocation(CC) {
            const DC = this.inputs.attached.mousewheel;
            DC && (DC.zoomToMouseLocation = CC)
          }
          get wheelDeltaPercentage() {
            const CC = this.inputs.attached.mousewheel;
            return CC ? CC.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(CC) {
            const DC = this.inputs.attached.mousewheel;
            DC && (DC.wheelDeltaPercentage = CC)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(CC) {
            this._useCtrlForPanningInternal = CC;
            const DC = this.movement.input,
              lC = DC.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !CC && lC ? DC.inputMap.splice(DC.inputMap.indexOf(lC), 1) : CC && !lC && DC.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const oC = DC.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !CC && oC ? DC.inputMap.splice(DC.inputMap.indexOf(oC), 1) : CC && !oC && DC.addEntry({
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
          set _panningMouseButton(CC) {
            this._panningMouseButtonInternal = CC;
            const DC = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            DC && (DC.button = CC)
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
          set useBouncingBehavior(CC) {
            CC !== this.useBouncingBehavior && (CC ? (this._bouncingBehavior = new yC, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(CC) {
            CC !== this.useFramingBehavior && (CC ? (this._framingBehavior = new iC, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(CC) {
            CC !== this.useAutoRotationBehavior && (CC ? (this._autoRotationBehavior = new kC, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(CC, DC, lC, aC, KC, LC) {
            var vC;
            let bC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(CC, AC.k.Zero(), LC, bC), vC = this, this.alpha = ((0, oC.k)(this, GC), (0, oC.k)(this, gC, void 0)), this.beta = ((0, oC.k)(this, zC), (0, oC.k)(this, YC, void 0)), this.radius = ((0, oC.k)(this, NC), (0, oC.k)(this, pC, void 0)), this.overrideCloneAlphaBetaRadius = ((0, oC.k)(this, CD), (0, oC.k)(this, DD, void 0)), this.Sc = ((0, oC.k)(this, lD), (0, oC.k)(this, oD, void 0)), this._targetHost = ((0, oC.k)(this, aD), (0, oC.k)(this, PD, void 0)), this._upToYMatrix = (0, oC.k)(this, AD), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, oC.k)(this, KD, null), this.upperAlphaLimit = ((0, oC.k)(this, LD), (0, oC.k)(this, vD, null)), this.lowerBetaLimit = ((0, oC.k)(this, bD), (0, oC.k)(this, cD, .01)), this.upperBetaLimit = ((0, oC.k)(this, hD), (0, oC.k)(this, kD, Math.PI - .01)), this.lowerRadiusLimit = ((0, oC.k)(this, QD), (0, oC.k)(this, rD, null)), this.upperRadiusLimit = ((0, oC.k)(this, yD), (0, oC.k)(this, iD, null)), this.lowerTargetYLimit = ((0, oC.k)(this, XD), (0, oC.k)(this, RD, -1 / 0)), this.inertialPanningX = ((0, oC.k)(this, ED), (0, oC.k)(this, xD, 0)), this.inertialPanningY = ((0, oC.k)(this, nD), (0, oC.k)(this, wD, 0)), this.pinchToPanMaxDistance = ((0, oC.k)(this, uD), (0, oC.k)(this, jD, 20)), this.panningDistanceLimit = ((0, oC.k)(this, SD), (0, oC.k)(this, BD, null)), this.panningOriginTarget = ((0, oC.k)(this, sD), (0, oC.k)(this, ZD, AC.k.Zero())), this._panningInertia = ((0, oC.k)(this, UD), .9), this._inertia = .9, this.zoomOnFactor = (0, oC.k)(this, TD, 1), this.targetScreenOffset = ((0, oC.k)(this, dD), (0, oC.k)(this, MD, AC.i.Zero())), this.allowUpsideDown = ((0, oC.k)(this, ID), (0, oC.k)(this, eD, !0)), this.useInputToRestoreState = ((0, oC.k)(this, qD), (0, oC.k)(this, tD, !0)), this.restoreStateInterpolationFactor = ((0, oC.k)(this, FD), (0, oC.k)(this, JD, 0)), this._currentInterpolationFactor = ((0, oC.k)(this, OD), 0), this._viewMatrix = new AC.d, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new AC.k(1, 1, 0), this._transformedDirection = new AC.k, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new PC.c, this.checkCollisions = !1, this.collisionRadius = new AC.k(.5, .5, .5), this._previousPosition = AC.k.Zero(), this._collisionVelocity = AC.k.Zero(), this._newPosition = AC.k.Zero(), this._computationVector = AC.k.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new AC.k(NaN, NaN, NaN), this._goalTargetScreenOffset = new AC.i(NaN, NaN), this._onCollisionPositionChange = function(CC, DC) {
              let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              lC ? (vC.setPosition(DC), vC.Mh && vC.Mh(lC)) : vC._previousPosition.mF(vC._position);
              const oC = Math.cos(vC.alpha),
                aC = Math.sin(vC.alpha),
                PC = Math.cos(vC.beta);
              let AC = Math.sin(vC.beta);
              0 === AC && (AC = 1e-4);
              const KC = vC._getTargetPosition();
              vC._computationVector.ZDC(vC.radius * oC * AC, vC.radius * PC, vC.radius * aC * AC), KC.addToRef(vC._computationVector, vC._newPosition), vC._position.mF(vC._newPosition);
              let LC = vC.upVector;
              vC.allowUpsideDown && vC.beta < 0 && (LC = LC.clone(), LC = LC.gr()), vC._computeViewMatrix(vC._position, KC, LC), vC._viewMatrix.addAtIndex(12, vC.targetScreenOffset.x), vC._viewMatrix.addAtIndex(13, vC.targetScreenOffset.y), vC._collisionTriggered = !1
            }, this.Sc = AC.k.Zero(), KC && this.setTarget(KC), this.alpha = DC, this.beta = lC, this.radius = aC, this.getViewMatrix(), this.inputs = new MC(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new tC(this.YV(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Sc = new AC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = AC.i.Zero()
          }
          _updateCache(CC) {
            CC || super._updateCache(), this._cache.Sc.mF(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.mF(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const CC = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? CC.addToRef(this._targetBoundingCenter, this.Sc) : this.Sc.mF(CC)
            }
            const CC = this._getLockedTargetPosition();
            return CC || this.Sc
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > hC.c && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              PC = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != PC ? this._currentInterpolationFactor = PC : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = FC(CC, this._goalAlpha), this._goalBeta = FC(DC, this._goalBeta), this._goalRadius = FC(lC, this._goalRadius), this._goalTarget.set(FC(oC.x, this._goalTarget.x), FC(oC.y, this._goalTarget.y), FC(oC.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(FC(aC.x, this._goalTargetScreenOffset.x), FC(aC.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, KC.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, KC.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, KC.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, KC.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Sc.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(CC, DC) {
            let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const aC = arguments;
            DC = xC.j.BackCompatCameraNoPreventDefault(aC), this._useCtrlForPanning = lC, this._panningMouseButton = oC, "boolean" === typeof aC[0] && (aC.length > 1 && (this._useCtrlForPanning = aC[1]), aC.length > 2 && (this._panningMouseButton = aC[2])), this.inputs.attachElement(DC), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(CC, DC, lC) {
            const oC = this.invertRotation ? -1 : 1;
            let aC = CC * this._calculateHandednessMultiplier();
            this.beta < 0 && (aC *= -1), this.alpha += aC * oC, this.beta += DC * oC, this.radius -= lC
          }
          _applyPanDelta(CC, DC) {
            const lC = AC.g.tQ[0].ZDC(CC, DC, DC);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), lC.multiplyInPlace(this.panningAxis), AC.k.TransformNormalToRef(lC, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const CC = this.upVector,
                DC = AC.k.CrossToRef(this._transformedDirection, CC, this._transformedDirection);
              AC.k.CrossToRef(CC, DC, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Sc);
                AC.k.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Sc.mF(this._transformedDirection)
              } else {
                if (this.parent) {
                  const CC = AC.g.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(CC), CC.transposeToRef(CC), AC.k.TransformCoordinatesToRef(this._transformedDirection, CC, this._transformedDirection)
                }
                this.Sc.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let CC = !1;
            this.movement.computeCurrentFrameDeltas();
            const DC = this.movement.rotationDeltaCurrentFrame,
              lC = this.movement.zoomDeltaCurrentFrame,
              oC = this.movement.panDeltaCurrentFrame;
            if (0 === DC.x && 0 === DC.y && 0 === lC && 0 === oC.x && 0 === oC.y || (CC = !0, 0 === DC.x && 0 === DC.y && 0 === lC || this._applyRotationAndZoomDelta(DC.x, DC.y, lC), 0 === oC.x && 0 === oC.y || this._applyPanDelta(oC.x, oC.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), CC = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const DC = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < DC && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < DC && (this.inertialPanningY = 0), CC = !0
            }
            if (CC) this.stopInterpolation();
            else if (this._isInterpolating) {
              let CC = !1;
              const DC = this._scene.eQ().getDeltaTime() / 1e3,
                lC = 1 - Math.pow(2, -DC / this._currentInterpolationFactor),
                oC = FC(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const DC = AC.g.tQ[0].set(FC(this._goalTarget.x, this.Sc.x), FC(this._goalTarget.y, this.Sc.y), FC(this._goalTarget.z, this.Sc.z));
                AC.k.LerpToRef(this.target, DC, lC, this.Sc), 10 * AC.k.Distance(this.target, DC) / oC < hC.c ? (this._goalTarget.set(NaN, NaN, NaN), this.target.mF(DC), this.setTarget(this.target, !1, !0, !0)) : CC = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const DC = AC.e.RotationAlphaBetaGammaToRef(FC(this._goalAlpha, this.alpha), FC(this._goalBeta, this.beta), 0, AC.g.Quaternion[0]),
                  oC = AC.e.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, AC.g.Quaternion[1]),
                  aC = AC.e.SlerpToRef(oC, DC, lC, AC.g.Quaternion[2]);
                aC.normalize();
                const PC = aC.toAlphaBetaGammaToRef(AC.g.tQ[0]);
                if (this.alpha = PC.x, this.beta = PC.y, aC.isApprox(DC, hC.c / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const CC = DC.toAlphaBetaGammaToRef(AC.g.tQ[0]);
                  this.alpha = CC.x, this.beta = CC.y
                } else CC = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (oC - this.radius) * lC, Math.abs(oC / this.radius - 1) < hC.c ? (this._goalRadius = NaN, this.radius = oC) : CC = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const DC = AC.g.Vector2[0].set(FC(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), FC(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                AC.i.LerpToRef(this.targetScreenOffset, DC, lC, this.targetScreenOffset), AC.i.Distance(this.targetScreenOffset, DC) < hC.c ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.mF(DC)) : CC = !0
              }
              this._isInterpolating = CC
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || AC.k.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const CC = this.alpha;
            var DC, lC;
            this.alpha = function(CC) {
              let DC = Math.PI / 2;
              return 0 === CC.x && 0 === CC.z || (DC = Math.acos(CC.x / Math.sqrt(Math.pow(CC.x, 2) + Math.pow(CC.z, 2)))), CC.z < 0 && (DC = 2 * Math.PI - DC), DC
            }(this._computationVector), this.beta = (DC = this._computationVector.y, lC = this.radius, Math.acos(DC / lC));
            const oC = Math.round((CC - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * oC * Math.PI, this._checkLimits()
          }
          setPosition(CC) {
            this._position.equals(CC) || (this._position.mF(CC), this.rebuildAnglesAndRadius())
          }
          setTarget(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (oC = this.overrideCloneAlphaBetaRadius ?? oC, CC.computeWorldMatrix) DC && CC.cW ? this._targetBoundingCenter = CC.cW().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, CC.computeWorldMatrix(), this._targetHost = CC, this.Sc = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const DC = CC,
                oC = this._getTargetPosition();
              if (oC && !lC && oC.equals(DC)) return;
              this._targetHost = null, this.Sc = DC, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            oC || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const CC = Math.cos(this.alpha),
              DC = Math.sin(this.alpha),
              lC = Math.cos(this.beta);
            let oC = Math.sin(this.beta);
            0 === oC && (oC = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const aC = this._getTargetPosition();
            if (this._computationVector.ZDC(this.radius * CC * oC, this.radius * lC, this.radius * DC * oC), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || AC.k.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), aC.addToRef(this._computationVector, this._newPosition), this.YV().collisionsEnabled && this.checkCollisions) {
              const CC = this.YV().collisionCoordinator;
              this._collider || (this._collider = CC.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, CC.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.mF(this._newPosition);
              let CC = this.upVector;
              this.allowUpsideDown && oC < 0 && (CC = CC.gr()), this._computeViewMatrix(this._position, aC, CC), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.mF(aC), this._viewMatrix
          }
          zoomOn(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            CC = CC || this.YV().meshes;
            const lC = vC.b.MinMax(CC);
            let oC = this._calculateLowerRadiusFromModelBoundingSphere(lC.min, lC.max);
            if (oC = Math.max(Math.min(oC, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = oC * this.zoomOnFactor, this.mode === XC.d.ORTHOGRAPHIC_CAMERA) {
              const CC = this.YV().eQ().getAspectRatio(this),
                DC = oC * this.zoomOnFactor / 2;
              this.orthoLeft = -DC * CC, this.orthoRight = DC * CC, this.orthoBottom = -DC, this.orthoTop = DC
            }
            this.focusOn({
              min: lC.min,
              max: lC.max,
              distance: oC
            }, DC)
          }
          focusOn(CC) {
            let DC, lC, oC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === CC.min) {
              const oC = CC || this.YV().meshes;
              DC = vC.b.MinMax(oC), lC = AC.k.Distance(DC.min, DC.max)
            } else {
              DC = CC, lC = CC.distance
            }
            this.Sc = vC.b.Center(DC), oC || (this.maxZ = 2 * lC)
          }
          createRigCamera(DC, lC) {
            let oC = 0;
            switch (this.cameraRigMode) {
              case XC.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case XC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case XC.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case XC.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case XC.d.RIG_MODE_VR:
                oC = this._cameraRigParams.stereoHalfAngle * (0 === lC ? 1 : -1);
                break;
              case XC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                oC = this._cameraRigParams.stereoHalfAngle * (0 === lC ? -1 : 1)
            }
            const aC = new CC(DC, this.alpha + oC, this.beta, this.radius, this.Sc, this.YV());
            return aC._cameraRigParams = {}, aC.isRigCamera = !0, aC.rigParent = this, aC.upVector = this.upVector, aC.mode = this.mode, aC.orthoLeft = this.orthoLeft, aC.orthoRight = this.orthoRight, aC.orthoBottom = this.orthoBottom, aC.orthoTop = this.orthoTop, aC
          }
          _updateRigCameras() {
            const CC = this._rigCameras[0],
              DC = this._rigCameras[1];
            switch (CC.beta = DC.beta = this.beta, this.cameraRigMode) {
              case XC.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case XC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case XC.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case XC.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case XC.d.RIG_MODE_VR:
                CC.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, DC.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case XC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                CC.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, DC.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(CC, DC) {
            let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const oC = AC.k.Distance(CC, DC),
              aC = this.YV().eQ().getAspectRatio(this),
              PC = Math.tan(this.fov / 2),
              KC = PC * aC,
              LC = .5 * oC * lC,
              vC = LC * Math.sqrt(1 + 1 / (KC * KC)),
              bC = LC * Math.sqrt(1 + 1 / (PC * PC));
            return Math.max(vC, bC)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(fC[Symbol.metadata] ?? null) : void 0;
          DC = [(0, aC.J)()], lC = [(0, aC.J)()], LC = [(0, aC.J)()], bC = [(0, aC.J)()], cC = [(0, aC.F)("target")], QC = [(0, aC.x)("targetHost")], rC = [(0, aC.J)()], EC = [(0, aC.J)()], nC = [(0, aC.J)()], wC = [(0, aC.J)()], uC = [(0, aC.J)()], jC = [(0, aC.J)()], SC = [(0, aC.J)()], BC = [(0, aC.J)()], sC = [(0, aC.J)()], ZC = [(0, aC.J)()], UC = [(0, aC.J)()], TC = [(0, aC.J)()], dC = [(0, aC.J)()], IC = [(0, aC.J)()], eC = [(0, aC.F)()], qC = [(0, aC.J)()], JC = [(0, aC.J)()], OC = [(0, aC.J)()], VC = [(0, aC.B)()], HC = [(0, aC.J)()], WC = [(0, aC.J)()], mC = [(0, aC.J)()], (0, oC.g)(CC, null, rC, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: CC => "inertialAlphaOffset" in CC,
              get: CC => CC.inertialAlphaOffset
            },
            metadata: PC
          }, null, GC), (0, oC.g)(CC, null, EC, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: CC => "inertialBetaOffset" in CC,
              get: CC => CC.inertialBetaOffset
            },
            metadata: PC
          }, null, GC), (0, oC.g)(CC, null, nC, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: CC => "inertialRadiusOffset" in CC,
              get: CC => CC.inertialRadiusOffset
            },
            metadata: PC
          }, null, GC), (0, oC.g)(CC, null, qC, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: CC => "panningInertia" in CC,
              get: CC => CC.panningInertia
            },
            metadata: PC
          }, null, GC), (0, oC.g)(CC, null, JC, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: CC => "zoomToMouseLocation" in CC,
              get: CC => CC.zoomToMouseLocation
            },
            metadata: PC
          }, null, GC), (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: CC => "alpha" in CC,
              get: CC => CC.alpha,
              set: (CC, DC) => {
                CC.alpha = DC
              }
            },
            metadata: PC
          }, gC, zC), (0, oC.g)(null, null, lC, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: CC => "beta" in CC,
              get: CC => CC.beta,
              set: (CC, DC) => {
                CC.beta = DC
              }
            },
            metadata: PC
          }, YC, NC), (0, oC.g)(null, null, LC, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: CC => "radius" in CC,
              get: CC => CC.radius,
              set: (CC, DC) => {
                CC.radius = DC
              }
            },
            metadata: PC
          }, pC, CD), (0, oC.g)(null, null, bC, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: CC => "overrideCloneAlphaBetaRadius" in CC,
              get: CC => CC.overrideCloneAlphaBetaRadius,
              set: (CC, DC) => {
                CC.overrideCloneAlphaBetaRadius = DC
              }
            },
            metadata: PC
          }, DD, lD), (0, oC.g)(null, null, cC, {
            kind: "field",
            name: "Sc",
            static: !1,
            private: !1,
            access: {
              has: CC => "Sc" in CC,
              get: CC => CC.Sc,
              set: (CC, DC) => {
                CC.Sc = DC
              }
            },
            metadata: PC
          }, oD, aD), (0, oC.g)(null, null, QC, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: CC => "_targetHost" in CC,
              get: CC => CC._targetHost,
              set: (CC, DC) => {
                CC._targetHost = DC
              }
            },
            metadata: PC
          }, PD, AD), (0, oC.g)(null, null, wC, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: CC => "lowerAlphaLimit" in CC,
              get: CC => CC.lowerAlphaLimit,
              set: (CC, DC) => {
                CC.lowerAlphaLimit = DC
              }
            },
            metadata: PC
          }, KD, LD), (0, oC.g)(null, null, uC, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: CC => "upperAlphaLimit" in CC,
              get: CC => CC.upperAlphaLimit,
              set: (CC, DC) => {
                CC.upperAlphaLimit = DC
              }
            },
            metadata: PC
          }, vD, bD), (0, oC.g)(null, null, jC, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: CC => "lowerBetaLimit" in CC,
              get: CC => CC.lowerBetaLimit,
              set: (CC, DC) => {
                CC.lowerBetaLimit = DC
              }
            },
            metadata: PC
          }, cD, hD), (0, oC.g)(null, null, SC, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: CC => "upperBetaLimit" in CC,
              get: CC => CC.upperBetaLimit,
              set: (CC, DC) => {
                CC.upperBetaLimit = DC
              }
            },
            metadata: PC
          }, kD, QD), (0, oC.g)(null, null, BC, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: CC => "lowerRadiusLimit" in CC,
              get: CC => CC.lowerRadiusLimit,
              set: (CC, DC) => {
                CC.lowerRadiusLimit = DC
              }
            },
            metadata: PC
          }, rD, yD), (0, oC.g)(null, null, sC, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: CC => "upperRadiusLimit" in CC,
              get: CC => CC.upperRadiusLimit,
              set: (CC, DC) => {
                CC.upperRadiusLimit = DC
              }
            },
            metadata: PC
          }, iD, XD), (0, oC.g)(null, null, ZC, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: CC => "lowerTargetYLimit" in CC,
              get: CC => CC.lowerTargetYLimit,
              set: (CC, DC) => {
                CC.lowerTargetYLimit = DC
              }
            },
            metadata: PC
          }, RD, ED), (0, oC.g)(null, null, UC, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: CC => "inertialPanningX" in CC,
              get: CC => CC.inertialPanningX,
              set: (CC, DC) => {
                CC.inertialPanningX = DC
              }
            },
            metadata: PC
          }, xD, nD), (0, oC.g)(null, null, TC, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: CC => "inertialPanningY" in CC,
              get: CC => CC.inertialPanningY,
              set: (CC, DC) => {
                CC.inertialPanningY = DC
              }
            },
            metadata: PC
          }, wD, uD), (0, oC.g)(null, null, dC, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: CC => "pinchToPanMaxDistance" in CC,
              get: CC => CC.pinchToPanMaxDistance,
              set: (CC, DC) => {
                CC.pinchToPanMaxDistance = DC
              }
            },
            metadata: PC
          }, jD, SD), (0, oC.g)(null, null, IC, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: CC => "panningDistanceLimit" in CC,
              get: CC => CC.panningDistanceLimit,
              set: (CC, DC) => {
                CC.panningDistanceLimit = DC
              }
            },
            metadata: PC
          }, BD, sD), (0, oC.g)(null, null, eC, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: CC => "panningOriginTarget" in CC,
              get: CC => CC.panningOriginTarget,
              set: (CC, DC) => {
                CC.panningOriginTarget = DC
              }
            },
            metadata: PC
          }, ZD, UD), (0, oC.g)(null, null, OC, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: CC => "zoomOnFactor" in CC,
              get: CC => CC.zoomOnFactor,
              set: (CC, DC) => {
                CC.zoomOnFactor = DC
              }
            },
            metadata: PC
          }, TD, dD), (0, oC.g)(null, null, VC, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: CC => "targetScreenOffset" in CC,
              get: CC => CC.targetScreenOffset,
              set: (CC, DC) => {
                CC.targetScreenOffset = DC
              }
            },
            metadata: PC
          }, MD, ID), (0, oC.g)(null, null, HC, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: CC => "allowUpsideDown" in CC,
              get: CC => CC.allowUpsideDown,
              set: (CC, DC) => {
                CC.allowUpsideDown = DC
              }
            },
            metadata: PC
          }, eD, qD), (0, oC.g)(null, null, WC, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: CC => "useInputToRestoreState" in CC,
              get: CC => CC.useInputToRestoreState,
              set: (CC, DC) => {
                CC.useInputToRestoreState = DC
              }
            },
            metadata: PC
          }, tD, FD), (0, oC.g)(null, null, mC, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: CC => "restoreStateInterpolationFactor" in CC,
              get: CC => CC.restoreStateInterpolationFactor,
              set: (CC, DC) => {
                CC.restoreStateInterpolationFactor = DC
              }
            },
            metadata: PC
          }, JD, OD), PC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PC
          })
        })(), CC
      })(),
      OC = !1;
    OC || (OC = !0, LC.c.AddNodeConstructor("ArcRotateCamera", ((CC, DC) => () => new JC(CC, 0, 0, 1, AC.k.Zero(), DC))), (0, IC.f)("BABYLON.ArcRotateCamera", JC))
  },
  42788: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC.d
    });
    var oC = lC(42796);
    (0, oC.h)()
  },
  42796: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC,
      h: () => hC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(39144),
      AC = lC(39268),
      KC = lC(42801),
      LC = lC(42763),
      vC = lC(39182);
    let bC = (() => {
        var CC;
        let DC, lC, LC = KC.e,
          vC = [],
          bC = [],
          cC = [],
          hC = [];
        return CC = class extends LC {
          constructor(CC, DC, lC, aC) {
            super(CC, lC, aC), this.groundColor = (0, oC.k)(this, vC, new AC.e(0, 0, 0)), this.direction = ((0, oC.k)(this, bC), (0, oC.k)(this, cC, void 0)), (0, oC.k)(this, hC), this.direction = DC || PC.k.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(CC) {
            return this.direction = PC.k.Normalize(CC.subtract(PC.k.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(CC, DC) {
            const lC = PC.k.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", lC.x, lC.y, lC.z, 0, DC), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), DC), this
          }
          transferToNodeMaterialEffect(CC, DC) {
            const lC = PC.k.Normalize(this.direction);
            return CC.setFloat3(DC, lC.x, lC.y, lC.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = PC.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return KC.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(CC, DC) {
            CC["HEMILIGHT" + DC] = !0
          }
        }, (() => {
          const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(LC[Symbol.metadata] ?? null) : void 0;
          DC = [(0, aC.l)()], lC = [(0, aC.F)()], (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "groundColor" in CC,
              get: CC => CC.groundColor,
              set: (CC, DC) => {
                CC.groundColor = DC
              }
            },
            metadata: PC
          }, vC, bC), (0, oC.g)(null, null, lC, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: CC => "direction" in CC,
              get: CC => CC.direction,
              set: (CC, DC) => {
                CC.direction = DC
              }
            },
            metadata: PC
          }, cC, hC), PC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PC
          })
        })(), CC
      })(),
      cC = !1;

    function hC() {
      cC || (cC = !0, LC.c.AddNodeConstructor("Light_Type_3", ((CC, DC) => () => new bC(CC, PC.k.Zero(), DC))), (0, vC.f)("BABYLON.HemisphericLight", bC))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);