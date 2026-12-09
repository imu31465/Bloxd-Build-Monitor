export const id = 330;
export const ids = [330];
export const modules = {
  45500: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => He
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(40942),
      Re = je(40916),
      ne = je(40951),
      Ye = je(44643),
      re = je(44840),
      oe = je(44594),
      Ke = je(44334),
      ie = je(40920);
    class Ae {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(ee) {
        this._zoomStopsAnimation = ee
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(ee) {
        this._idleRotationSpeed = ee
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(ee) {
        this._idleRotationWaitTime = ee
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(ee) {
        this._idleRotationSpinupTime = ee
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
      attach(ee) {
        this._attachedCamera = ee;
        const Qe = this._attachedCamera.yE();
        this._onPrePointerObservableObserver = Qe.onPrePointerObservable.add((ee => {
          ee.type !== oe.c.POINTERDOWN ? ee.type === oe.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = ee.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const ee = Ke.d.Now;
          let Qe = 0;
          null != this._lastFrameTime && (Qe = ee - this._lastFrameTime), this._lastFrameTime = ee, this._applyUserInteraction();
          const je = ee - this._lastInteractionTime - this._idleRotationWaitTime,
            le = Math.max(Math.min(je / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * le, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Qe / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ee = this._attachedCamera.yE();
        this._onPrePointerObservableObserver && ee.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(ee) {
        this._lastInteractionTime = ee ?? Ke.d.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < ie.c
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let ee = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (ee = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? ee : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = Ke.d.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    je(45509);
    class we {
      constructor() {
        this._easingMode = we.EASINGMODE_EASEIN
      }
      setEasingMode(ee) {
        const Qe = Math.min(Math.max(ee, 0), 2);
        this._easingMode = Qe
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(ee) {
        throw new Error("You must implement this method")
      }
      ease(ee) {
        switch (this._easingMode) {
          case we.EASINGMODE_EASEIN:
            return this.easeInCore(ee);
          case we.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - ee)
        }
        return ee >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - ee))) + .5 : .5 * this.easeInCore(2 * ee)
      }
    }
    we.EASINGMODE_EASEIN = 0, we.EASINGMODE_EASEOUT = 1, we.EASINGMODE_EASEINOUT = 2;
    var fe = je(45513);
    class Ne {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(ee) {
        if (this._autoTransitionRange === ee) return;
        this._autoTransitionRange = ee;
        const Qe = this._attachedCamera;
        Qe && (ee ? this._onMeshTargetChangedObserver = Qe.onMeshTargetChangedObservable.add((ee => {
          if (ee && (ee.computeWorldMatrix(!0), ee.wZ)) {
            const Qe = ee.wZ().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Qe, this.upperRadiusTransitionRange = .05 * Qe
          }
        })) : this._onMeshTargetChangedObserver && Qe.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ee) {
        this._attachedCamera = ee, this._onAfterCheckInputsObserver = ee.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(ee) {
        return !!this._attachedCamera && (this._attachedCamera.radius === ee && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(ee) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (Ne.EasingFunction.setEasingMode(Ne.EasingMode), this._radiusBounceTransition = fe.c.CreateAnimation("radius", fe.c.ANIMATIONTYPE_FLOAT, 60, Ne.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Qe = fe.c.TransitionTo("radius", this._attachedCamera.radius + ee, this._attachedCamera, this._attachedCamera.yE(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Qe && this._animatables.push(Qe)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    Ne.EasingFunction = new class extends we {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = ee
      }
      easeInCore(ee) {
        const Qe = Math.max(0, this.amplitude);
        return Math.pow(ee, 3) - ee * Qe * Math.sin(3.141592653589793 * ee)
      }
    }(.3), Ne.EasingMode = we.EASINGMODE_EASEOUT;
    class Pe {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new ae.e, this._mode = Pe.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(ee) {
        this._mode = ee
      }
      get mode() {
        return this._mode
      }
      set radiusScale(ee) {
        this._radiusScale = ee
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(ee) {
        this._positionScale = ee
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(ee) {
        this._defaultElevation = ee
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(ee) {
        this._elevationReturnTime = ee
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(ee) {
        this._elevationReturnWaitTime = ee
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(ee) {
        this._zoomStopsAnimation = ee
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(ee) {
        this._framingTime = ee
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ee) {
        this._attachedCamera = ee;
        const Qe = this._attachedCamera.yE();
        Pe.EasingFunction.setEasingMode(Pe.EasingMode), this._onPrePointerObservableObserver = Qe.onPrePointerObservable.add((ee => {
          ee.type !== oe.c.POINTERDOWN ? ee.type === oe.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = ee.onMeshTargetChangedObservable.add((ee => {
          ee && ee.wZ && this.zoomOnMesh(ee, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = ee.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ee = this._attachedCamera.yE();
        this._onPrePointerObservableObserver && ee.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ee.computeWorldMatrix(!0);
        const le = ee.wZ().boundingBox;
        this.zoomOnBoundingInfo(le.minimumWorld, le.maximumWorld, Qe, je)
      }
      zoomOnMeshHierarchy(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ee.computeWorldMatrix(!0);
        const le = ee.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(le.min, le.max, Qe, je)
      }
      zoomOnMeshesHierarchy(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const le = new Re.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Me = new Re.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let ae = 0; ae < ee.length; ae++) {
          const Qe = ee[ae].getHierarchyBoundingVectors(!0);
          Re.q.CheckExtends(Qe.min, le, Me), Re.q.CheckExtends(Qe.max, le, Me)
        }
        this.zoomOnBoundingInfo(le, Me, Qe, je)
      }
      zoomOnBoundingInfo(ee, Qe) {
        let je, le = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const ae = ee.y,
          ne = ae + (Qe.y - ae) * this._positionScale,
          Ye = Qe.subtract(ee).scale(.5);
        if (!isFinite(ne)) return !1;
        if (le) je = new Re.q(0, ne, 0);
        else {
          const Qe = ee.add(Ye);
          je = new Re.q(Qe.x, ne, Qe.z)
        }
        this._vectorTransition || (this._vectorTransition = fe.c.CreateAnimation("target", fe.c.ANIMATIONTYPE_VECTOR3, 60, Pe.EasingFunction)), this._betaIsAnimating = !0;
        let re = fe.c.TransitionTo("target", je, this._attachedCamera, this._attachedCamera.yE(), 60, this._vectorTransition, this._framingTime);
        re && this._animatables.push(re);
        let oe = 0;
        if (this._mode === Pe.FitFrustumSidesMode) {
          const je = this._calculateLowerRadiusFromModelBoundingSphere(ee, Qe);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = Ye.length() + this._attachedCamera.minZ), oe = je
        } else this._mode === Pe.IgnoreBoundsSizeMode && (oe = this._calculateLowerRadiusFromModelBoundingSphere(ee, Qe), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const je = Qe.subtract(ee).length();
          this._attachedCamera.panningSensibility = 5e3 / je, this._attachedCamera.wheelPrecision = 100 / oe
        }
        return this._radiusTransition || (this._radiusTransition = fe.c.CreateAnimation("radius", fe.c.ANIMATIONTYPE_FLOAT, 60, Pe.EasingFunction)), re = fe.c.TransitionTo("radius", oe, this._attachedCamera, this._attachedCamera.yE(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), Me && Me(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), re && this._animatables.push(re), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(ee, Qe) {
        const je = this._attachedCamera;
        if (!je) return 0;
        let le = je._calculateLowerRadiusFromModelBoundingSphere(ee, Qe, this._radiusScale);
        return je.lowerRadiusLimit && this._mode === Pe.IgnoreBoundsSizeMode && (le = le < je.lowerRadiusLimit ? je.lowerRadiusLimit : le), je.upperRadiusLimit && (le = le > je.upperRadiusLimit ? je.upperRadiusLimit : le), le
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const ee = Ke.d.Now - this._lastInteractionTime,
          Qe = .5 * Math.PI - this._defaultElevation,
          je = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > je && ee >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = fe.c.CreateAnimation("beta", fe.c.ANIMATIONTYPE_FLOAT, 60, Pe.EasingFunction));
          const ee = fe.c.TransitionTo("beta", Qe, this._attachedCamera, this._attachedCamera.yE(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          ee && this._animatables.push(ee)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = Ke.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Pe.EasingFunction = new class extends we {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = ee
      }
      easeInCore(ee) {
        return this.exponent <= 0 ? ee : (Math.exp(this.exponent * ee) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, Pe.EasingMode = we.EASINGMODE_EASEINOUT, Pe.IgnoreBoundsSizeMode = 0, Pe.FitFrustumSidesMode = 1;
    var me = je(44635),
      pe = je(44632),
      ce = je(44665),
      ve = je(44522);
    let Se = (() => {
        var ee;
        let Qe, je = [],
          ae = [];
        return ee = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, le.k)(this, je, [0, 1, 2]), this._pointerInput = (0, le.k)(this, ae)
          }
          attachControl(ee) {
            ee = ve.f.BackCompatCameraNoPreventDefault(arguments);
            const Qe = this.camera.Dw(),
              je = Qe.getInputElement();
            let le = 0,
              Me = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = ae => {
              const Re = ae.event,
                ne = "touch" === Re.pointerType;
              if (ae.type !== oe.c.POINTERMOVE && -1 === this.buttons.indexOf(Re.button)) return;
              const Ye = Re.target;
              if (this._altKey = Re.altKey, this._ctrlKey = Re.ctrlKey, this._metaKey = Re.metaKey, this._shiftKey = Re.shiftKey, this._buttonsPressed = Re.buttons, Qe.isPointerLock) {
                const ee = Re.movementX,
                  Qe = Re.movementY;
                this.onTouch(null, ee, Qe), this._pointA = null, this._pointB = null
              } else {
                if (ae.type !== oe.c.POINTERDOWN && ae.type !== oe.c.POINTERDOUBLETAP && ne && this._pointA?.pointerId !== Re.pointerId && this._pointB?.pointerId !== Re.pointerId) return;
                if (ae.type !== oe.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !ne)
                  if (ae.type === oe.c.POINTERDOUBLETAP) this.onDoubleTap(Re.pointerType, Re);
                  else if (ae.type !== oe.c.POINTERUP || this._currentMousePointerIdDown !== Re.pointerId && !ne) {
                  if (ae.type === oe.c.POINTERMOVE)
                    if (ee || Re.preventDefault(), this._pointA && null === this._pointB) {
                      const ee = Re.clientX - this._pointA.x,
                        Qe = Re.clientY - this._pointA.y;
                      this._pointA.x = Re.clientX, this._pointA.y = Re.clientY, this.onTouch(this._pointA, ee, Qe)
                    } else if (this._pointA && this._pointB) {
                    const ee = this._pointA.pointerId === Re.pointerId ? this._pointA : this._pointB;
                    ee.x = Re.clientX, ee.y = Re.clientY;
                    const Qe = this._pointA.x - this._pointB.x,
                      je = this._pointA.y - this._pointB.y,
                      ne = Qe * Qe + je * je,
                      Ye = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Re.pointerId,
                        type: ae.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, le, ne, Me, Ye), Me = Ye, le = ne
                  }
                } else {
                  try {
                    Ye?.releasePointerCapture(Re.pointerId)
                  } catch (re) {}
                  ne || (this._pointB = null), Qe._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Re.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Re.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== le || Me) && (this.onMultiTouch(this._pointA, this._pointB, le, 0, Me, null), le = 0, Me = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Re), ee || Re.preventDefault()
                } else {
                  try {
                    Ye?.setPointerCapture(Re.pointerId)
                  } catch (re) {}
                  if (null === this._pointA) this._pointA = {
                    x: Re.clientX,
                    y: Re.clientY,
                    pointerId: Re.pointerId,
                    type: Re.pointerType,
                    button: Re.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Re.clientX,
                      y: Re.clientY,
                      pointerId: Re.pointerId,
                      type: Re.pointerType,
                      button: Re.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || ne || (this._currentMousePointerIdDown = Re.pointerId), this.onButtonDown(Re), ee || (Re.preventDefault(), je && je.focus())
                }
              }
            }, this._observer = this.camera.yE()._inputManager._addCameraPointerObserver(this._pointerInput, oe.c.POINTERDOWN | oe.c.POINTERUP | oe.c.POINTERMOVE | oe.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, le = 0, Me = null, this.onLostFocus()
            }, this._contextMenuBind = ee => this.onContextMenu(ee), je && je.addEventListener("contextmenu", this._contextMenuBind, !1);
            const ae = this.camera.yE().Dw().getHostWindow();
            ae && ve.f.RegisterTopRootEvents(ae, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const ee = this.camera.yE().Dw().getHostWindow();
              ee && ve.f.UnregisterTopRootEvents(ee, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.yE()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const ee = this.camera.yE().Dw().getInputElement();
                ee && ee.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(ee, Qe) {}
          onTouch(ee, Qe, je) {}
          onMultiTouch(ee, Qe, je, le, Me, ae) {}
          onContextMenu(ee) {
            ee.preventDefault()
          }
          onButtonDown(ee) {}
          onButtonUp(ee) {}
          onLostFocus() {}
        }, (() => {
          const Re = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qe = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ee => "buttons" in ee,
              get: ee => ee.buttons,
              set: (ee, Qe) => {
                ee.buttons = Qe
              }
            },
            metadata: Re
          }, je, ae), Re && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Re
          })
        })(), ee
      })(),
      he = (() => {
        var ee;
        let Qe, je, ae, Re = Se,
          ne = [],
          Ye = [],
          re = [],
          oe = [],
          Ke = [],
          ie = [];
        return ee = class extends Re {
          constructor() {
            super(...arguments), this.pinchZoom = (0, le.k)(this, ne, !0), this.multiTouchPanning = ((0, le.k)(this, Ye), (0, le.k)(this, re, !0)), this.multiTouchPanAndZoom = ((0, le.k)(this, oe), (0, le.k)(this, Ke, !0)), this._isPinching = ((0, le.k)(this, ie), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(ee, Qe) {}
          _computeMultiTouchPanning(ee, Qe) {}
          onMultiTouch(ee, Qe, je, le, Me, ae) {
            0 === je && null === Me || 0 === le && null === ae || (this.multiTouchPanAndZoom ? (this._computePinchZoom(je, le), this._computeMultiTouchPanning(Me, ae)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(je, le), this._isPinching = !0) : this._computeMultiTouchPanning(Me, ae)) : this.multiTouchPanning ? this._computeMultiTouchPanning(Me, ae) : this.pinchZoom && this._computePinchZoom(je, le))
          }
          onButtonUp(ee) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const Ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Re[Symbol.metadata] ?? null) : void 0;
          Qe = [(0, Me.J)()], je = [(0, Me.J)()], ae = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ee => "pinchZoom" in ee,
              get: ee => ee.pinchZoom,
              set: (ee, Qe) => {
                ee.pinchZoom = Qe
              }
            },
            metadata: Ae
          }, ne, Ye), (0, le.h)(null, null, je, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: ee => "multiTouchPanning" in ee,
              get: ee => ee.multiTouchPanning,
              set: (ee, Qe) => {
                ee.multiTouchPanning = Qe
              }
            },
            metadata: Ae
          }, re, oe), (0, le.h)(null, null, ae, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: ee => "multiTouchPanAndZoom" in ee,
              get: ee => ee.multiTouchPanAndZoom,
              set: (ee, Qe) => {
                ee.multiTouchPanAndZoom = Qe
              }
            },
            metadata: Ae
          }, Ke, ie), Ae && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ae
          })
        })(), ee
      })(),
      Ge = (() => {
        var ee;
        let Qe, je, ae, Re, ne, Ye, re, oe = he,
          Ke = [],
          ie = [],
          Ae = [],
          we = [],
          fe = [],
          Ne = [],
          Pe = [],
          me = [],
          pe = [],
          ce = [],
          ve = [],
          Se = [],
          Ge = [],
          Fe = [];
        return ee = class extends oe {
          constructor() {
            super(...arguments), this.buttons = (0, le.k)(this, Ke, [0, 1, 2]), this.angularSensibilityX = ((0, le.k)(this, ie), (0, le.k)(this, Ae, 1e3)), this.angularSensibilityY = ((0, le.k)(this, we), (0, le.k)(this, fe, 1e3)), this.pinchPrecision = ((0, le.k)(this, Ne), (0, le.k)(this, Pe, 12)), this.pinchDeltaPercentage = ((0, le.k)(this, me), (0, le.k)(this, pe, 0)), this.useNaturalPinchZoom = ((0, le.k)(this, ce), (0, le.k)(this, ve, !1)), this.panningSensibility = ((0, le.k)(this, Se), (0, le.k)(this, Ge, 1e3)), this.pinchInwards = ((0, le.k)(this, Fe), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(ee, Qe) {
            if (ee && Qe) {
              const je = Qe.x - ee.x,
                le = Qe.y - ee.y,
                Me = this.camera.movement.input.getEntry("pointer", "pan"),
                ae = Me?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== ae && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -je * ae, this.camera.movement.panAccumulatedPixels.y += le * ae)
            }
          }
          _computePinchZoom(Qe, je) {
            const le = this.camera.radius || ee.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = le * Math.sqrt(Qe) / Math.sqrt(je);
            else if (this.pinchDeltaPercentage) {
              const ee = .001 * (je - Qe) * le * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ee
            } else {
              const ee = (je - Qe) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ee
            }
          }
          onTouch(ee, Qe, je) {
            const le = this._activeEntry ?? (this.camera.Dw().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (le)
              if ("pan" === le.interaction) {
                const ee = le.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== ee && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Qe * ee, this.camera.movement.panAccumulatedPixels.y += je * ee)
              } else if ("rotate" === le.interaction) {
              const ee = le.Uee ?? le.sensitivity ?? 1 / this.angularSensibilityX,
                Me = le.qee ?? le.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Qe * ee, this.camera.movement.rotationAccumulatedPixels.y += -je * Me
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(ee, Qe, je, le, Me, ae) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(le) - Math.sqrt(je)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(ee, Qe, je, le, Me, ae)
          }
          onButtonDown(ee) {
            this._pointerConditions.button = ee.button, this._pointerModifiers.ctrl = ee.ctrlKey, this._pointerModifiers.alt = ee.altKey, this._pointerModifiers.shift = ee.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(ee)
          }
          onButtonUp(ee) {
            this._activeEntry = null, super.onButtonUp(ee)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const he = "function" === typeof Symbol && Symbol.metadata ? Object.create(oe[Symbol.metadata] ?? null) : void 0;
          Qe = [(0, Me.J)()], je = [(0, Me.J)()], ae = [(0, Me.J)()], Re = [(0, Me.J)()], ne = [(0, Me.J)()], Ye = [(0, Me.J)()], re = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ee => "buttons" in ee,
              get: ee => ee.buttons,
              set: (ee, Qe) => {
                ee.buttons = Qe
              }
            },
            metadata: he
          }, Ke, ie), (0, le.h)(null, null, je, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: ee => "angularSensibilityX" in ee,
              get: ee => ee.angularSensibilityX,
              set: (ee, Qe) => {
                ee.angularSensibilityX = Qe
              }
            },
            metadata: he
          }, Ae, we), (0, le.h)(null, null, ae, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: ee => "angularSensibilityY" in ee,
              get: ee => ee.angularSensibilityY,
              set: (ee, Qe) => {
                ee.angularSensibilityY = Qe
              }
            },
            metadata: he
          }, fe, Ne), (0, le.h)(null, null, Re, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: ee => "pinchPrecision" in ee,
              get: ee => ee.pinchPrecision,
              set: (ee, Qe) => {
                ee.pinchPrecision = Qe
              }
            },
            metadata: he
          }, Pe, me), (0, le.h)(null, null, ne, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: ee => "pinchDeltaPercentage" in ee,
              get: ee => ee.pinchDeltaPercentage,
              set: (ee, Qe) => {
                ee.pinchDeltaPercentage = Qe
              }
            },
            metadata: he
          }, pe, ce), (0, le.h)(null, null, Ye, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ee => "useNaturalPinchZoom" in ee,
              get: ee => ee.useNaturalPinchZoom,
              set: (ee, Qe) => {
                ee.useNaturalPinchZoom = Qe
              }
            },
            metadata: he
          }, ve, Se), (0, le.h)(null, null, re, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: ee => "panningSensibility" in ee,
              get: ee => ee.panningSensibility,
              set: (ee, Qe) => {
                ee.panningSensibility = Qe
              }
            },
            metadata: he
          }, Ge, Fe), he && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: he
          })
        })(), ee.MinimumRadiusForPinch = .001, ee
      })();
    ce.b.ArcRotateCameraPointersInput = Ge;
    var Fe = je(44603);
    let ge = (() => {
      var ee;
      let Qe, je, ae, ne, Ye, re, oe, Ke, ie, Ae, we, fe = [],
        Ne = [],
        Pe = [],
        me = [],
        pe = [],
        ce = [],
        Se = [],
        he = [],
        Ge = [],
        ge = [],
        te = [],
        Be = [],
        ze = [],
        Le = [],
        Te = [],
        Ue = [],
        qe = [],
        Je = [],
        We = [],
        Ce = [],
        ye = [];
      return ee = class {
        constructor() {
          this.camera = (0, le.k)(this, fe), this.keysUp = (0, le.k)(this, Ne, [38]), this.keysDown = ((0, le.k)(this, Pe), (0, le.k)(this, me, [40])), this.keysLeft = ((0, le.k)(this, pe), (0, le.k)(this, ce, [37])), this.keysRight = ((0, le.k)(this, Se), (0, le.k)(this, he, [39])), this.keysReset = ((0, le.k)(this, Ge), (0, le.k)(this, ge, [220])), this.keysZoomIn = ((0, le.k)(this, te), (0, le.k)(this, Be, [187, 107])), this.keysZoomOut = ((0, le.k)(this, ze), (0, le.k)(this, Le, [189, 109])), this.panningSensibility = ((0, le.k)(this, Te), (0, le.k)(this, Ue, 50)), this.zoomingSensibility = ((0, le.k)(this, qe), (0, le.k)(this, Je, 25)), this.angularSpeed = ((0, le.k)(this, We), (0, le.k)(this, Ce, .01)), this._useAltToZoom = ((0, le.k)(this, ye), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new Re.o, this._panDirection = new Re.o
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(ee) {
          this._useAltToZoom = ee, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const ee = this.camera.movement.input,
            Qe = ee.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Qe ? ee.inputMap.splice(ee.inputMap.indexOf(Qe), 1) : this._useAltToZoom && !Qe && ee.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(ee) {
          ee = ve.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.yE(), this._engine = this._scene.Dw(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Qe => {
            const je = Qe.event;
            if (!je.metaKey)
              if (Qe.type === Fe.e.KEYDOWN) {
                if (this._ctrlPressed = je.ctrlKey, this._altPressed = je.altKey, -1 !== this.keysUp.indexOf(je.keyCode) || -1 !== this.keysDown.indexOf(je.keyCode) || -1 !== this.keysLeft.indexOf(je.keyCode) || -1 !== this.keysRight.indexOf(je.keyCode) || -1 !== this.keysReset.indexOf(je.keyCode) || -1 !== this.keysZoomIn.indexOf(je.keyCode) || -1 !== this.keysZoomOut.indexOf(je.keyCode)) {
                  -1 === this._keys.indexOf(je.keyCode) && this._keys.push(je.keyCode), je.preventDefault && (ee || je.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(je.keyCode) || -1 !== this.keysDown.indexOf(je.keyCode) || -1 !== this.keysLeft.indexOf(je.keyCode) || -1 !== this.keysRight.indexOf(je.keyCode) || -1 !== this.keysReset.indexOf(je.keyCode) || -1 !== this.keysZoomIn.indexOf(je.keyCode) || -1 !== this.keysZoomOut.indexOf(je.keyCode)) {
              const Qe = this._keys.indexOf(je.keyCode);
              Qe >= 0 && this._keys.splice(Qe, 1), je.preventDefault && (ee || je.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ee = this.camera,
              Qe = ee.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const je = this._rotateDirection.set(0, 0),
              le = this._panDirection.set(0, 0);
            let Me = 0,
              ae = 0;
            for (let Re = 0; Re < this._keys.length; Re++) {
              const ne = this._keys[Re];
              if (this._keyboardConditions.key = ne, -1 === this.keysReset.indexOf(ne)) {
                const ee = Qe.resolveInteraction("keyboard", this._keyboardConditions);
                if (ee)
                  if ("pan" === ee.interaction) ae = Math.max(ae, ee.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(ne) ? le.x -= 1 : -1 !== this.keysRight.indexOf(ne) ? le.x += 1 : -1 !== this.keysUp.indexOf(ne) ? le.y += 1 : -1 !== this.keysDown.indexOf(ne) && (le.y -= 1);
                  else if ("zoom" === ee.interaction) {
                  const je = ee.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(ne) || -1 !== this.keysZoomIn.indexOf(ne) ? Qe.handlers.zoom(je) : -1 === this.keysDown.indexOf(ne) && -1 === this.keysZoomOut.indexOf(ne) || Qe.handlers.zoom(-je)
                } else "rotate" === ee.interaction && (Me = Math.max(Me, ee.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(ne) ? je.x -= 1 : -1 !== this.keysRight.indexOf(ne) ? je.x += 1 : -1 !== this.keysUp.indexOf(ne) ? je.y -= 1 : -1 !== this.keysDown.indexOf(ne) && (je.y += 1))
              } - 1 !== this.keysReset.indexOf(ne) && ee.useInputToRestoreState && ee.restoreState()
            }
            0 === je.x && 0 === je.y || (je.normalize().scaleInPlace(Me), Qe.handlers.rotate(je.x, je.y)), 0 === le.x && 0 === le.y || (le.normalize().scaleInPlace(ae), Qe.handlers.pan(le.x, le.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const Re = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [(0, Me.J)()], je = [(0, Me.J)()], ae = [(0, Me.J)()], ne = [(0, Me.J)()], Ye = [(0, Me.J)()], re = [(0, Me.J)()], oe = [(0, Me.J)()], Ke = [(0, Me.J)()], ie = [(0, Me.J)()], Ae = [(0, Me.J)()], we = [(0, Me.J)()], (0, le.h)(ee, null, we, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAltToZoom" in ee,
            get: ee => ee.useAltToZoom
          },
          metadata: Re
        }, null, fe), (0, le.h)(null, null, Qe, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysUp" in ee,
            get: ee => ee.keysUp,
            set: (ee, Qe) => {
              ee.keysUp = Qe
            }
          },
          metadata: Re
        }, Ne, Pe), (0, le.h)(null, null, je, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysDown" in ee,
            get: ee => ee.keysDown,
            set: (ee, Qe) => {
              ee.keysDown = Qe
            }
          },
          metadata: Re
        }, me, pe), (0, le.h)(null, null, ae, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysLeft" in ee,
            get: ee => ee.keysLeft,
            set: (ee, Qe) => {
              ee.keysLeft = Qe
            }
          },
          metadata: Re
        }, ce, Se), (0, le.h)(null, null, ne, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRight" in ee,
            get: ee => ee.keysRight,
            set: (ee, Qe) => {
              ee.keysRight = Qe
            }
          },
          metadata: Re
        }, he, Ge), (0, le.h)(null, null, Ye, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysReset" in ee,
            get: ee => ee.keysReset,
            set: (ee, Qe) => {
              ee.keysReset = Qe
            }
          },
          metadata: Re
        }, ge, te), (0, le.h)(null, null, re, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysZoomIn" in ee,
            get: ee => ee.keysZoomIn,
            set: (ee, Qe) => {
              ee.keysZoomIn = Qe
            }
          },
          metadata: Re
        }, Be, ze), (0, le.h)(null, null, oe, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysZoomOut" in ee,
            get: ee => ee.keysZoomOut,
            set: (ee, Qe) => {
              ee.keysZoomOut = Qe
            }
          },
          metadata: Re
        }, Le, Te), (0, le.h)(null, null, Ke, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "panningSensibility" in ee,
            get: ee => ee.panningSensibility,
            set: (ee, Qe) => {
              ee.panningSensibility = Qe
            }
          },
          metadata: Re
        }, Ue, qe), (0, le.h)(null, null, ie, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "zoomingSensibility" in ee,
            get: ee => ee.zoomingSensibility,
            set: (ee, Qe) => {
              ee.zoomingSensibility = Qe
            }
          },
          metadata: Re
        }, Je, We), (0, le.h)(null, null, Ae, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: ee => "angularSpeed" in ee,
            get: ee => ee.angularSpeed,
            set: (ee, Qe) => {
              ee.angularSpeed = Qe
            }
          },
          metadata: Re
        }, Ce, ye), Re && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Re
        })
      })(), ee
    })();
    ce.b.ArcRotateCameraKeyboardMoveInput = ge;
    var te = je(41618),
      Be = je(44610);
    let ze = (() => {
      var ee;
      let Qe, je, ae, Ye = [],
        re = [],
        Ke = [],
        Ae = [],
        we = [],
        fe = [];
      return ee = class {
        constructor() {
          this.wheelPrecision = (0, le.k)(this, Ye, 3), this.zoomToMouseLocation = ((0, le.k)(this, re), (0, le.k)(this, Ke, !1)), this.wheelDeltaPercentage = ((0, le.k)(this, Ae), (0, le.k)(this, we, 0)), this.customComputeDeltaFromMouseWheel = ((0, le.k)(this, fe), null), this._viewOffset = new Re.q(0, 0, 0), this._globalOffset = new Re.q(0, 0, 0), this._inertialPanning = Re.q.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(ee, Qe) {
          let je;
          const le = .01 * ee * this.wheelDeltaPercentage * Qe;
          return je = ee > 0 ? le / (1 + this.wheelDeltaPercentage) : le * (1 + this.wheelDeltaPercentage), je
        }
        attachControl(ee) {
          ee = ve.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = Qe => {
            if (Qe.type !== oe.c.POINTERWHEEL) return;
            const je = Qe.event;
            let le;
            const Me = je.deltaMode === Be.b.DOM_DELTA_LINE ? 40 : 1,
              ae = -je.deltaY * Me;
            if (this.customComputeDeltaFromMouseWheel) le = this.customComputeDeltaFromMouseWheel(ae, this, je);
            else if (this.wheelDeltaPercentage) {
              if (le = this._computeDeltaFromMouseWheelLegacyEvent(ae, this.camera.radius), le > 0) {
                const ee = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Qe = this.camera.radius,
                  je = ee + le;
                for (let le = 0; le < 20 && !(Qe <= je) && !(Math.abs(je * this.camera.inertia) < .001); le++) Qe -= je, je *= this.camera.inertia;
                Qe = (0, ne.Clamp)(Qe, 0, Number.MAX_VALUE), le = this._computeDeltaFromMouseWheelLegacyEvent(ae, Qe)
              }
            } else {
              const ee = this.camera.movement.input.getEntry("wheel", "zoom");
              le = ae * (ee?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            le && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(le)) : this.camera.movement.zoomAccumulatedPixels += le), je.preventDefault && (ee || je.preventDefault())
          }, this._observer = this.camera.yE()._inputManager._addCameraPointerObserver(this._wheel, oe.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.yje(0)
        }
        detachControl() {
          this._observer && (this.camera.yE()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const ee = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(ee.inertialAlphaOffset) + Math.abs(ee.inertialBetaOffset) + Math.abs(ee.inertialRadiusOffset)) {
            this._updateHitPlane(), ee.target.addInPlace(this._inertialPanning), ee.radius -= this._zoomToMouseRadiusOffset;
            const Qe = ee.movement.getFrameIndependentDecay(ee.inertia);
            this._inertialPanning.scaleInPlace(Qe), this._zoomToMouseRadiusOffset *= Qe, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < ie.c && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const ee = this.camera,
            Qe = ee.target.subtract(ee.position);
          this._hitPlane = te.c.FromPositionAndNormal(ee.target, Qe)
        }
        _getPosition() {
          const ee = this.camera,
            Qe = ee.yE(),
            je = Qe.createPickingRay(Qe.pointerX, Qe.pointerY, Re.b.Identity(), ee, !1);
          0 === ee.targetScreenOffset.x && 0 === ee.targetScreenOffset.y || (this._viewOffset.set(ee.targetScreenOffset.x, ee.targetScreenOffset.y, 0), ee.getViewMatrix().invertToRef(ee._cameraTransformMatrix), this._globalOffset = Re.q.TransformNormal(this._viewOffset, ee._cameraTransformMatrix), je.origin.addInPlace(this._globalOffset));
          let le = 0;
          return this._hitPlane && (le = je.intersectsPlane(this._hitPlane) ?? 0), je.origin.addInPlace(je.direction.scaleInPlace(le))
        }
        _zoomToMouse(ee) {
          const Qe = this.camera,
            je = 1 - Qe.inertia,
            le = Qe.movement.getFrameIndependentInputScale(Qe.inertia);
          if (Qe.lowerRadiusLimit) {
            const Me = Qe.lowerRadiusLimit ?? 0;
            Qe.radius - (this._zoomToMouseRadiusOffset + ee * le) / je < Me && (ee = ((Qe.radius - Me) * je - this._zoomToMouseRadiusOffset) / le)
          }
          if (Qe.upperRadiusLimit) {
            const Me = Qe.upperRadiusLimit ?? 0;
            Qe.radius - (this._zoomToMouseRadiusOffset + ee * le) / je > Me && (ee = ((Qe.radius - Me) * je - this._zoomToMouseRadiusOffset) / le)
          }
          const Me = ee / je / Qe.radius,
            ae = this._getPosition(),
            ne = Re.m.Qf[6];
          ae.subtractToRef(Qe.target, ne), ne.scaleInPlace(Me), ne.scaleInPlace(je), ne.scaleInPlace(le), this._inertialPanning.addInPlace(ne), this._zoomToMouseRadiusOffset += ee * le
        }
        _zeroIfClose(ee) {
          Math.abs(ee.x) < ie.c && (ee.x = 0), Math.abs(ee.y) < ie.c && (ee.y = 0), Math.abs(ee.z) < ie.c && (ee.z = 0)
        }
      }, (() => {
        const Re = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [(0, Me.J)()], je = [(0, Me.J)()], ae = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelPrecision" in ee,
            get: ee => ee.wheelPrecision,
            set: (ee, Qe) => {
              ee.wheelPrecision = Qe
            }
          },
          metadata: Re
        }, Ye, re), (0, le.h)(null, null, je, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: ee => "zoomToMouseLocation" in ee,
            get: ee => ee.zoomToMouseLocation,
            set: (ee, Qe) => {
              ee.zoomToMouseLocation = Qe
            }
          },
          metadata: Re
        }, Ke, Ae), (0, le.h)(null, null, ae, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelDeltaPercentage" in ee,
            get: ee => ee.wheelDeltaPercentage,
            set: (ee, Qe) => {
              ee.wheelDeltaPercentage = Qe
            }
          },
          metadata: Re
        }, we, fe), Re && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Re
        })
      })(), ee
    })();
    ce.b.ArcRotateCameraMouseWheelInput = ze;
    var Le, Te, Ue = je(44307);
    class qe extends ce.e {
      constructor(ee) {
        super(ee)
      }
      addMouseWheel() {
        return this.add(new ze), this
      }
      addPointers() {
        return this.add(new Ge), this
      }
      addKeyboard() {
        return this.add(new ge), this
      }
    }(Le = qe.prototype).addVRDeviceOrientation ?? (Le.addVRDeviceOrientation = (0, Ue.k)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (Te = qe.prototype).addGamepad ?? (Te.addGamepad = (0, Ue.k)("ArcRotateCameraInputsManager", "addGamepad"));
    var Je = je(40959),
      We = je(44653),
      Ce = je(44657);
    class ye extends We.e {
      constructor(ee, Qe, je) {
        super(ee, Qe, je), this.input = new Ce.b({
          pan: (ee, Qe) => {
            this.panAccumulatedPixels.x += ee, this.panAccumulatedPixels.y += Qe
          },
          rotate: (ee, Qe) => {
            this.rotationAccumulatedPixels.x += ee, this.rotationAccumulatedPixels.y += Qe
          },
          zoom: ee => {
            this.zoomAccumulatedPixels += ee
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

    function Ie(ee, Qe) {
      return isNaN(ee) ? Qe : ee
    }
    let He = (() => {
        var ee;
        let Qe, je, Ye, oe, Ke, we, fe, ce, Se, he, Ge, Fe, ge, te, Be, ze, Le, Te, Ue, Je, We, Ce, He, se, be, de, ke, Oe, Xe = pe.h,
          xe = [],
          Ee = [],
          Ve = [],
          ue = [],
          Ze = [],
          De = [],
          eQ = [],
          QQ = [],
          jQ = [],
          lQ = [],
          MQ = [],
          aQ = [],
          RQ = [],
          nQ = [],
          YQ = [],
          rQ = [],
          oQ = [],
          KQ = [],
          iQ = [],
          AQ = [],
          wQ = [],
          fQ = [],
          NQ = [],
          PQ = [],
          mQ = [],
          pQ = [],
          cQ = [],
          vQ = [],
          SQ = [],
          hQ = [],
          GQ = [],
          FQ = [],
          gQ = [],
          tQ = [],
          BQ = [],
          zQ = [],
          LQ = [],
          TQ = [],
          UQ = [],
          qQ = [],
          JQ = [],
          WQ = [],
          CQ = [],
          yQ = [],
          IQ = [],
          HQ = [],
          sQ = [];
        return ee = class extends Xe {
          get target() {
            return this.HK
          }
          set target(ee) {
            this.setTarget(ee)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(ee) {
            ee && this.setTarget(ee)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(ee) {
            this.setPosition(ee)
          }
          set upVector(ee) {
            this._upToYMatrix || (this._yToUpMatrix = new Re.b, this._upToYMatrix = new Re.b, this._upVector = Re.q.Zero()), ee.normalize(), this._upVector.fC(ee), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            Re.b.RotationAlignToRef(Re.q.UpReadOnly, this._upVector, this._yToUpMatrix), Re.b.RotationAlignToRef(this._upVector, Re.q.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const ee = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(ee) < this._rotationEpsilon ? 0 : ee
          }
          set inertialAlphaOffset(ee) {
            this._inertialAlphaOffset = ee, 0 === ee && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const ee = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(ee) < this._rotationEpsilon ? 0 : ee
          }
          set inertialBetaOffset(ee) {
            this._inertialBetaOffset = ee, 0 === ee && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const ee = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(ee) < this._rotationEpsilon ? 0 : ee
          }
          set inertialRadiusOffset(ee) {
            this._inertialRadiusOffset = ee, 0 === ee && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(ee) {
            this._panningInertia = ee, this.movement && (this.movement.panInertia = ee)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(ee) {
            this._inertia = ee, this.movement && (this.movement.rotationInertia = ee, this.movement.zoomInertia = ee)
          }
          get angularSensibilityX() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.angularSensibilityX : 0
          }
          set angularSensibilityX(ee) {
            const Qe = this.inputs.attached.pointers;
            Qe && (Qe.angularSensibilityX = ee)
          }
          get angularSensibilityY() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.angularSensibilityY : 0
          }
          set angularSensibilityY(ee) {
            const Qe = this.inputs.attached.pointers;
            Qe && (Qe.angularSensibilityY = ee)
          }
          get pinchPrecision() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.pinchPrecision : 0
          }
          set pinchPrecision(ee) {
            const Qe = this.inputs.attached.pointers;
            Qe && (Qe.pinchPrecision = ee)
          }
          get pinchDeltaPercentage() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(ee) {
            const Qe = this.inputs.attached.pointers;
            Qe && (Qe.pinchDeltaPercentage = ee)
          }
          get useNaturalPinchZoom() {
            const ee = this.inputs.attached.pointers;
            return !!ee && ee.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(ee) {
            const Qe = this.inputs.attached.pointers;
            Qe && (Qe.useNaturalPinchZoom = ee)
          }
          get panningSensibility() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.panningSensibility : 0
          }
          set panningSensibility(ee) {
            const Qe = this.inputs.attached.pointers;
            Qe && (Qe.panningSensibility = ee)
          }
          get keysUp() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysUp : []
          }
          set keysUp(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysUp = ee)
          }
          get keysDown() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysDown : []
          }
          set keysDown(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysDown = ee)
          }
          get keysLeft() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysLeft : []
          }
          set keysLeft(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysLeft = ee)
          }
          get keysRight() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRight : []
          }
          set keysRight(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysRight = ee)
          }
          get wheelPrecision() {
            const ee = this.inputs.attached.mousewheel;
            return ee ? ee.wheelPrecision : 0
          }
          set wheelPrecision(ee) {
            const Qe = this.inputs.attached.mousewheel;
            Qe && (Qe.wheelPrecision = ee)
          }
          get zoomToMouseLocation() {
            const ee = this.inputs.attached.mousewheel;
            return !!ee && ee.zoomToMouseLocation
          }
          set zoomToMouseLocation(ee) {
            const Qe = this.inputs.attached.mousewheel;
            Qe && (Qe.zoomToMouseLocation = ee)
          }
          get wheelDeltaPercentage() {
            const ee = this.inputs.attached.mousewheel;
            return ee ? ee.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(ee) {
            const Qe = this.inputs.attached.mousewheel;
            Qe && (Qe.wheelDeltaPercentage = ee)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(ee) {
            this._useCtrlForPanningInternal = ee;
            const Qe = this.movement.input,
              je = Qe.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !ee && je ? Qe.inputMap.splice(Qe.inputMap.indexOf(je), 1) : ee && !je && Qe.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const le = Qe.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !ee && le ? Qe.inputMap.splice(Qe.inputMap.indexOf(le), 1) : ee && !le && Qe.addEntry({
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
          set _panningMouseButton(ee) {
            this._panningMouseButtonInternal = ee;
            const Qe = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Qe && (Qe.button = ee)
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
          set useBouncingBehavior(ee) {
            ee !== this.useBouncingBehavior && (ee ? (this._bouncingBehavior = new Ne, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(ee) {
            ee !== this.useFramingBehavior && (ee ? (this._framingBehavior = new Pe, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(ee) {
            ee !== this.useAutoRotationBehavior && (ee ? (this._autoRotationBehavior = new Ae, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(ee, Qe, je, Me, ne, Ye) {
            var re;
            let oe = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(ee, Re.q.Zero(), Ye, oe), re = this, this.alpha = ((0, le.k)(this, xe), (0, le.k)(this, Ee, void 0)), this.beta = ((0, le.k)(this, Ve), (0, le.k)(this, ue, void 0)), this.radius = ((0, le.k)(this, Ze), (0, le.k)(this, De, void 0)), this.overrideCloneAlphaBetaRadius = ((0, le.k)(this, eQ), (0, le.k)(this, QQ, void 0)), this.HK = ((0, le.k)(this, jQ), (0, le.k)(this, lQ, void 0)), this._targetHost = ((0, le.k)(this, MQ), (0, le.k)(this, aQ, void 0)), this._upToYMatrix = (0, le.k)(this, RQ), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, le.k)(this, nQ, null), this.upperAlphaLimit = ((0, le.k)(this, YQ), (0, le.k)(this, rQ, null)), this.lowerBetaLimit = ((0, le.k)(this, oQ), (0, le.k)(this, KQ, .01)), this.upperBetaLimit = ((0, le.k)(this, iQ), (0, le.k)(this, AQ, Math.PI - .01)), this.lowerRadiusLimit = ((0, le.k)(this, wQ), (0, le.k)(this, fQ, null)), this.upperRadiusLimit = ((0, le.k)(this, NQ), (0, le.k)(this, PQ, null)), this.lowerTargetYLimit = ((0, le.k)(this, mQ), (0, le.k)(this, pQ, -1 / 0)), this.inertialPanningX = ((0, le.k)(this, cQ), (0, le.k)(this, vQ, 0)), this.inertialPanningY = ((0, le.k)(this, SQ), (0, le.k)(this, hQ, 0)), this.pinchToPanMaxDistance = ((0, le.k)(this, GQ), (0, le.k)(this, FQ, 20)), this.panningDistanceLimit = ((0, le.k)(this, gQ), (0, le.k)(this, tQ, null)), this.panningOriginTarget = ((0, le.k)(this, BQ), (0, le.k)(this, zQ, Re.q.Zero())), this._panningInertia = ((0, le.k)(this, LQ), .9), this._inertia = .9, this.zoomOnFactor = (0, le.k)(this, TQ, 1), this.targetScreenOffset = ((0, le.k)(this, UQ), (0, le.k)(this, qQ, Re.o.Zero())), this.allowUpsideDown = ((0, le.k)(this, JQ), (0, le.k)(this, WQ, !0)), this.useInputToRestoreState = ((0, le.k)(this, CQ), (0, le.k)(this, yQ, !0)), this.restoreStateInterpolationFactor = ((0, le.k)(this, IQ), (0, le.k)(this, HQ, 0)), this._currentInterpolationFactor = ((0, le.k)(this, sQ), 0), this._viewMatrix = new Re.b, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new Re.q(1, 1, 0), this._transformedDirection = new Re.q, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new ae.e, this.checkCollisions = !1, this.collisionRadius = new Re.q(.5, .5, .5), this._previousPosition = Re.q.Zero(), this._collisionVelocity = Re.q.Zero(), this._newPosition = Re.q.Zero(), this._computationVector = Re.q.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new Re.q(NaN, NaN, NaN), this._goalTargetScreenOffset = new Re.o(NaN, NaN), this._onCollisionPositionChange = function(ee, Qe) {
              let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              je ? (re.setPosition(Qe), re.Di && re.Di(je)) : re._previousPosition.fC(re._position);
              const le = Math.cos(re.alpha),
                Me = Math.sin(re.alpha),
                ae = Math.cos(re.beta);
              let Re = Math.sin(re.beta);
              0 === Re && (Re = 1e-4);
              const ne = re._getTargetPosition();
              re._computationVector.fle(re.radius * le * Re, re.radius * ae, re.radius * Me * Re), ne.addToRef(re._computationVector, re._newPosition), re._position.fC(re._newPosition);
              let Ye = re.upVector;
              re.allowUpsideDown && re.beta < 0 && (Ye = Ye.clone(), Ye = Ye.ci()), re._computeViewMatrix(re._position, ne, Ye), re._viewMatrix.addAtIndex(12, re.targetScreenOffset.x), re._viewMatrix.addAtIndex(13, re.targetScreenOffset.y), re._collisionTriggered = !1
            }, this.HK = Re.q.Zero(), ne && this.setTarget(ne), this.alpha = Qe, this.beta = je, this.radius = Me, this.getViewMatrix(), this.inputs = new qe(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new ye(this.yE(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.HK = new Re.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Re.o.Zero()
          }
          _updateCache(ee) {
            ee || super._updateCache(), this._cache.HK.fC(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.fC(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const ee = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? ee.addToRef(this._targetBoundingCenter, this.HK) : this.HK.fC(ee)
            }
            const ee = this._getLockedTargetPosition();
            return ee || this.HK
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > ie.c && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              ae = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != ae ? this._currentInterpolationFactor = ae : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = Ie(ee, this._goalAlpha), this._goalBeta = Ie(Qe, this._goalBeta), this._goalRadius = Ie(je, this._goalRadius), this._goalTarget.set(Ie(le.x, this._goalTarget.x), Ie(le.y, this._goalTarget.y), Ie(le.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(Ie(Me.x, this._goalTargetScreenOffset.x), Ie(Me.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, ne.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, ne.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, ne.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, ne.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.HK.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(ee, Qe) {
            let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const Me = arguments;
            Qe = ve.f.BackCompatCameraNoPreventDefault(Me), this._useCtrlForPanning = je, this._panningMouseButton = le, "boolean" === typeof Me[0] && (Me.length > 1 && (this._useCtrlForPanning = Me[1]), Me.length > 2 && (this._panningMouseButton = Me[2])), this.inputs.attachElement(Qe), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(ee, Qe, je) {
            const le = this.invertRotation ? -1 : 1;
            let Me = ee * this._calculateHandednessMultiplier();
            this.beta < 0 && (Me *= -1), this.alpha += Me * le, this.beta += Qe * le, this.radius -= je
          }
          _applyPanDelta(ee, Qe) {
            const je = Re.m.Qf[0].fle(ee, Qe, Qe);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), je.multiplyInPlace(this.panningAxis), Re.q.TransformNormalToRef(je, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const ee = this.upVector,
                Qe = Re.q.CrossToRef(this._transformedDirection, ee, this._transformedDirection);
              Re.q.CrossToRef(ee, Qe, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.HK);
                Re.q.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.HK.fC(this._transformedDirection)
              } else {
                if (this.parent) {
                  const ee = Re.m.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(ee), ee.transposeToRef(ee), Re.q.TransformCoordinatesToRef(this._transformedDirection, ee, this._transformedDirection)
                }
                this.HK.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let ee = !1;
            this.movement.computeCurrentFrameDeltas();
            const Qe = this.movement.rotationDeltaCurrentFrame,
              je = this.movement.zoomDeltaCurrentFrame,
              le = this.movement.panDeltaCurrentFrame;
            if (0 === Qe.x && 0 === Qe.y && 0 === je && 0 === le.x && 0 === le.y || (ee = !0, 0 === Qe.x && 0 === Qe.y && 0 === je || this._applyRotationAndZoomDelta(Qe.x, Qe.y, je), 0 === le.x && 0 === le.y || this._applyPanDelta(le.x, le.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), ee = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Qe = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Qe && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Qe && (this.inertialPanningY = 0), ee = !0
            }
            if (ee) this.stopInterpolation();
            else if (this._isInterpolating) {
              let ee = !1;
              const Qe = this._scene.Dw().getDeltaTime() / 1e3,
                je = 1 - Math.pow(2, -Qe / this._currentInterpolationFactor),
                le = Ie(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Qe = Re.m.Qf[0].set(Ie(this._goalTarget.x, this.HK.x), Ie(this._goalTarget.y, this.HK.y), Ie(this._goalTarget.z, this.HK.z));
                Re.q.LerpToRef(this.target, Qe, je, this.HK), 10 * Re.q.Distance(this.target, Qe) / le < ie.c ? (this._goalTarget.set(NaN, NaN, NaN), this.target.fC(Qe), this.setTarget(this.target, !1, !0, !0)) : ee = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Qe = Re.f.RotationAlphaBetaGammaToRef(Ie(this._goalAlpha, this.alpha), Ie(this._goalBeta, this.beta), 0, Re.m.Quaternion[0]),
                  le = Re.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Re.m.Quaternion[1]),
                  Me = Re.f.SlerpToRef(le, Qe, je, Re.m.Quaternion[2]);
                Me.normalize();
                const ae = Me.toAlphaBetaGammaToRef(Re.m.Qf[0]);
                if (this.alpha = ae.x, this.beta = ae.y, Me.isApprox(Qe, ie.c / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const ee = Qe.toAlphaBetaGammaToRef(Re.m.Qf[0]);
                  this.alpha = ee.x, this.beta = ee.y
                } else ee = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (le - this.radius) * je, Math.abs(le / this.radius - 1) < ie.c ? (this._goalRadius = NaN, this.radius = le) : ee = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Qe = Re.m.Vector2[0].set(Ie(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), Ie(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                Re.o.LerpToRef(this.targetScreenOffset, Qe, je, this.targetScreenOffset), Re.o.Distance(this.targetScreenOffset, Qe) < ie.c ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.fC(Qe)) : ee = !0
              }
              this._isInterpolating = ee
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Re.q.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const ee = this.alpha;
            var Qe, je;
            this.alpha = function(ee) {
              let Qe = Math.PI / 2;
              return 0 === ee.x && 0 === ee.z || (Qe = Math.acos(ee.x / Math.sqrt(Math.pow(ee.x, 2) + Math.pow(ee.z, 2)))), ee.z < 0 && (Qe = 2 * Math.PI - Qe), Qe
            }(this._computationVector), this.beta = (Qe = this._computationVector.y, je = this.radius, Math.acos(Qe / je));
            const le = Math.round((ee - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * le * Math.PI, this._checkLimits()
          }
          setPosition(ee) {
            this._position.equals(ee) || (this._position.fC(ee), this.rebuildAnglesAndRadius())
          }
          setTarget(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (le = this.overrideCloneAlphaBetaRadius ?? le, ee.computeWorldMatrix) Qe && ee.wZ ? this._targetBoundingCenter = ee.wZ().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, ee.computeWorldMatrix(), this._targetHost = ee, this.HK = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Qe = ee,
                le = this._getTargetPosition();
              if (le && !je && le.equals(Qe)) return;
              this._targetHost = null, this.HK = Qe, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            le || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const ee = Math.cos(this.alpha),
              Qe = Math.sin(this.alpha),
              je = Math.cos(this.beta);
            let le = Math.sin(this.beta);
            0 === le && (le = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const Me = this._getTargetPosition();
            if (this._computationVector.fle(this.radius * ee * le, this.radius * je, this.radius * Qe * le), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Re.q.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), Me.addToRef(this._computationVector, this._newPosition), this.yE().collisionsEnabled && this.checkCollisions) {
              const ee = this.yE().collisionCoordinator;
              this._collider || (this._collider = ee.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, ee.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.fC(this._newPosition);
              let ee = this.upVector;
              this.allowUpsideDown && le < 0 && (ee = ee.ci()), this._computeViewMatrix(this._position, Me, ee), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.fC(Me), this._viewMatrix
          }
          zoomOn(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            ee = ee || this.yE().meshes;
            const je = re.b.MinMax(ee);
            let le = this._calculateLowerRadiusFromModelBoundingSphere(je.min, je.max);
            if (le = Math.max(Math.min(le, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = le * this.zoomOnFactor, this.mode === me.b.ORTHOGRAPHIC_CAMERA) {
              const ee = this.yE().Dw().getAspectRatio(this),
                Qe = le * this.zoomOnFactor / 2;
              this.orthoLeft = -Qe * ee, this.orthoRight = Qe * ee, this.orthoBottom = -Qe, this.orthoTop = Qe
            }
            this.focusOn({
              min: je.min,
              max: je.max,
              distance: le
            }, Qe)
          }
          focusOn(ee) {
            let Qe, je, le = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === ee.min) {
              const le = ee || this.yE().meshes;
              Qe = re.b.MinMax(le), je = Re.q.Distance(Qe.min, Qe.max)
            } else {
              Qe = ee, je = ee.distance
            }
            this.HK = re.b.Center(Qe), le || (this.maxZ = 2 * je)
          }
          createRigCamera(Qe, je) {
            let le = 0;
            switch (this.cameraRigMode) {
              case me.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case me.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case me.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case me.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case me.b.RIG_MODE_VR:
                le = this._cameraRigParams.stereoHalfAngle * (0 === je ? 1 : -1);
                break;
              case me.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                le = this._cameraRigParams.stereoHalfAngle * (0 === je ? -1 : 1)
            }
            const Me = new ee(Qe, this.alpha + le, this.beta, this.radius, this.HK, this.yE());
            return Me._cameraRigParams = {}, Me.isRigCamera = !0, Me.rigParent = this, Me.upVector = this.upVector, Me.mode = this.mode, Me.orthoLeft = this.orthoLeft, Me.orthoRight = this.orthoRight, Me.orthoBottom = this.orthoBottom, Me.orthoTop = this.orthoTop, Me
          }
          _updateRigCameras() {
            const ee = this._rigCameras[0],
              Qe = this._rigCameras[1];
            switch (ee.beta = Qe.beta = this.beta, this.cameraRigMode) {
              case me.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case me.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case me.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case me.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case me.b.RIG_MODE_VR:
                ee.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Qe.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case me.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                ee.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Qe.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(ee, Qe) {
            let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const le = Re.q.Distance(ee, Qe),
              Me = this.yE().Dw().getAspectRatio(this),
              ae = Math.tan(this.fov / 2),
              ne = ae * Me,
              Ye = .5 * le * je,
              re = Ye * Math.sqrt(1 + 1 / (ne * ne)),
              oe = Ye * Math.sqrt(1 + 1 / (ae * ae));
            return Math.max(re, oe)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xe[Symbol.metadata] ?? null) : void 0;
          Qe = [(0, Me.J)()], je = [(0, Me.J)()], Ye = [(0, Me.J)()], oe = [(0, Me.J)()], Ke = [(0, Me.G)("target")], we = [(0, Me.y)("targetHost")], fe = [(0, Me.J)()], ce = [(0, Me.J)()], Se = [(0, Me.J)()], he = [(0, Me.J)()], Ge = [(0, Me.J)()], Fe = [(0, Me.J)()], ge = [(0, Me.J)()], te = [(0, Me.J)()], Be = [(0, Me.J)()], ze = [(0, Me.J)()], Le = [(0, Me.J)()], Te = [(0, Me.J)()], Ue = [(0, Me.J)()], Je = [(0, Me.J)()], We = [(0, Me.G)()], Ce = [(0, Me.J)()], He = [(0, Me.J)()], se = [(0, Me.J)()], be = [(0, Me.E)()], de = [(0, Me.J)()], ke = [(0, Me.J)()], Oe = [(0, Me.J)()], (0, le.h)(ee, null, fe, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialAlphaOffset" in ee,
              get: ee => ee.inertialAlphaOffset
            },
            metadata: ae
          }, null, xe), (0, le.h)(ee, null, ce, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialBetaOffset" in ee,
              get: ee => ee.inertialBetaOffset
            },
            metadata: ae
          }, null, xe), (0, le.h)(ee, null, Se, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialRadiusOffset" in ee,
              get: ee => ee.inertialRadiusOffset
            },
            metadata: ae
          }, null, xe), (0, le.h)(ee, null, Ce, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: ee => "panningInertia" in ee,
              get: ee => ee.panningInertia
            },
            metadata: ae
          }, null, xe), (0, le.h)(ee, null, He, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: ee => "zoomToMouseLocation" in ee,
              get: ee => ee.zoomToMouseLocation
            },
            metadata: ae
          }, null, xe), (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "alpha" in ee,
              get: ee => ee.alpha,
              set: (ee, Qe) => {
                ee.alpha = Qe
              }
            },
            metadata: ae
          }, Ee, Ve), (0, le.h)(null, null, je, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: ee => "beta" in ee,
              get: ee => ee.beta,
              set: (ee, Qe) => {
                ee.beta = Qe
              }
            },
            metadata: ae
          }, ue, Ze), (0, le.h)(null, null, Ye, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: ee => "radius" in ee,
              get: ee => ee.radius,
              set: (ee, Qe) => {
                ee.radius = Qe
              }
            },
            metadata: ae
          }, De, eQ), (0, le.h)(null, null, oe, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: ee => "overrideCloneAlphaBetaRadius" in ee,
              get: ee => ee.overrideCloneAlphaBetaRadius,
              set: (ee, Qe) => {
                ee.overrideCloneAlphaBetaRadius = Qe
              }
            },
            metadata: ae
          }, QQ, jQ), (0, le.h)(null, null, Ke, {
            kind: "field",
            name: "HK",
            static: !1,
            private: !1,
            access: {
              has: ee => "HK" in ee,
              get: ee => ee.HK,
              set: (ee, Qe) => {
                ee.HK = Qe
              }
            },
            metadata: ae
          }, lQ, MQ), (0, le.h)(null, null, we, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: ee => "_targetHost" in ee,
              get: ee => ee._targetHost,
              set: (ee, Qe) => {
                ee._targetHost = Qe
              }
            },
            metadata: ae
          }, aQ, RQ), (0, le.h)(null, null, he, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "lowerAlphaLimit" in ee,
              get: ee => ee.lowerAlphaLimit,
              set: (ee, Qe) => {
                ee.lowerAlphaLimit = Qe
              }
            },
            metadata: ae
          }, nQ, YQ), (0, le.h)(null, null, Ge, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "upperAlphaLimit" in ee,
              get: ee => ee.upperAlphaLimit,
              set: (ee, Qe) => {
                ee.upperAlphaLimit = Qe
              }
            },
            metadata: ae
          }, rQ, oQ), (0, le.h)(null, null, Fe, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "lowerBetaLimit" in ee,
              get: ee => ee.lowerBetaLimit,
              set: (ee, Qe) => {
                ee.lowerBetaLimit = Qe
              }
            },
            metadata: ae
          }, KQ, iQ), (0, le.h)(null, null, ge, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "upperBetaLimit" in ee,
              get: ee => ee.upperBetaLimit,
              set: (ee, Qe) => {
                ee.upperBetaLimit = Qe
              }
            },
            metadata: ae
          }, AQ, wQ), (0, le.h)(null, null, te, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "lowerRadiusLimit" in ee,
              get: ee => ee.lowerRadiusLimit,
              set: (ee, Qe) => {
                ee.lowerRadiusLimit = Qe
              }
            },
            metadata: ae
          }, fQ, NQ), (0, le.h)(null, null, Be, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "upperRadiusLimit" in ee,
              get: ee => ee.upperRadiusLimit,
              set: (ee, Qe) => {
                ee.upperRadiusLimit = Qe
              }
            },
            metadata: ae
          }, PQ, mQ), (0, le.h)(null, null, ze, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "lowerTargetYLimit" in ee,
              get: ee => ee.lowerTargetYLimit,
              set: (ee, Qe) => {
                ee.lowerTargetYLimit = Qe
              }
            },
            metadata: ae
          }, pQ, cQ), (0, le.h)(null, null, Le, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialPanningX" in ee,
              get: ee => ee.inertialPanningX,
              set: (ee, Qe) => {
                ee.inertialPanningX = Qe
              }
            },
            metadata: ae
          }, vQ, SQ), (0, le.h)(null, null, Te, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialPanningY" in ee,
              get: ee => ee.inertialPanningY,
              set: (ee, Qe) => {
                ee.inertialPanningY = Qe
              }
            },
            metadata: ae
          }, hQ, GQ), (0, le.h)(null, null, Ue, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: ee => "pinchToPanMaxDistance" in ee,
              get: ee => ee.pinchToPanMaxDistance,
              set: (ee, Qe) => {
                ee.pinchToPanMaxDistance = Qe
              }
            },
            metadata: ae
          }, FQ, gQ), (0, le.h)(null, null, Je, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "panningDistanceLimit" in ee,
              get: ee => ee.panningDistanceLimit,
              set: (ee, Qe) => {
                ee.panningDistanceLimit = Qe
              }
            },
            metadata: ae
          }, tQ, BQ), (0, le.h)(null, null, We, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: ee => "panningOriginTarget" in ee,
              get: ee => ee.panningOriginTarget,
              set: (ee, Qe) => {
                ee.panningOriginTarget = Qe
              }
            },
            metadata: ae
          }, zQ, LQ), (0, le.h)(null, null, se, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: ee => "zoomOnFactor" in ee,
              get: ee => ee.zoomOnFactor,
              set: (ee, Qe) => {
                ee.zoomOnFactor = Qe
              }
            },
            metadata: ae
          }, TQ, UQ), (0, le.h)(null, null, be, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "targetScreenOffset" in ee,
              get: ee => ee.targetScreenOffset,
              set: (ee, Qe) => {
                ee.targetScreenOffset = Qe
              }
            },
            metadata: ae
          }, qQ, JQ), (0, le.h)(null, null, de, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: ee => "allowUpsideDown" in ee,
              get: ee => ee.allowUpsideDown,
              set: (ee, Qe) => {
                ee.allowUpsideDown = Qe
              }
            },
            metadata: ae
          }, WQ, CQ), (0, le.h)(null, null, ke, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: ee => "useInputToRestoreState" in ee,
              get: ee => ee.useInputToRestoreState,
              set: (ee, Qe) => {
                ee.useInputToRestoreState = Qe
              }
            },
            metadata: ae
          }, yQ, IQ), (0, le.h)(null, null, Oe, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: ee => "restoreStateInterpolationFactor" in ee,
              get: ee => ee.restoreStateInterpolationFactor,
              set: (ee, Qe) => {
                ee.restoreStateInterpolationFactor = Qe
              }
            },
            metadata: ae
          }, HQ, sQ), ae && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ae
          })
        })(), ee
      })(),
      se = !1;
    se || (se = !0, Ye.b.AddNodeConstructor("ArcRotateCamera", ((ee, Qe) => () => new He(ee, 0, 0, 1, Re.q.Zero(), Qe))), (0, Je.e)("BABYLON.ArcRotateCamera", He))
  },
  44667: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le.c
    });
    var le = je(44675);
    (0, le.e)()
  },
  44675: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => oe,
      e: () => ie
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(40916),
      Re = je(41046),
      ne = je(44679),
      Ye = je(44643),
      re = je(40959);
    let oe = (() => {
        var ee;
        let Qe, je, Ye = ne.b,
          re = [],
          oe = [],
          Ke = [],
          ie = [];
        return ee = class extends Ye {
          constructor(ee, Qe, je, Me) {
            super(ee, je, Me), this.groundColor = (0, le.k)(this, re, new Re.d(0, 0, 0)), this.direction = ((0, le.k)(this, oe), (0, le.k)(this, Ke, void 0)), (0, le.k)(this, ie), this.direction = Qe || ae.q.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ee) {
            return this.direction = ae.q.Normalize(ee.subtract(ae.q.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ee, Qe) {
            const je = ae.q.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", je.x, je.y, je.z, 0, Qe), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Qe), this
          }
          transferToNodeMaterialEffect(ee, Qe) {
            const je = ae.q.Normalize(this.direction);
            return ee.setFloat3(Qe, je.x, je.y, je.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = ae.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return ne.b.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ee, Qe) {
            ee["HEMILIGHT" + Qe] = !0
          }
        }, (() => {
          const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ye[Symbol.metadata] ?? null) : void 0;
          Qe = [(0, Me.l)()], je = [(0, Me.G)()], (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "groundColor" in ee,
              get: ee => ee.groundColor,
              set: (ee, Qe) => {
                ee.groundColor = Qe
              }
            },
            metadata: ae
          }, re, oe), (0, le.h)(null, null, je, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ee => "direction" in ee,
              get: ee => ee.direction,
              set: (ee, Qe) => {
                ee.direction = Qe
              }
            },
            metadata: ae
          }, Ke, ie), ae && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ae
          })
        })(), ee
      })(),
      Ke = !1;

    function ie() {
      Ke || (Ke = !0, Ye.b.AddNodeConstructor("Light_Type_3", ((ee, Qe) => () => new oe(ee, ae.q.Zero(), Qe))), (0, re.e)("BABYLON.HemisphericLight", oe))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);